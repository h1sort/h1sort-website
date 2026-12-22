// Byte-level BPE for the /tokenizer playground, written to be read.
// Same algorithm as tiktoken's o200k_base (GPT-4o family): UTF-8 bytes, a regex
// pre-split into word-like chunks, then repeated merges of the adjacent pair with
// the lowest rank. In tiktoken a token's rank is also its id.

export const VOCAB_URL = '/tokenizer/o200k_base.bin.gz';
export const VOCAB_NAME = 'o200k_base';
/** Control markers with reserved ids. They are never produced from text, so they are not in the merge vocabulary. */
export const SPECIAL_TOKENS: Record<number, string> = { 199999: '<|endoftext|>', 200018: '<|endofprompt|>' };

// o200k_base pre-split pattern. tiktoken's `(?i:'s|...)` group is spelled out
// because inline flag groups are not in every browser's RegExp yet.
const UP = '[\\p{Lu}\\p{Lt}\\p{Lm}\\p{Lo}\\p{M}]';
const LO = '[\\p{Ll}\\p{Lm}\\p{Lo}\\p{M}]';
const CONTRACTION = "(?:'[sS]|'[tT]|'[rR][eE]|'[vV][eE]|'[mM]|'[lL][lL]|'[dD])?";
// Unicode White_Space, as in tiktoken's regex engine. JavaScript's \s is not the same set:
// it adds U+FEFF and leaves out U+0085.
const WS = '\\t-\\r\\x85\\p{Z}';
export const SPLIT_PATTERN = [
  `[^\\r\\n\\p{L}\\p{N}]?${UP}*${LO}+${CONTRACTION}`,
  `[^\\r\\n\\p{L}\\p{N}]?${UP}+${LO}*${CONTRACTION}`,
  '\\p{N}{1,3}',
  ` ?[^${WS}\\p{L}\\p{N}]+[\\r\\n/]*`,
  `[${WS}]*[\\r\\n]+`,
  `[${WS}]+(?![^${WS}])`,
  `[${WS}]+`,
].join('|');

export interface Chunk { text: string; start: number; end: number } // byte offsets
export interface Token { id: number; start: number; end: number; chunk: number } // byte offsets
export interface Encoded { text: string; bytes: Uint8Array; chunks: Chunk[]; tokens: Token[] }
export interface MergeStep { parts: [number, number][]; merged: number; rank: number } // parts are byte ranges in the chunk
export interface Decoded { bytes: Uint8Array; tokens: Token[]; unknown: number[] } // unknown = positions of ids not in vocab

/** Bundled subset of the vocabulary, exact for the listed chunks only (src/data/tokenizer-fallback.json). */
export interface FallbackData { size: number; chunks: string[]; tokens: Record<string, string> } // id -> base64 bytes

const latin1 = (b: Uint8Array, s = 0, e = b.length) => {
  let k = '';
  for (let i = s; i < e; i++) k += String.fromCharCode(b[i]);
  return k;
};

/** Cut text into the word-like chunks that are encoded independently. */
export function splitText(text: string): string[] {
  const pieces: string[] = [];
  let last = 0;
  for (const m of text.matchAll(new RegExp(SPLIT_PATTERN, 'gu'))) {
    if (m.index! > last) pieces.push(text.slice(last, m.index)); // never expected; keeps coverage total
    pieces.push(m[0]);
    last = m.index! + m[0].length;
  }
  if (last < text.length) pieces.push(text.slice(last));
  return pieces;
}

export class Vocab {
  readonly byId: Uint8Array[];
  private readonly rank = new Map<string, number>();
  private readonly enc = new TextEncoder();
  /** Set on the bundled subset: the only chunks it can encode correctly. Null for the full vocabulary. */
  readonly known: Set<string> | null;

  constructor(byId: Uint8Array[], known: Set<string> | null = null) {
    this.byId = byId;
    this.known = known;
    byId.forEach((b, id) => { if (b.length) this.rank.set(latin1(b), id); });
  }

