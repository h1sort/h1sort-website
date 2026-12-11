// Act 5 · Construir sin código: anatomía del prompt, antes y después, instrucciones guardadas, skills, conectores (MCP), lab.
(() => {
  Deck.css(`
    #s-anatomia .an { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px 40px; max-width: 1680px; }
    #s-anatomia .an .box { padding: 24px 30px; min-height: 210px; }
    #s-anatomia .an h3 { font-size: 42px; font-weight: 500; margin: 0 0 8px; }
    #s-anatomia .an p { font-size: 28px; color: var(--dim); margin: 0; }
    #s-anatomia .an .k { font-family: var(--mono); font-size: 20px; color: var(--accent); letter-spacing: .2em; }

    #s-antes .ad { display: grid; grid-template-columns: 560px 1fr; gap: 48px; align-items: start; }
    #s-antes pre.code { font-size: 23px; line-height: 1.5; white-space: pre-wrap; }
    #s-antes .bad pre.code { color: var(--dim); }
    #s-antes .lbl { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; margin-bottom: 14px; }
    #s-antes .bad .lbl { color: var(--bad); } #s-antes .good .lbl { color: var(--good); }
    #s-antes pre.code b { color: var(--accent); font-weight: 400; }

    #s-trucos .tk { list-style: none; padding: 0; margin: 0; max-width: 1660px; }
    #s-trucos .tk li { display: grid; grid-template-columns: 70px 640px 1fr; gap: 20px; padding: 24px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    #s-trucos .tk li:last-child { border-bottom: 2px solid var(--hair); }
    #s-trucos .tk .n { font-family: var(--mono); color: var(--accent); font-size: 26px; }
    #s-trucos .tk .a { font-size: 40px; font-weight: 500; }
    #s-trucos .tk .b { font-size: 30px; color: var(--dim); font-family: var(--mono); }

    #s-guardar table { border-collapse: collapse; width: 100%; max-width: 1680px; font-size: 32px; }
    #s-guardar th { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--dim); font-weight: 400; text-align: left; padding: 0 24px 14px 0; }
    #s-guardar td { border-top: 2px solid var(--hair); padding: 20px 24px 20px 0; vertical-align: top; }
    #s-guardar td:first-child { font-weight: 500; width: 380px; }
    #s-guardar td.dim { color: var(--dim); }
    #s-guardar .take { margin-top: 36px; font-size: 36px; border-left: 3px solid var(--accent); padding-left: 30px; max-width: 1600px; }

    #s-skill .sk { display: grid; grid-template-columns: 1fr 820px; gap: 64px; align-items: start; }
    #s-skill .sk pre.code { font-size: 22px; line-height: 1.5; white-space: pre-wrap; }
    #s-skill .sk pre.code .c { color: var(--faint); }
    #s-skill .sk pre.code b { color: var(--accent); font-weight: 400; }
    #s-skill .pts { list-style: none; padding: 0; margin: 0; }
    #s-skill .pts li { padding: 18px 0; border-top: 2px solid var(--hair); font-size: 32px; }
    #s-skill .pts li:last-child { border-bottom: 2px solid var(--hair); }
    #s-skill .pts li span { display: block; font-size: 27px; color: var(--dim); margin-top: 4px; }

    #s-mcp .mc { position: absolute; left: var(--pad-x); right: var(--pad-x); top: 300px; height: 560px; }
    #s-mcp .mc svg { width: 100%; height: 100%; }
    #s-mcp .mc .node rect { fill: #000; stroke: var(--faint); stroke-width: 2; }
    #s-mcp .mc .node.core rect { stroke: var(--fg); stroke-width: 3; }
    #s-mcp .mc .node text { font-family: var(--sans); font-size: 34px; fill: var(--fg); text-anchor: middle; }
    #s-mcp .mc .node .s { font-family: var(--mono); font-size: 20px; fill: var(--dim); letter-spacing: .1em; }
    #s-mcp .mc .wire { stroke: var(--accent); stroke-width: 2.5; fill: none; }
    #s-mcp .mc .plug { font-family: var(--mono); font-size: 20px; fill: var(--accent); letter-spacing: .2em; text-anchor: middle; }
    #s-mcp .take { position: absolute; left: var(--pad-x); bottom: 150px; font-size: 34px; border-left: 3px solid var(--accent); padding-left: 30px; max-width: 1560px; }

    #s-lab ol { padding-left: 0; list-style: none; counter-reset: l; margin: 0; max-width: 1240px; }
    #s-lab ol li { counter-increment: l; display: grid; grid-template-columns: 70px 1fr; padding: 16px 0; border-top: 2px solid var(--hair); font-size: 34px; }
    #s-lab ol li:last-child { border-bottom: 2px solid var(--hair); }
    #s-lab ol li::before { content: counter(l); font-family: var(--mono); color: var(--accent); font-size: 26px; padding-top: 4px; }
    #s-lab ol li span { display: block; font-size: 27px; color: var(--dim); margin-top: 2px; }
    #s-lab .warn { margin-top: 26px; font-size: 28px; color: var(--bad); }

    #s-debrief .db { list-style: none; padding: 0; margin: 0; max-width: 1600px; }
    #s-debrief .db li { padding: 30px 0; border-top: 2px solid var(--hair); font-size: 50px; line-height: 1.2; letter-spacing: -0.01em; }
    #s-debrief .db li:last-child { border-bottom: 2px solid var(--hair); }
  `);

  Deck.act(5, '04 · Construir', [
    {
      id: 'anatomia',
      title: 'Anatomía de un buen prompt',
      time: 180,
      particles: { shape: 'grid', opacity: 0.08 },
      html: `
        <div class="t-label">04 · Construir · paso 1</div>
        <h2 class="t-title">Un buen prompt tiene seis partes</h2>
        <div class="an">
          <div class="box"><div class="k">01</div><h3>Rol</h3><p>Quién es y para quién trabaja.</p></div>
          <div class="box" data-step="1"><div class="k">02</div><h3>Contexto</h3><p>Lo que necesita saber y no sabe: tu área, tu cliente, el documento.</p></div>
          <div class="box" data-step="1"><div class="k">03</div><h3>Tarea</h3><p>Un verbo y un entregable. Una cosa a la vez.</p></div>
          <div class="box" data-step="2"><div class="k">04</div><h3>Formato</h3><p>Largo, estructura, tono, idioma. Tabla, viñetas o correo.</p></div>
          <div class="box" data-step="2"><div class="k">05</div><h3>Criterios</h3><p>Qué es "bien hecho" y qué no debe hacer.</p></div>
          <div class="box" data-step="3"><div class="k">06</div><h3>Ejemplo</h3><p>Uno bueno vale más que tres párrafos de instrucciones.</p></div>
        </div>
        ${window.agentBadge('contexto', 'lo que el modelo lee')}`,
    },
    {
      id: 'antes',
      title: 'Antes y después',
      time: 240,
      particles: { shape: 'grid', opacity: 0.06 },
      html: `
        <div class="t-label">04 · Construir · antes y después</div>
        <h2 class="t-title">El mismo pedido, dos veces</h2>
        <div class="ad">
          <div class="bad"><div class="lbl">Antes</div><pre class="code">Hazme un resumen de
esta junta.</pre></div>
          <div class="good" data-step="1"><div class="lbl">Después</div><pre class="code"><b>Rol:</b> eres analista de mi equipo de riesgos.
<b>Contexto:</b> abajo va la transcripción de la junta
semanal. Los asistentes son mis reportes directos.
<b>Tarea:</b> haz la minuta para enviarla hoy.
<b>Formato:</b> tres secciones: decisiones, pendientes
(responsable y fecha) y riesgos. Máximo 200 palabras.
<b>Criterios:</b> no inventes responsables ni fechas;
si no se dijeron, escribe "por definir". Si algo es
ambiguo, pregúntame antes de escribir.
<b>Ejemplo:</b> [pega la minuta de la semana pasada]</pre></div>
        </div>`,
    },
    {
      id: 'trucos',
      title: 'Tres frases que más ayudan',
      time: 150,
      particles: { shape: 'grid', opacity: 0.06 },
      html: `
        <div class="t-label">04 · Construir · tres frases</div>
        <h2 class="t-title">Tres frases que cambian el resultado</h2>
        <ul class="tk">
          <li><span class="n">01</span><span class="a">Que pregunte primero</span><span class="b">"Antes de empezar, hazme las preguntas que necesites."</span></li>
          <li data-step="1"><span class="n">02</span><span class="a">Que diga qué supuso</span><span class="b">"Al final, lista lo que supusiste y qué tan seguro estás."</span></li>
          <li data-step="2"><span class="n">03</span><span class="a">Que te deje opciones</span><span class="b">"Dame tres versiones distintas y dime cuál recomiendas."</span></li>
        </ul>`,
    },
    {
      id: 'guardar',
      title: 'Deja de reescribir: guarda las instrucciones',
      time: 210,
      particles: { shape: 'grid', opacity: 0.1 },
      html: `
        <div class="t-label">04 · Construir · paso 2</div>
        <h2 class="t-title">Deja de reescribir: guarda las instrucciones</h2>
        <table>
          <tr><th>Herramienta</th><th>Dónde se guarda</th><th>Qué le pones</th></tr>
          <tr><td>ChatGPT</td><td>GPTs y Proyectos</td><td class="dim">Instrucciones, archivos de referencia, conectores</td></tr>
          <tr><td>Claude</td><td>Proyectos y Skills</td><td class="dim">Instrucciones, archivos, skills que carga cuando aplican</td></tr>
          <tr><td>Microsoft 365 Copilot</td><td>Agentes (Agent Builder, Copilot Studio)</td><td class="dim">Instrucciones, SharePoint, conectores de la empresa</td></tr>
        </table>
        <p class="take" data-step="1">Prompt guardado + tus documentos = un asistente. Si además usa herramientas en un ciclo, ya es un agente.</p>`,
    },
    {
      id: 'skill',
      title: 'Qué es una skill',
      time: 240,
      particles: { shape: 'grid', opacity: 0.08 },
      html: `
        <div class="t-label">04 · Construir · paso 3</div>
        <h2 class="t-title">Una skill es un procedimiento empaquetado</h2>
        <div class="sk">
          <ul class="pts">
            <li>Una carpeta con instrucciones<span>Un archivo SKILL.md: cuándo usarla y cómo hacer el trabajo.</span></li>
            <li data-step="1">Y lo que hace falta para hacerlo<span>Plantillas, ejemplos, listas de revisión, a veces un script.</span></li>
            <li data-step="2">Se carga solo cuando aplica<span>El modelo lee la descripción y la abre cuando la tarea lo pide.</span></li>
            <li data-step="3">Se comparte con el equipo<span>Todos hacen la minuta igual, con la misma revisión.</span></li>
          </ul>
          <pre class="code"><span class="c">minuta-semanal/SKILL.md</span>
---
<b>name:</b> minuta-semanal
<b>description:</b> Úsala cuando te pidan la
  minuta de una junta del equipo de riesgos.
---
1. Lee la transcripción completa.
2. Escribe decisiones, pendientes y riesgos
   con el formato de plantilla.md.
3. Responsables y fechas solo si se dijeron;
   si no, "por definir".
4. Antes de entregar, revisa con checklist.md.

<span class="c">plantilla.md · checklist.md · ejemplo.md</span></pre>
        </div>`,
    },
    {
      id: 'mcp',
      title: 'Conectores: cómo llega a tus sistemas',
      time: 210,
      particles: { shape: 'loop', opacity: 0.1 },
      html: `
        <div class="t-label">04 · Construir · paso 4</div>
        <h2 class="t-title">Conectores: cómo llega a tus sistemas</h2>
        <div class="mc"><svg viewBox="0 0 1680 560">
          <g class="node core"><rect x="40" y="200" width="380" height="160" rx="18"/><text x="230" y="275">Asistente</text><text class="s" x="230" y="318">MODELO + INSTRUCCIONES</text></g>
          ${[['Correo', 'LEER · ENVIAR', 20], ['Calendario', 'LEER · AGENDAR', 160], ['SharePoint', 'BUSCAR · LEER', 300], ['Base de datos', 'CONSULTAR', 440]].map(([n, s, y], i) => `
            <g data-step="1">
              <path class="wire" d="M 420 280 C 700 280, 820 ${y + 50}, 1180 ${y + 50}"/>
              <g class="node"><rect x="1180" y="${y}" width="460" height="100" rx="16"/><text x="1410" y="${y + 46}">${n}</text><text class="s" x="1410" y="${y + 80}">${s}</text></g>
            </g>`).join('')}
          <text class="plug" x="940" y="270" data-step="1">MCP</text>
        </svg></div>
        <p class="take" data-step="2">Cada conector le da herramientas. Tú decides cuáles: leer no es lo mismo que enviar.</p>
        ${window.agentBadge('herramientas', 'lo que el modelo puede hacer')}`,
    },
    {
      id: 'lab',
      title: 'Lab: tu primer asistente',
      time: 1200,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        ${Timer.html(20)}
        <div class="t-label">04 · Lab · 20 minutos · en parejas</div>
        <h2 class="t-title">Lab: arma tu primer asistente</h2>
        <ol>
          <li><div>Escoge una tarea que repites cada semana<span>O una de la encuesta: "la tarea que ya no quieres hacer".</span></div></li>
          <li><div>Escribe sus instrucciones con las seis partes<span>Rol, contexto, tarea, formato, criterios, ejemplo.</span></div></li>
          <li><div>Guárdalo como Proyecto, GPT o agente<span>Súbele uno o dos documentos de ejemplo.</span></div></li>
          <li><div>Pruébalo con tres casos reales<span>Uno fácil, uno raro, uno donde la respuesta correcta es "no sé".</span></div></li>
          <li><div>Anota dónde falló<span>Corrige las instrucciones y vuelve a probar.</span></div></li>
        </ol>
        <p class="warn">Solo documentos sin datos de clientes ni información confidencial.</p>`,
    },
    {
      id: 'debrief',
      title: 'Qué aprendieron',
      time: 300,
      particles: { shape: 'swarm', opacity: 0.12 },
      html: `
        <div class="t-label">04 · Lab · en voz alta</div>
        <h2 class="t-title">Tres preguntas</h2>
        <ul class="db">
          <li>¿Qué tuvo que preguntarte que no le habías dicho?</li>
          <li data-step="1">¿En el caso "no sé", qué contestó?</li>
          <li data-step="2">¿Lo usarías el lunes? ¿Qué le falta?</li>
        </ul>`,
    },
  ]);
})();
