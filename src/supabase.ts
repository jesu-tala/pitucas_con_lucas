import { periodoActual, getDiaInicioPeriodo, setDiaInicioPeriodo } from './periodo';
import { phone } from './events';
import { applyCuotaMonto } from './helpers';
import { render } from './render';
import { monthLabelFor, regenerateInstallmentsFor, asegurarPeriodosDeTransacciones } from './shared-expenses';
import { migrateLegacyCategoryColor } from './category-colors';
import { CATEGORIES, CATEGORY_SEED_DEFAULTS, CONTACTS, ultimoRespaldo, setUltimoRespaldo, GROUP_CATEGORY_RULES, TRANSFER_INFO, PAYMENT_METHODS, SPENDING_GOAL_PCT, INVESTMENT_GOALS, TOTAL_GOAL_CHECKS, MONTHS, MONTH_LABEL, PLANNER, PLATFORM_DATA, BUDGETS, BUDGET_ALERTS_SENT, TRANSACTIONS, currentMonthIndex, getPlannerDefaults, importIdCounter, goalIdCounter, monthlyBudgetTotal, setTransferInfo, setSharedExpenses, setGroups, setGroupParticipants, setImportIdCounter, setCategoryMappings, setContacts, setGroupCategoryRules, setSpendingGoalPct, setInvestmentGoals, setTotalGoalChecks, setGoalIdCounter, setPlanner, setPlatformData, setBudgets, setBudgetAlertsSent, setMonthlyBudgetTotal, setPaidBalances, setTransactions, state, todayISO, NOTAS_CATEGORIA, setNotasCategoria} from './state';
import { absorbImportedRows, loadSharedExpenses, checkBudgetPushAlerts, groupsRealtimeChannel, setGroupsRealtimeChannel, subscribeToGroupsLive } from './views/menu';
/* ===================== SUPABASE: ACCOUNTS + CLOUD SAVING =====================
   Up to this point everything ran the same as the mockup: it rendered with the sample data
   (Fran/Cata/Sushi Itto, etc.) while it's resolved whether there's a real session or not. Everything
   below replaces that sample data with the real household data of the person
   who signed in (or with a freshly created empty state, if it's a new account) —
   they're never mixed nor saved over the demo data. */
export const SUPABASE_URL = 'https://wuxdctmhbuttzssiknkt.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_uLIIyeomS52mPIie__KvAA_ErW-lYhb';
// Push notifications: the public VAPID key (safe to have here, it's public by design —
// the private one lives ONLY as a secret in the Cloudflare Worker) and the URL of that Worker, which is
// the one that actually sends the notifications (see cloudflare-worker/worker.js).
export const VAPID_PUBLIC_KEY = 'BBVwNyDtQKLPpTNpIRMLpl13w9_3ucBwbZKyStc-v5LFU3shPh9Q7HfrmDxR4m60riF1-3dGth9Iwe3BOTgF_uk';
// Replace this with the real URL of your Worker once you deploy it (Cloudflare
// shows it to you as soon as you create the Worker, something like https://your-worker.your-account.workers.dev).
export const PUSH_WORKER_URL = 'https://curly-thunder-b4c6.talajesu.workers.dev';
// Lector de boletas: el MISMO Worker de arriba (cloudflare-worker/worker.js), que expone
// /leer-boleta además de /notify -- recibe la foto, la manda a Gemini con instrucciones de
// leerla, y devuelve los items ya separados. Por eso apunta directo a PUSH_WORKER_URL (son el
// mismo Worker) en vez de tener su propio "PEGA_AQUI" -- una sola URL que mantener al día, no dos.
export let OCR_WORKER_URL = PUSH_WORKER_URL;
export function boletaWorkerConfigured(){
  return typeof OCR_WORKER_URL==='string' && OCR_WORKER_URL.indexOf('PEGA_AQUI')===-1;
}
// The actual creation of the client (and everything below that depends on it existing) was moved
// to initSupabaseAuth() -- if this ran as a module-level side effect (just from
// importing this file), it would run BEFORE the first render() with the sample
// data that app.ts does on startup, reversing the order the app had as a single
// piece (further down, in the original file, that startup happened textually after the
// first render()). app.ts calls initSupabaseAuth() by hand, after that first render(),
// to preserve the same order.
export let sb: any = null;
// Only real callers of this are demo.ts (nulling it out for the duration of demo mode is the
// single choke point that makes every "if(!sb) return" guard across the app -- writes, group
// mutations, OCR, email import -- a safe no-op without touching each one by hand) and its own
// restore afterwards.
export function setSb(v: any){ sb = v; }

export let currentUser = null;          // Supabase Auth user object, or null if there's no session
export let currentHouseholdId = null;   // uuid of the household whose data is currently loaded
export let authMode = 'login';          // 'login' | 'signup' — which auth-gate tab is active
export let suppressAutoSave = true;     // true while loaded data is being applied (so as not to
                                  // save back what was just read)
export let saveTimer = null;
export let lastSavedBlobJSON = null;    // last state already saved in Supabase — so as not to save again
                                  // (nor show "Saving…") when the DOM changed but the
                                  // actual data is the same (see writeStateToSupabase)