  /** Parse the "TOK1" file written by scripts/build-tokenizer-vocab.mjs. */
  static fromBinary(buf: ArrayBuffer): Vocab {
    const u8 = new Uint8Array(buf);
    const dv = new DataView(buf);
    if (latin1(u8, 0, 4) !== 'TOK1') throw new Error('bad vocab file');
    const n = dv.getUint32(4, true);
    const byId: Uint8Array[] = new Array(n);
    let o = 8;
    for (let id = 0; id < n; id++) {
      const len = dv.getUint16(o, true); o += 2;
      byId[id] = u8.subarray(o, o + len); o += len;
    }
    return new Vocab(byId);
  }

  static fromFallback(d: FallbackData): Vocab {
    const byId: Uint8Array[] = new Array(d.size); // sparse
    for (const [id, b64] of Object.entries(d.tokens)) byId[Number(id)] = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    return new Vocab(byId, new Set(d.chunks));
  }

  /** Whether this vocabulary gives the real encoding of `text` (always true for the full one). */
  covers(text: string): boolean {
    return !this.known || splitText(text).every((p) => this.known!.has(p));
  }

  get size() { return this.byId.length; }

  rankOf(b: Uint8Array, s = 0, e = b.length): number | undefined {
    return this.rank.get(latin1(b, s, e));
  }

  /** Every merge from single bytes to final tokens, for the step-through view. */
  mergeSteps(chunk: Uint8Array): MergeStep[] {
    let parts: [number, number][] = Array.from(chunk, (_, i) => [i, i + 1] as [number, number]);
    const steps: MergeStep[] = [{ parts, merged: -1, rank: -1 }];
    for (;;) {
      let best = -1, bestRank = Infinity;
      for (let i = 0; i < parts.length - 1; i++) {
        const r = this.rankOf(chunk, parts[i][0], parts[i + 1][1]);
        if (r !== undefined && r < bestRank) { bestRank = r; best = i; }
      }
      if (best < 0) break;
      parts = [...parts.slice(0, best), [parts[best][0], parts[best + 1][1]], ...parts.slice(best + 2)];
      steps.push({ parts, merged: best, rank: bestRank });
    }
    return steps;
  }

  /** Token byte ranges for one pre-split chunk (tiktoken's shortcut first, then merges). */
  encodeChunk(chunk: Uint8Array): [number, number][] {
    if (this.rankOf(chunk) !== undefined) return [[0, chunk.length]];
    // Same merges as mergeSteps, but without a snapshot per step and re-ranking only the
    // pairs next to each merge, so long unbroken runs stay fast.
    const parts = Array.from(chunk, (_, i) => [i, i + 1] as [number, number]);
    const pairRank = (i: number) =>
      (i >= 0 && i + 1 < parts.length ? this.rankOf(chunk, parts[i][0], parts[i + 1][1]) : undefined) ?? Infinity;
    const ranks = parts.map((_, i) => pairRank(i)); // ranks[i]: merging part i with part i + 1
    for (;;) {
      let best = -1, bestRank = Infinity;
      for (let i = 0; i < ranks.length; i++) if (ranks[i] < bestRank) { bestRank = ranks[i]; best = i; }
      if (best < 0) return parts;
      parts[best] = [parts[best][0], parts[best + 1][1]];
      parts.splice(best + 1, 1);
      ranks.splice(best + 1, 1);
      ranks[best] = pairRank(best);
      if (best > 0) ranks[best - 1] = pairRank(best - 1);
    }
  }

  encode(text: string): Encoded {
    const pieces = splitText(text);
    const bytes = this.enc.encode(text);
    const chunks: Chunk[] = [];
    const tokens: Token[] = [];
    let off = 0;
    pieces.forEach((p, ci) => {
      const b = this.enc.encode(p);
      chunks.push({ text: p, start: off, end: off + b.length });
      for (const [s, e] of this.encodeChunk(b)) {
        tokens.push({ id: this.rankOf(b, s, e)!, start: off + s, end: off + e, chunk: ci });
      }
      off += b.length;
    });
    return { text, bytes, chunks, tokens };
  }

