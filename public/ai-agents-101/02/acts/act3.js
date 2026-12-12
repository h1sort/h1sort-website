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

    #s-ibm .ib { display: grid; grid-template-columns: 1000px 1fr; gap: 80px; align-items: center; height: 100%; }
    #s-ibm .ib .frame { width: 1000px; height: 709px; border-color: var(--faint); box-shadow: 0 30px 80px rgba(0,0,0,.6); }
    #s-ibm .ib .frame img { object-fit: cover; }
    #s-ibm .ib .tr { font-size: 46px; line-height: 1.25; letter-spacing: -0.01em; margin: 0 0 32px; }
    #s-ibm .ib .tr em { font-weight: 500; }
    #s-ibm .ib .cite { font-size: 22px; }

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
    #s-ejercicio .ej li { counter-increment: e; display: grid; grid-template-columns: 60px 1fr 380px 400px; gap: 0 24px; padding: 12px 0; border-top: 2px solid var(--hair); font-size: 32px; align-items: center; position: relative; }
    #s-ejercicio .ej li:last-child { border-bottom: 2px solid var(--hair); }
    #s-ejercicio .ej li::before { content: counter(e); font-family: var(--mono); font-size: 26px; color: var(--accent); }
    #s-ejercicio .ej-head { display: grid; grid-template-columns: 60px 1fr 380px 400px; gap: 0 24px; max-width: 1680px; font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--faint); padding-bottom: 10px; }
    #s-ejercicio .pick { position: relative; }
    #s-ejercicio .pick > button { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 12px; font: 26px/1.2 var(--sans); color: var(--dim);
      background: rgba(0,0,0,.6); border: 2px solid var(--faint); border-radius: 12px; padding: 12px 18px; cursor: pointer; text-align: left; }
    #s-ejercicio .pick > button:hover { border-color: var(--fg); }
    #s-ejercicio .pick > button .car { font-family: var(--mono); font-size: 20px; color: var(--faint); transition: transform .2s; }
    #s-ejercicio .pick.open > button .car { transform: rotate(180deg); }
    #s-ejercicio .pick[data-q] > button { color: var(--fg); }
    #s-ejercicio .menu { position: absolute; left: 0; right: 0; top: calc(100% + 8px); z-index: 20; background: #0c0c0c; border: 2px solid var(--fg); border-radius: 14px; padding: 8px; display: none; box-shadow: 0 20px 60px rgba(0,0,0,.8); }
    #s-ejercicio .pick.open .menu { display: block; }
    #s-ejercicio .ej li:nth-last-child(-n+2) .menu { top: auto; bottom: calc(100% + 8px); }
    #s-ejercicio .menu button { display: flex; align-items: center; gap: 14px; width: 100%; font: 26px/1.2 var(--sans); color: var(--fg); background: none; border: 0; border-radius: 10px; padding: 12px 14px; cursor: pointer; text-align: left; }
    #s-ejercicio .menu button:hover, #s-ejercicio .menu button:focus-visible { background: rgba(255,255,255,.1); outline: none; }
    #s-ejercicio .dot { flex: none; width: 16px; height: 16px; border-radius: 50%; background: var(--c); }
    #s-ejercicio .verd { display: flex; align-items: center; gap: 14px; font-family: var(--mono); font-size: 22px; line-height: 1.3; opacity: 0; transition: opacity .4s var(--ease); }
    #s-ejercicio .verd.shown, #s-ejercicio li.rev .verd { opacity: 1; }
    #s-ejercicio .verd .q { color: var(--c); display: block; }
    #s-ejercicio .verd .why { color: var(--dim); display: block; }
    #s-ejercicio .verd .mk { flex: none; width: 34px; font-size: 28px; text-align: center; }
    #s-ejercicio .verd .mk.ok { color: var(--good); } #s-ejercicio .verd .mk.no { color: var(--accent); }
    #s-ejercicio .show { position: absolute; right: 0; top: 50%; transform: translateY(-50%); font: 20px/1 var(--mono); letter-spacing: .12em; color: var(--faint); background: none; border: 2px solid var(--hair); border-radius: 999px; padding: 10px 16px; cursor: pointer; }
    #s-ejercicio .show:hover { color: var(--fg); border-color: var(--fg); }
    #s-ejercicio li.rev .show, #s-ejercicio li:has(.verd.shown) .show { display: none; }
  `);

  // Cuadrantes del ejercicio (mismos nombres y colores que la matriz) y la respuesta de cada tarea.
  const QUAD = {
    libre: ['Delega sin miedo', 'var(--good)'],
    prueba: ['Pruébala y compara', 'var(--dim)'],
    revisa: ['Delega y revisa todo', 'var(--fg)'],
    no: ['No delegues la decisión', 'var(--bad)'],
  };
  const EJ = [
    ['Resumir las notas de la junta de ayer', 'libre', 'Lo lees y listo'],
    ['Redactar la respuesta a la queja de un cliente', 'revisa', 'Borrador sí, envías tú'],
    ['Decidir a quién promover este año', 'no', 'Te ordena la información, decides tú'],
    ['Revisar un contrato de proveedor', 'no', 'Primera lectura sí, decide legal'],
    ['Armar el reporte semanal con datos del sistema', 'revisa', 'Verifica los totales'],
    ['Calcular la tasa de un crédito', 'revisa', 'Con herramienta, nunca de memoria'],
  ];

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
          <div class="q" data-step="3"><h3>Delega y revisa todo</h3><p>Un reporte con números que puedes recalcular, un análisis con fuentes que puedes abrir.</p></div>
          <div class="q stop" data-step="4"><h3>No delegues la decisión</h3><p>Aprobar un crédito, evaluar a una persona, interpretar una regulación. Puede preparar y aconsejar; decides tú.</p></div>
          <div class="q go" data-step="1"><h3>Delega sin miedo</h3><p>Resumir una junta, primer borrador de un correo, ordenar notas, traducir un texto interno.</p></div>
          <div class="q" data-step="2"><h3>Pruébala y compara</h3><p>Tono de un mensaje, nombre de un proyecto, lluvia de ideas. Si no te gusta, no pasa nada.</p></div>
        </div>
        <div class="ax x"><span>Fácil de revisar</span><span>¿Qué tan fácil revisas el resultado?</span><span>Difícil de revisar</span></div>`,
    },
    {
      id: 'ibm',
      title: 'Una computadora no rinde cuentas',
      time: 90,
      class: 'middle',
      particles: { shape: 'gate', opacity: 0.08 },
      html: `
        <div class="ib">
          <div class="frame"><img src="assets/ibm-1979.jpg" alt="Lámina de capacitación de IBM, 1979: A computer can never be held accountable, therefore a computer must never make a management decision"></div>
          <div data-step="1">
            <p class="tr">Una computadora nunca puede rendir cuentas.</p>
            <p class="tr">Por lo tanto, una computadora nunca debe <em>tomar una decisión de gestión</em>.</p>
            <div class="cite">Lámina atribuida a una capacitación interna de IBM, 1979</div>
          </div>
        </div>`,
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
        <div class="t-label">02 · Ejercicio · la sala decide</div>
        <h2 class="t-title">¿En qué cuadrante va cada una?</h2>
        <div class="ej-head"><span></span><span>Tarea</span><span>La sala dice</span><span>Mi respuesta</span></div>
        <ol class="ej">
          ${EJ.map(([task, q, why]) => `
          <li data-a="${q}">
            <span>${task}</span>
            <div class="pick"><button type="button" aria-haspopup="listbox"><span class="lbl">Elige un cuadrante</span><span class="car">▾</span></button>
              <div class="menu" role="listbox">${Object.entries(QUAD).map(([k, [n, c]]) => `<button type="button" data-q="${k}" style="--c:${c}"><span class="dot"></span>${n}</button>`).join('')}</div>
            </div>
            <div class="verd" data-step="1" style="--c:${QUAD[q][1]}"><span class="mk"></span><span><span class="q">${QUAD[q][0]}</span><span class="why">${why}</span></span></div>
            <button type="button" class="show">VER</button>
          </li>`).join('')}
        </ol>`,
      onEnter: (el) => {
        if (el.dataset.wired) return;
        el.dataset.wired = '1';
        const closeAll = (but) => el.querySelectorAll('.pick.open').forEach((p) => { if (p !== but) p.classList.remove('open'); });
        el.addEventListener('click', (e) => {
          const li = e.target.closest('li');
          const opt = e.target.closest('.menu button');
          const head = e.target.closest('.pick > button');
          const show = e.target.closest('.show');
          if (opt) {
            const pick = opt.closest('.pick'), q = opt.dataset.q;
            pick.dataset.q = q; pick.classList.remove('open');
            const btn = pick.querySelector(':scope > button');
            btn.querySelector('.lbl').innerHTML = `<span style="display:flex;align-items:center;gap:12px"><span class="dot" style="--c:${QUAD[q][1]}"></span>${QUAD[q][0]}</span>`;
            const mk = li.querySelector('.mk'), ok = q === li.dataset.a;
            mk.textContent = ok ? '✓' : '≠'; mk.className = 'mk ' + (ok ? 'ok' : 'no');
          } else if (head) {
            const pick = head.parentElement; closeAll(pick); pick.classList.toggle('open');
          } else if (show) {
            li.classList.add('rev'); closeAll(null);
          } else if (el.querySelector('.pick.open')) { closeAll(null); e.stopPropagation(); } // a click outside an open menu only closes it
        });
      },
      onLeave: (el) => el.querySelectorAll('.pick.open').forEach((p) => p.classList.remove('open')),
    },
  ]);
})();