export function emptyAppStateBlob(){
  const ym = periodoActual();
  const catsBase = {};
  Object.keys(CATEGORY_SEED_DEFAULTS).forEach(function(k){ catsBase[k] = Object.assign({}, CATEGORY_SEED_DEFAULTS[k]); });
  const monthLabelObj = {}; monthLabelObj[ym] = monthLabelFor(ym);
  return {
    transacciones: [],
    categorias: catsBase,
    mediosPago: {efectivo:{nombre:'Efectivo', corto:'Efectivo', icon:'cash'}},
    presupuestos: {},
    monthlyBudgetTotal: 0,
    metasGastoPct: {fijo:45, variable:17},
    datosTransferencia: {nombre:'', rut:'', banco:'', tipoCuenta:'', numeroCuenta:'', email:''},
    metasInversion: [],
    plataformas: {},
    planificador: {base:0, metaPcts:{}},
    metasTotalChecks: {},
    presupuestoAvisosEnviados: {},
    months: [ym],
    monthLabel: monthLabelObj,
    diaInicioPeriodo: 1,
    // A diferencia de categorías/medios de pago, no hay un valor "de ejemplo" razonable para
    // los nombres de personas con las que reparte gastos -- una cuenta nueva de verdad arranca
    // sin ninguno, no con los 4 nombres de la maqueta (Cata/Fran/Pancho/Mamá).
    contactos: [],
    reglasGrupoCategoria: {},
    ultimoRespaldo: null
  };
}

// Deep-copies a plain JSON-serializable value -- used below so that whoever calls
// buildFullStateBlob() gets a truly INDEPENDENT snapshot, never a live reference into the
// app's actual working state.
function deepClone<T>(v: T): T { return JSON.parse(JSON.stringify(v)); }

// The same format already used by "JSON Backup" (buildBackupJSON), extended with the
// total-goal checks and the months — previously those two didn't travel in the backup.
//
// IMPORTANT (bug fixed here, real incident): this used to return several of these fields
// (categorias, mediosPago, months, monthLabel) as LIVE REFERENCES to CATEGORIES/PAYMENT_METHODS/
// MONTHS/MONTH_LABEL themselves -- not copies. applyStateBlob() (below) mutates those same
// objects IN PLACE (it empties them, then Object.assign()s the new data in). Every caller that
// takes a "snapshot" with buildFullStateBlob() and holds onto it while something ELSE later
// calls applyStateBlob() (demo.ts's enterDemoMode/exitDemoMode is exactly this: snapshot the
// real state, swap in synthetic data, swap back later) was silently getting its "snapshot"
// corrupted by that later mutation, because it was never a separate object to begin with. That
// is exactly how activating and then deactivating demo mode once destroyed a real account's
// category names/colors and payment methods -- exitDemoMode() "restored" from a snapshot that
// had already been overwritten by the demo data, and the app's normal autosave then wrote that
// corrupted state back to Supabase a couple seconds later, no further action needed. The whole
// return value is deep-cloned now so this function's result is ALWAYS a true, independent
// snapshot, regardless of what happens to the live state afterward -- this class of bug can't
// recur through this function again, for any current or future field.
export function buildFullStateBlob(){
  return deepClone({
    // sharedByOthers is never persisted -- it's recalculated on its own from gastos_compartidos/
    // gasto_reparto every time (see syncSharedExpenses), so it can never end up
    // out of sync with the real source or duplicated.
    transacciones: TRANSACTIONS.filter(t=>!t.sharedByOthers), categorias: CATEGORIES, mediosPago: PAYMENT_METHODS,
    presupuestos: BUDGETS, monthlyBudgetTotal: monthlyBudgetTotal,
    metasGastoPct: SPENDING_GOAL_PCT, datosTransferencia: TRANSFER_INFO,
    metasInversion: INVESTMENT_GOALS, plataformas: PLATFORM_DATA, planificador: PLANNER,
    metasTotalChecks: TOTAL_GOAL_CHECKS, presupuestoAvisosEnviados: BUDGET_ALERTS_SENT,
    notasCategoria: NOTAS_CATEGORIA,
    diaInicioPeriodo: getDiaInicioPeriodo(),
    months: MONTHS, monthLabel: MONTH_LABEL, contactos: CONTACTS, reglasGrupoCategoria: GROUP_CATEGORY_RULES,
    ultimoRespaldo: ultimoRespaldo
  });
}

