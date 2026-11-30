import { periodoDeTx } from './periodo';
import { esc } from './esc';
import { allCollected, catInfo, dayLabel, incomeNatureOf, netIncomeTx, paymentMethodInfo, pendingEffectiveAmount, pendingLinkedTo, allPendingReceivables, receivableTotal, hasReceivableType, receivableAssignedTotal, incomeAssignedTotal, receivablesLinkedFrom, receivableEstado } from './helpers';
import { navPopIfTop, navPush } from './nav';
import { categoryColorVars } from './category-colors';
import { ICONS, catIconMarkup } from './icons';
import { render } from './render';
import { ensureMonthExists, safeEvalExpr } from './shared-expenses';
import { CATEGORIES, CONTACTS, GROUPS, INVESTMENT_GOALS, PAYMENT_METHODS, TRANSACTIONS, money, moneyPlainMasked, state, todayISO, MONTH_LABEL, notaCategoria, setNotaCategoria} from './state';
import { boletaWorkerConfigured } from './supabase';
import { ReceivableItem, Transaction } from './types';
import { toast } from './ui/toasts';
import { renderShareGroupSection, renderSplitDraftForm } from './views/grupos';
import { SHARED_EXPENSE_PAYMENT_METHOD_ID } from './views/menu';
import { bumpPlatformValueForContribution, goalCapablePlatformIds, investmentCatOptions, isPlatformArchived, platformIdForInvestmentCat, platformIds } from './views/inversiones';
import { advFilterCount, PERSONAL_GROUP_ID } from './views/transacciones';
/* ===================== DETAIL SHEET ===================== */
export function getTx(id){ return TRANSACTIONS.find(t=>t.id===id); }

// Sentinel id given to state.draftTx (see openNewTxSheet) so every t.id-keyed thing this
// feature already relied on for a SAVED transaction (state.splitCollectMode/splitCollectUnit,
// state.shareDraft.txId, the data-tx/data-share-confirm/data-charge-split-open attributes
// rendered into the sheet's HTML) keeps working unchanged for the in-progress draft too, with
// zero special-casing per call site -- the draft just behaves like "a transaction whose id is
// '__draft__'" for all of these, even though it never goes into TRANSACTIONS.
export const DRAFT_TX_ID = '__draft__';

// The single "transaction being edited right now" that Acciones rápidas/Cobros y reembolsos
// pendientes (and the "Dividir este gasto" split-draft they can open, for the no-group case)
// operate on -- a real, already-saved Transaction most of the time, or state.draftTx while
// state.creatingNew is true (the NEW-transaction sheet, before "Guardar transacción" is ever
// pressed). Every handler in events.ts for this family of interactions resolves its target
// through this helper instead of getTx(id) directly, so the exact same code serves both cases:
// there's only ever one sheet open at a time, so unlike saved transactions (which need a real id
// to disambiguate one row from another in a list), nothing here needs to know an id at all.
export function currentEditableTx(){
  return state.creatingNew ? state.draftTx : (state.openTxId ? getTx(state.openTxId) : null);
}

export function segmentedHtml(name, options, value, disabled?){
  return '<div class="segmented" data-seg="'+name+'">'+options.map(o=>
    '<button data-seg-val="'+o.id+'" class="'+(value===o.id?'active':'')+'" '+(disabled?'disabled':'')+'>'+esc(o.label)+'</button>'
  ).join('')+'</div>';
}

// Category rows are always editable (select + amount/％ + delete), with the $/％
// switch above and "Add category" always visible — so you classify or split without
// first having to enter a separate "edit mode". `allowSplit` is turned off for investments
// (there the platform is a single one, not something split across several).
// isInvest transactions offer each of their platforms' Goals + "General" bucket options
// (investmentCatOptions) instead of the plain CATEGORIES list -- see the note on
// INVESTMENT_GOALS in state.ts. renderInvestGoalEmptyState() is shown instead of this whole
// block when there isn't a single goal to offer yet (see renderSheetContent).
function investOrPlainOptions(tipo, selectedCat){
  if(tipo==='inversion') return investmentCatOptions(selectedCat).map(o=>({value:o.value, label:o.label}));
  return Object.keys(CATEGORIES).filter(k=>CATEGORIES[k].tipo===tipo).map(k=>{
    const icon = CATEGORIES[k].icon;
    const label = (ICONS[icon]===undefined ? icon+' ' : '')+CATEGORIES[k].nombre;
    return {value:k, label};
  });
}
export function renderCategoryRows(t, allowSplit){
  const unit = allowSplit ? (state.splitCategoryUnit[t.id] || '$') : '$';
  const list = t.categorias.length ? t.categorias : [{cat:'', monto:t.monto}];
  const rows = list.map((c,idx)=>{
    const ci = c.cat ? catInfo(c.cat) : null;
    const opts = '<option value="">Sin categoría</option>'+investOrPlainOptions(t.tipo, c.cat).map(o=>
      '<option value="'+o.value+'" '+(c.cat===o.value?'selected':'')+'>'+esc(o.label)+'</option>'
    ).join('');
    const shown = unit==='%' ? (t.monto ? Math.round((c.monto/t.monto)*1000)/10 : 0) : c.monto;
    return '<div class="split-row" data-cat-row="'+idx+'">'+
      '<span class="cat-row-icon" style="'+categoryColorVars(ci)+'">'+(ci?catIconMarkup(ci.icon):ICONS.more)+'</span>'+
      '<select data-cat-select="'+idx+'">'+opts+'</select>'+
      '<span class="num-wrap"><input type="text" inputmode="decimal" data-cat-amount="'+idx+'" value="'+shown+'">'+
      '<span>'+unit+'</span></span>'+
      (list.length>1 && allowSplit ? '<button class="rm-btn" data-cat-remove="'+idx+'">'+ICONS.trash+'</button>' : '')+
    '</div>';
  }).join('');
  if(!allowSplit) return '<div class="cat-rows">'+rows+'</div>';
  const sum = t.categorias.reduce((s,c)=>s+c.monto,0);
  const diff = t.monto - sum;
  const ok = Math.abs(diff) < 1;
  return '<div class="cat-rows">'+
    '<div class="split-mode-row"><span class="muted" style="font-size:12.5px;">Repartir el monto total</span>'+
      '<div class="mini-toggle"><button data-catunit="$" class="'+(unit==='$'?'active':'')+'">$</button><button data-catunit="%" class="'+(unit==='%'?'active':'')+'">%</button></div>'+
    '</div>'+
    rows+
    '<button class="split-add" data-add-cat-row="'+t.id+'">'+ICONS.plus+' Agregar categoría</button>'+
    (t.categorias.length>0 ? '<div class="split-remaining"><span>Por asignar</span><span class="'+(ok?'ok':'bad')+' tabular">'+money(diff)+'</span></div>' : '')+
  '</div>';
}

// Committed persona rows once a split already exists: same per-person settlement UI as before
// this feature (paid checkbox, masked amount, link-a-deposit, write-off, remove) — none of that
// is touched, it's the "manage an already-agreed split" concern, distinct from "create/edit the
// split", which now goes entirely through renderSplitDraftForm (views/grupos.ts). The only new
// thing here is a fixed (non-editable) label per row instead of a free-typed name/amount, since
// renaming or re-amounting now happens by reopening the draft ("Editar reparto") rather than
// inline — that's what makes the "sum must match the total, always" rule actually enforceable.
function renderPersonaSettlementRows(t){
  // "Link to an incoming deposit" and "write off" both assume this transaction already has a
  // life of its own to relate to another one (a real deposit that already exists, or turning
  // an unpaid share into a NEW expense transaction) -- neither makes sense before this
  // transaction itself has even been saved once, so both are deferred until after saving
  // instead of offered on the draft (see the DOCUMENTACION.md-style note on renderChargeSplitBlock
  // for the parallel decision on "subir foto de la boleta").
  const isDraft = t.id===DRAFT_TX_ID;
  const personaEntries = t.porCobrar.map((p,idx)=>({p,idx})).filter(x=>x.p.tipo==='persona');
  if(personaEntries.length===0){
    return '<button class="split-add" data-charge-split-open="'+t.id+'">'+ICONS.users+' Dividir este gasto con alguien</button>';
  }
  const rows = personaEntries.map(({p,idx})=>{
    const isDebo = p.direccion==='debo';
    // 'debo' (someone else paid, you owe THEM): the label reads "Le debes a <payer>". Absent or
    // 'me_deben' (you paid, unchanged from before this feature): "<persona> te debe".
    const etiqueta = isDebo ? 'Le debes a '+esc(p.persona||'esta persona') : esc(p.persona||'Sin nombre')+' te debe';
    const nameField = '<span style="flex:1;min-width:0;"><span class="persona-label" style="font-size:13px;font-weight:600;">'+etiqueta+'</span></span>';
    // Un cobro PARCIALMENTE asignado (ver assignIncomeToReceivable en helpers.ts) sigue
    // mostrando el monto completo que le corresponde (pendingEffectiveAmount no cambia para
    // persona por esto -- ya se descontó del gasto al compartirlo, sin importar cuánto de la
    // devolución ya llegó) -- este aviso es lo único nuevo: cuánto de eso ya te pagó.
    const parcialHint = receivableEstado(p)==='parcial' ? '<span class="pend-esperado muted">ya pagó '+moneyPlainMasked(receivableAssignedTotal(p))+'</span>' : '';
    const amtField = '<span class="persona-amt tabular" style="font-size:13px;font-weight:500;width:96px;text-align:right;flex-shrink:0;">'+moneyPlainMasked(pendingEffectiveAmount(p))+parcialHint+'</span>';
    // Linking to an incoming deposit only makes sense when money comes TO you ('me_deben') — a
    // 'debo' row settles when YOU pay someone else, there's no deposit to link, just a manual
    // "mark as paid" (the chk-pagado button, offered either way). Also never on the draft (isDraft).
    const linkBtn = (!p.pagado && !isDebo && !isDraft) ? '<button class="link-btn" data-link-pending="'+idx+'" aria-label="Vincular a un depósito">'+ICONS.inbox+'</button>' : '';
    // Same reasoning for "dar por perdida": that only ever applies to money owed TO you that
    // never arrives — you can't "write off" a debt you owe (and, same as linking, not before
    // this transaction is even saved).
    // Ya dada por perdida: en vez del link para darla por perdida, el de deshacerlo. Es de ida y
    // vuelta porque la fila se conserva con sus datos (ver writeOffReceivable en helpers.ts), así
    // que volver atrás no reconstruye nada: borra el gasto que se creó y saca la marca.
    const yaPerdida = !!p.perdidaTxId;
    const writeOffLink = isDraft || isDebo || p.pagado ? ''
      : yaPerdida
        ? '<button class="split-toggle-link" data-undo-write-off="'+idx+'" style="display:block;margin:-2px 0 10px;font-size:11px;">Dada por perdida — volver a dejarla pendiente</button>'
        : '<button class="split-toggle-link" data-write-off="'+idx+'" style="display:block;margin:-2px 0 10px;font-size:11px;">Dar por perdida — pasarla a gasto de este mes</button>';
    return '<div>'+
      '<div class="split-row'+(p.pagado?' paid':'')+(yaPerdida?' perdida':'')+'" data-charge-row="'+idx+'">'+
        '<button class="chk-pagado'+(p.pagado?' checked':'')+'" data-toggle-paid="'+idx+'" aria-label="Marcar como '+(isDebo?'pagado':'cobrado')+'" aria-pressed="'+(p.pagado?'true':'false')+'"'+(yaPerdida?' disabled':'')+'>'+ICONS.check+'</button>'+
        nameField+ amtField+ linkBtn+
        '<button class="rm-btn" data-charge-remove="'+idx+'">'+ICONS.trash+'</button>'+
      '</div>'+
      writeOffLink+
    '</div>';
  }).join('');
  return rows+'<button class="split-toggle-link" data-charge-split-open="'+t.id+'" style="display:block;margin-top:4px;">Editar reparto</button>';
}

