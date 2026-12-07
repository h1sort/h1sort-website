// Audiobook API (/api/audiobook/*), admin only (same accounts as /polls).
// A pasted text is split into chunks of whole sentences. Each chunk is turned
// into speech the first time the player asks for it, through OpenRouter's
// OpenAI-compatible POST /api/v1/audio/speech, then kept in R2 so replays and
// downloads never pay again. The OpenRouter key is a Worker secret and never
// reaches client code.
//
//   GET    /api/audiobook/voices                      voices the picker offers
//   GET    /api/audiobook/voices/preview?model=&voice= short sample (cached in R2)
//   GET    /api/audiobook/books                       library
//   POST   /api/audiobook/books  {title?, text, model?, voice?} create (no audio yet)
//   GET    /api/audiobook/books/:id                   book + chunk list
//   DELETE /api/audiobook/books/:id                   delete book + audio
//   GET    /api/audiobook/books/:id/chunks/:n         chunk mp3 (generates on first call)
//   POST   /api/audiobook/books/:id/chunks/:n/duration {seconds}
//   GET    /api/audiobook/books/:id/download          whole book as one mp3
import {
  bodyErrorResponse,
  json,
  methodNotAllowed,
  readBoundedJsonObject,
  requireAdmin,
  requireSameOrigin,
  type D1Database,
} from './index';

