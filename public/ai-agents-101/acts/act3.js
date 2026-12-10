// Act 3 · Decidir: dónde sí, dónde no, qué no delegar, preguntar / actuar / juzgar y un ejercicio.
(() => {
  Deck.css(`
    #s-matriz .mx { position: absolute; left: 330px; top: 230px; width: 1460px; height: 700px; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 18px; }
    #s-matriz .q { border: var(--stroke) solid var(--faint); border-radius: 18px; padding: 24px 32px; }
    #s-matriz .q h3 { font-size: 42px; font-weight: 500; margin: 0 0 12px; }
    #s-matriz .q p { font-size: 28px; color: var(--dim); margin: 0; line-height: 1.4; }
    #s-matriz .q.go h3 { color: var(--good); }
    #s-matriz .q.stop { border-color: var(--bad); }
    #s-matriz .q.stop h3 { color: var(--bad); }
    #s-matriz .ax { position: absolute; font-family: var(--mono); font-size: 22px; letter-spacing: .2em; text-transform: uppercase; color: var(--dim); }
    #s-matriz .ax.y { left: 150px; top: 900px; transform: rotate(-90deg); transform-origin: left top; white-space: nowrap; }
    #s-matriz .ax.y1 { left: 230px; top: 250px; } #s-matriz .ax.y2 { left: 230px; top: 880px; }
    #s-matriz .ax.x { left: 330px; top: 950px; width: 1460px; display: flex; justify-content: space-between; }
    #s-matriz .t-title { margin-bottom: 0; }

    #s-nodelegar .nd { list-style: none; padding: 0; margin: 0; max-width: 1640px; }
    #s-nodelegar .nd li { display: grid; grid-template-columns: 560px 1fr; gap: 40px; padding: 20px 0; border-top: 2px solid var(--hair); align-items: baseline; }
    #s-nodelegar .nd li:last-child { border-bottom: 2px solid var(--hair); }
    #s-nodelegar .nd .a { font-size: 40px; font-weight: 500; }
    #s-nodelegar .nd .b { font-size: 30px; color: var(--dim); }
    #s-nodelegar .take { margin-top: 36px; font-size: 38px; border-left: 3px solid var(--accent); padding-left: 30px; }

    #s-paj .paj { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 10px; }
    #s-paj .paj .box { min-height: 470px; }
    #s-paj .paj .k { font-family: var(--mono); font-size: 22px; letter-spacing: .2em; text-transform: uppercase; color: var(--faint); }
    #s-paj .paj h3 { font-size: 64px; font-weight: 500; margin: 10px 0 18px; letter-spacing: -0.02em; }
    #s-paj .paj p { font-size: 30px; color: var(--dim); margin: 0 0 14px; }
    #s-paj .paj .who { font-size: 30px; color: var(--fg); border-top: 2px solid var(--hair); padding-top: 16px; margin-top: 20px; }
    #s-paj .paj .box.judge { border-color: var(--accent); }
    #s-paj .paj .box.judge h3 { color: var(--accent); }

    #s-ejercicio .ej { list-style: none; padding: 0; margin: 0; max-width: 1680px; counter-reset: e; }
    #s-ejercicio .ej li { counter-increment: e; display: grid; grid-template-columns: 70px 1fr 520px; padding: 15px 0; border-top: 2px solid var(--hair); font-size: 36px; align-items: baseline; }
    #s-ejercicio .ej li:last-child { border-bottom: 2px solid var(--hair); }
    #s-ejercicio .ej li::before { content: counter(e); font-family: var(--mono); font-size: 26px; color: var(--accent); }
    #s-ejercicio .ej .ans { font-family: var(--mono); font-size: 24px; text-align: right; }
    #s-ejercicio .ej .ans.go { color: var(--good); } #s-ejercicio .ej .ans.rev { color: var(--fg); } #s-ejercicio .ej .ans.stop { color: var(--bad); } #s-ejercicio .ej .ans.op { color: var(--dim); }
  `);

  Deck.act(3, '02 · Dónde sí, dónde no', [
    {
      id: 'matriz',
      title: 'Dos preguntas antes de delegar',
      time: 300,
      particles: { shape: 'quad', opacity: 0.12 },
      html: `
        <div class="t-label">02 · Dónde sí, dónde no</div>
        <h2 class="t-title">Dos preguntas antes de delegar</h2>
        <div class="ax y">¿Cuánto cuesta un error?</div>
        <div class="ax y1">Alto</div><div class="ax y2">Bajo</div>
        <div class="mx">
          <div class="q stop" data-step="4"><h3>No delegues la decisión</h3><p>Aprobar un crédito, evaluar a una persona, interpretar una regulación. Puede preparar y aconsejar; decides tú.</p></div>
          <div class="q" data-step="3"><h3>Delega y revisa todo</h3><p>Un reporte con números que puedes recalcular, un análisis con fuentes que puedes abrir.</p></div>
          <div class="q" data-step="2"><h3>Pruébala y compara</h3><p>Tono de un mensaje, nombre de un proyecto, lluvia de ideas. Si no te gusta, no pasa nada.</p></div>
          <div class="q go" data-step="1"><h3>Delega sin miedo</h3><p>Resumir una junta, primer borrador de un correo, ordenar notas, traducir un texto interno.</p></div>
        </div>
        <div class="ax x"><span>Difícil de revisar</span><span>¿Qué tan fácil revisas el resultado?</span><span>Fácil de revisar</span></div>`,
    },
    {
      id: 'nodelegar',
      title: 'Lo que no se delega',
      time: 240,
      particles: { shape: 'gate', opacity: 0.12 },
      html: `
        <div class="t-label">02 · Lo que no se delega</div>
        <h2 class="t-title">Cinco cosas que se quedan contigo</h2>
        <ul class="nd">
          <li data-step="0"><span class="a">Decisiones sobre personas</span><span class="b">Contratar, evaluar, promover, despedir.</span></li>
          <li data-step="1"><span class="a">Lo que se firma</span><span class="b">Créditos, contratos, reportes regulatorios, cualquier "aprobado".</span></li>
          <li data-step="2"><span class="a">La relación</span><span class="b">La mala noticia a un cliente o a tu equipo: te ayuda a prepararla, la das tú.</span></li>
          <li data-step="3"><span class="a">Lo que no puedes revisar</span><span class="b">Si no sabrías decir si está bien, no lo uses todavía.</span></li>
          <li data-step="4"><span class="a">Datos que no son tuyos</span><span class="b">Los de clientes y colaboradores no se pegan en cualquier herramienta.</span></li>
        </ul>
        <p class="take" data-step="5">La IA puede hacer el trabajo. La responsabilidad no se transfiere.</p>`,
    },
    {
      id: 'paj',
      title: 'Preguntar, actuar, juzgar',
      time: 180,
      particles: { shape: 'swarm', opacity: 0.1 },
      html: `
        <div class="t-label">02 · Tres trabajos distintos</div>
        <h2 class="t-title">Preguntar, actuar, juzgar</h2>
        <div class="paj">
          <div class="box"><div class="k">01</div><h3>Preguntar</h3><p>Buscar, leer, resumir, explicar.</p><p>"¿Qué dice la política de viáticos sobre hoteles?"</p><div class="who">La IA, casi siempre.</div></div>
          <div class="box" data-step="1"><div class="k">02</div><h3>Actuar</h3><p>Hacer pasos en sistemas: llenar, mover, enviar.</p><p>"Arma el reporte de gastos y súbelo."</p><div class="who">La IA, con permisos acotados.</div></div>
          <div class="box judge" data-step="2"><div class="k">03</div><h3>Juzgar</h3><p>Decidir si algo está bien o se aprueba.</p><p>"¿Este gasto procede?"</p><div class="who">Una persona, cuando el error es caro.</div></div>
        </div>`,
    },
    {
      id: 'ejercicio',
      title: 'Ejercicio: ¿delegas o no?',
      time: 300,
      particles: { shape: 'quad', opacity: 0.1 },
      html: `
        <div class="t-label">02 · Ejercicio · a mano alzada</div>
        <h2 class="t-title">¿En qué cuadrante va cada una?</h2>
        <ol class="ej">
          <li><span>Resumir las notas de la junta de ayer</span><span class="ans go" data-step="1">delega y revisa</span></li>
          <li><span>Redactar la respuesta a la queja de un cliente</span><span class="ans rev" data-step="1">borrador sí, envía tú</span></li>
          <li><span>Decidir a quién promover este año</span><span class="ans stop" data-step="1">no delegues</span></li>
          <li><span>Revisar un contrato de proveedor</span><span class="ans op" data-step="1">primera lectura, revisa legal</span></li>
          <li><span>Armar el reporte semanal con datos del sistema</span><span class="ans go" data-step="1">delega, verifica totales</span></li>
          <li><span>Calcular la tasa de un crédito</span><span class="ans stop" data-step="1">con herramienta, no de memoria</span></li>
        </ol>`,
    },
  ]);
})();