export function renderChargeSplitBlock(t){
  const mode = state.splitCollectMode[t.id] || t.porCobrar.length>0;
  if(!mode){
    return '';
  }
  // Same "doesn't make sense before this transaction exists yet" reasoning as the persona
  // rows' link/write-off buttons above -- a reimbursement's own link button gets the same
  // treatment further below, and "subir foto de la boleta" is deferred entirely (it both reads
  // an existing transaction via getTx and, on save, replaces its committed porCobrar) rather
  // than trying to make receipt-scanning itself draft-aware for what's a rarely-used shortcut.
  const isDraft = t.id===DRAFT_TX_ID;
  // "Charge someone" and "Pending reimbursement" are separate actions — if this transaction
  // only has committed rows of one type, the reimbursement side of this block specializes: it
  // doesn't offer to add a reimbursement once it's already a pure persona split (soloPersona).
  // The persona side (renderPersonaSettlementRows/renderSplitDraftForm) is no longer gated this
  // way — dividing a gasto with someone is now a universal action (see the feature's scope),
  // not something hidden away just because a reimbursement happens to already exist on it.
  const hasPersona = hasReceivableType(t,'persona');
  const hasReembolso = hasReceivableType(t,'reembolso');
  const soloPersona = hasPersona && !hasReembolso;
  const soloReembolso = hasReembolso && !hasPersona;
  const unit = state.splitCollectUnit[t.id] || '$';
  const todosPagados = allCollected(t);

  // ---- persona: creating/editing the split now goes through the shared draft+picker
  // (renderSplitDraftForm) also used by "share with a group" — see state.shareDraft's doc
  // comment in views/grupos.ts for why both flows share one component. ----
  const personaDraftOpen = state.shareDraft && state.shareDraft.txId===t.id && !state.shareDraft.groupId;
  const personaSection = personaDraftOpen ? renderSplitDraftForm(t, state.shareDraft) : renderPersonaSettlementRows(t);

  // ---- reembolso: UNCHANGED logic/behavior, just no longer sharing a rendering loop with
  // persona rows (which used to live in the same t.porCobrar.map(...) above). ----
  const reembolsoRows = t.porCobrar.map((p,idx)=>({p,idx})).filter(x=>x.p.tipo==='reembolso').map(({p,idx})=>{
    const montoConocido = p.monto!=null;
    const shown = !montoConocido ? '' : (unit==='%' ? Math.round((p.monto/t.monto)*1000)/10 : p.monto);
    const nameField = p.pagado
      ? '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span class="pend-tipo-tag">Reembolso</span><span class="persona-label" style="font-size:13px;font-weight:600;">'+esc(p.persona||'Sin nombre')+'</span></span>'
      : '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;"><span class="pend-tipo-tag">Reembolso</span>'+
          '<input type="text" class="persona-label" style="width:100%;" data-charge-name="'+idx+'" value="'+esc(p.persona)+'" placeholder="Isapre, seguro…"></span>';
    // Un reembolso PARCIALMENTE asignado (ver assignIncomeToReceivable) todavía no está pagado
    // -- sin este aviso el campo editable se vería igual a "nada asignado todavía".
    const parcialHint = receivableEstado(p)==='parcial' ? '<span class="pend-esperado muted">ya llegó '+moneyPlainMasked(receivableAssignedTotal(p))+'</span>' : '';
    const amtField = p.pagado
      ? '<span class="persona-amt tabular" style="font-size:13px;font-weight:500;width:96px;text-align:right;flex-shrink:0;">'+
          moneyPlainMasked(pendingEffectiveAmount(p))+' '+unit+
          (p.montoRecibido!=null && p.monto!=null && p.montoRecibido!==p.monto ? '<span class="pend-esperado muted">de '+moneyPlainMasked(p.monto)+' esperado</span>' : '')+
        '</span>'
      : '<span class="num-wrap persona-amt"><input type="text" inputmode="decimal" data-charge-amount="'+idx+'" value="'+shown+'" placeholder="Por confirmar"><span>'+unit+'</span></span>'+parcialHint;
    const linkBtn = (p.pagado || isDraft) ? '' : '<button class="link-btn" data-link-pending="'+idx+'" aria-label="Vincular a un depósito">'+ICONS.inbox+'</button>';
    return '<div>'+
      '<div class="split-row'+(p.pagado?' paid':'')+'" data-charge-row="'+idx+'">'+
        '<button class="chk-pagado'+(p.pagado?' checked':'')+'" data-toggle-paid="'+idx+'" aria-label="Marcar '+esc(p.persona||'este reembolso')+' como pagado" aria-pressed="'+(p.pagado?'true':'false')+'">'+ICONS.check+'</button>'+
        nameField+ amtField+ linkBtn+
        '<button class="rm-btn" data-charge-remove="'+idx+'">'+ICONS.trash+'</button>'+
      '</div>'+
    '</div>';
  }).join('');

  const totalCobro = receivableTotal(t);
  const deboRow = t.porCobrar.find(p=>p.tipo==='persona' && p.direccion==='debo');
  // "Your part of the expense": normally what's left after netting off what others owe you (and
  // any reimbursement you're expecting — same quirk as before this feature, see the comment on
  // netExpenseTx in helpers.ts for why that's not identical to the aggregates' accounting). When
  // someone else paid (a 'debo' row), t.monto is the whole bill, not what you're really out —
  // your part IS that row's own amount, full stop.
  const tuParte = deboRow ? pendingEffectiveAmount(deboRow) : (t.monto - totalCobro);
  const bad = tuParte < 0;
  const tieneCobroPersonaPendiente = t.porCobrar.some(p=>p.tipo==='persona' && !p.pagado && p.direccion!=='debo');
  const copyBtn = tieneCobroPersonaPendiente
    ? '<button class="boleta-entry-link" data-copy-charge="'+t.id+'">'+ICONS.copy+' Copiar para WhatsApp</button>'
    : '';
  return '<div class="split-block">'+
    (todosPagados ? '<div class="cobro-banner-done">'+ICONS.checkCircle+'<span>Ya te pagaron/reembolsaron todo lo de esta transacción.</span></div>' : '')+
    (soloReembolso || isDraft ? '' : '<button class="boleta-entry-link" data-open-receipt="'+t.id+'">'+ICONS.camera+' Subir foto de la boleta y repartir automático</button>')+
    personaSection+
    '<div class="split-mode-row" style="margin-top:14px;"><span class="muted" style="font-size:12.5px;">Reembolso pendiente</span>'+
      '<div class="mini-toggle"><button data-chargeunit="$" class="'+(unit==='$'?'active':'')+'">$</button><button data-chargeunit="%" class="'+(unit==='%'?'active':'')+'">%</button></div>'+
    '</div>'+
    (reembolsoRows || '<p class="muted" style="font-size:12.5px;padding:6px 0;">Agrega el reembolso que esperas por este gasto (isapre, seguro, etc).</p>')+
    (soloPersona ? '' : '<button class="split-add" data-add-reimbursement-row="'+t.id+'">'+ICONS.plus+' Agregar reembolso</button>')+
    '<div class="split-remaining"><span>Tu parte del gasto</span><span class="'+(bad?'bad':'ok')+' tabular">'+money(tuParte)+'</span></div>'+
    copyBtn+
  '</div>';
}

// Compact category row for "New transaction" — same visual component already used by
// an existing transaction's detail (round avatar with the category's emoji/icon
// + a native <select> next to it, which on tap expands to just the options), instead of the
// big grid of chips that used to be shown always open. Since a newly
// created transaction only supports one category (it can be split into several afterwards,
// once saved, from its own detail), this row has no amount/% or "add another" button.
export function renderDraftCategoryRow(d){
  const chosen = d.categorias[0] ? d.categorias[0].cat : '';
  if(d.tipo==='inversion' && INVESTMENT_GOALS.length===0) return renderInvestGoalEmptyState();
  const ci = chosen ? catInfo(chosen) : null;
  const opts = '<option value="">Sin categoría</option>'+investOrPlainOptions(d.tipo, chosen).map(o=>
    '<option value="'+o.value+'" '+(chosen===o.value?'selected':'')+'>'+esc(o.label)+'</option>'
  ).join('');
  return '<div class="cat-rows"><div class="split-row" data-draft-cat-row>'+
    '<span class="cat-row-icon" style="'+categoryColorVars(ci)+'">'+(ci?catIconMarkup(ci.icon):ICONS.more)+'</span>'+
    '<select data-draft-cat-select>'+opts+'</select>'+
  '</div></div>';
}
// Acá vivían catPickerGrid() e investCatPickerGrid(), las dos grillas de chips siempre abiertas
// que se usaban para clasificar. Quedaron sin ningún llamador al unificar el selector de
// categoría (ahora clasificar usa renderCategoryRows, el mismo componente del gasto manual), así
// que se eliminan en vez de dejarlas ahí: una función de UI muerta invita a volver a usarla y a
// reintroducir la inconsistencia. La clase .cat-picker-chip SÍ sigue viva -- la usa otro chip de
// más abajo en este mismo archivo -- así que su CSS se mantiene.
// Shown instead of the category picker for an investment-type transaction when there isn't a
// single Goal to offer yet (INVESTMENT_GOALS is empty) -- requirement from the user: don't show
// an effectively-empty picker, tell her she needs a goal first and take her straight there.
// contextPlatformId lets a caller with a known platform in mind (e.g. an already-open
// platform's "+ Agregar meta") pre-select it; otherwise it falls back to the first active
// platform (or the first platform at all, if every one is closed).
export function renderInvestGoalEmptyState(contextPlatformId?){
  // Never fall back to a sinValuacion platform (e.g. "Otros") -- it can never host a goal, so
  // it would be a dead end for the button this builds.
  const platId = contextPlatformId || goalCapablePlatformIds()[0] || platformIds()[0] || '';
  return '<div class="card placeholder-card" style="padding:18px 14px;">'+ICONS.inbox+
    '<h3>No tienes metas creadas</h3>'+
    '<p>Crea tu primera meta de inversión para poder clasificar tus aportes.</p>'+
    (platId ? '<button class="save-tx-btn" style="width:100%;margin-top:10px;" data-goto-create-goal="'+platId+'">+ Crear meta de inversión</button>' : '')+
  '</div>';
}

