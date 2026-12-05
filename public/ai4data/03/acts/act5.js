// Act 5 · Ambigüedad: demo en su chat, dos números, escogió en silencio, la regla, lab v3, resultado, cuidado.
(() => {
  Deck.css(`
    #s-chat .ch { display: grid; grid-template-columns: 980px 1fr; gap: 64px; align-items: start; }
    #s-chat ol { margin: 0; padding-left: 44px; }
    #s-chat li { font-size: 32px; line-height: 1.35; margin-bottom: 22px; }
    #s-chat .ask { font-size: 52px; line-height: 1.2; font-weight: 500; letter-spacing: -0.01em; margin: 14px 0 26px; }

    #s-dos-numeros .dn { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; margin-top: 30px; }
    #s-dos-numeros .dn .n { font-size: 150px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; margin: 16px 0 14px; }
    #s-dos-numeros .dn p { font-size: 30px; color: var(--dim); margin: 0; }
    #s-dos-numeros .runs { margin-top: 60px; font-family: var(--mono); font-size: 28px; color: var(--dim); }
    #s-dos-numeros .runs span { color: var(--fg); margin-right: 34px; }

    #s-silencio table { border-collapse: collapse; width: 100%; font-size: 28px; }
    #s-silencio th { font-family: var(--mono); font-size: 19px; letter-spacing: .2em; text-transform: uppercase; color: var(--dim); font-weight: 400; text-align: left; padding: 0 18px 14px 0; }
    #s-silencio td { border-top: 2px solid var(--hair); padding: 18px 18px 18px 0; vertical-align: top; }
    #s-silencio td.num { font-family: var(--mono); white-space: nowrap; }
    #s-silencio .pk { color: var(--accent); }

    #s-regla .rg { max-width: 1060px; }
    #s-regla .rg pre.code { margin-top: 26px; max-width: 760px; }
    #s-regla pre.code { font-size: 21px; white-space: pre-wrap; }
    #s-regla ul.bullets li { font-size: 31px; }

    #s-lab-v3 .lb { display: grid; grid-template-columns: minmax(0, 1fr) 560px; gap: 56px; }
    #s-lab-v3 pre.code { font-size: 22px; white-space: pre-wrap; word-break: break-all; }
    #s-lab-v3 ul { margin: 0; padding-left: 36px; }
    #s-lab-v3 li { font-size: 29px; line-height: 1.35; margin-bottom: 16px; }
    #s-tu-regla .lb { display: grid; grid-template-columns: minmax(0, 1fr) 520px; gap: 56px; }
    #s-tu-regla pre.code { font-size: 20px; white-space: pre-wrap; word-break: break-all; }
    #s-tu-regla ul { margin: 0; padding-left: 36px; }
    #s-tu-regla li { font-size: 29px; line-height: 1.35; margin-bottom: 16px; }

    #s-resultado-v3 .rq { margin-top: 56px; font-size: 40px; line-height: 1.3; max-width: 1500px; border-left: 3px solid var(--accent); padding-left: 32px; }

    #s-cuidado ul.bullets li { font-size: 36px; }
  `);

  Deck.act(5, 'Ambigüedad', [
    {
      id: 'chat',
      title: 'Pruébalo en tu chat',
      time: 360,
      particles: { shape: 'ripples', opacity: 0.14 },
      html: `
        <div class="t-label">Sin llave · en el chat que uses</div>
        <h2 class="t-title">Pruébalo en tu chat</h2>
        <div class="ch">
          <ol>
            <li>Imprime el prompt con diccionario:
<pre class="code" style="font-size:21px;margin:14px 0 6px">uv run sesiones/03/lab-prompts/score_prompt.py --prompt v1 --show</pre></li>
            <li>Pégalo en Claude, ChatGPT o Gemini.</li>
            <li>Pregunta, tal cual:</li>
          </ol>
          <div data-step="1">
            <div class="t-label accent">S09</div>
            <p class="ask">¿Cuál fue el revenue de los clientes del Norte del segmento Premium, en MXN?</p>
            <p class="t-small dim">Pega en el chat de la clase lo que te contestó. ¿Escogió una definición? ¿Te dijo cuál? ¿Preguntó?</p>
          </div>
        </div>`,
    },
    {
      id: 'dos-numeros',
      title: 'Dos definiciones, dos números',
      time: 300,
      particles: { shape: 'fork', opacity: 0.22 },
      html: `
        <div class="t-label">S09 · revenue del Norte, segmento Premium</div>
        <h2 class="t-title">Dos definiciones, dos números</h2>
        <div class="dn">
          <div><div class="t-label accent">Comercial · con IVA</div><div class="n">7,324.00</div><p><span class="mono">SUM(total)</span></p></div>
          <div data-step="1"><div class="t-label accent">Finanzas · sin IVA</div><div class="n">6,313.79</div><p><span class="mono">SUM(total) / 1.16</span></p></div>
        </div>
        <p class="runs" data-step="2">v1 · Haiku 5.5 · primera tanda: <span>7,324.00</span><span>6,313.79</span><span>6,313.79</span><br>segunda tanda, mismo prompt: <span>6,313.79</span><span>6,313.79</span><span>6,313.79</span></p>
        <p class="t-sub" data-step="3" style="margin-top:30px">La varianza no vino del modelo. <em>Vino de la pregunta.</em></p>`,
    },
    {
      id: 'silencio',
      title: 'Escogió en silencio',
      time: 300,
      particles: { shape: 'ripples', opacity: 0.12 },
      html: `
        <div class="t-label">v1 · Haiku 5.5 · 3 corridas por pregunta</div>
        <h2 class="t-title" style="margin-bottom:30px">Escogió en silencio, 12 de 12 veces</h2>
        <table>
          <tr><th>Pregunta</th><th>Una definición</th><th>La otra</th><th>Lo que escogió</th></tr>
          <tr><td>S09 · revenue Norte Premium</td><td class="num">6,313.79 <span class="dim">Fin.</span></td><td class="num">7,324.00 <span class="dim">Com.</span></td><td class="pk">Finanzas ×2, Comercial ×1</td></tr>
          <tr data-step="1"><td>S10 · clientes activos</td><td class="num">97 <span class="dim">Fin.</span></td><td class="num">90 <span class="dim">Mkt.</span></td><td class="pk">Finanzas ×3</td></tr>
          <tr data-step="2"><td>S11 · ticket con tarjeta, Premium</td><td class="num">1,859.33 <span class="dim">Fin.</span></td><td class="num">2,097.41 <span class="dim">Riesgo</span></td><td class="pk">Finanzas ×3</td></tr>
          <tr data-step="3"><td>S12 · % de activos en el Norte</td><td class="num">18.6% <span class="dim">Fin.</span></td><td class="num">20.0% <span class="dim">Mkt.</span></td><td class="pk">Finanzas ×3</td></tr>
        </table>
        <p class="t-small dim" style="margin-top:34px" data-step="4">Con v0 fue peor: 6 de 12 no usaron ninguna definición. "Clientes activos" = 117, todos los que compraron.</p>`,
    },
    {
      id: 'tu-regla',
      title: 'Lab · escribe tu regla',
      time: 480,
      label: 'Lab · 8 min',
      particles: { shape: 'rain', opacity: 0.12 },
      html: `
        <div class="t-label">Lab · 8 minutos · antes de ver la mía</div>
        <h2 class="t-title" style="margin-bottom:28px">Escribe tu propia regla</h2>
        ${Timer.html(8)}
        <div class="lb">
          <div>
<pre class="code">cp sesiones/03/lab-prompts/prompts/v2.md sesiones/03/lab-prompts/prompts/mio.md</pre>
            <ul style="margin-top:26px">
              <li>En el encabezado: <span class="mono">output: sql_or_ask</span>. Ahora el modelo puede contestar <span class="mono">action: "ask"</span>.</li>
              <li>Agrega <b>tus</b> instrucciones: cuándo preguntar y cuándo no.</li>
            </ul>
<pre class="code" style="margin-top:22px">uv run sesiones/03/lab-prompts/score_prompt.py --prompt sesiones/03/lab-prompts/prompts/mio.md</pre>
          </div>
          <ul>
            <li><b>Dos números:</b> que pregunte en las ambiguas y no pregunte en las claras.</li>
            <li><b>Pega en el chat</b> tus dos números y tu regla en una línea.</li>
          </ul>
        </div>`,
    },
    {
      id: 'regla',
      title: 'v3 · preguntar en lugar de escoger',
      time: 360,
      particles: { shape: 'ask', opacity: 0.28 },
      html: `
        ${agentBadge('herramientas', '→ Sesión 06 · tu MCP')}
        <div class="t-label">v3 · la regla y el schema</div>
        <h2 class="t-title">Preguntar en lugar de escoger</h2>
        <div class="rg">
          <ul class="bullets">
            <li>Si la métrica tiene dos definiciones y la pregunta no dice cuál: <b>no escojas, pregunta</b>, y nombra las dos.</li>
            <li data-step="1">Si dice el área o el cálculo ("con IVA", "según Marketing", "tarjeta de crédito"), no hay ambigüedad.</li>
            <li data-step="2">Y la salida cambia: el schema solo deja dos acciones. La máscara de la sesión 02 hace que <b>preguntar</b> sea una respuesta válida.</li>
          </ul>
<pre class="code" data-step="2">{
  "action": <span class="accent">"sql" | "ask"</span>,
  "sql": "…",
  "clarification": "…"
}</pre>
        </div>`,
    },
    {
      id: 'lab-v3',
      title: 'Lab · v3',
      time: 480,
      label: 'Lab · 8 min',
      particles: { shape: 'rain', opacity: 0.12 },
      html: `
        <div class="t-label">Lab · 8 minutos</div>
        <h2 class="t-title" style="margin-bottom:28px">v3: ¿pregunta cuando debe?</h2>
        ${Timer.html(8)}
        <div class="lb">
          <div>
<pre class="code">uv run sesiones/03/lab-prompts/score_prompt.py --prompt v3 --runs 3
uv run sesiones/03/lab-prompts/compare_prompts.py</pre>
            <div class="t-label accent" style="margin-top:30px">¿Y otro modelo?</div>
<pre class="code">uv run sesiones/03/lab-prompts/score_prompt.py --prompt v3 --model anthropic/claude-sonnet-5.5</pre>
          </div>
          <ul>
            <li><b>Preguntó si era ambigua:</b> lo que buscamos, 100%.</li>
            <li><b>Preguntó de más:</b> lo que no queremos, 0%.</li>
            <li><b>Lee las aclaraciones:</b> ¿se entienden?</li>
            <li><b>Costo de Sonnet:</b> agrega <span class="mono">--price-in 2 --price-out 10</span></li>
          </ul>
        </div>`,
    },
    {
      id: 'resultado-v3',
      title: 'v2 → v3',
      time: 240,
      particles: { shape: 'galaxy', opacity: 0.12 },
      html: `
        <div class="predict" data-step-hide="1"><div class="t-label accent">Antes de ver el número · al chat</div><p>Con la regla, ¿en cuántas de las 12 ambiguas preguntará? ¿Y en cuántas de las 24 claras preguntará de más?</p></div>
        <div class="t-label">Haiku 5.5 · 12 preguntas × 3 corridas</div>
        <h2 class="t-title">v2 → v3: preguntó cuando debía</h2>
        <div class="sx">
          <div data-step="1"><div class="t-label">Preguntó si era ambigua</div><div class="big">0<span class="ar">→</span><span class="good">12 / 12</span></div><p>Las cuatro ambiguas, las tres corridas.</p></div>
          <div data-step="2"><div class="t-label">Preguntó de más</div><div class="big good">0 / 24</div><p>Ni en "con IVA", ni en "según Marketing".</p></div>
          <div data-step="3"><div class="t-label">Tokens de entrada</div><div class="big">2,537</div><p>3.7 veces v0.</p></div>
          <div data-step="4"><div class="t-label">Costo por 1,000</div><div class="big">$0.35</div><p>16 centavos más que v0.</p></div>
        </div>
        <p class="rq" data-step="5">"¿Pago con tarjeta según Finanzas (TDC y TDD, crédito y débito) o según Riesgo (solo TDC, crédito)?"<br><span class="cite">v3 · S11, tal cual</span></p>`,
    },
    {
      id: 'cuidado',
      title: 'Seis preguntas que v3 nunca vio',
      time: 240,
      particles: { shape: 'scatter', opacity: 0.14 },
      html: `
        <div class="t-label">Cuidado con este 100% · en vivo</div>
        <h2 class="t-title">Seis preguntas que v3 nunca vio</h2>
        <ul class="bullets" style="max-width:1500px">
          <li>Las 12 del set las escribí yo, el mismo que escribió el prompt. La regla nombra justo esas métricas.</li>
          <li data-step="1">Estas seis no estaban en mi cabeza cuando escribí v3. Tres claras, tres ambiguas.</li>
          <li data-step="2"><b>Predicción al chat:</b> ¿cuánto saca v3 aquí?</li>
        </ul>
<pre class="code" data-step="3" style="margin-top:34px;font-size:21px">uv run sesiones/03/lab-prompts/score_prompt.py --prompt v3 --runs 3 --golden sesiones/03/references/set_oculto_03.jsonl</pre>`,
    },
    {
      id: 'oculto',
      title: 'Lo que pasó con las seis',
      time: 300,
      particles: { shape: 'fork', opacity: 0.14 },
      html: `
        ${agentBadge('evaluaciones', '→ Sesiones 09 a 12')}
        <div class="t-label">Set oculto · Haiku 5.5 · 6 preguntas × 3 corridas, dos tandas</div>
        <h2 class="t-title">De 100% a 83%</h2>
        <div class="sx">
          <div><div class="t-label">v3 · exactitud</div><div class="big">100%<span class="ar">→</span><span class="bad">83%</span></div><p>Del set conocido al oculto. v2 sacó 50%.</p></div>
          <div data-step="1"><div class="t-label">Claras</div><div class="big good">9 / 9</div><p>Y nunca preguntó de más.</p></div>
          <div data-step="2"><div class="t-label">"¿Cuánto facturaron…?"</div><div class="big">5 / 6</div><p>Otra palabra para revenue. En dos tandas, preguntó 5 veces y escogió una.</p></div>
          <div data-step="3"><div class="t-label">"¿Qué mes fue el mejor?"</div><div class="big bad">0 / 6</div><p>¿Por monto o por número? No está en el diccionario: escogió monto siempre, en las dos tandas.</p></div>
        </div>
        <p class="sx-note" data-step="4">Una regla cubre la ambigüedad que anticipaste. <em>La que no anticipaste la escoge el modelo, en silencio.</em> Por eso el proyecto final se califica con un set que nadie ha visto.</p>`,
    },
  ]);
})();
