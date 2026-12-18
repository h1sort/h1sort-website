// Writes public/tokenizer/o200k_base.bin.gz: the o200k_base vocabulary (id -> bytes)
// for the /tokenizer playground, which runs BPE in the browser.
// Format: "TOK1", u32 LE token count, then per id: u16 LE byte length (0 = unused id), bytes.
// Source: the MIT-licensed gpt-tokenizer package (devDependency). Re-run only to change vocab.
import bpe from 'gpt-tokenizer/bpeRanks/o200k_base';
import { writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const enc = new TextEncoder();
const parts = [];
let size = 8;
for (let id = 0; id < bpe.length; id++) {
  const v = bpe[id];
  const bytes = v == null ? new Uint8Array(0) : typeof v === 'string' ? enc.encode(v) : Uint8Array.from(v);
  if (bytes.length > 0xffff) throw new Error(`token ${id} too long`);
  parts.push(bytes);
  size += 2 + bytes.length;
}
const out = new Uint8Array(size);
const dv = new DataView(out.buffer);
out.set(enc.encode('TOK1'), 0);
dv.setUint32(4, parts.length, true);
let o = 8;
for (const b of parts) { dv.setUint16(o, b.length, true); o += 2; out.set(b, o); o += b.length; }
mkdirSync('public/tokenizer', { recursive: true });
// Gzipped on disk; the page inflates it with DecompressionStream (a .gz asset is never
// re-compressed in transit, and a raw .bin would ship uncompressed).
writeFileSync('public/tokenizer/o200k_base.bin.gz', gzipSync(out, { level: 9 }));
console.log(`o200k_base: ${parts.length} ids, ${(size / 1024 / 1024).toFixed(2)} MB`);
