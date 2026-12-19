// Clase 2 · orden de las láminas. Toma de REG las de la clase 1 por id, ajusta tiempos y algunas notas,
// renumera los bloques (03→02, 04→03, 05→04, 07→05) y registra cada bloque con el Deck.act original.
(() => {
  const ren = { '03': '02', '04': '03', '05': '04', '07': '05', '06': '06' };
  const NEW = new Set(['c2-portada', 'c2-quiz', 'c2-hoy', 'salida', 'gmail', 'demo-politica', 'lab2', 'demo-dos', 'demo-trampa', 'gracias2', 'demo-muse']);
  const fix = (s) => (typeof s.html === 'string' && !NEW.has(s.id)
    ? { ...s, html: s.html.replace(/(class="t-label">)0(\d) · /, (m, a, d) => `${a}${ren['0' + d] ?? '0' + d} · `) }
    : s);

  // Ajustes para 1 h 30: tiempos más cortos y notas que ahora siguen a otra lámina.
  const tweak = {
    todo: {
      time: 60,
    },
    caparazon: { time: 240 },
    correa: { time: 180 },
    regla: {
      time: 60,
    },
    riemann: { time: 180 },
    anatomia: { time: 180 },
    boris: { time: 120 },
    skill: { time: 180 },
    nocero: { time: 120 },
    tecnicas: { time: 300 },
    dorado: { time: 240 },
    inyeccion: {
      time: 120,
    },
    semaforo: { time: 180 },
    reglas: { time: 120 },
    valor: { time: 120, label: '06 · Escalar o parar' },
    escalar: { time: 180, label: '06 · Escalar o parar' },
    lunes: { time: 120, label: 'Cierre' },
  };

  const blocks = [
    ['Apertura', ['c2-portada', 'c2-quiz', 'c2-hoy']],
    ['01 · Repaso', ['salida']],
    ['02 · Todo es agente', ['todo', 'gmail', 'caparazon', 'correa', 'demo-muse', 'regla']],
    ['03 · Construir', ['riemann', 'anatomia', 'boris', 'demo-politica', 'lab2', 'skill']],
    ['04 · Revisar', ['demo-dos', 'nocero', 'tecnicas', 'dorado']],
    ['05 · Seguridad', ['demo-trampa', 'inyeccion', 'semaforo', 'reglas']],
    ['06 · Escalar o parar', ['valor', 'escalar']],
    ['Cierre', ['lunes', 'gracias2']],
  ];

  blocks.forEach(([label, ids], n) => {
    const list = ids.map((id) => {
      if (!REG[id]) throw new Error('Lámina no encontrada: ' + id);
      const { label: _, ...s } = REG[id];
      return fix({ ...s, ...(tweak[id] || {}) });
    });
    Deck._act(n + 1, label, list);
  });
})();
