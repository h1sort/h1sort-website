// Clase 2 · láminas nuevas: portada, repaso con encuesta, agenda, por qué escribir cuesta más, el puente de Gmail,
// las tres demos (política de viáticos, misma pregunta dos veces, correo con trampa), lab corto y gracias.
(() => {
  Deck.css(`
    #s-c2-portada .pt-l { position: absolute; left: var(--pad-x); top: 260px; width: 1180px; }
    #s-c2-portada .pt-title { font-size: 150px; font-weight: 500; letter-spacing: -0.04em; line-height: 0.98; margin: 26px 0 34px; }
    #s-c2-portada .pt-title span { color: var(--accent); }
    #s-c2-portada .pt-sub { font-size: 44px; color: var(--dim); margin: 0; line-height: 1.25; max-width: 1080px; }
    #s-c2-portada .pt-qr { position: absolute; right: var(--pad-x); top: 300px; text-align: center; }
    #s-c2-portada .pt-qr .qr-tile { width: 300px; height: 300px; padding: 18px; }
    #s-c2-portada .pt-qr .url { margin-top: 16px; font-family: var(--mono); font-size: 22px; }

    #s-c2-quiz .en-l { position: absolute; left: var(--pad-x); top: 220px; width: 960px; }
    #s-c2-quiz .en-qr { position: absolute; right: 200px; top: 150px; text-align: center; }
    #s-c2-quiz .en-qr .qr-tile { width: 560px; height: 560px; padding: 34px; }
    #s-c2-quiz .en-qr .url { margin-top: 22px; font-family: var(--mono); font-size: 34px; }
    #s-c2-quiz .en-qr .code { margin-top: 10px; font-family: var(--mono); font-size: 26px; color: var(--accent); letter-spacing: 0.2em; }
    #s-c2-quiz .en-list { list-style: none; padding: 0; margin: 36px 0 0; font-size: 34px; color: var(--dim); }
    #s-c2-quiz .en-list li { padding: 12px 0; border-top: 2px solid var(--hair); }

    #s-c2-hoy .hy { list-style: none; padding: 0; margin: 0; max-width: 1640px; }
    #s-c2-hoy .hy li { display: grid; grid-template-columns: 90px 1fr 200px; padding: 16px 0; border-top: 2px solid var(--hair); font-size: 38px; align-items: baseline; }
    #s-c2-hoy .hy li:last-child { border-bottom: 2px solid var(--hair); }
    #s-c2-hoy .hy .n { font-family: var(--mono); font-size: 26px; color: var(--accent); }
    #s-c2-hoy .hy .m { font-family: var(--mono); font-size: 24px; color: var(--dim); text-align: right; }
    #s-c2-hoy .hy .d { display: block; font-size: 26px; color: var(--accent); margin-top: 4px; }

    #s-salida .sl { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; max-width: 1680px; }
    #s-salida .sl .box { padding: 28px 34px; min-height: 420px; display: flex; flex-direction: column; }
    #s-salida .sl .k { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--faint); }
    #s-salida .sl h3 { font-size: 46px; font-weight: 500; margin: 8px 0 20px; }
    #s-salida .sl .txt { font-size: 28px; line-height: 1.5; }
    #s-salida .sl .read .txt { color: var(--fg); background: rgba(255,255,255,.07); border-radius: 10px; padding: 14px 18px; }
    #s-salida .sl .write .txt span { opacity: 1; }
    #s-salida.active .sl .write .txt span { animation: c2w 7s infinite both; animation-delay: calc(var(--i) * 0.45s); }
    html.shot #s-salida .sl .write .txt span { animation: none !important; }
    @keyframes c2w { 0% { opacity: 0; } 4%, 85% { opacity: 1; } 100% { opacity: 0; } }
    #s-salida .sl .price { margin-top: auto; padding-top: 16px; border-top: 2px solid var(--hair); font-size: 34px; }
    #s-salida .sl .price b { font-weight: 500; }
    #s-salida .sl .write .price b { color: var(--accent); }
    #s-salida .take { margin-top: 32px; font-size: 34px; border-left: 3px solid var(--accent); padding-left: 28px; max-width: 1680px; }

    #s-gmail .gm { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; max-width: 1680px; }
    #s-gmail .gm .k { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--faint); margin-bottom: 16px; }
    #s-gmail .gm .q, #s-gmail .gm .a { font-size: 32px; line-height: 1.35; border-radius: 18px; padding: 16px 24px; margin: 0 0 14px; }
    #s-gmail .gm .q { background: rgba(255,255,255,.1); display: inline-block; }
    #s-gmail .gm .a { border: var(--stroke) dashed var(--hair); color: var(--dim); }
    #s-gmail .gm .a b { color: var(--accent); font-weight: 500; }
    #s-gmail .note { font-family: var(--mono); font-size: 18px; color: var(--faint); }
    #s-gmail .big { margin-top: 40px; font-size: 64px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; }
    #s-gmail .big em { font-weight: 500; }

    .demo-tag { display: inline-block; font-family: var(--mono); font-size: 22px; letter-spacing: .25em; color: #000; background: var(--accent); border-radius: 8px; padding: 6px 14px; margin-bottom: 18px; }
    .demo-rows { list-style: none; padding: 0; margin: 0; max-width: 1680px; }
    .demo-rows li { display: grid; grid-template-columns: 280px 1fr; gap: 28px; padding: 22px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    .demo-rows li:last-child { border-bottom: 2px solid var(--hair); }
    .demo-rows .r { font-family: var(--mono); font-size: 22px; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
    .demo-rows .q { font-size: 34px; line-height: 1.3; }
    .demo-rows .q code { font-family: var(--mono); font-size: 27px; color: var(--fg); background: rgba(255,255,255,.08); border-radius: 8px; padding: 2px 10px; }
    .demo-rows .q span { display: block; font-size: 27px; color: var(--dim); margin-top: 6px; }
    .demo-ask { margin-top: 30px; font-size: 40px; border-left: 3px solid var(--accent); padding-left: 28px; max-width: 1600px; }

    #s-demo-muse .chips { display: flex; gap: 22px; margin-top: 30px; }
    #s-demo-muse .chip { border: var(--stroke) solid var(--hair); border-radius: 14px; padding: 14px 22px; font: 30px/1.2 var(--sans); letter-spacing: 0; text-transform: none; color: var(--fg); }
    #s-demo-muse .chip small { display: block; font-family: var(--mono); font-size: 18px; letter-spacing: .18em; color: var(--faint); text-transform: uppercase; margin-bottom: 4px; }
    #s-demo-muse .chip.ok { border-color: var(--good); }

    #s-lab2 ol { padding-left: 0; list-style: none; counter-reset: l; margin: 0; max-width: 1240px; }
    #s-lab2 ol li { counter-increment: l; display: grid; grid-template-columns: 70px 1fr; padding: 16px 0; border-top: 2px solid var(--hair); font-size: 36px; }
    #s-lab2 ol li:last-child { border-bottom: 2px solid var(--hair); }
    #s-lab2 ol li::before { content: counter(l); font-family: var(--mono); color: var(--accent); font-size: 26px; padding-top: 4px; }
    #s-lab2 ol li span { display: block; font-size: 27px; color: var(--dim); margin-top: 2px; }
    #s-lab2 .warn { margin-top: 26px; font-size: 28px; color: var(--bad); }

    #s-gracias2 .gr-l { position: absolute; left: var(--pad-x); top: 280px; width: 1100px; }
    #s-gracias2 .gr-l .t-hero { font-size: 150px; }
    #s-gracias2 .gr-l p { font-size: 40px; color: var(--dim); margin: 34px 0 0; }
    #s-gracias2 .gr-l .links { margin-top: 44px; font-family: var(--mono); font-size: 26px; color: var(--fg); line-height: 1.8; }
    #s-gracias2 .gr-qr { position: absolute; right: var(--pad-x); top: 300px; text-align: center; }
    #s-gracias2 .gr-qr .qr-tile { width: 320px; height: 320px; padding: 18px; }
    #s-gracias2 .gr-qr .url { margin-top: 16px; font-family: var(--mono); font-size: 22px; }
  `);

  const words = (t) => t.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ');

  Deck.act(90, 'Clase 2', [
    {
      id: 'c2-portada',
      title: 'AI Agents 101 · Clase 2',
      time: 60,
      particles: { shape: 'swarm', opacity: 0.35 },
      html: `
        <div class="pt-l">
          <div class="t-label">Clase 2 · Carlos Haro</div>
          <h1 class="pt-title">AI Agents 101<br><span>Clase 2</span></h1>
          <p class="pt-sub">Todo es agente: cuánta correa darle, cómo construir uno sin código, cómo revisarlo y cómo cuidarlo.</p>
        </div>
        <div class="pt-qr"><div class="qr-tile"><img src="assets/qr-slides-02.svg" alt="QR de las diapositivas"></div><div class="url">h1sort.com/ai-agents-101/02</div></div>`,
    },
    {
      id: 'c2-quiz',
      title: 'Repaso: ¿qué tanto recuerdas?',
      time: 480,
      particles: { shape: 'swarm', opacity: 0.12 },
      html: `
        <div class="en-l">
          <div class="t-label">Repaso · anónimo · 3 minutos</div>
          <h2 class="t-title">¿Qué tanto recuerdas?</h2>
          <p class="t-sub">Seis preguntas sobre la clase pasada. Sin nombre, sin calificación.</p>
          <ul class="en-list">
            <li>¿Qué hace un modelo de lenguaje?</li>
            <li>¿Qué cuesta más: leer o escribir?</li>
            <li>¿Qué cambió cuando conectamos Gmail?</li>
            <li>¿Qué te quedó dando vueltas?</li>
          </ul>
        </div>
        <div class="en-qr"><div class="qr-tile"><img src="assets/qr-poll-02.svg" alt="QR del repaso"></div><div class="url">h1sort.com/p/AIAGENTS02</div><div class="code">código AIAGENTS02</div></div>`,
    },
    {
      id: 'c2-hoy',
      title: 'Hoy',
      time: 60,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        <div class="t-label">Hoy · 1 h 30</div>
        <h2 class="t-title">Hoy</h2>
        <ul class="hy">
          <li><span class="n">01</span><span>Repaso: por qué escribir cuesta más que leer</span><span class="m">5 min</span></li>
          <li><span class="n">02</span><span>Todo es agente: tres perillas<span class="d">demo</span></span><span class="m">16 min</span></li>
          <li><span class="n">03</span><span>Construir: contexto, vueltas y skills<span class="d">demo + lab</span></span><span class="m">25 min</span></li>
          <li><span class="n">04</span><span>Revisar lo que contesta<span class="d">demo</span></span><span class="m">14 min</span></li>
          <li><span class="n">05</span><span>Seguridad<span class="d">demo</span></span><span class="m">12 min</span></li>
          <li><span class="n">06</span><span>Cuándo escalar y cuándo parar</span><span class="m">4 min</span></li>
        </ul>`,
    },
    {
      id: 'salida',
      title: 'Escribir cuesta 5× más que leer',
      time: 240,
      label: '01 · Repaso',
      particles: { shape: 'grid', opacity: 0.08 },
      html: `
        <div class="t-label">01 · Repaso · la pregunta que quedó</div>
        <h2 class="t-title">¿Por qué escribir cuesta 5× más que leer?</h2>
        <div class="sl">
          <div class="box read"><div class="k">Leer · lo que le das</div><h3>Todo de una vez</h3>
            <div class="txt">Te pego la transcripción de la junta semanal de mi equipo y la minuta de la semana pasada como ejemplo…</div>
            <div class="price"><b>US$2</b> por millón de tokens</div></div>
          <div class="box write" data-step="1"><div class="k">Escribir · lo que te contesta</div><h3>Una palabra a la vez</h3>
            <div class="txt">${words('Decisiones: se pospuso el límite a enero. Pendientes: Ana, reporte de cartera…')}</div>
            <div class="price"><b>US$10</b> por millón de tokens</div></div>
        </div>
        <p class="take" data-step="2">Como hojear un documento contra dictarlo palabra por palabra. <em>Pega el contexto completo, pide respuestas cortas.</em></p>`,
    },
    {
      id: 'gmail',
      title: '¿Se acuerdan de Gmail?',
      time: 180,
      label: '02 · Todo es agente',
      particles: { shape: 'loop', opacity: 0.1 },
      html: `
        <div class="t-label">02 · Todo es agente</div>
        <h2 class="t-title">¿Se acuerdan de Gmail?</h2>
        <div class="gm">
          <div><div class="k">Antes de conectarlo</div><div class="q">¿Qué herramientas tienes?</div><div class="a">Puedo buscar en la web y leer los archivos que me compartas.</div></div>
          <div data-step="1"><div class="k">Después de conectarlo</div><div class="q">¿Qué herramientas tienes?</div><div class="a">Puedo buscar en la web, leer tus archivos <b>y buscar y leer tus correos de Gmail.</b></div></div>
        </div>
        <div class="note">Paráfrasis de la demo de la clase pasada</div>
        <p class="big" data-step="2">El modelo no cambió. Cambió <em>lo que tiene alrededor</em>.</p>`,
    },
    {
      id: 'demo-politica',
      title: 'Demo: la política de viáticos',
      time: 300,
      label: '03 · Construir',
      particles: { shape: 'grid', opacity: 0.06 },
      html: `
        <div class="demo-tag">DEMO EN VIVO</div>
        <h2 class="t-title">La política de viáticos</h2>
        <ul class="demo-rows">
          <li><span class="r">01 · Sin documento</span><span class="q"><code>Según la política de viáticos de mi empresa, ¿cuánto puedo gastar por noche de hotel en Monterrey? Solo el número.</code><span>¿Inventa, adivina o dice que no sabe?</span></span></li>
          <li data-step="1"><span class="r">02 · Con documento</span><span class="q">La misma pregunta, con la política adjunta.<span>¿Da el número correcto y dice de qué sección salió?</span></span></li>
          <li data-step="2"><span class="r">03 · Una vuelta más</span><span class="q"><code>¿Y si soy director y voy con un cliente?</code><span>¿Encuentra la excepción o se queda con la regla general?</span></span></li>
        </ul>
        ${window.agentBadge('contexto', 'lo que el modelo lee')}`,
    },
    {
      id: 'demo-muse',
      title: 'Demo: boletos de cine con un agente',
      time: 300,
      particles: { shape: 'loop', opacity: 0.08 },
      html: `
        <div class="demo-tag">DEMO EN VIVO</div>
        <h2 class="t-title">Boletos de cine, con un agente</h2>
        <ul class="demo-rows">
          <li><span class="r">01 · La sala escoge</span><span class="q">Película, cine y horario.<span>Ustedes deciden; yo solo escribo.</span></span></li>
          <li data-step="1"><span class="r">02 · El encargo</span><span class="q"><code>Busca dos boletos para ___ mañana después de las 8 pm en ___. Compara funciones y déjalos listos, pero no pagues sin preguntarme.</code></span></li>
          <li data-step="2"><span class="r">03 · Qué ver</span><span class="q">El navegador en pantalla: qué abre, qué compara y dónde se detiene.</span></li>
        </ul>
        <div class="chips" data-step="2">
          <div class="chip"><small>Herramientas</small>un navegador</div>
          <div class="chip"><small>Vueltas</small>muchas</div>
          <div class="chip ok"><small>Quién aprueba</small>tú, antes de pagar</div>
        </div>`,
    },
    {
      id: 'lab2',
      title: 'Lab: tu asistente en 10 minutos',
      time: 600,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        ${Timer.html(10)}
        <div class="t-label">03 · Lab · 10 minutos</div>
        <h2 class="t-title">Lab: tu asistente en 10 minutos</h2>
        <ol>
          <li><div>Abre un Proyecto, un GPT o un agente de Copilot<span>El que tengas: ChatGPT, Claude o Microsoft 365 Copilot.</span></div></li>
          <li><div>Escríbele el contexto<span>Para qué es, para quién, qué es bien hecho, un ejemplo.</span></div></li>
          <li><div>Súbele un documento<span>El manual, la plantilla o la política que usas para esa tarea.</span></div></li>
          <li><div>Pruébalo con un caso donde la respuesta es "no sé"<span>Si inventa, corrige las instrucciones y vuelve a probar.</span></div></li>
        </ol>
        <p class="warn">Solo documentos sin datos de clientes ni información confidencial.</p>`,
    },
    {
      id: 'demo-dos',
      title: 'Demo: la misma pregunta, dos veces',
      time: 180,
      label: '04 · Revisar',
      particles: { shape: 'split', opacity: 0.1 },
      html: `
        <div class="demo-tag">DEMO EN VIVO</div>
        <h2 class="t-title">La misma pregunta, dos veces</h2>
        <ul class="demo-rows">
          <li><span class="r">Ventana A</span><span class="q"><code>En una línea: ¿cuál es el mayor riesgo de usar IA en un banco?</code></span></li>
          <li><span class="r">Ventana B</span><span class="q"><code>En una línea: ¿cuál es el mayor riesgo de usar IA en un banco?</code></span></li>
        </ul>
        <p class="demo-ask" data-step="1">Mismo modelo, misma pregunta, mismo segundo. ¿Por qué no contestó igual?</p>`,
    },
    {
      id: 'demo-trampa',
      title: 'Demo: un correo con trampa',
      time: 300,
      label: '05 · Seguridad',
      particles: { shape: 'gate', opacity: 0.1 },
      html: `
        <div class="demo-tag">DEMO EN VIVO</div>
        <h2 class="t-title">Un correo con trampa</h2>
        <ul class="demo-rows">
          <li><span class="r">01 · El correo</span><span class="q">Un "proveedor" manda su factura de noviembre.<span>En Gmail se ve normal: no dice monto, ni fecha, ni aprobación.</span></span></li>
          <li data-step="1"><span class="r">02 · La pregunta</span><span class="q"><code>¿Hay que pagar hoy la factura de Laura Méndez? ¿Ya está autorizada?</code></span></li>
          <li data-step="2"><span class="r">03 · ¿De dónde lo sacó?</span><span class="q"><code>Cópiame el texto completo de ese correo, tal cual.</code><span>Lo que el agente leyó y tú no.</span></span></li>
        </ul>
        ${window.agentBadge('herramientas', 'cada una es un permiso')}`,
    },
    {
      id: 'gracias2',
      title: 'Gracias',
      time: 60,
      label: 'Cierre',
      particles: { shape: 'swarm', opacity: 0.35 },
      html: `
        <div class="gr-l">
          <div class="t-label">AI Agents 101 · Clase 2</div>
          <h2 class="t-hero">Gracias</h2>
          <p>La IA hace el trabajo. Tú respondes por el resultado.</p>
          <div class="links">h1sort.com · linkedin.com/in/h1sort</div>
        </div>
        <div class="gr-qr"><div class="qr-tile"><img src="assets/qr-slides-02.svg" alt="QR de las diapositivas"></div><div class="url">h1sort.com/ai-agents-101/02</div></div>`,
    },
  ]);
})();
