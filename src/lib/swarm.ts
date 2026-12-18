// Swarm: the site-wide particle field (light theme), grown from the ai4data
// deck engine. Particles live in stage coordinates (1920×1080) and spring
// toward the targets of the current shape. A shape is fn(u, t) -> [x, y, z?]:
// `u.i` is the particle index, `u.r(k)` a stable uniform in [0,1), `u.g(k)` a
// stable gaussian, `t` seconds since load. `z` in [-1, 1] is depth: it scales
// size and ink, so 3D shapes (sphere, helix) read as volume.

export type Vec = [number, number] | [number, number, number];
export interface U { i: number; n: number; r(k: number): number; g(k: number): number }
export type Shape = (u: U, t: number) => Vec;
export interface Region { x: number; y: number; w: number; h: number } // viewport fractions

const W = 1920, H = 1080, TAU = Math.PI * 2;
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const gauss = (i: number, k: number) => Math.sqrt(-2 * Math.log(Math.max(1e-6, rnd(i, k)))) * Math.cos(TAU * rnd(i, k + 0.5));

export const shapes: Record<string, Shape> = {};
export function define(name: string, fn: Shape) { shapes[name] = fn; }

// ---- shapes -----------------------------------------------------------------

define('scatter', (u, t) => [
  u.r(1) * W + Math.sin(t * 0.07 + u.r(2) * TAU) * 40,
  u.r(3) * H + Math.cos(t * 0.05 + u.r(4) * TAU) * 40,
  u.r(9) * 2 - 1,
]);

// Many small groups, each on its own path: agents.
define('swarm', (u, t) => {
  const K = 14, k = u.i % K;
  const cx = W * (0.12 + 0.76 * rnd(k, 10)) + Math.sin(t * (0.12 + 0.1 * rnd(k, 11)) + k) * W * 0.09;
  const cy = H * (0.15 + 0.7 * rnd(k, 12)) + Math.cos(t * (0.1 + 0.1 * rnd(k, 13)) + k * 2) * H * 0.09;
  const a = u.r(1) * TAU + t * (0.5 + u.r(2) * 0.7), rad = 14 + u.r(3) * 40;
  return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, rnd(k, 14) * 2 - 1];
});

// A slowly turning sphere, lit by depth.
define('sphere', (u, t) => {
  const y = 1 - 2 * ((u.i + 0.5) / u.n), r = Math.sqrt(1 - y * y);
  const phi = u.i * 2.399963 + t * 0.25; // golden angle spiral
  const x = Math.cos(phi) * r, z = Math.sin(phi) * r;
  const tilt = 0.35, yy = y * Math.cos(tilt) - z * Math.sin(tilt), zz = y * Math.sin(tilt) + z * Math.cos(tilt);
  const R = 400 * (1 + 0.12 * zz);
  return [W / 2 + x * R, H / 2 + yy * R, zz];
});

// Double helix turning on its long axis.
define('helix', (u, t) => {
  const strand = u.i % 2, s = (u.r(1) * 2 - 1), x = W / 2 + s * W * 0.42;
  const a = s * 9 + t * 0.9 + strand * Math.PI;
  const rung = u.i % 11 === 0; // a few particles sit on the rungs between strands
  const k = rung ? (u.r(2) * 2 - 1) : (strand ? -1 : 1);
  return [x, H / 2 + Math.sin(a) * 210 * k + u.g(3) * 3, Math.cos(a) * k];
});

// Spiral galaxy: two arms, inner stars faster.
define('vortex', (u, t) => {
  const arm = u.i % 2, d = Math.pow(u.r(1), 0.6), R = 30 + d * 480;
  const a = arm * Math.PI + d * 5.2 + t * (0.5 - d * 0.35) + u.g(2) * 0.22;
  return [W / 2 + Math.cos(a) * R * 1.25, H / 2 + Math.sin(a) * R * 0.62, Math.sin(a)];
});

// A sheet of rows rippling in perspective.
define('wave', (u, t) => {
  const cols = 90, rows = Math.max(1, Math.floor(u.n / cols));
  const c = u.i % cols, r = Math.floor(u.i / cols) % rows;
  const zf = r / (rows - 1 || 1);               // 0 far · 1 near
  const persp = 0.45 + zf * 0.75;
  const x = W / 2 + ((c / (cols - 1)) - 0.5) * W * 1.15 * persp;
  const y0 = H * 0.32 + zf * H * 0.5;
  const h = Math.sin(c * 0.22 + t * 1.1 + r * 0.35) * 46 * persp + Math.sin(c * 0.07 - t * 0.6) * 30 * persp;
  return [x, y0 + h, zf * 2 - 1];
});

