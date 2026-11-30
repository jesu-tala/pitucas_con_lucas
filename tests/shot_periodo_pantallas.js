// Período contable configurable: lo que se VE en pantalla.
//
// (La regla en sí -- qué fecha cae en qué período -- está fijada en audit_periodo.js. Acá se
// comprueba el ajuste en el Menú, el selector con su rango, Balance, Presupuesto, Evolución y la
// opción de imputar el sueldo al mes de llegada, todo tocando la app como lo haría una persona.)
//
// Reloj congelado el 25 nov 2026 a mediodía en Chile: con inicio 20, hoy cae en "2026-12"
// (20 nov – 19 dic), el día 6 de 30 del período, y el presupuesto se reinicia el 20 dic.
const { openApp, check, finish } = require('./lib/test_kit');

(async () => {
  const { context, browser, page, errors } = await openApp({
    timezoneId: 'America/Santiago', fixedNow: '2026-11-25T15:00:00Z'
  });
  const wait = ms => page.waitForTimeout(ms);
  const abrirSub = async (sub) => {
    await page.click('[data-tab="resumen"]'); await wait(150);
    await page.click('[data-summary-sub="' + sub + '"]'); await wait(250);
  };
  // El Menú recuerda la última sección abierta: si no se ve la lista principal, se vuelve a ella.
  const irAlMenuPrincipal = async () => {
    await page.click('[data-tab="menu"]'); await wait(200);
    if (!(await page.$('[data-menu-open="categorias"]'))) { await page.click('[data-menu-back]'); await wait(200); }
  };
  const texto = (sel) => page.$eval(sel, el => el.textContent.trim()).catch(() => null);

  // Datos mínimos y conocidos: un sueldo anterior (para el "sueldo esperado") y un gasto.
  await page.evaluate(() => {
    const D = window.__debug;
    D.setTransactions([
      { id: 's0', fecha: '2026-10-30', hora: '08:00', comercio: 'Sueldo', monto: 900000, medio: 'cuenta_vista', tipo: 'ingreso', recurrencia: 'mensual', estado: 'confirmado', categorias: [{ cat: 'sueldo', monto: 900000 }], porCobrar: [], reglaAuto: false, nota: '' },
      { id: 'g0', fecha: '2026-11-22', hora: '12:00', comercio: 'Jumbo', monto: 30000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 30000 }], porCobrar: [], reglaAuto: false, nota: '' }
    ]);
    D.BUDGETS['supermercado'] = { meta: 100000, alertas: { 80: true, 90: true, 100: true } };
    D.setMonthlyBudgetTotal(200000);
  });

  // ---------- con el valor por defecto (1), la pantalla se ve exactamente como siempre ----------
  await abrirSub('balance');
  const base = await page.evaluate(() => ({
    rango: !!document.querySelector('.m-range'),
    dia: /del período/.test(document.getElementById('resumen-content').textContent),
    esperado: !!document.querySelector('[data-sueldo-esperado]')
  }));
  check('Con inicio 1 no aparece ningún rango bajo el nombre del mes', base.rango === false, base);
  check('Con inicio 1 no aparece la etiqueta "Día X de N del período"', base.dia === false, base);
  check('Con inicio 1 no aparece "Sueldo esperado" (la opción está apagada)', base.esperado === false, base);
  await abrirSub('presupuesto');
  check('Con inicio 1 el Presupuesto no muestra "Se reinicia el…"', (await page.$('[data-presupuesto-reinicio]')) === null);

  // ---------- el ajuste en el Menú ----------
  await irAlMenuPrincipal();
  const itemMenu = await texto('[data-menu-open="periodo"]');
  check('El Menú tiene la entrada "Inicio del mes"', itemMenu && /Inicio del mes/.test(itemMenu), itemMenu);
  await page.click('[data-menu-open="periodo"]'); await wait(200);
  check('Se abre la pantalla del ajuste', (await texto('.menu-screen-title')) === 'Inicio del mes');
  check('El campo parte en 1', (await page.$eval('[data-dia-inicio-field]', el => el.value)) === '1');

  // Un día inválido se rechaza con un aviso y no cambia nada.
  await page.fill('[data-dia-inicio-field]', '31');
  await page.click('[data-save-dia-inicio]'); await wait(200);
  check('Un día fuera de 1-28 se rechaza y no se guarda', (await page.evaluate(() => window.__debug.getDiaInicioPeriodo())) === 1);

  await page.fill('[data-dia-inicio-field]', '20');
  await page.click('[data-save-dia-inicio]'); await wait(300);
  const guardado = await page.evaluate(() => ({
    dia: window.__debug.getDiaInicioPeriodo(),
    abierto: window.__debug.MONTHS[window.__debug.state.monthIndex],
    hoy: window.__debug.periodoActual()
  }));
  check('Guardar "20" deja el ajuste en 20', guardado.dia === 20, guardado);
  check('Al cambiar el día la app vuelve al período de hoy ("2026-12")', guardado.abierto === '2026-12' && guardado.hoy === '2026-12', guardado);

  // ---------- Balance ----------
  await abrirSub('balance');
  const label = await texto('.month-switcher .m-label');
  check('El selector muestra el nombre del mes y debajo el rango "20 nov – 19 dic"', label && /Diciembre 2026/.test(label) && /20 nov – 19 dic/.test(label), label);
  const dia = await texto('#resumen-content .muted.tabular');
  check('Balance dice "Día 6 de 30 del período" (25 nov, día 6 desde el 20)', dia === 'Día 6 de 30 del período', dia);
  const bal = await page.evaluate(() => ({
    gastos: window.__debug.monthTotals('2026-12').gastos,
    gastosNov: window.__debug.monthTotals('2026-11').gastos
  }));
  check('El gasto del 22 nov cuenta en el período "2026-12" (20 nov – 19 dic), no en noviembre', bal.gastos === 30000 && bal.gastosNov === 0, bal);

  // Navegar al período anterior.
  await page.click('[data-month-nav="-1"]'); await wait(200);
  const labelAnt = await texto('.month-switcher .m-label');
  check('La flecha lleva al período anterior y muestra su propio rango', labelAnt && /20 oct – 19 nov/.test(labelAnt), labelAnt);
  check('El período anterior ya no muestra "Día X de N" (no es el en curso)', (await page.evaluate(() => /del período/.test(document.getElementById('resumen-content').textContent))) === false);
  await page.click('[data-month-nav="1"]'); await wait(150);

  // Vista anual.
  await page.click('[data-seg="balance-periodo"] [data-seg-val="año"]'); await wait(250);
  const labelAnio = await texto('.month-switcher .m-label');
  check('La vista anual muestra el rango de los 12 períodos (20 dic 2025 – 19 dic 2026)', labelAnio && /20 dic 2025 – 19 dic 2026/.test(labelAnio), labelAnio);
  await page.click('[data-seg="balance-periodo"] [data-seg-val="mes"]'); await wait(200);

  // ---------- Presupuesto ----------
  await abrirSub('presupuesto');
  const reinicio = await texto('[data-presupuesto-reinicio]');
  check('Presupuesto dice "Se reinicia el 20 dic · quedan 25 días"', reinicio === 'Se reinicia el 20 dic · quedan 25 días', reinicio);
  const prom = await page.evaluate(() => document.getElementById('resumen-content').textContent);
  check('El promedio pasa a llamarse "Prom. 3 períodos"', /Prom\. 3 períodos/.test(prom), prom.slice(0, 300));
  check('Ya no dice "Prom. 3 meses"', !/Prom\. 3 meses/.test(prom));

  // ---------- Evolución ----------
  await abrirSub('evolucion');
  const evo = await page.evaluate(() => Array.from(document.querySelectorAll('.evo-detail-month')).map(e => e.textContent.trim()));
  check('Evolución muestra el rango del período seleccionado', evo[0] && /Diciembre 2026 · 20 nov – 19 dic/.test(evo[0]), evo);
  check('Evolución muestra el rango del año de períodos', evo[1] && /20 dic 2025 – 19 dic 2026/.test(evo[1]), evo);

  // ---------- la opción de imputar el sueldo al mes de llegada ----------
  await irAlMenuPrincipal();
  await page.click('[data-menu-open="categorias"]'); await wait(200);
  await page.click('[data-edit-cat="supermercado"]'); await wait(200);
  check('Una categoría de GASTO no ofrece la opción de imputar al mes de llegada', (await page.$('[data-cat-draft-imputa]')) === null);
  await page.click('[data-cancel-cat-edit]'); await wait(150);
  await page.click('[data-edit-cat="sueldo"]'); await wait(200);
  check('La categoría de ingreso (sueldo) SÍ ofrece la opción', (await page.$('[data-cat-draft-imputa]')) !== null);
  check('La opción parte desactivada', (await page.$eval('[data-cat-draft-imputa]', el => el.checked)) === false);
  await page.check('[data-cat-draft-imputa]'); await wait(100);
  await page.click('[data-save-cat]'); await wait(250);
  const flag = await page.evaluate(() => ({
    flag: window.__debug.CATEGORIES.sueldo.imputaAlMesDeLlegada,
    sueldoOct30: window.__debug.periodoDeTx({ fecha: '2026-11-30', categorias: [{ cat: 'sueldo' }] })
  }));
  check('Al guardar queda activada en la categoría', flag.flag === true, flag);
  check('Con la opción activa, un sueldo del 30 nov cae en "2026-11"', flag.sueldoOct30 === '2026-11', flag);

  // Balance del período en curso: línea de "sueldo esperado", que no suma.
  await abrirSub('balance');
  const esperado = await texto('[data-sueldo-esperado]');
  check('Balance muestra "Sueldo esperado: 30 dic" mientras el sueldo del período no llega', esperado === 'Sueldo esperado: 30 dic', esperado);
  const ing = await page.evaluate(() => window.__debug.monthTotals('2026-12').ingresos);
  check('El sueldo esperado no suma a ningún total', ing === 0, ing);

  // Apagarla borra la propiedad (las demás categorías quedan idénticas a como estaban).
  await irAlMenuPrincipal();
  await page.click('[data-menu-open="categorias"]'); await wait(150);
  await page.click('[data-edit-cat="sueldo"]'); await wait(150);
  check('Al volver a abrir, la opción aparece activada', (await page.$eval('[data-cat-draft-imputa]', el => el.checked)) === true);
  await page.uncheck('[data-cat-draft-imputa]'); await wait(100);
  await page.click('[data-save-cat]'); await wait(250);
  check('Apagarla borra la propiedad de la categoría', (await page.evaluate(() => 'imputaAlMesDeLlegada' in window.__debug.CATEGORIES.sueldo)) === false);

  // ---------- volver a 1 deja todo como al principio ----------
  await page.evaluate(() => window.__debug.aplicarDiaInicioPeriodo(1)); await wait(100);
  await abrirSub('balance');
  const vuelta = await page.evaluate(() => ({
    rango: !!document.querySelector('.m-range'),
    label: document.querySelector('.month-switcher .m-label').textContent.trim()
  }));
  check('Volver a 1 quita el rango y deja el nombre del mes de siempre', vuelta.rango === false && vuelta.label === 'Noviembre 2026', vuelta);

  await finish({ context, browser, errors });
})();