// CATEGORIES, PAYMENT_METHODS, MONTHS and MONTH_LABEL are const — they get emptied and refilled in the
// same object/array, never reassigned. TRANSACTIONS, BUDGETS, INVESTMENT_GOALS,
// PLATFORM_DATA, PLANNER and TOTAL_GOAL_CHECKS are let — those do get reassigned directly.
export function applyStateBlob(blob){
  Object.keys(CATEGORIES).forEach(function(k){ delete CATEGORIES[k]; });
  // Red de seguridad: una cuenta real nunca debería cargar con categorías vacías (toda cuenta
  // arranca sembrada con las por defecto, y de ahí solo se agregan o renombran, nunca hay un
  // camino legítimo a "cero categorías") -- si el blob trae un objeto vacío (el incidente real
  // que motivó esto: un bug de modo demo ya corregido que alcanzó a guardar categorías/medios de
  // pago vacíos en Supabase antes del fix), se siembra con las por defecto en vez de dejar la
  // cuenta en blanco para siempre. deepClone() es obligatorio acá -- CATEGORY_SEED_DEFAULTS es
  // una constante COMPARTIDA por toda la app (emptyAppStateBlob la usa para cuentas nuevas
  // también): asignarla por referencia, sin copiar, dejaría que renombrar una categoría de ESTA
  // cuenta corrompiera la semilla de TODAS las cuentas nuevas futuras -- el mismo bug de fondo
  // que ya corrompió esta cuenta, dos veces.
  const categoriasBlob = (blob.categorias && Object.keys(blob.categorias).length) ? blob.categorias : deepClone(CATEGORY_SEED_DEFAULTS);
  Object.assign(CATEGORIES, categoriasBlob);
  // Accounts saved before colores-únicos stored `color: '<palette-name>'` instead of a hue --
  // migrate them in place so every category always has a usable colorHue from here on.
  Object.keys(CATEGORIES).forEach(function(k){
    (CATEGORIES[k] as any).colorHue = migrateLegacyCategoryColor(CATEGORIES[k]);
    delete (CATEGORIES[k] as any).color;
  });
  Object.keys(PAYMENT_METHODS).forEach(function(k){ delete PAYMENT_METHODS[k]; });
  // Misma red de seguridad que arriba, para medios de pago -- una cuenta real siempre tiene al
  // menos "Efectivo" (lo que emptyAppStateBlob() ya siembra para una cuenta nueva).
  const mediosBlob = (blob.mediosPago && Object.keys(blob.mediosPago).length) ? blob.mediosPago : {efectivo:{nombre:'Efectivo', corto:'Efectivo', icon:'cash'}};
  Object.assign(PAYMENT_METHODS, mediosBlob);

  // ANTES de tocar las transacciones: reparar las cuotas de más abajo ya calcula períodos
  // (regenerateInstallmentsFor), y esos dependen de este ajuste. Un blob sin él (cuentas
  // anteriores a que existiera) arranca en 1 = mes calendario, exactamente como siempre.
  setDiaInicioPeriodo(blob.diaInicioPeriodo);

  setTransactions(blob.transacciones || []);
  // Repara datos viejos que hayan quedado "pendiente" con categoría ya asignada -- antes de que
  // applyLockRule (helpers.ts) confirmara la transacción al aplicar una regla automática, una
  // cuenta real podía terminar con transacciones así atrapadas para siempre en la pestaña
  // Pendientes. Ese caso ya no vuelve a pasar hacia adelante, pero esto sana cualquier cuenta que
  // ya haya quedado en ese estado ANTES del arreglo (el arreglo de applyLockRule por sí solo no
  // corrige datos que ya estaban guardados así en Supabase).
  TRANSACTIONS.forEach(function(t){
    if(t.estado==='pendiente' && t.categorias.length>0) t.estado='confirmado';
  });
  // Repara las transacciones importadas del correo ANTES de que ese texto pasara a ser
  // placeholder (ver createTxFromImportRow en views/menu.ts): la nota venía guardada con
  // 'Importado automáticamente desde tu correo' como VALOR real, así que para escribir algo
  // propio había que borrarlo a mano primero. Acá se vacía, para que esas transacciones queden
  // igual que las nuevas. Se compara con el texto EXACTO a propósito: si la persona editó la
  // nota (aunque sea agregándole algo), deja de calzar y no se toca -- esto solo borra el texto
  // que puso la app, nunca algo escrito por ella.
  const NOTA_IMPORT_LEGADA = 'Importado automáticamente desde tu correo';
  TRANSACTIONS.forEach(function(t){
    if(t.importadoEmail && t.nota===NOTA_IMPORT_LEGADA) t.nota='';
  });
  // Repara compras en cuotas guardadas ANTES del arreglo de applyCuotaMonto (events.ts/helpers.ts):
  // el monto de la transacción quedaba en el precio TOTAL de la compra en vez de en la cuota de
  // ese mes (cuotas.montoTotal ni siquiera existía todavía), así que cada mes proyectado repetía
  // ese mismo total completo. Igual que el repaso de "pendiente" de arriba, el arreglo en sí solo
  // actúa hacia adelante (al tocar el switch/stepper) -- esto sana cualquier compra en cuotas que
  // ya haya quedado guardada así desde antes.
  TRANSACTIONS.forEach(function(t){
    if(t.cuotas && t.cuotas.montoTotal==null){
      const montoTotal = t.monto;
      t.cuotas.montoTotal = montoTotal;
      applyCuotaMonto(t, Math.round(montoTotal / t.cuotas.total));
      regenerateInstallmentsFor(t.id);
    }
  });
  setContacts(blob.contactos || []);
  setNotasCategoria(blob.notasCategoria || {});
  setUltimoRespaldo(blob.ultimoRespaldo || null);
  setGroupCategoryRules(blob.reglasGrupoCategoria || {});
  setBudgets(blob.presupuestos || {});
  setMonthlyBudgetTotal(blob.monthlyBudgetTotal || 0);
  setSpendingGoalPct(blob.metasGastoPct || {fijo:45, variable:17});
  setTransferInfo(blob.datosTransferencia || {nombre:'', rut:'', banco:'', tipoCuenta:'', numeroCuenta:'', email:''});
  setInvestmentGoals(blob.metasInversion || []);
  setPlatformData(blob.plataformas || {});
  setTotalGoalChecks(blob.metasTotalChecks || {});
  setBudgetAlertsSent(blob.presupuestoAvisosEnviados || {});

  const ym = periodoActual();
  const meses = (blob.months && blob.months.length) ? blob.months.slice().sort() : [ym];
  MONTHS.length = 0;
  meses.forEach(function(m){ MONTHS.push(m); });
  Object.keys(MONTH_LABEL).forEach(function(k){ delete MONTH_LABEL[k]; });
  const ml = blob.monthLabel || {};
  MONTHS.forEach(function(m){ MONTH_LABEL[m] = ml[m] || monthLabelFor(m); });
  // La lista guardada puede no incluir algún período que hoy sí existe (por ejemplo si el día de
  // inicio cambió desde que se guardó): se completan los de todas las transacciones.
  asegurarPeriodosDeTransacciones();

  setPlanner(blob.planificador || getPlannerDefaults());

  // so new ids continue after what was loaded, not from the fixed demo number
  setGoalIdCounter(INVESTMENT_GOALS.reduce(function(mx,m){
    const n = parseInt(String(m.id).replace(/[^0-9]/g,''),10);
    return isNaN(n) ? mx : Math.max(mx,n);
  }, 0));
  // nextImportId() (state.ts) es UN SOLO contador compartido por tres orígenes de transacción
  // distintos -- 'timp'+n (importar cartola CSV), 'trec'+n (reconciliar con cartola) y
  // 'temail'+n (importar desde el correo, ver txFromEmailImport en views/menu.ts) -- pero esto
  // solo restauraba el máximo ya usado mirando ids 'timp', ignorando 'trec'/'temail' por
  // completo. Para cualquier hogar donde la mayoría de las transacciones vienen del correo (como
  // el suyo), esto hacía que el contador SIEMPRE se restaurara en 0 al recargar la app, así que
  // la siguiente tanda de correos importados volvía a generar ids ya usados por transacciones
  // viejas ("temail1", "temail2"...) -- dos transacciones distintas terminaban con el MISMO id,
  // y como getTx()/TRANSACTIONS.find(t=>t.id===id) devuelve la primera que encuentra, tocar una
  // en la lista podía abrir el detalle de la OTRA (bug real reportado: tocar un gasto de
  // Clínica Alemana de $1.600 mostraba los datos de otra transacción de $9.000).
  setImportIdCounter(TRANSACTIONS.reduce(function(mx,t){
    const m = /^(?:timp|trec|temail)(\d+)$/.exec(t.id);
    if(!m) return mx;
    const n = parseInt(m[1],10);
    return isNaN(n) ? mx : Math.max(mx,n);
  }, 0));

  state.monthIndex = currentMonthIndex();
  state.tab = 'transacciones'; state.summarySub = 'balance'; state.menuSection = null;
  state.openTxId = null; state.creatingNew = false; state.draftTx = null;
  state.categoryFilter = null; state.categoryFilterMonth = null; state.evolutionSelectedMonth = null;
  state.editingPlatformId = null; state.creatingPlatform = false;
  state.confirmDeletePlatformId = null; state.confirmArchivePlatformId = null; state.confirmDeleteTxId = null;
  state.demoMode = false;
}

