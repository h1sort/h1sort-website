// Fondos de AI Agents 101. Cada forma dice algo de la clase; se registran sobre el campo de
// partículas (particles.js) con Particles.define(nombre, (u, t) => [x, y]).
// u.i índice, u.n total, u.r(k) uniforme estable, u.g(k) gaussiana estable, t segundos.
(() => {
  const { W, H } = Particles, TAU = Math.PI * 2;
  const def = Particles.define;

  // Una escalera de cuatro peldaños: prompt, copiloto, RAG, agente.
  def('ladder', (u, t) => {
    const k = u.i % 4, x0 = W * 0.14 + k * W * 0.19, y = H * 0.78 - k * H * 0.15;
    const top = u.r(1) < 0.7;
    return top
      ? [x0 + u.r(2) * W * 0.19, y + u.g(3) * 2 + Math.sin(t * 0.6 + u.r(4) * TAU) * 1.5]
      : [x0 + u.g(5) * 2, y + u.r(6) * H * 0.15];
  });

  // Cuatro cuadrantes: dónde sí y dónde no.
  def('quad', (u, t) => {
    const k = u.i % 4, cx = k % 2 ? W * 0.68 : W * 0.32, cy = k < 2 ? H * 0.32 : H * 0.7;
    const spread = k === 1 ? 130 : 95;                  // arriba a la derecha: el cuadrante peligroso, más disperso
    return [cx + u.g(1) * spread + Math.sin(t * 0.3 + u.r(5) * TAU) * 6,
            cy + u.g(2) * spread * 0.6 + Math.cos(t * 0.3 + u.r(6) * TAU) * 6];
  });

  // El ciclo del agente: un anillo y un grupo que lo recorre (piensa, usa una herramienta, mira, repite).
  def('loop', (u, t) => {
    const head = u.r(1) < 0.25;
    if (head) {
      const a = t * 0.6 + u.g(2) * 0.18, R = 330 + u.g(3) * 14;
      return [W / 2 + Math.cos(a) * R, H / 2 + Math.sin(a) * R];
    }
    const a = u.r(4) * TAU, R = 330 + u.g(5) * 4;
    return [W / 2 + Math.cos(a) * R, H / 2 + Math.sin(a) * R];
  });

  // Un flujo que llega a una compuerta: casi todo pasa, una parte se detiene.
  def('gate', (u, t) => {
    const lane = u.r(1), stop = u.r(2) < 0.18, gx = W * 0.62;
    const x = W * 0.05 + ((u.r(3) * W * 0.9 + t * 60) % (W * 0.9));
    const y = H * 0.3 + lane * H * 0.4;
    if (stop) return [gx - 20 - u.r(4) * 60, y];
    return [x, y + Math.sin(t + u.r(5) * TAU) * 3];
  });
})();