// "Acciones rápidas" (confirmar / por cobrar a alguien / reembolso pendiente / no es gasto),
// shared by an already-saved gasto's detail (renderSheetContent) and, since this fix, the
// NEW-transaction draft screen (renderNewTxSheetContent) so a fresh gasto can be marked as
// por-cobrar/reembolso/no-es-gasto BEFORE ever tapping "Guardar transacción" instead of only
// after -- both call sites pass either a real Transaction or state.draftTx, and everything this
// block reads (t.estado, hasReceivableType, renderChargeSplitBlock) only looks at t.porCobrar/
// t.estado, so the same markup and event handling (routed through currentEditableTx() in
// events.ts, not this function's own t) works unchanged for both.
// Bug real: el cuadro de abajo decía siempre "Cobros y reembolsos pendientes", aunque solo
// aplicara uno de los dos -- "Por cobrar a alguien" (persona) y "Reembolso pendiente" (reembolso)
// son dos flags independientes marcables desde Acciones rápidas (ver los dos botones más abajo),
// así que el rótulo tiene que reflejar exactamente cuáles de las dos hay marcadas, nunca asumir
// que siempre son ambas. `tieneCobro` lo recibe ya resuelto del llamador (no solo
// hasReceivableType): mientras el picker de reparto sigue abierto sin confirmar
// (draftPersonaAbierto), TODAVÍA no hay ninguna fila real en porCobrar -- si este helper mirara
// solo t.porCobrar, la tarjeta entera (con el picker adentro) desaparecía apenas se abría, antes
// de poder terminar de armar el reparto.
function pendingCardTitle(t, tieneCobro){
  const tieneReembolso = hasReceivableType(t,'reembolso');
  if(tieneCobro && tieneReembolso) return 'Cobros y reembolsos pendientes';
  if(tieneCobro) return 'Cobros pendientes';
  if(tieneReembolso) return 'Reembolso pendiente';
  return null;
}
function renderQuickActionsBlock(t){
  // "Por cobrar a alguien" abre el picker de reparto compartido (renderSplitDraftForm) SIN
  // comprometer nada en t.porCobrar todavía -- eso solo pasa al confirmar "Guardar reparto".
  // Mientras ese picker está abierto sin confirmar, hasReceivableType() da false, así que el
  // botón se veía "sin seleccionar" pese a que ya está en medio de la acción (no intuitivo:
  // no había forma de saber si el click "tomó" o no). Se pinta seleccionado también en ese
  // estado intermedio, no solo después de confirmar.
  const draftPersonaAbierto = !!(state.shareDraft && state.shareDraft.txId===t.id && !state.shareDraft.groupId);
  const tieneCobro = hasReceivableType(t,'persona') || draftPersonaAbierto;
  const cardTitle = pendingCardTitle(t, tieneCobro);
  return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Acciones rápidas</div><div class="quick-actions">'+
      '<button class="action-btn '+(t.estado==='confirmado'?'selected':'')+'" data-action="confirmar" data-tx="'+t.id+'">'+ICONS.checkCircle+' Confirmar gasto</button>'+
      '<button class="action-btn '+(tieneCobro?'selected':'')+'" data-action="porcobrar_persona" data-tx="'+t.id+'">'+ICONS.users+' Por cobrar a alguien</button>'+
      '<button class="action-btn '+(hasReceivableType(t,'reembolso')?'selected':'')+'" data-action="porcobrar_reembolso" data-tx="'+t.id+'">'+ICONS.inbox+' Reembolso pendiente</button>'+
      '<button class="action-btn '+(t.estado==='no_es_gasto'?'selected':'')+'" data-action="noesgasto" data-tx="'+t.id+'">'+ICONS.ban+' No es gasto</button>'+
    '</div></div>'+
    (t.estado==='por_cobrar' && cardTitle ? '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">'+cardTitle+'</div>'+renderChargeSplitBlock(t)+'</div>' : '');
}
// Un ingreso también puede ser algo que en realidad no es plata que entró de verdad (ej. un
// traspaso entre sus propias cuentas que quedó categorizado como ingreso, o una devolución que
// no debería sumar en sus totales) -- mismo estado 'no_es_gasto' que ya usa un gasto (toda la
// exclusión de gasto/ingreso/inversión de los agregados, ver monthTotals en views/evolucion.ts,
// ya lo excluye de forma genérica por estado, sin importar el tipo), solo con la etiqueta
// correcta para que tenga sentido en un ingreso.
function renderIncomeQuickActionsBlock(t){
  return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Acciones rápidas</div><div class="quick-actions">'+
      '<button class="action-btn '+(t.estado==='no_es_gasto'?'selected':'')+'" data-action="noesgasto" data-tx="'+t.id+'">'+ICONS.ban+' No es ingreso</button>'+
    '</div></div>';
}
// La naturaleza de una entrada no siempre cabe en la categoría: "Inversiones"/"Propiedades" (o
// cualquier categoría personalizada) pueden ser tanto ingreso real (un dividendo, un arriendo)
// como un movimiento de capital (rescatar la inversión, vender el activo) -- solo "Sueldo"/
// "Pololos extra" son inequívocas out of the box (ver incomeNatureOf en helpers.ts). Mientras
// quede "por clasificar", NUNCA cuenta como ingreso real (no infla tasa de ahorro/% de inversión
// por accidente) -- esta tarjeta es el "tap" para resolverlo. No se ofrece para 'cobro'/
// 'reembolso' (ya resueltos por el vínculo con el pendiente, nada que elegir ahí) ni para una
// categoría ya inequívoca (sueldo/pololos_extra) sin haber sido reclasificada a mano antes.
function renderIncomeNatureBlock(t){
  if(t.estado==='no_es_gasto' || t.categorias.length===0) return '';
  const nature = incomeNatureOf(t);
  if(nature==='cobro' || nature==='reembolso') return '';
  if(nature==='ingreso' && !t.naturalezaEntrada) return '';
  const porClasificar = nature==='por_clasificar';
  return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">'+(porClasificar?'¿Qué tipo de entrada es esta?':'Tipo de entrada')+'</div>'+
    (porClasificar ? '<p class="muted" style="font-size:12.5px;margin:0 0 10px;">Esta categoría puede ser ingreso real o solo un movimiento de tu propia plata (ej. rescatar una inversión, vender un activo). Elige para que no infle tu tasa de ahorro por error.</p>' : '')+
    '<div class="quick-actions">'+
      '<button class="action-btn '+(nature==='ingreso'?'selected':'')+'" data-action="naturaleza-ingreso" data-tx="'+t.id+'">'+ICONS.trending+' Es ingreso real</button>'+
      '<button class="action-btn '+(nature==='movimiento_capital'?'selected':'')+'" data-action="naturaleza-capital" data-tx="'+t.id+'">'+ICONS.repeat+' Es movimiento de capital</button>'+
    '</div></div>';
}