/* ---------- save indicator (small pill next to the title) ----------
   As requested: normal saving (while typing, when tapping something) should happen quietly, without
   telling her in words that it's "Saving…" or "Saved" — it's understood on its own, without us
   saying it. The only time it IS worth notifying is when something really went wrong
   (no connection, it didn't save) — that could make her lose data without realizing it, so
   that case is still shown. */
export let syncHideTimer = null;
export function updateSyncIndicator(status){
  const el = document.getElementById('sync-indicator');
  if(!el) return;
  clearTimeout(syncHideTimer);
  el.classList.toggle('error', status==='error' || status==='demasiado-grande');
  if(status==='demasiado-grande'){
    // Un mensaje aparte: decir "sin conexión" acá mandaría a revisar el wifi por un problema
    // que no tiene nada que ver, y que además no se va a arreglar solo esperando.
    el.hidden = false; el.textContent = 'Tus datos no caben — borra algo viejo';
  } else if(status==='error'){
    el.hidden = false; el.textContent = 'Sin conexión — no se guardó';
  } else {
    el.hidden = true;
  }
}

/* ---------- save to Supabase (with a short wait so it doesn't write on every keystroke) ---------- */
// Devuelve true si el estado quedó guardado en Supabase (o ya estaba al día), false si el
// guardado falló -- absorbImportedRows() necesita saber esto explícitamente: si marcara como
// "procesado" un correo importado sin haber confirmado que la transacción nueva de verdad se
// guardó, y el guardado fallaba (sin conexión, error de Supabase), esa transacción se perdía
// para siempre en silencio -- quedaba en memoria pero nunca escrita, y como el correo ya
// figuraba procesado, jamás se reintentaba.
// Techo al tamaño del blob. Tiene que decir lo mismo que v_techo en
// backend/supabase/fix_limite_tamano_blob.sql -- el límite REAL lo aplica la base (un trigger,
// porque la API REST se puede llamar sin pasar por esta interfaz); esto de acá existe para dar
// un mensaje claro antes de mandar 2 MB por la red para que los rechacen.
// audit_limite_tamano_blob.js falla si los dos números dejan de coincidir.
export const MAX_BYTES_BLOB = 2097152;   // 2 MB

// Cuántos BYTES ocupa el string en UTF-8, que es lo que mide el trigger con octet_length.
// El .length de JavaScript cuenta unidades UTF-16, así que un blob lleno de acentos y eñes
// pesa más bytes que caracteres -- medir mal acá daría un techo distinto al de la base.
// La cuenta exacta recorre el string entero, así que solo se hace cuando el conteo barato ya
// está cerca del techo: en un guardado normal, que está lejísimos, no se paga nada.
//
// El umbral del camino rápido es un TERCIO del techo, y ese 3 no es holgura al azar: en UTF-8
// un carácter ocupa como máximo 3 bytes por unidad UTF-16 (el peor caso son los del rango
// U+0800–U+FFFF, como el chino). Con un umbral de la mitad, un texto de esos podría pesar
// hasta 1,5 veces el techo y pasar sin que nadie lo midiera. Con un tercio, si el conteo
// barato está por debajo el peso real no puede superar el techo, sea cual sea el contenido.
export function bytesDe(texto){
  if(texto.length < MAX_BYTES_BLOB / 3) return texto.length;
  return new TextEncoder().encode(texto).length;
}

// Reconoce el rechazo del trigger de tamaño (fix_limite_tamano_blob.sql), que llega con
// errcode check_violation. Se mira también el texto por si el código no viaja: el mensaje del
// trigger es el único que habla de "máximo es ... MB".
function esErrorDeTamano(error){
  if(!error) return false;
  if(error.code === '23514') return true;                 // check_violation
  return /el máximo es/i.test(String(error.message||''));
}