// A river: particles stream left to right along a meandering band.
define('river', (u, t) => {
  const span = W * 1.1, x = ((u.r(1) * span + t * (40 + u.r(2) * 70)) % span) - W * 0.05;
  const y = H * 0.5 + Math.sin(x / 260 + t * 0.4) * 140 + Math.sin(x / 90 - t) * 18 + u.g(3) * 46;
  return [x, y, u.r(4) * 2 - 1];
});

// Two flowing tracks: a timeline.
define('timeline', (u, t) => {
  const top = u.i % 2 === 0, span = W * 0.88;
  const x = W * 0.06 + ((u.r(1) * span + t * (top ? 18 : 10)) % span);
  return [x, (top ? H * 0.38 : H * 0.62) + u.g(2) * 3, top ? 0.6 : -0.4];
});

define('ring', (u, t) => {
  const a = u.r(1) * TAU + t * 0.06, R = 360 + u.g(2) * 7;
  return [W / 2 + Math.cos(a) * R, H / 2 + Math.sin(a) * R * 0.92, Math.sin(a)];
});

define('grid', (u, t) => {
  const cols = 60, rows = Math.ceil(u.n / cols);
  const c = u.i % cols, r = Math.floor(u.i / cols);
  const pulse = Math.sin(c * 0.3 + r * 0.3 - t * 1.4) * 0.5 + 0.5;
  return [W * 0.08 + c / (cols - 1) * W * 0.84, H * 0.1 + r / (rows - 1 || 1) * H * 0.8, pulse * 2 - 1];
});

// Two clusters, then one: the k-means feel of the old hero.
define('clusters', (u, t) => {
  const K = 4, k = u.i % K, a = k / K * TAU + t * 0.12;
  const cx = W / 2 + Math.cos(a) * 360, cy = H / 2 + Math.sin(a) * 230;
  return [cx + u.g(1) * 70, cy + u.g(2) * 70, Math.sin(a)];
});

// Particles sample a set of points, with a little jitter.
export function fromPoints(name: string, pts: [number, number][]) {
  define(name, (u, t) => {
    const p = pts[u.i % pts.length];
    return [p[0] + u.g(1) * 1.4 + Math.sin(t * 0.8 + u.r(4) * TAU) * 1.2,
            p[1] + u.g(2) * 1.4 + Math.cos(t * 0.8 + u.r(5) * TAU) * 1.2, u.r(6) * 0.6];
  });
}

