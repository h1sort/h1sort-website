// Act 2 · La máquina: qué es un modelo de lenguaje, por qué inventa, las piezas y qué es un agente.
(() => {
  Deck.css(`
    #s-autocompleta .ac { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; margin-top: 10px; }
    #s-autocompleta .ac .prompt { font-size: 40px; line-height: 1.25; margin: 0 0 30px; min-height: 100px; }
    #s-autocompleta .ac .prompt span { color: var(--accent); }
    #s-autocompleta .bar { display: grid; grid-template-columns: 220px 1fr 90px; align-items: center; gap: 20px; margin: 0 0 16px; font-size: 32px; }
    #s-autocompleta .bar .w { font-family: var(--mono); font-size: 28px; }
    #s-autocompleta .bar .b { height: 26px; background: var(--fg); transform-origin: left; }
    #s-autocompleta .bar .p { font-family: var(--mono); font-size: 24px; color: var(--dim); text-align: right; }
    #s-autocompleta .col.bad .bar .b { background: var(--accent); }
    #s-autocompleta .take { margin-top: 36px; font-size: 40px; border-left: 3px solid var(--accent); padding-left: 30px; }
    #s-autocompleta .ill { position: absolute; left: var(--pad-x); bottom: 110px; font-family: var(--mono); font-size: 20px; color: var(--faint); }

    #s-inventa .why { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px; margin-top: 20px; }
    #s-inventa .why .box { min-height: 400px; }
    #s-inventa .why h3 { font-size: 44px; font-weight: 500; margin: 0 0 18px; }
    #s-inventa .why p { font-size: 30px; color: var(--dim); margin: 0 0 16px; }
    #s-inventa .why .fix { color: var(--accent); font-size: 28px; }
    #s-inventa .why .k { font-family: var(--mono); font-size: 22px; color: var(--faint); letter-spacing: .2em; margin-bottom: 12px; }

    #s-piezas .pz { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px 40px; max-width: 1680px; }
    #s-piezas .pz .box { padding: 26px 32px; min-height: 220px; }
    #s-piezas .pz h3 { font-size: 40px; font-weight: 500; margin: 0 0 10px; }
    #s-piezas .pz p { font-size: 28px; color: var(--dim); margin: 0; }
    #s-piezas .pz .tag { font-family: var(--mono); font-size: 20px; color: var(--faint); letter-spacing: .18em; text-transform: uppercase; margin-bottom: 10px; }

    #s-agente .ag { display: grid; grid-template-columns: 620px 1fr; gap: 90px; align-items: center; }
    #s-agente .def { font-size: 54px; line-height: 1.2; letter-spacing: -0.01em; margin: 0 0 40px; }
    #s-agente .def em { font-weight: 500; }
    #s-agente .cyc { list-style: none; padding: 0; margin: 0; }
    #s-agente .cyc li { display: grid; grid-template-columns: 70px 1fr; padding: 14px 0; border-top: 2px solid var(--hair); font-size: 34px; }
    #s-agente .cyc li .n { font-family: var(--mono); color: var(--accent); font-size: 26px; padding-top: 6px; }
    #s-agente .cyc li .d { color: var(--dim); }
  `);

  const bars = (rows) => rows.map(([w, p]) =>
    `<div class="bar"><span class="w">${w}</span><span class="b" style="width:${Math.round(p * 100)}%"></span><span class="p">${p.toFixed(2)}</span></div>`).join('');

  Deck.act(2, '01 · La máquina', [
    {
      id: 'autocompleta',
      title: 'Un modelo de lenguaje completa texto',
      time: 240,
      particles: { shape: 'scatter', opacity: 0.25 },
      html: `
        <div class="t-label">01 · La máquina</div>
        <h2 class="t-title">Un modelo de lenguaje completa texto</h2>
        <div class="ac">
          <div class="col">
            <p class="prompt">La capital de Francia es <span>___</span></p>
            ${bars([['París', 0.94], ['una', 0.03], ['la', 0.02], ['Lyon', 0.01]])}
          </div>
          <div class="col bad" data-step="1">
            <p class="prompt">El margen neto de nuestra área en el tercer trimestre fue <span>___</span></p>
            ${bars([['14.2%', 0.19], ['15.1%', 0.17], ['13.8%', 0.16], ['12.9%', 0.14]])}
          </div>
        </div>
        <p class="take" data-step="2">Siempre contesta con lo más <em>probable</em>. Probable no es lo mismo que <em>verdadero</em>.</p>
        <div class="ill">Probabilidades ilustrativas</div>`,
    },
    {
      id: 'inventa',
      title: 'Por qué inventa',
      time: 180,
      particles: { shape: 'split', opacity: 0.15 },
      html: `
        <div class="t-label">01 · La máquina</div>
        <h2 class="t-title">Inventa por tres razones distintas</h2>
        <div class="why">
          <div class="box" data-step="0"><div class="k">01</div><h3>No lo sabe</h3><p>El dato no estaba en lo que leyó, o cambió después.</p><p class="fix">Dale la fuente: el documento, el reporte, el dato.</p></div>
          <div class="box" data-step="1"><div class="k">02</div><h3>No lo tiene</h3><p>Está en tu correo, tu Excel o tu sistema, y nadie se lo dio.</p><p class="fix">Conéctalo o pégale el contexto.</p></div>
          <div class="box" data-step="2"><div class="k">03</div><h3>Lo pediste ambiguo</h3><p>"Ventas" puede ser brutas o netas, del mes o acumuladas.</p><p class="fix">Define los términos o pídele que pregunte.</p></div>
        </div>`,
    },
    {
      id: 'piezas',
      title: 'Las piezas',
      time: 240,
      particles: { shape: 'grid', opacity: 0.1 },
      html: `
        <div class="t-label">01 · Los componentes</div>
        <h2 class="t-title">Las seis piezas para trabajar con IA</h2>
        <div class="pz">
          <div class="box"><div class="tag">El motor</div><h3>Modelo</h3><p>GPT, Claude, Gemini. Predice texto. Unos son más listos, otros más rápidos y baratos.</p></div>
          <div class="box" data-step="1"><div class="tag">Cómo trabaja</div><h3>Instrucciones</h3><p>El rol, las reglas y el formato. Lo que hoy reescribes en cada prompt.</p></div>
          <div class="box" data-step="1"><div class="tag">Qué sabe hoy</div><h3>Contexto</h3><p>Lo que lee en esta conversación: tus documentos, tus datos, el historial.</p></div>
          <div class="box" data-step="2"><div class="tag">Qué puede hacer</div><h3>Herramientas</h3><p>Buscar, calcular, leer un archivo, enviar un correo, consultar un sistema.</p></div>
          <div class="box" data-step="2"><div class="tag">Con qué se conecta</div><h3>Conectores</h3><p>Correo, calendario, Drive, SharePoint, bases de datos. Hoy casi todos hablan MCP.</p></div>
          <div class="box" data-step="3"><div class="tag">Qué recuerda</div><h3>Memoria</h3><p>Lo que se guarda entre conversaciones. Útil, y también un riesgo de datos.</p></div>
        </div>`,
    },
    {
      id: 'agente',
      title: 'Qué es un agente',
      time: 240,
      particles: { shape: 'loop', opacity: 0.2 },
      html: `
        <div class="t-label">01 · La definición de hoy</div>
        <div class="ag">
          <div>${window.agentSVG(null)}</div>
          <div>
            <p class="def">Un agente es un <em>modelo</em> que usa <em>herramientas</em> en un <em>ciclo</em> para cumplir un <em>objetivo</em>.</p>
            <ul class="cyc">
              <li data-step="1"><span class="n">01</span><span>Piensa <span class="d">qué paso sigue</span></span></li>
              <li data-step="2"><span class="n">02</span><span>Actúa <span class="d">usa una herramienta</span></span></li>
              <li data-step="3"><span class="n">03</span><span>Observa <span class="d">lee el resultado</span></span></li>
              <li data-step="4"><span class="n">04</span><span>Repite <span class="d">hasta terminar o atorarse</span></span></li>
            </ul>
          </div>
        </div>`,
    },
  ]);
})();