export async function writeStateToSupabase(){
  if(!sb || !currentHouseholdId) return true;
  const blobJSON = JSON.stringify(buildFullStateBlob());
  if(bytesDe(blobJSON) > MAX_BYTES_BLOB){
    console.error('Pitucas sin lucas — el blob supera el techo de', MAX_BYTES_BLOB, 'bytes');
    updateSyncIndicator('demasiado-grande');
    return false;
  }
  // Almost everything that happens in the app (switching tabs, opening a transaction, filtering)
  // ends up in a repaint of the phone, and that's why it schedules a save (see autoSaveObserver
  // below) — but most of those repaints didn't change any real data, only the
  // screen. If the state is identical to the last one saved, there's nothing to write:
  // no call to Supabase and no "Saving…/Saved" on screen. That way the indicator appears
  // only when something new was actually saved.
  if(blobJSON === lastSavedBlobJSON) return true;
  updateSyncIndicator('saving');
  try{
    const { error } = await sb.from('app_state').update({
      data: JSON.parse(blobJSON),
      updated_at: new Date().toISOString(),
      updated_by: currentUser ? currentUser.id : null
    }).eq('household_id', currentHouseholdId);
    if(error){
      console.error('Pitucas sin lucas — error guardando en Supabase:', error);
      // El techo real lo pone el trigger de la base, no el chequeo de más arriba: una pestaña
      // vieja con código anterior, o una llamada directa a la API, llegan igual hasta acá. Si
      // el rechazo vino por tamaño hay que decir ESO y no "sin conexión", que manda a revisar
      // el wifi por algo que esperar no arregla.
      updateSyncIndicator(esErrorDeTamano(error) ? 'demasiado-grande' : 'error');
      return false;
    }
    lastSavedBlobJSON = blobJSON;
    updateSyncIndicator('saved');
    // Right after an actual save (not just any repaint) is the only moment when
    // a category's spending could have changed -- that's why it's checked here whether some
    // budget just crossed a threshold, not on every render.
    checkBudgetPushAlerts();
    return true;
  }catch(err){
    console.error('Pitucas sin lucas — error de red guardando en Supabase:', err);
    updateSyncIndicator('error');
    return false;
  }
}
/* ---------- rotar el código de importación (ver backend/supabase/fix_rotar_import_token.sql) ---------- */

// No le pasa el hogar: la función lo saca de auth.uid() adentro, justamente para que nadie
// pueda apuntarla a un hogar ajeno. Devuelve el código nuevo, que se guarda en state para que
// la pantalla lo muestre al toque -- y para que el push de prueba y el lector de boletas, que
// mandan state.importToken al Worker, sigan funcionando sin recargar la app.
export async function rotarImportToken(){
  if(!sb || !currentHouseholdId) return false;
  try{
    const { data, error } = await sb.rpc('rotar_import_token');
    if(error) throw error;
    if(!data) throw new Error('el servidor no devolvió un código nuevo');
    state.importToken = data;
    return true;
  }catch(err){
    console.error('Pitucas sin lucas — error rotando el código de importación:', err);
    return false;
  }
}

/* ---------- historial del blob: listar y restaurar (ver backend/supabase/schema_historial_blob.sql) ---------- */

// A propósito NO trae la columna `data`: 30 snapshots de un blob de 300 KB serían 9 MB
// descargados para dibujar una lista. El resumen (n_transacciones, peso_bytes) lo calcula el
// trigger al guardar justamente para esto, y el blob completo se lee recién al restaurar, del
// lado del servidor, dentro de restaurar_snapshot().
export async function loadHistorialSnapshots(){
  // Limpiar historialLoading también acá es el detalle que importa: quien llama prende la
  // bandera ANTES para pintar "Cargando…", así que un return temprano que no la apague deja la
  // pantalla pegada en "Cargando…" para siempre (sin sesión, o en modo demo, donde sb es null).
  if(!sb || !currentHouseholdId){ state.historialSnapshots = []; state.historialLoading = false; return; }
  state.historialLoading = true; state.historialError = null;
  try{
    const { data, error } = await sb.from('app_state_historial')
      .select('id, snapshot_at, n_transacciones, peso_bytes')
      .eq('household_id', currentHouseholdId)
      .order('snapshot_at', { ascending: false });
    if(error) throw error;
    state.historialSnapshots = data || [];
  }catch(err){
    console.error('Pitucas sin lucas — error cargando el historial:', err);
    state.historialError = 'No se pudo cargar el historial. Revisa tu conexión e intenta de nuevo.';
    state.historialSnapshots = [];
  }
  state.historialLoading = false;
}

// Restaurar es un UPDATE de app_state hecho del lado del servidor, así que el trigger archiva
// solo el estado que había ANTES -- deshacer una restauración equivocada es restaurar el
// snapshot que queda recién creado arriba de la lista.
//
// El orden de lo que pasa después importa y es la parte delicada: en memoria todavía está el
// estado VIEJO, y el autoSaveObserver tiene un guardado agendado que lo escribiría de vuelta
// encima de lo que acabamos de restaurar. Por eso primero se frena el guardado automático
// (suppressAutoSave + clearTimeout), después se aplica el blob restaurado, y recién al final
// se vuelve a soltar -- el mismo orden que usa onAuthenticated() al cargar el hogar.
export async function restaurarSnapshot(snapshotId){
  if(!sb || !currentHouseholdId) return false;
  try{
    suppressAutoSave = true;
    clearTimeout(saveTimer);
    const { error } = await sb.rpc('restaurar_snapshot', { p_snapshot_id: snapshotId });
    if(error) throw error;
    const { data: stateRow, error: readErr } = await sb.from('app_state')
      .select('data').eq('household_id', currentHouseholdId).single();
    if(readErr) throw readErr;
    applyStateBlob((stateRow && stateRow.data) || emptyAppStateBlob());
    // Lo que quedó en memoria ES lo que está guardado, así que no hay nada que escribir: sin
    // esto, el primer repintado dispararía un guardado idéntico y un snapshot de más.
    lastSavedBlobJSON = JSON.stringify(buildFullStateBlob());
    return true;
  }catch(err){
    console.error('Pitucas sin lucas — error restaurando el respaldo:', err);
    return false;
  }finally{
    setTimeout(function(){ suppressAutoSave = false; }, 0);
  }
}

