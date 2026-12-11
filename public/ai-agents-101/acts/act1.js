// El agente como hilo de la clase: un modelo de lenguaje, en un ciclo, con herramientas, para cumplir un objetivo.
// window.agentSVG(on) dibuja el diagrama; on = 'contexto' | 'herramientas' | 'verificación' | null.
// window.agentBadge(on, fwd) es la versión chica de la esquina.
window.agentSVG = (on) => {
  const nodes = [['contexto', 300, 110, 300, 62, 'middle'], ['herramientas', 464.5, 395, 470, 462, 'middle'], ['verificación', 135.5, 395, 130, 462, 'middle']];
  return `<svg class="agent" viewBox="0 0 600 500" aria-hidden="true">
    <circle class="ring" cx="300" cy="300" r="190"/>
    <path class="loop" d="M 455 190 A 190 190 0 0 1 488 270"/><path class="loop-head" d="M 478 262 L 489 276 L 497 259"/>
    <circle class="core" cx="300" cy="300" r="100"/>
    <text class="core-t" x="300" y="296">modelo</text><text class="core-s" x="300" y="326">de lenguaje</text>
    ${nodes.map(([n, x, y, tx, ty, a]) => `<g class="${n === on ? 'on' : ''}"><circle class="node" cx="${x}" cy="${y}" r="15"/><text x="${tx}" y="${ty}" text-anchor="${a}">${n}</text></g>`).join('')}
  </svg>`;
};
window.agentBadge = (on, fwd) => `<div class="agent-mini">${window.agentSVG(on)}<div><div class="part">${on}</div><div class="fwd">${fwd}</div></div></div>`;