// Minimal R2 surface, like the D1 one in index.ts.
export interface R2Bucket {
  get(key: string): Promise<R2ObjectBody | null>;
  put(key: string, value: ArrayBuffer | Uint8Array, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>;
  delete(keys: string | string[]): Promise<void>;
}
interface R2ObjectBody {
  body: ReadableStream<Uint8Array>;
  size: number;
}

export interface AudiobookEnv {
  DB: D1Database;
  AUDIOBOOK?: R2Bucket;
  OPENROUTER_API_KEY?: string;
  AUDIOBOOK_MODEL?: string;
  AUDIOBOOK_VOICE?: string;
  /** Only for local tests against a stand-in server. */
  OPENROUTER_BASE_URL?: string;
}

const DEFAULT_MODEL = 'mistralai/voxtral-mini-tts-2603';
const DEFAULT_VOICE = 'en_paul_neutral';
const MAX_TEXT_CHARS = 200_000; // about 3.5 hours of speech
const BODY_BYTES = 1_000_000;
const FIRST_CHUNK_CHARS = 450; // short first chunk so playback starts fast
const CHUNK_CHARS = 1_400;
const BOOK_ID_RE = /^[0-9a-f-]{36}$/;
const inflight = new Map<string, Promise<ArrayBuffer>>();
const PREVIEW_TEXT = 'It was a bright cold day in April, and the clocks were striking thirteen. This is how I will read your texts.';

// Voices offered by the picker. Only models that return mp3 are listed, so a
// book's parts can be joined into one download. Voice ids come from
// GET https://openrouter.ai/api/v1/audio/speech/models/<model>.
interface VoiceOption { model: string; voice: string; label: string; group: string }
const voxtral = (voice: string, label: string, group: string): VoiceOption =>
  ({ model: 'mistralai/voxtral-mini-tts-2603', voice, label, group });
const eleven = (voice: string): VoiceOption => ({
  model: 'elevenlabs/eleven-v3',
  voice,
  label: `${voice[0].toUpperCase()}${voice.slice(1)}`,
  group: 'ElevenLabs v3',
});
export const VOICES: VoiceOption[] = [
  ...['neutral', 'confident', 'cheerful', 'happy', 'excited', 'sad'].map((mood) =>
    voxtral(`en_paul_${mood}`, `Paul (US) · ${mood}`, 'Voxtral · Paul')),
  ...['neutral', 'confident', 'curious', 'cheerful', 'excited', 'sad'].map((mood) =>
    voxtral(`gb_oliver_${mood}`, `Oliver (UK) · ${mood}`, 'Voxtral · Oliver')),
  ...['neutral', 'confident', 'curious', 'sad'].map((mood) =>
    voxtral(`gb_jane_${mood}`, `Jane (UK) · ${mood}`, 'Voxtral · Jane')),
  ...['george', 'alice', 'daniel', 'lily', 'sarah', 'brian', 'adam', 'bill', 'chris', 'eric', 'jessica',
    'laura', 'liam', 'matilda', 'will', 'roger', 'river', 'bella', 'callum', 'charlie', 'harry'].map(eleven),
];
const findVoice = (model: unknown, voice: unknown) =>
  VOICES.find((option) => option.model === model && option.voice === voice);

class TtsError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

export async function handleAudiobookApi(request: Request, env: AudiobookEnv, url: URL): Promise<Response> {
  const authError = await requireAdmin(request, env as never, url);
  if (authError) return authError;
  const method = request.method;
  const path = url.pathname.replace(/\/+$/, '');

  if (path === '/api/audiobook/voices') {
    if (method !== 'GET') return methodNotAllowed('GET');
    const model = env.AUDIOBOOK_MODEL?.trim() || DEFAULT_MODEL;
    const voice = env.AUDIOBOOK_VOICE?.trim() || DEFAULT_VOICE;
    return json({ voices: VOICES, default: { model, voice } }, 200);
  }
  if (path === '/api/audiobook/voices/preview') {
    if (method !== 'GET') return methodNotAllowed('GET');
    return getPreview(env, url);
  }

  if (path === '/api/audiobook/books') {
    if (method === 'GET') return listBooks(env);
    if (method === 'POST') return createBook(request, env, url);
    return methodNotAllowed('GET, POST');
  }

  const bookMatch = path.match(/^\/api\/audiobook\/books\/([^/]+)$/);
  if (bookMatch) {
    const id = bookMatch[1];
    if (!BOOK_ID_RE.test(id)) return json({ error: 'not found' }, 404);
    if (method === 'GET') return getBook(env, id);
    if (method === 'DELETE') return deleteBook(request, env, url, id);
    return methodNotAllowed('GET, DELETE');
  }

  const chunkMatch = path.match(/^\/api\/audiobook\/books\/([^/]+)\/chunks\/(\d{1,5})(\/duration)?$/);
  if (chunkMatch) {
    const id = chunkMatch[1];
    const idx = Number(chunkMatch[2]);
    if (!BOOK_ID_RE.test(id)) return json({ error: 'not found' }, 404);
    if (chunkMatch[3]) {
      if (method !== 'POST') return methodNotAllowed('POST');
      return saveDuration(request, env, url, id, idx);
    }
    if (method !== 'GET') return methodNotAllowed('GET');
    return getChunkAudio(env, id, idx);
  }

  const downloadMatch = path.match(/^\/api\/audiobook\/books\/([^/]+)\/download$/);
  if (downloadMatch) {
    if (method !== 'GET') return methodNotAllowed('GET');
    if (!BOOK_ID_RE.test(downloadMatch[1])) return json({ error: 'not found' }, 404);
    return downloadBook(env, downloadMatch[1]);
  }

  return json({ error: 'not found' }, 404);
}

async function listBooks(env: AudiobookEnv): Promise<Response> {
  const { results } = await env.DB.prepare(
    `SELECT b.id, b.title, b.model, b.voice, b.char_count, b.chunk_count, b.created_at,
            COUNT(c.bytes) AS ready_count,
            SUM(c.duration) AS known_seconds,
            COUNT(c.duration) AS known_count
       FROM audiobooks b
       LEFT JOIN audiobook_chunks c ON c.book_id = b.id
      GROUP BY b.id
      ORDER BY b.created_at DESC
      LIMIT 200`,
  ).all<Record<string, unknown>>();
  return json({ books: results ?? [] }, 200);
}

async function createBook(request: Request, env: AudiobookEnv, url: URL): Promise<Response> {
  const originError = requireSameOrigin(request, url);
  if (originError) return originError;
  let body: Record<string, unknown>;
  try {
    body = await readBoundedJsonObject(request, BODY_BYTES);
  } catch (error) {
    return bodyErrorResponse(error);
  }

  const text = typeof body.text === 'string' ? cleanText(body.text) : '';
  if (!text) return json({ error: 'paste some text first' }, 400);
  if (text.length > MAX_TEXT_CHARS) {
    return json({ error: `text is too long (max ${MAX_TEXT_CHARS.toLocaleString('en-US')} characters)` }, 413);
  }
  let title = typeof body.title === 'string' ? body.title.normalize('NFKC').replace(/\s+/g, ' ').trim() : '';
  if (!title) title = defaultTitle(text);
  title = title.slice(0, 160);

  const chunks = splitIntoChunks(text);
  const id = crypto.randomUUID();
  let model = env.AUDIOBOOK_MODEL?.trim() || DEFAULT_MODEL;
  let voice = env.AUDIOBOOK_VOICE?.trim() || DEFAULT_VOICE;
  if (body.model !== undefined || body.voice !== undefined) {
    const chosen = findVoice(body.model, body.voice);
    if (!chosen) return json({ error: 'unknown voice' }, 400);
    model = chosen.model;
    voice = chosen.voice;
  }

  const statements = [
    env.DB.prepare(
      `INSERT INTO audiobooks (id, title, model, voice, char_count, chunk_count) VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
    ).bind(id, title, model, voice, text.length, chunks.length),
    ...chunks.map((chunk, idx) =>
      env.DB.prepare(`INSERT INTO audiobook_chunks (book_id, idx, text) VALUES (?1, ?2, ?3)`).bind(id, idx, chunk),
    ),
  ];
  // The book row goes first, so a partial failure leaves an empty book, not orphans.
  for (let start = 0; start < statements.length; start += 50) {
    await env.DB.batch(statements.slice(start, start + 50));
  }
  return getBook(env, id, 201);
}

async function getBook(env: AudiobookEnv, id: string, status = 200): Promise<Response> {
  const book = await env.DB.prepare(
    `SELECT id, title, model, voice, char_count, chunk_count, created_at FROM audiobooks WHERE id = ?1`,
  ).bind(id).first<Record<string, unknown>>();
  if (!book) return json({ error: 'not found' }, 404);
  const { results } = await env.DB.prepare(
    `SELECT idx, text, bytes IS NOT NULL AS ready, duration FROM audiobook_chunks WHERE book_id = ?1 ORDER BY idx`,
  ).bind(id).all<{ idx: number; text: string; ready: number; duration: number | null }>();
  const chunks = (results ?? []).map((chunk) => ({
    idx: chunk.idx,
    text: chunk.text,
    chars: chunk.text.length,
    ready: Boolean(chunk.ready),
    duration: chunk.duration,
  }));
  return json({ book: { ...book, chunks } }, status);
}

async function deleteBook(request: Request, env: AudiobookEnv, url: URL, id: string): Promise<Response> {
  const originError = requireSameOrigin(request, url);
  if (originError) return originError;
  const book = await env.DB.prepare(`SELECT chunk_count FROM audiobooks WHERE id = ?1`)
    .bind(id).first<{ chunk_count: number }>();
  if (!book) return json({ error: 'not found' }, 404);
  if (env.AUDIOBOOK) {
    const keys = Array.from({ length: book.chunk_count }, (_, idx) => chunkKey(id, idx));
    for (let start = 0; start < keys.length; start += 1000) {
      await env.AUDIOBOOK.delete(keys.slice(start, start + 1000));
    }
  }
  await env.DB.batch([
    env.DB.prepare(`DELETE FROM audiobook_chunks WHERE book_id = ?1`).bind(id),
    env.DB.prepare(`DELETE FROM audiobooks WHERE id = ?1`).bind(id),
  ]);
  return json({ deleted: true }, 200);
}

async function getChunkAudio(env: AudiobookEnv, id: string, idx: number): Promise<Response> {
  if (!env.AUDIOBOOK) return json({ error: 'audio storage is not configured' }, 503);
  const key = chunkKey(id, idx);
  const stored = await env.AUDIOBOOK.get(key);
  if (stored) return audioResponse(stored.body, stored.size);

  const row = await env.DB.prepare(
    `SELECT c.text, b.model, b.voice FROM audiobook_chunks c
       JOIN audiobooks b ON b.id = c.book_id
      WHERE c.book_id = ?1 AND c.idx = ?2`,
  ).bind(id, idx).first<{ text: string; model: string; voice: string }>();
  if (!row) return json({ error: 'not found' }, 404);

  // Two requests for the same chunk (prefetch + play) share one TTS call.
  let pending = inflight.get(key);
  if (!pending) {
    pending = synthesize(env, row.text, row.model, row.voice).then(async (audio) => {
      await env.AUDIOBOOK!.put(key, audio, { httpMetadata: { contentType: 'audio/mpeg' } });
      await env.DB.prepare(`UPDATE audiobook_chunks SET bytes = ?3 WHERE book_id = ?1 AND idx = ?2`)
        .bind(id, idx, audio.byteLength).run();
      return audio;
    }).finally(() => inflight.delete(key));
    inflight.set(key, pending);
  }
  try {
    const audio = await pending;
    return audioResponse(audio, audio.byteLength);
  } catch (error) {
    if (error instanceof TtsError) return json({ error: error.message }, error.status);
    throw error;
  }
}

async function getPreview(env: AudiobookEnv, url: URL): Promise<Response> {
  if (!env.AUDIOBOOK) return json({ error: 'audio storage is not configured' }, 503);
  const option = findVoice(url.searchParams.get('model'), url.searchParams.get('voice'));
  if (!option) return json({ error: 'unknown voice' }, 400);
  const key = `previews/${option.model.replace('/', '__')}/${option.voice}.mp3`;
  const stored = await env.AUDIOBOOK.get(key);
  if (stored) return audioResponse(stored.body, stored.size);
  try {
    const audio = await synthesize(env, PREVIEW_TEXT, option.model, option.voice);
    await env.AUDIOBOOK.put(key, audio, { httpMetadata: { contentType: 'audio/mpeg' } });
    return audioResponse(audio, audio.byteLength);
  } catch (error) {
    if (error instanceof TtsError) return json({ error: error.message }, error.status);
    throw error;
  }
}

async function synthesize(env: AudiobookEnv, input: string, model: string, voice: string): Promise<ArrayBuffer> {
  if (!env.OPENROUTER_API_KEY) throw new TtsError(503, 'OPENROUTER_API_KEY is not configured');
  const base = (env.OPENROUTER_BASE_URL?.trim() || 'https://openrouter.ai/api/v1').replace(/\/+$/, '');
  const response = await fetch(`${base}/audio/speech`, {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
      'content-type': 'application/json',
      'http-referer': 'https://h1sort.com/audiobook/',
      'x-title': 'h1sort audiobook',
    },
    body: JSON.stringify({ model, input, voice, response_format: 'mp3' }),
  });
  const contentType = response.headers.get('content-type') ?? '';
  if (!response.ok || contentType.includes('json') || contentType.startsWith('text/')) {
    const detail = (await response.text().catch(() => '')).slice(0, 400);
    console.error('openrouter tts failed', response.status, detail);
    const message = response.status === 401 || response.status === 403
      ? 'OpenRouter rejected the API key'
      : response.status === 402
        ? 'OpenRouter account is out of credit'
        : `text-to-speech failed (${response.status}): ${extractMessage(detail)}`;
    throw new TtsError(502, message);
  }
  const audio = await response.arrayBuffer();
  if (audio.byteLength < 200) throw new TtsError(502, 'text-to-speech returned empty audio');
  return audio;
}

function extractMessage(detail: string): string {
  try {
    const parsed = JSON.parse(detail) as { error?: { message?: string } | string };
    if (typeof parsed.error === 'string') return parsed.error.slice(0, 200);
    if (parsed.error?.message) return parsed.error.message.slice(0, 200);
  } catch {
    // not JSON
  }
  return detail.slice(0, 200) || 'no details';
}

async function saveDuration(
  request: Request,
  env: AudiobookEnv,
  url: URL,
  id: string,
  idx: number,
): Promise<Response> {
  const originError = requireSameOrigin(request, url);
  if (originError) return originError;
  let body: Record<string, unknown>;
  try {
    body = await readBoundedJsonObject(request, 256);
  } catch (error) {
    return bodyErrorResponse(error);
  }
  const seconds = Number(body.seconds);
  if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 3600) return json({ error: 'invalid duration' }, 400);
  await env.DB.prepare(`UPDATE audiobook_chunks SET duration = ?3 WHERE book_id = ?1 AND idx = ?2`)
    .bind(id, idx, Math.round(seconds * 100) / 100).run();
  return json({ saved: true }, 200);
}

async function downloadBook(env: AudiobookEnv, id: string): Promise<Response> {
  if (!env.AUDIOBOOK) return json({ error: 'audio storage is not configured' }, 503);
  const book = await env.DB.prepare(
    `SELECT b.title, b.chunk_count, COUNT(c.bytes) AS ready_count, SUM(c.bytes) AS total_bytes
       FROM audiobooks b LEFT JOIN audiobook_chunks c ON c.book_id = b.id
      WHERE b.id = ?1 GROUP BY b.id`,
  ).bind(id).first<{ title: string; chunk_count: number; ready_count: number; total_bytes: number | null }>();
  if (!book) return json({ error: 'not found' }, 404);
  if (book.ready_count < book.chunk_count) {
    return json({ error: 'some parts have not been generated yet' }, 409);
  }

  // MP3 frames concatenate cleanly, so the book is the chunks back to back.
  const bucket = env.AUDIOBOOK;
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  (async () => {
    try {
      for (let idx = 0; idx < book.chunk_count; idx += 1) {
        const object = await bucket.get(chunkKey(id, idx));
        if (!object) throw new Error(`missing chunk ${idx}`);
        await object.body.pipeTo(writable, { preventClose: true });
      }
      await writable.close();
    } catch (error) {
      console.error('audiobook download failed', error instanceof Error ? error.message : 'unknown');
      await writable.abort(error).catch(() => undefined);
    }
  })();

  const filename = (book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'audiobook') + '.mp3';
  const headers: Record<string, string> = {
    'content-type': 'audio/mpeg',
    'content-disposition': `attachment; filename="${filename}"`,
    'cache-control': 'private, no-store',
  };
  if (book.total_bytes) headers['content-length'] = String(book.total_bytes);
  return new Response(readable, { headers });
}

function audioResponse(body: BodyInit, size: number): Response {
  return new Response(body, {
    headers: {
      'content-type': 'audio/mpeg',
      'content-length': String(size),
      // Chunk audio never changes once made; keep it private to the browser.
      'cache-control': 'private, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff',
    },
  });
}

function chunkKey(id: string, idx: number): string {
  return `books/${id}/${String(idx).padStart(5, '0')}.mp3`;
}

function cleanText(raw: string): string {
  return raw
    .normalize('NFKC')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function defaultTitle(text: string): string {
  const firstLine = text.split('\n').find((line) => line.trim())?.trim() ?? 'Untitled';
  return firstLine.length > 70 ? `${firstLine.slice(0, 67).trimEnd()}...` : firstLine;
}

/**
 * Split text into chunks of whole sentences. The first chunk is short so
 * playback starts quickly; the rest stay under CHUNK_CHARS. Paragraph breaks
 * are preferred as boundaries, and an overlong sentence is cut at a comma or
 * space as a last resort.
 */
export function splitIntoChunks(text: string): string[] {
  const sentences: string[] = [];
  for (const paragraph of text.split(/\n\s*\n/)) {
    const flat = paragraph.replace(/\s*\n\s*/g, ' ').trim();
    if (!flat) continue;
    const parts = flat.match(/[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)\s*/g) ?? [flat];
    parts.forEach((part, index) => {
      const sentence = part.trim();
      if (!sentence) return;
      for (const piece of splitLong(sentence, CHUNK_CHARS)) sentences.push(piece);
      if (index === parts.length - 1) sentences.push('\n');
    });
  }

  const chunks: string[] = [];
  let current = '';
  const limit = () => (chunks.length === 0 ? FIRST_CHUNK_CHARS : CHUNK_CHARS);
  for (const sentence of sentences) {
    if (sentence === '\n') {
      // Close a chunk at a paragraph end when it is already reasonably full.
      if (current.length >= limit() * 0.6) {
        chunks.push(current.trim());
        current = '';
      } else if (current) {
        current += '\n\n';
      }
      continue;
    }
    const joiner = current && !current.endsWith('\n\n') ? ' ' : '';
    if (current && current.length + joiner.length + sentence.length > limit()) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += joiner + sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function splitLong(sentence: string, max: number): string[] {
  const pieces: string[] = [];
  let rest = sentence;
  while (rest.length > max) {
    const window = rest.slice(0, max);
    let cut = Math.max(window.lastIndexOf(', '), window.lastIndexOf('; '), window.lastIndexOf(': '));
    if (cut < max * 0.5) cut = window.lastIndexOf(' ');
    if (cut < max * 0.3) cut = max - 1;
    pieces.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) pieces.push(rest);
  return pieces;
}