export function scheduleSave(){
  if(suppressAutoSave || !sb || !currentHouseholdId) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(writeStateToSupabase, 1200);
}
// Any data change in this app almost always ends up in a re-render of some
// piece of the phone — there's no single "the state changed" point to hook into (there are
// dozens of handlers, each calling its own render*()). Instead of instrumenting each
// one, the entire phone DOM is observed: any repaint schedules a save
// (with a short wait, so a burst of clicks only saves once at the end) — the check for
// "did anything actually change?" stays inside writeStateToSupabase (above), not here, so
// navigating between screens schedules a save that later gets discarded on its own, without touching the network.
// NOTE: the "Saving…/Saved" indicator itself lives INSIDE #phone and gets updated
// on every save — if it's not excluded here, every update of the indicator triggers a
// mutation, which schedules ANOTHER save, which updates the indicator again... an
// infinite "Saving/Saved" loop without the user having touched anything. That's why
// a batch of mutations is ignored when ALL of them happened inside the indicator itself.
// syncIndicatorEl/autoSaveObserver and the rest of the startup (registering the
// auth-form listener, checking whether there was already a session open) live inside initSupabaseAuth() below
// -- see the note next to "export let sb" about why they can't be
// module-level side effects up here.

/* ---------- auth-gate: UI ---------- */
export function showAuthError(msg){
  const el = document.getElementById('auth-error');
  el.textContent = msg; el.hidden = false;
}
export function clearAuthError(){
  const el = document.getElementById('auth-error');
  el.hidden = true; el.textContent = '';
}
export function showAuthHint(msg, success){
  const el = document.getElementById('auth-hint');
  el.textContent = msg; el.hidden = false;
  el.classList.toggle('success', !!success);
}
export function clearAuthHint(){
  const el = document.getElementById('auth-hint');
  el.hidden = true; el.textContent = ''; el.classList.remove('success');
}
export function setAuthLoading(isLoading){
  const btn = document.getElementById('auth-submit-btn') as HTMLButtonElement;
  btn.disabled = isLoading;
  btn.textContent = isLoading ? 'Un momento…' : (authMode==='login' ? 'Iniciar sesión' : 'Crear cuenta');
}
// When the app opens, we still don't know whether a session was already active — before having that
// answer from Supabase, we used to show the "Sign in" form directly, so
// anyone who already had a session open would see a flash of that screen before getting into their
// data. Now, while that question is being resolved, only a neutral loader is shown (neither
// form nor app) — the form is only shown once it's confirmed there really is no session.
export function showAuthChecking(){
  document.getElementById('auth-checking').hidden = false;
  document.getElementById('auth-content').hidden = true;
}
export function showAuthForm(){
  document.getElementById('auth-checking').hidden = true;
  document.getElementById('auth-content').hidden = false;
  document.getElementById('auth-recovery-content').hidden = true;
}
export function switchAuthMode(mode){
  authMode = mode;
  clearAuthError(); clearAuthHint();
  document.querySelectorAll('[data-auth-tab]').forEach(function(b){
    b.classList.toggle('active', b.getAttribute('data-auth-tab')===mode);
  });
  document.getElementById('auth-password').setAttribute('autocomplete', mode==='signup' ? 'new-password' : 'current-password');
  document.getElementById('auth-forgot-btn').hidden = mode!=='login'; // no tiene sentido al crear una cuenta nueva
  setAuthLoading(false);
}
export function translateAuthError(err){
  const msg = (err && err.message) || '';
  if(/Invalid login credentials/i.test(msg)) return 'Correo o contraseña incorrectos.';
  if(/User already registered/i.test(msg)) return 'Ya existe una cuenta con ese correo — intenta iniciar sesión.';
  if(/Password should be at least|password.*6/i.test(msg)) return 'La contraseña debe tener al menos 6 caracteres.';
  if(/Unable to validate email|invalid.*email/i.test(msg)) return 'Ese correo no parece válido.';
  if(/Failed to fetch|NetworkError|network/i.test(msg)) return 'No se pudo conectar. Revisa tu internet e intenta de nuevo.';
  if(/provider is not enabled|Unsupported provider/i.test(msg)) return 'El login con Google todavía no está activado en el servidor.';
  if(/security purposes.*after|rate limit/i.test(msg)) return 'Espera un momento antes de volver a intentarlo.';
  return msg || 'Ocurrió un error inesperado. Intenta de nuevo.';
}

// Entrar con Google evita por completo el problema de "creé la cuenta pero no confirmé el
// correo, así que el login dice 'contraseña incorrecta'" -- Google ya confirmó ese correo por
// nosotros. redirectTo apunta de vuelta a esta misma página (sin querystring/hash propios, para
// no arrastrar nada raro) -- Supabase completa la sesión sola al volver (detectSessionInUrl,
// activado por defecto), y de ahí sb.auth.onAuthStateChange (ver initSupabaseAuth) sigue el
// mismo camino de siempre (onAuthenticated), sea cual sea el método con el que entró.
export async function handleGoogleSignIn(){
  if(!sb){ showAuthError('No se pudo cargar la conexión con el servidor. Recarga la página.'); return; }
  clearAuthError(); clearAuthHint();
  const { error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin + window.location.pathname }
  });
  if(error) showAuthError(translateAuthError(error));
  // si no hay error, el navegador ya está siendo redirigido a Google -- no hay más que hacer acá
}

// Mientras esto sea true, onAuthenticated() no debe avanzar a cargar los datos del hogar --
// la sesión que trae el link de "olvidé mi contraseña" ya es una sesión válida (Supabase la
// crea apenas detecta el link en la URL), así que sin esta bandera entraría directo a la app
// con la contraseña VIEJA sin darle nunca la oportunidad de elegir una nueva.
export let inPasswordRecovery = false;

export function showAuthRecoveryForm(){
  document.getElementById('auth-content').hidden = true;
  document.getElementById('auth-recovery-content').hidden = false;
}

