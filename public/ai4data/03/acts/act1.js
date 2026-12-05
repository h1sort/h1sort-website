// Act 1 · Apertura: portada, repaso de la sesión 02, fe de erratas, pendientes, agenda.
(() => {
  Deck.css(`
    #s-portada .pt-l { position: absolute; left: var(--pad-x); top: 250px; width: 1000px; }
    #s-portada .pt-title { font-size: 120px; font-weight: 500; letter-spacing: -0.035em; line-height: 1.0; margin: 26px 0 28px; }
    #s-portada .pt-sub { font-size: 44px; color: var(--dim); margin: 0; }
    #s-portada .pt-qrs { position: absolute; right: var(--pad-x); top: 250px; display: grid; grid-template-columns: repeat(2, 250px); gap: 72px; }
    #s-portada .pt-qr { text-align: center; }
    #s-portada .pt-qr .tile { width: 250px; height: 250px; padding: 16px; border-radius: 20px; background: #fff; }
    #s-portada .pt-qr img { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
    #s-portada .pt-qr .url { margin-top: 14px; font-family: var(--mono); font-size: 20px; white-space: nowrap; }

    #s-recuerda .rc { list-style: none; padding: 0; margin: 10px 0 0; max-width: 1600px; counter-reset: q; }
    #s-recuerda .rc li { counter-increment: q; display: grid; grid-template-columns: 90px 1fr; padding: 28px 0; border-top: 2px solid var(--hair); font-size: 48px; line-height: 1.2; letter-spacing: -0.01em; }
    #s-recuerda .rc li:last-child { border-bottom: 2px solid var(--hair); }
    #s-recuerda .rc li::before { content: counter(q); font-family: var(--mono); font-size: 30px; color: var(--accent); padding-top: 12px; }

    #s-repaso .rp { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px 56px; margin-top: 10px; }
    #s-repaso .rp > div { border-top: 3px solid var(--fg); padding-top: 18px; }
    #s-repaso .rp .big { font-size: 84px; margin: 12px 0 10px; }
    #s-repaso .rp p { font-size: 28px; color: var(--dim); line-height: 1.3; margin: 0; }

    #s-erratas .er { display: grid; grid-template-columns: 1fr 1fr; gap: 36px 64px; }
    #s-erratas .er > div { border-left: 3px solid var(--accent); padding: 4px 0 4px 30px; }
    #s-erratas .er .was { font-size: 28px; color: var(--faint); text-decoration: line-through; text-decoration-color: var(--bad); margin: 8px 0 10px; }
    #s-erratas .er .is { font-size: 34px; line-height: 1.3; margin: 0; }

    #s-pendientes .pd { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; margin-top: 10px; }
    #s-pendientes .pd h3 { font-size: 48px; font-weight: 500; margin: 14px 0 18px; }
    #s-pendientes .pd p { font-size: 30px; color: var(--dim); line-height: 1.4; margin: 0 0 22px; }

    #s-hoy .hy { list-style: none; padding: 0; margin: 0; max-width: 1560px; }
    #s-hoy .hy li { display: grid; grid-template-columns: 90px 1fr 240px; padding: 16px 0; border-top: 2px solid var(--hair); font-size: 40px; align-items: baseline; }
    #s-hoy .hy li:last-child { border-bottom: 2px solid var(--hair); }
    #s-hoy .hy .n { font-family: var(--mono); font-size: 26px; color: var(--accent); }
    #s-hoy .hy .m { font-family: var(--mono); font-size: 24px; color: var(--dim); text-align: right; }
  `);

  Deck.act(1, 'Apertura', [
    {
      id: 'portada',
      title: 'El prompt es código',
      time: 60,
      particles: { shape: 'knot', opacity: 0.32 },
      html: `
        <div class="pt-l">
          <div class="t-label">Experto en IA Agéntica para Datos · Sesión 03</div>
          <h1 class="pt-title">El prompt es código</h1>
          <p class="pt-sub">Chat e ingeniería de prompts para datos: versión, contexto, ejemplos y ambigüedad, cada uno con su número.</p>
        </div>
        <div class="pt-qrs">
          <div class="pt-qr"><div class="tile"><img src="assets/qr-repo.svg" alt="QR del repositorio"></div><div class="url">github.com/h1sort/ai4data</div></div>
          <div class="pt-qr"><div class="tile"><img src="assets/qr-slides.svg" alt="QR de las diapositivas"></div><div class="url">h1sort.com/ai4data/03</div></div>
        </div>`,
    },
    {
      id: 'recuerda',
      title: 'Sin ver las láminas',
      time: 180,
      particles: { shape: 'cache', opacity: 0.12 },
      html: `
        <div class="t-label">Al chat · sin abrir las láminas del sábado</div>
        <h2 class="t-title">Tres preguntas antes de repasar</h2>
        <ol class="rc">
          <li>¿Qué es más caro para un modelo: leer mil tokens o escribir cien?</li>
          <li data-step="1">¿Por qué un prompt que empieza igual se responde más rápido?</li>
          <li data-step="2">De las tres formas de responder, ¿cuál ganó, y por qué perdió la que calcula?</li>
        </ol>`,
    },
    {
      id: 'repaso',
      title: 'Lo que medimos el sábado',
      time: 180,
      particles: { shape: 'cache', opacity: 0.16 },
      html: `
        <div class="t-label">Sesión 02 · lo que nos llevamos</div>
        <h2 class="t-title">Lo que medimos el sábado</h2>
        <div class="rp">
          <div><div class="t-label">Leer vs escribir</div><div class="big">1,090 · 93</div><p>Tokens leídos en 27 s contra tokens escritos en 29 s, en bonsai local.</p></div>
          <div data-step="1"><div class="t-label">Con caché caliente</div><div class="big accent">0.62 s</div><p>Mismo prompt: la lectura bajó de 27 s a menos de un segundo.</p></div>
          <div data-step="2"><div class="t-label">Máscara del schema</div><div class="big">3 → 10 / 10</div><p>Filas que pasan todas las reglas: libre contra restringida. "Taller Mecánico Rápido" no pasó.</p></div>
          <div data-step="3"><div class="t-label">El modelo calcula</div><div class="big bad">10%</div><p>Exactitud leyendo 50 filas del prompt. Consenso 55%.</p></div>
          <div data-step="4"><div class="t-label">El modelo escribe SQL</div><div class="big">70%</div><p>Consenso 100%, 328 tokens por respuesta.</p></div>
          <div data-step="5"><div class="t-label">El modelo pide SQL</div><div class="big good">80%</div><p>Ve el error y corrige. Un modelo, herramientas y un ciclo: un agente.</p></div>
        </div>`,
    },
    {
      id: 'erratas',
      title: 'Fe de erratas',
      time: 240,
      particles: { shape: 'scatter', opacity: 0.12 },
      html: `
        <div class="t-label">Cuatro cosas que dije mal</div>
        <h2 class="t-title">Fe de erratas</h2>
        <div class="er">
          <div><div class="t-label">Sesión 01 · pérdida</div><p class="was">más cercana a 1 es mejor</p><p class="is">Más baja es mejor. Con caracteres, el piso ronda 1, pero se busca bajar.</p></div>
          <div data-step="1"><div class="t-label">Sesión 01 · costo</div><p class="was">100 mil filas ≈ 1,000 dólares</p><p class="is">100k × 37 = 3.7 M tokens × $8 por millón ≈ <span class="accent">$30</span>. Gracias, Leo.</p></div>
          <div data-step="2"><div class="t-label">Sesión 02 · cuantización</div><p class="was">8 bits = media precisión</p><p class="is"><span class="mono">fp16</span> es <em>half precision</em>. 8 y 4 bits son cuantizados: enteros con una escala.</p></div>
          <div data-step="3"><div class="t-label">Sesión 02 · caché</div><p class="was">el primer carácter se multiplica por todo</p><p class="is">El caché es por <span class="accent">prefijo</span>: lo guardado de cada token depende de todos los anteriores. Cambias el primero y cambia todo lo que sigue.</p></div>
        </div>`,
    },
    {
      id: 'pendientes',
      title: 'Pendientes de la sesión 02',
      time: 180,
      particles: { shape: 'rain', opacity: 0.12 },
      html: `
        <div class="t-label">No nos dio tiempo</div>
        <h2 class="t-title">Pendientes de la sesión 02</h2>
        <div class="pd">
          <div><div class="t-label accent">Tu memo</div><h3>Modelo, estrategia y lugar</h3>
            <p>¿Quién lo tiene? Pega en el chat una línea: qué escogiste y por qué.</p>
            <p>Si no, sigue en <span class="mono">sesiones/02/memo-plantilla.md</span>.</p></div>
          <div data-step="1"><div class="t-label accent">Tarea · el warehouse</div><h3>El modelo dentro de Databricks</h3>
            <p><span class="mono">sesiones/02/lab-warehouse/databricks_ai_query.sql</span> en tu SQL Editor: la verdad con SQL, el modelo calculando, cinco corridas y el modelo escribiendo SQL.</p>
            <p>Regresamos a esto en la sesión 08.</p></div>
        </div>`,
    },
    {
      id: 'hoy',
      title: 'Hoy',
      time: 60,
      particles: { shape: 'pages', opacity: 0.2 },
      html: `
        <div class="t-label">Sesión 03</div>
        <h2 class="t-title">Hoy: cuatro versiones de un prompt</h2>
        <ul class="hy">
          <li><span class="n">v0</span><span>El prompt como archivo · la línea base</span><span class="m">lab 10 min</span></li>
          <li><span class="n">v1</span><span>Contexto: el diccionario de datos</span><span class="m">lab 10 min</span></li>
          <li><span class="n">v2</span><span>Ejemplos resueltos (few-shot)</span><span class="m">demo</span></li>
          <li><span class="n">v3</span><span>Ambigüedad: tu regla, luego la mía</span><span class="m">lab 8 + 8 min</span></li>
          <li><span class="n">?</span><span>Seis preguntas que el prompt nunca vio</span><span class="m">en vivo</span></li>
          <li><span class="n">→</span><span>Tu prompt, con su marcador</span><span class="m">entregable</span></li>
        </ul>`,
    },
  ]);
})();
