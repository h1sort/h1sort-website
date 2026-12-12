// Act 3 · Palabras contra significado: BM25, embeddings, pedazos, apuesta, lab, resultado, ocultas.
(() => {
  const table = (rows, head) => `<table class="tb"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="${i ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
  window.tableHTML = table;
  Deck.css(`
    table.tb { border-collapse: collapse; width: 100%; font-size: 34px; }
    table.tb th { font-family: var(--mono); font-size: 20px; letter-spacing: .18em; text-transform: uppercase; color: var(--dim); font-weight: 400; text-align: left; padding: 0 24px 14px 0; }
    table.tb td { border-top: 2px solid var(--hair); padding: 18px 24px 18px 0; }
    table.tb td.num { font-family: var(--mono); }
    table.tb .hi { color: var(--accent); }
    table.tb .lo { color: var(--bad); }

    #s-bm25 .bm { display: grid; grid-template-columns: 1fr 900px; gap: 64px; align-items: start; }
    #s-bm25 ul.bullets li { font-size: 31px; margin-bottom: 22px; }
    #s-bm25 pre.code { font-size: 19px; white-space: pre-wrap; }
    #s-embeddings .em { display: grid; grid-template-columns: 1fr 760px; gap: 64px; align-items: start; }
    #s-embeddings ul.bullets li { font-size: 31px; margin-bottom: 22px; }
    #s-embeddings .vec { font-family: var(--mono); font-size: 24px; color: var(--dim); line-height: 1.6; border: 2px solid var(--hair); border-radius: 14px; padding: 22px 26px; }
    #s-embeddings .vec b { color: var(--fg); font-weight: 400; }
    #s-pedazos ul.bullets li { font-size: 34px; margin-bottom: 26px; max-width: 1500px; }
    #s-pedazos pre.code { font-size: 22px; white-space: pre-wrap; max-width: 1400px; margin-bottom: 36px; }
    #s-apuesta .ap { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; margin-top: 20px; }
    #s-apuesta .ap .box { font-size: 32px; line-height: 1.35; }
    #s-apuesta .ap .q { font-size: 44px; font-weight: 500; margin: 12px 0 20px; }
    #s-lab-buscar .lb { display: grid; grid-template-columns: minmax(0, 1fr) 520px; gap: 56px; }
    #s-lab-buscar pre.code { font-size: 20px; white-space: pre-wrap; word-break: break-all; margin-bottom: 14px; }
    #s-lab-buscar ul { margin: 0; padding-left: 36px; }
    #s-lab-buscar li { font-size: 29px; line-height: 1.35; margin-bottom: 16px; }
    #s-resultado-buscar .take, #s-ocultas .take { margin-top: 44px; font-size: 40px; line-height: 1.3; max-width: 1600px; border-left: 3px solid var(--accent); padding-left: 32px; }
  `);

  Deck.act(3, 'Palabras contra significado', [
    {
      id: 'bm25',
      title: 'BM25: buscar por palabras',
      time: 420,
      particles: { shape: 'beam', opacity: 0.16 },
      html: `
        <div class="t-label">Buscador 1 · 1994, y sigue en todos lados</div>
        <h2 class="t-title">BM25: buscar por palabras</h2>
        <div class="bm">
          <ul class="bullets">
            <li>Cada métrica suma puntos por cada palabra de la pregunta que contiene.</li>
            <li data-step="1"><em>Las palabras raras pesan más.</em> "PLD" aparece en una métrica; "clientes", en cientos.</li>
            <li data-step="2">Repetir una palabra ayuda, pero se satura. Las métricas largas pagan un poco por serlo.</li>
            <li data-step="3">Sin modelo, sin GPU, sin internet. Busca 10,000 métricas en milisegundos.</li>
          </ul>
          <div data-step="1">
<pre class="code">def search(self, query, k=10):
    k1, b, scores = self.k1, self.b, defaultdict(float)
    for t in set(tokens(query)):        # cada palabra de la pregunta
        for i in self.index.get(t, ()):  # cada métrica que la contiene
            f = self.tfs[i][t]           # cuántas veces aparece ahí
            # b: castiga a las métricas más largas que el promedio
            norm = 1 - b + b * self.lens[i] / self.avg
            # rareza (idf) × repetición que se satura (k1)
            scores[i] += self.idf[t] * f * (k1 + 1) / (f + k1 * norm)
    return top_k(scores, k)              # las k con más puntos</pre>
            <p class="t-small dim" style="margin-top:14px">Completo en <span class="mono">sesiones/04/lab-rag/search.py</span>, unas 40 líneas.</p>
          </div>
        </div>`,
    },
    {
      id: 'embeddings',
      title: 'Embeddings: buscar por significado',
      time: 360,
      particles: { shape: 'galaxy', opacity: 0.14 },
      html: `
        <div class="t-label">Buscador 2 · multilingual-e5-small, en tu CPU</div>
        <h2 class="t-title">Embeddings: buscar por significado</h2>
        <div class="em">
          <ul class="bullets">
            <li>Un modelo pequeño convierte cada texto en 384 números.</li>
            <li data-step="1">Textos que dicen lo mismo con otras palabras quedan cerca. "Fuga de clientes" queda cerca de "tasa de abandono".</li>
            <li data-step="2">La pregunta también se convierte, y se traen las 5 métricas más cercanas.</li>
            <li data-step="3">Lo calculaste en casa con <span class="mono">build_index.py</span>: 10,000 métricas en 24 s en la laptop de Carlos.</li>
          </ul>
          <div class="vec" data-step="1">
            <b>"tasa de abandono"</b><br>[0.031, −0.112, 0.087, …, 0.054]<br><br>
            <b>"fuga de clientes"</b><br>[0.029, −0.104, 0.091, …, 0.049]<br><br>
            <b>"IVA trasladado"</b><br>[−0.071, 0.066, −0.012, …, 0.118]
            <p class="t-small faint" style="margin:18px 0 0;font-family:var(--sans)">Ilustración: los dos primeros se parecen; el tercero no.</p>
          </div>
        </div>
        ${window.agentBadge('contexto', '→ embeddings: sesión 08')}`,
    },
    {
      id: 'pedazos',
      title: 'Cada métrica es un pedazo',
      time: 120,
      particles: { shape: 'catalog', opacity: 0.12 },
      html: `
        <div class="t-label">Fragmentación (chunking)</div>
        <h2 class="t-title">Cada métrica es un pedazo</h2>
<pre class="code">Cliente activo · Marketing
Sinónimos: clientes activos, cliente comprometido, usuario activo
Cliente con 3 o más compras en el semestre, de enero a junio de 2026.
Estado: certificada</pre>
        <ul class="bullets">
          <li>Lo que ve el buscador de cada métrica: nombre, área, sinónimos, definición y estado. Una métrica, un pedazo.</li>
          <li data-step="1">En un manual o en tickets de soporte hay que cortar: por sección, por respuesta. Si cortas a la mitad de una definición, partes la respuesta en dos pedazos que no se encuentran.</li>
        </ul>`,
    },
    {
      id: 'apuesta',
      title: 'La apuesta',
      time: 180,
      particles: { shape: 'ask', opacity: 0.16 },
      html: `
        <div class="t-label">Predice antes de medir · al chat</div>
        <h2 class="t-title">La apuesta</h2>
        <div class="ap">
          <div class="box"><div class="t-label accent">Exactas · 12 preguntas</div><div class="q">"¿Cuál es el ARPU según Finanzas?"</div>Usan el nombre, la sigla o un sinónimo del catálogo. ¿Quién acierta más: BM25 o embeddings?</div>
          <div class="box"><div class="t-label accent">Paráfrasis · 11 preguntas</div><div class="q">"¿Qué porcentaje del dinero ya no nos llega en billetes y monedas?"</div>Dicen lo mismo con otras palabras. ¿Quién acierta más?</div>
        </div>
        <p class="t-small dim" style="margin-top:36px">Yo apunté la mía antes de correr nada: <span class="mono">sesiones/04/PREDICCIONES.md</span>. La vemos con los resultados.</p>`,
    },
    {
      id: 'lab-buscar',
      title: 'Lab · mide los dos buscadores',
      time: 600,
      label: 'Lab · 10 min',
      particles: { shape: 'rain', opacity: 0.12 },
      html: `
        <div class="t-label">Lab · 10 min · sin llave, todo corre en tu laptop</div>
        <h2 class="t-title">Mide los dos buscadores</h2>
        ${Timer.html(10)}
        <div class="lb">
          <div>
            <div class="t-label accent" style="margin-bottom:10px">1 · Prepara, una vez (descarga ~470 MB)</div>
<pre class="code">git pull
uv sync
uv run sesiones/04/lab-rag/build_index.py --size 2k</pre>
            <div class="t-label accent" style="margin:6px 0 10px">2 · Mide · BM25 ya corre mientras baja el modelo</div>
<pre class="code">uv run sesiones/04/lab-rag/score_retrieval.py --retriever bm25 --size 2k</pre>
<pre class="code">uv run sesiones/04/lab-rag/score_retrieval.py --retriever embeddings --size 2k</pre>
<pre class="code">uv run sesiones/04/lab-rag/score_retrieval.py --retriever bm25 --size 2k --questions R07,R21 --trace</pre>
          </div>
          <ul>
            <li>Acierto @5: la pregunta cuenta si las métricas esperadas están entre las 5 que trajo.</li>
            <li>✓ trajo todo · ½ trajo una de dos · ✗ nada.</li>
            <li>Con <span class="mono">--trace</span> ves las 5 que trajo, con su estado.</li>
            <li>Pega en el chat tus dos aciertos y uno que haya fallado.</li>
          </ul>
        </div>`,
    },
    {
      id: 'resultado-buscar',
      title: 'Me equivoqué al revés',
      time: 300,
      particles: { shape: 'bars', opacity: 0.1 },
      html: `
        <div class="t-label">Catálogo 2k · 28 preguntas visibles · acierto @5</div>
        <h2 class="t-title">Me equivoqué al revés</h2>
        ${table([
          ['BM25', '75%', '83%', '<span class="hi">91%</span>', '20%', '35%'],
          ['Embeddings', '61%', '<span class="hi">92%</span>', '46%', '20%', '70%'],
        ], ['Buscador', 'Total', 'Exactas', 'Paráfrasis', 'Ambiguas', 'Mi apuesta en paráfrasis'])}
        <p class="take" data-step="1">BM25 falló sobre todo en plurales: "clientes reactivados" no encuentra "Cliente reactivado". Y ganó en paráfrasis porque las mías compartían más palabras con el catálogo de lo que yo creía.</p>`,
    },
    {
      id: 'ocultas',
      title: 'Las preguntas que no escribiste',
      time: 300,
      particles: { shape: 'ask', opacity: 0.14 },
      html: `
        <div class="t-label">Las 8 ocultas · caso/metrics/hidden_04.jsonl</div>
        <h2 class="t-title">Las preguntas que no escribiste</h2>
        ${table([
          ['BM25', '75%', '<span class="lo">38%</span>', '71%', '<span class="lo">25%</span>'],
          ['Embeddings', '61%', '62%', '57%', '62%'],
        ], ['Buscador', '2k visibles', '2k ocultas', '10k visibles', '10k ocultas'])}
        <p class="take" data-step="1">BM25 se veía mejor con mis preguntas. Con las que no escribí, cae a la mitad. Embeddings casi no se mueve.</p>`,
    },
  ]);
})();
