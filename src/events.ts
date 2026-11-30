import { periodoActual, periodoDe, periodoDeTx, getDiaInicioPeriodo, DIA_INICIO_MIN, DIA_INICIO_MAX } from './periodo';
import { FILTRO_APORTE_FIJO, allCollected, applyCuotaMonto, applyLockRule, applyUnexpectedReimbursement, catInfo, writeOffReceivable, deshacerWriteOff, dayLabel, paymentMethodInfo, receivableTotal, hasReceivableType, receivablesLinkedFrom, removeIncomeAssignment, assignIncomeToReceivable } from './helpers';
import { categoryFillCss, nextCategoryHue } from './category-colors';
import { enterDemoMode, exitDemoMode } from './demo';
import { navClearType, navDepth, navPeek, navPop, navPopIfTop, navPush, NavFrame } from './nav';
import { render } from './render';
import { aplicarDiaInicioPeriodo, asegurarPeriodosDeTransacciones, ensureMonthExists, formatEditableNumber, liveFormatThousands, regenerateInstallmentsFor, safeEvalExpr, safeEvalMoneyExpr, stripThousandsMarks, computeShareAmounts, shareAmountsSum, commitPersonaSplit, defaultPersonaSplitDraft, draftFromExistingSplit, draftFromExistingGroupSplit, participantsOfGroup, resetCustomValuesOnMembershipChange } from './shared-expenses';
import { receiptItemIdCounter, receiptTotal, closeSheet, currentEditableTx, getTx, saveReceipt, paymentMethodIdCounter, nextReceiptItemId, openReceiptFlow, openFilterSheet, openLinkFromIncome, openLinkFromPending, openNewTxSheet, openEliminarTx, openSheet, renderReceiptItemsTotalsSummary, renderSheet, saveDraftTx, setPaymentMethodIdCounter, defaultAssignAmount, conversionInnerHtml, openNotaCategoria} from './sheet';
import { convertirUSDaCLP, tipoCambioUSDCLP, tipoCambioCacheado } from './currency';
import { CATEGORIES, CONTACTS, GROUPS, GROUP_PARTICIPANTS, GROUP_CATEGORY_RULES, TRANSFER_INFO, PAYMENT_METHODS, SPENDING_GOAL_PCT, INVESTMENT_GOALS, TOTAL_GOAL_CHECKS, MONTHS, PLANNER, PLATFORM_DATA, BUDGETS, TRANSACTIONS, goalIdCounter, money, moneyPlain, monthlyBudgetTotal, setTransferInfo, setInvestmentGoals, setGoalIdCounter, setMonthlyBudgetTotal, setSubtabDrag, setSuppressNextSubtabClick, setTransactions, state, subtabDrag, suppressNextSubtabClick, todayISO, setUltimoRespaldo, setNotaCategoria} from './state';
import { buildGroupExportWorkbookArrayBuffer } from './group-export';
import { handleLogout, switchAuthMode, loadHistorialSnapshots, restaurarSnapshot, rotarImportToken } from './supabase';
import { toast } from './ui/toasts';
import { PROJECTION_ASSUMPTIONS, goalsForPlatform, renderEvolutionView } from './views/evolucion';
import { defaultShareDraft, shareDraftForTx, renderGroupsView } from './views/grupos';
import { activePlatformIds, bumpPlatformValueForContribution, generalCatIdFor, goalCapablePlatformIds, platformCurrentValue, platformIdForInvestmentCat, platformIds, renderInvestmentsView, renderSummarySubContent, renderSummarySubtabsInner, renderSummaryView, updatePlanCompute, updateProyeccionCompute } from './views/inversiones';
import { absorbImportedRows, enableNotifications, addParticipantWithoutAccount, buildBackupJSON, buildChargeWhatsAppText, buildTransactionsCSV, findSimilarTx, loadAvailableStatements, isCategoryInUse, classifySharedExpenseFromOthers, shareExistingTransaction, updateSharedTransaction, removeSharedTransaction, createGroup, createTxFromMovement, transferInfoComplete, disableNotifications, downloadFile, deleteGroup, deleteGroupParticipant, editGroupParticipant, leerBoletaConOCR, sendTestPush, importStatementRows, tryOpenStatementFile, loadEmailImportScreen, loadNotifStatus, isPaymentMethodInUse, parseStatementCSV, registerPaidBalance, renderMenuView, fechaHoraSnapshot, joinGroup, fetchGroupRoster, claimParticipant, useImportedStatement } from './views/menu';
import { renderBalanceView, renderBudgetView } from './views/presupuesto';
import { openSalarySuggestionSheet, renderTransactionsView, renderTxResultsOnly } from './views/transacciones';
import { buildReconcileDiff, aplicarMerge } from './reconcile';
/* ===================== EVENT HANDLING (delegated) ===================== */
export const phone = document.getElementById('phone');

/* ---------- central navigation: back arrow, edge-swipe, OS back and closing a sheet all end up
   here (see nav.ts for the stack itself). Popping a frame and reversing whatever it was ARE the
   same step for each frame type, kept together so every "go back" entry point produces exactly
   the same result. ---------- */
export function navigateBack(): boolean {
  const frame = navPeek();
  if(!frame) return false;
  if(frame.type==='sheet'){ closeSheet(); renderSheet(); return true; }
  if(frame.type==='menu-section'){
    navPop();
    state.menuSection = null; state.editingCategoryId = null; state.editingPaymentMethodId = null;
    renderMenuView();
    return true;
  }
  if(frame.type==='group-detail'){
    navPop();
    state.openGroupId = null; state.addingParticipant = false;
    renderGroupsView();
    return true;
  }  // Volver desde una cartola abierta lleva a la LISTA de cartolas, no afuera de Reconciliar.
  // Antes no existía este nivel: el único frame era 'menu-section', así que la flecha se
  // saltaba la lista entera y te dejaba en el menú principal, obligando a entrar de nuevo.
  if(frame.type==='cartola-abierta'){
    navPop();
    limpiarCartolaAbierta();
    renderMenuView();
    return true;
  }

  return false;
}
// Double-tap the active tab (or just tap it again, see the [data-tab] handler below) resets it
// to its default view: scrolled to the top, any sub-view/sheet in THAT tab closed. Sheets aren't
// handled here -- the tab bar sits under the sheet overlay while one is open (see .sheet-overlay
// CSS, inset:0 over the whole phone), so it's never actually reachable mid-sheet.
// Reconciliar SIEMPRE tiene que arrancar en su pantalla principal (elegir una cartola), no en
// el diff de la que se miró la vez pasada. renderMenuReconciliar decide qué pantalla mostrar
// según `movimientos.length`, y ese estado no se limpiaba nunca -- así que la cartola abierta
// sobrevivía a salir y volver, sin ninguna forma obvia de volver atrás desde ahí.
//
// Hay que llamarlo en DOS momentos, porque hay dos caminos de vuelta y uno solo deja el bug
// vivo por el otro: al entrar a la sección desde el menú, y al salir de la pestaña Menú
// mientras se está parado en Reconciliar (cambiar de pestaña no limpia state.menuSection a
// propósito, para que volver al Menú te deje donde estabas -- lo cual, justamente para esta
// pantalla, es lo que reabría el documento viejo).
//
// `disponibles` NO se toca: es la lista de las que llegaron por correo, y vaciarla haría
// parpadear la pantalla vacía hasta que la consulta volviera a responder.
function limpiarCartolaAbierta(){
  // Si el nivel de "cartola abierta" sigue apilado, se saca: se puede salir de una cartola por
  // caminos que no pasan por la flecha (cambiar de pestaña, entrar de nuevo a la sección), y un
  // frame que queda colgado hace que el siguiente "volver" no haga nada visible.
  navPopIfTop('cartola-abierta');
  const R = state.reconciliar;
  R.archivo = null; R.tipo = null; R.movimientos = []; R.pagosTarjeta = null;
  R.error = null; R.errorPassword = null; R.cargando = false;
  R.usandoId = null; R.passwordDraft = '';
  R.archivoBuffer = null; R.archivoNombrePendiente = null;
  // Arrastrar estos dos entre cartolas es peor que un resto visual: la selección de "eliminar"
  // apuntaría a ids de OTRA cartola, y la clave tecleada quedaría precargada para la siguiente.
  R.eliminarSeleccionados = [];
}

function resetTabToDefault(tab: string){
  if(tab==='menu'){
    navClearType('menu-section');
    state.menuSection = null; state.editingCategoryId = null; state.editingPaymentMethodId = null;
  } else if(tab==='grupos'){
    navClearType('group-detail');
    state.openGroupId = null; state.addingParticipant = false;
  }
  render();
  const scrollEl = document.getElementById('view-root');
  if(scrollEl) scrollEl.scrollTop = 0;
}
// Edge-swipe-back "peek": renders what going back would actually show (the Menu/Grupos root
// list) into a string, without leaving that state applied -- state flips to the target, render()
// writes it into #view-root, the resulting HTML is captured, then state flips right back and
// render() runs again to restore the current screen. Two extra renders per gesture START only
// (never per pointermove frame) -- render() is cheap string-building, not worth caching further.
function capturePeekHTML(frame: NavFrame): string | null {
  const root = document.getElementById('view-root');
  if(!root) return null;
  if(frame.type==='menu-section'){
    const saved = state.menuSection;
    state.menuSection = null;
    renderMenuView();
    const html = root.innerHTML;
    state.menuSection = saved;
    renderMenuView();
    return html;
  }
  if(frame.type==='cartola-abierta'){
    // Igual que los otros dos: se dibuja lo que se vería al volver (la lista de cartolas) sin
    // dejar ese estado aplicado. Acá hay que guardar y restaurar el objeto entero porque lo
    // que define "cartola abierta" son varios campos, no uno solo.
    const saved = Object.assign({}, state.reconciliar);
    limpiarCartolaAbierta();
    renderMenuView();
    const html = root.innerHTML;
    Object.assign(state.reconciliar, saved);
    renderMenuView();
    return html;
  }
  return null;
}

