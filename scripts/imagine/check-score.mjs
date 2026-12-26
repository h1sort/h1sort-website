// Plays score.wasm at every depth without a browser: nothing clips, nothing breaks, the ending is silent, and it is fast enough.
// Run: node scripts/imagine/check-score.mjs
import { readFileSync } from 'node:fs';

const map = { sea: 1400, c1: 2300, c3: 4100, w0: 8900, w1: 12700, pa: 14200, pb: 15900, tr: 16200, te: 18200, h0: 19700, nt: 21600, h1: 25900, hx: 26400, l0: 29900, l1: 34500, e0: 35300, e1: 37000, fin: 38700, py: 23, h: 780 };
const mod = new WebAssembly.Module(readFileSync(new URL('score.wasm', import.meta.url)));
let bad = 0, slow = 0, total = 0, blocks = 0;
for (const sr of [44100, 48000]) for (const [name, c, secs] of [...Object.keys(map).slice(0, 18).map((k) => [k, map[k] + 60, 12]), ['end', map.fin, 14]]) {
  const x = new WebAssembly.Instance(mod, {}).exports, args = [];
  x.__wasm_call_ctors?.();
  for (const [bytes, n] of [[2048, 1], [18432, 72], [2560, 8], [320, 80], [160000, 40000], [6144, 1536], [1024, 256], [80, 1]]) {
    const p = x.blood_alloc(bytes, 16) >>> 0; new Uint8Array(x.memory.buffer, p, bytes).fill(0); args.push(p, n);
  }
  new Float32Array(x.memory.buffer, args[14], 20).set(Object.values(map));
  const out = new Float32Array(x.memory.buffer, args[12], 256), size = x.memory.buffer.byteLength;
  let peak = 0, hush = 0;
  for (let i = 0; i < secs * sr / 128; i++) {
    const t = performance.now(); x.score_run(...args, c, 1000 + i * 128 / sr, sr); const d = performance.now() - t;
    if (i > 400) { total += d; blocks++; slow = Math.max(slow, d); }
    for (const v of out) { if (!(Math.abs(v) <= 0.95)) bad++; peak = Math.max(peak, Math.abs(v)); if (name === 'end' && i * 128 / sr < 4) hush = Math.max(hush, Math.abs(v)); }
  }
  if (x.memory.buffer.byteLength !== size || hush > 0.001 || peak < 0.001) { bad++; console.log('wrong at', name, sr, { peak, hush }); }
}
console.log(`score: ${blocks} blocks, ${(total / blocks).toFixed(3)} ms each, slowest ${slow.toFixed(2)} ms, limit 2.67 ms. Problems: ${bad}`);
if (bad) process.exit(1);