// Lo que se muestra cuando la transacción se registró en otra moneda. Tres estados:
//  - convertida: cuánto fue en dólares y a qué tipo de cambio, para poder verificar la cifra.
//  - sin convertir: el monto en pesos es 0 porque no se consiguió el dólar de ese día -- acá es
//    donde MÁS hace falta el aviso, porque si no la transacción se ve como un gasto de $0 y no
//    se entiende por qué.
//  - en pesos: no se muestra nada, que es el 99% de los casos.
export function origenEnOtraMonedaHtml(t){
  if(!t || t.moneda !== 'USD' || !t.montoOriginal) return '';
  const enUSD = 'US$'+Number(t.montoOriginal).toLocaleString('es-CL', {minimumFractionDigits:2, maximumFractionDigits:2});
  // Editando: el campo para escribir el tipo de cambio de una transacción YA guardada. Antes
  // esto no existía -- una compra que llegaba sin convertir (la API caída el día que entró) no
  // tenía arreglo desde la app: había que borrarla y rehacerla a mano.
  if(state.editandoTCTx === t.id){
    const actual = t.tipoCambio ? String(t.tipoCambio).replace('.', ',') : '';
    return '<div class="sheet-moneda-origen-edit">'+
      '<span class="meta">'+enUSD+' · dólar a</span>'+
      '<input type="text" inputmode="decimal" class="draft-input tabular" data-tx-tipocambio="'+t.id+'" value="'+esc(actual)+'" placeholder="965,71">'+
    '</div>';
  }
  if(!t.tipoCambio){
    return '<button class="meta sheet-moneda-origen sin-convertir" data-editar-tc-tx="'+t.id+'">'+enUSD+' · falta el tipo de cambio — tócalo para escribirlo</button>';
  }
  return '<button class="meta sheet-moneda-origen" data-editar-tc-tx="'+t.id+'">'+enUSD+' · dólar a $'+String(t.tipoCambio).replace('.', ',')+'</button>';
}
export function renderSheetContent(t){
  const isIncome = t.tipo==='ingreso';
  const isInvest = t.tipo==='inversion';
  const cats = t.categorias;
  const needsClassifying = cats.length===0 && t.estado==='pendiente';

  // Before, you had to tap the category to enter a separate "edit mode" (chip -> grid).
  // Now, except for the first classification of an imported transaction (needsClassifying, which
  // still shows the big icon grid to choose for the first time), the category
  // always shows as editable rows with a select — same as the rest of the app. An investment
  // transaction with no goal to offer yet gets the "No tienes metas creadas" empty state
  // instead of either of those (see renderInvestGoalEmptyState).
  const categoriaSection = (isInvest && INVESTMENT_GOALS.length===0)
    ? renderInvestGoalEmptyState()
    : needsClassifying
      ? (t.sharedByOthers
          ? '<p class="cat-picker-hint">Este es tu parte de un gasto de grupo'+(t.suggestedOriginCategory?' que la otra persona anotó como "'+t.suggestedOriginCategory+'"':'')+'. Elige tu categoría y la próxima vez que registre algo así se va a clasificar sola.</p>'
          : '<p class="cat-picker-hint">Todavía no le has puesto categoría. Elige una para clasificarla (y luego puedes activar el candado para que se repita sola).</p>')+
        // Antes acá se mostraba una grilla de chips SIEMPRE ABIERTA (catPickerGrid /
        // investCatPickerGrid) con todas las categorías desplegadas de lado, mientras que al
        // agregar un gasto a mano la categoría se elige con una fila de avatar + select: se
        // aprieta y recién ahí aparecen todas. Eran dos formas distintas de hacer exactamente lo
        // mismo, y la grilla ocupaba media pantalla sin haberla pedido.
        //
        // Ahora las dos vías usan renderCategoryRows, que ya sabía manejar el caso sin categoría
        // (una sola fila con el select vacío, ver la primera línea de esa función) y ya resuelve
        // las inversiones por su cuenta: investOrPlainOptions devuelve las metas y los buckets
        // General para tipo 'inversion', que es lo mismo que ofrecía investCatPickerGrid. El
        // texto de ayuda de arriba se mantiene: es lo que explica POR QUÉ hay que elegir.
        //
        // allowSplit queda apagado mientras se clasifica por primera vez (igual que antes): sin
        // categoría todavía no tiene sentido ofrecer dividir el monto entre varias.
        renderCategoryRows(t, false)
      : renderCategoryRows(t, !isInvest);

  // Before, a transaction already created as an investment stayed with a fixed chip ("edited in
  // Phase 4") and, conversely, one imported as an expense/income couldn't be switched to an
  // investment — for example a transfer to Fintual that arrives on its own from email. Now all 3 options
  // are always available here, same as when creating a new transaction.
  // Un depósito vinculado a un pendiente NO es un ingreso, y el selector de Tipo con "Ingreso"
  // marcado decía exactamente lo contrario de lo que hace la contabilidad: incomeNatureOf() ya lo
  // trata como 'cobro'/'reembolso' y no suma a los ingresos del mes (ver netIncomeTx y monthTotals
  // en evolucion.ts). La representación decía una cosa y los números otra, que es justo lo que
  // confunde. Peor: renderIncomeNatureBlock se oculta a propósito para estas dos naturalezas, así
  // que no había NINGUNA tarjeta que explicara lo que estaba pasando.
  //
  // Va como afirmación de solo lectura y NO como una cuarta opción del selector, a propósito: acá
  // la naturaleza es DERIVADA del vínculo, no elegible. Una opción más sugeriría que se puede
  // fijar por separado, y quedaría desincronizada del vínculo apenas alguien la tocara -- el mismo
  // criterio que ya toma incomeNatureOf, donde el vínculo manda por sobre naturalezaEntrada. La
  // salida existe y está en esta misma hoja, un par de tarjetas más abajo: "Quitar vínculo".
  const naturalezaDelDeposito = t.tipo==='ingreso' ? incomeNatureOf(t) : null;
  const esDepositoVinculado = naturalezaDelDeposito==='cobro' || naturalezaDelDeposito==='reembolso';
  const tipoSelector = esDepositoVinculado
    ? (function(){
        const esCobro = naturalezaDelDeposito==='cobro';
        // Lo que de verdad cuenta como ingreso: 0 en el caso normal, y solo el sobre-reembolso
        // cuando te devolvieron más de lo que gastaste. Ese número aparece en Balance y sin
        // explicarlo parece un error.
        const excedente = netIncomeTx(t);
        return '<div class="cobro-banner-done">'+ICONS.checkCircle+'<span>'+(esCobro?'Cobro recibido':'Reembolso recibido')+'</span></div>'+
          '<p class="cat-picker-hint" style="margin:8px 0 0;">'+
            (esCobro
              ? 'No suma a tus ingresos: es plata que habías adelantado y te devolvieron. El gasto original ya se contabilizó cuando ocurrió.'
              : 'No suma a tus ingresos: el gasto original ya se contabilizó cuando ocurrió, y este reembolso se descuenta de ahí.')+
          '</p>'+
          (!esCobro && excedente>0
            ? '<p class="cat-picker-hint" style="margin:8px 0 0;">Te devolvieron '+money(excedente)+' más de lo que habías gastado, así que <b>solo esa diferencia</b> cuenta como ingreso.</p>'
            : '');
      })()
    : segmentedHtml('tipo', [{id:'gasto',label:'Gasto'},{id:'ingreso',label:'Ingreso'},{id:'inversion',label:'Inversión'}], t.tipo);

  const recurrenciaSelector = segmentedHtml('recurrencia', [
    {id:'variable',label:'Variable'},{id:'mensual',label:'Mensual'},{id:'anual',label:'Anual'}
  ], t.recurrencia);

  const cuotaBlock = (t.tipo!=='gasto' || isInvest) ? '' :
    t.cuotaProyectada
      ? '<div class="sheet-block card" style="padding:16px;"><div class="cuota-note">'+ICONS.layers+'<span>Esta es la cuota '+t.cuotaNumero+' de '+t.cuotaTotal+' de la compra en <b>'+esc(t.comercio)+'</b>. Se generó sola a partir de la cuota 1 y va a dejar de aparecer después de la cuota '+t.cuotaTotal+'.</span></div></div>'
      : '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Pago en cuotas</div>'+
          '<div class="cuota-row"><span class="cuota-icon">'+ICONS.layers+'</span>'+
          '<span class="cuota-text">La pagaste en cuotas y quieres verla los próximos meses</span>'+
          '<button class="switch '+(t.cuotas?'on':'')+'" data-toggle-installments="'+t.id+'" aria-label="Pago en cuotas" aria-pressed="'+(t.cuotas?'true':'false')+'"></button></div>'+
          (t.cuotas ? '<div class="cuota-stepper-wrap"><span class="cs-label">Número de cuotas</span>'+
            '<div class="stepper"><button data-installments-step="-1" data-tx="'+t.id+'" aria-label="Menos cuotas">'+ICONS.minus+'</button>'+
            '<span class="count tabular">'+t.cuotas.total+'</span>'+
            '<button data-installments-step="1" data-tx="'+t.id+'" aria-label="Más cuotas">'+ICONS.plus+'</button></div></div>'+
            '<div class="muted" style="font-size:12px;margin-top:6px;">'+money(t.monto)+' al mes · '+money(t.cuotas.montoTotal)+' en total</div>' : '')+
        '</div>';

  const medioOptsExisting = Object.keys(PAYMENT_METHODS).map(function(k){
    return '<option value="'+k+'" '+(t.medio===k?'selected':'')+'>'+esc(PAYMENT_METHODS[k].nombre)+'</option>';
  }).join('');

  // The delete button no longer depends on the transaction being imported by email — see
  // sheet-bottom-actions below, which now offers deleting any transaction. Here only
  // the informational note about where it came from remains, without its own duplicate delete button.
  const importedBlock = !t.importadoEmail ? '' :
    '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Importada desde tu correo</div>'+
      '<p class="muted" style="font-size:12.5px;margin:0;">Esta transacción se agregó sola a partir de un correo de tu banco.</p>'+
    '</div>';

  // Detail layout, wrapped in .card cards (one per section) — same visual
  // criteria used in the rest of the app. The order groups what goes together: Amount/Date
  // with the payment method (all "when and with what"), Type with Recurrence (all "what kind of
  // movement it is"), and leaves Installments/Category/auto-rule/actions each in its own card —
  // the features (installments, reimbursements, receivables) stay intact, only the wrapper changes.
  // Marcada "no es gasto"/"no es ingreso" (Acciones rápidas), esta transacción explícitamente
  // dejó de contar como un movimiento real -- mostrarle igual un Tipo (Gasto/Ingreso/Inversión)
  // "elegido" y una Recurrencia (Variable/Mensual/Anual) no tiene sentido: ninguna de las dos
  // cosas se usa para nada mientras siga así (no aporta a ninguna categoría ni meta), y sugiere
  // visualmente que todavía es un gasto/ingreso de verdad cuando la persona acaba de decir lo
  // contrario. Se oculta la tarjeta entera en vez de mostrarla deshabilitada o vacía.
  const tipoRecurrenciaCard = t.estado==='no_es_gasto' ? '' : isInvest
    ? '<div class="sheet-block card" style="padding:16px;">'+
        '<div class="draft-label" style="margin-bottom:7px;">Tipo</div>'+tipoSelector+
      '</div>'
    : '<div class="sheet-block card" style="padding:16px;">'+
        '<div class="draft-label" style="margin-bottom:7px;">Tipo</div>'+tipoSelector+
        '<div class="draft-label" style="margin:16px 0 7px;">Recurrencia</div>'+recurrenciaSelector+
        '<p class="cat-picker-hint" style="margin-top:8px;">"Mensual" y "Anual" cuentan como <b>gasto fijo</b> en tus metas de Resumen · Balance — "Variable" es todo lo demás. No existe una opción separada llamada "Fijo".</p>'+
      '</div>';

  return '<div class="sheet-top">'+
      '<div class="merchant" id="sheet-title-el">'+esc(t.comercio)+'</div>'+
      '<div class="meta">'+dayLabel(t.fecha)+' · '+t.hora+' · '+esc(paymentMethodInfo(t.medio).nombre)+'</div>'+
      '<div class="sheet-amount '+(isIncome?'pos':'')+' tabular">'+(isIncome?'+':'')+money(t.monto)+'</div>'+
      // Compra en otra moneda: sin esto la transacción guardada se veía EXACTAMENTE igual que un
      // gasto en pesos y no había forma de saber que habían sido US$51,25 -- los tres campos se
      // guardaban, pero ninguna vista los mostraba, así que la trazabilidad existía solo en la
      // base de datos. Va justo bajo el monto, que es donde se mira para entender la cifra.
      origenEnOtraMonedaHtml(t)+
      '<div class="meta" data-note-echo style="margin-top:6px;'+(t.nota?'':'display:none;')+'">'+esc(t.nota||'')+'</div>'+
    '</div>'+

    '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Nombre, monto y fecha</div>'+
      '<div class="draft-field"><label class="draft-label">Nombre</label>'+
        '<input type="text" class="draft-input" data-tx-field="comercio" data-tx="'+t.id+'" value="'+esc(t.comercio)+'"></div>'+
      '<div class="draft-field"><label class="draft-label">Monto</label>'+
        '<div class="edit-amount-row">'+
          '<input type="text" inputmode="decimal" class="draft-input tabular" data-tx-field="monto" data-tx="'+t.id+'" value="'+t.monto+'">'+
          '<span class="edit-amount-echo tabular">'+(isIncome?'+':'')+money(t.monto)+'</span>'+
        '</div>'+
      '</div>'+
      '<div class="edit-field-pair">'+
        '<div class="edit-field-col draft-field"><label class="draft-label">Fecha</label>'+
          '<input type="date" class="draft-input" data-tx-field="fecha" data-tx="'+t.id+'" value="'+t.fecha+'"></div>'+
        '<div class="edit-field-col draft-field"><label class="draft-label">Hora</label>'+
          '<input type="time" class="draft-input" data-tx-field="hora" data-tx="'+t.id+'" value="'+t.hora+'"></div>'+
      '</div>'+
      '<div class="muted edit-day-hint">'+dayLabel(t.fecha)+'</div>'+
      '<div class="draft-field" style="margin:14px 0 0;"><label class="draft-label">Con qué pagaste</label>'+
        '<select class="draft-select" data-tx-payment-method-select="'+t.id+'">'+medioOptsExisting+'</select>'+
      '</div>'+
    '</div>'+

    tipoRecurrenciaCard+
    cuotaBlock+

    '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Categoría'+(cats.length>1?'s':'')+'</div>'+categoriaSection+
    '</div>'+

    (isInvest ? '' :
    '<div class="sheet-block card lock-card'+(t.reglaAuto?' active-rule':'')+'" style="padding:14px 16px;"><div class="lock-row">'+
      '<span class="lock-icon">'+ICONS.lock+'</span>'+
      '<span class="lock-text">'+(t.reglaAuto ? 'Ya clasificamos siempre así lo de <b>'+esc(t.comercio)+'</b>' : 'Clasificar siempre así los gastos de <b>'+esc(t.comercio)+'</b>')+'</span>'+
      '<button class="switch '+(t.reglaAuto?'on':'')+'" data-toggle-lock="'+t.id+'" aria-label="Activar regla automática" aria-pressed="'+(t.reglaAuto?'true':'false')+'"></button>'+
    '</div></div>')+

    (isInvest ? '' :
    isIncome
      ? renderIncomeQuickActionsBlock(t) + renderIncomeNatureBlock(t) + (function(){
          const vinculo = pendingLinkedTo(t.id);
          // Before, this card appeared in the detail of ANY income as soon as there was some
          // pending item anywhere else in the app — so a salary with its normal category
          // ("August Salary") also showed it, which made no sense: a categorized salary
          // is never the money for a charge or reimbursement. Now the card is only offered when
          // this income doesn't yet have a category assigned (an ambiguous deposit, like
          // "Transfer from Fran", is exactly the case where it could be the payment for a pending item)
          // — unless it's already linked, in which case it's always shown so it can be viewed/removed.
          // Marcada "no es ingreso" ya no tiene sentido ofrecerle vincularla a un cobro/reembolso
          // (dejó de contar como plata que entró de verdad). "No hay nada pendiente" solía ser
          // suficiente para ocultarla del todo -- pero un reembolso inesperado (ver
          // applyUnexpectedReimbursement en helpers.ts) no necesita NINGÚN pendiente ya marcado,
          // solo un gasto contra el cual aplicarlo, así que la tarjeta se sigue ofreciendo si hay
          // al menos un gasto real, aunque no haya pendientes.
          const hayAlgoQueVincular = allPendingReceivables().length>0 || TRANSACTIONS.some(g=>g.tipo==='gasto' && g.estado!=='no_es_gasto');
          if(t.estado==='no_es_gasto' || (!vinculo && (t.categorias.length>0 || !hayAlgoQueVincular))) return '';
          return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Cobros y reembolsos</div>'+
            (vinculo
              ? '<div class="cobro-banner-done">'+ICONS.checkCircle+'<span>Vinculado a '+(vinculo.persona||'un pendiente')+' · '+esc(vinculo.comercio)+'</span></div>'+
                '<button class="split-toggle-link" data-unlink-income="'+t.id+'">Quitar vínculo</button>'
              : '<p class="muted" style="font-size:12.5px;margin:0 0 10px;">Si este depósito corresponde a un cobro o reembolso pendiente, vincúlalo para tacharlo de la lista.</p>'+
                '<button class="action-btn" data-open-link-income="'+t.id+'">'+ICONS.inbox+' Vincular a un pendiente</button>')+
          '</div>';
        })()
      : renderQuickActionsBlock(t)
    )

    + renderShareGroupSection(t)

    + '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Nota</div>'+
        // En una transacción importada del correo, el texto "importado automáticamente" va como
        // PLACEHOLDER y no como valor: antes venía guardado como nota real, así que para escribir
        // algo propio había que borrarlo primero. Como placeholder, el campo está efectivamente
        // vacío y se escribe directo. Que la transacción vino del mail no se pierde -- lo dicen
        // importadoEmail/origen y la tarjeta "Importada desde tu correo" de más abajo.
        '<input type="text" class="draft-input nota-input" data-tx-field="nota" data-tx="'+t.id+'" value="'+esc(t.nota||'')+'" placeholder="'+esc(t.importadoEmail?'Importado automáticamente desde tu correo':'Agregar notas personales')+'">'+
      '</div>'

    + importedBlock
    + (state.confirmDeleteTxId===t.id
        ? '<div class="sheet-delete-confirm">'+
            '<p class="muted" style="font-size:12.5px;margin:0 0 10px;">¿Seguro que quieres eliminar esta transacción? No se puede deshacer.</p>'+
            '<div style="display:flex;gap:8px;">'+
              '<button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-cancel-delete-tx="'+t.id+'">Cancelar</button>'+
              '<button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-tx="'+t.id+'">Sí, eliminar</button>'+
            '</div></div>'
        : '<div class="sheet-bottom-actions">'+
            '<button class="sheet-delete-btn" data-ask-delete-tx="'+t.id+'" aria-label="Eliminar transacción">'+ICONS.trash+'</button>'+
            '<button class="sheet-done-btn" data-close-sheet-done>'+ICONS.check+' Listo</button>'+
          '</div>')
    ;
}

// Every opener below (tx detail, new tx, filter, link-flow, receipt/boleta) funnels through
// here instead of touching the overlay's class directly -- these functions are also used to
// SWITCH what the ALREADY-open sheet is showing (e.g. tapping "link to a pending item" from
// inside an open tx detail just changes the content, it doesn't stack a second overlay), so a
// nav frame is only pushed the first time the overlay actually goes from closed to open. That
// keeps one visible sheet == one frame on the stack, so a single back press/swipe/grabber-drag
// always closes it in one step, never two.
function openSheetOverlay(){
  const overlay = document.getElementById('sheet-overlay');
  const wasOpen = overlay.classList.contains('open');
  overlay.classList.add('open');
  if(!wasOpen){
    navPush({type:'sheet'});
    // See the matching comment in events.ts (near the popstate listener) for why this doesn't
    // try to stay perfectly reconciled with manual pops -- it doesn't need to.
    try{ history.pushState({}, ''); }catch(err){}
  }
}