  decode(ids: number[]): Decoded {
    const tokens: Token[] = [];
    const unknown: number[] = [];
    const out: number[] = [];
    ids.forEach((id, i) => {
      const b = id >= 0 && id < this.byId.length ? this.byId[id] : undefined;
      if (!b || !b.length) { unknown.push(i); tokens.push({ id, start: out.length, end: out.length, chunk: -1 }); return; }
      tokens.push({ id, start: out.length, end: out.length + b.length, chunk: -1 });
      for (const x of b) out.push(x);
    });
    return { bytes: Uint8Array.from(out), tokens, unknown };
  }
}

/** Load and inflate the vocabulary in the browser. */
export async function loadVocab(url = VOCAB_URL): Promise<Vocab> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`vocab ${res.status}`);
  const buf = await res.arrayBuffer();
  // Some servers label .gz as Content-Encoding: gzip and the browser has already inflated it.
  const u8 = new Uint8Array(buf, 0, 2);
  if (u8[0] !== 0x1f || u8[1] !== 0x8b) return Vocab.fromBinary(buf);
  const inflated = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return Vocab.fromBinary(await new Response(inflated).arrayBuffer());
}

// ---------- UTF-8 helpers ----------

export interface CharInfo { cp: number; text: string; start: number; end: number; u16: number } // byte range, UTF-16 offset

/** Code points of a valid string with their byte ranges and UTF-16 offsets. */
export function charsOf(text: string): CharInfo[] {
  const out: CharInfo[] = [];
  let b = 0, u = 0;
  for (const ch of text) {
    const cp = ch.codePointAt(0)!;
    const n = cp < 0x80 ? 1 : cp < 0x800 ? 2 : cp >= 0xd800 && cp <= 0xdfff ? 3 : cp < 0x10000 ? 3 : 4;
    out.push({ cp, text: ch, start: b, end: b + n, u16: u });
    b += n; u += ch.length;
  }
  return out;
}

/** Walk raw bytes as UTF-8: each step is one character or one invalid byte (shown as U+FFFD). */
export function walkUtf8(b: Uint8Array): { cp: number; start: number; end: number; valid: boolean }[] {
  const out: { cp: number; start: number; end: number; valid: boolean }[] = [];
  let i = 0;
  while (i < b.length) {
    const x = b[i];
    let n = 0, cp = 0, min = 0;
    if (x < 0x80) { n = 1; cp = x; }
    else if (x >= 0xc2 && x <= 0xdf) { n = 2; cp = x & 0x1f; min = 0x80; }
    else if (x >= 0xe0 && x <= 0xef) { n = 3; cp = x & 0x0f; min = 0x800; }
    else if (x >= 0xf0 && x <= 0xf4) { n = 4; cp = x & 0x07; min = 0x10000; }
    let ok = n > 0 && i + n <= b.length;
    for (let k = 1; ok && k < n; k++) {
      if ((b[i + k] & 0xc0) !== 0x80) ok = false; else cp = (cp << 6) | (b[i + k] & 0x3f);
    }
    if (ok && n > 1 && (cp < min || cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff))) ok = false;
    if (ok) { out.push({ cp, start: i, end: i + n, valid: true }); i += n; }
    else { out.push({ cp: 0xfffd, start: i, end: i + 1, valid: false }); i += 1; }
  }
  return out;
}

export const hex = (x: number) => x.toString(16).toUpperCase().padStart(2, '0');

/** Readable form of a token's bytes: spaces as ␣, newlines as ↵, tabs as ⇥, broken UTF-8 as hex. */
export function showBytes(b: Uint8Array): string {
  return walkUtf8(b).map((c) => {
    if (!c.valid) return `\\x${hex(b[c.start])}`;
    if (c.cp === 0x20) return '␣';
    if (c.cp === 0x0a) return '↵';
    if (c.cp === 0x0d) return '␍';
    if (c.cp === 0x09) return '⇥';
    return String.fromCodePoint(c.cp);
  }).join('');
}

/** Short role of a byte in UTF-8, for the inspector. */
export function byteRole(x: number): string {
  if (x < 0x80) return 'ASCII, 1-byte character';
  if (x < 0xc0) return 'continuation byte (10xxxxxx)';
  if (x < 0xe0) return 'lead byte of a 2-byte character (110xxxxx)';
  if (x < 0xf0) return 'lead byte of a 3-byte character (1110xxxx)';
  return 'lead byte of a 4-byte character (11110xxx)';
}