phone.addEventListener('click', function(e: any){
  const authTabBtn = e.target.closest('[data-auth-tab]');
  if(authTabBtn){ switchAuthMode(authTabBtn.getAttribute('data-auth-tab')); return; }
  const authLogoutBtn = e.target.closest('[data-auth-logout]');
  if(authLogoutBtn){ handleLogout(); return; }

  const copyTextBtn = e.target.closest('[data-copy-text]');
  if(copyTextBtn){
    const txt = copyTextBtn.getAttribute('data-copy-text');
    if(txt && navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){ toast('Copiado'); }).catch(function(){ toast('No se pudo copiar'); });
    }
    return;
  }
  const reloadEmailImportBtn = e.target.closest('[data-reload-email-import]');
  if(reloadEmailImportBtn){
    state.emailImportLoaded = false; state.emailImportError = null; state.emailImportLoading = true;
    renderMenuView();
    loadEmailImportScreen();
    return;
  }
  const askDeleteTxBtn = e.target.closest('[data-ask-delete-tx]');
  if(askDeleteTxBtn){ state.confirmDeleteTxId = askDeleteTxBtn.getAttribute('data-ask-delete-tx'); renderSheet(); return; }
  const cancelDeleteTxBtn = e.target.closest('[data-cancel-delete-tx]');
  if(cancelDeleteTxBtn){
    state.confirmDeleteTxId = null;
    // Cancelar cierra el pop-up si la pregunta vino del gesto, y en cualquier caso devuelve la
    // fila deslizada a su lugar: dejarla corrida después de cancelar la hacía parecer que la
    // acción seguía pendiente.
    if(state.deleteSheet){ closeSheet(); }
    state.swipedTxId = null;
    renderSheet();
    renderIfListVisible();
    return;
  }
  const confirmDeleteTxBtn = e.target.closest('[data-confirm-delete-tx]');
  if(confirmDeleteTxBtn){
    const delId = confirmDeleteTxBtn.getAttribute('data-confirm-delete-tx');
    const txAEliminar = getTx(delId);
    // See bumpPlatformValueForContribution (views/inversiones.ts) -- deleting a classified
    // inversión transaction takes that money back out of its platform, same reasoning as
    // creating/editing one, just with the opposite sign.
    if(txAEliminar && txAEliminar.tipo==='inversion' && txAEliminar.categorias[0]){
      bumpPlatformValueForContribution(platformIdForInvestmentCat(txAEliminar.categorias[0].cat), -txAEliminar.monto);
    }
    setTransactions(TRANSACTIONS.filter(function(t){ return t.id!==delId; }));
    state.confirmDeleteTxId = null;
    state.swipedTxId = null;
    closeSheet();
    render();
    toast('Transacción eliminada');
    return;
  }

  if(suppressNextSubtabClick){ setSuppressNextSubtabClick(false); return; }
  const fabBtn = e.target.closest('#fab-add');
  if(fabBtn){ openNewTxSheet(); return; }
  const tabBtn = e.target.closest('[data-tab]');
  if(tabBtn){
    const tappedTab = tabBtn.getAttribute('data-tab');
    // Tapping the tab you're ALREADY on (which is exactly what a real double-tap becomes, the
    // instant the first tap switches you onto it) resets that section to its default instead of
    // doing nothing -- same convention as most tab-bar apps.
    if(tappedTab===state.tab){ resetTabToDefault(tappedTab); return; }
    if(state.tab==='menu' && state.menuSection==='reconciliar') limpiarCartolaAbierta();
    state.tab = tappedTab;
    render();
    // we take advantage of the Transacciones tab being opened to check whether the Google
    // script left something new in the imported inbox and add it automatically, without the user having to go look for it
    if(state.tab==='transacciones') absorbImportedRows();
    return;
  }

  const filterBtn = e.target.closest('[data-filter]');
  if(filterBtn){ state.filter = filterBtn.getAttribute('data-filter'); render(); return; }

  // Drill-down del avance del "Objetivo de inversión [año]": tocar el monto lleva al desglose
  // real de esa cifra. Reusa el mismo mecanismo que el drill-down del donut de Balance
  // (categoryFilter + categoryFilterMonth, con su pill descartable), con un id centinela porque
  // el número no sale de UNA categoría sino del conjunto de metas con aporte fijo que cuentan
  // -- ver FILTRO_APORTE_FIJO en helpers.ts.
  // Tocar "Entradas" en Balance: lleva a las entradas de ESE período. Es la única forma de
  // verificar esa cifra -- la lista de Transacciones no filtra por mes (ver filteredTx), así que
  // sin esto el número no se podía auditar desde ninguna parte de la app.
  const drillEntradas = e.target.closest('[data-drill-entradas]');
  if(drillEntradas){
    state.categoryFilter = null;
    state.categoryFilterMonth = drillEntradas.getAttribute('data-drill-entradas');
    state.filter = 'entradas';
    state.tab = 'transacciones';
    render();
    return;
  }
  const drillAporte = e.target.closest('[data-drill-aporte-anio]');
  if(drillAporte){
    state.categoryFilter = FILTRO_APORTE_FIJO;
    state.categoryFilterMonth = drillAporte.getAttribute('data-drill-aporte-anio');
    state.filter = 'todas';
    state.tab = 'transacciones';
    render();
    return;
  }

  const dismissSueldo = e.target.closest('[data-dismiss-salary-suggestion]');
  if(dismissSueldo){ state.salaryBannerDismissedMonth = periodoDe(todayISO(), 'sueldo'); renderTransactionsView(); return; }

  const confirmSueldo = e.target.closest('[data-confirm-salary-suggestion]');
  if(confirmSueldo){ openSalarySuggestionSheet(confirmSueldo.getAttribute('data-confirm-salary-suggestion')); return; }

  const clearCat = e.target.closest('[data-clear-catfilter]');
  if(clearCat){ state.categoryFilter=null; state.categoryFilterMonth=null; render(); return; }

  const clearSearch = e.target.closest('[data-clear-search]');
  if(clearSearch){ state.searchQuery=''; renderTransactionsView(); return; }

  const notaBtn = e.target.closest('[data-nota-cat]');
  if(notaBtn){
    openNotaCategoria(notaBtn.getAttribute('data-nota-mes'), notaBtn.getAttribute('data-nota-cat'));
    return;
  }
  const notaGuardar = e.target.closest('[data-nota-guardar]');
  if(notaGuardar && state.notaSheet){
    const ta = document.querySelector('[data-nota-texto]') as HTMLTextAreaElement | null;
    setNotaCategoria(state.notaSheet.mes, state.notaSheet.catId, ta ? ta.value : '');
    // setNotaCategoria borra la entrada si el texto quedó vacío, así que guardar sin escribir
    // nada equivale a no dejar nota -- el indicador se apaga solo.
    const habia = !!(ta && ta.value.trim());
    closeSheet();
    render();
    toast(habia ? 'Nota guardada' : 'Nota borrada');
    return;
  }
  const notaBorrar = e.target.closest('[data-nota-borrar]');
  if(notaBorrar && state.notaSheet){
    setNotaCategoria(state.notaSheet.mes, state.notaSheet.catId, '');
    closeSheet();
    render();
    toast('Nota borrada');
    return;
  }
  const openFiltersBtn = e.target.closest('[data-open-filters]');
  if(openFiltersBtn){ openFilterSheet(); return; }

  const toggleFilterCat = e.target.closest('[data-toggle-filter-cat]');
  if(toggleFilterCat){
    const cid = toggleFilterCat.getAttribute('data-toggle-filter-cat');
    const arr = state.advFilters.cats;
    const i = arr.indexOf(cid);
    if(i>=0) arr.splice(i,1); else arr.push(cid);
    renderSheet();
    return;
  }
  const toggleFilterMedio = e.target.closest('[data-toggle-filter-medio]');
  if(toggleFilterMedio){
    const mid = toggleFilterMedio.getAttribute('data-toggle-filter-medio');
    const arr = state.advFilters.medios;
    const i = arr.indexOf(mid);
    if(i>=0) arr.splice(i,1); else arr.push(mid);
    renderSheet();
    return;
  }
  const toggleFilterGrupo = e.target.closest('[data-toggle-filter-grupo]');
  if(toggleFilterGrupo){
    const gid = toggleFilterGrupo.getAttribute('data-toggle-filter-grupo');
    const arr = state.advFilters.grupos;
    const i = arr.indexOf(gid);
    if(i>=0) arr.splice(i,1); else arr.push(gid);
    renderSheet();
    return;
  }
  const clearAdv = e.target.closest('[data-clear-advfilters]');
  if(clearAdv){
    state.advFilters = {cats:[], medios:[], grupos:[], dateFrom:'', dateTo:''};
    renderSheet();
    return;
  }
  const applyAdv = e.target.closest('[data-apply-advfilters]');
  if(applyAdv){
    closeSheet();
    renderTransactionsView();
    return;
  }

  const subBtn = e.target.closest('[data-summary-sub]');
  if(subBtn){ state.summarySub = subBtn.getAttribute('data-summary-sub'); renderSummaryView(); return; }

  const monthNav = e.target.closest('[data-month-nav]');
  if(monthNav && !monthNav.disabled){
    const d = parseInt(monthNav.getAttribute('data-month-nav'),10);
    state.monthIndex = Math.max(0, Math.min(MONTHS.length-1, state.monthIndex+d));
    renderSummarySubContent();
    return;
  }

  // The ring's "Otros" arc isn't a real category -- filtering Transacciones by it would just show
  // an empty list. Tapping it instead briefly highlights the legend rows it groups together
  // (already listed individually, in full, right below -- see DONUT_OTROS_THRESHOLD_PCT in
  // ui/donut.ts), so it "expands" without needing a second, duplicate breakdown UI.
  const otrosArc = e.target.closest('[data-cat="otros"]');
  if(otrosArc){
    const ids = (otrosArc.getAttribute('data-otros-ids')||'').split(',').filter(Boolean);
    const card = otrosArc.closest('.donut-card');
    (card || document).querySelectorAll('.legend-row-otros').forEach(function(row: any){
      if(ids.includes(row.getAttribute('data-cat'))) row.classList.add('legend-otros-flash');
    });
    setTimeout(function(){
      (card || document).querySelectorAll('.legend-otros-flash').forEach(function(row: any){ row.classList.remove('legend-otros-flash'); });
    }, 1200);
    return;
  }
  const legendRow = e.target.closest('[data-cat]');
  if(legendRow && (legendRow.classList.contains('legend-row') || legendRow.classList.contains('arc-seg'))){
    const cid = legendRow.getAttribute('data-cat');
    state.categoryFilter = cid;
    // Bug real: esto siempre usaba el mes actualmente seleccionado (MONTHS[state.monthIndex]),
    // incluso con Balance en modo Año -- tocar una categoría ahí filtraba solo el mes en curso en
    // vez de las 12 del año. El donut (ver renderDonutBlock/data-periodo en ui/donut.ts) sabe con
    // qué período se lo alimentó -- un mes 'YYYY-MM' o un año 'YYYY' -- así que se lee de ahí en
    // vez de asumir "el mes seleccionado" a ciegas.
    const donutCard = legendRow.closest('[data-periodo]');
    state.categoryFilterMonth = donutCard ? donutCard.getAttribute('data-periodo') : MONTHS[state.monthIndex];
    state.filter='todas';
    state.tab='transacciones';
    render();
    return;
  }

  const txItem = e.target.closest('[data-tx]');
  if(txItem && txItem.classList.contains('tx-item')){
    // Al terminar un deslizamiento, el navegador dispara igual un click sobre la fila (fue un
    // mousedown + mouseup encima de ella). Sin esto, ese click abría el detalle justo encima de
    // la confirmación que el gesto acababa de abrir, y la confirmación desaparecía de la lista.
    // Mismo patrón que suppressNextSubtabClick para el arrastre de los subtabs.
    if(suppressRowSwipeClick){ suppressRowSwipeClick = false; return; }
    // Tocar la fila corrida la devuelve a su lugar en vez de abrir el detalle: el primer toque
    // después de deslizar es casi siempre "me equivoqué, cerrá eso".
    if(state.swipedTxId===txItem.getAttribute('data-tx')){
      state.swipedTxId = null;
      renderIfListVisible();
      return;
    }
    state.swipedTxId = null;
    openSheet(txItem.getAttribute('data-tx'));
    return;
  }

  if(e.target.closest('#sheet-close-btn') || e.target===overlayEl() || e.target.closest('[data-close-sheet-done]')){
    closeSheet(); return;
  }

  const editarTCTx = e.target.closest('[data-editar-tc-tx]');
  if(editarTCTx){
    state.editandoTCTx = editarTCTx.getAttribute('data-editar-tc-tx');
    renderSheet();
    setTimeout(function(){
      const el = document.querySelector('[data-tx-tipocambio]') as HTMLInputElement | null;
      if(el){ el.focus(); el.select(); }
    }, 50);
    return;
  }
  const editarTC = e.target.closest('[data-editar-tipocambio]');
  if(editarTC && state.draftTx){
    // Faltaba este handler: el botón "cambiarlo" se dibujaba pero no estaba enganchado a nada, así
    // que no hacía absolutamente nada al tocarlo. Ahora abre el mismo campo manual que aparece
    // cuando la API falla, precargado con el valor actual.
    state.draftTx.editandoTipoCambio = true;
    renderSheet();
    setTimeout(function(){
      const el = document.querySelector('[data-draft-tipocambio]') as HTMLInputElement | null;
      if(el){ el.focus(); el.select(); }
    }, 50);
    return;
  }
  const monedaBtn = e.target.closest('[data-draft-moneda]');
  if(monedaBtn && state.draftTx){
    const nueva = monedaBtn.getAttribute('data-draft-moneda');
    if(nueva !== state.draftTx.moneda){
      state.draftTx.moneda = nueva;
      // Al cambiar de moneda se reinicia el monto en vez de reinterpretar el número que ya estaba:
      // "51" significa cosas muy distintas en cada una, y adivinar cuál quiso decir sería
      // exactamente el tipo de silencio que causó el problema original.
      state.draftTx.monto = 0; state.draftTx.montoOriginal = 0; state.draftTx.tipoCambio = null;
      state.draftTx.editandoTipoCambio = false;
      if(state.draftTx.categorias[0]) state.draftTx.categorias[0].monto = 0;
      if(nueva === 'USD') pedirTipoCambio();
      renderSheet();
    }
    return;
  }
  const segBtn = e.target.closest('[data-seg-val]');
  if(segBtn && !segBtn.disabled){
    const group = segBtn.closest('[data-seg]').getAttribute('data-seg');
    const val = segBtn.getAttribute('data-seg-val');
    if(group==='draft-tipo' && state.draftTx){
      state.draftTx.tipo = val;
      state.draftTx.categorias = []; // the category depends on the type, so it gets reset
      renderSheet();
      return;
    }
    if(group==='draft-recurrencia' && state.draftTx){
      state.draftTx.recurrencia = val;
      renderSheet();
      return;
    }
    if(group==='meta-plazo'){
      state.goalDraft.plazo = val;
      renderInvestmentsView();
      return;
    }
    if(group==='platform-plazo'){
      state.platformDraft.plazo = val;
      renderInvestmentsView();
      return;
    }
    if(group==='balance-periodo'){
      state.balancePeriodo = val;
      renderBalanceView();
      return;
    }
    if(group==='newplatform-plazo'){
      state.newPlatformDraft.plazo = val;
      renderInvestmentsView();
      return;
    }
    if(group==='cat-draft-tipo'){
      state.catDraft.tipo = val;
      if(!state.catDraft.colorHueTouched) state.catDraft.colorHue = nextCategoryHue(CATEGORIES, val);
      renderMenuView();
      return;
    }
    if(group==='division-tipo' && state.shareDraft){
      const d = state.shareDraft;
      const tipoAnterior = d.divisionTipo;
      d.divisionTipo = val;
      const t = currentEditableTx();
      if(t){
        if(val==='iguales'){
          // "Por partes" ("iguales") means an equal split by default, adjustable per person from
          // there -- reusing the previous modality's peso amounts as fake "weights" (like montos/
          // pct do for each other below, since those ARE exact unit conversions of one another)
          // doesn't work here: those pesos are normally in the thousands, so a newly added
          // person's default weight of 1 becomes negligible next to them (their share rounds to
          // ~$0, and the rest barely move), and switching modality just re-shows the exact same
          // peso figures inside a field labeled "partes" -- reads as if nothing happened at all.
          // Clearing customValues lets every included participant default to weight 1 -- a real,
          // visible equal split that also rebalances correctly if someone is added afterward.
          d.participantesIncluidos.forEach(id=>{ delete d.customValues[id]; });
        } else {
          // 'montos'/'pct' ARE exact unit conversions of each other (and of whatever the split
          // actually was before) -- recompute each included participant's custom value FROM the
          // previous modality's real computed split (its actual pesos). This must run
          // UNCONDITIONALLY (not just "only if blank") -- the old version only filled in blanks,
          // so a value already typed in one unit (say "50" as a %) carried over as-is when
          // switching modality, and got silently reinterpreted in the NEW unit ("50" shown as $50
          // in "monto fijo" instead of the actual peso amount that 50% corresponds to). Since the
          // raw string is always freshly derived from the real prior split, this is safe to
          // overwrite even if the person already fine-tuned it in the modality they're leaving.
          const base = computeShareAmounts(t.monto, {...d, divisionTipo: tipoAnterior});
          d.participantesIncluidos.forEach(id=>{
            d.customValues[id] = val==='pct'
              ? String(t.monto ? Math.round((base[id]||0)/t.monto*1000)/10 : 0)
              : String(base[id]||0);
          });
        }
      }
      renderSheet();
      return;
    }
    const t = getTx(state.openTxId);
    if(t){
      if(group==='tipo' && t.tipo!==val){
        // The category depends on the type (gasto/ingreso/inversion use different category
        // lists) — same as when creating a new transaction, it gets reset so as not to leave
        // an "orphaned" category that no longer matches this type. That used to make Balance
        // count wrong: an expense transaction with an old category from another type would
        // sneak in (or get lost) in the category breakdown.
        // Leaving 'inversion' for another type takes this transaction's money back out of
        // whatever platform it was classified to (see bumpPlatformValueForContribution) --
        // switching INTO 'inversion' doesn't add anything symmetrically since categorias is
        // reset to [] right below either way, so there's no platform to attribute money to yet.
        if(t.tipo==='inversion' && t.categorias[0]){
          bumpPlatformValueForContribution(platformIdForInvestmentCat(t.categorias[0].cat), -t.monto);
        }
        t.tipo = val;
        t.categorias = [];
      }
      if(group==='recurrencia') t.recurrencia = val;
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  const toggleCatEdit = e.target.closest('[data-toggle-catedit]');
  if(toggleCatEdit){
    const id = toggleCatEdit.getAttribute('data-toggle-catedit');
    state.categoryEditMode[id] = true;
    renderSheet();
    return;
  }
  const cancelCatEdit = e.target.closest('[data-cancel-catedit]');
  if(cancelCatEdit){
    const id = cancelCatEdit.getAttribute('data-cancel-catedit');
    state.categoryEditMode[id] = false;
    renderSheet();
    return;
  }

  // El handler de [data-pick-cat] vivía acá: era el de las grillas de chips, que ya no existen
  // (ver la nota en sheet.ts donde estaban). Todo lo que hacía -- clasificar, pasar el estado a
  // confirmado y aprender el mapeo de un gasto de grupo ajeno -- vive ahora en el handler de
  // [data-cat-select], que es el único camino para clasificar.

  const toggleCuotas = e.target.closest('[data-toggle-installments]');
  if(toggleCuotas){
    const t = getTx(toggleCuotas.getAttribute('data-toggle-installments'));
    if(t){
      if(t.cuotas){
        // Turning it off: restore the full purchase price that was recorded when cuotas were
        // turned on -- this transaction goes back to being just what it says, once.
        applyCuotaMonto(t, t.cuotas.montoTotal);
        delete t.cuotas;
      } else {
        const montoTotal = t.monto;
        t.cuotas = {total:2, montoTotal};
        applyCuotaMonto(t, Math.round(montoTotal/2));
      }
      regenerateInstallmentsFor(t.id);
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  const cuotasStep = e.target.closest('[data-installments-step]');
  if(cuotasStep){
    const t = getTx(cuotasStep.getAttribute('data-tx'));
    if(t && t.cuotas){
      const delta = parseInt(cuotasStep.getAttribute('data-installments-step'),10);
      t.cuotas.total = Math.max(2, Math.min(24, t.cuotas.total+delta));
      applyCuotaMonto(t, Math.round(t.cuotas.montoTotal/t.cuotas.total));
      regenerateInstallmentsFor(t.id);
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  const paidBtn = e.target.closest('[data-toggle-paid]');
  if(paidBtn){
    const t = currentEditableTx();
    const idx = parseInt(paidBtn.getAttribute('data-toggle-paid'),10);
    if(t && t.porCobrar[idx]){
      t.porCobrar[idx].pagado = !t.porCobrar[idx].pagado;
      if(allCollected(t)) toast('¡Ya te pagaron todo!');
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  const saveDraftBtn = e.target.closest('[data-save-draft]');
  if(saveDraftBtn && !saveDraftBtn.disabled){
    const grupoIdOrigen = state.createExpenseFromGroupId;
    const tx = saveDraftTx();
    if(tx && grupoIdOrigen){
      // saveDraftTx() already left the sheet open on this transaction's detail -- here we
      // preload "Compartir con un grupo" with the group we came from, so the user isn't
      // forced to pick it again.
      state.createExpenseFromGroupId = null;
      state.shareDraft = defaultShareDraft(tx.id, grupoIdOrigen);
      renderSheet();
      toast('Transacción agregada — completa el reparto abajo');
    }
    return;
  }

  const cancelNewMedio = e.target.closest('[data-cancel-new-payment-method]');
  if(cancelNewMedio){
    state.addingPaymentMethod = false;
    renderSheet();
    return;
  }
  const saveNewMedio = e.target.closest('[data-save-new-payment-method]');
  if(saveNewMedio && !saveNewMedio.disabled){
    const nombre = state.newPaymentMethodDraft.nombre.trim();
    if(nombre && state.draftTx){
      setPaymentMethodIdCounter(paymentMethodIdCounter+1);
      const key = 'custom_'+paymentMethodIdCounter;
      const ultimos4 = state.newPaymentMethodDraft.ultimos4.trim();
      PAYMENT_METHODS[key] = {nombre, corto: ultimos4 ? '•••• '+ultimos4 : nombre, icon:'card'};
      state.draftTx.medio = key;
      state.addingPaymentMethod = false;
      state.newPaymentMethodDraft = {nombre:'', ultimos4:''};
      toast('Tarjeta agregada: '+nombre);
      renderSheet();
    }
    return;
  }

  const editBudgetBtn = e.target.closest('[data-edit-budget]');
  if(editBudgetBtn){
    const catId = editBudgetBtn.getAttribute('data-edit-budget');
    const cfg = BUDGETS[catId];
    state.editingBudgetCat = catId;
    state.confirmDeleteBudgetCatId = null; // a stale "are you sure?" from a different category shouldn't carry over
    state.budgetDraft = cfg
      ? {meta:String(cfg.meta), alertas:Object.assign({},cfg.alertas)}
      : {meta:'', alertas:{80:true,90:true,100:true}};
    renderBudgetView();
    return;
  }
  const cancelBudgetEdit = e.target.closest('[data-cancel-budget-edit]');
  if(cancelBudgetEdit){
    state.editingBudgetCat = null;
    state.confirmDeleteBudgetCatId = null;
    renderBudgetView();
    return;
  }
  const toggleAlert = e.target.closest('[data-toggle-alert]');
  if(toggleAlert){
    const t = toggleAlert.getAttribute('data-toggle-alert');
    state.budgetDraft.alertas[t] = !state.budgetDraft.alertas[t];
    renderBudgetView();
    return;
  }
  const saveBudget = e.target.closest('[data-save-budget]');
  if(saveBudget){
    const catId = saveBudget.getAttribute('data-save-budget');
    const meta = safeEvalExpr(state.budgetDraft.meta);
    if(meta!==null && meta>0){
      BUDGETS[catId] = {meta: Math.round(meta), alertas: Object.assign({},state.budgetDraft.alertas)};
      state.editingBudgetCat = null;
      toast('Presupuesto guardado: '+catInfo(catId).nombre);
      renderBudgetView();
    } else {
      toast('Pon una meta mensual válida');
    }
    return;
  }
  const askDeleteBudgetBtn = e.target.closest('[data-ask-delete-budget]');
  if(askDeleteBudgetBtn){ state.confirmDeleteBudgetCatId = askDeleteBudgetBtn.getAttribute('data-ask-delete-budget'); renderBudgetView(); return; }
  const cancelDeleteBudgetBtn = e.target.closest('[data-cancel-delete-budget]');
  if(cancelDeleteBudgetBtn){ state.confirmDeleteBudgetCatId = null; renderBudgetView(); return; }
  const deleteBudget = e.target.closest('[data-confirm-delete-budget]');
  if(deleteBudget){
    const catId = deleteBudget.getAttribute('data-confirm-delete-budget');
    delete BUDGETS[catId];
    state.editingBudgetCat = null;
    state.confirmDeleteBudgetCatId = null;
    toast('Presupuesto eliminado');
    renderBudgetView();
    return;
  }
  const budgetVerMas = e.target.closest('[data-budget-see-more]');
  if(budgetVerMas){
    const catId = budgetVerMas.getAttribute('data-budget-see-more');
    state.categoryFilter = catId;
    state.categoryFilterMonth = MONTHS[state.monthIndex];
    state.filter = 'todas';
    state.tab = 'transacciones';
    render();
    return;
  }
  const editBudgetTotal = e.target.closest('[data-edit-budget-total]');
  if(editBudgetTotal){
    state.editingBudgetTotal = true;
    state.budgetTotalDraft = String(monthlyBudgetTotal);
    renderBudgetView();
    return;
  }
  const cancelBudgetTotal = e.target.closest('[data-cancel-budget-total]');
  if(cancelBudgetTotal){
    state.editingBudgetTotal = false;
    renderBudgetView();
    return;
  }
  const saveBudgetTotal = e.target.closest('[data-save-budget-total]');
  if(saveBudgetTotal){
    const v = safeEvalExpr(state.budgetTotalDraft);
    if(v!==null && v>0){
      setMonthlyBudgetTotal(Math.round(v));
      state.editingBudgetTotal = false;
      toast('Presupuesto total actualizado');
      renderBudgetView();
    } else {
      toast('Pon un presupuesto total válido');
    }
    return;
  }

  const editMetasGasto = e.target.closest('[data-edit-spending-goals]');
  if(editMetasGasto){
    state.editingSpendingGoals = true;
    state.spendingGoalsDraft = {fijo:String(SPENDING_GOAL_PCT.fijo), variable:String(SPENDING_GOAL_PCT.variable)};
    renderBudgetView();
    return;
  }
  const cancelMetasGasto = e.target.closest('[data-cancel-spending-goals]');
  if(cancelMetasGasto){
    state.editingSpendingGoals = false;
    renderBudgetView();
    return;
  }
  const saveMetasGasto = e.target.closest('[data-save-spending-goals]');
  if(saveMetasGasto){
    const fijo = safeEvalExpr(state.spendingGoalsDraft.fijo);
    const variable = safeEvalExpr(state.spendingGoalsDraft.variable);
    if(fijo!==null && fijo>=0 && variable!==null && variable>=0){
      SPENDING_GOAL_PCT.fijo = Math.round(fijo);
      SPENDING_GOAL_PCT.variable = Math.round(variable);
      state.editingSpendingGoals = false;
      toast('Metas actualizadas');
      renderBudgetView();
    } else {
      toast('Pon valores válidos para Fijo y Variable');
    }
    return;
  }

  const editDatosTransferencia = e.target.closest('[data-edit-transfer-info]');
  if(editDatosTransferencia){
    state.editingTransferInfo = true;
    state.transferInfoDraft = Object.assign({}, TRANSFER_INFO);
    renderMenuView();
    return;
  }
  const cancelDatosTransferencia = e.target.closest('[data-cancel-transfer-info]');
  if(cancelDatosTransferencia){
    state.editingTransferInfo = false;
    renderMenuView();
    return;
  }
  const saveDatosTransferencia = e.target.closest('[data-save-transfer-info]');
  if(saveDatosTransferencia){
    setTransferInfo(Object.assign({}, state.transferInfoDraft));
    Object.keys(TRANSFER_INFO).forEach(k=>{ TRANSFER_INFO[k] = (TRANSFER_INFO[k]||'').trim(); });
    state.editingTransferInfo = false;
    toast('Datos de transferencia guardados');
    renderMenuView();
    return;
  }

  const copyChargeBtn = e.target.closest('[data-copy-charge]');
  if(copyChargeBtn){
    const t = currentEditableTx();
    const txt = t ? buildChargeWhatsAppText(t) : null;
    if(!txt){ toast('No hay cobros pendientes para copiar'); return; }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){
        toast(transferInfoComplete() ? 'Copiado — listo para pegar en WhatsApp' : 'Copiado — agrega tus datos de transferencia en Menú > Mi cuenta para incluirlos');
      }).catch(function(){ toast('No se pudo copiar'); });
    } else {
      toast('No se pudo copiar');
    }
    return;
  }

  const evoMonthGroup = e.target.closest('[data-evo-month]');
  if(evoMonthGroup){
    state.evolutionSelectedMonth = evoMonthGroup.getAttribute('data-evo-month');
    renderEvolutionView();
    return;
  }
  const editGoalBtn = e.target.closest('[data-edit-goal]');
  if(editGoalBtn){
    const id = editGoalBtn.getAttribute('data-edit-goal');
    const meta = INVESTMENT_GOALS.find(m=>m.id===id);
    state.editingGoalId = id;
    state.confirmDeleteGoalId = null; // a stale "are you sure?" from a different goal shouldn't carry over
    state.goalDraft = meta
      ? {nombre:meta.nombre, montoObjetivo:meta.montoObjetivo!=null?String(meta.montoObjetivo):'', aporteMensualMeta:meta.aporteMensualMeta!=null?String(meta.aporteMensualMeta):'', aportadoInicial:String(meta.startingAmount||0), mesInicio:meta.startMonth||periodoActual(), plazo:meta.plazo||'', comision:meta.comision!=null?String(meta.comision):''}
      : {nombre:'', montoObjetivo:'', aporteMensualMeta:'', aportadoInicial:'', mesInicio:periodoActual(), plazo:'', comision:''};
    renderInvestmentsView();
    return;
  }
  const addGoalBtn = e.target.closest('[data-add-goal]');
  if(addGoalBtn){
    const addGoalPlatformId = addGoalBtn.getAttribute('data-add-goal');
    // "Otros" (and any other sinValuacion platform) never offers this button in the UI (see
    // renderPlatformGroup), but guard it here too in case of stale DOM -- it can never host a
    // goal, by explicit design.
    if(PLATFORM_DATA[addGoalPlatformId] && PLATFORM_DATA[addGoalPlatformId].sinValuacion) return;
    state.editingGoalId = 'nueva';
    state.addGoalPlatformId = addGoalPlatformId;
    state.goalDraft = {nombre:'', montoObjetivo:'', aporteMensualMeta:'', aportadoInicial:'', mesInicio:periodoActual(), plazo:'', comision:''};
    renderInvestmentsView();
    return;
  }
  const cancelMetaEdit = e.target.closest('[data-cancel-goal-edit]');
  if(cancelMetaEdit){
    state.editingGoalId = null;
    state.addGoalPlatformId = null;
    state.confirmDeleteGoalId = null;
    renderInvestmentsView();
    return;
  }
  const saveGoalBtn = e.target.closest('[data-save-goal]');
  if(saveGoalBtn){
    const id = saveGoalBtn.getAttribute('data-save-goal');
    const nombre = state.goalDraft.nombre.trim();
    // montoObjetivo (stock target) and aporteMensualMeta (fixed monthly target) are BOTH
    // optional now, independently -- a goal only needs a name. Leaving either input blank saves
    // undefined for that field instead of blocking the save: no montoObjetivo means a pure "flow"
    // goal (no progress bar toward a total, see renderGoalCard), no aporteMensualMeta means
    // "contribute whatever I can" (doesn't add to the monthly objective / Balance's Investment %,
    // see monthlyInvestmentGoalCLP, but real contributions still count toward aportado). A
    // non-empty value still has to parse to a valid, non-negative number, same forgiving-but-not-
    // silent behavior as the rest of the numeric drafts in this app.
    const objetivoRaw = state.goalDraft.montoObjetivo.trim();
    const objetivoVal = objetivoRaw==='' ? null : safeEvalExpr(objetivoRaw);
    const objetivoValido = objetivoRaw==='' || (objetivoVal!==null && objetivoVal>0);
    const aporteRaw = state.goalDraft.aporteMensualMeta.trim();
    const aporteVal = aporteRaw==='' ? null : safeEvalExpr(aporteRaw);
    const aporteValido = aporteRaw==='' || (aporteVal!==null && aporteVal>=0);
    const comisionRaw = state.goalDraft.comision.trim();
    const comisionVal = comisionRaw==='' ? null : safeEvalExpr(comisionRaw);
    const comisionFinal = (comisionRaw!=='' && comisionVal!==null) ? comisionVal : null;
    // "Aportado hasta ahora" (the seed for money put in before this goal was tracked here) and
    // "mes de inicio" (which month it starts counting transactions from) -- both optional-ish:
    // an empty/invalid value falls back to 0 / the current month, same forgiving behavior the
    // rest of the numeric drafts in this app already have.
    const aportadoInicialRaw = state.goalDraft.aportadoInicial.trim();
    const aportadoInicialVal = aportadoInicialRaw==='' ? 0 : safeEvalExpr(aportadoInicialRaw);
    const startingAmount = (aportadoInicialVal!==null && aportadoInicialVal>=0) ? Math.round(aportadoInicialVal) : 0;
    const mesInicioRaw = (state.goalDraft.mesInicio||'').trim();
    const startMonth = /^\d{4}-\d{2}$/.test(mesInicioRaw) ? mesInicioRaw : periodoActual();
    if(nombre && objetivoValido && aporteValido){
      const montoObjetivo = (objetivoRaw!=='' && objetivoVal!==null) ? Math.round(objetivoVal) : undefined;
      const aporteMensualMeta = (aporteRaw!=='' && aporteVal!==null) ? Math.round(aporteVal) : undefined;
      if(id==='nueva'){
        setGoalIdCounter(goalIdCounter+1);
        const newId = 'm'+goalIdCounter;
        INVESTMENT_GOALS.push({id:newId, nombre, montoObjetivo, aporteMensualMeta, plataformaId:state.addGoalPlatformId, plazo:state.goalDraft.plazo||null, comision:comisionFinal, startMonth, startingAmount, checks:{}});
        toast('Meta creada: '+nombre);
      } else {
        const meta = INVESTMENT_GOALS.find(m=>m.id===id);
        if(meta){ meta.nombre = nombre; meta.montoObjetivo = montoObjetivo; meta.aporteMensualMeta = aporteMensualMeta; meta.plazo = state.goalDraft.plazo||null; meta.comision = comisionFinal; meta.startMonth = startMonth; meta.startingAmount = startingAmount; }
        toast('Meta actualizada');
      }
      state.editingGoalId = null;
      state.addGoalPlatformId = null;
      renderInvestmentsView();
    } else {
      toast('Completa el nombre y, si escribiste objetivo o aporte, que sean montos válidos');
    }
    return;
  }
  const askDeleteGoalBtn = e.target.closest('[data-ask-delete-goal]');
  if(askDeleteGoalBtn){ state.confirmDeleteGoalId = askDeleteGoalBtn.getAttribute('data-ask-delete-goal'); renderInvestmentsView(); return; }
  const cancelDeleteGoalBtn = e.target.closest('[data-cancel-delete-goal]');
  if(cancelDeleteGoalBtn){ state.confirmDeleteGoalId = null; renderInvestmentsView(); return; }
  const deleteGoalBtn = e.target.closest('[data-confirm-delete-goal]');
  if(deleteGoalBtn){
    const id = deleteGoalBtn.getAttribute('data-confirm-delete-goal');
    setInvestmentGoals(INVESTMENT_GOALS.filter(m=>m.id!==id));
    state.editingGoalId = null;
    state.confirmDeleteGoalId = null;
    toast('Meta eliminada');
    renderInvestmentsView();
    return;
  }
  // "No tienes metas creadas" empty state, shown instead of the category picker when
  // classifying an investment-type transaction and INVESTMENT_GOALS is still empty (there's
  // nowhere meaningful to categorize it to yet) -- jumps straight into Inversiones with "new
  // goal" already open, pre-selecting whichever platform the button carries (the platform whose
  // General option would've been closest in the list, or the first active one as a fallback).
  // The in-progress transaction/draft is closed along the way (same as any other navigation
  // away from the sheet) -- there's no autosave for a half-filled draft elsewhere in the app
  // either, so this doesn't lose anything that wasn't already recoverable by reopening it.
  const gotoCreateGoalBtn = e.target.closest('[data-goto-create-goal]');
  if(gotoCreateGoalBtn){
    // Fall back to a goal-capable platform only -- a sinValuacion platform (e.g. "Otros") can
    // never host a goal, so it's never a valid fallback here even if it happened to be the first
    // active/known platform.
    const platId = gotoCreateGoalBtn.getAttribute('data-goto-create-goal') || goalCapablePlatformIds()[0] || platformIds().find(id=>!PLATFORM_DATA[id].sinValuacion);
    closeSheet();
    state.tab = 'resumen';
    state.summarySub = 'inversiones';
    if(platId){
      state.openPlatformId = platId;
      state.editingGoalId = 'nueva';
      state.addGoalPlatformId = platId;
      state.goalDraft = {nombre:'', montoObjetivo:'', aporteMensualMeta:'', aportadoInicial:'', mesInicio:periodoActual(), plazo:'', comision:''};
      toast('Crea tu meta y vuelve a clasificar esta transacción');
    } else {
      toast('Primero agrega una plataforma de inversión');
    }
    render();
    return;
  }
  const toggleMetaCheck = e.target.closest('[data-toggle-goal-check]');
  if(toggleMetaCheck){
    const id = toggleMetaCheck.getAttribute('data-toggle-goal-check');
    const mk = toggleMetaCheck.getAttribute('data-toggle-goal-month');
    const meta = INVESTMENT_GOALS.find(m=>m.id===id);
    if(meta){ meta.checks[mk] = !meta.checks[mk]; renderInvestmentsView(); }
    return;
  }
  const toggleMetaTotalCheck = e.target.closest('[data-toggle-goal-total-check]');
  if(toggleMetaTotalCheck){
    const mk = toggleMetaTotalCheck.getAttribute('data-toggle-goal-total-check');
    TOTAL_GOAL_CHECKS[mk] = !TOTAL_GOAL_CHECKS[mk];
    renderInvestmentsView();
    return;
  }

  const togglePlatformBtn = e.target.closest('[data-toggle-platform]');
  if(togglePlatformBtn){
    const id = togglePlatformBtn.getAttribute('data-toggle-platform');
    state.openPlatformId = (state.openPlatformId===id) ? null : id;
    renderInvestmentsView();
    return;
  }

  const editPlatformBtn = e.target.closest('[data-edit-platform]');
  if(editPlatformBtn){
    const id = editPlatformBtn.getAttribute('data-edit-platform');
    state.editingPlatformId = id;
    state.confirmDeletePlatformId = null;
    state.confirmArchivePlatformId = null;
    state.platformDraft = {
      valor: String(platformCurrentValue(id)),
      tasaAnual: PLATFORM_DATA[id].tasaAnual!=null ? String(PLATFORM_DATA[id].tasaAnual) : '',
      comision: PLATFORM_DATA[id].comision!=null ? String(PLATFORM_DATA[id].comision) : '',
      plazo: PLATFORM_DATA[id].plazo || ''
    };
    renderInvestmentsView();
    return;
  }
  const cancelPlatformEdit = e.target.closest('[data-cancel-platform-edit]');
  if(cancelPlatformEdit){
    state.editingPlatformId = null;
    state.confirmDeletePlatformId = null;
    state.confirmArchivePlatformId = null;
    renderInvestmentsView();
    return;
  }
  const savePlatformBtn = e.target.closest('[data-save-platform]');
  if(savePlatformBtn){
    const id = savePlatformBtn.getAttribute('data-save-platform');
    const valor = safeEvalExpr(state.platformDraft.valor);
    const tasaRaw = state.platformDraft.tasaAnual.trim();
    const tasa = tasaRaw==='' ? null : safeEvalExpr(tasaRaw);
    const comisionRaw = state.platformDraft.comision.trim();
    const comisionVal = comisionRaw==='' ? null : safeEvalExpr(comisionRaw);
    if(valor!==null && valor>=0){
      const mesActual = periodoActual();
      PLATFORM_DATA[id].valorHistorial[mesActual] = Math.round(valor);
      PLATFORM_DATA[id].fechaActualizacion = todayISO();
      PLATFORM_DATA[id].tasaAnual = (tasaRaw!=='' && tasa!==null) ? tasa : null;
      PLATFORM_DATA[id].comision = (comisionRaw!=='' && comisionVal!==null) ? comisionVal : null;
      PLATFORM_DATA[id].plazo = state.platformDraft.plazo || null;
      state.editingPlatformId = null;
      toast('Valor actualizado: '+catInfo(id).nombre);
      renderInvestmentsView();
    } else {
      toast('Pon un valor válido');
    }
    return;
  }
  const deletePlatformBtn = e.target.closest('[data-delete-platform]');
  if(deletePlatformBtn){
    const id = deletePlatformBtn.getAttribute('data-delete-platform');
    if(isCategoryInUse(id) || isCategoryInUse(generalCatIdFor(id))){ toast('No puedes eliminar una plataforma con transacciones'); return; }
    if(goalsForPlatform(id).length>0){ toast('Elimina primero sus metas'); return; }
    state.confirmDeletePlatformId = id;
    renderInvestmentsView();
    return;
  }
  const cancelDeletePlatformBtn = e.target.closest('[data-cancel-delete-platform]');
  if(cancelDeletePlatformBtn){
    state.confirmDeletePlatformId = null;
    renderInvestmentsView();
    return;
  }
  const confirmDeletePlatformBtn = e.target.closest('[data-confirm-delete-platform]');
  if(confirmDeletePlatformBtn){
    const id = confirmDeletePlatformBtn.getAttribute('data-confirm-delete-platform');
    if(isCategoryInUse(id) || isCategoryInUse(generalCatIdFor(id))){ toast('No puedes eliminar una plataforma con transacciones'); return; }
    if(goalsForPlatform(id).length>0){ toast('Elimina primero sus metas'); return; }
    const nombre = catInfo(id).nombre;
    delete CATEGORIES[id];          // this also removes it from Menú > Categorías, which only lists what's in CATEGORIES
    delete PLATFORM_DATA[id];
    state.editingPlatformId = null;
    state.confirmDeletePlatformId = null;
    toast('Plataforma eliminada: '+nombre);
    renderInvestmentsView();
    return;
  }
  const archivePlatformBtn = e.target.closest('[data-archive-platform]');
  if(archivePlatformBtn){
    const id = archivePlatformBtn.getAttribute('data-archive-platform');
    if(goalsForPlatform(id).length>0){ toast('Elimina primero sus metas'); return; }
    state.confirmArchivePlatformId = id;
    renderInvestmentsView();
    return;
  }
  const cancelArchivePlatformBtn = e.target.closest('[data-cancel-archive-platform]');
  if(cancelArchivePlatformBtn){
    state.confirmArchivePlatformId = null;
    renderInvestmentsView();
    return;
  }
  const confirmArchivePlatformBtn = e.target.closest('[data-confirm-archive-platform]');
  if(confirmArchivePlatformBtn){
    const id = confirmArchivePlatformBtn.getAttribute('data-confirm-archive-platform');
    if(goalsForPlatform(id).length>0){ toast('Elimina primero sus metas'); return; }
    PLATFORM_DATA[id].archivada = true;
    state.editingPlatformId = null;
    state.confirmArchivePlatformId = null;
    toast('Plataforma cerrada: '+catInfo(id).nombre);
    renderInvestmentsView();
    return;
  }
  const reopenPlatformBtn = e.target.closest('[data-reopen-platform]');
  if(reopenPlatformBtn){
    const id = reopenPlatformBtn.getAttribute('data-reopen-platform');
    PLATFORM_DATA[id].archivada = false;
    toast('Plataforma reabierta: '+catInfo(id).nombre);
    renderInvestmentsView();
    return;
  }

  const addPlatformBtn = e.target.closest('[data-add-platform]');
  if(addPlatformBtn){
    state.creatingPlatform = true;
    state.newPlatformDraft = {nombre:'', icon:'bank', colorHue:nextCategoryHue(CATEGORIES,'inversion'), colorHueTouched:false, valor:'', plazo:''};
    renderInvestmentsView();
    return;
  }
  const cancelNewPlatformBtn = e.target.closest('[data-cancel-newplatform]');
  if(cancelNewPlatformBtn){
    state.creatingPlatform = false;
    renderInvestmentsView();
    return;
  }
  const newPlatformIconBtn = e.target.closest('[data-newplatform-icon]');
  if(newPlatformIconBtn){ state.newPlatformDraft.icon = newPlatformIconBtn.getAttribute('data-newplatform-icon'); renderInvestmentsView(); return; }
  const saveNewPlatformBtn = e.target.closest('[data-save-newplatform]');
  if(saveNewPlatformBtn){
    const d = state.newPlatformDraft;
    if(!d.nombre.trim()){ toast('Ponle un nombre a la plataforma'); return; }
    const valor = d.valor.trim()==='' ? 0 : safeEvalExpr(d.valor);
    if(valor===null || valor<0){ toast('Pon un valor válido (o déjalo en 0)'); return; }
    const id = 'plataforma_'+Date.now();
    CATEGORIES[id] = {nombre:d.nombre.trim(), tipo:'inversion', colorHue:d.colorHue, icon:d.icon};
    // all existing months are filled in with the same initial value (a flat line before it was
    // created) so as not to break the shared "Aportado vs. valor mes a mes" chart, which only
    // graphs months where ALL platforms have data.
    const valorHistorial = {};
    MONTHS.forEach(m=>{ valorHistorial[m] = Math.round(valor); });
    PLATFORM_DATA[id] = {valorHistorial, fechaActualizacion: todayISO(), tasaAnual:null, comision:null, plazo: d.plazo || null};
    state.creatingPlatform = false;
    toast('Plataforma agregada: '+d.nombre.trim());
    renderInvestmentsView();
    return;
  }

  const platformVerMas = e.target.closest('[data-platform-see-more]');
  if(platformVerMas){
    const id = platformVerMas.getAttribute('data-platform-see-more');
    state.categoryFilter = id;
    state.categoryFilterMonth = null;
    state.filter = 'todas';
    state.tab = 'transacciones';
    render();
    return;
  }

  // Bridge from Evolución's "Total del año" card into Balance's own year mode — same year, same
  // numbers (see renderBalanceViewAnio in views/presupuesto.ts), just Balance's category
  // breakdown instead of Evolución's month-by-month bars. Evolución itself never grows a donut
  // of its own for this — "composition" belongs to Balance, "how things change over time" stays
  // Evolución's job.
  const gotoBalanceAnual = e.target.closest('[data-goto-balance-anual]');
  if(gotoBalanceAnual){
    state.tab = 'resumen';
    state.summarySub = 'balance';
    state.balancePeriodo = 'año';
    render();
    return;
  }

  const lockBtn = e.target.closest('[data-toggle-lock]');
  if(lockBtn){
    const t = getTx(lockBtn.getAttribute('data-toggle-lock'));
    if(t){
      if(!t.reglaAuto){ applyLockRule(t); toast('Regla creada para '+t.comercio); }
      else { t.reglaAuto=false; }
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  const actionBtn = e.target.closest('[data-action]');
  if(actionBtn){
    const t = currentEditableTx();
    const act = actionBtn.getAttribute('data-action');
    if(t){
      if(act==='confirmar'){
        if(t.categorias.length===0){ toast('Primero elige una categoría'); }
        else { t.estado='confirmado'; toast('Marcado como confirmado'); }
      }
      else if(act==='porcobrar_persona'){
        // 3-way toggle: no split at all -> opens the shared split draft (see
        // defaultPersonaSplitDraft/renderSplitDraftForm) so choosing who's in it and how it's
        // divided always goes through the same hard-validated picker, never a guessed row ->
        // draft open but not yet confirmed -> cancels it -> a split already committed -> removes it.
        const draftAbierto = !!(state.shareDraft && state.shareDraft.txId===t.id && !state.shareDraft.groupId);
        if(hasReceivableType(t,'persona')){
          // it was already marked — pressing again deselects it (only removes the rows of
          // this type; if no pending charge/reimbursement is left, it goes back to confirmado).
          t.porCobrar = t.porCobrar.filter(p=>p.tipo!=='persona');
          delete t.pagador; delete t.divisionTipo;
          state.shareDraft = null;
          if(t.porCobrar.length===0){ t.estado = t.categorias.length>0 ? 'confirmado' : 'pendiente'; state.splitCollectMode[t.id]=false; }
          toast('Se quitó el cobro pendiente');
        } else if(draftAbierto){
          state.shareDraft = null;
          if(t.porCobrar.length===0){ t.estado = t.categorias.length>0 ? 'confirmado' : 'pendiente'; state.splitCollectMode[t.id]=false; }
          toast('Se canceló el reparto');
        } else {
          t.estado='por_cobrar'; state.splitCollectMode[t.id]=true;
          state.shareDraft = defaultPersonaSplitDraft(t.id);
          toast('Elige con quién divides este gasto');
        }
      }
      else if(act==='porcobrar_reembolso'){
        if(hasReceivableType(t,'reembolso')){
          t.porCobrar = t.porCobrar.filter(p=>p.tipo!=='reembolso');
          if(t.porCobrar.length===0){ t.estado = t.categorias.length>0 ? 'confirmado' : 'pendiente'; state.splitCollectMode[t.id]=false; }
          toast('Se quitó el reembolso pendiente');
        } else {
          t.estado='por_cobrar'; state.splitCollectMode[t.id]=true;
          t.porCobrar.push({persona:'', monto:null, pagado:false, tipo:'reembolso', montoRecibido:null, linkedTxId:null});
          toast('Marcado como reembolso pendiente');
        }
      }
      else if(act==='noesgasto'){
        // Mismo estado para gasto e ingreso -- monthTotals (views/evolucion.ts) ya excluye
        // 'no_es_gasto' de los agregados de forma genérica, sin importar t.tipo, así que solo
        // cambia la etiqueta según de cuál se trate.
        const etiqueta = t.tipo==='ingreso' ? 'no es ingreso' : 'no es gasto';
        if(t.estado==='no_es_gasto'){
          t.estado = t.categorias.length>0 ? 'confirmado' : 'pendiente';
          toast('Ya no está marcado como "'+etiqueta+'"');
        } else {
          // Una categoría ya asignada no corresponde a nada una vez que la transacción deja
          // de contar como gasto/ingreso real (mismo criterio que ya usa
          // classifySharedExpenseFromOthers() en menu.ts al marcar este mismo estado) -- si no
          // se limpia, queda una categoría "fantasma" que ya no debería sumar en ningún lado.
          t.categorias = [];
          t.estado='no_es_gasto'; toast('Marcado como '+etiqueta);
        }
      }
      else if(act==='naturaleza-ingreso'){
        // Un tap vale como corrección explícita, distinta del default -- se guarda aunque
        // coincida con lo que incomeNatureOf() ya habría derivado solo (una categoría inequívoca
        // como sueldo), para que quede registrado que fue una elección real y no un olvido.
        t.naturalezaEntrada = 'ingreso';
        toast('Marcado como ingreso real');
      }
      else if(act==='naturaleza-capital'){
        t.naturalezaEntrada = 'movimiento_capital';
        toast('Marcado como movimiento de capital (no cuenta como ingreso)');
      }
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  const toggleCatSplit = e.target.closest('[data-toggle-catsplit]');
  if(toggleCatSplit){
    const id = toggleCatSplit.getAttribute('data-toggle-catsplit');
    state.splitCategoryMode[id]=true;
    renderSheet();
    return;
  }
  const catUnitBtn = e.target.closest('[data-catunit]');
  if(catUnitBtn){
    state.splitCategoryUnit[state.openTxId] = catUnitBtn.getAttribute('data-catunit');
    renderSheet();
    return;
  }
  const addCatRow = e.target.closest('[data-add-cat-row]');
  if(addCatRow){
    const t = getTx(addCatRow.getAttribute('data-add-cat-row'));
    if(t){
      const usedCats = t.categorias.map(c=>c.cat);
      const pool = Object.keys(CATEGORIES).filter(k=>CATEGORIES[k].tipo===t.tipo && !usedCats.includes(k));
      const nextCat = pool[0] || Object.keys(CATEGORIES).find(k=>CATEGORIES[k].tipo===t.tipo);
      t.categorias.push({cat:nextCat, monto:0});
      renderSheet();
    }
    return;
  }
  const rmCatRow = e.target.closest('[data-cat-remove]');
  if(rmCatRow){
    const t = getTx(state.openTxId);
    const idx = parseInt(rmCatRow.getAttribute('data-cat-remove'),10);
    if(t && t.categorias.length>1){
      const removedMonto = t.categorias[idx].monto;
      t.categorias.splice(idx,1);
      t.categorias[0].monto += removedMonto;
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  const toggleCobroSplit = e.target.closest('[data-toggle-chargesplit]');
  if(toggleCobroSplit){
    state.splitCollectMode[toggleCobroSplit.getAttribute('data-toggle-chargesplit')] = true;
    renderSheet();
    return;
  }
  const chargeUnitBtn = e.target.closest('[data-chargeunit]');
  if(chargeUnitBtn){
    const chargeUnitTx = currentEditableTx();
    if(chargeUnitTx) state.splitCollectUnit[chargeUnitTx.id] = chargeUnitBtn.getAttribute('data-chargeunit');
    renderSheet();
    return;
  }
  // "Dividir este gasto con alguien" / "Editar reparto" — opens the shared split draft (see
  // renderSplitDraftForm in views/grupos.ts): fresh (defaultPersonaSplitDraft) if there's no
  // persona split yet, or rebuilt from what's already committed (draftFromExistingSplit) so
  // reopening it doesn't lose the modality/amounts chosen last time. Replaces the old
  // freeform "add a blank row and type a name/amount" flow (data-add-charge-row/data-add-contact) —
  // now that the sum has to match the total exactly for all 3 modalities, typing into
  // uncoordinated per-row fields could never guarantee that.
  const chargeSplitOpenBtn = e.target.closest('[data-charge-split-open]');
  if(chargeSplitOpenBtn){
    const t = currentEditableTx();
    if(t){
      state.shareDraft = hasReceivableType(t,'persona') ? draftFromExistingSplit(t) : defaultPersonaSplitDraft(t.id);
      state.splitCollectMode[t.id] = true;
      renderSheet();
    }
    return;
  }
  const addReimbursementRow = e.target.closest('[data-add-reimbursement-row]');
  if(addReimbursementRow){
    const t = currentEditableTx();
    if(t){
      t.porCobrar.push({persona:'', monto:null, pagado:false, tipo:'reembolso', montoRecibido:null, linkedTxId:null});
      if(t.estado!=='por_cobrar'){ t.estado='por_cobrar'; }
      state.splitCollectMode[t.id]=true;
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  const linkPendingBtn = e.target.closest('[data-link-pending]');
  if(linkPendingBtn){
    const idx = parseInt(linkPendingBtn.getAttribute('data-link-pending'),10);
    openLinkFromPending(state.openTxId, idx);
    return;
  }
  const writeOffBtn = e.target.closest('[data-write-off]');
  if(writeOffBtn){
    const idx = parseInt(writeOffBtn.getAttribute('data-write-off'),10);
    if(writeOffReceivable(state.openTxId, idx)){
      toast('Registrada como gasto de este mes');
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  const undoWriteOffBtn = e.target.closest('[data-undo-write-off]');
  if(undoWriteOffBtn){
    const idx = parseInt(undoWriteOffBtn.getAttribute('data-undo-write-off'),10);
    if(deshacerWriteOff(state.openTxId, idx)){
      toast('Volvió a quedar pendiente de cobro');
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  const openLinkIncomeBtn = e.target.closest('[data-open-link-income]');
  if(openLinkIncomeBtn){
    openLinkFromIncome(openLinkIncomeBtn.getAttribute('data-open-link-income'));
    return;
  }
  // "Quitar vínculo" desde la tarjeta simple del detalle del depósito (una sola línea, el caso
  // común de un solo pendiente) -- deshace TODO lo que este depósito hubiera asignado, en
  // cualquier por-cobrar. Deshacer una asignación puntual entre varias (cuando el depósito está
  // repartido) es data-unassign-income, más abajo.
  const unlinkPendingBtn = e.target.closest('[data-unlink-income]');
  if(unlinkPendingBtn){
    const ingresoId = unlinkPendingBtn.getAttribute('data-unlink-income');
    const links = receivablesLinkedFrom(ingresoId);
    links.forEach(l=>removeIncomeAssignment(l.expenseTxId, l.idx, ingresoId));
    if(links.length){
      toast('Vínculo eliminado');
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  // Deshace una asignación puntual (un depósito específico de un por-cobrar que tiene varias) --
  // aparece en la lista de "Pagos ya asignados"/"Ya asignado a", tanto desde el pendiente como
  // desde el depósito.
  const unassignBtn = e.target.closest('[data-unassign-income]');
  if(unassignBtn){
    const [expenseTxId, idxStr, incomeTxId] = unassignBtn.getAttribute('data-unassign-income').split('|');
    if(removeIncomeAssignment(expenseTxId, parseInt(idxStr,10), incomeTxId)){
      toast('Asignación quitada');
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  // Paso 1 -> 2 del flujo de conciliar: elegir el otro lado ya no asigna de una -- solo
  // selecciona y prellena el monto sugerido (lo que quede del pendiente, topado por lo que
  // quede sin asignar del depósito); el monto en sí se confirma con data-link-confirm.
  const selectIncomeBtn = e.target.closest('[data-select-income]');
  if(selectIncomeBtn && state.linkFlow && state.linkFlow.mode==='fromPendiente'){
    const incomeTxId = selectIncomeBtn.getAttribute('data-select-income');
    const incomeTx = getTx(incomeTxId);
    const gastoTx = getTx(state.linkFlow.expenseTxId);
    const p = gastoTx && gastoTx.porCobrar[state.linkFlow.idx];
    if(incomeTx && p){
      state.linkFlow.seleccionado = incomeTxId;
      state.linkFlow.montoDraft = String(defaultAssignAmount(p, incomeTx));
      renderSheet();
    }
    return;
  }
  const selectPendingBtn = e.target.closest('[data-select-pending]');
  if(selectPendingBtn && state.linkFlow && state.linkFlow.mode==='fromIngreso'){
    const [expenseTxId, idxStr] = selectPendingBtn.getAttribute('data-select-pending').split('|');
    const idx = parseInt(idxStr,10);
    const gastoTx = getTx(expenseTxId);
    const p = gastoTx && gastoTx.porCobrar[idx];
    const incomeTx = getTx(state.linkFlow.incomeTxId);
    if(p && incomeTx){
      state.linkFlow.seleccionado = {expenseTxId, idx};
      state.linkFlow.montoDraft = String(defaultAssignAmount(p, incomeTx));
      renderSheet();
    }
    return;
  }
  const linkCancelBtn = e.target.closest('[data-link-cancel]');
  if(linkCancelBtn && state.linkFlow){
    state.linkFlow.seleccionado = null;
    state.linkFlow.montoDraft = '';
    renderSheet();
    return;
  }
  // Confirma el paso 2. montoDraft ya viene actualizado en pesos limpios (sin puntos de miles)
  // por el listener de 'input' de data-link-monto-field, más abajo -- leer directo del DOM acá
  // reinterpretaría el punto de los miles como decimal.
  const linkConfirmBtn = e.target.closest('[data-link-confirm]');
  if(linkConfirmBtn && state.linkFlow && state.linkFlow.seleccionado){
    const monto = parseFloat(state.linkFlow.montoDraft);
    if(!monto || monto<=0){ toast('Ingresa un monto válido'); return; }
    const lf = state.linkFlow;
    const expenseTxId = lf.mode==='fromPendiente' ? lf.expenseTxId : lf.seleccionado.expenseTxId;
    const idx = lf.mode==='fromPendiente' ? lf.idx : lf.seleccionado.idx;
    const incomeTxId = lf.mode==='fromPendiente' ? lf.seleccionado : lf.incomeTxId;
    const reabreId = lf.mode==='fromPendiente' ? expenseTxId : incomeTxId;
    if(assignIncomeToReceivable(expenseTxId, idx, incomeTxId, monto)){
      state.linkFlow = null;
      toast('Asignado');
      openSheet(reabreId);
      renderIfListVisible();
    }
    return;
  }
  const toggleMostrarGastosReembolso = e.target.closest('[data-toggle-mostrar-gastos-reembolso]');
  if(toggleMostrarGastosReembolso && state.linkFlow && state.linkFlow.mode==='fromIngreso'){
    state.linkFlow.mostrarGastos = !state.linkFlow.mostrarGastos;
    renderSheet();
    return;
  }
  const pickGastoReembolsoBtn = e.target.closest('[data-pick-gasto-reembolso]');
  if(pickGastoReembolsoBtn && state.linkFlow && state.linkFlow.mode==='fromIngreso'){
    const gastoTxId = pickGastoReembolsoBtn.getAttribute('data-pick-gasto-reembolso');
    const incomeTxId = state.linkFlow.incomeTxId;
    if(applyUnexpectedReimbursement(gastoTxId, incomeTxId)){
      state.linkFlow = null;
      toast('Reembolso aplicado — el gasto se descontó en su categoría');
      openSheet(incomeTxId);
      renderIfListVisible();
    }
    return;
  }
  const rmChargeRow = e.target.closest('[data-charge-remove]');
  if(rmChargeRow){
    const t = currentEditableTx();
    const idx = parseInt(rmChargeRow.getAttribute('data-charge-remove'),10);
    if(t && t.porCobrar[idx]){
      t.porCobrar.splice(idx,1);
      // pagador/divisionTipo only mean anything while there's still a persona split -- clear
      // them so a brand new "Dividir este gasto" starts fresh instead of inheriting a stale payer.
      if(!t.porCobrar.some(p=>p.tipo==='persona')){ delete t.pagador; delete t.divisionTipo; }
      if(t.porCobrar.length===0){ t.estado = t.categorias.length>0 ? 'confirmado' : 'pendiente'; state.splitCollectMode[t.id]=false; }
      renderSheet(); renderIfListVisible();
    }
    return;
  }

  /* ---------- Split receipt with friends ---------- */
  const openReceiptBtn = e.target.closest('[data-open-receipt]');
  if(openReceiptBtn){ openReceiptFlow(openReceiptBtn.getAttribute('data-open-receipt')); return; }
  const receiptItemRemoveBtn = e.target.closest('[data-receipt-item-remove]');
  if(receiptItemRemoveBtn && state.boleta){
    const idx = parseInt(receiptItemRemoveBtn.getAttribute('data-receipt-item-remove'),10);
    state.boleta.items.splice(idx,1);
    renderSheet();
    return;
  }
  const receiptAddItemBtn = e.target.closest('[data-receipt-add-item]');
  if(receiptAddItemBtn && state.boleta){
    state.boleta.items.push({id: nextReceiptItemId(), nombre:'', monto:0});
    renderSheet();
    return;
  }
  const receiptGotoBtn = e.target.closest('[data-receipt-goto]');
  if(receiptGotoBtn && state.boleta){
    state.boleta.step = receiptGotoBtn.getAttribute('data-receipt-goto');
    renderSheet();
    return;
  }
  const receiptTogglePersonBtn = e.target.closest('[data-receipt-toggle-person]');
  if(receiptTogglePersonBtn && state.boleta){
    const [itemIdStr, persona] = receiptTogglePersonBtn.getAttribute('data-receipt-toggle-person').split('|');
    const itemId = parseInt(itemIdStr,10);
    const asign = state.boleta.asign;
    const list = asign[itemId] || (asign[itemId] = []);
    const pos = list.indexOf(persona);
    if(pos===-1) list.push(persona); else list.splice(pos,1);
    renderSheet();
    return;
  }
  const receiptSaveBtn = e.target.closest('[data-receipt-save]');
  if(receiptSaveBtn && state.boleta){ saveReceipt(); return; }
  const receiptTipUnitBtn = e.target.closest('[data-receipt-tip-unit]');
  if(receiptTipUnitBtn && state.boleta){
    state.boleta.propinaUnit = receiptTipUnitBtn.getAttribute('data-receipt-tip-unit');
    state.boleta.propinaValor = ''; // switching from % to $ (or vice versa) starts at zero to avoid confusing units
    renderSheet();
    return;
  }
  const receiptTipQuickBtn = e.target.closest('[data-receipt-tip-quick]');
  if(receiptTipQuickBtn && state.boleta){
    state.boleta.propinaUnit = '%';
    state.boleta.propinaValor = receiptTipQuickBtn.getAttribute('data-receipt-tip-quick');
    renderSheet();
    return;
  }

  /* ---------- Menu (Phase 4) ---------- */
  const menuOpenBtn = e.target.closest('[data-menu-open]');
  if(menuOpenBtn){
    state.menuSection = menuOpenBtn.getAttribute('data-menu-open');
    navPush({type:'menu-section'});
    try{ history.pushState({}, ''); }catch(err){}
    if(state.menuSection==='importarcorreo' && !state.emailImportLoaded){
      state.emailImportLoading = true;
      renderMenuView();
      loadEmailImportScreen();
      return;
    }
    if(state.menuSection==='reconciliar'){
      limpiarCartolaAbierta();
      loadAvailableStatements();
    }
    if(state.menuSection==='notificaciones' && !state.notifLoaded){
      loadNotifStatus();
      return;
    }
    if(state.menuSection==='historial'){
      // Se recarga cada vez que se entra, no una sola vez: el historial cambia solo (cada
      // guardado puede agregar un snapshot), así que una lista cacheada de hace media hora
      // mostraría menos versiones de las que de verdad hay.
      state.historialLoading = true;
      state.historialMensaje = null;
      state.confirmRestaurarId = null;
      renderMenuView();
      loadHistorialSnapshots().then(function(){ renderMenuView(); });
      return;
    }
    renderMenuView();
    return;
  }
  const rotarTokenBtn = e.target.closest('[data-rotar-token]');
  if(rotarTokenBtn){
    state.confirmRotarToken = true; state.rotarTokenError = null; state.tokenRotado = false;
    renderMenuView();
    return;
  }
  const rotarTokenCancelarBtn = e.target.closest('[data-rotar-token-cancelar]');
  if(rotarTokenCancelarBtn){
    state.confirmRotarToken = false;
    renderMenuView();
    return;
  }
  const rotarTokenConfirmarBtn = e.target.closest('[data-rotar-token-confirmar]');
  if(rotarTokenConfirmarBtn){
    state.rotandoToken = true; state.rotarTokenError = null;
    renderMenuView();
    rotarImportToken().then(function(ok){
      state.rotandoToken = false;
      state.confirmRotarToken = false;
      state.tokenRotado = ok;
      if(!ok) state.rotarTokenError = 'No se pudo cambiar el código. Revisa tu conexión e intenta de nuevo.';
      renderMenuView();
    });
    return;
  }
  const swipeTrashBtn = e.target.closest('[data-swipe-trash]');
  if(swipeTrashBtn){
    openEliminarTx(swipeTrashBtn.getAttribute('data-swipe-trash'));
    return;
  }
  const histRestaurarBtn = e.target.closest('[data-historial-restaurar]');
  if(histRestaurarBtn){
    state.confirmRestaurarId = histRestaurarBtn.getAttribute('data-historial-restaurar');
    state.historialMensaje = null;
    renderMenuView();
    return;
  }
  const histCancelarBtn = e.target.closest('[data-historial-cancelar]');
  if(histCancelarBtn){
    state.confirmRestaurarId = null;
    renderMenuView();
    return;
  }
  const histConfirmarBtn = e.target.closest('[data-historial-confirmar]');
  if(histConfirmarBtn){
    const id = histConfirmarBtn.getAttribute('data-historial-confirmar');
    const sn = (state.historialSnapshots||[]).find(function(x){ return x.id===id; });
    state.historialRestaurando = true;
    renderMenuView();
    restaurarSnapshot(id).then(function(ok){
      state.historialRestaurando = false;
      state.confirmRestaurarId = null;
      if(ok){
        state.historialMensaje = 'Listo: volviste a la versión de '+(sn ? fechaHoraSnapshot(sn.snapshot_at) : 'antes')+'.';
        // La lista queda vieja: restaurar generó un snapshot nuevo (el del estado que había
        // justo antes), que es precisamente el que hace falta para deshacer esto.
        loadHistorialSnapshots().then(function(){ renderMenuView(); render(); });
      } else {
        state.historialError = 'No se pudo restaurar. Revisa tu conexión e intenta de nuevo.';
        renderMenuView();
      }
    });
    return;
  }
  // Vuelve a calcular, para cada línea de la cartola abierta, si ya hay algo en la app que la
  // respalde. Se llama después de cualquier cambio que afecte esa respuesta (hoy: emparejar).
  const refrescarMatchesDeCartola = function(){
    (state.reconciliar.movimientos||[]).forEach(function(m){ m.__match = findSimilarTx(m); });
  };
  // Elegir a mano cuál de mis transacciones es una línea de la cartola. Existe porque el
  // matching difuso no siempre acierta --un comercio que el banco escribe distinto, una fecha
  // corrida, un monto que no se parece-- y la persona sabe cuál es.
  const elegirAbrirBtn = e.target.closest('[data-elegir-calce-abrir]');
  if(elegirAbrirBtn){
    state.reconciliar.eligiendoParaLinea = elegirAbrirBtn.getAttribute('data-elegir-calce-abrir');
    renderMenuView();
    return;
  }
  const elegirCancelarBtn = e.target.closest('[data-elegir-calce-cancelar]');
  if(elegirCancelarBtn){
    state.reconciliar.eligiendoParaLinea = null;
    renderMenuView();
    return;
  }
  const elegirTxBtn = e.target.closest('[data-elegir-calce-tx]');
  if(elegirTxBtn){
    const txId = elegirTxBtn.getAttribute('data-elegir-calce-tx');
    const lineaId = elegirTxBtn.getAttribute('data-elegir-calce-linea');
    const mov = state.reconciliar.movimientos.find(function(m){ return m.fuenteLineaId===lineaId; });
    const tx = getTx(txId);
    if(!mov || !tx){ toast('No encontré esa línea'); return; }
    // Elegido a mano es, por definición, confirmado: se aplica el merge conservador (sin tocar
    // el monto). Si además quiere el monto de la cartola, el botón para eso aparece después, en
    // la fila de "ya están en la app" -- una decisión por vez.
    const res = aplicarMerge(tx, mov, false);
    state.reconciliar.eligiendoParaLinea = null;
    if(!res.ok){ toast('No se pudo emparejar'); return; }
    toast('Emparejada con '+tx.comercio);
    refrescarMatchesDeCartola();
    renderMenuView(); renderIfListVisible();
    return;
  }
  // Emparejar una línea de la cartola con una transacción que ya existe. El merge es
  // conservador por diseño (ver aplicarMerge en reconcile.ts): marca la transacción como
  // respaldada y guarda la línea, sin tocar categoría, nota, origen ni cobros a personas. El
  // monto solo se actualiza si se apretó el botón que lo dice explícitamente.
  const mergeBtn = e.target.closest('[data-reconcile-merge]');
  if(mergeBtn){
    const lineaId = mergeBtn.getAttribute('data-reconcile-merge');
    const txId = mergeBtn.getAttribute('data-merge-tx');
    const conMonto = mergeBtn.hasAttribute('data-merge-monto');
    const mov = state.reconciliar.movimientos.find(function(m){ return m.fuenteLineaId===lineaId; });
    const tx = getTx(txId);
    if(!mov || !tx){ toast('No encontré esa línea'); return; }
    const res = aplicarMerge(tx, mov, conMonto);
    if(!res.ok){ toast('No se pudo emparejar'); return; }
    // El aviso dice lo que de verdad pasó, incluido lo que NO pasó: si había cobros a personas y
    // el monto cambió, esas deudas quedaron como estaban y hay que decirlo, porque es justo lo
    // que la usuaria no puede adivinar mirando la pantalla.
    if(conMonto && res.montoAntes!==res.montoDespues && res.porCobrarTotal>0){
      toast('Emparejada y monto actualizado — lo que te deben no se recalculó');
    } else if(conMonto && res.montoAntes!==res.montoDespues){
      toast('Emparejada y monto actualizado a '+money(res.montoDespues));
    } else {
      toast('Emparejada con la cartola');
    }
    // __match se calcula al parsear la cartola, así que hay que refrescarlo: acaba de cambiar lo
    // que findSimilarTx ve (la transacción ya lleva registrada esta línea). Sin esto la lista de
    // arriba seguía ofreciendo "+ Agregar" para la línea recién emparejada.
    refrescarMatchesDeCartola();
    renderMenuView(); renderIfListVisible();
    return;
  }
  // Las que calzan exacto y no son manuales: se emparejan todas juntas.
  const mergeAutosBtn = e.target.closest('[data-reconcile-merge-autos]');
  if(mergeAutosBtn){
    const diff = buildReconcileDiff(state.reconciliar.movimientos, state.reconciliar.tipo);
    let n = 0;
    diff.mergear.forEach(function(item){
      if(item.requiereConfirmacion) return;
      if(aplicarMerge(item.tx, item.movimiento, false).ok) n++;
    });
    toast(n ? 'Se emparejaron '+n : 'No había ninguna para emparejar sola');
    // __match se calcula al parsear la cartola, así que hay que refrescarlo: acaba de cambiar lo
    // que findSimilarTx ve (la transacción ya lleva registrada esta línea). Sin esto la lista de
    // arriba seguía ofreciendo "+ Agregar" para la línea recién emparejada.
    refrescarMatchesDeCartola();
    renderMenuView(); renderIfListVisible();
    return;
  }
  const notifToggleBtn = e.target.closest('[data-notif-toggle]');
  if(notifToggleBtn){
    if(state.notifSubscribed) disableNotifications(); else enableNotifications();
    return;
  }
  const notifTestBtn = e.target.closest('[data-notif-test]');
  if(notifTestBtn){
    sendTestPush();
    return;
  }
  const menuBackBtn = e.target.closest('[data-menu-back]');
  if(menuBackBtn){ navigateBack(); return; }

  /* ---- Groups (shared expenses) ---- */
  const groupBackBtn = e.target.closest('[data-group-back]');
  if(groupBackBtn){ navigateBack(); return; }
  const groupOpenBtn = e.target.closest('[data-group-open]');
  if(groupOpenBtn){
    state.openGroupId = groupOpenBtn.getAttribute('data-group-open');
    navPush({type:'group-detail'});
    try{ history.pushState({}, ''); }catch(err){}
    renderGroupsView();
    return;
  }
  const groupCreateOpenBtn = e.target.closest('[data-group-create-open]');
  if(groupCreateOpenBtn){
    state.creatingGroup = true; state.groupDraft = {nombre:'', icono:'👥'};
    renderGroupsView();
    return;
  }
  const groupCreateCancelBtn = e.target.closest('[data-group-create-cancel]');
  if(groupCreateCancelBtn){
    state.creatingGroup = false;
    renderGroupsView();
    return;
  }
  const groupDraftIconBtn = e.target.closest('[data-group-draft-icon]');
  if(groupDraftIconBtn){
    state.groupDraft.icono = groupDraftIconBtn.getAttribute('data-group-draft-icon');
    renderGroupsView();
    return;
  }
  const groupCreateConfirmBtn = e.target.closest('[data-group-create-confirm]');
  if(groupCreateConfirmBtn){
    const d = state.groupDraft;
    if(d.nombre.trim()){
      createGroup(d.nombre.trim(), d.icono).then(function(res){
        state.creatingGroup = false;
        if(res.data){
          toast('Grupo "'+res.data.nombre+'" creado');
        } else if(res.paso==='select'){
          // El grupo SÍ se guardó -- solo falló volver a leerlo para mostrarlo de inmediato,
          // así que no se le puede decir "no se pudo crear" (sería falso).
          toast('El grupo se creó, pero no se pudo confirmar en pantalla — revisa la lista o recarga la app.');
        } else {
          toast('No se pudo crear el grupo — ' + (res.error ? res.error.message : 'revisa tu conexión'));
        }
        renderGroupsView();
      });
    }
    return;
  }
  const groupJoinOpenBtn = e.target.closest('[data-group-join-open]');
  if(groupJoinOpenBtn){
    state.joiningGroup = true;
    state.joinDraft = {inviteCode:'', nombre:'', roster:null, loadingRoster:false, errorRoster:null, selectedParticipantId:null, addingNew:false};
    renderGroupsView();
    return;
  }
  const groupJoinCancelBtn = e.target.closest('[data-group-join-cancel]');
  if(groupJoinCancelBtn){
    state.joiningGroup = false;
    renderGroupsView();
    return;
  }
  // Paso 1 -> 2: busca el roster del grupo por su código, antes de decidir quién eres.
  const groupJoinBuscarBtn = e.target.closest('[data-group-join-buscar]');
  if(groupJoinBuscarBtn){
    const d = state.joinDraft;
    if(d.inviteCode.trim()){
      d.loadingRoster = true; d.errorRoster = null;
      renderGroupsView();
      fetchGroupRoster(d.inviteCode.trim()).then(function(res){
        d.loadingRoster = false;
        if(res.ok) d.roster = res.roster;
        else d.errorRoster = res.error ? res.error.message : 'No se pudo buscar el grupo.';
        renderGroupsView();
      });
    }
    return;
  }
  const joinSelectParticipantEl = e.target.closest('[data-join-select-participant]');
  if(joinSelectParticipantEl){
    const d = state.joinDraft;
    d.selectedParticipantId = joinSelectParticipantEl.getAttribute('data-join-select-participant');
    d.addingNew = false;
    renderGroupsView();
    return;
  }
  const joinSelectNuevoEl = e.target.closest('[data-join-select-nuevo]');
  if(joinSelectNuevoEl){
    const d = state.joinDraft;
    d.addingNew = true;
    d.selectedParticipantId = null;
    renderGroupsView();
    return;
  }
  const groupJoinConfirmBtn = e.target.closest('[data-group-join-confirm]');
  if(groupJoinConfirmBtn){
    const d = state.joinDraft;
    if(d.selectedParticipantId){
      // Reclamar un participante YA EXISTENTE -- nunca uno ya reclamado por otra persona (los
      // radios de los ya reclamados están deshabilitados, y el backend lo revisa igual).
      claimParticipant(d.selectedParticipantId, d.roster.grupoId).then(function(res){
        state.joiningGroup = false;
        toast(res.ok ? 'Te uniste al grupo' : 'No se pudo unir — ' + (res.error ? res.error.message : 'revisa el código'));
        renderGroupsView();
      });
    } else if(d.addingNew && d.nombre.trim()){
      joinGroup(d.inviteCode.trim(), d.nombre.trim()).then(function(res){
        state.joiningGroup = false;
        toast(res.ok ? 'Te uniste al grupo' : 'No se pudo unir — ' + (res.error ? res.error.message : 'revisa el código'));
        renderGroupsView();
      });
    }
    return;
  }
  const groupAddParticipantOpenBtn = e.target.closest('[data-group-add-participant-open]');
  if(groupAddParticipantOpenBtn){
    state.addingParticipant = true; state.participantDraft = {nombre:''};
    renderGroupsView();
    return;
  }
  const groupAddParticipantCancelBtn = e.target.closest('[data-group-add-participant-cancel]');
  if(groupAddParticipantCancelBtn){
    state.addingParticipant = false;
    renderGroupsView();
    return;
  }
  const groupAddParticipantConfirmBtn = e.target.closest('[data-group-add-participant-confirm]');
  if(groupAddParticipantConfirmBtn){
    const gid = groupAddParticipantConfirmBtn.getAttribute('data-group-add-participant-confirm');
    const nombre = state.participantDraft.nombre.trim();
    if(nombre){
      addParticipantWithoutAccount(gid, nombre, 'peach').then(function(p){
        state.addingParticipant = false;
        toast(p ? p.nombre+' se agregó al grupo' : 'No se pudo agregar — revisa tu conexión');
        renderGroupsView();
      });
    }
    return;
  }
  // Editar/eliminar un participante sin cuenta (mismo trío ask/cancel/confirm que eliminar un
  // grupo o una transacción -- nunca borra directo).
  const openEditParticipantBtn = e.target.closest('[data-open-edit-participant]');
  if(openEditParticipantBtn){
    const pid = openEditParticipantBtn.getAttribute('data-open-edit-participant');
    const p = GROUP_PARTICIPANTS.find(p=>p.id===pid);
    state.editingParticipantId = pid;
    state.editParticipantDraft = p ? p.nombre : '';
    renderGroupsView();
    return;
  }
  const cancelEditParticipantBtn = e.target.closest('[data-cancel-edit-participant]');
  if(cancelEditParticipantBtn){
    state.editingParticipantId = null;
    renderGroupsView();
    return;
  }
  const saveEditParticipantBtn = e.target.closest('[data-save-edit-participant]');
  if(saveEditParticipantBtn){
    const pid = saveEditParticipantBtn.getAttribute('data-save-edit-participant');
    const nombre = state.editParticipantDraft.trim();
    if(nombre){
      editGroupParticipant(pid, nombre).then(function(res){
        state.editingParticipantId = null;
        toast(res.ok ? 'Nombre actualizado' : 'No se pudo editar — ' + (res.error ? res.error.message : 'revisa tu conexión'));
        renderGroupsView();
      });
    }
    return;
  }
  const askDeleteParticipantBtn = e.target.closest('[data-ask-delete-participant]');
  if(askDeleteParticipantBtn){
    state.confirmDeleteParticipantId = askDeleteParticipantBtn.getAttribute('data-ask-delete-participant');
    renderGroupsView();
    return;
  }
  const cancelDeleteParticipantBtn = e.target.closest('[data-cancel-delete-participant]');
  if(cancelDeleteParticipantBtn){
    state.confirmDeleteParticipantId = null;
    renderGroupsView();
    return;
  }
  const confirmDeleteParticipantBtn = e.target.closest('[data-confirm-delete-participant]');
  if(confirmDeleteParticipantBtn){
    const pid = confirmDeleteParticipantBtn.getAttribute('data-confirm-delete-participant');
    deleteGroupParticipant(pid).then(function(res){
      state.confirmDeleteParticipantId = null;
      toast(res.ok ? 'Participante eliminado' : 'No se pudo eliminar — ' + (res.error ? res.error.message : 'revisa tu conexión'));
      renderGroupsView();
    });
    return;
  }
  // Sub-tabs of a group's detail (Gastos/Balances/Transferencias) -- same simple pattern as
  // data-summary-sub (no drag here, only 3 fixed tabs).
  const groupTabBtn = e.target.closest('[data-group-tab]');
  if(groupTabBtn){
    state.groupDetailTab = groupTabBtn.getAttribute('data-group-tab');
    state.openGroupExpenseId = null; // switching tabs closes any expanded expense detail
    renderGroupsView();
    return;
  }
  // Tab "Gastos": tapping a row expands its inline detail card (.sheet-block.card) right below
  // the feed -- tapping the same row again (or the card's own "Cerrar") collapses it.
  const groupExpenseOpenBtn = e.target.closest('[data-group-expense-open]');
  if(groupExpenseOpenBtn){
    const id = groupExpenseOpenBtn.getAttribute('data-group-expense-open');
    state.openGroupExpenseId = state.openGroupExpenseId===id ? null : id;
    renderGroupsView();
    return;
  }
  const groupExpenseCloseBtn = e.target.closest('[data-group-expense-close]');
  if(groupExpenseCloseBtn){ state.openGroupExpenseId = null; renderGroupsView(); return; }
  // Tab "Balances" -> "Marcar como pagado" on a suggested transfer: registers exactly that
  // transfer (any two participants, not just "me") through the same registerPaidBalance() used
  // by the manual-transfer form below -- one single call path for both.
  const markTransferBtn = e.target.closest('[data-mark-transfer-paid]');
  if(markTransferBtn){
    const [gid, fromId, toId, montoStr] = markTransferBtn.getAttribute('data-mark-transfer-paid').split('|');
    registerPaidBalance(gid, fromId, toId, parseInt(montoStr,10)).then(function(ok){
      toast(ok ? 'Transferencia registrada' : 'No se pudo registrar la transferencia — revisa tu conexión');
      renderGroupsView();
    });
    return;
  }
  // Tab "Transferencias": manual entry (someone paid outside the app) -- same registerPaidBalance().
  const manualTransferOpenBtn = e.target.closest('[data-manual-transfer-open]');
  if(manualTransferOpenBtn){
    const gid = manualTransferOpenBtn.getAttribute('data-manual-transfer-open');
    const participantes = participantsOfGroup(gid);
    state.showManualTransferForm = true;
    state.manualTransferDraft = {
      deId: participantes[0] ? participantes[0].id : null,
      aId: participantes[1] ? participantes[1].id : (participantes[0] ? participantes[0].id : null),
      monto: 0, fecha: todayISO()
    };
    renderGroupsView();
    return;
  }
  const manualTransferCancelBtn = e.target.closest('[data-manual-transfer-cancel]');
  if(manualTransferCancelBtn){ state.showManualTransferForm = false; renderGroupsView(); return; }
  const manualTransferConfirmBtn = e.target.closest('[data-manual-transfer-confirm]');
  if(manualTransferConfirmBtn){
    const gid = manualTransferConfirmBtn.getAttribute('data-manual-transfer-confirm');
    const d = state.manualTransferDraft;
    if(d && d.deId && d.aId && d.deId!==d.aId && d.monto>0){
      registerPaidBalance(gid, d.deId, d.aId, d.monto).then(function(ok){
        state.showManualTransferForm = false;
        toast(ok ? 'Transferencia registrada' : 'No se pudo registrar la transferencia — revisa tu conexión');
        renderGroupsView();
      });
    }
    return;
  }
  const groupCreateExpenseOpenBtn = e.target.closest('[data-group-create-expense-open]');
  if(groupCreateExpenseOpenBtn){
    // Opens the same "new transaction" sheet as the + on Transacciones -- on save,
    // saveDraftTx() sees this flag and instead of closing the sheet leaves the newly created
    // transaction open on its detail, ready to complete the split (see the data-save-draft handler).
    state.createExpenseFromGroupId = groupCreateExpenseOpenBtn.getAttribute('data-group-create-expense-open');
    openNewTxSheet('gasto');
    return;
  }
  const askDeleteGroupBtn = e.target.closest('[data-ask-delete-group]');
  if(askDeleteGroupBtn){ state.confirmDeleteGroupId = askDeleteGroupBtn.getAttribute('data-ask-delete-group'); renderGroupsView(); return; }
  const cancelDeleteGroupBtn = e.target.closest('[data-cancel-delete-group]');
  if(cancelDeleteGroupBtn){ state.confirmDeleteGroupId = null; renderGroupsView(); return; }
  const confirmDeleteGroupBtn = e.target.closest('[data-confirm-delete-group]');
  if(confirmDeleteGroupBtn){
    const gid = confirmDeleteGroupBtn.getAttribute('data-confirm-delete-group');
    deleteGroup(gid).then(function(res){
      state.confirmDeleteGroupId = null;
      if(res.ok){ state.openGroupId = null; toast('Grupo eliminado'); }
      else toast('No se pudo eliminar el grupo — ' + (res.error ? res.error.message : 'revisa tu conexión'));
      renderGroupsView();
    });
    return;
  }
  const shareOpenBtn = e.target.closest('[data-share-open]');
  if(shareOpenBtn){
    const txId = shareOpenBtn.getAttribute('data-share-open');
    const t = getTx(txId);
    // Refinamiento C: si la categoría de esta transacción tiene una regla de grupo guardada,
    // arranca desde ahí (grupo/división/participantes) en vez del default genérico.
    state.shareDraft = t ? shareDraftForTx(t) : defaultShareDraft(txId);
    state.shareDraftSaveAsRule = false;
    renderSheet();
    return;
  }
  const shareCancelBtn = e.target.closest('[data-share-cancel]');
  if(shareCancelBtn){
    state.shareDraft = null;
    renderSheet();
    return;
  }
  // "Editar" un gasto YA compartido con un grupo (renderShareGroupSection) -- reabre el mismo
  // draft/formulario que compartirlo por primera vez, pero seedeado desde el reparto real ya
  // guardado (draftFromExistingGroupSplit), para poder cambiar grupo/división/participantes.
  const shareEditBtn = e.target.closest('[data-share-edit]');
  if(shareEditBtn){
    const t = getTx(shareEditBtn.getAttribute('data-share-edit'));
    if(t) state.shareDraft = draftFromExistingGroupSplit(t);
    state.shareDraftSaveAsRule = false;
    renderSheet();
    return;
  }
  const shareRemoveAskBtn = e.target.closest('[data-share-remove-ask]');
  if(shareRemoveAskBtn){
    state.confirmRemoveShareId = shareRemoveAskBtn.getAttribute('data-share-remove-ask');
    renderSheet();
    return;
  }
  const shareRemoveCancelBtn = e.target.closest('[data-share-remove-cancel]');
  if(shareRemoveCancelBtn){
    state.confirmRemoveShareId = null;
    renderSheet();
    return;
  }
  const shareRemoveConfirmBtn = e.target.closest('[data-share-remove-confirm]');
  if(shareRemoveConfirmBtn){
    const txId = shareRemoveConfirmBtn.getAttribute('data-share-remove-confirm');
    removeSharedTransaction(txId).then(function(ok){
      state.confirmRemoveShareId = null;
      toast(ok ? 'Gasto quitado del grupo' : 'No se pudo quitar — revisa tu conexión');
      renderSheet(); renderIfListVisible();
    });
    return;
  }
  // "+ agregar persona" inside the split draft (no-group only — see shareDraftParticipants):
  // adds a brand new ad-hoc name to the pool AND checks it in, ready for the live preview.
  // Bug real: este handler vivía por error adentro del listener de 'change' (más abajo en este
  // archivo) -- un <button> nunca dispara 'change' al tocarlo, así que nunca hacía nada en
  // absoluto (ni siquiera lo temporal de antes, mucho menos persistir a CONTACTS).
  const shareAddNameBtn = e.target.closest('[data-share-add-name]');
  if(shareAddNameBtn && state.shareDraft){
    const row = shareAddNameBtn.closest('.split-row');
    const input = row ? row.querySelector('[data-share-new-name]') as HTMLInputElement : null;
    const name = input ? input.value.trim() : '';
    if(name){
      const d = state.shareDraft;
      if(!d.extraParticipants.includes(name)) d.extraParticipants.push(name);
      if(!d.participantesIncluidos.includes(name)) d.participantesIncluidos.push(name);
      // Antes esto solo quedaba en el borrador de ESTE reparto puntual -- en el próximo volvía
      // a desaparecer, sin ninguna sensación de haberse "agregado" de verdad. Ahora también
      // queda en CONTACTS (persistido, ver buildFullStateBlob/applyStateBlob en supabase.ts),
      // así que aparece solo la próxima vez que reparta con alguien.
      if(!CONTACTS.includes(name)) CONTACTS.push(name);
      resetCustomValuesOnMembershipChange(d);
      renderSheet();
    }
    return;
  }
  // Editar/quitar una persona de CONTACTS (dividir un gasto SIN grupo) -- mismo trío
  // ask/cancel/confirm que editar/eliminar un participante de grupo (ver arriba), pero acá el
  // "id" de la persona ES su nombre (ver shareDraftParticipants en views/grupos.ts), y quitarla
  // de CONTACTS nunca toca TRANSACTIONS: no borra ningún gasto ya repartido con ella en otro
  // lado, solo deja de ofrecerla por defecto en el próximo reparto.
  const openEditContactBtn = e.target.closest('[data-open-edit-contact]');
  if(openEditContactBtn){
    const name = openEditContactBtn.getAttribute('data-open-edit-contact');
    state.editingContactName = name;
    state.editContactDraft = name;
    renderSheet();
    return;
  }
  const cancelEditContactBtn = e.target.closest('[data-cancel-edit-contact]');
  if(cancelEditContactBtn){
    state.editingContactName = null;
    renderSheet();
    return;
  }
  const saveEditContactBtn = e.target.closest('[data-save-edit-contact]');
  if(saveEditContactBtn){
    const oldName = saveEditContactBtn.getAttribute('data-save-edit-contact');
    const newName = state.editContactDraft.trim();
    if(newName && newName!==oldName){
      if(CONTACTS.includes(newName)){
        toast('Ya existe una persona con ese nombre');
      } else {
        const idx = CONTACTS.indexOf(oldName);
        if(idx!==-1) CONTACTS[idx] = newName;
        if(state.shareDraft){
          const d = state.shareDraft;
          const i2 = d.participantesIncluidos.indexOf(oldName);
          if(i2!==-1) d.participantesIncluidos[i2] = newName;
          if(d.customValues[oldName]!=null){ d.customValues[newName] = d.customValues[oldName]; delete d.customValues[oldName]; }
          const i3 = d.extraParticipants.indexOf(oldName);
          if(i3!==-1) d.extraParticipants[i3] = newName;
          if(d.pagadoPorId===oldName) d.pagadoPorId = newName;
        }
        toast('Nombre actualizado');
      }
    }
    state.editingContactName = null;
    renderSheet();
    return;
  }
  const askDeleteContactBtn = e.target.closest('[data-ask-delete-contact]');
  if(askDeleteContactBtn){
    state.confirmDeleteContactName = askDeleteContactBtn.getAttribute('data-ask-delete-contact');
    renderSheet();
    return;
  }
  const cancelDeleteContactBtn = e.target.closest('[data-cancel-delete-contact]');
  if(cancelDeleteContactBtn){
    state.confirmDeleteContactName = null;
    renderSheet();
    return;
  }
  const confirmDeleteContactBtn = e.target.closest('[data-confirm-delete-contact]');
  if(confirmDeleteContactBtn){
    const name = confirmDeleteContactBtn.getAttribute('data-confirm-delete-contact');
    const idx = CONTACTS.indexOf(name);
    if(idx!==-1) CONTACTS.splice(idx,1);
    if(state.shareDraft){
      const d = state.shareDraft;
      const i2 = d.participantesIncluidos.indexOf(name);
      if(i2!==-1) d.participantesIncluidos.splice(i2,1);
      delete d.customValues[name];
      const i3 = d.extraParticipants.indexOf(name);
      if(i3!==-1) d.extraParticipants.splice(i3,1);
      if(d.pagadoPorId===name) d.pagadoPorId = 'tu';
      resetCustomValuesOnMembershipChange(d);
    }
    state.confirmDeleteContactName = null;
    toast('Quitado de la lista de personas');
    renderSheet();
    return;
  }
  const shareConfirmBtn = e.target.closest('[data-share-confirm]');
  if(shareConfirmBtn){
    const txId = shareConfirmBtn.getAttribute('data-share-confirm');
    const d = state.shareDraft;
    // currentEditableTx() covers both cases this button serves: a real, already-saved
    // transaction (renderShareGroupSection's "Compartir con un grupo", untouched by this fix) and
    // state.draftTx while state.creatingNew is true (the no-group "Dividir este gasto"/"Por cobrar
    // a alguien" split, now reachable pre-save too — see renderQuickActionsBlock in sheet.ts).
    const t = currentEditableTx();
    if(d && t && d.txId===txId && d.pagadoPorId && d.participantesIncluidos.length>0){
      const reparto = computeShareAmounts(t.monto, d);
      const suma = shareAmountsSum(reparto, d.participantesIncluidos);
      if(suma!==t.monto) return; // hard guard -- the confirm button should already be disabled
      // Refinamiento C: "usar siempre esta división para <categoría>" -- guarda/actualiza la
      // regla ANTES de compartir/editar, nunca reescribe ninguna transacción ya guardada (ni
      // siquiera esta: la regla es solo la plantilla para la PRÓXIMA vez que se abra el draft).
      if(d.groupId && state.shareDraftSaveAsRule && t.categorias.length===1){
        GROUP_CATEGORY_RULES[t.categorias[0].cat] = {
          groupId: d.groupId, divisionTipo: d.divisionTipo, pagadoPorId: d.pagadoPorId,
          customValues: Object.assign({}, d.customValues)
        };
      }
      if(d.groupId && t.sharedExpenseId){
        // Editar un gasto YA compartido (grupo/reparto/participantes cambiados desde "Editar") --
        // UPDATE de la fila existente, nunca un INSERT nuevo (eso duplicaría el gasto).
        updateSharedTransaction(txId, d.groupId, d.pagadoPorId, d.divisionTipo, reparto).then(function(ok){
          state.shareDraft = null;
          toast(ok ? 'Cambios guardados' : 'No se pudo guardar — revisa tu conexión');
          render();
        });
      } else if(d.groupId){
        shareExistingTransaction(txId, d.groupId, d.pagadoPorId, d.divisionTipo, reparto).then(function(gasto){
          state.shareDraft = null;
          toast(gasto ? 'Gasto compartido' : 'No se pudo compartir — revisa tu conexión');
          render();
        });
      } else {
        commitPersonaSplit(t, d, reparto);
        state.shareDraft = null;
        toast('Reparto guardado');
        renderSheet(); renderIfListVisible();
      }
    }
    return;
  }

  const addCatBtn = e.target.closest('[data-add-cat]');
  if(addCatBtn){
    state.editingCategoryId = 'nueva';
    state.catDraft = {nombre:'', tipo:'gasto', colorHue:nextCategoryHue(CATEGORIES,'gasto'), colorHueTouched:false, icon:'🏷️', imputaAlMesDeLlegada:false};
    renderMenuView();
    return;
  }
  const editCatBtn = e.target.closest('[data-edit-cat]');
  if(editCatBtn){
    const id = editCatBtn.getAttribute('data-edit-cat');
    const c = CATEGORIES[id];
    state.editingCategoryId = id;
    state.confirmDeleteCatId = null; // a stale "are you sure?" from a different category shouldn't carry over
    state.catDraft = {nombre:c.nombre, tipo:c.tipo, colorHue:c.colorHue, colorHueTouched:true, icon:c.icon, imputaAlMesDeLlegada:!!c.imputaAlMesDeLlegada};
    renderMenuView();
    return;
  }
  const cancelCatEditBtn = e.target.closest('[data-cancel-cat-edit]');
  if(cancelCatEditBtn){ state.editingCategoryId = null; state.confirmDeleteCatId = null; renderMenuView(); return; }
  const catDraftIconBtn = e.target.closest('[data-cat-draft-icon]');
  if(catDraftIconBtn){ state.catDraft.icon = catDraftIconBtn.getAttribute('data-cat-draft-icon'); renderMenuView(); return; }
  const saveCatBtn = e.target.closest('[data-save-cat]');
  if(saveCatBtn){
    const idAttr = saveCatBtn.getAttribute('data-save-cat');
    const d = state.catDraft;
    if(!d.nombre.trim()){ toast('Ponle un nombre a la categoría'); return; }
    if(idAttr==='nueva'){
      const nueva: any = {nombre:d.nombre.trim(), tipo:d.tipo, colorHue:d.colorHue, icon:d.icon};
      if(d.tipo==='ingreso' && d.imputaAlMesDeLlegada) nueva.imputaAlMesDeLlegada = true;
      CATEGORIES['cat_'+Date.now()] = nueva;
      toast('Categoría creada');
    } else {
      CATEGORIES[idAttr].nombre = d.nombre.trim();
      CATEGORIES[idAttr].colorHue = d.colorHue;
      CATEGORIES[idAttr].icon = d.icon;
      // Solo una categoría de ingreso puede imputarse al mes de llegada. Cuando se apaga, la
      // propiedad se borra en vez de quedar en false: así las categorías que nunca lo usaron
      // quedan idénticas a como estaban guardadas.
      if(CATEGORIES[idAttr].tipo==='ingreso' && d.imputaAlMesDeLlegada) CATEGORIES[idAttr].imputaAlMesDeLlegada = true;
      else delete CATEGORIES[idAttr].imputaAlMesDeLlegada;
      // Cambiar esto cambia en qué período cae cada transacción de la categoría: la lista de
      // períodos conocidos puede necesitar uno que antes no existía.
      asegurarPeriodosDeTransacciones();
      toast('Categoría actualizada');
    }
    state.editingCategoryId = null;
    renderMenuView();
    return;
  }
  const saveDiaInicioBtn = e.target.closest('[data-save-dia-inicio]');
  if(saveDiaInicioBtn){
    const raw = state.diaInicioDraft!=='' ? state.diaInicioDraft : String(getDiaInicioPeriodo());
    const n = parseInt(String(raw).replace(/\D/g,''),10);
    if(!(n>=DIA_INICIO_MIN && n<=DIA_INICIO_MAX)){ toast('Pon un día entre '+DIA_INICIO_MIN+' y '+DIA_INICIO_MAX); return; }
    aplicarDiaInicioPeriodo(n);
    state.diaInicioDraft = '';
    toast(n===1 ? 'Listo: el mes vuelve a partir el día 1' : 'Listo: el mes parte el día '+n);
    renderMenuView();
    return;
  }
  const askDeleteCatBtn = e.target.closest('[data-ask-delete-cat]');
  if(askDeleteCatBtn){ state.confirmDeleteCatId = askDeleteCatBtn.getAttribute('data-ask-delete-cat'); renderMenuView(); return; }
  const cancelDeleteCatBtn = e.target.closest('[data-cancel-delete-cat]');
  if(cancelDeleteCatBtn){ state.confirmDeleteCatId = null; renderMenuView(); return; }
  const deleteCatBtn = e.target.closest('[data-confirm-delete-cat]');
  if(deleteCatBtn){
    const id = deleteCatBtn.getAttribute('data-confirm-delete-cat');
    if(isCategoryInUse(id)){ toast('No puedes eliminar una categoría con transacciones'); return; }
    delete CATEGORIES[id];
    delete BUDGETS[id];
    state.editingCategoryId = null;
    state.confirmDeleteCatId = null;
    toast('Categoría eliminada');
    renderMenuView();
    return;
  }

  const addPaymentMethodBtn = e.target.closest('[data-add-payment-method]');
  if(addPaymentMethodBtn){
    state.editingPaymentMethodId = 'nueva';
    state.medioDraft = {nombre:'', corto:'', icon:'card', diaCorte:''};
    renderMenuView();
    return;
  }
  const editPaymentMethodBtn = e.target.closest('[data-edit-payment-method]');
  if(editPaymentMethodBtn){
    const id = editPaymentMethodBtn.getAttribute('data-edit-payment-method');
    const m = PAYMENT_METHODS[id];
    state.editingPaymentMethodId = id;
    state.confirmDeletePaymentMethodId = null; // a stale "are you sure?" from a different medio shouldn't carry over
    state.medioDraft = {nombre:m.nombre, corto:m.corto, icon:m.icon, diaCorte:(m.diaCorte==null?'':String(m.diaCorte))};
    renderMenuView();
    return;
  }
  const cancelPaymentMethodEditBtn = e.target.closest('[data-cancel-payment-method-edit]');
  if(cancelPaymentMethodEditBtn){ state.editingPaymentMethodId = null; state.confirmDeletePaymentMethodId = null; renderMenuView(); return; }
  const paymentMethodDraftIconBtn = e.target.closest('[data-payment-method-draft-icon]');
  if(paymentMethodDraftIconBtn){ state.medioDraft.icon = paymentMethodDraftIconBtn.getAttribute('data-payment-method-draft-icon'); renderMenuView(); return; }
  const savePaymentMethodBtn = e.target.closest('[data-save-payment-method]');
  if(savePaymentMethodBtn){
    const idAttr = savePaymentMethodBtn.getAttribute('data-save-payment-method');
    const d = state.medioDraft;
    if(!d.nombre.trim()){ toast('Ponle un nombre al medio de pago'); return; }
    // El día de corte solo tiene sentido en una tarjeta, y solo entre 1 y 31. Lo que no calce se
    // guarda como "sin corte" en vez de como un número inválido que después haría calcular una
    // ventana absurda.
    const diaCorte = d.icon==='card' ? parseInt(String(d.diaCorte||'').replace(/[^\d]/g,''),10) : NaN;
    const corteValido = !isNaN(diaCorte) && diaCorte>=1 && diaCorte<=31 ? diaCorte : undefined;
    if(idAttr==='nueva'){
      PAYMENT_METHODS['medio_'+Date.now()] = {nombre:d.nombre.trim(), corto:d.corto.trim(), icon:d.icon, diaCorte:corteValido};
      toast('Medio de pago creado');
    } else {
      PAYMENT_METHODS[idAttr].nombre = d.nombre.trim();
      PAYMENT_METHODS[idAttr].corto = d.corto.trim();
      PAYMENT_METHODS[idAttr].icon = d.icon;
      PAYMENT_METHODS[idAttr].diaCorte = corteValido;
      toast('Medio de pago actualizado');
    }
    state.editingPaymentMethodId = null;
    renderMenuView();
    return;
  }
  const askDeletePaymentMethodBtn = e.target.closest('[data-ask-delete-payment-method]');
  if(askDeletePaymentMethodBtn){ state.confirmDeletePaymentMethodId = askDeletePaymentMethodBtn.getAttribute('data-ask-delete-payment-method'); renderMenuView(); return; }
  const cancelDeletePaymentMethodBtn = e.target.closest('[data-cancel-delete-payment-method]');
  if(cancelDeletePaymentMethodBtn){ state.confirmDeletePaymentMethodId = null; renderMenuView(); return; }
  const deletePaymentMethodBtn = e.target.closest('[data-confirm-delete-payment-method]');
  if(deletePaymentMethodBtn){
    const id = deletePaymentMethodBtn.getAttribute('data-confirm-delete-payment-method');
    if(isPaymentMethodInUse(id)){ toast('No puedes eliminar un medio de pago con transacciones'); return; }
    delete PAYMENT_METHODS[id];
    state.editingPaymentMethodId = null;
    state.confirmDeletePaymentMethodId = null;
    toast('Medio de pago eliminado');
    renderMenuView();
    return;
  }

  const askDeleteRuleBtn = e.target.closest('[data-ask-delete-rule]');
  if(askDeleteRuleBtn){ state.confirmDeleteRuleComercio = decodeURIComponent(askDeleteRuleBtn.getAttribute('data-ask-delete-rule')); renderMenuView(); return; }
  const cancelDeleteRuleBtn = e.target.closest('[data-cancel-delete-rule]');
  if(cancelDeleteRuleBtn){ state.confirmDeleteRuleComercio = null; renderMenuView(); return; }
  const deleteRuleBtn = e.target.closest('[data-confirm-delete-rule]');
  if(deleteRuleBtn){
    const comercio = decodeURIComponent(deleteRuleBtn.getAttribute('data-confirm-delete-rule'));
    TRANSACTIONS.forEach(t=>{ if(t.comercio===comercio) t.reglaAuto = false; });
    state.confirmDeleteRuleComercio = null;
    toast('Regla eliminada para '+comercio);
    renderMenuView();
    return;
  }
  // Refinamiento C: eliminar una regla de grupo por categoría -- nunca toca ninguna transacción
  // ya compartida (esas ya tienen su propio snapshot congelado), solo deja de sugerirse la
  // próxima vez que se comparta algo con esa categoría.
  const askDeleteGroupRuleBtn = e.target.closest('[data-ask-delete-group-rule]');
  if(askDeleteGroupRuleBtn){ state.confirmDeleteGroupRuleCatId = askDeleteGroupRuleBtn.getAttribute('data-ask-delete-group-rule'); renderMenuView(); return; }
  const cancelDeleteGroupRuleBtn = e.target.closest('[data-cancel-delete-group-rule]');
  if(cancelDeleteGroupRuleBtn){ state.confirmDeleteGroupRuleCatId = null; renderMenuView(); return; }
  const deleteGroupRuleBtn = e.target.closest('[data-confirm-delete-group-rule]');
  if(deleteGroupRuleBtn){
    const catId = deleteGroupRuleBtn.getAttribute('data-confirm-delete-group-rule');
    delete GROUP_CATEGORY_RULES[catId];
    state.confirmDeleteGroupRuleCatId = null;
    toast('Regla de grupo eliminada');
    renderMenuView();
    return;
  }

  const exportCsvBtn = e.target.closest('[data-export-csv]');
  if(exportCsvBtn){
    downloadFile('pitucas-sin-lucas-transacciones-'+todayISO()+'.csv', buildTransactionsCSV(), 'text/csv;charset=utf-8;');
    toast('CSV descargado');
    return;
  }
  const exportJsonBtn = e.target.closest('[data-export-json]');
  if(exportJsonBtn){
    downloadFile('pitucas-sin-lucas-respaldo-'+todayISO()+'.json', buildBackupJSON(), 'application/json;charset=utf-8;');
    // Queda anotado en el blob (o sea, se guarda y viaja entre dispositivos) para poder
    // recordarte cuando pase demasiado tiempo sin bajar uno -- ver respaldoInfo() en menu.ts.
    setUltimoRespaldo(todayISO());
    toast('Respaldo JSON descargado');
    renderMenuView();
    return;
  }
  const exportGroupBtn = e.target.closest('[data-export-group]');
  if(exportGroupBtn){
    const groupId = exportGroupBtn.getAttribute('data-export-group');
    const g = GROUPS.find(x=>x.id===groupId);
    const buffer = buildGroupExportWorkbookArrayBuffer(groupId);
    downloadFile('pitucas-sin-lucas-grupo-'+(g?g.nombre.replace(/[^a-z0-9]+/gi,'-').toLowerCase():groupId)+'-'+todayISO()+'.xlsx', buffer, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    toast('Info del grupo descargada');
    return;
  }
  const importAgainBtn = e.target.closest('[data-import-again]');
  if(importAgainBtn){ state.importSummary = null; renderMenuView(); return; }

  const reconciliarReset = e.target.closest('[data-reconcile-reset]');
  if(reconciliarReset){
    state.reconciliar = {archivo:null, cargando:false, error:null, tipo:null, movimientos:[], pagosTarjeta:null,
      disponibles: state.reconciliar.disponibles, usandoId:null, passwordDraft:'', errorPassword:null,
      archivoBuffer:null, archivoNombrePendiente:null, eliminarSeleccionados:[]};
    renderMenuView();
    return;
  }
  const reconciliarArchivoAbrir = e.target.closest('[data-reconcile-file-open]');
  if(reconciliarArchivoAbrir){
    tryOpenStatementFile(state.reconciliar.archivoBuffer, state.reconciliar.archivoNombrePendiente, state.reconciliar.passwordDraft);
    return;
  }
  const reconciliarArchivoCancelar = e.target.closest('[data-reconcile-file-cancel]');
  if(reconciliarArchivoCancelar){
    state.reconciliar.archivoBuffer = null;
    state.reconciliar.archivoNombrePendiente = null;
    state.reconciliar.errorPassword = null;
    state.reconciliar.passwordDraft = '';
    renderMenuView();
    return;
  }
  const cartolaUsar = e.target.closest('[data-statement-use]');
  if(cartolaUsar){
    state.reconciliar.usandoId = cartolaUsar.getAttribute('data-statement-use');
    state.reconciliar.passwordDraft = '';
    state.reconciliar.errorPassword = null;
    renderMenuView();
    return;
  }
  const cartolaCancelar = e.target.closest('[data-statement-cancel]');
  if(cartolaCancelar){
    state.reconciliar.usandoId = null;
    state.reconciliar.errorPassword = null;
    renderMenuView();
    return;
  }
  const cartolaAbrir = e.target.closest('[data-statement-open]');
  if(cartolaAbrir){
    useImportedStatement(cartolaAbrir.getAttribute('data-statement-open'), state.reconciliar.passwordDraft);
    return;
  }
  const reconciliarAgregar = e.target.closest('[data-reconcile-add]');
  if(reconciliarAgregar){
    const idx = parseInt(reconciliarAgregar.getAttribute('data-reconcile-add'),10);
    const normales = state.reconciliar.movimientos.filter(function(m){ return m.esEspecial!=='pago_tarjeta' && m.esEspecial!=='pago_recibido'; });
    const m = normales[idx];
    if(m && !m.__match){
      createTxFromMovement(m);
      m.__match = findSimilarTx(m); // now it does match (with the one just created)
      renderMenuView();
      renderIfListVisible();
      toast('Transacción agregada');
    }
    return;
  }
  const reconciliarNoEsGasto = e.target.closest('[data-reconcile-not-expense]');
  if(reconciliarNoEsGasto){
    const idx = parseInt(reconciliarNoEsGasto.getAttribute('data-reconcile-not-expense'),10);
    const normales = state.reconciliar.movimientos.filter(function(m){ return m.esEspecial!=='pago_tarjeta' && m.esEspecial!=='pago_recibido'; });
    const m = normales[idx];
    if(m && !m.__match){
      createTxFromMovement(m, {noEsGasto:true});
      m.__match = findSimilarTx(m);
      renderMenuView();
      renderIfListVisible();
      toast('Agregada como "no es gasto"');
    }
    return;
  }
  const reconciliarAgregarTodo = e.target.closest('[data-reconcile-add-all]');
  if(reconciliarAgregarTodo){
    const normales = state.reconciliar.movimientos.filter(function(m){ return m.esEspecial!=='pago_tarjeta' && m.esEspecial!=='pago_recibido'; });
    let n = 0;
    normales.forEach(function(m){
      if(!m.__match){ createTxFromMovement(m); m.__match = findSimilarTx(m); n++; }
    });
    renderMenuView();
    renderIfListVisible();
    toast(n===1 ? 'Se agregó 1 transacción' : 'Se agregaron '+n+' transacciones');
    return;
  }

  // ---- Automatic reconciliation diff (see reconcile.ts) ----
  const reconciliarDiffAddAltas = e.target.closest('[data-reconcile-diff-add-altas]');
  if(reconciliarDiffAddAltas){
    // Only "alta" confidence items ever get a one-click bulk action -- "media"/"baja" always
    // land in "revisar" instead (see buildReconcileDiff), never auto-actionable in bulk.
    const diff = buildReconcileDiff(state.reconciliar.movimientos, state.reconciliar.tipo);
    const altas = diff.agregar.filter(function(item){ return item.confianza==='alta'; });
    altas.forEach(function(item){
      createTxFromMovement(item.movimiento);
      item.movimiento.__match = findSimilarTx(item.movimiento); // keeps the movement list above in sync too
    });
    renderMenuView();
    renderIfListVisible();
    toast(altas.length===1 ? 'Se agregó 1 transacción' : 'Se agregaron '+altas.length+' transacciones');
    return;
  }
  const reconciliarDiffElimConfirmar = e.target.closest('[data-reconcile-diff-elim-confirmar]');
  if(reconciliarDiffElimConfirmar){
    // Never trust the checkboxes alone: recompute the diff and only ever delete ids that are
    // BOTH checked AND still a genuine eliminarPropuesto candidate right now (origen
    // 'auto-mail'/'auto-cartola' only -- isProtectedOrigin transactions can never reach
    // eliminarPropuesto in the first place, but this stays defense-in-depth against acting on a
    // stale selection after the statement/transactions changed underneath it).
    const diff = buildReconcileDiff(state.reconciliar.movimientos, state.reconciliar.tipo);
    const idsPropuestos = diff.eliminarPropuesto.map(function(item){ return item.tx.id; });
    const aEliminar = state.reconciliar.eliminarSeleccionados.filter(function(id){ return idsPropuestos.indexOf(id)!==-1; });
    if(aEliminar.length){
      setTransactions(TRANSACTIONS.filter(function(t){ return aEliminar.indexOf(t.id)===-1; }));
      state.reconciliar.eliminarSeleccionados = [];
      renderMenuView();
      renderIfListVisible();
      toast(aEliminar.length===1 ? 'Se eliminó 1 transacción' : 'Se eliminaron '+aEliminar.length+' transacciones');
    }
    return;
  }
  const gotoPendingBtn = e.target.closest('[data-goto-pending]');
  if(gotoPendingBtn){
    state.filter = 'pendientes';
    state.tab = 'transacciones';
    render();
    return;
  }

  const toggleDemoBtn = e.target.closest('[data-toggle-demo]');
  if(toggleDemoBtn){
    if(state.demoMode) exitDemoMode(); else enterDemoMode();
    toast(state.demoMode ? 'Modo demo activado' : 'Modo demo desactivado');
    return;
  }
});

phone.addEventListener('change', function(e: any){
  const catDraftHueChange = e.target.closest('[data-cat-draft-hue]');
  if(catDraftHueChange){ renderMenuView(); return; }
  const newPlatformHueChange = e.target.closest('[data-newplatform-hue]');
  if(newPlatformHueChange){ renderInvestmentsView(); return; }
  const sel = e.target.closest('[data-cat-select]');
  if(sel){
    const t = getTx(state.openTxId);
    const idx = parseInt(sel.getAttribute('data-cat-select'),10);
    // Clasificar tu parte de un gasto que registró otra persona no es solo ponerle categoría:
    // además APRENDE el mapeo "su categoría -> la mía", para que el próximo gasto igual de esa
    // persona se clasifique solo (ver classifySharedExpenseFromOthers). Eso vivía únicamente en
    // el handler de la grilla de chips; al pasar a clasificar con este select, sin esta rama el
    // mapeo dejaba de aprenderse en silencio -- la transacción quedaba bien y la próxima igual
    // volvía a llegar sin clasificar, sin ninguna señal de por qué.
    if(t && t.sharedByOthers && sel.value){
      // NO se espera a que termine: classifySharedExpenseFromOthers muta el estado local
      // (categorías, estado, el mapeo aprendido) de forma SÍNCRONA, antes de su primer await, y
      // recién después intenta guardar el mapeo en Supabase. Esperar esa escritura para recién
      // ahí redibujar dejaba la pantalla congelada pidiendo "elige tu categoría" mientras la red
      // colgaba -- en el peor caso varios segundos, y sin conexión hasta que el cliente se
      // rindiera. La transacción YA estaba clasificada; lo único pendiente era el viaje a la red.
      // Si esa escritura falla, la función lo registra y el mapeo local sigue funcionando igual
      // en esta sesión (ver su propio comentario sobre eso).
      classifySharedExpenseFromOthers(t.id, sel.value)
        .catch(function(err){ console.error('Pitucas sin lucas — error clasificando el gasto ajeno:', err); });
      state.categoryEditMode[t.id] = false;
      toast('Clasificada como '+catInfo(sel.value).nombre);
      renderSheet(); renderIfListVisible();
      return;
    }
    if(t){
      const oldCat = t.categorias[idx] ? t.categorias[idx].cat : null;
      const oldMontoRow = t.categorias[idx] ? t.categorias[idx].monto : 0;
      if(sel.value===''){
        // "Sin categoría": if it's the only row, the transaction is left unclassified (the
        // empty row shows again); if there are more rows, this one is removed and its amount
        // is added to the first one remaining — same rule as the row-delete button.
        if(t.categorias[idx]){
          const removedMonto = t.categorias[idx].monto;
          t.categorias.splice(idx,1);
          if(t.categorias[0]) t.categorias[0].monto += removedMonto;
        }
      } else if(t.categorias[idx]){
        t.categorias[idx].cat = sel.value;
      } else {
        t.categorias[idx] = {cat: sel.value, monto: t.monto};
      }
      // See bumpPlatformValueForContribution -- an inversión transaction only ever has one
      // category row (allowSplit is off for it, see renderCategoryRows' caller), so re-picking
      // it here is really "move this money from platform A to platform B" (or take it out
      // entirely for "Sin categoría"), not a genuine split -- shift the row's own amount across
      // whichever platforms actually changed.
      if(t.tipo==='inversion'){
        const newCat = sel.value || null;
        const oldPlatform = platformIdForInvestmentCat(oldCat);
        const newPlatform = platformIdForInvestmentCat(newCat);
        if(oldPlatform!==newPlatform){
          if(oldPlatform) bumpPlatformValueForContribution(oldPlatform, -oldMontoRow);
          if(newPlatform) bumpPlatformValueForContribution(newPlatform, t.monto);
        }
      }
      // Ponerle categoría a una transacción que estaba sin clasificar la deja resuelta: deja de
      // aparecer en Pendientes. Esto también venía solo del handler de los chips -- antes este
      // select nunca era el que clasificaba por primera vez (esa era la grilla), así que no le
      // hacía falta; ahora sí es el único camino.
      if(t.categorias.length>0 && t.estado==='pendiente') t.estado='confirmado';
      renderSheet(); renderIfListVisible();
    }
    return;
  }
  const draftCatSelect = e.target.closest('[data-draft-cat-select]');
  if(draftCatSelect && state.draftTx){
    const val = draftCatSelect.value;
    state.draftTx.categorias = val ? [{cat: val, monto: state.draftTx.monto}] : [];
    renderSheet();
    return;
  }
  const draftMedio = e.target.closest('[data-draft-field="medio"]');
  if(draftMedio && state.draftTx){
    if(draftMedio.value==='__nuevo_medio__'){
      state.addingPaymentMethod = true;
      state.newPaymentMethodDraft = {nombre:'', ultimos4:''};
      renderSheet();
      setTimeout(()=>{ const el=document.querySelector<HTMLElement>('[data-new-payment-method-field="nombre"]'); if(el) el.focus(); }, 50);
      return;
    }
    state.draftTx.medio = draftMedio.value;
    return;
  }
  const txPaymentMethodSelect = e.target.closest('[data-tx-payment-method-select]');
  if(txPaymentMethodSelect){
    const t = getTx(txPaymentMethodSelect.getAttribute('data-tx-payment-method-select'));
    if(t){ t.medio = txPaymentMethodSelect.value; renderIfListVisible(); }
    return;
  }
  const shareGroupSelect = e.target.closest('[data-share-group]');
  if(shareGroupSelect && state.shareDraft){
    state.shareDraft = defaultShareDraft(state.shareDraft.txId, shareGroupSelect.value);
    renderSheet();
    return;
  }
  const sharePagadorSelect = e.target.closest('[data-share-pagador]');
  if(sharePagadorSelect && state.shareDraft){
    state.shareDraft.pagadoPorId = sharePagadorSelect.value;
    renderSheet();
    return;
  }
  const shareSaveAsRuleBox = e.target.closest('[data-share-save-as-rule]');
  if(shareSaveAsRuleBox){
    state.shareDraftSaveAsRule = shareSaveAsRuleBox.checked;
    return; // checkbox propio -- no necesita renderSheet(), su estado ya vive en el checkbox mismo
  }
  const compartirIncluirBox = e.target.closest('[data-share-include]');
  if(compartirIncluirBox && state.shareDraft){
    const pid = compartirIncluirBox.getAttribute('data-share-include');
    const d = state.shareDraft;
    const idx = d.participantesIncluidos.indexOf(pid);
    if(compartirIncluirBox.checked && idx===-1) d.participantesIncluidos.push(pid);
    else if(!compartirIncluirBox.checked && idx!==-1) d.participantesIncluidos.splice(idx,1);
    resetCustomValuesOnMembershipChange(d);
    renderSheet();
    return;
  }
  // Manual transfer form (group detail, tab "Transferencias") -- "de"/"a" selects and the date
  // input change live; the amount field (text, Tricount-style expressions) is handled in the
  // 'input' listener below, same split as the rest of the app's money fields.
  const manualTransferSelect = e.target.closest('[data-manual-transfer-field="deId"], [data-manual-transfer-field="aId"]');
  if(manualTransferSelect && state.manualTransferDraft){
    state.manualTransferDraft[manualTransferSelect.getAttribute('data-manual-transfer-field')] = manualTransferSelect.value;
    renderGroupsView();
    return;
  }
  const manualTransferDate = e.target.closest('[data-manual-transfer-field="fecha"]');
  if(manualTransferDate && state.manualTransferDraft){
    state.manualTransferDraft.fecha = manualTransferDate.value;
    return;
  }

  // Per-item confirmation for "Posibles a eliminar" in the automatic reconciliation diff
  // (see reconcile.ts) -- checking a box only stages it; nothing is deleted until "Eliminar
  // seleccionadas" is pressed too (see the click handler below), never a single click.
  const reconciliarElimCheck = e.target.closest('[data-reconcile-diff-elim-check]');
  if(reconciliarElimCheck){
    const txId = reconciliarElimCheck.getAttribute('data-reconcile-diff-elim-check');
    const sel = state.reconciliar.eliminarSeleccionados;
    const idx = sel.indexOf(txId);
    if(reconciliarElimCheck.checked && idx===-1) sel.push(txId);
    else if(!reconciliarElimCheck.checked && idx!==-1) sel.splice(idx,1);
    renderMenuView();
    return;
  }

  const filterDate = e.target.closest('[data-filter-date]');
  if(filterDate){
    const which = filterDate.getAttribute('data-filter-date');
    if(which==='from') state.advFilters.dateFrom = filterDate.value;
    else state.advFilters.dateTo = filterDate.value;
    return;
  }

  const csvFileInput = e.target.closest('[data-csv-file-input]');
  if(csvFileInput){
    const file = csvFileInput.files && csvFileInput.files[0];
    if(file){
      const reader = new FileReader();
      reader.onload = function(ev){
        const {rows, errors} = parseStatementCSV(String(ev.target.result||''));
        const result = importStatementRows(rows);
        state.importSummary = {archivo: file.name, errores: errors, creadas: result.creadas, conRegla: result.conRegla, pendientes: result.pendientes};
        renderMenuView();
        renderIfListVisible();
        toast(result.creadas+' transacciones importadas');
      };
      reader.readAsText(file, 'UTF-8');
    }
    return;
  }

  const receiptFileInput = e.target.closest('[data-receipt-file-input]');
  if(receiptFileInput && state.boleta){
    const file = receiptFileInput.files && receiptFileInput.files[0];
    if(file){
      state.boleta.step = 'procesando';
      renderSheet();
      leerBoletaConOCR(file).then(function(resultado){
        // la hoja pudo haberse cerrado (o pasado a otro paso) mientras esperábamos al Worker
        if(!state.boleta || state.boleta.step!=='procesando') return;
        if(resultado.error){
          toast(resultado.error);
          state.boleta.step = 'items'; // igual la deja lista para agregar los items a mano
          renderSheet();
          return;
        }
        state.boleta.items = resultado.items.map(function(it){ return {id: nextReceiptItemId(), nombre: it.nombre||'', monto: Math.round(it.monto)||0}; });
        if(resultado.comercio) state.boleta.comercio = resultado.comercio;
        state.boleta.step = 'items';
        renderSheet();
      });
    }
    return;
  }
  const reconcileFileInput = e.target.closest('[data-reconcile-file-input]');
  if(reconcileFileInput){
    const file = reconcileFileInput.files && reconcileFileInput.files[0];
    if(file){
      state.reconciliar.passwordDraft = '';
      const reader = new FileReader();
      reader.onload = function(ev){
        tryOpenStatementFile(ev.target.result, file.name, '');
      };
      state.reconciliar.cargando = true;
      state.reconciliar.error = null;
      renderMenuView();
      reader.readAsArrayBuffer(file);
    }
    return;
  }
});

// Consulta el dólar observado del día de la compra. No bloquea nada: mientras llega se muestra
// "buscando…", y si no hay valor la UI ofrece escribirlo a mano. Que la API no responda no puede
// impedir registrar un gasto.
async function pedirTipoCambio(){
  const d = state.draftTx;
  if(!d || d.moneda!=='USD') return;
  const cacheado = tipoCambioCacheado(d.fecha);
  if(cacheado){ aplicarTipoCambio(d.fecha, cacheado); return; }
  d.tipoCambioCargando = true; renderSheet();
  const fechaPedida = d.fecha;
  const valor = await tipoCambioUSDCLP(fechaPedida);
  if(!state.draftTx || state.draftTx.moneda !== 'USD') return;
  // La fecha pudo cambiar mientras se esperaba. Esta respuesta quedó vieja y no se aplica -- pero
  // igual hay que apagar el "buscando…", porque si no el formulario queda con ese cartel puesto
  // para siempre y sin ofrecer escribir el valor a mano: la persona no puede guardar y no ve por
  // qué. (La consulta de la fecha nueva ya salió por su cuenta, desde el handler de la fecha.)
  state.draftTx.tipoCambioCargando = false;
  if(state.draftTx.fecha !== fechaPedida){ renderSheet(); return; }
  aplicarTipoCambio(fechaPedida, valor);
}
function aplicarTipoCambio(fecha, valor){
  const d = state.draftTx;
  if(!d || d.fecha !== fecha) return;
  d.tipoCambioCargando = false;
  d.tipoCambio = valor || null;
  d.monto = d.tipoCambio ? convertirUSDaCLP(d.montoOriginal||0, d.tipoCambio) : 0;
  if(d.categorias[0]) d.categorias[0].monto = d.monto;
  renderSheet();
}

phone.addEventListener('input', function(e: any){
  const searchInput = e.target.closest('#tx-search-input');
  if(searchInput){
    state.searchQuery = searchInput.value;
    const clearBtn = document.getElementById('tx-search-clear');
    if(clearBtn) clearBtn.hidden = !state.searchQuery;
    renderTxResultsOnly();
    return;
  }
  const amtInput = e.target.closest('[data-cat-amount]');
  if(amtInput){
    const t = getTx(state.openTxId);
    const idx = parseInt(amtInput.getAttribute('data-cat-amount'),10);
    if(t && t.categorias[idx]){
      const unit = state.splitCategoryUnit[t.id] || '$';
      const v = safeEvalExpr(amtInput.value);
      if(v!==null){
        t.categorias[idx].monto = unit==='%' ? Math.round(t.monto * v/100) : Math.round(v);
        const catRowsWrap = amtInput.closest('.cat-rows');
        const remainingEl = catRowsWrap ? catRowsWrap.querySelector('.split-remaining span:last-child') : null;
        if(remainingEl){
          const sum = t.categorias.reduce((s,c)=>s+c.monto,0);
          const diff = t.monto - sum;
          remainingEl.textContent = money(diff);
          remainingEl.className = (Math.abs(diff)<1?'ok':'bad')+' tabular';
        }
      }
    }
    return;
  }
  const cobroAmt = e.target.closest('[data-charge-amount]');
  if(cobroAmt){
    const t = currentEditableTx();
    const idx = parseInt(cobroAmt.getAttribute('data-charge-amount'),10);
    // t.porCobrar[idx] (not just t) -- opening a brand new draft replaces #sheet-content's
    // innerHTML, which synchronously fires 'focusout'/blur on whatever input still had focus
    // from the sheet that just got swapped out (e.g. a reembolso amount field). By the time that
    // stale event's handler runs, currentEditableTx() already resolves to the FRESH draft (with
    // an empty porCobrar), not whatever tx idx was captured for -- t is truthy but t.porCobrar[idx]
    // isn't there anymore.
    if(t && t.porCobrar[idx]){
      const unit = state.splitCollectUnit[t.id] || '$';
      const v = safeEvalExpr(cobroAmt.value);
      if(v!==null){
        t.porCobrar[idx].monto = unit==='%' ? Math.round(t.monto * v/100) : Math.round(v);
        const remainingEl = cobroAmt.closest('.split-block').querySelector('.split-remaining span:last-child');
        if(remainingEl){
          const totalCobro = receivableTotal(t);
          const tuParte = t.monto - totalCobro;
          remainingEl.textContent = money(tuParte);
          remainingEl.className = (tuParte<0?'bad':'ok')+' tabular';
        }
      }
    }
    return;
  }
  // A %/monto value typed into the split draft (see renderSplitDraftForm) — patches just the
  // "total repartido"/error line and the confirm button's disabled state directly in the DOM
  // (same reasoning as data-cat-amount/data-charge-amount above: a full renderSheet() on every
  // keystroke would steal focus mid-typing).
  const shareValueInput = e.target.closest('[data-share-value]');
  if(shareValueInput && state.shareDraft){
    const id = shareValueInput.getAttribute('data-share-value');
    const d = state.shareDraft;
    d.customValues[id] = shareValueInput.value;
    const t = currentEditableTx();
    if(t){
      const reparto = computeShareAmounts(t.monto, d);
      const suma = shareAmountsSum(reparto, d.participantesIncluidos);
      const ok = suma===t.monto && d.participantesIncluidos.length>0;
      const wrap = shareValueInput.closest('.sheet-block');
      if(wrap){
        const remainingEl = wrap.querySelector('.split-remaining span:last-child');
        if(remainingEl){ remainingEl.textContent = money(suma)+' de '+money(t.monto); remainingEl.className = (ok?'ok':'bad')+' tabular'; }
        const errEl = wrap.querySelector('.field-error') as HTMLElement;
        if(errEl){
          const remaining = t.monto - suma;
          errEl.textContent = ok ? '' : (remaining>0 ? 'Faltan '+money(remaining)+' por repartir' : 'Sobran '+money(-remaining)+' por repartir');
          errEl.style.display = ok ? 'none' : '';
        }
        const confirmBtn = wrap.querySelector('[data-share-confirm]') as HTMLButtonElement;
        if(confirmBtn) confirmBtn.disabled = !ok;
        // "Por partes": editing ANY one row's "número de partes" moves the shared denominator, so
        // every row's peso readout has to be repainted, not just the one being typed into.
        if(d.divisionTipo==='iguales'){
          wrap.querySelectorAll('[data-share-computed]').forEach(el=>{
            const pid = el.getAttribute('data-share-computed');
            el.textContent = money(reparto[pid]||0);
          });
        }
      }
    }
    return;
  }
  const cobroName = e.target.closest('[data-charge-name]');
  if(cobroName){
    const t = currentEditableTx();
    const idx = parseInt(cobroName.getAttribute('data-charge-name'),10);
    // Same stale-focusout-during-a-fresh-draft's-render reasoning as data-charge-amount above.
    if(t && t.porCobrar[idx]){ t.porCobrar[idx].persona = cobroName.value; }
    return;
  }
  const boletaItemNombre = e.target.closest('[data-receipt-item-name]');
  if(boletaItemNombre && state.boleta){
    const idx = parseInt(boletaItemNombre.getAttribute('data-receipt-item-name'),10);
    state.boleta.items[idx].nombre = boletaItemNombre.value;
    return;
  }
  const boletaItemMonto = e.target.closest('[data-receipt-item-amount]');
  if(boletaItemMonto && state.boleta){
    const idx = parseInt(boletaItemMonto.getAttribute('data-receipt-item-amount'),10);
    const v = safeEvalMoneyExpr(boletaItemMonto.value);
    if(v!==null){
      state.boleta.items[idx].monto = Math.round(v);
      liveFormatThousands(boletaItemMonto);
      const summaryEl = document.getElementById('boleta-totals-summary');
      if(summaryEl) summaryEl.innerHTML = renderReceiptItemsTotalsSummary();
      const continueBtn = document.querySelector<HTMLButtonElement>('[data-receipt-goto="asignar"]');
      if(continueBtn) continueBtn.disabled = !(state.boleta.items.length>0 && receiptTotal()>0);
    }
    return;
  }
  const receiptTipInput = e.target.closest('[data-receipt-tip-input]');
  if(receiptTipInput && state.boleta){
    state.boleta.propinaValor = receiptTipInput.value;
    const summaryEl = document.getElementById('boleta-totals-summary');
    if(summaryEl) summaryEl.innerHTML = renderReceiptItemsTotalsSummary();
    return;
  }
  // Editing Monto/Fecha/Hora of an already-existing transaction, from the detail view — the
  // data is updated right away and the formatted echo and header are refreshed by hand (without
  // a full renderSheet(), so as not to lose the field's focus while still typing/choosing).
  const txFieldMonto = e.target.closest('[data-tx-field="monto"]');
  if(txFieldMonto){
    const tx = getTx(txFieldMonto.getAttribute('data-tx'));
    if(tx){
      const oldMonto = tx.monto;
      const newMonto = parseInt(txFieldMonto.value.replace(/\D/g,''),10) || 0;
      tx.monto = newMonto;
      // catTotalAmount() -- lo que usan Balance/Presupuesto/Evolución para sus agregados --
      // suma desde tx.categorias[].monto, no desde tx.monto: si no se mantienen sincronizadas
      // acá, el monto nuevo se ve bien en el detalle y en la lista, pero esas otras vistas
      // siguen calculando con el monto viejo. Con una sola categoría (el caso común) se le pone
      // el monto nuevo directo; con varias, se reescala cada una proporcionalmente preservando
      // el reparto (la última absorbe el resto del redondeo para que la suma calce exacto).
      if(tx.categorias.length===1){
        tx.categorias[0].monto = newMonto;
      } else if(tx.categorias.length>1){
        const oldTotal = tx.categorias.reduce((s,c)=>s+c.monto,0);
        if(oldTotal>0){
          let asignado = 0;
          tx.categorias.forEach((c,idx)=>{
            if(idx===tx.categorias.length-1){ c.monto = newMonto - asignado; }
            else { c.monto = Math.round(c.monto/oldTotal*newMonto); asignado += c.monto; }
          });
        }
      }
      // See bumpPlatformValueForContribution -- an inversión transaction always has at most one
      // category (allowSplit is off for it, see renderCategoryRows' caller), so its monto and
      // its single categorias[0].monto are always the same number; the delta between old/new is
      // exactly how much more (or less) landed in whatever platform it's classified to.
      if(tx.tipo==='inversion' && tx.categorias[0] && newMonto!==oldMonto){
        bumpPlatformValueForContribution(platformIdForInvestmentCat(tx.categorias[0].cat), newMonto-oldMonto);
      }
      liveFormatThousands(txFieldMonto);
      const echoEl = txFieldMonto.closest('.edit-amount-row').querySelector('.edit-amount-echo');
      const txt = (tx.tipo==='ingreso'?'+':'')+money(tx.monto);
      if(echoEl) echoEl.textContent = txt;
      const headEl = document.querySelector('.sheet-amount');
      if(headEl) headEl.textContent = txt;
    }
    return;
  }
  const txFieldComercio = e.target.closest('[data-tx-field="comercio"]');
  if(txFieldComercio){
    const tx = getTx(txFieldComercio.getAttribute('data-tx'));
    if(tx){
      tx.comercio = txFieldComercio.value;
      const titleEl = document.getElementById('sheet-title-el');
      if(titleEl) titleEl.textContent = tx.comercio;
    }
    return;
  }
  const txFieldFecha = e.target.closest('[data-tx-field="fecha"]');
  if(txFieldFecha && txFieldFecha.value){
    const tx = getTx(txFieldFecha.getAttribute('data-tx'));
    if(tx){
      tx.fecha = txFieldFecha.value;
      ensureMonthExists(periodoDeTx(tx));
      const hintEl = document.querySelector('.edit-day-hint');
      if(hintEl) hintEl.textContent = dayLabel(tx.fecha);
      const metaEl = document.querySelector('.sheet-top .meta');
      if(metaEl) metaEl.textContent = dayLabel(tx.fecha)+' · '+tx.hora+' · '+paymentMethodInfo(tx.medio).nombre;
    }
    return;
  }
  const txFieldHora = e.target.closest('[data-tx-field="hora"]');
  if(txFieldHora && txFieldHora.value){
    const tx = getTx(txFieldHora.getAttribute('data-tx'));
    if(tx){
      tx.hora = txFieldHora.value;
      const metaEl = document.querySelector('.sheet-top .meta');
      if(metaEl) metaEl.textContent = dayLabel(tx.fecha)+' · '+tx.hora+' · '+paymentMethodInfo(tx.medio).nombre;
    }
    return;
  }
  const txFieldNota = e.target.closest('[data-tx-field="nota"]');
  if(txFieldNota){
    const tx = getTx(txFieldNota.getAttribute('data-tx'));
    if(tx){
      tx.nota = txFieldNota.value;
      const notaEl = document.querySelector<HTMLElement>('.sheet-top [data-note-echo]');
      if(notaEl){ notaEl.textContent = tx.nota; notaEl.style.display = tx.nota ? '' : 'none'; }
    }
    return;
  }
  const newPaymentMethodField = e.target.closest('[data-new-payment-method-field]');
  if(newPaymentMethodField){
    const field = newPaymentMethodField.getAttribute('data-new-payment-method-field');
    if(field==='nombre') state.newPaymentMethodDraft.nombre = newPaymentMethodField.value;
    else if(field==='ultimos4') state.newPaymentMethodDraft.ultimos4 = newPaymentMethodField.value.replace(/\D/g,'').slice(0,4);
    const saveNewBtn = document.querySelector<HTMLButtonElement>('[data-save-new-payment-method]');
    if(saveNewBtn) saveNewBtn.disabled = !state.newPaymentMethodDraft.nombre.trim();
    return;
  }

  const budgetGoalInput = e.target.closest('[data-budget-goal-input]');
  if(budgetGoalInput){
    // stripThousandsMarks() first: liveFormatThousands() below leaves a "." in the field for
    // display, and storing that raw would make the safeEvalExpr() at save time misread it as a
    // decimal point (see stripThousandsMarks()'s own comment in shared-expenses.ts).
    state.budgetDraft.meta = stripThousandsMarks(budgetGoalInput.value);
    liveFormatThousands(budgetGoalInput);
    return;
  }
  const budgetTotalInput = e.target.closest('[data-budget-total-input]');
  if(budgetTotalInput){
    state.budgetTotalDraft = stripThousandsMarks(budgetTotalInput.value);
    liveFormatThousands(budgetTotalInput);
    return;
  }
  const spendingGoalsInput = e.target.closest('[data-spending-goals-input]');
  if(spendingGoalsInput){
    state.spendingGoalsDraft[spendingGoalsInput.getAttribute('data-spending-goals-input')] = spendingGoalsInput.value;
    return;
  }
  const transferInfoInput = e.target.closest('[data-transfer-info-input]');
  if(transferInfoInput){
    state.transferInfoDraft[transferInfoInput.getAttribute('data-transfer-info-input')] = transferInfoInput.value;
    return;
  }
  const statementPasswordInput = e.target.closest('[data-statement-password-input]');
  if(statementPasswordInput){
    state.reconciliar.passwordDraft = statementPasswordInput.value;
    return;
  }
  const goalField = e.target.closest('[data-goal-field]');
  if(goalField){
    const goalFieldName = goalField.getAttribute('data-goal-field');
    const esMonto = goalFieldName==='montoObjetivo' || goalFieldName==='aporteMensualMeta' || goalFieldName==='aportadoInicial';
    // Only the money fields go through stripThousandsMarks() -- the rest (comisión, tasa, etc.)
    // never get liveFormatThousands() applied to them, so their raw value never has a stray "."
    // to strip in the first place, and comisión in particular needs to keep real decimals.
    state.goalDraft[goalFieldName] = esMonto ? stripThousandsMarks(goalField.value) : goalField.value;
    if(esMonto) liveFormatThousands(goalField);
    return;
  }
  const platformField = e.target.closest('[data-platform-field]');
  if(platformField){
    const platformFieldName = platformField.getAttribute('data-platform-field');
    const esValor = platformFieldName==='valor';
    state.platformDraft[platformFieldName] = esValor ? stripThousandsMarks(platformField.value) : platformField.value;
    if(esValor) liveFormatThousands(platformField);
    return;
  }
  const newPlatformField = e.target.closest('[data-newplatform-field]');
  if(newPlatformField){
    const newPlatformFieldName = newPlatformField.getAttribute('data-newplatform-field');
    const esValor = newPlatformFieldName==='valor';
    state.newPlatformDraft[newPlatformFieldName] = esValor ? stripThousandsMarks(newPlatformField.value) : newPlatformField.value;
    if(esValor) liveFormatThousands(newPlatformField);
    return;
  }
  const diaInicioField = e.target.closest('[data-dia-inicio-field]');
  if(diaInicioField){
    state.diaInicioDraft = diaInicioField.value.replace(/\D/g,'');
    return;
  }
  const catDraftImputa = e.target.closest('[data-cat-draft-imputa]');
  if(catDraftImputa){
    state.catDraft.imputaAlMesDeLlegada = !!catDraftImputa.checked;
    return;
  }
  const catDraftField = e.target.closest('[data-cat-draft-field]');
  if(catDraftField){
    state.catDraft[catDraftField.getAttribute('data-cat-draft-field')] = catDraftField.value;
    return;
  }
  const catDraftHue = e.target.closest('[data-cat-draft-hue]');
  if(catDraftHue){
    // Update the swatch preview directly on the DOM instead of a full renderMenuView() on every
    // 'input' tick -- replacing the <input type="range"> node mid-drag (as a re-render would)
    // drops the browser's pointer capture and stops the slider from tracking the drag. The
    // collision warning (which does need a re-render) is refreshed on 'change' instead, once
    // the user lets go -- see the 'change' listener below.
    state.catDraft.colorHue = parseInt(catDraftHue.value, 10);
    state.catDraft.colorHueTouched = true;
    const swatch = catDraftHue.parentElement ? catDraftHue.parentElement.querySelector('.hue-swatch') : null;
    if(swatch){
      const css = categoryFillCss(state.catDraft.colorHue);
      swatch.style.background = css; swatch.style.color = css; swatch.style.borderColor = css;
    }
    return;
  }
  const newPlatformHue = e.target.closest('[data-newplatform-hue]');
  if(newPlatformHue){
    state.newPlatformDraft.colorHue = parseInt(newPlatformHue.value, 10);
    state.newPlatformDraft.colorHueTouched = true;
    const swatch = newPlatformHue.parentElement ? newPlatformHue.parentElement.querySelector('.hue-swatch') : null;
    if(swatch){
      const css = categoryFillCss(state.newPlatformDraft.colorHue);
      swatch.style.background = css; swatch.style.color = css; swatch.style.borderColor = css;
    }
    return;
  }
  const paymentMethodDraftField = e.target.closest('[data-payment-method-draft-field]');
  if(paymentMethodDraftField){
    state.medioDraft[paymentMethodDraftField.getAttribute('data-payment-method-draft-field')] = paymentMethodDraftField.value;
    return;
  }
  const groupDraftField = e.target.closest('[data-group-draft-field]');
  if(groupDraftField){
    state.groupDraft[groupDraftField.getAttribute('data-group-draft-field')] = groupDraftField.value;
    return;
  }
  const joinDraftField = e.target.closest('[data-join-draft-field]');
  if(joinDraftField){
    state.joinDraft[joinDraftField.getAttribute('data-join-draft-field')] = joinDraftField.value;
    return;
  }
  const participantDraftField = e.target.closest('[data-participant-draft-field]');
  if(participantDraftField){
    state.participantDraft[participantDraftField.getAttribute('data-participant-draft-field')] = participantDraftField.value;
    return;
  }
  const editParticipantName = e.target.closest('[data-edit-participant-name]');
  if(editParticipantName){
    state.editParticipantDraft = editParticipantName.value;
    const saveBtn = document.querySelector<HTMLButtonElement>('[data-save-edit-participant]');
    if(saveBtn) saveBtn.disabled = !state.editParticipantDraft.trim();
    return;
  }
  const editContactName = e.target.closest('[data-edit-contact-name]');
  if(editContactName){
    state.editContactDraft = editContactName.value;
    const saveBtn = document.querySelector<HTMLButtonElement>('[data-save-edit-contact]');
    if(saveBtn) saveBtn.disabled = !state.editContactDraft.trim();
    return;
  }
  const linkMontoField = e.target.closest('[data-link-monto-field]');
  if(linkMontoField && state.linkFlow){
    const v = safeEvalMoneyExpr(linkMontoField.value);
    if(v!==null) state.linkFlow.montoDraft = String(v);
    liveFormatThousands(linkMontoField);
    return;
  }
  const manualTransferMonto = e.target.closest('[data-manual-transfer-field="monto"]');
  if(manualTransferMonto && state.manualTransferDraft){
    const v = safeEvalMoneyExpr(manualTransferMonto.value);
    if(v!==null) state.manualTransferDraft.monto = v;
    liveFormatThousands(manualTransferMonto);
    const confirmBtn = document.querySelector<HTMLButtonElement>('[data-manual-transfer-confirm]');
    if(confirmBtn){
      const d = state.manualTransferDraft;
      confirmBtn.disabled = !(d.deId && d.aId && d.deId!==d.aId && d.monto>0);
    }
    return;
  }

  const planBaseInput = e.target.closest('[data-plan-base-input]');
  if(planBaseInput){
    PLANNER.base = parseInt(planBaseInput.value.replace(/\D/g,''),10) || 0;
    liveFormatThousands(planBaseInput);
    updatePlanCompute();
    return;
  }
  const planGoalPctInput = e.target.closest('[data-plan-goal-pct]');
  if(planGoalPctInput){
    const metaId = planGoalPctInput.getAttribute('data-plan-goal-id');
    const v = parseFloat(planGoalPctInput.value.replace(',','.'));
    PLANNER.metaPcts[metaId] = isNaN(v) ? 0 : v;
    updatePlanCompute();
    return;
  }
  const projContributionInput = e.target.closest('[data-proj-contribution-input]');
  if(projContributionInput){
    const raw = projContributionInput.value.trim();
    // Empty = "go back to using your real average" (same rule as leaving the placeholder).
    state.simulatedContribution = raw==='' ? null : (parseInt(raw.replace(/\D/g,''),10) || 0);
    liveFormatThousands(projContributionInput);
    updateProyeccionCompute();
    return;
  }
  const projReturnInput = e.target.closest('[data-proj-return-input]');
  if(projReturnInput){
    const v = parseFloat(projReturnInput.value.replace(',','.'));
    PROJECTION_ASSUMPTIONS.retornoAnual = isNaN(v) ? 0 : v;
    updateProyeccionCompute();
    return;
  }

  const tcTx = e.target.closest('[data-tx-tipocambio]');
  if(tcTx){
    const t = getTx(tcTx.getAttribute('data-tx-tipocambio'));
    if(t && t.montoOriginal){
      const v = parseFloat(String(tcTx.value).replace(/\./g,'').replace(',','.'));
      const tc = (isFinite(v) && v>0) ? v : null;
      t.tipoCambio = tc || undefined;
      // El monto se recalcula desde montoOriginal, NO desde el monto actual: reconvertir sobre
      // un monto ya convertido lo multiplicaría de nuevo cada vez que se corrige el valor.
      t.monto = tc ? convertirUSDaCLP(t.montoOriginal, tc) : 0;
      if(t.categorias[0]) t.categorias[0].monto = t.monto;
      // Llegó sin convertir y ahora tiene un monto real: deja de estar pendiente por ese motivo.
      if(tc && t.estado==='pendiente' && t.categorias.length>0) t.estado='confirmado';
      // El monto de arriba se parcha en vivo, sin re-renderizar, para no perder el foco del
      // campo mientras se escribe (mismo criterio que el monto del borrador en dólares).
      const amtEl = document.querySelector('.sheet-amount');
      if(amtEl) amtEl.textContent = money(t.monto);
      renderIfListVisible();
    }
    return;
  }
  const tcManual = e.target.closest('[data-draft-tipocambio]');
  if(tcManual && state.draftTx){
    // Fallback cuando la API no responde: se acepta el valor a mano y se recalcula igual que si
    // hubiera venido de mindicador. Coma o punto como decimal, porque acá se escribe "965,71".
    const v = parseFloat(String(tcManual.value).replace(/\./g,'').replace(',','.'));
    state.draftTx.tipoCambio = (isFinite(v) && v>0) ? v : null;
    // Se sale del modo "editando" recién al guardar o cerrar: si se saliera acá, el campo
    // desaparecería bajo los dedos mientras se está escribiendo el número.
    state.draftTx.monto = state.draftTx.tipoCambio
      ? convertirUSDaCLP(state.draftTx.montoOriginal||0, state.draftTx.tipoCambio) : 0;
    if(state.draftTx.categorias[0]) state.draftTx.categorias[0].monto = state.draftTx.monto;
    const sb = document.querySelector<HTMLButtonElement>('[data-save-draft]');
    if(sb) sb.disabled = !(state.draftTx.comercio.trim().length>0 && state.draftTx.monto>0);
    return;
  }
  const draftField = e.target.closest('[data-draft-field]');
  if(draftField && state.draftTx){
    const field = draftField.getAttribute('data-draft-field');
    if(field==='comercio'){ state.draftTx.comercio = draftField.value; }
    else if(field==='fecha'){
      state.draftTx.fecha = draftField.value;
      // El dólar observado es distinto cada día: cambiar la fecha invalida el valor que había.
      if(state.draftTx.moneda==='USD'){ state.draftTx.tipoCambio = null; pedirTipoCambio(); }
    }
    else if(field==='monto'){
      const v = safeEvalMoneyExpr(draftField.value);
      if(v!==null){
        // En dólares, lo que se escribe es montoOriginal y monto queda como su conversión: monto
        // está SIEMPRE en pesos, así que todo lo que mire el borrador de acá en adelante (la
        // categoría, dividir el gasto, por cobrar) ya ve pesos sin convertir nada por su cuenta.
        // Sin tipo de cambio todavía, monto queda en 0 y el botón de guardar sigue deshabilitado
        // -- registrar un número en dólares dentro de un campo que se suma como pesos es
        // exactamente el bug que este cambio vino a cerrar.
        if(state.draftTx.moneda==='USD'){
          state.draftTx.montoOriginal = v;
          state.draftTx.monto = state.draftTx.tipoCambio ? convertirUSDaCLP(v, state.draftTx.tipoCambio) : 0;
        } else {
          state.draftTx.monto = v;
        }
        if(state.draftTx.categorias[0]) state.draftTx.categorias[0].monto = state.draftTx.monto;
      }
      liveFormatThousands(draftField);
      // Se reescribe SOLO la línea de conversión, no la hoja entera: un renderSheet() acá recreaba
      // el input en cada tecla y al perder el foco el teléfono cerraba el teclado, así que había
      // que volver a tocar el campo para escribir cada dígito.
      if(state.draftTx.moneda==='USD'){
        const cont = document.querySelector('[data-conversion]');
        if(cont) cont.innerHTML = conversionInnerHtml(state.draftTx);
      }
    }
    const saveBtn = document.querySelector<HTMLButtonElement>('[data-save-draft]');
    if(saveBtn) saveBtn.disabled = !(state.draftTx.comercio.trim().length>0 && state.draftTx.monto>0);
    return;
  }
});

// Normalizes fields with expressions (Tricount-style) when leaving the input,
// so the user sees the final number instead of the expression they typed.
phone.addEventListener('focusout', function(e: any){
  // Monto/Fecha/Nombre de una transacción ya existente se parchan a mano en vivo (ver el
  // listener de 'input' de arriba) para no perder el foco del campo mientras se sigue
  // escribiendo -- pero eso deja el resto de la app (la lista de Transacciones, Balance,
  // Presupuesto, Evolución) con datos viejos hasta el próximo render() completo, que antes no
  // pasaba hasta cambiar de vista a mano. Acá, recién cuando se sale del campo (ya no hay foco
  // que perder), se hace ese render() completo para que todo lo demás se ponga al día solo.
  const txFieldStale = e.target.closest('[data-tx-field="monto"], [data-tx-field="fecha"], [data-tx-field="comercio"]');
  if(txFieldStale){ render(); return; }
  const amtInput = e.target.closest('[data-cat-amount]');
  if(amtInput){
    const t = getTx(state.openTxId);
    const idx = parseInt(amtInput.getAttribute('data-cat-amount'),10);
    if(t && t.categorias[idx]){
      const unit = state.splitCategoryUnit[t.id] || '$';
      const shown = unit==='%' ? (t.categorias[idx].monto/t.monto)*100 : t.categorias[idx].monto;
      amtInput.value = formatEditableNumber(shown);
    }
    return;
  }
  const cobroAmt = e.target.closest('[data-charge-amount]');
  if(cobroAmt){
    const t = currentEditableTx();
    const idx = parseInt(cobroAmt.getAttribute('data-charge-amount'),10);
    // Same stale-focusout-during-a-fresh-draft's-render reasoning as the 'input' listener above.
    if(t && t.porCobrar[idx] && t.porCobrar[idx].monto!=null){
      const unit = state.splitCollectUnit[t.id] || '$';
      const shown = unit==='%' ? (t.porCobrar[idx].monto/t.monto)*100 : t.porCobrar[idx].monto;
      cobroAmt.value = formatEditableNumber(shown);
    }
    return;
  }
  const draftMonto = e.target.closest('[data-draft-field="monto"]');
  if(draftMonto && state.draftTx){ draftMonto.value = state.draftTx.monto ? formatEditableNumber(state.draftTx.monto) : ''; return; }

  const boletaItemMontoOut = e.target.closest('[data-receipt-item-amount]');
  if(boletaItemMontoOut && state.boleta){
    const idx = parseInt(boletaItemMontoOut.getAttribute('data-receipt-item-amount'),10);
    const item = state.boleta.items[idx];
    if(item) boletaItemMontoOut.value = formatEditableNumber(item.monto);
    return;
  }

  const planBaseInput = e.target.closest('[data-plan-base-input]');
  if(planBaseInput){ planBaseInput.value = moneyPlain(PLANNER.base); return; }

  const boletaPropinaInputOut = e.target.closest('[data-receipt-tip-input]');
  if(boletaPropinaInputOut && state.boleta && state.boleta.propinaValor!==''){
    const v = safeEvalExpr(String(state.boleta.propinaValor));
    if(v!=null) boletaPropinaInputOut.value = state.boleta.propinaUnit==='%' ? String(v) : formatEditableNumber(v);
    return;
  }
});

document.addEventListener('keydown', function(e: any){
  if(e.key==='Escape' && (state.openTxId || state.creatingNew || state.filterSheetOpen || state.linkFlow || state.boleta)) closeSheet();
});

// Prevents the browser from auto-scrolling the sheet when a button gets focus
// (that was causing the annoying jump when tapping actions inside the sheet).
phone.addEventListener('mousedown', function(e: any){
  const btn = e.target.closest('button');
  if(btn) e.preventDefault();
});

/* ---------- reorder Resumen sub-tabs with drag and drop ---------- */
// Works with both mouse and touch (Pointer Events unifies both). A small movement
// still counts as a normal tap (handled by the usual click); it only switches to "drag" if
// the finger/mouse moves past a threshold, and from there we reorder live while
// dragging, without touching the rest of the view (#resumen-content stays intact).
export const SUBTAB_DRAG_THRESHOLD = 6;
phone.addEventListener('pointerdown', function(e: any){
  if(e.button!=null && e.button!==0) return;
  const pill = e.target.closest('[data-summary-sub]');
  const container = document.getElementById('resumen-subtabs');
  if(!pill || !container) return;
  setSubtabDrag({
    id: pill.getAttribute('data-summary-sub'),
    pointerId: e.pointerId,
    startX: e.clientX,
    dragging: false,
    container
  });
});
phone.addEventListener('pointermove', function(e: any){
  if(!subtabDrag || e.pointerId!==subtabDrag.pointerId) return;
  if(!subtabDrag.dragging){
    if(Math.abs(e.clientX - subtabDrag.startX) < SUBTAB_DRAG_THRESHOLD) return;
    subtabDrag.dragging = true;
    state.subtabDragId = subtabDrag.id;
    try{ subtabDrag.container.setPointerCapture(e.pointerId); }catch(err){}
    subtabDrag.container.innerHTML = renderSummarySubtabsInner();
  }
  e.preventDefault();
  const hovered = document.elementFromPoint(e.clientX, e.clientY);
  const hoveredPill = hovered && hovered.closest && hovered.closest('[data-summary-sub]');
  if(!hoveredPill) return;
  const hoveredId = hoveredPill.getAttribute('data-summary-sub');
  if(hoveredId===subtabDrag.id) return;
  const order = state.summarySubOrder;
  const from = order.indexOf(subtabDrag.id);
  const to = order.indexOf(hoveredId);
  if(from===-1 || to===-1) return;
  order.splice(from,1);
  order.splice(to,0,subtabDrag.id);
  subtabDrag.container.innerHTML = renderSummarySubtabsInner();
});
export function endSubtabDrag(e){
  if(!subtabDrag || e.pointerId!==subtabDrag.pointerId) return;
  const wasDragging = subtabDrag.dragging;
  const container = subtabDrag.container;
  try{ container.releasePointerCapture(e.pointerId); }catch(err){}
  setSubtabDrag(null);
  state.subtabDragId = null;
  if(wasDragging){
    // The click (if the browser ends up firing it) happens synchronously right after
    // pointerup/mouseup within the same gesture — 0ms is enough to let it through
    // without risking blocking a real, later tap from the user.
    setSuppressNextSubtabClick(true);
    setTimeout(function(){ setSuppressNextSubtabClick(false); }, 0);
    container.innerHTML = renderSummarySubtabsInner();
  }
}
phone.addEventListener('pointerup', endSubtabDrag);
phone.addEventListener('pointercancel', endSubtabDrag);

/* ---------- deslizar una fila de Transacciones para eliminarla ----------
   El gesto NO borra: abre la misma confirmación que el botón del detalle (state.confirmDeleteTxId),
   y recién el "Sí, eliminar" borra. Un gesto que borra solo es demasiado fácil de disparar sin
   querer justo en la pantalla donde se hace scroll todo el tiempo.

   Dos cosas lo mantienen fuera del camino de los otros gestos:
    · solo cuenta el arrastre hacia la IZQUIERDA; el edge-swipe-back va hacia la derecha.
    · tiene que ser claramente horizontal (más X que Y) y pasar un umbral, así que un scroll
      vertical normal nunca lo dispara. */
const ROW_SWIPE_THRESHOLD_PX = 55;
// Se consume en el próximo click sobre una fila, y solo uno: ver la nota en el handler de
// [data-tx] sobre por qué el gesto genera un click que hay que ignorar.
let suppressRowSwipeClick = false;
let rowSwipe: { pointerId:number, startX:number, startY:number, txId:string, armado:boolean } | null = null;

phone.addEventListener('pointerdown', function(e: any){
  if(state.openTxId || state.deleteSheet) return;   // ya hay una hoja abierta
  const row = e.target.closest ? e.target.closest('.tx-item[data-tx]') : null;
  if(!row) return;
  rowSwipe = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY,
               txId: row.getAttribute('data-tx'), armado: false };
}, {passive:true});

phone.addEventListener('pointermove', function(e: any){
  if(!rowSwipe || e.pointerId!==rowSwipe.pointerId || rowSwipe.armado) return;
  const dx = e.clientX - rowSwipe.startX;
  const dy = e.clientY - rowSwipe.startY;
  // Hacia la izquierda, claramente horizontal, y pasado el umbral.
  if(dx > -ROW_SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return;
  rowSwipe.armado = true;
  suppressRowSwipeClick = true;
  // El gesto solo CORRE la fila para dejar ver el basurero. La pregunta la hace el pop-up, y
  // solo si se toca ese basurero -- dos pasos, porque deslizar sin querer en una lista con
  // scroll es fácil y borrar no se deshace.
  state.swipedTxId = rowSwipe.txId;
  renderIfListVisible();
}, {passive:true});

phone.addEventListener('pointerup', function(e: any){
  if(rowSwipe && e.pointerId===rowSwipe.pointerId) rowSwipe = null;
}, {passive:true});
phone.addEventListener('pointercancel', function(e: any){
  if(rowSwipe && e.pointerId===rowSwipe.pointerId) rowSwipe = null;
}, {passive:true});

/* ---------- edge-swipe-back: drag left-to-right starting from a thin strip on the left edge
   pops the nav stack, same as the back arrow. Scoped to that edge strip (never the whole
   screen) so it never steals a horizontal scroller (the donut, a carousel) that happens to
   start further in -- and skipped entirely while a sheet is open (its own drag-to-dismiss,
   right below, owns that territory instead; the tab bar/underlying screen aren't reachable
   under an open sheet anyway). ---------- */
const EDGE_ZONE_PX = 24;
const EDGE_SWIPE_THRESHOLD_PX = 80;
const EDGE_SWIPE_VELOCITY_PXMS = 0.5;
let edgeSwipe: { pointerId:number, startX:number, startY:number, startTime:number, dragging:boolean, rejected:boolean } | null = null;

phone.addEventListener('pointerdown', function(e: any){
  if(e.button!=null && e.button!==0) return;
  if(edgeSwipe || sheetDrag) return;
  if(overlayEl().classList.contains('open')) return;
  if(navDepth()===0) return; // nothing to go back to -- don't even start tracking
  if(e.clientX > EDGE_ZONE_PX) return;
  edgeSwipe = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, startTime: Date.now(), dragging:false, rejected:false };
});
phone.addEventListener('pointermove', function(e: any){
  if(!edgeSwipe || e.pointerId!==edgeSwipe.pointerId || edgeSwipe.rejected) return;
  const dx = e.clientX - edgeSwipe.startX;
  const dy = e.clientY - edgeSwipe.startY;
  if(!edgeSwipe.dragging){
    if(Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    // Direction lock: a mostly-vertical move (or a right-to-left one) near the edge was a
    // normal scroll/tap, not a back gesture -- release it and never touch it again this drag.
    if(Math.abs(dy) >= Math.abs(dx) || dx <= 0){ edgeSwipe.rejected = true; return; }
    edgeSwipe.dragging = true;
    try{ phone.setPointerCapture(e.pointerId); }catch(err){}
    const frame = navPeek();
    const peekEl = document.getElementById('view-root-peek');
    if(frame && peekEl){
      const html = capturePeekHTML(frame);
      if(html!=null){ peekEl.innerHTML = html; peekEl.hidden = false; }
    }
    const rootEl = document.getElementById('view-root');
    if(rootEl) rootEl.style.transition = 'none';
  }
  e.preventDefault();
  const rootEl = document.getElementById('view-root');
  if(rootEl) rootEl.style.transform = 'translateX('+Math.max(0, Math.min(dx, window.innerWidth))+'px)';
});
function endEdgeSwipe(e: any){
  if(!edgeSwipe || e.pointerId!==edgeSwipe.pointerId) return;
  const wasDragging = edgeSwipe.dragging;
  const dx = e.clientX - edgeSwipe.startX;
  const velocity = dx / Math.max(1, Date.now() - edgeSwipe.startTime);
  try{ phone.releasePointerCapture(e.pointerId); }catch(err){}
  edgeSwipe = null;
  if(!wasDragging) return;
  const rootEl = document.getElementById('view-root');
  const peekEl = document.getElementById('view-root-peek');
  if(!rootEl) return;
  rootEl.style.transition = '';
  if(dx > EDGE_SWIPE_THRESHOLD_PX || velocity > EDGE_SWIPE_VELOCITY_PXMS){
    rootEl.style.transform = 'translateX(100%)';
    setTimeout(function(){
      navigateBack();
      rootEl.style.transform = '';
      if(peekEl){ peekEl.hidden = true; peekEl.innerHTML = ''; }
    }, 220);
  } else {
    rootEl.style.transform = '';
    setTimeout(function(){ if(peekEl){ peekEl.hidden = true; peekEl.innerHTML = ''; } }, 220);
  }
}
phone.addEventListener('pointerup', endEdgeSwipe);
phone.addEventListener('pointercancel', endEdgeSwipe);

/* ---------- sheet drag-to-dismiss: the grabber always starts it; the content area only when
   it's scrolled all the way to the top (otherwise this would fight the sheet's own internal
   scroll). Follows the finger live via an inline transform (transition disabled while dragging,
   restored on release), then either snaps back or finishes closing based on distance/speed. The
   backdrop's own click-to-close (see the click handler above) is untouched by any of this. ---- */
const SHEET_DISMISS_THRESHOLD_PX = 120;
const SHEET_DISMISS_VELOCITY_PXMS = 0.6;
let sheetDrag: { pointerId:number, startY:number, startTime:number, dragging:boolean } | null = null;

phone.addEventListener('pointerdown', function(e: any){
  if(e.button!=null && e.button!==0) return;
  if(sheetDrag || edgeSwipe) return;
  if(!overlayEl().classList.contains('open')) return;
  const onHandle = !!e.target.closest('.sheet-handle');
  const contentEl = document.getElementById('sheet-content');
  const onContentAtTop = !onHandle && !!e.target.closest('#sheet-content') && !!contentEl && contentEl.scrollTop<=0;
  if(!onHandle && !onContentAtTop) return;
  sheetDrag = { pointerId: e.pointerId, startY: e.clientY, startTime: Date.now(), dragging:false };
});
phone.addEventListener('pointermove', function(e: any){
  if(!sheetDrag || e.pointerId!==sheetDrag.pointerId) return;
  const dy = e.clientY - sheetDrag.startY;
  if(!sheetDrag.dragging){
    if(dy < 8) return; // small/negative movement -- not a committed downward drag yet
    sheetDrag.dragging = true;
    try{ phone.setPointerCapture(e.pointerId); }catch(err){}
    const sheetEl = document.getElementById('sheet');
    if(sheetEl) sheetEl.style.transition = 'none';
  }
  e.preventDefault();
  const sheetEl = document.getElementById('sheet');
  if(sheetEl) sheetEl.style.transform = 'translateY('+Math.max(0, dy)+'px)';
});
function endSheetDrag(e: any){
  if(!sheetDrag || e.pointerId!==sheetDrag.pointerId) return;
  const wasDragging = sheetDrag.dragging;
  const dy = e.clientY - sheetDrag.startY;
  const velocity = dy / Math.max(1, Date.now() - sheetDrag.startTime);
  try{ phone.releasePointerCapture(e.pointerId); }catch(err){}
  sheetDrag = null;
  if(!wasDragging) return;
  const sheetEl = document.getElementById('sheet');
  if(!sheetEl) return;
  sheetEl.style.transition = '';
  if(dy > SHEET_DISMISS_THRESHOLD_PX || velocity > SHEET_DISMISS_VELOCITY_PXMS){
    const sheetHeight = sheetEl.getBoundingClientRect().height || window.innerHeight;
    sheetEl.style.transform = 'translateY('+sheetHeight+'px)';
    setTimeout(function(){ closeSheet(); renderSheet(); }, 260);
  } else {
    sheetEl.style.transform = '';
  }
}
phone.addEventListener('pointerup', endSheetDrag);
phone.addEventListener('pointercancel', endSheetDrag);

/* ---------- "OS back" -- mainly Android (hardware/gesture back) or a plain browser tab; iOS
   standalone has no such control at all, which is the whole reason the edge-swipe gesture above
   exists. Every nav-stack push also pushes a lightweight history entry (no URL change, just a
   marker) so the platform's own back control has something to fire a popstate against; popstate
   always calls the exact same navigateBack() the arrow/gesture use, so all three stay identical.
   Manual pops (arrow tap, edge-swipe) never call history.back() themselves -- the harmless
   result is a few unconsumed history entries after several manual backs, silently absorbed as
   no-op popstates the next time the OS control is actually used. ---------- */
try{ history.pushState({navRoot:true}, ''); }catch(err){}
window.addEventListener('popstate', function(){ navigateBack(); });

export function overlayEl(){ return document.getElementById('sheet-overlay'); }

export function renderIfListVisible(){
  if(state.tab==='transacciones') renderTransactionsView();
  else if(state.tab==='resumen') renderSummarySubContent();
}
