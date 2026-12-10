// Act 7 · Cuánto cuesta, qué valor aporta, cuándo escalar y cuándo parar.
// Precios de lista en USD, revisados el 10 dic 2026: ChatGPT Business US$20 por persona al mes (anual),
// Microsoft 365 Copilot US$30 por persona al mes (add-on empresarial, anual), Claude Sonnet 5.5 US$2 / US$10 por millón de tokens.
(() => {
  Deck.css(`
    #s-costos .cs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
    #s-costos .cs .box { min-height: 470px; display: flex; flex-direction: column; }
    #s-costos .cs .k { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--faint); }
    #s-costos .cs h3 { font-size: 44px; font-weight: 500; margin: 8px 0 14px; }
    #s-costos .cs .n { font-size: 40px; color: var(--accent); margin: 0 0 12px; line-height: 1.1; }
    #s-costos .cs p { font-size: 27px; color: var(--dim); margin: 0; }
    #s-costos .cs .lvl { margin-top: auto; padding-top: 14px; border-top: 2px solid var(--hair); font-family: var(--mono); font-size: 20px; letter-spacing: .14em; text-transform: uppercase; }
    #s-costos .cs .lvl.lo { color: var(--good); } #s-costos .cs .lvl.hi { color: var(--bad); }
    #s-costos .src { position: absolute; left: var(--pad-x); bottom: 110px; font-family: var(--mono); font-size: 19px; color: var(--faint); }

    #s-cuenta .eq { font-family: var(--mono); font-size: 40px; line-height: 1.7; margin: 10px 0 0; }
    #s-cuenta .eq .r { color: var(--dim); }
    #s-cuenta .eq .tot { color: var(--accent); }
    #s-cuenta .take { margin-top: 44px; font-size: 40px; border-left: 3px solid var(--accent); padding-left: 30px; max-width: 1600px; }
    #s-cuenta .src { position: absolute; left: var(--pad-x); bottom: 110px; font-family: var(--mono); font-size: 19px; color: var(--faint); }

    #s-valor .vl { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; }
    #s-valor h3 { font-family: var(--mono); font-size: 22px; letter-spacing: .2em; text-transform: uppercase; font-weight: 400; margin: 0 0 20px; }
    #s-valor .no h3 { color: var(--bad); } #s-valor .si h3 { color: var(--good); }
    #s-valor ul { list-style: none; padding: 0; margin: 0; }
    #s-valor li { padding: 18px 0; border-top: 2px solid var(--hair); font-size: 36px; }
    #s-valor li:last-child { border-bottom: 2px solid var(--hair); }
    #s-valor .no li { color: var(--dim); }
    #s-valor li span { display: block; font-size: 26px; color: var(--dim); margin-top: 4px; }

    #s-escalar .gates { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; margin-top: 6px; }
    #s-escalar .gate { border-left: 3px solid var(--faint); padding: 10px 40px 10px 34px; }
    #s-escalar .gate .k { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; color: var(--accent); }
    #s-escalar .gate h3 { font-size: 50px; font-weight: 500; margin: 6px 0 16px; }
    #s-escalar .gate p { font-size: 28px; color: var(--dim); margin: 0 0 10px; }
    #s-escalar .kill { margin-top: 44px; border: var(--stroke) solid var(--bad); border-radius: 18px; padding: 26px 34px; max-width: 1680px; }
    #s-escalar .kill .k { font-family: var(--mono); font-size: 20px; letter-spacing: .2em; text-transform: uppercase; color: var(--bad); }
    #s-escalar .kill p { font-size: 36px; margin: 10px 0 0; }
  `);

  Deck.act(7, '06 · Costo y valor', [
    {
      id: 'costos',
      title: 'Lo que cuesta de verdad',
      time: 240,
      particles: { shape: 'grid', opacity: 0.08 },
      html: `
        <div class="t-label">06 · Cuánto cuesta</div>
        <h2 class="t-title">Cuatro costos, de menor a mayor</h2>
        <div class="cs">
          <div class="box"><div class="k">01</div><h3>Tokens</h3><p class="n">US$2 / US$10</p><p>Por millón de tokens de entrada y de salida, en un modelo de gama media.</p><div class="lvl lo">Centavos por tarea</div></div>
          <div class="box" data-step="1"><div class="k">02</div><h3>Licencias</h3><p class="n">US$20 a 30</p><p>Por persona al mes, para ChatGPT o Microsoft 365 Copilot.</p><div class="lvl">Fijo, aunque no lo usen</div></div>
          <div class="box" data-step="2"><div class="k">03</div><h3>Integración</h3><p class="n">Semanas</p><p>Conectar sistemas, permisos, seguridad, y mantenerlo cuando algo cambia.</p><div class="lvl">El que se subestima</div></div>
          <div class="box" data-step="3"><div class="k">04</div><h3>Personas</h3><p class="n">Horas</p><p>Aprender, cambiar el proceso y revisar lo que la IA entrega.</p><div class="lvl hi">El más caro</div></div>
        </div>
        <div class="src">Precios de lista en USD, dic 2026 · Claude Sonnet 5.5 · ChatGPT Business anual · M365 Copilot empresarial</div>`,
    },
    {
      id: 'cuenta',
      title: 'Una cuenta en servilleta',
      time: 180,
      particles: { shape: 'grid', opacity: 0.06 },
      counter: [null, null, 'US$0.02 por resumen'],
      html: `
        <div class="t-label">06 · Una cuenta en servilleta</div>
        <h2 class="t-title">¿Cuánto cuesta resumir un documento de 10 páginas?</h2>
        <div class="eq">
          <div>7,000 tokens que lee  <span class="r">× US$2 / millón  = US$0.014</span></div>
          <div data-step="1">  700 tokens que escribe <span class="r">× US$10 / millón = US$0.007</span></div>
          <div data-step="2" class="tot">Total ≈ US$0.02</div>
        </div>
        <p class="take" data-step="3">Lo que cuesta una licencia en un mes (US$30) alcanza para unos 1,400 resúmenes así. El costo está en el tiempo de quien revisa.</p>
        <div class="src">Claude Sonnet 5.5, precio de lista dic 2026 · 10 páginas ≈ 5,000 palabras ≈ 7,000 tokens</div>`,
    },
    {
      id: 'valor',
      title: 'Qué valor aporta',
      time: 180,
      particles: { shape: 'grid', opacity: 0.06 },
      html: `
        <div class="t-label">06 · Qué valor aporta al negocio</div>
        <h2 class="t-title">Usarla no es lo mismo que ganar algo</h2>
        <div class="vl">
          <div class="no"><h3>No mide valor</h3>
            <ul><li>Licencias asignadas</li><li>Prompts por semana</li><li>"Al equipo le gusta"</li></ul></div>
          <div class="si" data-step="1"><h3>Sí mide valor</h3>
            <ul><li>Horas ahorradas en una tarea concreta<span>Medidas antes y después, no estimadas</span></li>
                <li>Tiempo de ciclo<span>De que llega la solicitud a que sale la respuesta</span></li>
                <li>Errores o retrabajo evitados<span>Contra la línea base del proceso actual</span></li></ul></div>
        </div>`,
    },
    {
      id: 'escalar',
      title: 'Cuándo escalar y cuándo parar',
      time: 300,
      particles: { shape: 'gate', opacity: 0.12 },
      html: `
        <div class="t-label">06 · Cuándo escalar y cuándo parar</div>
        <h2 class="t-title">Tres etapas, y la regla para parar se escribe antes</h2>
        <div class="gates">
          <div class="gate"><div class="k">01 · 2 a 4 semanas</div><h3>Prueba</h3><p>Cinco personas, una tarea, una métrica.</p><p>¿Funciona en casos reales?</p></div>
          <div class="gate" data-step="1"><div class="k">02 · 1 a 3 meses</div><h3>Piloto</h3><p>Un equipo completo, contra la línea base.</p><p>¿Ahorra lo que prometía?</p></div>
          <div class="gate" data-step="2"><div class="k">03 · después</div><h3>Escala</h3><p>Dueño del proceso, monitoreo, presupuesto.</p><p>¿Quién lo mantiene?</p></div>
        </div>
        <div class="kill" data-step="3"><div class="k">Criterio para parar · por escrito, antes de empezar</div>
          <p>"Si en cuatro semanas no ahorra 3 horas por persona a la semana, o el error pasa de 5%, paramos."</p></div>`,
    },
  ]);
})();