// Act 1 · Apertura: portada, encuesta, lo que me pidieron, hoy.
(() => {
  Deck.css(`
    .agent { display: block; width: 100%; height: auto; overflow: visible; }
    .agent .ring { fill: none; stroke: var(--faint); stroke-width: 2.5; stroke-dasharray: 6 9; }
    .agent .loop, .agent .loop-head { fill: none; stroke: var(--dim); stroke-width: 3; }
    .agent .core { fill: none; stroke: var(--fg); stroke-width: 3; }
    .agent text { fill: var(--dim); font-family: var(--sans); font-size: 30px; }
    .agent .core-t { fill: var(--fg); font-size: 40px; font-weight: 500; text-anchor: middle; }
    .agent .core-s { fill: var(--dim); font-size: 24px; text-anchor: middle; }
    .agent .node { fill: var(--bg); stroke: var(--faint); stroke-width: 3; }
    .agent .on .node { fill: var(--accent); stroke: var(--accent); }
    .agent .on text { fill: var(--accent); font-weight: 500; }
    .agent-mini { position: absolute; right: var(--pad-x); bottom: 34px; display: flex; align-items: center; gap: 18px; z-index: 2; }
    .agent-mini .agent { width: 108px; }
    .agent-mini .agent .ring, .agent-mini .agent .node { stroke: var(--dim); }
    .agent-mini .agent text { display: none; }
    .agent-mini .agent .ring { stroke-width: 6; stroke-dasharray: 10 14; }
    .agent-mini .agent .core, .agent-mini .agent .loop, .agent-mini .agent .loop-head { stroke-width: 7; }
    .agent-mini .agent .node { stroke-width: 6; }
    .agent-mini .part { font-size: 26px; color: var(--accent); font-weight: 500; line-height: 1.1; }
    .agent-mini .fwd { font-family: var(--mono); font-size: 19px; color: var(--dim); margin-top: 4px; white-space: nowrap; }

    .qr-tile { background: #fff; border-radius: 20px; }
    .qr-tile img { width: 100%; height: 100%; display: block; image-rendering: pixelated; }

    #s-portada .pt-l { position: absolute; left: var(--pad-x); top: 260px; width: 1180px; }
    #s-portada .pt-title { font-size: 150px; font-weight: 500; letter-spacing: -0.04em; line-height: 0.98; margin: 26px 0 34px; }
    #s-portada .pt-sub { font-size: 44px; color: var(--dim); margin: 0; line-height: 1.25; max-width: 1080px; }
    #s-portada .pt-qr { position: absolute; right: var(--pad-x); top: 300px; text-align: center; }
    #s-portada .pt-qr .qr-tile { width: 300px; height: 300px; padding: 18px; }
    #s-portada .pt-qr .url { margin-top: 16px; font-family: var(--mono); font-size: 22px; }

    #s-quien .a0-who-l { position: absolute; left: var(--pad-x); top: var(--pad-y); width: 860px; }
    #s-quien .a0-title { font-family: var(--mono); font-size: 72px; font-weight: 500; letter-spacing: -0.02em; margin: 0; }
    #s-quien .a0-id { display: flex; align-items: center; gap: 40px; margin-top: 56px; }
    #s-quien .a0-portrait { flex: none; width: 240px; height: 240px; border-radius: 50%; overflow: hidden;
      border: var(--stroke) solid var(--faint); box-shadow: 0 0 0 10px #000, 0 0 0 12px var(--hair); }
    #s-quien .a0-portrait img { width: 100%; height: 100%; object-fit: cover; display: block; filter: grayscale(1); }
    #s-quien .a0-nm { font-size: 68px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.05; }
    #s-quien .a0-role { font-size: 34px; line-height: 1.3; margin-top: 14px; }
    #s-quien .a0-stats { display: flex; gap: 80px; margin-top: 60px; }
    #s-quien .a0-stats .big { font-size: 110px; font-weight: 500; letter-spacing: -0.03em; line-height: 1; }
    #s-quien .a0-stats .cap { font-size: 32px; color: var(--dim); margin-top: 12px; }
    #s-quien .a0-qrs { position: absolute; right: var(--pad-x); top: var(--pad-y); display: grid; grid-template-columns: repeat(2, 340px); gap: 24px 40px; }
    #s-quien .a0-qr { text-align: center; }
    #s-quien .a0-qr .tile { width: 340px; height: 340px; padding: 22px; border-radius: 20px; background: #fff; }
    #s-quien .a0-qr img { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
    #s-quien .a0-qr .url { margin-top: 12px; font-family: var(--mono); font-size: 22px; color: var(--fg); }

    #s-encuesta .en-l { position: absolute; left: var(--pad-x); top: 220px; width: 960px; }
    #s-encuesta .en-qr { position: absolute; right: 200px; top: 150px; text-align: center; }
    #s-encuesta .en-qr .qr-tile { width: 560px; height: 560px; padding: 34px; }
    #s-encuesta .en-qr .url { margin-top: 22px; font-family: var(--mono); font-size: 34px; }
    #s-encuesta .en-qr .code { margin-top: 10px; font-family: var(--mono); font-size: 26px; color: var(--accent); letter-spacing: 0.2em; }
    #s-encuesta .en-list { list-style: none; padding: 0; margin: 36px 0 0; font-size: 34px; color: var(--dim); }
    #s-encuesta .en-list li { padding: 12px 0; border-top: 2px solid var(--hair); }

    #s-pedido .pd { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 56px; max-width: 1680px; }
    #s-pedido .pd blockquote { margin: 0; padding: 22px 0 0 30px; border-left: 3px solid var(--hair); font-size: 31px; line-height: 1.35; color: var(--dim); }
    #s-pedido .pd blockquote b { color: var(--fg); font-weight: 500; }
    #s-pedido .pd .who { display: block; margin-top: 10px; font-family: var(--mono); font-size: 20px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--faint); }
    #s-pedido .take { margin-top: 44px; font-size: 40px; border-left: 3px solid var(--accent); padding-left: 30px; max-width: 1600px; }

    #s-hoy .hy { list-style: none; padding: 0; margin: 0; max-width: 1640px; }
    #s-hoy .hy li { display: grid; grid-template-columns: 90px 1fr 200px; padding: 13px 0; border-top: 2px solid var(--hair); font-size: 36px; align-items: baseline; }
    #s-hoy .hy li:last-child { border-bottom: 2px solid var(--hair); }
    #s-hoy .hy .n { font-family: var(--mono); font-size: 26px; color: var(--accent); }
    #s-hoy .hy .m { font-family: var(--mono); font-size: 24px; color: var(--dim); text-align: right; }
    #s-hoy .hy li.lab { color: var(--accent); }
    #s-hoy .hy li.pause { color: var(--faint); }
  `);

  Deck.act(1, 'Apertura', [
    {
      id: 'portada',
      title: 'AI Agents 101',
      time: 60,
      particles: { shape: 'swarm', opacity: 0.35 },
      html: `
        <div class="pt-l">
          <div class="t-label">Clase · Carlos Haro</div>
          <h1 class="pt-title">AI Agents 101</h1>
          <p class="pt-sub">De usuario a operador: qué delegarle a la IA, cómo construir un asistente sin código y cómo revisar lo que te contesta.</p>
        </div>
        <div class="pt-qr"><div class="qr-tile"><img src="assets/qr-slides.svg" alt="QR de las diapositivas"></div><div class="url">h1sort.com/ai-agents-101</div></div>`,
    },
    {
      id: 'quien',
      title: 'who_is_this_dude?',
      time: 120,
      class: 'middle',
      particles: { shape: 'scatter', opacity: 0.2 },
      html: `
        <div class="a0-who-l">
          <h1 class="a0-title">who_is_this_dude?</h1>
          <div class="a0-id">
            <div class="a0-portrait"><img src="assets/carlos-portrait.jpg" alt="Carlos Haro"></div>
            <div>
              <div class="a0-nm">Carlos Haro</div>
              <div class="a0-role">IA en Santander México<br><span class="dim">Productos agénticos · Data &amp; AI</span></div>
            </div>
          </div>
          <div class="a0-stats">
            <div><div class="big">~10</div><div class="cap">años lidiando con datos</div></div>
            <div><div class="big">@h1sort</div><div class="cap">en todos lados</div></div>
          </div>
        </div>
        <div class="a0-qrs">
          <div class="a0-qr"><div class="tile"><img src="assets/qr-slides.svg" alt="QR de las diapositivas"></div><div class="url">h1sort.com/ai-agents-101</div></div>
          <div class="a0-qr"><div class="tile"><img src="assets/qr-linkedin.svg" alt="QR LinkedIn"></div><div class="url">linkedin.com/in/h1sort</div></div>
          <div class="a0-qr"><div class="tile"><img src="assets/qr-x.svg" alt="QR X"></div><div class="url">x.com/h1sort</div></div>
          <div class="a0-qr"><div class="tile"><img src="assets/qr-github.svg" alt="QR GitHub"></div><div class="url">github.com/h1sort</div></div>
        </div>`,
    },
    {
      id: 'encuesta',
      title: 'Encuesta: para conocernos',
      time: 300,
      particles: { shape: 'swarm', opacity: 0.12 },
      html: `
        <div class="en-l">
          <div class="t-label">Encuesta · anónima · 2 minutos</div>
          <h2 class="t-title">Para conocernos</h2>
          <p class="t-sub">Escanea y contesta. Siete preguntas, sin nombre.</p>
          <ul class="en-list">
            <li>¿Qué tanto usas IA hoy, y para qué?</li>
            <li>¿Qué haces con lo que te contesta?</li>
            <li>¿Qué tan claro tienes qué es un agente?</li>
            <li>¿Qué tarea de tu semana ya no quieres hacer?</li>
          </ul>
        </div>
        <div class="en-qr"><div class="qr-tile"><img src="assets/qr-poll.svg" alt="QR de la encuesta"></div><div class="url">h1sort.com/p/AIAGENTS01</div><div class="code">código AIAGENTS01</div></div>`,
    },
    {
      id: 'pedido',
      title: 'Lo que me pidieron',
      time: 120,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        <div class="t-label">Lo que me pidieron · en sus palabras</div>
        <h2 class="t-title">Cuatro preguntas que vinieron antes de la clase</h2>
        <div class="pd">
          <blockquote><b>Dónde usar IA y dónde no.</b> Qué no debemos delegarle. Cuánto cuesta. Cuándo escalar y cuándo parar.<span class="who">Decidir</span></blockquote>
          <blockquote><b>Los componentes</b> para conectarla a nuestros sistemas, y los temas de seguridad y protección de datos.<span class="who">Gobernar</span></blockquote>
          <blockquote data-step="1"><b>Ir más allá de los prompts del día a día:</b> creo que eso son los famosos agentes, quiero aprender a crearlos y usarlos.<span class="who">Construir</span></blockquote>
          <blockquote data-step="1"><b>Mejores prompts</b>, saber cuándo usar un RAG, un agente o un copiloto, validar sin alucinaciones y crear skills.<span class="who">Operar</span></blockquote>
        </div>
        <p class="take" data-step="2">Una sola idea las une: <em>la IA hace el trabajo, tú respondes por el resultado.</em></p>`,
    },
    {
      id: 'hoy',
      title: 'Hoy',
      time: 120,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        <div class="t-label">Hoy · 2 h 40 con pausa</div>
        <h2 class="t-title">Hoy</h2>
        <ul class="hy">
          <li><span class="n">01</span><span>Qué es un modelo de lenguaje y por qué inventa</span><span class="m">15 min</span></li>
          <li><span class="n">02</span><span>Dónde sí, dónde no, y qué nunca delegar</span><span class="m">20 min</span></li>
          <li><span class="n">03</span><span>Prompt, copiloto, RAG o agente: cuál y cuándo</span><span class="m">15 min</span></li>
          <li class="pause"><span class="n">··</span><span>Pausa</span><span class="m">10 min</span></li>
          <li class="lab"><span class="n">04</span><span>De prompt a agente, sin código · lab</span><span class="m">45 min</span></li>
          <li><span class="n">05</span><span>Cómo revisar lo que te contesta</span><span class="m">20 min</span></li>
          <li><span class="n">06</span><span>Cuánto cuesta, cuándo escalar, cuándo parar</span><span class="m">15 min</span></li>
          <li><span class="n">07</span><span>Datos, seguridad y conexiones</span><span class="m">15 min</span></li>
        </ul>`,
    },
  ]);
})();
