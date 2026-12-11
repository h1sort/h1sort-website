// Act 5 · Las ambiguas y el agente con grep: ninguna búsqueda trae las dos, el agente, demo, resultado.
(() => {
  Deck.css(`
    #s-ambiguas .am { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; margin-top: 10px; }
    #s-ambiguas .am .n { font-size: 150px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; margin: 14px 0 14px; }
    #s-ambiguas .am p { font-size: 30px; color: var(--dim); margin: 0 0 12px; line-height: 1.35; }
    #s-ambiguas .q { font-size: 46px; font-weight: 500; margin: 12px 0 18px; }
    #s-ambiguas .take { margin-top: 40px; font-size: 40px; border-left: 3px solid var(--accent); padding-left: 32px; max-width: 1600px; line-height: 1.3; }

    #s-agente .ag { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: start; }
    #s-agente .tool { display: grid; grid-template-columns: 170px 1fr; padding: 18px 0; border-top: 2px solid var(--hair); font-size: 29px; line-height: 1.3; }
    #s-agente .tool .k { font-family: var(--mono); color: var(--accent); }
    #s-agente .tool .d { color: var(--dim); }
    #s-agente ul.bullets li { font-size: 29px; margin-bottom: 18px; }

    #s-agente-demo pre.code { font-size: 21px; white-space: pre-wrap; word-break: break-all; margin: 6px 0 26px; }
    #s-agente-demo .predict { font-size: 44px; line-height: 1.2; margin: 6px 0 26px; max-width: 1500px; }
    #s-agente-demo .ex { font-family: var(--mono); font-size: 23px; line-height: 1.6; color: var(--dim); border: 2px solid var(--hair); border-radius: 14px; padding: 20px 26px; max-width: 1500px; }
    #s-agente-demo .ex b { color: var(--accent); font-weight: 400; }

    #s-agente-resultado .take { margin-top: 40px; font-size: 40px; border-left: 3px solid var(--accent); padding-left: 32px; max-width: 1600px; line-height: 1.3; }
  `);

  Deck.act(5, 'Las ambiguas y el agente', [
    {
      id: 'ambiguas',
      title: 'Ninguna búsqueda trae las dos',
      time: 300,
      particles: { shape: 'helix', opacity: 0.18 },
      html: `
        <div class="t-label">5 preguntas ambiguas · dos definiciones certificadas cada una</div>
        <h2 class="t-title">Ninguna búsqueda trae las dos</h2>
        <div class="am">
          <div><div class="t-label accent">BM25 · embeddings · híbrido</div><div class="n">20%</div><p>de las ambiguas con las dos definiciones entre las 5. Los tres, en 2k y en 10k.</p></div>
          <div data-step="1"><div class="t-label accent">R05 · con BM25 y con híbrido</div><div class="q">"¿Cuál fue el mejor mes?"</div><p>Contestó <span class="mono">2026-06</span>, las dos veces, sin preguntar. Por monto es junio; por transacciones, febrero.</p></div>
        </div>
        <p class="take" data-step="2">La regla de v3 dice "si hay dos definiciones, pregunta". Para preguntar, el modelo tiene que ver las dos.</p>`,
    },
    {
      id: 'agente',
      title: 'Buscador 4: un agente con grep',
      time: 420,
      particles: { shape: 'orbit', opacity: 0.2 },
      html: `
        <div class="t-label">"Grep is all you need" · la hipótesis</div>
        <h2 class="t-title">Buscador 4: un agente con grep</h2>
        <div class="ag">
          <div>
            <div class="tool"><span class="k">grep</span><span class="d">Expresión regular sobre el catálogo. Devuelve cuántas coinciden y las primeras 25.</span></div>
            <div class="tool"><span class="k">read</span><span class="d">Lee la definición completa de hasta 10 métricas.</span></div>
            <div class="tool"><span class="k">answer</span><span class="d">Entrega hasta 5 ids. Termina.</span></div>
          </div>
          <ul class="bullets" data-step="1">
            <li>Sin índice, sin vectores. grep es más tonto que BM25: no ordena nada.</li>
            <li>Pero el modelo busca, lee lo que encontró y <em>vuelve a buscar</em>. Hasta 8 turnos.</li>
            <li>Instrucciones: prefiere certificadas, ignora obsoletas, y si hay dos certificadas, entrega las dos.</li>
          </ul>
        </div>
        ${window.agentBadge('herramientas', '→ sesión 06')}`,
    },
    {
      id: 'agente-demo',
      title: 'Míralo buscar',
      time: 480,
      particles: { shape: 'orbit', opacity: 0.14 },
      html: `
        <div class="t-label">Demo · con llave · catálogo 10k</div>
        <h2 class="t-title">Míralo buscar</h2>
<pre class="code">uv run sesiones/04/lab-rag/score_retrieval.py --retriever agent --size 10k --questions R05,R21 --trace</pre>
        <p class="predict" data-step-hide="1">¿Cuántas búsquedas necesita para "billetes y monedas", que ningún otro buscador encontró en 10k?</p>
        <div class="ex" data-step="1">
          10,000 métricas · 28 preguntas visibles · <b>4.3</b> llamadas a herramientas por pregunta en promedio<br>
          <b>3.6 s</b> por pregunta · <b>$0.00074</b> por pregunta (Haiku 5.5)
        </div>`,
    },
    {
      id: 'agente-resultado',
      title: 'Grep les ganó a todos',
      time: 480,
      particles: { shape: 'bars', opacity: 0.1 },
      html: `
        <div class="t-label">Catálogo 10k · acierto @5 · 10 de diciembre</div>
        <h2 class="t-title">Grep les ganó a todos</h2>
        ${window.tableHTML([
          ['BM25', '71%', '25%', '20%', '$0', '< 0.01 s'],
          ['Embeddings', '57%', '62%', '20%', '$0', '0.03 s'],
          ['Híbrido', '71%', '62%', '20%', '$0', '0.02 s'],
          ['<span class="hi">Agente con grep</span>', '<span class="hi">100%</span>', '<span class="hi">100%</span>', '<span class="hi">100%</span>', '$0.00074', '3.6 s'],
        ], ['Buscador', 'Visibles', 'Ocultas', 'Ambiguas', 'Costo (visibles)', 'Latencia'])}
        <p class="take" data-step="1">36 de 36 con 10,000 métricas. No buscó mejor la primera vez: buscó otra vez. Yo había apostado 80%.</p>`,
    },
  ]);
})();