export function openSheet(txId){
  state.openTxId = txId;
  state.creatingNew = false;
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
  setTimeout(()=>{ const b=document.getElementById('sheet-close-btn'); if(b) b.focus(); }, 260);
}
export let draftIdCounter = 1;
export let paymentMethodIdCounter = 0;
// events.ts increments this counter from outside (adding a new card/payment method inside the
// mini-form of the new-transaction sheet) -- see the note about setters in state.ts.
export function setPaymentMethodIdCounter(v){ paymentMethodIdCounter = v; }
// ---------- moneda del borrador ----------
// Una compra en dólares se registra en dólares y se guarda en pesos: monto (CLP), montoOriginal
// (USD) y tipoCambio quedan los tres guardados, así la conversión es auditable y se puede rehacer.
// El tipo de cambio es el del DÍA DE LA COMPRA, no el de hoy.
export function esUSD(d): boolean { return !!d && d.moneda === 'USD'; }

function monedaSelectorHtml(d){
  return '<div class="segmented moneda-seg" data-seg="draft-moneda">'+
    '<button data-draft-moneda="CLP" class="'+(esUSD(d)?'':'active')+'">$ CLP</button>'+
    '<button data-draft-moneda="USD" class="'+(esUSD(d)?'active':'')+'">US$</button>'+
  '</div>';
}

// La línea bajo el campo cuando se está en dólares. Tres estados, y ninguno deja guardar un
// número ambiguo: mientras se consulta, cuando hay valor, y cuando no se pudo conseguir -- ahí
// se ofrece escribirlo a mano, porque no tener el dato NUNCA puede impedir registrar un gasto.
// El contenido de la línea, sin su contenedor. Se separa de conversionHtml() para poder
// reescribir SOLO este texto mientras se escribe el monto, sin volver a dibujar la hoja: un
// renderSheet() por tecla recreaba el input, le sacaba el foco y en el teléfono eso CIERRA EL
// TECLADO en cada dígito. El repo ya usa este mismo criterio para monto/fecha/comercio de una
// transacción ya guardada (ver el listener de 'input' en events.ts).
export function conversionInnerHtml(d){
  if(!esUSD(d)) return '';
  if(d.tipoCambioCargando) return '<p class="cat-picker-hint" style="margin:8px 0 0;">Buscando el dólar del '+dayLabel(d.fecha)+'…</p>';
  // editandoTipoCambio: se apretó "cambiarlo" teniendo ya un valor. Se muestra el mismo campo
  // manual que cuando la API falla, pero PRECARGADO con el valor actual -- así se corrige un
  // dígito en vez de tener que escribirlo entero de nuevo.
  if(d.tipoCambio && !d.editandoTipoCambio){
    return '<p class="cat-picker-hint" style="margin:8px 0 0;">'+
      'US$'+(d.montoOriginal||0).toLocaleString('es-CL',{minimumFractionDigits:2, maximumFractionDigits:2})+
      ' = <b>'+money(d.monto||0)+'</b><br>'+
      'Dólar observado del '+dayLabel(d.fecha)+': $'+String(d.tipoCambio).replace('.',',')+
      ' · <button class="split-toggle-link" data-editar-tipocambio style="padding:0;">cambiarlo</button>'+
    '</p>';
  }
  const valorActual = d.tipoCambio ? String(d.tipoCambio).replace('.', ',') : '';
  return '<div style="margin-top:8px;">'+
    '<p class="cat-picker-hint" style="margin:0 0 6px;">'+
      (d.editandoTipoCambio
        ? 'Escribe el tipo de cambio que quieras usar para esta compra.'
        : 'No se pudo conseguir el dólar de ese día. Escríbelo a mano para poder guardar.')+
    '</p>'+
    '<input type="text" inputmode="decimal" class="draft-input tabular" data-draft-tipocambio placeholder="Ej: 965,71" value="'+esc(valorActual)+'">'+
  '</div>';
}
function conversionHtml(d){
  return '<div data-conversion>'+conversionInnerHtml(d)+'</div>';
}

export function openNewTxSheet(tipoInicial?){
  state.openTxId = null;
  state.creatingNew = true;
  state.draftTx = {
    // Before this was always 'visa_bch' — a payment method that only exists in the sample data.
    // In a real account (which starts with just "Cash"), that id didn't exist in PAYMENT_METHODS: the
    // selector below showed "Cash" as the browser's default (since it couldn't find the
    // marked option), but internally the draft kept pointing at 'visa_bch' — if you didn't
    // touch the selector, it would save like that, broken. Now it starts with the first real payment
    // method you already have, so what shows as selected and what gets saved always match.
    // A fixed sentinel id (see DRAFT_TX_ID) instead of no id at all -- it lets Acciones rápidas/
    // Cobros y reembolsos pendientes (state.splitCollectMode/splitCollectUnit, state.shareDraft.txId,
    // the data-tx/data-action/data-charge-* attributes rendered by renderQuickActionsBlock/
    // renderChargeSplitBlock) treat this draft exactly like "a transaction with that id" without
    // any extra branching in those render functions -- see currentEditableTx() above for the
    // other half of this (resolving it back from events.ts).
    id: DRAFT_TX_ID,
    comercio:'', monto:0, fecha: todayISO(), hora:'12:00', medio: Object.keys(PAYMENT_METHODS)[0] || 'efectivo',
    // monto es SIEMPRE pesos. En USD, el campo de monto edita montoOriginal y monto queda
    // como su conversión -- así todo lo que mira el borrador antes de guardar (la categoría,
    // dividir el gasto, por cobrar) ya ve pesos y no hay que acordarse de convertir en cada uno.
    moneda:'CLP', montoOriginal:0, tipoCambio:null, editandoTipoCambio:false,
    tipo: tipoInicial || 'gasto', recurrencia:'variable', categorias:[], porCobrar:[],
    // Undefined (not yet set) rather than a real estado -- Acciones rápidas has something to
    // toggle from a clean slate; saveDraftTx() below only falls back to the old
    // categorías-based default when this is still undefined (the user never touched the block).
    estado: undefined
  };
  state.addingPaymentMethod = false;
  state.newPaymentMethodDraft = {nombre:'', ultimos4:''};
  // A previous draft's "por cobrar a alguien" state (or the $/％ unit toggle for its
  // reembolsos) must not leak into this fresh one -- the draft itself is a brand new object
  // above, but these three live in maps/state keyed by the SAME sentinel id across drafts.
  delete state.splitCollectMode[DRAFT_TX_ID];
  delete state.splitCollectUnit[DRAFT_TX_ID];
  if(state.shareDraft && state.shareDraft.txId===DRAFT_TX_ID) state.shareDraft = null;
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
  setTimeout(()=>{ const el=document.querySelector<HTMLElement>('[data-draft-field="comercio"]'); if(el) el.focus(); }, 260);
}
// Nota de una categoría en un mes concreto. Se abre desde el ícono de la fila del desglose en
// Balance, con el mismo patrón de sheet que el resto de la app (.sheet-block.card) en vez de un
// pop-up propio -- así hereda el overlay, el cerrar con Escape y el swipe hacia abajo.
// Pop-up de "¿eliminar esta transacción?". Va como hoja --el mismo patrón que la nota por
// categoría-- y no como un bloque debajo de la fila: debajo empujaba la lista y se leía como
// parte de la transacción, no como una pregunta que hay que contestar.
//
// Muestra qué se va a borrar (comercio, monto, fecha) porque el gesto que llega hasta acá es un
// deslizamiento y es fácil haberse equivocado de fila.
export function renderEliminarTxContent(){
  const t = getTx(state.deleteSheet.txId);
  if(!t) return '';
  return '<div class="sheet-block card">'+
    '<div class="sheet-block-title">¿Eliminar esta transacción?</div>'+
    '<div class="menu-item-card" style="padding:0;margin:10px 0 12px;">'+
      '<span class="menu-item-card-icon" style="--fill:var(--cat-pink-fill);--ink:var(--expense-ink)">'+ICONS.trash+'</span>'+
      '<div class="menu-item-card-body">'+
        '<div class="menu-item-card-name">'+esc(t.comercio)+'</div>'+
        '<div class="menu-item-card-sub">'+money(t.monto)+' · '+dayLabel(t.fecha)+'</div>'+
      '</div>'+
    '</div>'+
    '<p class="muted" style="font-size:12.5px;margin:0 0 14px;">No se puede deshacer.</p>'+
    '<div style="display:flex;gap:10px;">'+
      '<button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-cancel-delete-tx="'+t.id+'">Cancelar</button>'+
      '<button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-tx="'+t.id+'">Sí, eliminar</button>'+
    '</div>'+
  '</div>';
}
export function openEliminarTx(txId){
  state.openTxId = null;
  state.creatingNew = false;
  state.filterSheetOpen = false;
  state.notaSheet = null;
  state.deleteSheet = {txId};
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
}

export function renderNotaCategoriaContent(){
  const {mes, catId} = state.notaSheet;
  const info = catInfo(catId);
  const texto = notaCategoria(mes, catId);
  return '<div class="sheet-top">'+
      '<div class="merchant">'+esc(info.nombre)+'</div>'+
      '<div class="meta">Nota de '+esc(MONTH_LABEL[mes] || mes)+'</div>'+
    '</div>'+
    '<div class="sheet-block card" style="padding:16px;">'+
      '<div class="sheet-block-title">Tu nota</div>'+
      '<p class="cat-picker-hint" style="margin:0 0 10px;">Para acordarte de por qué gastaste lo que gastaste este mes. Es solo de este mes: la nota de otro mes es otra.</p>'+
      '<textarea class="draft-input nota-cat-input" data-nota-texto rows="4" placeholder="Ej: cumpleaños de mi mamá, pagué yo la mesa">'+esc(texto)+'</textarea>'+
      '<div style="display:flex;gap:8px;margin-top:12px;">'+
        (texto ? '<button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-nota-borrar>Borrar</button>' : '')+
        '<button class="save-tx-btn" style="flex:1;" data-nota-guardar>Guardar</button>'+
      '</div>'+
    '</div>';
}
export function openNotaCategoria(mes, catId){
  state.openTxId = null;
  state.creatingNew = false;
  state.filterSheetOpen = false;
  state.notaSheet = {mes, catId};
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
}
export function openFilterSheet(){
  state.openTxId = null;
  state.creatingNew = false;
  state.filterSheetOpen = true;
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
}
export function closeSheet(){
  state.openTxId = null;
  state.creatingNew = false;
  state.notaSheet = null;
  state.deleteSheet = null;
  // La fila deslizada vuelve a su lugar al cerrar: si no, quedaba corrida mostrando el basurero
  // después de cancelar, como si la acción siguiera pendiente.
  state.swipedTxId = null;
  state.editandoTCTx = null;
  state.draftTx = null;
  state.filterSheetOpen = false;
  state.linkFlow = null;
  state.boleta = null;
  state.confirmDeleteTxId = null;
  document.getElementById('sheet-overlay').classList.remove('open');
  // Undoes any in-progress drag-to-dismiss transform so the NEXT time a sheet opens it starts
  // from its resting position, not wherever a previous drag left it.
  const sheetEl = document.getElementById('sheet');
  if(sheetEl){ sheetEl.style.transform = ''; sheetEl.style.transition = ''; }
  navPopIfTop('sheet');
}

/* ---------- link a deposit to a pending item (or vice versa) ----------
   Conciliar cobros/reembolsos con montos parciales (ver assignIncomeToReceivable en helpers.ts):
   elegir el otro lado (el depósito o el pendiente, según por dónde se entró) ya no resuelve todo
   de un tap -- ahora es un segundo paso donde se ve/edita el monto a asignar (por defecto el
   máximo posible: lo que quede pendiente, o el depósito completo si es menor), antes de
   confirmar. `state.linkFlow.seleccionado` guarda ese segundo paso; null vuelve a la lista. */
