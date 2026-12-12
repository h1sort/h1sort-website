// Act 4 · Todo es agente: el modelo al centro y un caparazón de control alrededor. Prompt, RAG y copiloto no son
// alternativas al agente, son piezas o configuraciones de uno. Lo que se decide es cuánta correa le das. Preguntas a la mitad.
(() => {
  Deck.css(`
    #s-todo .tg { display: grid; grid-template-columns: 1040px 1fr; gap: 80px; align-items: center; height: 100%; }
    #s-todo .tg .frame { width: 1040px; height: 585px; border-color: var(--faint); }
    #s-todo .tg .frame img { object-fit: cover; }
    #s-todo .tg .big { font-size: 110px; font-weight: 500; letter-spacing: -0.035em; line-height: 1; margin: 0 0 30px; }
    #s-todo .tg .big em { font-weight: 500; }
    #s-todo .tg p { font-size: 36px; color: var(--dim); margin: 0; line-height: 1.3; }

    #s-caparazon .cp { display: grid; grid-template-columns: 660px 1fr; gap: 70px; align-items: center; }
    #s-caparazon svg { width: 660px; height: 660px; }
    #s-caparazon svg .r { fill: none; stroke: var(--faint); stroke-width: 2; transition: stroke 0.4s var(--ease), stroke-width 0.4s var(--ease); }
    #s-caparazon svg .r.ctl { stroke-dasharray: 10 12; }
    #s-caparazon svg .core { fill: none; stroke: var(--fg); stroke-width: 3; }
    #s-caparazon svg text { font-family: var(--mono); font-size: 21px; letter-spacing: .2em; fill: var(--dim); text-anchor: middle; text-transform: uppercase; transition: fill 0.4s var(--ease); }
    #s-caparazon svg .ct { font-family: var(--sans); font-size: 44px; letter-spacing: 0; fill: var(--fg); text-transform: none; font-weight: 500; }
    #s-caparazon svg .cs { font-family: var(--sans); font-size: 22px; letter-spacing: 0; fill: var(--dim); text-transform: none; }
    #s-caparazon svg .arr { fill: none; stroke: var(--accent); stroke-width: 3; opacity: 0; transition: opacity 0.4s var(--ease); }
    #s-caparazon[data-at="1"] .g-ctx .r, #s-caparazon[data-at="2"] .g-tool .r, #s-caparazon[data-at="3"] .g-ctx .r, #s-caparazon[data-at="3"] .g-tool .r,
    #s-caparazon[data-at="4"] .r { stroke: var(--accent); stroke-width: 3; }
    #s-caparazon[data-at="1"] .g-ctx text, #s-caparazon[data-at="2"] .g-tool text, #s-caparazon[data-at="3"] .g-ctx text, #s-caparazon[data-at="3"] .g-tool text,
    #s-caparazon[data-at="4"] .g-ctl text { fill: var(--accent); }
    #s-caparazon[data-at="4"] .arr { opacity: 1; }
    #s-caparazon .ls { list-style: none; padding: 0; margin: 0; }
    #s-caparazon .ls li { display: grid; grid-template-columns: 210px 1fr; gap: 24px; padding: 18px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    #s-caparazon .ls li:last-child { border-bottom: 2px solid var(--hair); }
    #s-caparazon .ls .k { font-size: 38px; font-weight: 500; }
    #s-caparazon .ls .v { font-size: 29px; color: var(--dim); line-height: 1.35; }
    #s-caparazon .ls li.ag .k { color: var(--accent); }

    #s-correa .dials { max-width: 1680px; margin-top: 10px; }
    #s-correa .dial { display: grid; grid-template-columns: 300px 260px 1fr 260px; gap: 28px; align-items: center; padding: 26px 0; border-top: 2px solid var(--hair); }
    #s-correa .dial:last-child { border-bottom: 2px solid var(--hair); }
    #s-correa .dial .n { font-size: 38px; font-weight: 500; }
    #s-correa .dial .lo, #s-correa .dial .hi { font-family: var(--mono); font-size: 22px; color: var(--dim); }
    #s-correa .dial .hi { text-align: right; }
    #s-correa .track { position: relative; height: 4px; background: var(--hair); border-radius: 2px; --w: calc(var(--p0) * 100%); }
    #s-correa[data-at="1"] .track { --w: calc(var(--p1) * 100%); }
    #s-correa[data-at="2"] .track { --w: calc(var(--p2) * 100%); }
    #s-correa[data-at="3"] .track { --w: calc(var(--p3) * 100%); }
    #s-correa[data-at="4"] .track { --w: calc(var(--p4) * 100%); }
    #s-correa .task { font-size: 40px; font-weight: 500; margin: 0 0 18px; min-height: 52px; }
    #s-correa .task span { display: none; } #s-correa .task span.t0 { display: inline; }
    #s-correa[data-at="1"] .task .t0, #s-correa[data-at="2"] .task .t0, #s-correa[data-at="3"] .task .t0, #s-correa[data-at="4"] .task .t0 { display: none; }
    #s-correa[data-at="1"] .task .t1, #s-correa[data-at="2"] .task .t2, #s-correa[data-at="3"] .task .t3, #s-correa[data-at="4"] .task .t4 { display: inline; }
    #s-correa .task .t4 { color: var(--good); } #s-correa .task .t3 { color: var(--bad); }
    #s-correa .task small { font-family: var(--mono); font-size: 22px; letter-spacing: .2em; color: var(--accent); margin-right: 18px; }
    #s-correa .track::after { content: ""; position: absolute; left: 0; top: 0; height: 4px; width: var(--w); background: var(--accent); border-radius: 2px; transition: width 0.7s var(--ease); }
    #s-correa .track .d { position: absolute; top: 50%; left: var(--w); width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 8px rgba(245, 197, 66, 0.18); transition: left 0.7s var(--ease); }
    #s-correa .foot { margin-top: 40px; font-size: 34px; color: var(--dim); }

    #s-mismo .mm { list-style: none; padding: 0; margin: 0; max-width: 1680px; }
    #s-mismo .mm li { display: grid; grid-template-columns: 300px 1fr; padding: 22px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    #s-mismo .mm li:last-child { border-bottom: 2px solid var(--hair); }
    #s-mismo .mm .r { font-family: var(--mono); font-size: 22px; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); line-height: 1.4; }
    #s-mismo .mm .r small { display: block; font-size: 19px; color: var(--faint); letter-spacing: .1em; }
    #s-mismo .mm .q { font-size: 36px; line-height: 1.3; }
    #s-mismo .mm .q span { display: block; font-size: 27px; color: var(--dim); margin-top: 6px; }

    #s-regla .rg { font-size: 92px; font-weight: 500; letter-spacing: -0.025em; line-height: 1.08; max-width: 1560px; margin: 0 0 56px; }
    #s-regla .cost { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; max-width: 1500px; }
    #s-regla .cost div { border-top: 2px solid var(--faint); padding-top: 18px; font-size: 32px; color: var(--dim); }
    #s-regla .cost b { display: block; font-size: 40px; color: var(--fg); font-weight: 500; margin-bottom: 6px; }

    #s-preguntas .t-hero { font-size: 200px; }
  `);

  // Configuraciones de la correa: [nombre, herramientas, vueltas, quién aprueba], de 0 (corta) a 1 (larga).
  // Clase 2: un mismo agente; cada tarea mueve las perillas [tarea, herramientas, vueltas, quién aprueba].
  const CONF = [['Resumir la junta de ayer', 0.04, 0.04, 0.04], ['Contestar con la política de viáticos', 0.3, 0.22, 0.06],
    ['Armar el reporte de gastos del mes', 0.68, 0.74, 0.72], ['Pagar facturas a proveedores', 0.95, 0.9, 0.92], ['Pagar facturas, bien hecho', 0.95, 0.5, 0.04]];
  const dial = (name, lo, hi, col) => `
    <div class="dial"><span class="n">${name}</span><span class="lo">${lo}</span>
      <div class="track" style="${CONF.map((c, i) => `--p${i}:${c[col]}`).join(';')}"><span class="d"></span></div>
      <span class="hi">${hi}</span></div>`;

  Deck.act(4, '03 · Todo es agente', [
    {
      id: 'todo',
      title: 'Everything’s computer',
      time: 90,
      class: 'middle',
      particles: { shape: 'loop', opacity: 0.12 },
      html: `
        <div class="tg">
          <div class="frame"><img src="assets/everythings-computer.jpg" alt="Meme: Everything's computer!"></div>
          <div>
            <p class="big" data-step="1">Todo es <em>agente</em>.</p>
            <p data-step="1">Prompt, copiloto, RAG: no compiten con el agente. Son partes de uno.</p>
          </div>
        </div>`,
    },
    {
      id: 'caparazon',
      title: 'El modelo al centro, el caparazón lo hace agente',
      time: 270,
      particles: { shape: 'loop', opacity: 0.08 },
      html: `
        <div class="t-label">03 · Todo es agente</div>
        <h2 class="t-title">El caparazón es lo que lo hace agente</h2>
        <div class="cp">
          <svg viewBox="0 0 700 700" aria-hidden="true">
            <g class="g-ctl"><circle class="r ctl" cx="350" cy="350" r="330"/><text x="350" y="68">control</text></g>
            <path class="arr" d="M 590 120 A 330 330 0 0 1 668 260"/><path class="arr" d="M 652 248 L 669 266 L 680 243"/>
            <g class="g-tool"><circle class="r" cx="350" cy="350" r="250"/><text x="350" y="148">herramientas</text></g>
            <g class="g-ctx"><circle class="r" cx="350" cy="350" r="170"/><text x="350" y="226">contexto</text></g>
            <circle class="core" cx="350" cy="350" r="95"/>
            <text class="ct" x="350" y="352">LLM</text><text class="cs" x="350" y="384">predice texto</text>
          </svg>
          <ul class="ls">
            <li><span class="k">Prompt</span><span class="v">Lo que le pides. Entra por el centro.</span></li>
            <li data-step="1"><span class="k">Contexto</span><span class="v">Lo que lee: tus documentos, tu archivo abierto, el historial.</span></li>
            <li data-step="2"><span class="k">RAG</span><span class="v">Una herramienta: busca en tus documentos y trae lo relevante al contexto.</span></li>
            <li data-step="3"><span class="k">Copiloto</span><span class="v">Un agente dentro de tu app, con la correa corta: tú apruebas cada paso.</span></li>
            <li class="ag" data-step="4"><span class="k">Agente</span><span class="v">El caparazón completo: ciclo, herramientas, permisos y cuándo parar.</span></li>
          </ul>
        </div>`,
    },
    {
      id: 'correa',
      title: 'Mismo agente, tres perillas',
      time: 240,
      particles: { shape: 'loop', opacity: 0.08 },
      counter: ['Solo lee', 'Lee documentos', 'Varios sistemas', '¿Debería?', 'Tú apruebas cada pago'],
      steps: 4,
      html: `
        <div class="t-label">03 · La pregunta que sí sirve</div>
        <h2 class="t-title">Mismo agente, tres perillas</h2>
        <p class="task"><small>LA TAREA</small>${CONF.map((c, i) => `<span class="t${i}">${c[0]}</span>`).join('')}</p>
        <div class="dials">
          ${dial('Herramientas', 'solo lee', 'actúa en sistemas', 1)}
          ${dial('Vueltas', 'una respuesta', 'las que necesite', 2)}
          ${dial('Quién aprueba', 'tú, cada paso', 'tú, al final', 3)}
        </div>
        <p class="foot">No cambias de herramienta. Cambias las perillas.</p>`,

    },
    {
      id: 'mismo',
      title: 'El mismo tema, más correa cada vez',
      time: 180,
      particles: { shape: 'loop', opacity: 0.08 },
      html: `
        <div class="t-label">03 · Un ejemplo: viáticos</div>
        <h2 class="t-title">El mismo tema, más correa cada vez</h2>
        <ul class="mm">
          <li><span class="r">Chat<small>sin herramientas</small></span><span class="q">"Redáctame un correo para pedir el reembolso de mi viaje."<span>Texto genérico, bien escrito.</span></span></li>
          <li data-step="1"><span class="r">Copiloto<small>lee tu archivo</small></span><span class="q">En Outlook: "Contesta este hilo con los montos del Excel adjunto."<span>Usa lo que tienes abierto; tú envías.</span></span></li>
          <li data-step="2"><span class="r">Con RAG<small>busca en documentos</small></span><span class="q">"¿Cuánto puedo gastar en hotel en Monterrey según la política?"<span>Responde con la política vigente y la cita.</span></span></li>
          <li data-step="3"><span class="r">Autónomo<small>actúa y da vueltas</small></span><span class="q">"Revisa mis recibos del mes, arma el reporte, marca lo que excede la política y déjamelo para aprobar."<span>Varios pasos, varios sistemas, y tú apruebas al final.</span></span></li>
        </ul>`,
    },
    {
      id: 'regla',
      title: 'La correa más corta que resuelva el problema',
      time: 120,
      particles: { shape: 'loop', opacity: 0.1 },
      html: `
        <div class="t-label">03 · La regla</div>
        <p class="rg">Abre las perillas solo lo que la tarea necesita.</p>
        <div class="cost">
          <div data-step="1"><b>Más caro</b>Cada vuelta consume tokens y cada herramienta cuesta integrarla.</div>
          <div data-step="1"><b>Más lento</b>Un agente da muchas vueltas antes de contestar.</div>
          <div data-step="1"><b>Más que revisar</b>Cada vuelta del ciclo puede equivocarse.</div>
        </div>`,
    },
    {
      id: 'preguntas',
      title: 'Preguntas',
      time: 300,
      class: 'center',
      label: 'A la mitad',
      particles: { shape: 'swarm', opacity: 0.3 },
      html: `
        ${Timer.html(5)}
        <div class="t-label">A la mitad del camino</div>
        <h2 class="t-hero">¿Preguntas?</h2>
        <p class="t-sub" style="margin-top:36px">Lo que sigue: construimos. Piensa en una tarea que repites cada semana.</p>`,
    },
  ]);
})();
