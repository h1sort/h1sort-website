// Act 4 · Pausa, gánale al buscador (lab de alumnos), híbrido.
(() => {
  Deck.css(`
    #s-pausa .pz { position: absolute; left: var(--pad-x); top: 50%; transform: translateY(-50%); }
    #s-pausa .pz h2 { font-size: 160px; font-weight: 500; letter-spacing: -0.04em; margin: 0; }
    #s-pausa .pz .t-sub { margin-top: 24px; }
    #s-tu-buscador .lb { display: grid; grid-template-columns: minmax(0, 1fr) 640px; gap: 56px; }
    #s-tu-buscador pre.code { font-size: 21px; white-space: pre-wrap; word-break: break-all; margin-bottom: 20px; }
    #s-tu-buscador ol { margin: 0; padding-left: 40px; }
    #s-tu-buscador li { font-size: 28px; line-height: 1.35; margin-bottom: 14px; }
    #s-tu-buscador .rule { font-size: 28px; color: var(--dim); border-left: 3px solid var(--accent); padding-left: 22px; margin-top: 20px; line-height: 1.35; }
    #s-hibrido .hb { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: start; }
    #s-hibrido .f { font-family: var(--mono); font-size: 44px; margin: 18px 0 26px; }
    #s-hibrido ul.bullets li { font-size: 30px; margin-bottom: 20px; }
    #s-hibrido .take { margin-top: 40px; font-size: 40px; line-height: 1.3; border-left: 3px solid var(--accent); padding-left: 32px; max-width: 1600px; }
  `);

  Deck.act(4, 'Gánale al buscador', [
    {
      id: 'pausa',
      title: 'Pausa',
      time: 600,
      particles: { shape: 'galaxy', opacity: 0.3 },
      label: 'Pausa · 10 min',
      html: `
        <div class="pz"><div class="t-label">10 minutos</div><h2>Pausa</h2><p class="t-sub">Al volver: <span class="accent">gánale al buscador</span>. Abre <span class="mono">sesiones/04/lab-rag/mine.py</span>.</p></div>
        ${Timer.html(10)}`,
    },
    {
      id: 'tu-buscador',
      title: 'Lab · gánale al buscador',
      time: 1200,
      label: 'Lab · 20 min',
      particles: { shape: 'beam', opacity: 0.12 },
      html: `
        <div class="t-label">Lab · 20 min · tabla en el chat</div>
        <h2 class="t-title">Gánale al buscador</h2>
        ${Timer.html(20)}
        <div class="lb">
          <div>
<pre class="code">uv run sesiones/04/lab-rag/score_retrieval.py --retriever mine --size 2k --trace</pre>
<pre class="code">uv run sesiones/04/lab-rag/score_retrieval.py --retriever mine --size 2k --golden caso/metrics/hidden_04.jsonl</pre>
            <p class="rule">La regla: no toques las preguntas ni el catálogo. Y nada de escribir justo las palabras que el set necesita: eso es ajustarse a la prueba.</p>
          </div>
          <ol>
            <li><span class="mono">mine.py</span> viene igual al BM25 base: 75% visibles, 38% ocultas.</li>
            <li>Plurales: recorta la <span class="mono">s</span> o el <span class="mono">es</span> final.</li>
            <li>Las <span class="mono">obsoleta</span> nunca son la respuesta.</li>
            <li>Sinónimos que pondrías para cualquier pregunta.</li>
            <li>Si tienes el índice: mezcla con <span class="mono">search.hybrid</span>.</li>
            <li>Al final, corre las ocultas. Pega las dos cifras en el chat.</li>
          </ol>
        </div>`,
    },
    {
      id: 'hibrido',
      title: 'Híbrido: los dos votan',
      time: 300,
      particles: { shape: 'fork', opacity: 0.14 },
      html: `
        <div class="t-label">Buscador 3 · reciprocal rank fusion</div>
        <h2 class="t-title">Híbrido: los dos votan</h2>
        <div class="hb">
          <div>
            <p class="f">1 / (60 + posición)</p>
            <ul class="bullets">
              <li>BM25 y embeddings traen 50 cada uno.</li>
              <li>Cada lista le da puntos a cada métrica según su posición.</li>
              <li>Gana la que sale alto en las dos.</li>
            </ul>
          </div>
          <div data-step="1">
            ${window.tableHTML([
              ['BM25', '75%', '38%'],
              ['Embeddings', '61%', '62%'],
              ['Híbrido', '71%', '<span class="hi">75%</span>'],
            ], ['Catálogo 2k', 'Visibles', 'Ocultas'])}
          </div>
        </div>
        <p class="take" data-step="2">No ganó en mis preguntas. Ganó en las que no escribí.</p>`,
    },
  ]);
})();