export function openLinkFromPending(expenseTxId, idx){
  state.linkFlow = {mode:'fromPendiente', expenseTxId, idx, seleccionado:null, montoDraft:''};
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
}
export function openLinkFromIncome(incomeTxId){
  state.linkFlow = {mode:'fromIngreso', incomeTxId, mostrarGastos:false, seleccionado:null, montoDraft:''};
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
}
// Monto por defecto al elegir un lado: lo que falte del por-cobrar (si se conoce) o, si eso es
// más que lo que queda sin asignar del depósito, lo que quede del depósito -- así el valor
// inicial siempre es "lo más razonable", sin forzar a la usuaria a hacer la cuenta a mano; sigue
// siendo un campo editable si de verdad quiere asignar otra cosa (ej. un sobre-reembolso).
export function defaultAssignAmount(p, incomeTx){
  const restanteDelPendiente = p.monto!=null ? Math.max(p.monto - receivableAssignedTotal(p), 0) : Infinity;
  const restanteDelDeposito = Math.max(incomeTx.monto - incomeAssignedTotal(incomeTx.id), 0);
  const base = Math.min(restanteDelPendiente, restanteDelDeposito);
  return base>0 && base!==Infinity ? base : (restanteDelDeposito>0 ? restanteDelDeposito : incomeTx.monto);
}
// Segundo paso común a los dos modos: el monto a asignar, ya elegidos ambos lados.
function renderAssignAmountStep(p, gastoTx, incomeTx, idx){
  const d = state.linkFlow;
  const restante = p.monto!=null ? Math.max(p.monto - receivableAssignedTotal(p), 0) : null;
  return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
      '<div class="merchant" style="font-size:17px;">¿Cuánto de este depósito?</div>'+
      '<div class="meta">'+(p.persona||'Este pendiente')+' — '+esc(gastoTx.comercio)+
        (restante!=null ? ' · quedan '+money(restante) : ' · monto por confirmar')+'</div>'+
    '</div>'+
    '<div class="card" style="padding:14px 16px;margin-top:6px;">'+
      '<div class="split-row" style="align-items:center;margin-bottom:10px;">'+
        '<span class="link-pick-body"><span class="link-pick-name">'+esc(incomeTx.comercio)+'</span>'+
          '<span class="link-pick-sub">'+dayLabel(incomeTx.fecha)+'</span></span>'+
        '<span class="link-pick-amt tabular pos">+'+money(incomeTx.monto)+'</span>'+
      '</div>'+
      '<label class="draft-label">Monto a asignar</label>'+
      '<input type="text" inputmode="decimal" class="draft-input amount tabular" data-link-monto-field value="'+(d.montoDraft||'')+'" placeholder="0">'+
      '<div style="display:flex;gap:10px;margin-top:14px;">'+
        '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-link-cancel>Volver</button>'+
        '<button class="save-tx-btn" style="flex:1;" data-link-confirm>Asignar</button>'+
      '</div>'+
    '</div>';
}
export function renderLinkFlowContent(){
  const lf = state.linkFlow;
  if(lf.mode==='fromPendiente'){
    const gastoTx = getTx(lf.expenseTxId);
    const p = gastoTx ? gastoTx.porCobrar[lf.idx] : null;
    if(!gastoTx || !p) return '<div class="sheet-top"><div class="merchant">Ya no existe</div></div>';
    if(lf.seleccionado){
      const incomeTx = getTx(lf.seleccionado);
      if(incomeTx) return renderAssignAmountStep(p, gastoTx, incomeTx, lf.idx);
      lf.seleccionado = null; // el depósito elegido ya no existe -- vuelve a la lista
    }
    const asignaciones = (p.asignaciones && p.asignaciones.length) ? p.asignaciones : (p.linkedTxId ? [{incomeTxId:p.linkedTxId, monto:p.montoRecibido}] : []);
    const yaAsignadoTotal = receivableAssignedTotal(p);
    const asignadosHtml = asignaciones.length ? '<div class="card" style="padding:12px 16px;margin-bottom:12px;">'+
        '<div class="sheet-block-title" style="margin-bottom:6px;">Pagos ya asignados</div>'+
        asignaciones.map(a=>{
          const it = getTx(a.incomeTxId);
          return '<div class="split-row" style="align-items:center;">'+
            '<span style="flex:1;">'+esc(it?it.comercio:'Depósito')+'</span>'+
            '<span class="tabular muted" style="margin-right:8px;">'+money(a.monto)+'</span>'+
            '<button class="rm-btn" data-unassign-income="'+lf.expenseTxId+'|'+lf.idx+'|'+a.incomeTxId+'" aria-label="Quitar esta asignación">'+ICONS.trash+'</button>'+
          '</div>';
        }).join('')+
      '</div>' : '';
    const ingresos = TRANSACTIONS.filter(t=>t.tipo==='ingreso').slice().sort((a,b)=> (b.fecha+b.hora).localeCompare(a.fecha+a.hora));
    const rows = ingresos.map(t=>{
      const restanteDeposito = Math.max(t.monto - incomeAssignedTotal(t.id), 0);
      return '<button class="link-pick-row" data-select-income="'+t.id+'">'+
        '<span class="link-pick-body"><span class="link-pick-name">'+esc(t.comercio)+'</span>'+
          '<span class="link-pick-sub">'+dayLabel(t.fecha)+(restanteDeposito<t.monto?' · le quedan '+money(restanteDeposito)+' sin asignar':'')+'</span></span>'+
        '<span class="link-pick-amt tabular pos">+'+money(t.monto)+'</span>'+
      '</button>';
    }).join('');
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
        '<div class="merchant" style="font-size:17px;">¿Qué depósito corresponde?</div>'+
        '<div class="meta">Elige el ingreso que corresponde a '+(p.persona||'este pendiente')+' — '+esc(gastoTx.comercio)+
          (yaAsignadoTotal>0 ? ' · ya asignado: '+money(yaAsignadoTotal) : '')+'.</div>'+
      '</div>'+
      asignadosHtml+
      (ingresos.length? rows : '<div class="card placeholder-card">'+ICONS.inbox+'<h3>No tienes ingresos registrados</h3><p>Cuando tengas una transacción de ingreso, aparecerá acá para vincularla.</p></div>');
  } else {
    const ingresoTx = getTx(lf.incomeTxId);
    if(!ingresoTx) return '<div class="sheet-top"><div class="merchant">Ya no existe</div></div>';
    if(lf.seleccionado){
      const gastoTx = getTx(lf.seleccionado.expenseTxId);
      const p = gastoTx ? gastoTx.porCobrar[lf.seleccionado.idx] : null;
      if(gastoTx && p) return renderAssignAmountStep(p, gastoTx, ingresoTx, lf.seleccionado.idx);
      lf.seleccionado = null; // el pendiente elegido ya no existe -- vuelve a la lista
    }
    const pendientes = allPendingReceivables();
    const yaAsignadoDelDeposito = incomeAssignedTotal(ingresoTx.id);
    const linksDeEsteDeposito = receivablesLinkedFrom(ingresoTx.id);
    const asignadosHtml = linksDeEsteDeposito.length ? '<div class="card" style="padding:12px 16px;margin-bottom:12px;">'+
        '<div class="sheet-block-title" style="margin-bottom:6px;">Ya asignado a</div>'+
        linksDeEsteDeposito.map(l=>{
          return '<div class="split-row" style="align-items:center;">'+
            '<span style="flex:1;">'+(l.persona||'Sin nombre')+' — '+esc(l.comercio)+'</span>'+
            '<span class="tabular muted" style="margin-right:8px;">'+money(l.montoAsignado)+'</span>'+
            '<button class="rm-btn" data-unassign-income="'+l.expenseTxId+'|'+l.idx+'|'+ingresoTx.id+'" aria-label="Quitar esta asignación">'+ICONS.trash+'</button>'+
          '</div>';
        }).join('')+
      '</div>' : '';
    const rows = pendientes.map(p=>{
      const montoTxt = p.monto!=null ? money(p.restante)+' restante' : 'monto por confirmar';
      return '<button class="link-pick-row" data-select-pending="'+p.expenseTxId+'|'+p.idx+'">'+
        '<span class="link-pick-body"><span class="link-pick-name">'+esc(p.persona||'Sin nombre')+
          (p.tipo==='reembolso'?' <span class="pend-tipo-tag" style="margin-left:4px;">Reembolso</span>':'')+
          (p.estado==='parcial'?' <span class="pend-tipo-tag" style="margin-left:4px;">Parcial</span>':'')+'</span>'+
          '<span class="link-pick-sub">'+esc(p.comercio)+' · '+dayLabel(p.fecha)+'</span></span>'+
        '<span class="link-pick-amt tabular muted">'+montoTxt+'</span>'+
      '</button>';
    }).join('');
    // Caso B (reembolso inesperado, ver applyUnexpectedReimbursement en helpers.ts): este
    // depósito puede no corresponder a NINGÚN pendiente ya marcado (isapre/seguro que reembolsa
    // sin que lo hubieras anticipado) -- en vez de quedar sin poder aplicarlo nunca, se ofrece
    // elegir directamente el gasto original y aplicarlo ahí como contra-gasto, con el mismo
    // efecto final que si se hubiera anticipado desde el principio.
    const gastos = TRANSACTIONS.filter(t=>t.tipo==='gasto' && t.estado!=='no_es_gasto').slice().sort((a,b)=> (b.fecha+b.hora).localeCompare(a.fecha+a.hora));
    const gastoRows = gastos.map(t=>
      '<button class="link-pick-row" data-pick-gasto-reembolso="'+t.id+'">'+
        '<span class="link-pick-body"><span class="link-pick-name">'+esc(t.comercio)+'</span>'+
          '<span class="link-pick-sub">'+dayLabel(t.fecha)+'</span></span>'+
        '<span class="link-pick-amt tabular muted">'+money(t.monto)+'</span>'+
      '</button>'
    ).join('');
    const reembolsoInesperado = '<button class="split-toggle-link" data-toggle-mostrar-gastos-reembolso style="display:block;margin:14px 0 8px;">'+
        (lf.mostrarGastos ? 'Ocultar gastos' : '¿Es un reembolso que no esperabas? Elige el gasto original')+
      '</button>'+
      (lf.mostrarGastos
        ? (gastos.length ? gastoRows : '<p class="muted" style="font-size:12.5px;">No tienes gastos registrados todavía.</p>')
        : '');
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
        '<div class="merchant" style="font-size:17px;">¿A qué pendiente corresponde?</div>'+
        '<div class="meta">Este depósito de '+money(ingresoTx.monto)+' ('+esc(ingresoTx.comercio)+')'+
          (yaAsignadoDelDeposito>0 ? ' ya tiene '+money(yaAsignadoDelDeposito)+' asignado' : '')+'.</div>'+
      '</div>'+
      asignadosHtml+
      (pendientes.length? rows : '<div class="card placeholder-card">'+ICONS.checkCircle+'<h3>No tienes pendientes</h3><p>No hay ningún cobro o reembolso pendiente para vincular todavía.</p></div>')+
      reembolsoInesperado;
  }
}

/* ---------- split a receipt with friends (real OCR via cloudflare-worker-ocr/; the
   "share by link" step in renderReceiptSummary is still a coming-soon placeholder) ---------- */