export async function handleForgotPassword(){
  if(!sb){ showAuthError('No se pudo cargar la conexión con el servidor. Recarga la página.'); return; }
  const email = (document.getElementById('auth-email') as HTMLInputElement).value.trim();
  clearAuthError(); clearAuthHint();
  if(!email){ showAuthError('Escribe tu correo arriba primero, y después toca "¿Olvidaste tu contraseña?".'); return; }
  setAuthLoading(true);
  const { error } = await sb.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + window.location.pathname
  });
  setAuthLoading(false);
  if(error){ showAuthError(translateAuthError(error)); return; }
  showAuthHint('Te mandamos un correo a '+email+' con un link para elegir una contraseña nueva.', true);
}

function showRecoveryError(msg){
  const el = document.getElementById('auth-recovery-error');
  el.textContent = msg; el.hidden = false;
}
function clearRecoveryError(){
  const el = document.getElementById('auth-recovery-error');
  el.hidden = true; el.textContent = '';
}
export async function handlePasswordRecoverySubmit(){
  if(!sb) return;
  const password = (document.getElementById('auth-recovery-password') as HTMLInputElement).value;
  clearRecoveryError();
  if(password.length<6){ showRecoveryError('La contraseña debe tener al menos 6 caracteres.'); return; }
  const btn = document.getElementById('auth-recovery-submit-btn') as HTMLButtonElement;
  btn.disabled = true; btn.textContent = 'Un momento…';
  const { error } = await sb.auth.updateUser({ password });
  btn.disabled = false; btn.textContent = 'Guardar y entrar';
  if(error){ showRecoveryError(translateAuthError(error)); return; }
  // La sesión de recuperación ya es una sesión válida -- una vez guardada la contraseña
  // nueva, entra directo a la app sin pedirle que inicie sesión de nuevo a mano.
  inPasswordRecovery = false;
  document.getElementById('auth-recovery-content').hidden = true;
  const { data } = await sb.auth.getSession();
  if(data && data.session && data.session.user) onAuthenticated(data.session.user);
}

export async function handleAuthSubmit(){
  if(!sb){ showAuthError('No se pudo cargar la conexión con el servidor. Recarga la página.'); return; }
  const email = (document.getElementById('auth-email') as HTMLInputElement).value.trim();
  const password = (document.getElementById('auth-password') as HTMLInputElement).value;
  clearAuthError(); clearAuthHint();
  if(!email || !password){ showAuthError('Completa tu correo y tu contraseña.'); return; }
  if(password.length<6){ showAuthError('La contraseña debe tener al menos 6 caracteres.'); return; }
  setAuthLoading(true);
  try{
    if(authMode==='login'){
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if(error) throw error;
      // sb.auth.onAuthStateChange continues on its own from here (SIGNED_IN event)
    } else {
      const { data, error } = await sb.auth.signUp({ email, password });
      if(error) throw error;
      if(!data.session){
        // project with email confirmation enabled: there's no session until they confirm
        setAuthLoading(false);
        switchAuthMode('login');
        showAuthHint('Cuenta creada — revisa tu correo ('+email+') para confirmarla, y después inicia sesión aquí.', true);
        return;
      }
      // if the project doesn't require confirmation, it already arrives with a session and onAuthStateChange continues on its own
    }
  }catch(err){
    setAuthLoading(false);
    showAuthError(translateAuthError(err));
  }
}
// The auth-form listener lives inside initSupabaseAuth() below.

/* ---------- load/save the real household after authenticating ---------- */
export async function onAuthenticated(user){
  if(inPasswordRecovery){ showAuthForm(); showAuthRecoveryForm(); return; }
  if(currentUser && currentUser.id===user.id) return; // already loaded, don't repeat
  currentUser = user;
  setAuthLoading(true);
  showAuthHint('Cargando tus datos…', false);
  try{
    const { data: memberRows, error: memberErr } = await sb.from('household_members').select('household_id').eq('user_id', user.id).limit(1);
    if(memberErr) throw memberErr;
    if(!memberRows || !memberRows.length){
      throw new Error('Tu cuenta todavía no tiene un hogar asociado. Cierra sesión, espera unos segundos y vuelve a entrar — se crea automáticamente al registrarte.');
    }
    currentHouseholdId = memberRows[0].household_id;
    // The household's import code (import_token) is used for the email import AND
    // for push notifications (so the Worker can validate "which household is this" without
    // having your session) — it's fetched here, as soon as there's a household, so as not to depend on her
    // opening the "Import from your email" screen first. If it fails, it's not serious: that
    // screen retries it on its own, and the push simply won't be sent for now.
    try{
      const { data: hhRow, error: hhErr } = await sb.from('households').select('import_token').eq('id', currentHouseholdId).single();
      if(!hhErr && hhRow){ state.importToken = hhRow.import_token; state.emailImportLoaded = true; }
    }catch(e){ console.error('Pitucas sin lucas — error precargando el código de importación:', e); }
    const { data: stateRow, error: stateErr } = await sb.from('app_state').select('data').eq('household_id', currentHouseholdId).single();
    if(stateErr) throw stateErr;
    const blob = (stateRow && stateRow.data) || {};
    suppressAutoSave = true;
    if(!blob || !Object.keys(blob).length){
      applyStateBlob(emptyAppStateBlob());
      lastSavedBlobJSON = null; // forces the initial save below, even though it's empty
      await writeStateToSupabase(); // saves the freshly built empty state
    } else {
      applyStateBlob(blob);
      lastSavedBlobJSON = JSON.stringify(buildFullStateBlob()); // it's already saved as-is in Supabase
    }
    document.getElementById('auth-gate').hidden = true;
    clearAuthError(); clearAuthHint();
    render();
    setTimeout(function(){
      suppressAutoSave = false;
      absorbImportedRows();
      loadSharedExpenses();
      subscribeToGroupsLive();
    }, 0);
  }catch(err){
    console.error('Pitucas sin lucas — error cargando datos del hogar:', err);
    setAuthLoading(false);
    showAuthForm(); // if it fails, the form needs to be shown so she can see the error (it was hidden)
    showAuthError(translateAuthError(err));
  }
}

