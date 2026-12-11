// Act 5 · Construir sin código: anatomía del prompt, antes y después, instrucciones guardadas, skills, conectores (MCP), lab.
(() => {
  Deck.css(`
    #s-riemann .rz { display: grid; grid-template-columns: 1fr 1fr; gap: 90px; align-items: start; margin-top: 10px; }
    #s-riemann .tl { list-style: none; padding: 0; margin: 0; }
    #s-riemann .tl li { display: grid; grid-template-columns: 220px 1fr; gap: 24px; padding: 18px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    #s-riemann .tl li:last-child { border-bottom: 2px solid var(--hair); }
    #s-riemann .tl .n { font-size: 52px; font-weight: 500; letter-spacing: -0.02em; line-height: 1; }
    #s-riemann .tl .n.bad { color: var(--faint); }
    #s-riemann .tl .t { font-size: 29px; color: var(--dim); line-height: 1.3; }
    #s-riemann .msg { border: var(--stroke) solid var(--hair); border-radius: 18px; padding: 26px 32px; }
    #s-riemann .msg .who { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--faint); margin-bottom: 12px; }
    #s-riemann .msg .b { display: inline-block; font-size: 34px; background: rgba(255,255,255,.08); border-radius: 18px; padding: 12px 22px; margin: 6px 0; }
    #s-riemann .res { margin-top: 30px; font-size: 34px; line-height: 1.3; }
    #s-riemann .res b { color: var(--accent); font-weight: 500; }
    #s-riemann .cite { margin-top: 18px; font-size: 19px; }

    #s-anatomia .an2 { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; max-width: 1680px; }
    #s-anatomia .an2 .box { padding: 26px 34px; min-height: 0; }
    #s-anatomia .an2 h3 { font-size: 54px; font-weight: 500; margin: 6px 0 20px; letter-spacing: -0.01em; }
    #s-anatomia .an2 .k { font-family: var(--mono); font-size: 20px; color: var(--accent); letter-spacing: .2em; }
    #s-anatomia .an2 ul { list-style: none; padding: 0; margin: 0; }
    #s-anatomia .an2 li { font-size: 30px; color: var(--dim); padding: 12px 0; border-top: 2px solid var(--hair); }
    #s-anatomia .an2 li b { color: var(--fg); font-weight: 500; }
    #s-anatomia .old { margin-top: 30px; font-size: 28px; color: var(--faint); }
    #s-anatomia .old s { text-decoration-thickness: 2px; }

    #s-boris .bc { display: grid; grid-template-columns: 560px 1fr; gap: 90px; align-items: center; height: 100%; }
    #s-boris .bc .frame { width: 560px; height: 703px; border-color: var(--faint); }
    #s-boris .bc .frame img { object-fit: cover; }
    #s-boris .bc .t-title { margin-bottom: 30px; }
    #s-boris .bc ul { list-style: none; padding: 0; margin: 0; }
    #s-boris .bc li { display: grid; grid-template-columns: 1fr; padding: 16px 0; border-top: 2px solid var(--hair); }
    #s-boris .bc li:last-child { border-bottom: 2px solid var(--hair); }
    #s-boris .bc li .q { font-family: var(--mono); font-size: 24px; color: var(--accent); }
    #s-boris .bc li .a { font-size: 31px; margin-top: 6px; }

    #s-anatomia .persona { margin-top: 28px; display: grid; grid-template-columns: 1fr; gap: 6px; border-left: 3px solid var(--bad); padding-left: 28px; max-width: 1680px; }
    #s-anatomia .persona .pq { font-size: 30px; color: var(--faint); }
    #s-anatomia .persona .pq s { text-decoration-thickness: 2px; }
    #s-anatomia .persona .pa { font-size: 30px; }
    #s-anatomia .persona .pa b { color: var(--bad); font-weight: 500; }
    #s-anatomia .persona .pc { font-family: var(--mono); font-size: 18px; color: var(--faint); margin-top: 4px; }
    #s-antes .chat { display: grid; grid-template-columns: 1fr; gap: 18px; max-width: 1680px; }
    #s-antes .turn { display: grid; grid-template-columns: 170px 1fr; gap: 24px; align-items: start; }
    #s-antes .turn .who { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--accent); padding-top: 18px; }
    #s-antes .turn .who.ai { color: var(--faint); }
    #s-antes .turn .b { font-size: 27px; line-height: 1.45; border: var(--stroke) solid var(--hair); border-radius: 16px; padding: 16px 24px; }
    #s-antes .turn .b.ai { color: var(--dim); border-style: dashed; }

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
    #s-skill .pts li { padding: 14px 0; border-top: 2px solid var(--hair); font-size: 32px; }
    #s-skill .pts li:last-child { border-bottom: 2px solid var(--hair); }
    #s-skill .pts li span { display: block; font-size: 27px; color: var(--dim); margin-top: 4px; }

    #s-skill .pts li.std { display: grid; grid-template-columns: 130px 1fr; gap: 26px; align-items: center; }
    #s-skill .pts li.std .qr-tile { width: 130px; height: 130px; padding: 10px; border-radius: 12px; }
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
      id: 'riemann',
      title: 'Riemann: "sigue intentando"',
      time: 180,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        <div class="t-label">04 · Construir · antes de hablar de prompts</div>
        <h2 class="t-title">Un día y medio de "sigue intentando"</h2>
        <div class="rz">
          <ul class="tl">
            <li><span class="n bad">650</span><span class="t">ideas en el primer intento. Ninguna funcionó.</span></li>
            <li data-step="1"><span class="n">~60</span><span class="t">subagentes en el segundo intento, durante un día y medio.</span></li>
            <li data-step="1"><span class="n">2,400</span><span class="t">comandos y miles de verificaciones; se revisaban entre ellos.</span></li>
          </ul>
          <div>
            <div class="msg" data-step="2"><div class="who">Lo que escribía el humano</div>
              <span class="b">keep going</span><br><span class="b">believe in yourself</span></div>
            <p class="res" data-step="3">Resultado: la cota de ceros de la función zeta que cumplen la hipótesis subió de 41.6% a <b>67.2%</b>. No probó Riemann.</p>
            <div class="cite" data-step="3">Anthropic, "Claude improved a longstanding lower bound for Riemann zeta zeros", ago 2026</div>
          </div>
        </div>`,
    },
    {
      id: 'anatomia',
      title: 'Lo que sí importa: contexto y vueltas',
      time: 180,
      particles: { shape: 'grid', opacity: 0.08 },
      html: `
        <div class="t-label">04 · Construir · paso 1</div>
        <h2 class="t-title">Lo que sí importa: contexto y vueltas</h2>
        <div class="an2">
          <div class="box"><div class="k">01</div><h3>El contexto correcto</h3>
            <ul><li><b>Para qué</b> es y para quién</li><li><b>Los documentos</b>: no le pidas que recuerde</li><li><b>Qué es bien hecho</b> y qué no debe hacer</li><li><b>Un ejemplo</b> de lo que quieres</li></ul></div>
          <div class="box" data-step="1"><div class="k">02</div><h3>Varias vueltas</h3>
            <ul><li>El primer intento es <b>un borrador</b></li><li>Dile <b>qué está mal</b>, no solo "otra vez"</li><li>Pídele que <b>revise su trabajo</b></li><li>Y si va bien: <b>"sigue"</b></li></ul></div>
        </div>
        <div class="persona" data-step="2"><span class="pq"><s>"Actúa como un experto con 20 años de experiencia"</s></span><span class="pa">Ayuda con el tono y el formato, pero <b>baja la exactitud</b>: de 71.6% a 68.0% en un examen de conocimiento.</span><span class="pc">Hu, Rostami y Thomason (USC), "Expert Personas Improve LLM Alignment but Damage Accuracy", arXiv, mar 2026</span></div>
        ${window.agentBadge('contexto', 'lo que el modelo lee')}`,
    },
    {
      id: 'boris',
      title: 'El prompt del creador de Claude Code',
      time: 150,
      class: 'middle',
      particles: { shape: 'grid', opacity: 0.06 },
      html: `
        <div class="bc">
          <div class="frame"><img src="assets/boris-prompt.jpg" alt="Captura de un prompt publicado por Boris Cherny en X"></div>
          <div>
            <div class="t-label">04 · Construir · un prompt real</div>
            <h2 class="t-title">El prompt del creador de Claude Code</h2>
            <ul>
              <li data-step="1"><span class="q">"narrates the entire episode"</span><span class="a">Qué quiere, con su fuente</span></li>
              <li data-step="2"><span class="q">"New Yorker or nytimes data viz vibes"</span><span class="a">Qué es bien hecho, con una referencia</span></li>
              <li data-step="3"><span class="q">"you can use OpenCV"</span><span class="a">Una pista de herramienta, no una orden</span></li>
              <li data-step="4"><span class="q">"iterate till you're proud of it"</span><span class="a">Permiso para dar vueltas y gastar</span></li>
            </ul>
          </div>
        </div>`,
    },
    {
      id: 'antes',
      title: 'Una conversación, no un conjuro',
      time: 240,
      particles: { shape: 'grid', opacity: 0.06 },
      html: `
        <div class="t-label">04 · Construir · un ejemplo</div>
        <h2 class="t-title">Una conversación, no un conjuro</h2>
        <div class="chat">
          <div class="turn"><span class="who">Tú</span><div class="b">Te pego la transcripción de la junta semanal de mi equipo de riesgos. Necesito la minuta para enviarla hoy a mis reportes: decisiones, pendientes con responsable y fecha, y riesgos. Te adjunto la de la semana pasada como ejemplo. No inventes responsables ni fechas; si algo no quedó claro, pregúntame.</div></div>
          <div class="turn" data-step="1"><span class="who ai">IA</span><div class="b ai">Antes de escribirla: ¿el pendiente del reporte de cartera es de Ana o de Luis? En la transcripción se mencionan los dos.</div></div>
          <div class="turn" data-step="2"><span class="who">Tú</span><div class="b">De Ana. Y la decisión del límite no se tomó, se pospuso a enero. Corrige eso y revisa que cada pendiente tenga fecha.</div></div>
          <div class="turn" data-step="3"><span class="who">Tú</span><div class="b">Bien. Ahora una versión de tres líneas para mi jefe.</div></div>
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
        <h2 class="t-title">Skill = procedimiento empaquetado</h2>
        <div class="sk">
          <ul class="pts">
            <li>Una carpeta con instrucciones<span>Un archivo SKILL.md: cuándo usarla y cómo hacer el trabajo.</span></li>
            <li data-step="1">Y lo que hace falta para hacerlo<span>Plantillas, ejemplos, listas de revisión, a veces un script.</span></li>
            <li data-step="2">Se carga solo cuando aplica<span>El modelo lee la descripción y la abre cuando la tarea lo pide.</span></li>
            <li data-step="3">Se comparte con el equipo<span>Todos hacen la minuta igual, con la misma revisión.</span></li>
            <li data-step="4" class="std"><div class="qr-tile"><img src="assets/qr-agentskills.svg" alt="QR de agentskills.io"></div><div>Es un estándar abierto<span>La creó Anthropic y la liberó; muchas herramientas ya la leen. agentskills.io</span></div></li>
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
          <li><div>Dale el contexto correcto<span>Para qué y para quién, documentos, qué es bien hecho, un ejemplo.</span></div></li>
          <li><div>Guárdalo como Proyecto, GPT o agente<span>Súbele uno o dos documentos de ejemplo.</span></div></li>
          <li><div>Pruébalo con tres casos reales<span>Uno fácil, uno raro, uno donde la respuesta correcta es "no sé".</span></div></li>
          <li><div>Dale vueltas<span>Corrige con detalle, pide que revise, y guarda lo que aprendiste en las instrucciones.</span></div></li>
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
