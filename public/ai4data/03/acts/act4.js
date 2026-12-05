// Act 4 · Ejemplos: few-shot, lab v2, lo que movió (y lo que no).
(() => {
  Deck.css(`
    #s-fewshot .fs { display: grid; grid-template-columns: 1fr 760px; gap: 64px; align-items: start; }
    #s-fewshot pre.code { font-size: 20px; white-space: pre-wrap; }
    #s-fewshot ul.bullets li { font-size: 31px; }

                
    #s-salto-v2 .cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; margin-top: 40px; }
    #s-salto-v2 .cmp pre.code { font-size: 20px; white-space: pre-wrap; }
  `);

  Deck.act(4, 'Ejemplos', [
    {
      id: 'fewshot',
      title: 'Ejemplos resueltos',
      time: 300,
      particles: { shape: 'mold', opacity: 0.16 },
      html: `
        <div class="t-label">v2 · few-shot</div>
        <h2 class="t-title">Ejemplos resueltos</h2>
        <div class="fs">
          <ul class="bullets">
            <li>Preguntas con su SQL correcto, dentro del prompt. El modelo imita la forma.</li>
            <li data-step="1"><b>Nunca del set dorado.</b> Un ejemplo que es una pregunta del examen sube el número, no el sistema. Es la pregunta que el modelo "pudo haber visto" de la sesión 02, hecha en casa.</li>
            <li data-step="2"><b>Que cubran patrones:</b> un join, un filtro de fecha, un "sin IVA", un agrupado.</li>
            <li data-step="3"><b>Se pagan en cada llamada:</b> 441 tokens más.</li>
          </ul>
<pre class="code"><span class="dim">Pregunta:</span> ¿Cuántas transacciones en efectivo hicieron clientes de la región Centro en mayo de 2026?
<span class="dim">SQL:</span> SELECT COUNT(*)
  FROM transacciones t
  JOIN clientes c USING (cliente)
  WHERE c.region = 'Centro'
    AND t.metodo = 'EFECTIVO'
    AND strftime(t.fecha, '%Y-%m') = '2026-05'</pre>
        </div>`,
    },
    {
      id: 'salto-v2',
      title: 'v1 → v2',
      time: 300,
      particles: { shape: 'mold', opacity: 0.12 },
      html: `
        <div class="predict" data-step-hide="1"><div class="t-label accent">Antes de ver el número · al chat</div><p>Cuatro ejemplos resueltos, 441 tokens más. ¿Cuánto sube la exactitud?</p></div>
        <div class="t-label">Haiku 5.5 · 12 preguntas × 3 corridas</div>
        <h2 class="t-title">v1 → v2: la exactitud no se movió</h2>
        <div class="sx">
          <div data-step="1"><div class="t-label">Exactitud</div><div class="big">67%<span class="ar">→</span>67%</div><p>Las claras ya estaban en 100%.</p></div>
          <div data-step="2"><div class="t-label">Consenso</div><div class="big">94%<span class="ar">→</span><span class="good">97%</span></div><p>Las corridas se parecen más.</p></div>
          <div data-step="3"><div class="t-label">Latencia</div><div class="big">1.6<span class="ar">→</span>1.3 s</div><p>Consultas más cortas, menos salida.</p></div>
          <div data-step="4"><div class="t-label">Costo por 1,000</div><div class="big">$0.31<span class="ar">→</span>$0.34</div><p>Los ejemplos se pagan siempre.</p></div>
        </div>
        <div class="cmp" data-step="5">
<pre class="code"><span class="t-label">v1 · S07</span>
SELECT SUM(t.total) / 1.16 AS revenue_sin_iva
FROM transacciones t JOIN clientes c
  ON t.cliente = c.cliente
WHERE c.segmento = 'Básico'
<span class="dim">→ 231812.06896551725</span></pre>
<pre class="code"><span class="t-label">v2 · S07</span>
SELECT ROUND(SUM(t.total) / 1.16, 2)
FROM transacciones t JOIN clientes c
  USING (cliente)
WHERE c.segmento = 'Básico'
<span class="dim">→ 231812.07</span></pre>
        </div>`,
    },
  ]);
})();
