// Act 6 · Revisar lo que contesta: no hay cero, seis técnicas, el set de casos conocidos (números reales de ai4data 03), lista antes de enviar.
(() => {
  Deck.css(`
    #s-nocero .nc { display: grid; grid-template-columns: 1fr 820px; gap: 70px; align-items: center; margin-top: 20px; }
    #s-nocero .big { font-size: 76px; font-weight: 500; letter-spacing: -0.03em; line-height: 1.05; margin: 0 0 36px; }
    #s-nocero .big .faint { color: var(--faint); }
    #s-nocero .big em { font-weight: 500; }
    #s-nocero .ev { font-size: 32px; line-height: 1.3; border-left: 3px solid var(--accent); padding-left: 26px; margin: 0 0 40px; }
    #s-nocero .ev b { color: var(--accent); font-weight: 500; }
    #s-nocero .fig .frame { width: 820px; height: 613px; background: #fff; border-color: var(--faint); }
    #s-nocero .fig .frame img { object-fit: contain; }
    #s-nocero .fig .cite { margin-top: 14px; font-size: 18px; }

    #s-tecnicas .tc { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px 40px; max-width: 1680px; }
    #s-tecnicas .tc .box { padding: 24px 30px; min-height: 250px; }
    #s-tecnicas .tc h3 { font-size: 36px; font-weight: 500; margin: 0 0 10px; line-height: 1.15; }
    #s-tecnicas .tc p { font-size: 27px; color: var(--dim); margin: 0; }
    #s-tecnicas .tc .k { font-family: var(--mono); font-size: 20px; color: var(--accent); letter-spacing: .2em; margin-bottom: 6px; }
    #s-tecnicas .tc .against { font-family: var(--mono); font-size: 19px; color: var(--faint); letter-spacing: .12em; text-transform: uppercase; margin-top: 12px; }

    #s-dorado .gd { display: grid; grid-template-columns: 1fr 760px; gap: 80px; align-items: start; }
    #s-dorado .steps { list-style: none; padding: 0; margin: 0; }
    #s-dorado .steps li { display: grid; grid-template-columns: 60px 1fr; padding: 18px 0; border-top: 2px solid var(--hair); font-size: 33px; }
    #s-dorado .steps li:last-child { border-bottom: 2px solid var(--hair); }
    #s-dorado .steps .n { font-family: var(--mono); color: var(--accent); font-size: 24px; padding-top: 6px; }
    #s-dorado .chart { border: var(--stroke) solid var(--hair); border-radius: 18px; padding: 30px 36px; }
    #s-dorado .chart .ttl { font-family: var(--mono); font-size: 20px; letter-spacing: .18em; text-transform: uppercase; color: var(--dim); margin-bottom: 20px; }
    #s-dorado .row2 { display: grid; grid-template-columns: 270px 1fr 90px; gap: 18px; align-items: center; margin: 0 0 16px; font-size: 28px; }
    #s-dorado .row2 .b { height: 24px; background: var(--fg); }
    #s-dorado .row2 .v { font-family: var(--mono); font-size: 24px; text-align: right; }
    #s-dorado .row2.held .b { background: var(--accent); }
    #s-dorado .src { font-family: var(--mono); font-size: 19px; color: var(--faint); margin-top: 18px; }
    #s-dorado .take { margin-top: 30px; font-size: 32px; border-left: 3px solid var(--accent); padding-left: 26px; }

    #s-checklist .cl { list-style: none; padding: 0; margin: 0; max-width: 1560px; }
    #s-checklist .cl li { display: grid; grid-template-columns: 80px 1fr; padding: 24px 0; border-top: 2px solid var(--hair); font-size: 46px; line-height: 1.2; }
    #s-checklist .cl li:last-child { border-bottom: 2px solid var(--hair); }
    #s-checklist .cl li::before { content: ""; width: 38px; height: 38px; border: 3px solid var(--accent); border-radius: 8px; margin-top: 6px; }
  `);

  const tec = [
    ['Dale la fuente', 'No le pidas que recuerde: pégale el documento o conéctalo.', 'no lo sabe'],
    ['Pide citas y abre una', 'Que diga de qué página o párrafo salió. Revisa al menos una.', 'no lo sabe'],
    ['Define los términos', 'Ventas netas, mes cerrado, pesos. O que te pregunte.', 'lo pediste ambiguo'],
    ['Los números, con herramienta', 'Que calcule con Excel o código, no "de memoria".', 'probable ≠ verdadero'],
    ['Segunda opinión', 'Otro modelo, u otra conversación, revisa con tus criterios.', 'errores que no ves'],
    ['Casos con respuesta conocida', 'Antes de confiar, pruébalo donde ya sabes la respuesta.', 'todo lo anterior'],
  ];

  Deck.act(6, '05 · Revisar', [
    {
      id: 'nocero',
      title: 'No hay cero alucinaciones',
      time: 90,
      class: 'middle',
      particles: { shape: 'split', opacity: 0.18 },
      html: `
        <div class="t-label">05 · Cómo revisar lo que contesta</div>
        <div class="nc">
          <div>
            <p class="big"><span class="faint">No puedes llevar las alucinaciones a cero.</span></p>
            <p class="ev" data-step="1">Misma pregunta, temperatura 0, <b>1,000 veces</b>: <b>80 respuestas distintas</b>. En cada palabra, el modelo escoge entre opciones probables.</p>
            <p class="big" data-step="2">Sí puedes diseñar el trabajo para <em>atraparlas</em>.</p>
          </div>
          <div class="fig" data-step="1">
            <div class="frame"><img src="assets/nondeterminism.jpg" alt="Probabilidades de cada palabra siguiente según un modelo de lenguaje"></div>
            <div class="cite">Horace He y Thinking Machines, "Defeating Nondeterminism in LLM Inference", sep 2025</div>
          </div>
        </div>`,
    },
    {
      id: 'tecnicas',
      title: 'Seis técnicas',
      time: 360,
      particles: { shape: 'split', opacity: 0.08 },
      html: `
        <div class="t-label">05 · Cómo revisar</div>
        <h2 class="t-title">Seis técnicas para atraparlas</h2>
        <div class="tc">
          ${tec.map(([h, p, a], i) => `<div class="box"${i ? ` data-step="${i}"` : ''}><div class="k">0${i + 1}</div><h3>${h}</h3><p>${p}</p><div class="against">contra: ${a}</div></div>`).join('')}
        </div>
        ${window.agentBadge('verificación', 'lo que tú controlas')}`,
    },
    {
      id: 'dorado',
      title: 'Casos con respuesta conocida',
      time: 300,
      particles: { shape: 'split', opacity: 0.08 },
      counter: [null, null, '56% → 100%', '100% → 83%'],
      html: `
        <div class="t-label">05 · Cómo revisar · medir</div>
        <h2 class="t-title">Antes de confiar, mide</h2>
        <div class="gd">
          <ol class="steps">
            <li><span class="n">01</span><span>Junta 10 a 20 preguntas cuya respuesta ya sabes</span></li>
            <li data-step="1"><span class="n">02</span><span>Incluye ambiguas y algunas cuya respuesta es "no sé"</span></li>
            <li data-step="1"><span class="n">03</span><span>Corre el asistente y cuenta cuántas acierta</span></li>
            <li data-step="1"><span class="n">04</span><span>Cambias las instrucciones, vuelves a medir</span></li>
            <li data-step="3"><span class="n">05</span><span>Guarda algunas que nunca uses para ajustar</span></li>
          </ol>
          <div>
            <div class="chart" data-step="2">
              <div class="ttl">Aciertos por versión del prompt</div>
              <div class="row2"><span>v0 · solo la tabla</span><span class="b" style="width:56%"></span><span class="v">56%</span></div>
              <div class="row2"><span>v1 · + diccionario</span><span class="b" style="width:67%"></span><span class="v">67%</span></div>
              <div class="row2"><span>v2 · + ejemplos</span><span class="b" style="width:67%"></span><span class="v">67%</span></div>
              <div class="row2"><span>v3 · + "pregunta"</span><span class="b" style="width:100%"></span><span class="v">100%</span></div>
              <div class="row2 held" data-step="3"><span>v3 · preguntas nuevas</span><span class="b" style="width:83%"></span><span class="v">83%</span></div>
              <div class="src">Medido en ai4data, sesión 03 · 12 preguntas · 6 nuevas</div>
            </div>
          </div>
        </div>`,
    },
    {
      id: 'checklist',
      title: 'Antes de enviar',
      time: 120,
      particles: { shape: 'gate', opacity: 0.1 },
      html: `
        <div class="t-label">05 · Antes de enviar algo que hizo la IA</div>
        <h2 class="t-title">Cuatro preguntas antes de enviar</h2>
        <ul class="cl">
          <li>¿De dónde salió cada número?</li>
          <li data-step="1">¿Abrí al menos una de las citas?</li>
          <li data-step="2">¿Lo firmaría con mi nombre tal como está?</li>
          <li data-step="3">Si está mal, ¿quién se entera y cuánto cuesta?</li>
        </ul>`,
    },
  ]);
})();
