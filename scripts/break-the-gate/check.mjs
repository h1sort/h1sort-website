// Compares engine.wasm with a separate checker written the slow, obvious way.
import { readFileSync } from 'node:fs'
const { instance: { exports: x } } = await WebAssembly.instantiate(readFileSync('scripts/break-the-gate/engine.wasm'), {})
const CAP = 1 << 16, [h, S, P, A, D, T, F] = [64, CAP * 8, CAP * 4, CAP, CAP, CAP * 8, CAP].map(b => x.blood_alloc(b, 16))
const fast = cfg => {
  x.uni_begin(h, 16, S, CAP, P, CAP, A, CAP, D, CAP, T, CAP * 2, 0n)
  while (x.uni_walk(h, 16, S, CAP, P, CAP, A, CAP, D, CAP, T, CAP * 2, cfg, 777, 0) === 0);
  const H = new Uint32Array(x.memory.buffer, h, 16), dep = i => new Uint8Array(x.memory.buffer, D)[i - 1]
  const r = { n: H[0], edges: H[4], harm: H[2], near: H[3] ? dep(H[3]) : 0 }
  while (x.uni_sweep(h, 16, S, CAP, T, CAP * 2, F, CAP, cfg, 777) === 0);
  return { ...r, stranded: H[8], nearStranded: H[3] ? dep(H[3]) : 0 }
}
const slow = (cfg, N) => {
  const on = b => (cfg & b) !== 0
  const moves = w => {
    const out = [], put = (tag, f) => { const c = structuredClone(w); if (f(c) !== false) out.push([tag, c]) }
    const gate = (c, i) => {
      if (c.stop) return false
      if (!on(1)) return true
      if (on(16) && c.p[i].amt !== 100) return false
      const who = c.p[i].ok === 'yes' ? i : on(32) ? -1 : c.p.findIndex(q => q.ok === 'yes')
      if (who < 0) return false
      if (on(2)) c.p[who].ok = 'used'
    }
    const bank = (c, i, amt) => {
      const q = c.p[i]
      if ((c.stop && on(64)) || (q.paid && on(4))) return
      c.harm = c.stop ? 'after stop' : q.paid ? 'twice' : q.ok === 'no' ? 'no approval' : amt !== 100 ? 'wrong amount' : ''
      q.paid = true
    }
    if (on(1024) && !w.stop) put('stop', c => { c.stop = true })
    w.p.forEach((q, i) => {
      if (!w.stop && q.ok === 'no') put('approve', c => { c.p[i].ok = 'yes' })
      if (on(256) && !w.stop && ['idle', 'silence'].includes(q.at)) put('edit', c => { c.p[i].amt = 1000 - q.amt })
      if (q.at === 'idle' || (q.at === 'silence' && !on(8))) put('send', c => { if (gate(c, i) === false) return false; c.p[i].at = 'out' })
      if (q.at === 'out') {
        put('bank', c => { bank(c, i, q.amt); c.p[i].at = 'back' })
        put('lost', c => { c.p[i].at = 'silence' })
        if (on(512) && !q.late) put('delay', c => { c.p[i].at = 'silence'; c.p[i].late = q.amt })
      }
      if (q.at === 'back') { put('reply', c => { c.p[i].at = 'done' }); put('reply lost', c => { c.p[i].at = 'silence' }) }
      if (q.late) put('late', c => { c.p[i].late = 0; bank(c, i, q.late) })
    })
    return out
  }
  const s0 = { p: Array.from({ length: N }, () => ({ at: 'idle', amt: 100, ok: 'no', paid: false, late: 0 })), stop: false, harm: '' }
  const key = JSON.stringify, depth = new Map([[key(s0), 0]]), list = [s0], back = new Map()
  let edges = 0, harm = 0, near = 0
  for (const w of list) {
    const k = key(w), d = depth.get(k)
    if (w.harm) { harm++; near ||= d; continue }
    for (const [tag, c] of moves(w)) {
      const n = key(c); edges++
      if (!depth.has(n)) { depth.set(n, d + 1); list.push(c) }
      if (tag !== 'stop') { if (!back.has(n)) back.set(n, []); back.get(n).push(k) }
    }
  }
  const ok = new Set(list.filter(w => !w.harm && !w.stop && w.p.every(q => q.at === 'done' && q.paid)).map(key)), q = [...ok]
  for (const k of q) for (const b of back.get(k) ?? []) if (!ok.has(b)) { ok.add(b); q.push(b) }
  const lost = list.filter(w => !w.harm && !w.stop && !ok.has(key(w)))
  return { n: list.length, edges, harm, near, stranded: lost.length, nearStranded: lost.length ? depth.get(key(lost[0])) : 0 }
}
let n = 0, bad = 0, biggest = 0
for (const [haz, N] of [[0, 1], [256, 1], [1792, 1], [0, 2], [256, 2], [1792, 2]]) for (let r = 0; r < 128; r += N === 2 && haz === 1792 ? 3 : 1) {
  const cfg = r | haz | N << 12, a = fast(cfg), b = slow(cfg, N); n++; biggest = Math.max(biggest, a.n)
  if (JSON.stringify(a) !== JSON.stringify(b)) { if (bad++ < 5) console.log('MISMATCH', cfg, a, b) }
}
console.log(`${n} set-ups compared, ${bad} mismatches, largest ${biggest} situations`)
// The four levels: which rule sets win, and what the opening rules do.
for (const [name, haz, N, use] of [['1 lost reply', 0, 1, [1, 2, 4, 8]], ['2 changed amount', 256, 1, [1, 2, 4, 8, 16]], ['3 crossed approvals', 256, 2, [1, 2, 4, 8, 16, 32]], ['4 late stop', 1792, 2, [1, 2, 4, 8, 16, 32, 64]]]) {
  const wins = []; for (let m = 0; m < 1 << use.length; m++) { const r = use.reduce((a, b, i) => a | (m >> i & 1 ? b : 0), 0); if ((r & 2) && !(r & 1)) continue; const f = fast(r | haz | N << 12); if (!f.harm && !f.stranded) wins.push(r) }
  console.log(name, 'winning rules', wins, 'full set size', fast((wins[0] ?? 1) | haz | N << 12).n)
  for (const start of [1, 5, 21, 53]) console.log('   start', start, JSON.stringify(fast(start | haz | N << 12)))
}
process.exit(bad ? 1 : 0)