export function resetToLoggedOutState(){
  suppressAutoSave = true;
  applyStateBlob(emptyAppStateBlob());
  setGroups([]); setGroupParticipants([]); setSharedExpenses([]); setPaidBalances([]); setCategoryMappings([]);
  state.workspace = 'personal'; state.openGroupId = null;
  if(groupsRealtimeChannel && sb){ sb.removeChannel(groupsRealtimeChannel); setGroupsRealtimeChannel(null); }
  state.emailImportLoaded = false; state.emailImportError = null; state.importToken = null;
  state.notifLoaded = false; state.notifError = null; state.notifSubscribed = false; state.notifBusy = false;
  state.notifTestBusy = false; state.notifTestResult = null;
  (document.getElementById('auth-email') as HTMLInputElement).value = '';
  (document.getElementById('auth-password') as HTMLInputElement).value = '';
  (document.getElementById('auth-recovery-password') as HTMLInputElement).value = '';
  inPasswordRecovery = false;
  clearAuthError(); clearAuthHint();
  switchAuthMode('login');
  document.getElementById('auth-gate').hidden = false;
  showAuthForm();
  setTimeout(function(){ suppressAutoSave = false; }, 0);
}

export async function handleLogout(){
  clearTimeout(saveTimer);
  if(currentHouseholdId) await writeStateToSupabase();
  if(sb) await sb.auth.signOut();
  currentUser = null; currentHouseholdId = null;
  resetToLoggedOutState();
}

/* ---------- startup: create the client, hook up all the listeners, check the session ----------
   All of this used to be module-level code at the end of the original app.ts (which is why it only ran
   after the first render() with sample data, which happens a few lines above in the
   original file). Here it stays as an explicit function that app.ts calls by hand at the same
   point, to preserve exactly the same order now that this file is a separate module
   (if this ran as a side effect of just importing the file, it would run ahead of that
   first render()). */
export function initSupabaseAuth(){
  sb = (typeof window!=='undefined' && window.supabase)
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  // Si la URL trae el link de "olvidé mi contraseña" (Supabase le agrega type=recovery, como
  // querystring o como fragmento #, según el flujo), la bandera se marca ACÁ, de forma
  // síncrona, antes de llamar a nada de sb.auth. Antes esto se detectaba solo escuchando el
  // evento PASSWORD_RECOVERY de onAuthStateChange (asíncrono) -- pero sb.auth.getSession()
  // (más abajo, también asíncrono) corre en paralelo, y si esa segunda llamada resolvía
  // PRIMERO, entraba derecho a la app con la sesión de recuperación sin pedir nunca la
  // contraseña nueva (bug real reportado: "no terminé de escribir la contraseña y se inició
  // sesión"). Mirar la URL de entrada no depende de ninguna carrera entre dos promesas.
  if((window.location.hash + window.location.search).indexOf('type=recovery') !== -1){
    inPasswordRecovery = true;
  }

  const syncIndicatorEl = document.getElementById('sync-indicator');
  const autoSaveObserver = new MutationObserver(function(mutList){
    const soloIndicador = syncIndicatorEl && mutList.every(function(m){
      return m.target === syncIndicatorEl || syncIndicatorEl.contains(m.target);
    });
    if(soloIndicador) return;
    scheduleSave();
  });
  autoSaveObserver.observe(phone, {childList:true, subtree:true, characterData:true});
  // If the tab gets hidden (switching apps, the screen turns off, etc.) it's better to save
  // right away instead of waiting the 1200ms, in case it doesn't get reopened in time.
  document.addEventListener('visibilitychange', function(){
    if(document.hidden && saveTimer){ clearTimeout(saveTimer); writeStateToSupabase(); }
  });

  document.getElementById('auth-form').addEventListener('submit', function(e: any){
    e.preventDefault();
    handleAuthSubmit();
  });
  document.getElementById('auth-google-btn').addEventListener('click', function(){
    handleGoogleSignIn();
  });
  document.getElementById('auth-forgot-btn').addEventListener('click', function(){
    handleForgotPassword();
  });
  document.getElementById('auth-recovery-form').addEventListener('submit', function(e: any){
    e.preventDefault();
    handlePasswordRecoverySubmit();
  });

  /* ---------- was there already a session open? ---------- */
  if(sb){
    sb.auth.onAuthStateChange(function(event, session){
      // Llega al abrir el link del correo de "olvidé mi contraseña" -- antes de nada, no
      // dejar que onAuthenticated() siga de largo hacia la app con la contraseña vieja
      // todavía puesta (ver la nota en inPasswordRecovery más arriba).
      if(event==='PASSWORD_RECOVERY'){
        inPasswordRecovery = true;
        showAuthForm();
        showAuthRecoveryForm();
        return;
      }
      if(event==='SIGNED_OUT'){
        if(currentUser){ currentUser = null; currentHouseholdId = null; resetToLoggedOutState(); }
        return;
      }
      if(session && session.user) onAuthenticated(session.user);
    });
    sb.auth.getSession().then(function(res){
      const session = res && res.data && res.data.session;
      if(session && session.user) onAuthenticated(session.user);
      else { setAuthLoading(false); showAuthForm(); }
    }).catch(function(err){
      console.error('Pitucas sin lucas — error obteniendo la sesión:', err);
      setAuthLoading(false);
      showAuthForm();
      showAuthError('No se pudo conectar con el servidor. Revisa tu internet y recarga la página.');
    });
  } else {
    setAuthLoading(false);
    showAuthForm();
    showAuthError('No se pudo cargar la librería de conexión (revisa tu internet y recarga la página).');
  }
}