export let receiptItemIdCounter = 0;
// events.ts adds items to the "split receipt" assistant from outside -- see the note about
// setters in state.ts.
export function nextReceiptItemId(){ receiptItemIdCounter++; return receiptItemIdCounter; }
export function receiptPeople(){ return ['Yo'].concat(CONTACTS); }
export function openReceiptFlow(expenseTxId){
  const gastoTx = getTx(expenseTxId);
  if(!gastoTx) return;
  state.boleta = {step:'capturar', expenseTxId, comercio: gastoTx.comercio, items:[], asign:{}, propinaUnit:'%', propinaValor:''};
  openSheetOverlay();
  renderSheet();
  document.getElementById('sheet-content').scrollTop = 0;
}
export function receiptPersonTotals(){
  const b = state.boleta;
  const totals = {};
  receiptPeople().forEach(p=>totals[p]=0);
  b.items.forEach(item=>{
    const asignados = b.asign[item.id] || [];
    if(asignados.length===0) return;
    const share = item.monto / asignados.length;
    asignados.forEach(p=>{ totals[p] = (totals[p]||0) + share; });
  });
  return totals;
}
export function receiptTotal(){ return state.boleta.items.reduce((s,i)=>s+i.monto,0); }
// Tip: a % (over the items' subtotal) or a fixed amount — it's added on top of the
// items and multiplies equally what each person owes (nobody "gets out" of the
// tip just because they ate less, it's split proportionally to what each one consumed).
export function receiptTipAmount(){
  const b = state.boleta;
  const v = b.propinaValor==='' ? null : safeEvalExpr(String(b.propinaValor));
  if(v==null || v<=0) return 0;
  return b.propinaUnit==='%' ? Math.round(receiptTotal()*v/100) : Math.round(v);
}
export function receiptTotalWithTip(){ return receiptTotal() + receiptTipAmount(); }
export function receiptPersonTotalsWithTip(){
  const subtotal = receiptTotal();
  const propina = receiptTipAmount();
  const base = receiptPersonTotals();
  if(propina<=0 || subtotal<=0) return base;
  const factor = (subtotal+propina)/subtotal;
  const out = {};
  Object.keys(base).forEach(p=>{ out[p] = base[p]*factor; });
  return out;
}
export function renderReceiptCapture(){
  const b = state.boleta;
  const configurado = boletaWorkerConfigured();
  return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
      '<div class="merchant" style="font-size:17px;">Boleta de '+esc(b.comercio||'esta transacción')+'</div>'+
      '<div class="meta">Sácale una foto o súbela desde tu galería y la convertimos en una lista de items para repartir.</div>'+
    '</div>'+
    '<div class="boleta-capture-row">'+
      '<label class="boleta-capture-btn" style="cursor:pointer;">'+ICONS.camera+'<span>Tomar foto</span>'+
        '<input type="file" accept="image/*" capture="environment" data-receipt-file-input style="display:none;">'+
      '</label>'+
      '<label class="boleta-capture-btn" style="cursor:pointer;">'+ICONS.image+'<span>Elegir de galería</span>'+
        '<input type="file" accept="image/*" data-receipt-file-input style="display:none;">'+
      '</label>'+
    '</div>'+
    (configurado ? '' : '<div class="file-format-hint">Todavía falta terminar de configurar el lector de boletas -- mientras tanto puedes agregar los items a mano en el siguiente paso.</div>')+
    '<button class="split-add" data-receipt-goto="items">'+ICONS.plus+' Prefiero agregar los items a mano</button>';
}
export function renderReceiptProcessing(){
  return '<div class="boleta-processing"><div class="boleta-spinner"></div><span>Leyendo tu boleta…</span></div>';
}
export function renderReceiptItems(){
  const b = state.boleta;
  const rows = b.items.map((item,idx)=>
    '<div class="split-row" data-receipt-item-row="'+idx+'">'+
      '<input type="text" data-receipt-item-name="'+idx+'" value="'+esc(item.nombre)+'" placeholder="Nombre del item">'+
      '<span class="num-wrap"><input type="text" inputmode="decimal" data-receipt-item-amount="'+idx+'" value="'+item.monto+'"><span>$</span></span>'+
      '<button class="rm-btn" data-receipt-item-remove="'+idx+'">'+ICONS.trash+'</button>'+
    '</div>'
  ).join('');
  const total = receiptTotal();
  const canContinue = b.items.length>0 && total>0;
  const quickChips = [10,15,20].map(pct=>
    '<button class="boleta-tip-chip'+(b.propinaUnit==='%' && Number(b.propinaValor)===pct?' active':'')+'" data-receipt-tip-quick="'+pct+'">'+pct+'%</button>'
  ).join('');
  const propinaCard = '<div class="card boleta-propina-card">'+
    '<div class="split-mode-row"><span class="muted" style="font-size:12.5px;">¿Agregaste propina?</span>'+
      '<div class="mini-toggle"><button data-receipt-tip-unit="%" class="'+(b.propinaUnit==='%'?'active':'')+'">%</button><button data-receipt-tip-unit="$" class="'+(b.propinaUnit==='$'?'active':'')+'">$</button></div>'+
    '</div>'+
    (b.propinaUnit==='%' ? '<div class="boleta-tip-chips">'+quickChips+'</div>' : '')+
    '<span class="num-wrap"><input type="text" inputmode="decimal" data-receipt-tip-input value="'+b.propinaValor+'" placeholder="'+(b.propinaUnit==='%'?'Otro %':'Monto $')+'"><span>'+b.propinaUnit+'</span></span>'+
  '</div>';
  return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
      '<div class="merchant" style="font-size:17px;">'+esc(b.comercio||'Tu boleta')+'</div>'+
      '<div class="meta">Revisa los items — puedes editarlos, agregar o borrar antes de repartir.</div>'+
    '</div>'+
    rows+
    '<button class="split-add" data-receipt-add-item>'+ICONS.plus+' Agregar item</button>'+
    propinaCard+
    '<div id="boleta-totals-summary">'+renderReceiptItemsTotalsSummary()+'</div>'+
    '<button class="save-tx-btn" style="width:100%;margin-top:14px;" data-receipt-goto="asignar" '+(canContinue?'':'disabled')+'>Continuar</button>';
}
// The totals summary for the "items" step lives in its own block with a fixed id so it can
// be refreshed on its own (without re-rendering the whole sheet) while the user keeps typing
// in an amount or the tip — that way the input doesn't lose focus mid-typing.
export function renderReceiptItemsTotalsSummary(){
  const total = receiptTotal();
  const propina = receiptTipAmount();
  const totalConPropina = receiptTotalWithTip();
  return propina>0
    ? '<div class="split-remaining"><span>Subtotal (sin propina)</span><span class="tabular muted">'+money(total)+'</span></div>'+
      '<div class="split-remaining"><span>Propina</span><span class="tabular">'+money(propina)+'</span></div>'+
      '<div class="split-remaining"><span>Total con propina</span><span class="tabular" style="font-weight:800;">'+money(totalConPropina)+'</span></div>'
    : '<div class="split-remaining"><span>Total de la boleta</span><span class="tabular">'+money(total)+'</span></div>';
}
export function renderReceiptAssign(){
  const b = state.boleta;
  const personas = receiptPeople();
  const itemBlocks = b.items.map(item=>{
    const asignados = b.asign[item.id] || [];
    const chips = personas.map(p=>
      '<button class="boleta-person-chip'+(asignados.includes(p)?' active':'')+'" data-receipt-toggle-person="'+item.id+'|'+p+'">'+p+'</button>'
    ).join('');
    return '<div class="card boleta-item-block">'+
      '<div class="boleta-item-head"><span class="boleta-item-name">'+esc(item.nombre)+'</span><span class="boleta-item-amt tabular">'+money(item.monto)+'</span></div>'+
      '<div class="boleta-person-chips">'+chips+'</div>'+
      (asignados.length===0 ? '<div class="file-format-hint" style="margin-top:8px;">Sin asignar todavía.</div>' : '')+
    '</div>';
  }).join('');
  const totals = receiptPersonTotalsWithTip();
  const totalsSin = receiptPersonTotals();
  const conPropina = receiptTipAmount()>0;
  const sinAsignar = b.items.some(i=>!(b.asign[i.id]||[]).length);
  return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
      '<div class="merchant" style="font-size:17px;">¿Quién se comió qué?</div>'+
      '<div class="meta">Toca los nombres de cada item — si lo comieron entre varios, se divide en partes iguales.</div>'+
    '</div>'+
    itemBlocks+
    '<div class="card boleta-totals-card">'+
      personas.map(p=>receiptTotalRowHtml(p, totalsSin[p]||0, totals[p]||0, conPropina, false)).join('')+
    '</div>'+
    '<button class="save-tx-btn" style="width:100%;margin-top:14px;" data-receipt-goto="resumen" '+(sinAsignar?'disabled':'')+'>Continuar</button>'+
    (sinAsignar ? '<div class="field-error">Asigna cada item a al menos una persona para continuar.</div>' : '');
}
// Row for one person's total — if there's a tip, shows the amount without tip (small, on top)
// and the amount with tip (what they actually owe) below.
export function receiptTotalRowHtml(nombre, sinPropina, conPropinaMonto, showBoth, esYo){
  const amt = showBoth
    ? '<span class="amt-group"><span class="muted tabular boleta-amt-sin">'+money(sinPropina)+' sin propina</span><span class="amt tabular">'+money(conPropinaMonto)+'</span></span>'
    : '<span class="amt tabular">'+money(conPropinaMonto)+'</span>';
  return '<div class="boleta-total-row"><span class="name">'+nombre+(esYo?' (tú)':'')+'</span>'+amt+'</div>';
}
export function renderReceiptSummary(){
  const b = state.boleta;
  const totals = receiptPersonTotalsWithTip();
  const totalsSin = receiptPersonTotals();
  const conPropina = receiptTipAmount()>0;
  return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
      '<div class="merchant" style="font-size:17px;">Así queda repartido</div>'+
      '<div class="meta">Total de la boleta: '+money(receiptTotalWithTip())+(conPropina?' (incluye propina)':'')+'</div>'+
    '</div>'+
    '<div class="card boleta-totals-card">'+
      receiptPeople().map(p=>receiptTotalRowHtml(p, totalsSin[p]||0, totals[p]||0, conPropina, p==='Yo')).join('')+
    '</div>'+
    '<div class="boleta-preview-banner">'+ICONS.sparkle+'<span>Próximamente: vas a poder mandarles un link para que cada uno marque lo que consumió, sin que tengas que calcular tú.</span></div>'+
    '<button class="save-tx-btn" style="width:100%;margin-top:14px;" data-receipt-save>Guardar reparto en la transacción</button>';
}
export function renderReceiptSheetContent(){
  const step = state.boleta.step;
  if(step==='capturar') return renderReceiptCapture();
  if(step==='procesando') return renderReceiptProcessing();
  if(step==='items') return renderReceiptItems();
  if(step==='asignar') return renderReceiptAssign();
  return renderReceiptSummary();
}
export function saveReceipt(){
  const b = state.boleta;
  const gastoTx = getTx(b.expenseTxId);
  if(!gastoTx) return;
  const totals = receiptPersonTotalsWithTip();
  const nuevoPorCobrar: ReceivableItem[] = receiptPeople().filter(p=>p!=='Yo' && totals[p]>0).map(p=>(
    {persona:p, monto:Math.round(totals[p]), pagado:false, tipo:'persona' as const, montoRecibido:null, linkedTxId:null}
  ));
  // the photo replaces whatever manual split existed before on this transaction — it's the source of truth
  // for who consumed what; the expense's total amount isn't touched, it's still what you paid.
  gastoTx.porCobrar = nuevoPorCobrar;
  if(nuevoPorCobrar.length>0) gastoTx.estado = 'por_cobrar';
  state.splitCollectMode[gastoTx.id] = true;
  state.boleta = null;
  closeSheet();
  render();
  openSheet(gastoTx.id);
  toast('Reparto guardado en la transacción');
}
// Before this used ICONS[icon] directly — works for an icon with a name from the fixed set (the
// payment methods: 'card', 'bank', 'cash'), but most expense/income categories
// use a plain emoji as their icon (see catIconMarkup above), so ICONS[icon] gave
// "undefined" and the filter's category chips showed as "undefined Home", "undefined
// Supermarket", etc. catIconMarkup already resolves both cases (known name or plain emoji).
export function chipToggle(attrName, id, label, icon, active){
  return '<button class="cat-picker-chip" data-'+attrName+'="'+id+'" '+(active?'style="background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink);"':'')+'>'+(icon?catIconMarkup(icon)+' ':'')+esc(label)+'</button>';
}
export function renderFilterSheetContent(){
  const af = state.advFilters;
  // Investment platforms themselves are never a transaction's category anymore (see the note
  // on INVESTMENT_GOALS in state.ts) -- filtering by them here would be a dead option that
  // never matches anything, so they're swapped for the same Goal/General options the category
  // picker itself offers.
  const catChips = '<div class="cat-picker-grid">'+
    chipToggle('toggle-filter-cat','__sin_cat__','Sin categoría', null, af.cats.includes('__sin_cat__'))+
    Object.keys(CATEGORIES).filter(k=>CATEGORIES[k].tipo!=='inversion').map(k=>chipToggle('toggle-filter-cat', k, CATEGORIES[k].nombre, CATEGORIES[k].icon, af.cats.includes(k))).join('')+
    investmentCatOptions().map(o=>chipToggle('toggle-filter-cat', o.value, o.label, o.icon, af.cats.includes(o.value))).join('')+
  '</div>';
  // Bug real: "Gasto de grupo" (SHARED_EXPENSE_PAYMENT_METHOD_ID, ver ensureSharedExpensePaymentMethod
  // en views/menu.ts) no es un medio de pago de verdad -- es un valor sintético que se le pone al
  // campo `medio` de "mi parte" de un gasto de grupo que registró OTRA persona (esa plata nunca
  // salió de ninguna tarjeta/cuenta tuya), solo para que ese campo tenga algo. Se cuela en
  // PAYMENT_METHODS (así lo puede mostrar el detalle de esa transacción) pero no pertenece en
  // este filtro -- el filtro de grupo (separado, más abajo) ya cubre esa dimensión.
  const medioChips = '<div class="cat-picker-grid">'+
    Object.keys(PAYMENT_METHODS).filter(k=>k!==SHARED_EXPENSE_PAYMENT_METHOD_ID).map(k=>chipToggle('toggle-filter-medio', k, PAYMENT_METHODS[k].nombre, PAYMENT_METHODS[k].icon, af.medios.includes(k))).join('')+
  '</div>';
  // Solo transacciones compartidas con un grupo tienen groupId -- si todavía no tiene ningún
  // grupo, no tiene sentido ofrecer este filtro (quedaría vacío, sin nada que elegir). "Personal"
  // es un chip más, siempre presente cuando hay al menos un grupo: representa las transacciones
  // SIN grupo (ver PERSONAL_GROUP_ID en views/transacciones.ts), para poder ver "solo lo mío",
  // "solo tal grupo", o cualquier combinación de ambos a la vez.
  const grupoChips = GROUPS.length ? '<div class="cat-picker-grid">'+
    chipToggle('toggle-filter-grupo', PERSONAL_GROUP_ID, 'Personal', '🙋', af.grupos.includes(PERSONAL_GROUP_ID))+
    GROUPS.map(g=>chipToggle('toggle-filter-grupo', g.id, g.nombre, g.icono, af.grupos.includes(g.id))).join('')+
  '</div>' : '';
  const count = advFilterCount();
  return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;">'+
      '<div class="merchant" style="font-size:17px;">Filtros</div>'+
      '<div class="meta">Filtra las transacciones por categoría, tarjeta, grupo o fecha.</div>'+
    '</div>'+
    '<div class="sheet-block"><div class="sheet-block-title">Categoría</div>'+catChips+'</div>'+
    '<div class="sheet-block"><div class="sheet-block-title">Tarjeta / medio</div>'+medioChips+'</div>'+
    (grupoChips ? '<div class="sheet-block"><div class="sheet-block-title">Grupo</div>'+grupoChips+'</div>' : '')+
    '<div class="sheet-block"><div class="sheet-block-title">Rango de fechas</div>'+
      '<div class="filter-date-row">'+
        '<input type="date" data-filter-date="from" value="'+(af.dateFrom||'')+'" aria-label="Desde">'+
        '<input type="date" data-filter-date="to" value="'+(af.dateTo||'')+'" aria-label="Hasta">'+
      '</div>'+
    '</div>'+
    '<div class="sheet-block" style="display:flex;gap:10px;">'+
      '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-clear-advfilters>Limpiar'+(count?' ('+count+')':'')+'</button>'+
      '<button class="save-tx-btn" style="flex:1;" data-apply-advfilters>Ver resultados</button>'+
    '</div>';
}
export function renderNewTxSheetContent(d){
  const tipoOpts = [{id:'gasto',label:'Gasto'},{id:'ingreso',label:'Ingreso'},{id:'inversion',label:'Inversión'}];
  const medioOpts = Object.keys(PAYMENT_METHODS).map(k=>'<option value="'+k+'" '+(d.medio===k?'selected':'')+'>'+esc(PAYMENT_METHODS[k].nombre)+'</option>').join('')+
    '<option value="__nuevo_medio__">+ Agregar tarjeta o medio nuevo…</option>';
  const canSave = d.comercio.trim().length>0 && d.monto>0;
  const nm = state.newPaymentMethodDraft;
  const isInvestDraft = d.tipo==='inversion';
  const newPaymentMethodForm = state.addingPaymentMethod
    ? '<div class="new-medio-form">'+
        '<label class="draft-label">Nombre de la tarjeta o medio</label>'+
        '<input type="text" class="draft-input" data-new-payment-method-field="nombre" value="'+esc(nm.nombre)+'" placeholder="Ej: Visa Falabella, Mach…">'+
        '<label class="draft-label" style="margin-top:12px;">Últimos 4 dígitos (opcional)</label>'+
        '<input type="text" inputmode="numeric" maxlength="4" class="draft-input" data-new-payment-method-field="ultimos4" value="'+esc(nm.ultimos4)+'" placeholder="Ej: 1234">'+
        '<div style="display:flex;gap:10px;margin-top:12px;">'+
          '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-new-payment-method>Cancelar</button>'+
          '<button class="save-tx-btn" style="flex:1;" data-save-new-payment-method '+(nm.nombre.trim()?'':'disabled')+'>Agregar</button>'+
        '</div>'+
      '</div>'
    : '';
  // Same .sheet-block/.card wrapper used by an already-created transaction's detail
  // (before, this sheet was a flat list of loose fields, very different from how it looks
  // afterwards when opening that same transaction) — groups the same things the detail groups: amount and
  // date, type + recurrence, category (with the compact icon + select row), payment method.
  return '<div class="sheet-top" style="padding-top:4px;">'+
      '<div class="meta" style="font-size:13px;font-weight:700;color:var(--text);">Nueva transacción</div>'+
    '</div>'+

    '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Comercio y monto</div>'+
      '<div class="draft-field"><label class="draft-label">Comercio</label>'+
        '<input type="text" class="draft-input" data-draft-field="comercio" value="'+esc(d.comercio)+'" placeholder="Ej: Jumbo, Uber, Sueldo…"></div>'+
      '<div class="draft-field" style="margin-top:14px;">'+
        '<label class="draft-label">Monto</label>'+
        monedaSelectorHtml(d)+
        '<input type="text" inputmode="decimal" class="draft-input amount tabular" data-draft-field="monto" value="'+(esUSD(d)?(d.montoOriginal||''):(d.monto||''))+'" placeholder="0">'+
        conversionHtml(d)+
      '</div>'+
      '<div class="draft-field" style="margin-top:14px;"><label class="draft-label">Fecha</label>'+
        '<input type="date" class="draft-input" data-draft-field="fecha" value="'+d.fecha+'"></div>'+
    '</div>'+

    '<div class="sheet-block card" style="padding:16px;">'+
      '<div class="draft-label" style="margin-bottom:7px;">Tipo</div>'+segmentedHtml('draft-tipo', tipoOpts, d.tipo)+
      (isInvestDraft ? '' :
        '<div class="draft-label" style="margin:16px 0 7px;">Recurrencia</div>'+
        segmentedHtml('draft-recurrencia', [{id:'variable',label:'Variable'},{id:'mensual',label:'Mensual'},{id:'anual',label:'Anual'}], d.recurrencia))+
    '</div>'+

    '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Categoría</div>'+renderDraftCategoryRow(d)+'</div>'+

    // Acciones rápidas (marcar por cobrar a alguien/reembolso pendiente/no es gasto) BEFORE the
    // transaction is even saved -- the whole point of this fix, mirroring exactly what a gasto's
    // detail already offers after saving (same block, same events.ts handlers, resolved via
    // currentEditableTx() instead of getTx() while state.creatingNew is true). Only for gasto,
    // same gating as the saved-tx detail (there isIncome/isInvest both skip it).
    (d.tipo==='gasto' ? renderQuickActionsBlock(d) : d.tipo==='ingreso' ? renderIncomeQuickActionsBlock(d) : '')+

    '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Medio de pago</div>'+
      (state.addingPaymentMethod ? '' : '<select class="draft-select" data-draft-field="medio">'+medioOpts+'</select>')+
      newPaymentMethodForm+
    '</div>'+

    '<button class="save-tx-btn" data-save-draft="1" '+(canSave?'':'disabled')+'>Guardar transacción</button>'+
    (canSave?'':'<div class="field-error">Ponle un nombre de comercio y un monto para poder guardar.</div>');
}
export function saveDraftTx(){
  const d = state.draftTx;
  if(!d || d.comercio.trim().length===0 || !(d.monto>0)) return null;
  draftIdCounter++;
  const id = 'manual-'+Date.now()+'-'+draftIdCounter;
  const tx: Transaction = {
    id, fecha:d.fecha, hora:d.hora, comercio:d.comercio.trim(), monto:Math.round(d.monto),
    medio:d.medio, tipo:d.tipo, recurrencia:d.recurrencia,
    // d.estado is only ever set once Acciones rápidas has been touched on the draft (see
    // renderQuickActionsBlock/the data-action dispatcher in events.ts, both now operating on
    // state.draftTx via currentEditableTx() the same way they operate on a saved Transaction) --
    // the old categorías-based default is still the fallback for the plain "just save it" path,
    // exactly as it always was.
    estado: d.estado || (d.categorias.length>0 ? 'confirmado' : 'pendiente'),
    categorias: d.categorias.length>0 ? [{cat:d.categorias[0].cat, monto:Math.round(d.monto)}] : [],
    // Same reasoning: whatever porCobrar rows (persona and/or reembolso) got built pre-save
    // carry straight over -- this is a data-continuity fix, not a new accounting rule, so a
    // gasto created with "Por cobrar a alguien" already filled in ends up identical to one
    // saved bare and then edited the old two-step way.
    porCobrar: d.porCobrar && d.porCobrar.length>0 ? d.porCobrar : [],
    reglaAuto:false, nota:'',
    // monto (arriba) ya está en pesos -- el campo de monto en USD escribe montoOriginal y
    // deja monto convertido, así que acá no hay que convertir nada, solo arrastrar la
    // trazabilidad. Una compra en pesos no lleva ninguno de los tres campos.
    origen:'manual' // typed by hand right here -- the reconciliation engine (reconcile.ts) can never touch this
  };
  // pagador/divisionTipo only mean anything once there's a persona split (see commitPersonaSplit
  // in shared-expenses.ts, which is exactly what "Por cobrar a alguien" runs pre-save too) --
  // undefined on a plain draft, same as an untouched field on any other new Transaction literal.
  if(esUSD(d) && d.tipoCambio){
    (tx as any).moneda = 'USD';
    (tx as any).montoOriginal = d.montoOriginal;
    (tx as any).tipoCambio = d.tipoCambio;
  }
  if(d.pagador) tx.pagador = d.pagador;
  if(d.divisionTipo) tx.divisionTipo = d.divisionTipo;
  TRANSACTIONS.push(tx);
  ensureMonthExists(periodoDeTx(tx));
  // See bumpPlatformValueForContribution (views/inversiones.ts) -- a brand new inversión
  // transaction already classified to a Goal/General bucket counts as money landing in that
  // platform right now, same as any other creation/edit/delete of one.
  if(tx.tipo==='inversion' && tx.categorias[0]){
    bumpPlatformValueForContribution(platformIdForInvestmentCat(tx.categorias[0].cat), tx.monto);
  }
  if(state.createExpenseFromGroupId){
    // Comes from "Add an expense" inside a group -- events.ts sets up the rest (leaves
    // state.shareDraft preloaded with this group) as soon as we get back with the transaction
    // created, so here we just leave its detail open instead of closing the sheet.
    state.openTxId = id; state.creatingNew = false;
    renderSheet();
    document.getElementById('sheet-content').scrollTop = 0;
  } else {
    state.categoryFilter=null; state.categoryFilterMonth=null; state.filter='todas'; state.tab='transacciones';
    closeSheet();
    render();
    toast('Transacción agregada');
  }
  return tx;
}
export function renderSheet(){
  if(state.boleta){
    const contentEl = document.getElementById('sheet-content');
    contentEl.innerHTML = renderReceiptSheetContent();
    document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
    return;
  }
  if(state.linkFlow){
    const contentEl = document.getElementById('sheet-content');
    contentEl.innerHTML = renderLinkFlowContent();
    document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
    return;
  }
  if(state.filterSheetOpen){
    const contentEl = document.getElementById('sheet-content');
    contentEl.innerHTML = renderFilterSheetContent();
    document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
    return;
  }
  if(state.deleteSheet){
    const contentEl = document.getElementById('sheet-content');
    contentEl.innerHTML = renderEliminarTxContent();
    document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
    return;
  }
  if(state.notaSheet){
    const contentEl = document.getElementById('sheet-content');
    contentEl.innerHTML = renderNotaCategoriaContent();
    document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
    return;
  }
  if(state.creatingNew){
    const contentEl = document.getElementById('sheet-content');
    contentEl.innerHTML = renderNewTxSheetContent(state.draftTx);
    document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
    return;
  }
  if(!state.openTxId){ return; }
  const t = getTx(state.openTxId);
  if(!t){ closeSheet(); return; }
  const contentEl = document.getElementById('sheet-content');
  contentEl.innerHTML = renderSheetContent(t);
  document.getElementById('sheet-close-btn').innerHTML = ICONS.close;
}

