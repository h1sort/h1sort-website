// Runs engine.wasm against the same math in plain JavaScript and compares every dot.
// Run: node scripts/imagine/check.mjs
import { readFileSync } from 'node:fs';

const { instance: { exports: x } } = await WebAssembly.instantiate(readFileSync(new URL('engine.wasm', import.meta.url)), {});
x.__wasm_call_ctors?.();
const N = 24000, R = Math.random, ptr = Array.from({ length: 6 }, () => x.blood_alloc(N * 4, 16) >>> 0);
const wasm = ptr.map((p) => new Float32Array(x.memory.buffer, p, N));
for (const a of wasm) for (let i = 0; i < N; i++) a[i] = (R() - 0.5) * 800;
const js = wasm.map((a) => a.slice());
const wind = [0.05, 0.8, 0.002, 0.01, 40, -60, -46, 500], [k, d, s, g, px, py, pull, reach] = wind;
const [X, Y, VX, VY, HX, HY] = js;
let tw = 0, tj = 0;
for (let f = 0; f < 300; f++) {
  let t = performance.now();
  x.swarm_step(...ptr.flatMap((p) => [p, N]), ...wind);
  tw += performance.now() - t; t = performance.now();
  for (let i = 0; i < N; i++) {
    const dx = HX[i] - X[i], dy = HY[i] - Y[i], tx = px - X[i], ty = py - Y[i], e = pull / (tx * tx + ty * ty + reach);
    VX[i] = (VX[i] + dx * k + dy * s + tx * e + g) * d; VY[i] = (VY[i] + dy * k - dx * s + ty * e) * d;
    X[i] += VX[i]; Y[i] += VY[i];
  }
  tj += performance.now() - t;
}
let worst = 0;
for (let i = 0; i < N; i++) worst = Math.max(worst, Math.abs(wasm[0][i] - X[i]), Math.abs(wasm[1][i] - Y[i]));
console.log(`${N} dots, 300 frames: largest difference ${worst.toFixed(4)} px. Blood ${(tw / 300).toFixed(3)} ms, JavaScript ${(tj / 300).toFixed(3)} ms per frame`);
if (!(worst < 0.01)) process.exit(1);
