// The /monos/ song: GET /api/monos/song, streamed from R2 (the file is not in
// this public repo). Safari only plays media from servers that answer Range.
import { json } from './index';
import type { R2Bucket } from './audiobook';

const SONG_KEY = 'monos/dopamina.mp3';

export async function handleMonosSong(request: Request, env: { AUDIOBOOK?: R2Bucket }): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'method not allowed' }, 405);
  const wantsRange = /^bytes=(\d+-\d*|-\d+)$/.test(request.headers.get('range') ?? '');
  let song;
  try {
    song = await env.AUDIOBOOK?.get(SONG_KEY, wantsRange ? { range: request.headers } : undefined);
  } catch (error) {
    if (wantsRange) return new Response(null, { status: 416 });
    throw error;
  }
  if (!song) return json({ error: 'not found' }, 404);

  const headers = new Headers({
    'content-type': 'audio/mpeg',
    'accept-ranges': 'bytes',
    'cache-control': 'public, max-age=86400',
    'content-length': String(song.size),
  });
  let status = 200;
  if (wantsRange && song.range) {
    const { suffix } = song.range;
    const offset = suffix === undefined ? song.range.offset ?? 0 : Math.max(0, song.size - suffix);
    const length = Math.min(song.range.length ?? song.size, song.size - offset);
    status = 206;
    headers.set('content-length', String(length));
    headers.set('content-range', `bytes ${offset}-${offset + length - 1}/${song.size}`);
  }
  return new Response(request.method === 'HEAD' ? null : song.body, { status, headers });
}