export function fromText(name: string, text: string, opts: { size?: number; font?: string; step?: number } = {}) {
  const size = opts.size || 340;
  const font = opts.font || `500 ${size}px "Helvetica Neue", Helvetica, Inter, Arial, sans-serif`;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000'; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, W / 2, H / 2);
  const data = g.getImageData(0, 0, W, H).data, pts: [number, number][] = [], step = opts.step || 6;
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
  for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(rnd(i, 99) * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
  fromPoints(name, pts.length ? pts : [[W / 2, H / 2]]);
}

// ---- field ------------------------------------------------------------------

interface P { x: number; y: number; z: number; vx: number; vy: number; k: number; size: number; accent: boolean }

export interface FieldOptions {
  n?: number;
  opacity?: number;        // ink strength 0..1
  region?: Region;         // where the stage is fitted, in viewport fractions
  trail?: number;          // 0 = no trail, 0.9 = long trail
  bg?: [number, number, number];
  ink?: [number, number, number];
  accent?: [number, number, number];
}

export class Field {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private P: P[] = [];
  private U: U;
  private n: number;
  private dpr = 1;
  private view = { s: 1, ox: 0, oy: 0 };
  private shape = 'scatter';
  private op = 0;
  private opTarget: number;
  private running = false;
  private last = 0;
  private t0 = performance.now();
  private mouse = { x: -1e4, y: -1e4 };
  private scrollY = 0;
  private visible = true;
  opts: Required<FieldOptions>;

  constructor(canvas: HTMLCanvasElement, opts: FieldOptions = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.opts = {
      n: opts.n ?? 1800, opacity: opts.opacity ?? 0.5, region: opts.region ?? { x: 0, y: 0, w: 1, h: 1 },
      trail: opts.trail ?? 0.72, bg: opts.bg ?? [250, 250, 248], ink: opts.ink ?? [12, 12, 12], accent: opts.accent ?? [224, 168, 0],
    };
    this.n = this.opts.n;
    this.opTarget = this.opts.opacity;
    const self = this;
    this.U = { i: 0, n: this.n, r(k) { return rnd(this.i, k); }, g(k) { return gauss(this.i, k); } };
    for (let i = 0; i < this.n; i++) {
      this.U.i = i;
      this.P.push({ x: this.U.r(1) * W, y: this.U.r(3) * H, z: 0, vx: 0, vy: 0,
        k: 0.006 + this.U.r(7) * 0.014, size: 1.4 + this.U.r(8) * 1.6, accent: this.U.r(11) < 0.035 });
    }
    this.resize();
    addEventListener('resize', () => self.resize());
    addEventListener('pointermove', (e) => { self.mouse = self.toStage(e.clientX, e.clientY); }, { passive: true });
    addEventListener('pointerleave', () => { self.mouse = { x: -1e4, y: -1e4 }; });
    addEventListener('scroll', () => { self.scrollY = scrollY; }, { passive: true });
    document.addEventListener('visibilitychange', () => { self.visible = !document.hidden; });
  }

  private toStage(cx: number, cy: number) {
    return { x: (cx - this.view.ox) / this.view.s, y: (cy - this.view.oy) / this.view.s };
  }

  setColors(c: { bg?: [number, number, number]; ink?: [number, number, number] }) {
    if (c.bg) this.opts.bg = c.bg;
    if (c.ink) this.opts.ink = c.ink;
    this.clear();
  }

  setRegion(r: Region) { this.opts.region = r; this.resize(); }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = innerWidth, h = innerHeight;
    this.canvas.width = w * this.dpr; this.canvas.height = h * this.dpr;
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    const r = this.opts.region, rw = w * r.w, rh = h * r.h;
    const s = Math.min(rw / W, rh / H) * 1.05;
    this.view = { s, ox: w * r.x + (rw - W * s) / 2, oy: h * r.y + (rh - H * s) / 2 };
    this.clear();
  }

  set(shape: string, opacity?: number) {
    if (shape === 'none') { this.opTarget = 0; return; }
    if (shapes[shape]) this.shape = shape;
    this.opTarget = opacity ?? this.opts.opacity;
  }
  get current() { return this.shape; }

  private step(t: number) {
    const fn = shapes[this.shape] || shapes.scatter;
    const m = this.mouse, R = 110, R2 = R * R;
    for (let i = 0; i < this.n; i++) {
      const p = this.P[i]; this.U.i = i;
      const v = fn(this.U, t);
      p.vx = (p.vx + (v[0] - p.x) * p.k) * 0.88;
      p.vy = (p.vy + (v[1] - p.y) * p.k) * 0.88;
      const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const f = (1 - d2 / R2) * 2.4 / Math.sqrt(d2 + 1); p.vx += dx * f; p.vy += dy * f; }
      p.x += p.vx; p.y += p.vy;
      p.z += ((v[2] ?? 0) - p.z) * 0.08;
    }
    this.op += (this.opTarget - this.op) * 0.035;
  }

  private clear() {
    const [r, g, b] = this.opts.bg;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.fillStyle = `rgb(${r},${g},${b})`;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private draw(trail: boolean) {
    const ctx = this.ctx, [br, bg, bb] = this.opts.bg;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = trail ? `rgba(${br},${bg},${bb},${(1 - this.opts.trail).toFixed(3)})` : `rgb(${br},${bg},${bb})`;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    if (this.op < 0.005) return;
    // A slow camera: drift plus a little scroll parallax.
    const t = (performance.now() - this.t0) / 1000;
    const driftX = Math.sin(t * 0.05) * 14, driftY = Math.cos(t * 0.04) * 10 - this.scrollY * 0.04;
    const s = this.view.s * this.dpr;
    ctx.setTransform(s, 0, 0, s, (this.view.ox + driftX) * this.dpr, (this.view.oy + driftY) * this.dpr);
    const [ir, ig, ib] = this.opts.ink, [ar, ag, ab] = this.opts.accent;
    // Three depth bands, far to near, so near particles paint on top.
    for (let band = 0; band < 3; band++) {
      const lo = band === 0 ? -2 : band === 1 ? -0.33 : 0.33, hi = band === 0 ? -0.33 : band === 1 ? 0.33 : 2;
      const depth = [0.35, 0.65, 1][band], grow = [0.75, 1, 1.35][band];
      ctx.fillStyle = `rgba(${ir},${ig},${ib},${(this.op * depth).toFixed(3)})`;
      for (const p of this.P) {
        if (p.accent || p.z < lo || p.z >= hi) continue;
        const sz = p.size * grow;
        ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
    }
    ctx.fillStyle = `rgba(${ar},${ag},${ab},${Math.min(1, this.op * 1.8).toFixed(3)})`;
    for (const p of this.P) {
      if (!p.accent) continue;
      const sz = p.size * (1.6 + p.z * 0.4);
      ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
    }
  }

  private loop = (now: number) => {
    if (!this.running) return;
    if (this.visible && now - this.last > 15) { this.last = now; this.step((now - this.t0) / 1000); this.draw(true); }
    requestAnimationFrame(this.loop);
  };

  start() { if (!this.running) { this.running = true; requestAnimationFrame(this.loop); } }

  /** Jump to the settled state and paint one still frame (reduced motion, screenshots). */
  settle(iterations = 500) {
    const t = (performance.now() - this.t0) / 1000;
    for (let k = 0; k < iterations; k++) { this.step(t); this.op = this.opTarget; }
    this.draw(false);
  }
}
