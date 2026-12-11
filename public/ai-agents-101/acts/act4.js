// Act 4 · Prompt, copiloto, RAG o agente: la escalera, el árbol, un mismo caso en los cuatro peldaños, la regla. Pausa.
(() => {
  Deck.css(`
    #s-escalera .lad { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; align-items: end; height: 640px; }
    #s-escalera .rung { border: var(--stroke) solid var(--faint); border-radius: 18px; padding: 26px 28px; display: flex; flex-direction: column; }
    #s-escalera .rung:nth-child(1) { height: 400px; } #s-escalera .rung:nth-child(2) { height: 480px; }
    #s-escalera .rung:nth-child(3) { height: 560px; } #s-escalera .rung:nth-child(4) { height: 640px; border-color: var(--accent); }
    #s-escalera .rung .k { font-family: var(--mono); font-size: 22px; color: var(--accent); letter-spacing: .2em; }
    #s-escalera .rung h3 { font-size: 50px; font-weight: 500; margin: 6px 0 16px; letter-spacing: -0.01em; }
    #s-escalera .rung p { font-size: 28px; color: var(--dim); margin: 0 0 12px; line-height: 1.35; }
    #s-escalera .rung .who { margin-top: auto; padding-top: 14px; border-top: 2px solid var(--hair); font-size: 26px; color: var(--fg); }

    #s-arbol .tr { list-style: none; padding: 0; margin: 0; max-width: 1680px; }
    #s-arbol .tr li { display: grid; grid-template-columns: 1fr 80px 300px; padding: 22px 0; border-top: 2px solid var(--hair); font-size: 38px; align-items: center; }
    #s-arbol .tr li:last-child { border-bottom: 2px solid var(--hair); }
    #s-arbol .tr .arr { font-family: var(--mono); color: var(--faint); font-size: 30px; text-align: center; }
    #s-arbol .tr .to { font-size: 42px; font-weight: 500; color: var(--accent); }
    #s-arbol .tr .q2 { display: block; font-size: 28px; color: var(--dim); margin-top: 4px; }
    #s-arbol .note { margin-top: 30px; font-size: 30px; color: var(--dim); }

    #s-mismo .mm { list-style: none; padding: 0; margin: 0; max-width: 1680px; }
    #s-mismo .mm li { display: grid; grid-template-columns: 260px 1fr; padding: 22px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    #s-mismo .mm li:last-child { border-bottom: 2px solid var(--hair); }
    #s-mismo .mm .r { font-family: var(--mono); font-size: 24px; letter-spacing: .16em; text-transform: uppercase; color: var(--accent); }
    #s-mismo .mm .q { font-size: 36px; line-height: 1.3; }
    #s-mismo .mm .q span { display: block; font-size: 27px; color: var(--dim); margin-top: 6px; }

    #s-regla .rg { font-size: 92px; font-weight: 500; letter-spacing: -0.025em; line-height: 1.08; max-width: 1560px; margin: 0 0 56px; }
    #s-regla .cost { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; max-width: 1500px; }
    #s-regla .cost div { border-top: 2px solid var(--faint); padding-top: 18px; font-size: 32px; color: var(--dim); }
    #s-regla .cost b { display: block; font-size: 40px; color: var(--fg); font-weight: 500; margin-bottom: 6px; }

    #s-pausa .t-hero { font-size: 200px; }
  `);

  Deck.act(4, '03 · Cuál y cuándo', [
    {
      id: 'escalera',
      title: 'Cuatro formas de usar IA',
      time: 300,
      particles: { shape: 'ladder', opacity: 0.12 },
      html: `
        <div class="t-label">03 · Prompt, copiloto, RAG o agente</div>
        <h2 class="t-title">Cuatro formas de usar IA</h2>
        <div class="lad">
          <div class="rung"><div class="k">01</div><h3>Prompt</h3><p>Escribes, contesta. Sabe lo que aprendió y lo que le pegas.</p><div class="who">Tú decides cada paso</div></div>
          <div class="rung" data-step="1"><div class="k">02</div><h3>Copiloto</h3><p>Vive dentro de Word, Excel, Outlook o tu editor de código. Ve lo que tienes abierto.</p><div class="who">Tú manejas, te sugiere</div></div>
          <div class="rung" data-step="2"><div class="k">03</div><h3>RAG</h3><p>Antes de contestar, busca en tus documentos y responde con ellos, citando.</p><div class="who">Busca y contesta, tú preguntas</div></div>
          <div class="rung" data-step="3"><div class="k">04</div><h3>Agente</h3><p>Recibe un objetivo, decide los pasos y usa herramientas hasta terminarlo.</p><div class="who">Decide el siguiente paso</div></div>
        </div>`,
    },
    {
      id: 'arbol',
      title: 'Cuatro preguntas para escoger',
      time: 240,
      particles: { shape: 'ladder', opacity: 0.1 },
      html: `
        <div class="t-label">03 · Cómo escoger</div>
        <h2 class="t-title">Contesta en orden y detente en el primer sí</h2>
        <ul class="tr">
          <li><span>¿Solo necesitas una mejor respuesta o un mejor texto?<span class="q2">Un correo, una idea, una explicación</span></span><span class="arr">→</span><span class="to">Prompt</span></li>
          <li data-step="1"><span>¿Trabajas dentro de una herramienta y quieres seguir al volante?<span class="q2">El Excel abierto, el hilo de correo, el código</span></span><span class="arr">→</span><span class="to">Copiloto</span></li>
          <li data-step="2"><span>¿La respuesta está en documentos que el modelo no conoce?<span class="q2">Políticas, manuales, contratos, actas</span></span><span class="arr">→</span><span class="to">RAG</span></li>
          <li data-step="3"><span>¿Hay varios pasos, varios sistemas y decisiones en el camino?<span class="q2">Buscar, cruzar, llenar, enviar</span></span><span class="arr">→</span><span class="to">Agente</span></li>
        </ul>`,
    },
    {
      id: 'mismo',
      title: 'El mismo tema en los cuatro peldaños',
      time: 180,
      particles: { shape: 'ladder', opacity: 0.1 },
      html: `
        <div class="t-label">03 · Un ejemplo: viáticos</div>
        <h2 class="t-title">El mismo tema en los cuatro peldaños</h2>
        <ul class="mm">
          <li><span class="r">Prompt</span><span class="q">"Redáctame un correo para pedir el reembolso de mi viaje."<span>Texto genérico, bien escrito.</span></span></li>
          <li data-step="1"><span class="r">Copiloto</span><span class="q">En Outlook: "Contesta este hilo con los montos del Excel adjunto."<span>Usa lo que tienes abierto.</span></span></li>
          <li data-step="2"><span class="r">RAG</span><span class="q">"¿Cuánto puedo gastar en hotel en Monterrey según la política?"<span>Responde con la política vigente y la cita.</span></span></li>
          <li data-step="3"><span class="r">Agente</span><span class="q">"Revisa mis recibos del mes, arma el reporte, marca lo que excede la política y déjamelo para aprobar."<span>Varios pasos, varios sistemas, y tú apruebas al final.</span></span></li>
        </ul>`,
    },
    {
      id: 'regla',
      title: 'Empieza por el peldaño más bajo',
      time: 120,
      particles: { shape: 'ladder', opacity: 0.08 },
      html: `
        <div class="t-label">03 · La regla</div>
        <p class="rg">Usa el peldaño más bajo que resuelva el problema.</p>
        <div class="cost">
          <div data-step="1"><b>Más caro</b>Cada peldaño consume más y cuesta más construir.</div>
          <div data-step="1"><b>Más lento</b>Un agente da muchas vueltas antes de contestar.</div>
          <div data-step="1"><b>Más que revisar</b>Cada vuelta del ciclo puede equivocarse.</div>
        </div>`,
    },
    {
      id: 'pausa',
      title: 'Pausa',
      time: 600,
      class: 'center',
      particles: { shape: 'swarm', opacity: 0.3 },
      html: `
        ${Timer.html(10)}
        <div class="t-label">Pausa</div>
        <h2 class="t-hero">10 min</h2>
        <p class="t-sub" style="margin-top:36px">Al regresar: piensa en una tarea que repites cada semana.</p>`,
    },
  ]);
})();
