// Período contable configurable ("el mes parte el día 20").
//
// Una sola función (periodoDe, en src/periodo.ts) decide a qué período cae una fecha, y todo lo
// demás -- Balance, Presupuesto, Inversiones, Evolución, las alertas push, las cuotas -- pasa por
// ella. Este test fija esa regla y comprueba que cada pantalla la respeta.
//
// El período se NOMBRA por el mes en que TERMINA: con inicio 20, "2026-12" = 20 nov – 19 dic.
// Con inicio 1 (el valor por defecto) es el mes calendario de siempre.
//
// Las fechas del test son fijas (no dependen de "hoy") salvo donde se congela el reloj a propósito.
const { openApp, check, finish } = require('./lib/test_kit');

function tx(id, fecha, tipo, cat, monto, extra) {
  return Object.assign({
    id, fecha, hora: '12:00', comercio: id, monto, medio: 'efectivo', tipo,
    recurrencia: 'variable', estado: 'confirmado',
    categorias: [{ cat, monto }], porCobrar: [], reglaAuto: false, nota: ''
  }, extra || {});
}

(async () => {
  // ========== 1. La regla pura, con el reloj del navegador en hora de Chile ==========
  // Reloj congelado el 19 nov 2026 a las 23:30 hora de Chile (= 20 nov 02:30 UTC): el caso trampa.
  // Si alguna parte sacara "hoy" con toISOString(), vería el 20 y caería en el período equivocado.
  const { context, browser, page, errors } = await openApp({
    timezoneId: 'America/Santiago', fixedNow: '2026-11-20T02:30:00Z'
  });

  const base = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(1);
    const fechas = ['2026-01-01', '2026-02-28', '2028-02-29', '2026-11-19', '2026-11-20', '2026-12-31', '2027-01-01'];
    return {
      iguales: fechas.every(f => D.periodoDe(f) === f.slice(0, 7)),
      ranFeb: D.rangoDePeriodo('2028-02'),
      ranNov: D.rangoDePeriodo('2026-11'),
      etiqueta: D.etiquetaRango('2026-11'),
      dia: D.getDiaInicioPeriodo()
    };
  });
  check('Con inicio 1, periodoDe da exactamente el mes calendario (igual que antes)', base.iguales, base);
  check('Con inicio 1, el rango de un mes es del 1 al último día (febrero bisiesto incluido)',
    base.ranNov.desde === '2026-11-01' && base.ranNov.hasta === '2026-11-30' &&
    base.ranFeb.desde === '2028-02-01' && base.ranFeb.hasta === '2028-02-29', base);
  check('Con inicio 1 no se muestra ningún rango (la pantalla se ve igual que siempre)', base.etiqueta === '', base);

  const r20 = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(20);
    return {
      d19: D.periodoDe('2026-11-19'),
      d20: D.periodoDe('2026-11-20'),
      dic20: D.periodoDe('2026-12-20'),
      dic31: D.periodoDe('2026-12-31'),
      ene1: D.periodoDe('2027-01-01'),
      ene19: D.periodoDe('2027-01-19'),
      ran: D.rangoDePeriodo('2026-12'),
      ranEne: D.rangoDePeriodo('2027-01'),
      etiqueta: D.etiquetaRango('2026-12'),
      anio: D.etiquetaRangoAnio(2026),
      anioPeriodos: D.periodosDelAnio(2026),
      invalido: (() => { D.setDiaInicioPeriodo(31); const a = D.getDiaInicioPeriodo(); D.setDiaInicioPeriodo('abc'); const b = D.getDiaInicioPeriodo(); D.setDiaInicioPeriodo(0); const c = D.getDiaInicioPeriodo(); D.setDiaInicioPeriodo(20); return [a, b, c]; })()
    };
  });
  check('Con inicio 20, el 19 de noviembre cae en "2026-11"', r20.d19 === '2026-11', r20);
  check('Con inicio 20, el 20 de noviembre cae en "2026-12"', r20.d20 === '2026-12', r20);
  check('Cambio de año: el 20 de diciembre de 2026 cae en "2027-01"', r20.dic20 === '2027-01', r20);
  check('Cambio de año: el 31 de diciembre y el 1 de enero caen en "2027-01", y el 19 de enero también',
    r20.dic31 === '2027-01' && r20.ene1 === '2027-01' && r20.ene19 === '2027-01', r20);
  check('rangoDePeriodo("2026-12") es 20 nov – 19 dic 2026', r20.ran.desde === '2026-11-20' && r20.ran.hasta === '2026-12-19', r20.ran);
  check('rangoDePeriodo("2027-01") cruza el año: 20 dic 2026 – 19 ene 2027', r20.ranEne.desde === '2026-12-20' && r20.ranEne.hasta === '2027-01-19', r20.ranEne);
  check('La etiqueta del rango se ve como "20 nov – 19 dic"', r20.etiqueta === '20 nov – 19 dic', r20.etiqueta);
  check('El año de períodos va del 20 dic anterior al 19 dic', r20.anio === '20 dic 2025 – 19 dic 2026', r20.anio);
  check('Los 12 períodos del año son 2026-01 … 2026-12', r20.anioPeriodos.length === 12 && r20.anioPeriodos[0] === '2026-01' && r20.anioPeriodos[11] === '2026-12', r20.anioPeriodos);
  check('Un día inválido (31, "abc", 0) nunca queda guardado: vuelve a 1', r20.invalido.every(v => v === 1), r20.invalido);

  // ---------- zona horaria ----------
  const tz = await page.evaluate(() => {
    const D = window.__debug;
    const t = {
      id: 'tz1', fecha: '2026-11-19', hora: '23:30', comercio: 'compra tarde', monto: 5000, medio: 'efectivo',
      tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado',
      categorias: [{ cat: 'supermercado', monto: 5000 }], porCobrar: [], reglaAuto: false, nota: ''
    };
    return {
      utc: new Date().toISOString().slice(0, 10),     // lo que daría la trampa: ya es el 20
      hoy: D.todayISO(),
      actual: D.periodoActual(),
      deLaTx: D.periodoDeTx(t)
    };
  });
  check('(control) con el reloj a las 23:30 en Chile, UTC ya está en el día 20 (la trampa existe)', tz.utc === '2026-11-20', tz);
  check('"hoy" sigue siendo el 19 en hora local de Chile', tz.hoy === '2026-11-19', tz);
  check('A las 23:30 del 19 el período en curso es el que cierra ese día ("2026-11")', tz.actual === '2026-11', tz);
  check('Una transacción del 19 a las 23:30 cae en el período que cierra ese día', tz.deLaTx === '2026-11', tz);

  // ========== 2. Sueldo imputado al mes de llegada ==========
  const sueldo = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(20);
    const s = {
      id: 's1', fecha: '2026-11-30', hora: '08:00', comercio: 'Sueldo', monto: 1000000, medio: 'cuenta_vista',
      tipo: 'ingreso', recurrencia: 'mensual', estado: 'confirmado',
      categorias: [{ cat: 'sueldo', monto: 1000000 }], porCobrar: [], reglaAuto: false, nota: ''
    };
    const sinFlag = D.periodoDeTx(s);
    D.CATEGORIES.sueldo.imputaAlMesDeLlegada = true;
    const conFlag = D.periodoDeTx(s);
    const porCat = D.periodoDe('2026-11-30', 'sueldo');
    const gasto = Object.assign({}, s, { id: 'g1', tipo: 'gasto', categorias: [{ cat: 'supermercado', monto: 1 }] });
    const mixto = Object.assign({}, s, { categorias: [{ cat: 'sueldo', monto: 500000 }, { cat: 'pololos_extra', monto: 500000 }] });
    const resultado = { sinFlag, conFlag, porCat, gasto: D.periodoDeTx(gasto), mixto: D.periodoDeTx(mixto) };
    D.CATEGORIES.sueldo.imputaAlMesDeLlegada = false;
    return resultado;
  });
  check('Sin la opción, el sueldo del 30 nov cae en "2026-12" (regla normal del día 20)', sueldo.sinFlag === '2026-12', sueldo);
  check('Con "imputar al mes de llegada" activa, el sueldo del 30 nov cae en "2026-11"', sueldo.conFlag === '2026-11', sueldo);
  check('periodoDe(fecha, "sueldo") usa la categoría y también da "2026-11"', sueldo.porCat === '2026-11', sueldo);
  check('Un gasto del 30 nov NO se imputa al mes de llegada: sigue en "2026-12"', sueldo.gasto === '2026-12', sueldo);
  check('Una transacción repartida entre una categoría imputada y otra que no, usa la regla normal', sueldo.mixto === '2026-12', sueldo);

  // ========== 3. Balance: el sueldo del 30 nov paga lo del 20 oct – 19 nov ==========
  const balance = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(20);
    D.CATEGORIES.sueldo.imputaAlMesDeLlegada = true;
    D.setTransactions([
      { id: 'a', fecha: '2026-10-20', hora: '12:00', comercio: 'a', monto: 10000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 10000 }], porCobrar: [], reglaAuto: false, nota: '' },
      { id: 'b', fecha: '2026-11-19', hora: '12:00', comercio: 'b', monto: 20000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 20000 }], porCobrar: [], reglaAuto: false, nota: '' },
      { id: 'c', fecha: '2026-11-20', hora: '12:00', comercio: 'c', monto: 40000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 40000 }], porCobrar: [], reglaAuto: false, nota: '' },
      { id: 'd', fecha: '2026-11-30', hora: '08:00', comercio: 'Sueldo', monto: 500000, medio: 'cuenta_vista', tipo: 'ingreso', recurrencia: 'mensual', estado: 'confirmado', categorias: [{ cat: 'sueldo', monto: 500000 }], porCobrar: [], reglaAuto: false, nota: '' }
    ]);
    const nov = D.monthTotals('2026-11');
    const dic = D.monthTotals('2026-12');
    return {
      novGastos: nov.gastos, novIngresos: nov.ingresos, novBalance: nov.balance,
      dicGastos: dic.gastos, dicIngresos: dic.ingresos,
      gastoDel20EnAnterior: D.catMonthExpense('supermercado', '2026-11'),
      gastoDel20EnEste: D.catMonthExpense('supermercado', '2026-12'),
      txsNov: D.txsOfMonth('2026-11').map(t => t.id).sort(),
      txsDic: D.txsOfMonth('2026-12').map(t => t.id).sort()
    };
  });
  check('Balance de "2026-11" = gastos del 20 oct al 19 nov + el sueldo del 30 nov que los paga',
    balance.novGastos === 30000 && balance.novIngresos === 500000 && balance.novBalance === 470000, balance);
  check('Presupuesto: un gasto del día 20 NO suma al período anterior (19 nov sí, 20 nov no)',
    balance.gastoDel20EnAnterior === 30000 && balance.gastoDel20EnEste === 40000, balance);
  check('Cada transacción cae en un solo período (nada se cuenta dos veces ni se pierde)',
    JSON.stringify(balance.txsNov) === JSON.stringify(['a', 'b', 'd']) && JSON.stringify(balance.txsDic) === JSON.stringify(['c']), balance);

  // ========== 4. Cuotas: cada una en el período de su propia fecha ==========
  const cuotas = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(20);
    D.CATEGORIES.sueldo.imputaAlMesDeLlegada = false;
    D.setTransactions([
      { id: 'q1', fecha: '2026-10-25', hora: '12:00', comercio: 'Compra en cuotas', monto: 30000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'compras', monto: 30000 }], porCobrar: [], reglaAuto: false, nota: '', cuotas: { total: 3, montoTotal: 90000 } }
    ]);
    D.regenerateInstallmentsFor('q1');
    // OJO: D.TRANSACTIONS apunta al arreglo ORIGINAL; setTransactions() lo reemplaza. El estado
    // vivo se lee con buildFullStateBlob().
    const filas = D.buildFullStateBlob().transacciones.sort((a, b) => a.fecha.localeCompare(b.fecha))
      .map(t => ({ id: t.id, fecha: t.fecha, periodo: D.periodoDeTx(t) }));
    const porPeriodo = {};
    filas.forEach(f => { porPeriodo[f.periodo] = D.monthTotals(f.periodo).gastos; });
    return { filas, porPeriodo, mesesConocen: filas.every(f => D.MONTHS.includes(f.periodo)) };
  });
  check('Una compra en 3 cuotas genera 3 filas', cuotas.filas.length === 3, cuotas);
  check('Cada cuota cae en su propio período, consecutivos (2026-11, 2026-12, 2027-01)',
    JSON.stringify(cuotas.filas.map(f => f.periodo)) === JSON.stringify(['2026-11', '2026-12', '2027-01']), cuotas);
  check('Cada período suma solo SU cuota', Object.values(cuotas.porPeriodo).every(v => v === 30000), cuotas);
  check('Los tres períodos de las cuotas existen en la lista de períodos de la app', cuotas.mesesConocen, cuotas);

  // ========== 5. Alertas push: calculan sobre el período ==========
  // (El Apps Script y el Worker NO calculan el período: el aviso de presupuesto sale de la app,
  // y es esa función la que se compara con periodoDe.)
  const push = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(20);
    const p1 = { id: 'p1', fecha: '2026-11-10', hora: '12:00', comercio: 'viejo', monto: 95000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 95000 }], porCobrar: [], reglaAuto: false, nota: '' };
    const p2 = { id: 'p2', fecha: '2026-11-20', hora: '12:00', comercio: 'nuevo', monto: 50000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 50000 }], porCobrar: [], reglaAuto: false, nota: '' };
    D.setTransactions([p1]);
    D.BUDGETS['supermercado'] = { meta: 100000, alertas: { 80: true, 90: true, 100: true } };
    Object.keys(D.BUDGET_ALERTS_SENT).forEach(k => delete D.BUDGET_ALERTS_SENT[k]);
    // Hoy (19 nov, 23:30) el período en curso es 2026-11: los 95.000 del 10 nov cuentan -> 80 y 90.
    const enNov = D.umbralesPendientesDeAviso();
    // Un gasto del 20 de nov pertenece al período SIGUIENTE: no debe contar para el actual.
    // (Si se contara, 145.000 de 100.000 cruzaría también el 100%.)
    D.setTransactions([p1, p2]);
    const conGastoDelSiguiente = D.umbralesPendientesDeAviso();
    const gastoDelSiguiente = D.catMonthExpense('supermercado', '2026-12');
    return {
      periodo: D.periodoDe(D.todayISO()),
      enNov: enNov.map(u => u.key),
      conGastoDelSiguiente: conGastoDelSiguiente.map(u => u.key),
      gastoDelSiguiente
    };
  });
  check('Las alertas usan el período de periodoDe(hoy)', push.enNov.every(k => k.split('|')[1] === push.periodo) && push.periodo === '2026-11', push);
  check('Con $95.000 de $100.000 en el período se cruzan el 80% y el 90%, no el 100%',
    JSON.stringify(push.enNov) === JSON.stringify(['supermercado|2026-11|80', 'supermercado|2026-11|90']), push);
  check('(control) el gasto del día 20 sí existe, pero en el período siguiente', push.gastoDelSiguiente === 50000, push);
  check('Un gasto del día 20 (período siguiente) no mueve las alertas del período en curso',
    JSON.stringify(push.conGastoDelSiguiente) === JSON.stringify(push.enNov), push);

  // ========== 6. Cambiar el día recalcula todo sin tocar las transacciones ==========
  const recalculo = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(1);
    D.setTransactions([
      { id: 'r1', fecha: '2026-11-25', hora: '12:00', comercio: 'r1', monto: 70000, medio: 'efectivo', tipo: 'gasto', recurrencia: 'variable', estado: 'confirmado', categorias: [{ cat: 'supermercado', monto: 70000 }], porCobrar: [], reglaAuto: false, nota: '' }
    ]);
    const antesJSON = JSON.stringify(D.TRANSACTIONS);
    const calNov = D.monthTotals('2026-11').gastos, calDic = D.monthTotals('2026-12').gastos;
    D.aplicarDiaInicioPeriodo(20);
    const despuesJSON = JSON.stringify(D.TRANSACTIONS);
    const perNov = D.monthTotals('2026-11').gastos, perDic = D.monthTotals('2026-12').gastos;
    const conocido = D.MONTHS.includes('2026-12');
    const blob = D.buildFullStateBlob();
    D.aplicarDiaInicioPeriodo(1);
    const volvio = D.monthTotals('2026-11').gastos;
    return { antesJSON, despuesJSON, calNov, calDic, perNov, perDic, conocido, blobDia: blob.diaInicioPeriodo, volvio };
  });
  check('Con inicio 1, la compra del 25 nov está en noviembre', recalculo.calNov === 70000 && recalculo.calDic === 0, recalculo);
  check('Al pasar a inicio 20, la MISMA compra del 25 nov pasa a diciembre (se recalcula sola)', recalculo.perNov === 0 && recalculo.perDic === 70000, recalculo);
  check('Cambiar el día NO modificó ninguna transacción guardada', recalculo.antesJSON === recalculo.despuesJSON);
  check('El período nuevo ("2026-12") quedó en la lista de períodos de la app', recalculo.conocido, recalculo);
  check('El ajuste viaja en el blob que se guarda ("diaInicioPeriodo": 20)', recalculo.blobDia === 20, recalculo);
  check('Volver a inicio 1 devuelve exactamente los totales de antes', recalculo.volvio === 70000, recalculo);

  // ---------- el blob lo restaura; uno sin el campo queda en 1 ----------
  const persist = await page.evaluate(() => {
    const D = window.__debug;
    const blob = JSON.parse(JSON.stringify(D.buildFullStateBlob()));
    blob.diaInicioPeriodo = 20;
    D.applyStateBlob(blob);
    const cargado = D.getDiaInicioPeriodo();
    delete blob.diaInicioPeriodo;
    D.applyStateBlob(blob);
    const sinCampo = D.getDiaInicioPeriodo();
    const vacio = D.emptyAppStateBlob().diaInicioPeriodo;
    return { cargado, sinCampo, vacio };
  });
  check('applyStateBlob restaura el día de inicio guardado', persist.cargado === 20, persist);
  check('Un blob viejo, sin el campo, arranca en 1 (mes calendario, como siempre)', persist.sinCampo === 1, persist);
  check('Una cuenta nueva parte con inicio 1', persist.vacio === 1, persist);

  // ========== 7. Reconciliación: un solo ajuste, el corte propio de la tarjeta manda ==========
  const rec = await page.evaluate(() => {
    const D = window.__debug;
    Object.keys(D.PAYMENT_METHODS).forEach(k => { delete D.PAYMENT_METHODS[k].diaCorte; });
    D.PAYMENT_METHODS['visa_x'] = { nombre: 'Visa', corto: '1', icon: 'card' };
    D.setDiaInicioPeriodo(1);
    const con1 = D.diasCorteDeFamilia('tarjeta_nacional');
    D.setDiaInicioPeriodo(20);
    const global = D.diasCorteDeFamilia('tarjeta_nacional');
    const cuenta = D.diasCorteDeFamilia('cuenta_corriente');
    D.PAYMENT_METHODS['visa_x'].diaCorte = 24;
    const propio = D.diasCorteDeFamilia('tarjeta_nacional');
    return { con1, global, cuenta, propio };
  });
  check('Con inicio 1 y sin corte propio no hay corte (la reconciliación se comporta como siempre)', rec.con1.length === 0, rec);
  check('Con inicio 20 y sin corte propio, la tarjeta usa el global: la facturación cierra el 19', JSON.stringify(rec.global) === '[19]', rec);
  check('El estado de una cuenta corriente no usa el período global (sigue su propio mes)', rec.cuenta.length === 0, rec);
  check('Un corte propio de la tarjeta (24) manda sobre el global', JSON.stringify(rec.propio) === '[24]', rec);

  // ========== 8. "Sueldo esperado": informativo, nunca suma ==========
  const esperado = await page.evaluate(() => {
    const D = window.__debug;
    D.setDiaInicioPeriodo(20);
    D.CATEGORIES.sueldo.imputaAlMesDeLlegada = true;
    D.setTransactions([
      { id: 'e1', fecha: '2026-10-30', hora: '08:00', comercio: 'Sueldo oct', monto: 800000, medio: 'cuenta_vista', tipo: 'ingreso', recurrencia: 'mensual', estado: 'confirmado', categorias: [{ cat: 'sueldo', monto: 800000 }], porCobrar: [], reglaAuto: false, nota: '' }
    ]);
    const ingresosAntes = D.monthTotals('2026-11').ingresos;
    const f = D.sueldoEsperadoPara('2026-11');
    const ingresosDespues = D.monthTotals('2026-11').ingresos;
    // Una vez que llega el sueldo del período, la línea desaparece.
    D.setTransactions([
      { id: 'e1', fecha: '2026-10-30', hora: '08:00', comercio: 'Sueldo oct', monto: 800000, medio: 'cuenta_vista', tipo: 'ingreso', recurrencia: 'mensual', estado: 'confirmado', categorias: [{ cat: 'sueldo', monto: 800000 }], porCobrar: [], reglaAuto: false, nota: '' },
      { id: 'e2', fecha: '2026-11-30', hora: '08:00', comercio: 'Sueldo nov', monto: 800000, medio: 'cuenta_vista', tipo: 'ingreso', recurrencia: 'mensual', estado: 'confirmado', categorias: [{ cat: 'sueldo', monto: 800000 }], porCobrar: [], reglaAuto: false, nota: '' }
    ]);
    const yaLlego = D.sueldoEsperadoPara('2026-11');
    // Sin la opción activa, no hay "esperado".
    D.CATEGORIES.sueldo.imputaAlMesDeLlegada = false;
    const sinOpcion = D.sueldoEsperadoPara('2026-11');
    return { f, ingresosAntes, ingresosDespues, yaLlego, sinOpcion };
  });
  check('Sueldo esperado: 30 nov (el día del último sueldo, en el mes del período)', esperado.f === '2026-11-30', esperado);
  check('El sueldo esperado NO suma a los totales', esperado.ingresosAntes === 0 && esperado.ingresosDespues === 0, esperado);
  check('Cuando el sueldo llega, la línea desaparece', esperado.yaLlego === null, esperado);
  check('Sin la opción de imputar activa, no se muestra ningún "sueldo esperado"', esperado.sinOpcion === null, esperado);

  await finish({ context, browser, errors });
})();
