// Builds the story and runs it from top to bottom without a browser, at several screen sizes.
// The line must measure one pixel per minute, the lights must be in true proportion, and every order must stay inside its dots.
// Run: node scripts/imagine/check-world.mjs
import { readFileSync } from 'node:fs';

const mod = new WebAssembly.Module(readFileSync(new URL('world.wasm', import.meta.url)));
const N = 24000, bad = [], say = (ok, why) => { if (!ok) bad.push(why); };
let line = '';
for (const [W, H] of [[375, 640], [390, 780], [1280, 760], [2560, 1400], [1080, 1900]]) {
  const x = new WebAssembly.Instance(mod, {}).exports, size = `${W}x${H}`;
  x.__wasm_call_ctors?.();
  const mk = (T, n, len = n) => { const p = x.blood_alloc(n * T.BYTES_PER_ELEMENT, 16) >>> 0; return [T, p, n, len]; };
  const F = Float32Array, U = Uint32Array, B = Uint8Array;
  const spec = { world: mk(B, 2048, 1), map: mk(F, 40, 1), look: mk(F, 40, 1), orders: mk(F, 360, 40), table: mk(F, 2600), cells: mk(F, 4800, 1200), seeds: mk(F, N * 3 + 4400), extra: mk(F, 2208 * 7, 2208), sky: mk(B, 1024), errands: mk(F, N * 3, N), hx: mk(F, N), hy: mk(F, N), hz: mk(F, N), z: mk(F, N), fresh: mk(U, N), dots: mk(F, 460000 * 7, 460000), spare: mk(F, 300000 * 7, 300000) };
  const v = Object.fromEntries(Object.entries(spec).map(([k, [T, p, n]]) => [k, new T(x.memory.buffer, p, n)]));
  const a = (...k) => k.flatMap((i) => [spec[i][1], spec[i][3]]);
  v.world.fill(0);
  const h = H, sea = 1.8 * h, s4 = sea + 3.2 * h + 2400, w0 = s4 + 3 * h, py = 25, w1 = w0 + 167 * py, tr = w1 + 5 * h, te = tr + 2.4 * h, h0 = te + 3 * h, hs = h0 + 2 * h, h1 = hs + 5 * h, hx = h1 + .6 * h, l0 = hx + 3 * h, l1 = l0 + 6 * h, e0 = l1 + h, e1 = e0 + 2 * h, fin = e1 + 2 * h;
  v.map.set([W, H, H * 1.1, sea, sea + h, sea + h + 200, sea + h, sea + h + 200, sea + 2 * h + 900, s4, s4 + .5 * h, s4 + 1.12 * h, 160, w0, w1, py, tr, te, h0, hs, hs + h, hs + 3 * h, h1, hx, l0, l1, l0 + h, l0 + 2 * h, l0 + 5 * h, e0, e1, fin, 160, 80, 20, 20, 40]);
  const n = x.world_build(...a('world', 'map', 'dots', 'spare', 'table', 'cells', 'seeds'), 12345) >>> 0;
  say(n > 200000 && n < 460000, `${size}: ${n} dots`);
  // walk the last stretch of the line and measure it
  let len = 0;
  const t0 = 405; // the three shorter stretches come first in the table
  for (let i = 1; i < 2001; i++) { const y0 = v.table[t0 + i - 1], y1 = v.table[t0 + i], b = (y) => { const u = Math.min(1, Math.max(0, (y - s4 - .5 * h) / (.62 * h))); return 160 * u * u * (3 - 2 * u); }; for (let k = 0, p = [b(y0), y0]; k < 8; k++) { const y = y0 + (y1 - y0) * (k + 1) / 8, q = [b(y), y]; len += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } }
  say(Math.abs(len - 12000) < 15, `${size}: the line measures ${len.toFixed(1)} px`);
  const u = new Uint32Array(v.orders.buffer, v.orders.byteOffset, 360);
  let most = 0;
  for (let y = 0; y < fin; y += 41) {
    const k = x.world_frame(...a('world', 'map', 'table', 'seeds', 'look', 'orders', 'extra', 'sky'), y, 5000 + y, H, 1e5, 1e5, 0, 0);
    say(k <= 32, `${size}: ${k} orders`);
    for (let i = 0; i < k; i++) { const o = i * 9; say(u[o] + u[o + 1] <= (u[o + 2] > 1 ? 2208 : n), `${size}: order past the end at ${y}`); }
    const L = v.look, Lu = new Uint32Array(L.buffer, L.byteOffset, 4);
    if (Lu[3]) { say(L[22] >= 0 && L[22] <= 12000, `${size}: ${L[22]} minutes`); most = Math.max(most, L[22]); }
    if (Lu[1]) { x.world_homes(...a('world', 'map', 'cells', 'seeds', 'errands', 'hx', 'hy', 'hz', 'z', 'fresh'), Lu[1], y + H / 2, y / 100); for (const c of ['hx', 'hy', 'hz']) say(v[c].every(Number.isFinite), `${size}: a dot has nowhere to go at ${y}`); }
  }
  say(most === 12000, `${size}: the line stops at ${most} minutes`);
  line += ` ${size} ${n}`;
}
console.log(`world: dots at each size:${line}. Problems: ${bad.length}`);
if (bad.length) { console.log([...new Set(bad)].slice(0, 8).join('\n')); process.exit(1); }
