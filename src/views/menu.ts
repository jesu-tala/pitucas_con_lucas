import { periodoActual, periodoDe, periodoDeTx, getDiaInicioPeriodo, normalizarDiaInicio, sumarPeriodos } from '../periodo';
import { esc } from '../esc';
import { catInfo, dayLabel, txsOfMonth } from '../helpers';
import { categoriesCollidingWithHue, categoryColorVars, categoryFillCss, nextCategoryHue } from '../category-colors';
import { ICONS, catIconMarkup } from '../icons';
import { render } from '../render';
import { buildReconcileDiff, movementLineId, statementPeriod, isProtectedOrigin } from '../reconcile';
import { navPush, navPeek } from '../nav';
import { ensureMonthExists, participantHasHistory, participantIdForUser } from '../shared-expenses';
import { getTx, segmentedHtml } from '../sheet';
import { MONTHS_LONG, CATEGORIES, TRANSFER_INFO, SHARED_EXPENSES, GROUPS, GROUP_PARTICIPANTS, GROUP_CATEGORY_RULES, CATEGORY_MAPPINGS, PAYMENT_METHODS, BUDGETS, BUDGET_ALERTS_SENT, TRANSACTIONS, fmt, importIdCounter, money, nextImportId, setSharedExpenses, setGroups, setGroupParticipants, setCategoryMappings, setPaidBalances, state, todayISO, ultimoRespaldo, setUltimoRespaldo} from '../state';
import { convertirUSDaCLP, tipoCambioUSDCLP } from '../currency';
import { OCR_WORKER_URL, PUSH_WORKER_URL, VAPID_PUBLIC_KEY, boletaWorkerConfigured, buildFullStateBlob, currentHouseholdId, currentUser, saveTimer, sb, translateAuthError, writeStateToSupabase } from '../supabase';
import { CategoryMapping, Transaction } from '../types';
import { toast } from '../ui/toasts';
import { generalCatIdFor, isPlatformArchived } from './inversiones';
import { catMonthExpense } from './presupuesto';
/* ===================== MENU (Phase 4) ===================== */
export const CATEGORY_ICON_CHOICES = ['tags','cart','car','utensils','home','film','heart','repeat','briefcase','laptop','plusCircle','trending','bank','coin','card','cash','users','layers','sparkle','more'];
export const MEDIO_ICON_CHOICES = ['card','bank','cash','coin'];
// Curated set of emojis for a category's icon — it's not the full Unicode set (that's
// covered by the "or type any other emoji" field, which uses the phone's native emoji
// keyboard, same as WhatsApp). This grid is just a shortcut for the most common ones.
export const CAT_EMOJI_CHOICES = ['🛒','🍽️','🚕','🏠','💊','🍻','📺','💼','✨','🌱','🪙','🛍️','✈️','🎁','🐜','🏃','🎬',
  '🐾','👶','📚','💻','🎮','🎵','💅','☕','🍕','🧴','💡','🚌','⛽','🧹','🏥','🎓','🧸','📱','🖥️','🎂','🏋️',
  '⚽','🎨','📦','🧳','🏦','💵','📈','🚗','🧾','🎗️'];

export function isCategoryInUse(catId){ return TRANSACTIONS.some(t=>t.categorias.some(c=>c.cat===catId)); }
export function isPaymentMethodInUse(medioId){ return TRANSACTIONS.some(t=>t.medio===medioId); }

// Groups transactions flagged with reglaAuto by comercio, for the "Reglas de clasificación"
// (classification rules) screen — this only reads, nothing new is created here (rules are
// born from the lock icon inside a transaction's detail view, in applyLockRule).
export function groupedRules(){
  const map = {};
  TRANSACTIONS.forEach(t=>{
    if(!t.reglaAuto) return;
    (map[t.comercio] = map[t.comercio] || []).push(t);
  });
  return Object.keys(map).map(comercio=>{
    const txs = map[comercio].slice().sort((a,b)=> (b.fecha+b.hora).localeCompare(a.fecha+a.hora));
    const recent = txs[0];
    return {
      comercio, count: txs.length, tipo: recent.tipo, recurrencia: recent.recurrencia,
      cat: recent.categorias[0] ? recent.categorias[0].cat : null
    };
  }).sort((a,b)=>a.comercio.localeCompare(b.comercio));
}

// Igual que groupScreenHead: el título es texto plano, se escapa una vez acá.
export function menuScreenHead(title){
  return '<div class="menu-screen-head"><button class="menu-back-btn" data-menu-back aria-label="Volver al menú">'+ICONS.chevL+'</button><h2 class="menu-screen-title">'+esc(title)+'</h2></div>';
}

/* ---------- actual downloads: CSV and JSON ---------- */
export function downloadFile(filename, content, mime){
  const blob = new Blob([content], {type: mime});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
export function csvEscape(s){
  s = String(s==null ? '' : s);
  return /[",\n]/.test(s) ? '"'+s.replace(/"/g,'""')+'"' : s;
}
export function buildTransactionsCSV(){
  const header = ['fecha','hora','comercio','monto','tipo','categoria','medio','recurrencia','estado'];
  const rows = TRANSACTIONS.slice().sort((a,b)=> (b.fecha+b.hora).localeCompare(a.fecha+a.hora)).map(t=>{
    const catNames = t.categorias.map(c=>catInfo(c.cat).nombre).join(' / ');
    const medioNombre = PAYMENT_METHODS[t.medio] ? PAYMENT_METHODS[t.medio].nombre : t.medio;
    return [t.fecha, t.hora, csvEscape(t.comercio), t.monto, t.tipo, csvEscape(catNames), csvEscape(medioNombre), t.recurrencia, t.estado].join(',');
  });
  // ﻿: BOM so that Excel opens accents and ñ correctly on Windows.
  return '﻿'+header.join(',')+'\n'+rows.join('\n');
}
export function buildBackupJSON(){
  const snapshot = Object.assign({app:'Pitucas sin lucas', version:2, exportadoEl: todayISO()}, buildFullStateBlob());
  return JSON.stringify(snapshot, null, 2);
}

/* ---------- import statement CSV (simple parser) ---------- */
export function splitCsvLine(line){
  const out = []; let cur='', inQ=false;
  for(let i=0;i<line.length;i++){
    const ch = line[i];
    if(ch==='"'){ inQ = !inQ; continue; }
    if(ch===',' && !inQ){ out.push(cur); cur=''; continue; }
    cur += ch;
  }
  out.push(cur);
  return out;
}
export function normalizeFecha(raw){
  raw = String(raw||'').trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const m = raw.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if(m) return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');
  return null;
}
export function parseCsvMonto(raw){
  raw = String(raw||'').trim().replace(/\$/g,'').replace(/\s/g,'');
  if(raw==='') return NaN;
  const neg = /^-/.test(raw) || /^\(.*\)$/.test(raw);
  raw = raw.replace(/[()\-]/g,'');
  if(raw.includes(',') && raw.includes('.')) raw = raw.replace(/\./g,'').replace(',','.');
  else if(raw.includes(',')) raw = raw.replace(',','.');
  else raw = raw.replace(/\.(?=\d{3}(\D|$))/g,'');
  const v = parseFloat(raw);
  if(isNaN(v)) return NaN;
  return neg ? -v : v;
}
export function parseStatementCSV(text){
  const lines = String(text||'').split(/\r\n|\n|\r/).map(l=>l.trim()).filter(l=>l.length>0);
  lines.shift(); // first line = header, always discarded
  const rows = [], errors = [];
  lines.forEach((line, idx)=>{
    const parts = splitCsvLine(line);
    if(parts.length<3){ errors.push('Línea '+(idx+2)+': formato inválido'); return; }
    const fecha = normalizeFecha(parts[0]);
    const descripcion = (parts[1]||'').trim();
    const monto = parseCsvMonto(parts[2]);
    if(!fecha || !descripcion || isNaN(monto)){ errors.push('Línea '+(idx+2)+': no se pudo leer la fecha, descripción o monto'); return; }
    rows.push({fecha, descripcion, monto});
  });
  return {rows, errors};
}
export function importStatementRows(rows){
  if(state.demoMode){ toast('No disponible en modo demo'); return {creadas:0, conRegla:0, pendientes:0}; }
  const reglaByComercio = {};
  groupedRules().forEach(r=>{ reglaByComercio[r.comercio] = r; });
  let conRegla = 0, pendientes = 0;
  rows.forEach(row=>{
    const regla = reglaByComercio[row.descripcion];
    const tipo = regla ? regla.tipo : (row.monto<0 ? 'gasto' : 'ingreso');
    const monto = Math.abs(row.monto);
    const categorias = regla && regla.cat ? [{cat:regla.cat, monto}] : [];
    const estado = regla && regla.cat ? 'confirmado' : 'pendiente';
    if(regla && regla.cat) conRegla++; else pendientes++;
    TRANSACTIONS.unshift({
      id: 'timp'+(nextImportId()), fecha: row.fecha, hora:'00:00', comercio: row.descripcion,
      monto, medio: ensureCheckingAccountMethod(), tipo, recurrencia: regla ? regla.recurrencia : 'variable', estado,
      categorias, porCobrar:[], reglaAuto: !!(regla && regla.cat), nota:'Importado desde cartola CSV',
      // Came from a cartola CSV upload -- same family as a PDF statement's "auto-cartola",
      // reconcilable the same way (this older CSV path doesn't go through the diff engine's
      // idempotency, but a transaction it created still needs the right origen so a LATER PDF
      // reconciliation of the same period treats it correctly instead of as protected/manual).
      origen:'auto-cartola'
    });
  });
  return {creadas: rows.length, conRegla, pendientes};
}

/* ---------- main screen ---------- */
// Cuánto hace que no se descarga un respaldo. Existe porque el respaldo de esta app es manual y
// nadie lo recuerda solo -- y ya se vio lo caro que sale: un bug del modo demo dejó una cuenta
// real con las categorías y los medios de pago vacíos, y sin una copia previa no hubo forma de
// devolver los nombres que la persona había puesto.
// No molesta a una cuenta recién creada (sin transacciones todavía no hay nada que perder).
export const DIAS_PARA_RECORDAR_RESPALDO = 30;
export function respaldoInfo(){
  const hayDatos = TRANSACTIONS.length > 0;
  if(!ultimoRespaldo) return {nunca:true, dias:null, vencido:hayDatos, hayDatos};
  const hoy = new Date(todayISO()+'T12:00:00').getTime();
  const ult = new Date(ultimoRespaldo+'T12:00:00').getTime();
  const dias = Math.max(0, Math.round((hoy-ult)/86400000));
  return {nunca:false, dias, vencido: hayDatos && dias >= DIAS_PARA_RECORDAR_RESPALDO, hayDatos};
}
function respaldoSubtitulo(){
  const r = respaldoInfo();
  if(r.nunca) return r.hayDatos ? 'Nunca descargaste uno — hazlo ahora' : 'Descarga una copia completa de tus datos';
  if(r.dias===0) return 'Último respaldo: hoy';
  if(r.dias===1) return 'Último respaldo: ayer';
  return 'Último respaldo: hace '+r.dias+' días'+(r.vencido ? ' — conviene bajar uno nuevo' : '');
}

export function renderMenuMain(){
  const nReglas = groupedRules().length;
  const items = [
    {section:'cuenta', icon:'lockSmall', label:'Mi cuenta', sub: currentUser ? currentUser.email : 'Sesión'},
    {section:'periodo', icon:'calendar', label:'Inicio del mes', sub: getDiaInicioPeriodo()>1 ? 'El mes parte el día '+getDiaInicioPeriodo() : 'El mes parte el día 1 (calendario)'},
    {section:'categorias', icon:'tags', label:'Categorías', sub: Object.keys(CATEGORIES).length+' categorías'},
    {section:'medios', icon:'card', label:'Medios de pago', sub: Object.keys(PAYMENT_METHODS).length+' medios de pago'},
    {section:'reglas', icon:'lockSmall', label:'Reglas de clasificación', sub: nReglas+' regla'+(nReglas===1?'':'s')+' automática'+(nReglas===1?'':'s')},
    {section:'exportar', icon:'trending', label:'Exportar a Excel', sub:'Descarga tus transacciones en un CSV'},
    {section:'respaldo', icon:'inbox', label:'Respaldo en JSON', sub: respaldoSubtitulo(), alerta: respaldoInfo().vencido},
    {section:'historial', icon:'repeat', label:'Volver a una versión anterior', sub:'Respaldos automáticos de los últimos 30 días'},
    {section:'importar', icon:'plusCircle', label:'Importar CSV de cartola', sub:'Sube movimientos desde un archivo de tu banco'},
    {section:'importarcorreo', icon:'inbox', label:'Importar desde tu correo', sub:'Automático, vía Gmail'},
    {section:'notificaciones', icon:'bell', label:'Notificaciones', sub: state.notifSubscribed ? 'Activadas en este dispositivo' : 'Avísame de transacciones y presupuesto'},
    {section:'reconciliar', icon:'checkCircle', label:'Reconciliar con la cartola', sub:'Compara un mes contra el PDF de tu banco'},
    {section:'demo', icon:'lock', label:'Modo demo', sub: state.demoMode ? 'Activado' : 'Desactivado'},
    {section:'asesoria', icon:'sparkle', label:'Asesoría financiera con Claude', sub:'Próximamente'}
  ];
  document.getElementById('view-root').innerHTML =
    '<ul class="menu-list">'+items.map(i=>
      '<li><button class="menu-list-item" data-menu-open="'+i.section+'">'+
        '<span class="menu-item-icon">'+ICONS[i.icon]+'</span>'+
        '<span class="menu-item-label">'+esc(i.label)+'<span class="menu-item-sub'+((i as any).alerta?' menu-item-sub-alerta':'')+'">'+esc(i.sub)+'</span></span>'+
        '<span class="menu-item-chev">'+ICONS.chevL+'</span>'+
      '</button></li>'
    ).join('')+'</ul>';
}

/* ---------- inicio del período ("el mes parte el día ___") ---------- */
export function renderMenuPeriodo(){
  const guardado = getDiaInicioPeriodo();
  const d = state.diaInicioDraft!=='' ? state.diaInicioDraft : String(guardado);
  const ejemploDia = normalizarDiaInicio(d);
  // El ejemplo se calcula con el día que se está escribiendo, no con el guardado, pero sin
  // tocar el ajuste real: rangoDePeriodo lee el guardado, así que acá se arma a mano.
  const hoyP = periodoActual();
  let ejemplo = '';
  if(ejemploDia>1){
    const mesFin = MONTHS_LONG[parseInt(hoyP.slice(5,7),10)-1];
    const mesIni = MONTHS_LONG[parseInt(sumarPeriodos(hoyP,-1).slice(5,7),10)-1];
    ejemplo = 'Con el día '+ejemploDia+', "'+mesFin+'" va del '+ejemploDia+' de '+mesIni+' al '+(ejemploDia-1)+' de '+mesFin+'. Cada período se llama por el mes en que termina.';
  } else {
    ejemplo = 'Con el día 1, cada mes va del 1 al último día, como un mes calendario normal.';
  }
  document.getElementById('view-root').innerHTML = menuScreenHead('Inicio del mes')+
    '<div class="card" style="padding:16px;">'+
      '<label class="draft-label">El mes parte el día</label>'+
      '<input type="text" inputmode="numeric" maxlength="2" class="draft-input" data-dia-inicio-field value="'+esc(d)+'" placeholder="1">'+
      '<div class="platform-hint muted">Entre 1 y 28. Úsalo si tu tarjeta factura, por ejemplo, del 20 al 19: Balance, Presupuesto, Inversiones y Evolución pasan a contar por ese período.</div>'+
      '<div class="file-format-hint" style="margin-top:10px;">'+esc(ejemplo)+'</div>'+
      '<div class="file-format-hint">No se modifica ninguna transacción guardada: todo se recalcula solo. Si lo dejas en 1, vuelve a verse como siempre.</div>'+
      '<div style="display:flex;gap:10px;margin-top:16px;">'+
        '<button class="save-tx-btn" style="flex:1;" data-save-dia-inicio>Guardar</button>'+
      '</div>'+
    '</div>';
}

/* ---------- categories ---------- */
export function renderMenuCatEditForm(){
  const d = state.catDraft;
  const isNew = state.editingCategoryId==='nueva';
  return '<div class="card" style="padding:16px;">'+
    '<label class="draft-label">Nombre</label>'+
    '<input type="text" class="draft-input" data-cat-draft-field="nombre" value="'+esc(d.nombre)+'" placeholder="Ej: Mascotas">'+
    '<label class="draft-label" style="margin-top:12px;">Tipo</label>'+
    segmentedHtml('cat-draft-tipo', [{id:'gasto',label:'Gasto'},{id:'ingreso',label:'Ingreso'}], d.tipo, !isNew)+
    (!isNew ? '<div class="platform-hint muted">El tipo no se puede cambiar una vez creada la categoría.</div>' : '')+
    (d.tipo==='ingreso'
      ? '<label class="draft-label" style="margin-top:12px;display:flex;align-items:center;gap:8px;">'+
          '<input type="checkbox" data-cat-draft-imputa'+(d.imputaAlMesDeLlegada?' checked':'')+'> Imputar al período que cierra en el mes de llegada</label>'+
        '<div class="platform-hint muted">Para el sueldo: si llega a fin de mes y paga lo facturado hasta el 19, se cuenta en ese mes y no en el período siguiente. Solo importa si tu mes no parte el día 1.</div>'
      : '')+
    '<label class="draft-label" style="margin-top:12px;">Ícono</label>'+
    '<div class="icon-picker emoji-icon-picker">'+CAT_EMOJI_CHOICES.map(em=>'<button type="button" data-cat-draft-icon="'+em+'" class="'+(d.icon===em?'active':'')+'">'+em+'</button>').join('')+'</div>'+
    '<input type="text" class="draft-input" data-cat-draft-field="icon" value="'+esc(d.icon)+'" maxlength="8" placeholder="O escribe/pega cualquier otro emoji 😊" style="margin-top:8px;text-align:center;">'+
    '<label class="draft-label" style="margin-top:12px;">Color</label>'+
    '<div class="hue-picker-row">'+
      '<span class="hue-swatch" style="background:'+categoryFillCss(d.colorHue)+';color:'+categoryFillCss(d.colorHue)+';border-color:'+categoryFillCss(d.colorHue)+'"></span>'+
      '<input type="range" min="0" max="359" value="'+d.colorHue+'" data-cat-draft-hue class="hue-slider">'+
    '</div>'+
    (function(){
      const excludeId = isNew ? null : state.editingCategoryId;
      const colision = categoriesCollidingWithHue(CATEGORIES, d.tipo, d.colorHue, excludeId);
      return colision.length
        ? '<div class="file-format-hint" style="color:var(--expense-ink);">Ese color queda muy parecido al de "'+colision.join('", "')+'" -- en los gráficos de torta se pueden ver como un solo bloque. Prueba otro tono.</div>'
        : '';
    })()+
    '<div style="display:flex;gap:10px;margin-top:16px;">'+
      '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-cat-edit>Cancelar</button>'+
      '<button class="save-tx-btn" style="flex:1;" data-save-cat="'+(isNew?'nueva':state.editingCategoryId)+'">Guardar</button>'+
    '</div>'+
    (!isNew && !isCategoryInUse(state.editingCategoryId) ? (state.confirmDeleteCatId===state.editingCategoryId
      ? '<div class="file-format-hint" style="margin:12px 0 8px;">¿Seguro que quieres eliminar la categoría "'+esc(d.nombre)+'"? No se puede deshacer.</div>'+
        '<div style="display:flex;gap:10px;">'+
          '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-cat>Cancelar</button>'+
          '<button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-cat="'+state.editingCategoryId+'">Sí, eliminar</button>'+
        '</div>'
      : '<button class="budget-delete-link" data-ask-delete-cat="'+state.editingCategoryId+'">Eliminar categoría</button>')
      : '')+
    (!isNew && isCategoryInUse(state.editingCategoryId) ? '<div class="file-format-hint">No se puede eliminar: tiene transacciones asociadas.</div>' : '')+
  '</div>';
}
export function renderMenuCategorias(){
  if(state.editingCategoryId){
    document.getElementById('view-root').innerHTML = menuScreenHead('Categorías')+renderMenuCatEditForm();
    return;
  }
  function rowFor(id){
    const c = CATEGORIES[id];
    return '<div class="card menu-item-card">'+
      '<span class="menu-item-card-icon" style="'+categoryColorVars(c)+'">'+catIconMarkup(c.icon)+'</span>'+
      '<div class="menu-item-card-body"><div class="menu-item-card-name">'+esc(c.nombre)+'</div></div>'+
      '<div class="menu-item-card-actions"><button class="budget-edit-btn" data-edit-cat="'+id+'" aria-label="Editar '+esc(c.nombre)+'">'+ICONS.edit+'</button></div>'+
    '</div>';
  }
  function readonlyRowFor(id){
    const c = CATEGORIES[id];
    return '<div class="card menu-item-card">'+
      '<span class="menu-item-card-icon" style="'+categoryColorVars(c)+'">'+catIconMarkup(c.icon)+'</span>'+
      '<div class="menu-item-card-body"><div class="menu-item-card-name">'+esc(c.nombre)+'</div><div class="menu-item-card-sub">Se administra desde Inversiones</div></div>'+
    '</div>';
  }
  const gastoIds = Object.keys(CATEGORIES).filter(k=>CATEGORIES[k].tipo==='gasto');
  const ingresoIds = Object.keys(CATEGORIES).filter(k=>CATEGORIES[k].tipo==='ingreso');
  // A closed/archived platform is not shown here — "closing" it removes it from all active
  // views, same as in Inversiones (its transaction history stays intact, it's just no longer
  // managed from this side; it can be reopened in Inversiones and it shows up again).
  const inversionIds = Object.keys(CATEGORIES).filter(k=>CATEGORIES[k].tipo==='inversion' && !isPlatformArchived(k));
  document.getElementById('view-root').innerHTML = menuScreenHead('Categorías')+
    '<div class="menu-list-divider">Gastos</div>'+gastoIds.map(rowFor).join('')+
    '<div class="menu-list-divider">Ingresos</div>'+ingresoIds.map(rowFor).join('')+
    '<button class="budget-add-link" data-add-cat style="margin:2px 0 16px;">+ Agregar categoría</button>'+
    '<div class="menu-list-divider">Inversión</div>'+
    '<p class="muted" style="font-size:12px;margin:0 0 8px;">Estas categorías nacen solas cuando creas una plataforma o meta en Inversiones.</p>'+
    inversionIds.map(readonlyRowFor).join('');
}

/* ---------- payment methods ---------- */
export function renderMenuPaymentMethodEditForm(){
  const d = state.medioDraft;
  const isNew = state.editingPaymentMethodId==='nueva';
  return '<div class="card" style="padding:16px;">'+
    '<label class="draft-label">Nombre</label>'+
    '<input type="text" class="draft-input" data-payment-method-draft-field="nombre" value="'+esc(d.nombre)+'" placeholder="Ej: Mastercard Falabella">'+
    '<label class="draft-label" style="margin-top:12px;">Detalle (opcional)</label>'+
    '<input type="text" class="draft-input" data-payment-method-draft-field="corto" value="'+esc(d.corto)+'" placeholder="Ej: •••• 1234">'+
    // Solo para tarjetas: una cuenta corriente no tiene día de corte, y ofrecerlo ahí sería
    // pedir un dato que no existe.
    (d.icon==='card'
      ? '<label class="draft-label" style="margin-top:12px;">Día de corte (opcional)</label>'+
        '<input type="text" inputmode="numeric" class="draft-input tabular" data-payment-method-draft-field="diaCorte" value="'+esc(d.diaCorte==null?'':String(d.diaCorte))+'" placeholder="Ej: 24">'+
        '<div class="file-format-hint" style="margin:6px 0 0;">El día del mes en que cierra la facturación de esta tarjeta. Se usa <b>solo para reconciliar</b> con la cartola: Balance, Presupuesto y Evolución siguen por mes calendario.</div>'
      : '')+
    '<label class="draft-label" style="margin-top:12px;">Ícono</label>'+
    '<div class="icon-picker" style="grid-template-columns:repeat(4,1fr);">'+MEDIO_ICON_CHOICES.map(ic=>'<button type="button" data-payment-method-draft-icon="'+ic+'" class="'+(d.icon===ic?'active':'')+'">'+ICONS[ic]+'</button>').join('')+'</div>'+
    '<div style="display:flex;gap:10px;margin-top:16px;">'+
      '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-payment-method-edit>Cancelar</button>'+
      '<button class="save-tx-btn" style="flex:1;" data-save-payment-method="'+(isNew?'nueva':state.editingPaymentMethodId)+'">Guardar</button>'+
    '</div>'+
    (!isNew && !isPaymentMethodInUse(state.editingPaymentMethodId) ? (state.confirmDeletePaymentMethodId===state.editingPaymentMethodId
      ? '<div class="file-format-hint" style="margin:12px 0 8px;">¿Seguro que quieres eliminar el medio de pago "'+esc(d.nombre)+'"? No se puede deshacer.</div>'+
        '<div style="display:flex;gap:10px;">'+
          '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-payment-method>Cancelar</button>'+
          '<button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-payment-method="'+state.editingPaymentMethodId+'">Sí, eliminar</button>'+
        '</div>'
      : '<button class="budget-delete-link" data-ask-delete-payment-method="'+state.editingPaymentMethodId+'">Eliminar medio de pago</button>')
      : '')+
    (!isNew && isPaymentMethodInUse(state.editingPaymentMethodId) ? '<div class="file-format-hint">No se puede eliminar: tiene transacciones asociadas.</div>' : '')+
  '</div>';
}
export function renderMenuMedios(){
  if(state.editingPaymentMethodId){
    document.getElementById('view-root').innerHTML = menuScreenHead('Medios de pago')+renderMenuPaymentMethodEditForm();
    return;
  }
  const rows = Object.keys(PAYMENT_METHODS).map(id=>{
    const m = PAYMENT_METHODS[id];
    return '<div class="card menu-item-card">'+
      '<span class="menu-item-card-icon" style="--fill:var(--surface-sunken);--ink:var(--text-secondary);">'+ICONS[m.icon]+'</span>'+
      '<div class="menu-item-card-body"><div class="menu-item-card-name">'+esc(m.nombre)+'</div><div class="menu-item-card-sub">'+esc(m.corto)+'</div></div>'+
      '<div class="menu-item-card-actions"><button class="budget-edit-btn" data-edit-payment-method="'+id+'" aria-label="Editar '+esc(m.nombre)+'">'+ICONS.edit+'</button></div>'+
    '</div>';
  }).join('');
  document.getElementById('view-root').innerHTML = menuScreenHead('Medios de pago')+
    rows+'<button class="budget-add-link" data-add-payment-method style="margin:2px 0 4px;">+ Agregar medio de pago</button>';
}

/* ---------- classification rules ---------- */
export function renderMenuReglas(){
  const reglas = groupedRules();
  document.getElementById('view-root').innerHTML = menuScreenHead('Reglas de clasificación')+
    '<p class="muted" style="font-size:12.5px;margin:0 0 14px;line-height:1.5;">Cuando activas el candado dentro del detalle de una transacción, esa categoría, tipo y recurrencia se aplican a futuras compras del mismo comercio. Acá puedes revisarlas y eliminarlas.</p>'+
    (reglas.length===0 ?
      '<div class="card placeholder-card">'+ICONS.lockSmall+'<h3>Todavía no tienes reglas</h3><p>Actívalas desde el detalle de cualquier transacción, con el ícono de candado.</p></div>'
    : reglas.map(r=>{
        const cat = r.cat ? catInfo(r.cat) : null;
        const confirmando = state.confirmDeleteRuleComercio===r.comercio;
        return '<div class="card rule-card">'+
          '<div class="rule-card-head">'+
            '<span class="rule-card-comercio">'+esc(r.comercio)+'</span>'+
            '<span class="rule-card-count">'+r.count+' transac.</span>'+
            (confirmando ? '' : '<button class="budget-edit-btn" data-ask-delete-rule="'+encodeURIComponent(r.comercio)+'" aria-label="Eliminar regla de '+esc(r.comercio)+'">'+ICONS.trash+'</button>')+
          '</div>'+
          '<div class="rule-card-detail">'+
            (cat ? '<span class="rule-card-catchip" style="'+categoryColorVars(cat)+'">'+catIconMarkup(cat.icon)+' '+esc(cat.nombre)+'</span>' : '')+
            '<span>'+(r.tipo==='gasto'?'Gasto':r.tipo==='ingreso'?'Ingreso':'Inversión')+'</span>'+
            '<span>·</span><span>'+(r.recurrencia==='mensual'?'Fijo mensual':'Variable')+'</span>'+
          '</div>'+
          (confirmando
            ? '<div class="file-format-hint" style="margin:10px 0 8px;">¿Seguro que quieres eliminar la regla de "'+esc(r.comercio)+'"? Las transacciones ya clasificadas no cambian, pero las nuevas de este comercio dejarán de clasificarse solas.</div>'+
              '<div style="display:flex;gap:10px;">'+
                '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-rule>Cancelar</button>'+
                '<button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-rule="'+encodeURIComponent(r.comercio)+'">Sí, eliminar</button>'+
              '</div>'
            : '')+
        '</div>';
      }).join('')
    )+
    renderGroupCategoryRulesSection();
}

// Refinamiento C: reglas "categoría -> grupo + división por defecto" -- solo vista + eliminar
// (crearlas/editarlas se hace desde el checkbox "Usar siempre esta división para <categoría>"
// dentro del formulario real de compartir con un grupo, ver renderSplitDraftForm), mismo
// alcance que la sección de arriba (reglas de clasificación por comercio).
function renderGroupCategoryRulesSection(){
  const catIds = Object.keys(GROUP_CATEGORY_RULES);
  if(!catIds.length) return '';
  return '<h3 style="font-size:14px;margin:22px 0 10px;">Reglas de grupo por categoría</h3>'+
    catIds.map(catId=>{
      const regla = GROUP_CATEGORY_RULES[catId];
      const cat = catInfo(catId);
      const grupo = GROUPS.find(g=>g.id===regla.groupId);
      const confirmando = state.confirmDeleteGroupRuleCatId===catId;
      return '<div class="card rule-card">'+
        '<div class="rule-card-head">'+
          '<span class="rule-card-comercio">'+esc(cat.nombre)+'</span>'+
          (confirmando ? '' : '<button class="budget-edit-btn" data-ask-delete-group-rule="'+catId+'" aria-label="Eliminar regla de grupo para '+esc(cat.nombre)+'">'+ICONS.trash+'</button>')+
        '</div>'+
        '<div class="rule-card-detail">'+
          '<span class="rule-card-catchip" style="'+categoryColorVars(cat)+'">'+catIconMarkup(cat.icon)+' '+esc(cat.nombre)+'</span>'+
          '<span>→ '+esc(grupo?grupo.icono+' '+grupo.nombre:'grupo eliminado')+'</span>'+
          '<span>·</span><span>'+(regla.divisionTipo==='iguales'?'Por partes':regla.divisionTipo==='pct'?'Por %':'Monto fijo')+'</span>'+
        '</div>'+
        (confirmando
          ? '<div class="file-format-hint" style="margin:10px 0 8px;">¿Eliminar la regla de "'+esc(cat.nombre)+'" → '+(grupo?grupo.nombre:'ese grupo')+'? Las transacciones ya compartidas no cambian -- solo deja de sugerirse la próxima vez.</div>'+
            '<div style="display:flex;gap:10px;">'+
              '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-group-rule>Cancelar</button>'+
              '<button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-group-rule="'+catId+'">Sí, eliminar</button>'+
            '</div>'
          : '')+
      '</div>';
    }).join('');
}

/* ---------- export / backup / import ---------- */
export function renderMenuExportar(){
  document.getElementById('view-root').innerHTML = menuScreenHead('Exportar a Excel')+
    '<div class="card" style="padding:16px;">'+
      '<div class="menu-item-card" style="padding:0;margin-bottom:16px;">'+
        '<span class="menu-item-card-icon" style="--fill:var(--cat-sage-fill);--ink:var(--cat-sage-ink)">'+ICONS.trending+'</span>'+
        '<div class="menu-item-card-body"><div class="menu-item-card-name">'+TRANSACTIONS.length+' transacciones</div><div class="menu-item-card-sub">Se exportan todas, sin importar el filtro o mes abierto</div></div>'+
      '</div>'+
      '<button class="save-tx-btn" data-export-csv style="width:100%;">Descargar CSV</button>'+
      '<div class="file-format-hint">Se abre directo en Excel, Google Sheets o Numbers. Columnas: <code>fecha, hora, comercio, monto, tipo, categoria, medio, recurrencia, estado</code>.</div>'+
    '</div>';
}
export function renderMenuRespaldo(){
  const r = respaldoInfo();
  // El aviso solo aparece cuando de verdad hay algo que perder y pasó tiempo (o nunca se hizo):
  // una cuenta recién creada no necesita que la reten por no haber respaldado cero transacciones.
  const aviso = !r.vencido ? '' :
    '<div class="card" style="padding:14px 16px;margin-bottom:12px;border-color:var(--expense-ink);">'+
      '<div style="font-weight:700;font-size:13.5px;color:var(--expense-ink);margin-bottom:4px;">'+
        (r.nunca ? 'Todavía no tienes ningún respaldo' : 'Tu último respaldo es de hace '+r.dias+' días')+
      '</div>'+
      '<div class="muted" style="font-size:12.5px;">Este archivo es tu única copia fuera de la app. Si algo se corrompe o se borra por error, es lo único que permite recuperar tus categorías, medios de pago y transacciones tal como los tenías.</div>'+
    '</div>';
  document.getElementById('view-root').innerHTML = menuScreenHead('Respaldo en JSON')+
    aviso+
    '<div class="card" style="padding:16px;">'+
      '<div class="menu-item-card" style="padding:0;margin-bottom:16px;">'+
        '<span class="menu-item-card-icon" style="--fill:var(--cat-sky-fill);--ink:var(--cat-sky-ink)">'+ICONS.inbox+'</span>'+
        '<div class="menu-item-card-body"><div class="menu-item-card-name">Copia completa de tus datos</div><div class="menu-item-card-sub">Transacciones, categorías, medios, presupuestos, metas y plataformas</div></div>'+
      '</div>'+
      '<button class="save-tx-btn" data-export-json style="width:100%;">Descargar JSON</button>'+
      '<div class="file-format-hint">'+
        (r.nunca ? 'Todavía no has descargado ninguno.' : 'Último descargado: '+dayLabel(ultimoRespaldo)+'.')+
        ' Pensado para guardar una copia de respaldo o migrarla más adelante — no se puede volver a importar desde esta maqueta.</div>'+
    '</div>';
}
// "1 transacción" / "2 transacciones": el acento se cae en plural, así que no sirve pegarle
// 'es' al singular.
function nTx(n){ return n + (n===1 ? ' transacción' : ' transacciones'); }
// Cuánto pesa un snapshot, en la unidad que se entiende de un vistazo.
function pesoLegible(bytes){
  if(!bytes || bytes < 1024) return (bytes||0)+' B';
  if(bytes < 1024*1024) return Math.round(bytes/1024)+' KB';
  return (bytes/(1024*1024)).toFixed(1)+' MB';
}
// "hoy 14:32" / "ayer 09:10" / "hace 4 días — 23 sep 18:45". La fecha absoluta se muestra
// siempre además de la relativa: "hace 4 días" alcanza para orientarse, pero al momento de
// elegir cuál restaurar lo que se recuerda es el día en que pasó la cosa.
export function fechaHoraSnapshot(iso){
  const d = new Date(iso);
  if(isNaN(d.getTime())) return String(iso);
  const hora = String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  const hoy = new Date(); hoy.setHours(0,0,0,0);
  const dia = new Date(d); dia.setHours(0,0,0,0);
  const dias = Math.round((hoy.getTime()-dia.getTime())/86400000);
  if(dias===0) return 'hoy '+hora;
  if(dias===1) return 'ayer '+hora;
  const MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return 'hace '+dias+' días — '+d.getDate()+' '+MES[d.getMonth()]+' '+hora;
}

export function renderMenuHistorial(){
  const head = menuScreenHead('Volver a una versión anterior');
  const root = document.getElementById('view-root');
  // En modo demo sb está en null a propósito (ver demo.ts), así que no hay historial real que
  // mostrar -- y tampoco tendría sentido: los datos de la maqueta no son de nadie.
  if(state.demoMode){
    root.innerHTML = head+'<div class="card placeholder-card">'+ICONS.lockSmall+'<h3>No disponible en modo demo</h3>'+
      '<p>El historial son respaldos de tus datos reales. Sal del modo demo para verlo.</p></div>';
    return;
  }
  if(state.historialLoading){
    root.innerHTML = head+'<div class="card placeholder-card">Cargando…</div>';
    return;
  }
  const mensaje = !state.historialMensaje ? '' :
    '<div class="card" style="padding:14px 16px;margin-bottom:12px;border-color:var(--income-ink);">'+
      '<div style="font-weight:700;font-size:13.5px;color:var(--income-ink);">'+state.historialMensaje+'</div></div>';
  const error = !state.historialError ? '' :
    '<div class="file-format-hint" style="margin-bottom:12px;">'+state.historialError+'</div>';
  const snaps = state.historialSnapshots || [];
  if(!snaps.length){
    root.innerHTML = head+mensaje+error+'<div class="card placeholder-card">'+ICONS.repeat+
      '<h3>Todavía no hay versiones guardadas</h3>'+
      '<p>Cada vez que cambian tus datos se guarda sola una copia de cómo estaban antes. Aparecen acá a medida que uses la app, y se conservan los últimos 30 días.</p></div>';
    return;
  }
  const filas = snaps.map(function(sn){
    const enConfirmacion = state.confirmRestaurarId === sn.id;
    const cuerpo =
      '<div class="menu-item-card" style="padding:0;">'+
        '<span class="menu-item-card-icon" style="--fill:var(--cat-sky-fill);--ink:var(--cat-sky-ink)">'+ICONS.resumen+'</span>'+
        '<div class="menu-item-card-body">'+
          '<div class="menu-item-card-name">'+fechaHoraSnapshot(sn.snapshot_at)+'</div>'+
          '<div class="menu-item-card-sub">'+nTx(sn.n_transacciones)+' · '+pesoLegible(sn.peso_bytes)+'</div>'+
        '</div>'+
      '</div>';
    if(!enConfirmacion){
      return '<div class="card" style="padding:14px 16px;margin-bottom:10px;">'+cuerpo+
        '<button class="budget-add-link" style="margin-top:10px;" data-historial-restaurar="'+sn.id+'">Restaurar esta versión</button>'+
      '</div>';
    }
    // La advertencia dice las dos cosas que importan: qué se reemplaza, y que la vuelta atrás
    // existe. Lo segundo es cierto por cómo está hecho (restaurar es un UPDATE, y el trigger
    // archiva el estado previo), así que se puede prometer sin letra chica.
    return '<div class="card" style="padding:14px 16px;margin-bottom:10px;border-color:var(--expense-ink);">'+cuerpo+
      '<div class="muted" style="font-size:12.5px;margin-top:10px;">Tus datos de ahora ('+TRANSACTIONS.length+' transacción'+(TRANSACTIONS.length===1?'':'es')+') se reemplazan por los de esta versión. Antes de reemplazarlos se guardan como una versión más, arriba de esta lista, así que si te equivocas puedes volver.</div>'+
      '<div style="display:flex;gap:10px;margin-top:12px;">'+
        '<button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-historial-cancelar'+(state.historialRestaurando?' disabled':'')+'>Cancelar</button>'+
        '<button class="save-tx-btn" style="flex:1;" data-historial-confirmar="'+sn.id+'"'+(state.historialRestaurando?' disabled':'')+'>'+
          (state.historialRestaurando ? 'Restaurando…' : 'Sí, restaurar')+'</button>'+
      '</div>'+
    '</div>';
  }).join('');
  root.innerHTML = head+mensaje+error+
    '<div class="file-format-hint" style="margin-bottom:12px;">Cada vez que cambian tus datos se guarda sola una copia de cómo estaban antes. Se conservan las 30 más recientes y una por día de los últimos 30 días.</div>'+
    filas;
}

export function renderMenuImportar(){
  const s = state.importSummary;
  document.getElementById('view-root').innerHTML = menuScreenHead('Importar CSV de cartola')+(
    s ?
      '<div class="card" style="padding:16px;">'+
        '<div class="menu-item-card" style="padding:0;margin-bottom:14px;">'+
          '<span class="menu-item-card-icon" style="--fill:var(--cat-mint-fill);--ink:var(--cat-mint-ink)">'+ICONS.checkCircle+'</span>'+
          '<div class="menu-item-card-body"><div class="menu-item-card-name">'+s.archivo+'</div><div class="menu-item-card-sub">'+s.creadas+' fila'+(s.creadas===1?'':'s')+' leída'+(s.creadas===1?'':'s')+'</div></div>'+
        '</div>'+
        '<div class="rule-card-detail" style="margin-bottom:8px;">'+ICONS.check+'<span>'+s.creadas+' transacciones creadas</span></div>'+
        '<div class="rule-card-detail" style="margin-bottom:8px;">'+ICONS.lockSmall+'<span>'+s.conRegla+' categorizadas automáticamente por una regla existente</span></div>'+
        '<div class="rule-card-detail" style="margin-bottom:'+(s.errores.length?'8px':'0')+';">'+ICONS.question+'<span>'+s.pendientes+' quedaron pendientes de categorizar</span></div>'+
        (s.errores.length ? '<div class="rule-card-detail" style="color:var(--expense-ink);">'+s.errores.length+' fila'+(s.errores.length===1?'':'s')+' no se pudo leer</div>' : '')+
        '<button class="budget-add-link" data-import-again style="margin-top:14px;">Importar otro archivo</button>'+
        (s.pendientes>0 ? '<button class="save-tx-btn" style="width:100%;margin-top:10px;" data-goto-pending>Ir a categorizarlas</button>' : '')+
      '</div>'
    :
      '<div class="card file-drop-card">'+
        ICONS.inbox+
        '<p>Sube un archivo CSV con tus movimientos. Cada fila necesita fecha, descripción del comercio y monto (negativo para gastos, positivo para ingresos).</p>'+
        '<label class="save-tx-btn" style="display:inline-block;cursor:pointer;">Elegir archivo<input type="file" accept=".csv,text/csv" data-csv-file-input style="display:none;"></label>'+
        '<div class="file-format-hint">Formato esperado: <code>fecha,descripcion,monto</code><br>Ej: <code>2026-08-20,Jumbo Ñuñoa,-45000</code></div>'+
      '</div>'
  );
}

/* ---------- reconcile with the bank statement (PDF) ----------
   Reads the statement PDF (checking account or credit card statement) directly in the
   browser with pdf.js — the file never gets uploaded to any server of ours.
   Extracts each movement by position (column) instead of just text order, because the
   plain text of these PDFs isn't enough to tell apart the charge/credit/balance column
   (they're all just consecutive numbers). The column coordinates were measured against
   real Banco Edwards statements (checking account and Visa/Mastercard card) — the same
   bank issues both with the same format. */
export const RECON_PDFJS_VERSION = '3.11.174';
export const CC_COLS = { fecha:[15,50], detalle:[50,236], sucursal:[236,343], cargo:[343,419], abono:[419,533], saldo:[533,650] };
export const TC_COLS = { lugar:[20,97], fecha:[97,140], codigo:[140,194], detalle:[194,379], monto_op:[379,441], monto_pagar:[441,503], ncuota:[503,534], valor_cuota:[534,650] };

export function ensurePdfJs(){
  if(typeof pdfjsLib === 'undefined') return false;
  if(!pdfjsLib.GlobalWorkerOptions.workerSrc){
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/'+RECON_PDFJS_VERSION+'/pdf.worker.min.js';
  }
  return true;
}

// Detecta si el texto de un monto viene en dólares y lo parsea RESPETANDO los decimales.
//
// parseMontoCLP (más abajo) borra todo lo que no sea dígito -- perfecto para pesos, donde el
// punto es separador de miles y no hay decimales, pero destructivo para dólares: "US$51,25" le
// queda en 5125, o sea $5.125 pesos. Mal por un factor de ~10 y sin ninguna señal de que pasó.
// Por eso la moneda se decide ANTES de tocar los dígitos, mirando el texto crudo.
export function parseMontoConMoneda(s): {monto:number; moneda:'CLP'|'USD'} | null {
  if(!s) return null;
  const txt = String(s);
  // "US$", "USD", "U\$S": basta con que aparezca una U antes del signo/monto para que NO sea
  // un monto en pesos. Un "$" solo siempre es peso chileno en estas cartolas.
  const esUSD = /\bUSD?\b|US\s*\$|U\$S/i.test(txt);
  if(!esUSD){
    const v = parseMontoCLP(txt);
    return v===null ? null : {monto:v, moneda:'CLP'};
  }
  const neg = /-/.test(txt);
  // En dólares el último separador es el decimal, sea coma o punto: "51,25" y "51.25" son lo
  // mismo. Se normaliza a punto y se sacan los separadores de miles anteriores.
  const soloNum = txt.replace(/[^0-9.,]/g, '');
  if(!soloNum) return null;
  const ultimoSep = Math.max(soloNum.lastIndexOf(','), soloNum.lastIndexOf('.'));
  let entero = soloNum, decimales = '';
  if(ultimoSep !== -1 && soloNum.length - ultimoSep - 1 <= 2){
    entero = soloNum.slice(0, ultimoSep);
    decimales = soloNum.slice(ultimoSep + 1);
  }
  const v = parseFloat(entero.replace(/[.,]/g, '') + (decimales ? '.'+decimales : ''));
  if(!isFinite(v)) return null;
  return {monto: neg ? -v : v, moneda:'USD'};
}
export function parseMontoCLP(s){
  if(!s) return null;
  const neg = /-/.test(s);
  const digits = s.replace(/[^0-9]/g,'');
  if(!digits) return null;
  const v = parseInt(digits,10);
  return neg ? -v : v;
}

export async function extractPdfPagesWords(arrayBuffer, password){
  const params: {data: any; password?: any} = {data: arrayBuffer};
  if(password) params.password = password;
  const pdf = await pdfjsLib.getDocument(params).promise;
  const pages = [];
  for(let p=1; p<=pdf.numPages; p++){
    const page = await pdf.getPage(p);
    const viewport = page.getViewport({scale:1});
    const content = await page.getTextContent();
    const words = [];
    content.items.forEach(function(it){
      const text = (it.str||'').trim();
      if(!text) return;
      // pdf.js gives y in PDF coordinates (0 = BOTTOM edge of the page) — we flip it
      // so "top" grows downward, like any normal reading of the page.
      words.push({ text: text, x0: it.transform[4], top: viewport.height - it.transform[5] });
    });
    pages.push(words);
  }
  return pages;
}

export function groupRows(words){
  // Groups by proximity (not by a fixed grid) because in the same visual row, the fecha
  // column can end up 1-2pt above/below the detalle or monto column (different font
  // baseline) — a fixed rounding grid was splitting them into two different rows right at
  // the rounding boundary.
  const TOL = 4;
  const sorted = words.slice().sort(function(a,b){ return a.top-b.top; });
  const rows = [];
  sorted.forEach(function(w){
    let row = null;
    for(let i=rows.length-1;i>=0;i--){
      if(Math.abs(rows[i].top - w.top) <= TOL){ row = rows[i]; break; }
      if(rows[i].top < w.top - TOL) break; // no more possible closer rows
    }
    if(!row){ row = {top:w.top, items:[]}; rows.push(row); }
    row.items.push(w);
    row.top = (row.top*(row.items.length-1) + w.top)/row.items.length;
  });
  rows.sort(function(a,b){ return a.top-b.top; });
  return rows.map(function(r){ return r.items.slice().sort(function(a,b){ return a.x0-b.x0; }); });
}

export function bucketColumn(x0, cols){
  for(const name in cols){
    const r = cols[name];
    if(x0 >= r[0] && x0 < r[1]) return name;
  }
  return null;
}

// Returns a plain object with one text key per column of "cols" (e.g. fecha,
// detalle, cargo, abono for CC_COLS) -- Record<string,string> because the keys are
// dynamic (they depend on which "cols" is passed in: CC_COLS or TC_COLS), but each value
// always ends up being that column's text, already joined and trimmed.
export function bucketizeRow(row, cols): Record<string, string> {
  const out: Record<string, string[]> = {};
  Object.keys(cols).forEach(function(k){ out[k] = []; });
  row.forEach(function(w){
    const b = bucketColumn(w.x0, cols);
    if(b) out[b].push(w.text);
  });
  const flat: Record<string, string> = {};
  Object.keys(out).forEach(function(k){ flat[k] = out[k].join(' ').trim(); });
  return flat;
}

export function detectarTipoCartola(pagesWords){
  const t = (pagesWords[0]||[]).map(function(w){ return w.text; }).join(' ').toUpperCase();
  if(t.indexOf('TARJETA DE CR') !== -1 && t.indexOf('NACIONAL') !== -1) return 'tarjeta_nacional';
  if(t.indexOf('CUENTA CORRIENTE') !== -1) return 'cuenta_corriente';
  return null;
}

// From the first page, extracts the period's "HASTA" (through) date (year/month context),
// because the checking-account rows only carry day/month, without a year.
export function contextoAnioCuentaCorriente(pagesWords){
  const t = (pagesWords[0]||[]).map(function(w){ return w.text; }).join(' ');
  const fechas = t.match(/\d{2}\/\d{2}\/\d{4}/g) || [];
  if(!fechas.length) return {year: new Date().getFullYear(), month: new Date().getMonth()+1};
  // the last DD/MM/YYYY date that appears in the header is the "HASTA" (through) date
  const ultima = fechas[fechas.length-1];
  const [dd,mm,yyyy] = ultima.split('/').map(Number);
  return {year: yyyy, month: mm};
}
export function fechaConContexto(ddmm, ctx){
  const m = ddmm.match(/^(\d{2})\/(\d{2})$/);
  if(!m) return null;
  const dd = m[1], mm = parseInt(m[2],10);
  const year = (mm <= ctx.month) ? ctx.year : (ctx.year-1);
  return year+'-'+String(mm).padStart(2,'0')+'-'+dd;
}

export function parseCuentaCorrienteMovs(pagesWords){
  const ctx = contextoAnioCuentaCorriente(pagesWords);
  const merged = [];
  pagesWords.forEach(function(words){
    const rows = groupRows(words).map(function(r){ return bucketizeRow(r, CC_COLS); });
    let i=0;
    while(i<rows.length){
      const r = rows[i];
      if(/^\d{2}\/\d{2}$/.test(r.fecha)){
        // normally fecha+detalle+monto already come together in the same grouped row; only
        // if this row comes "bare" (no detalle or montos) is it completed with the next one
        if(r.detalle && (r.cargo || r.abono)){
          merged.push({ fecha:r.fecha, detalle:r.detalle, cargo:r.cargo, abono:r.abono });
          i += 1;
        } else {
          const nxt = rows[i+1] || {detalle:'',sucursal:'',cargo:'',abono:'',saldo:''};
          const detalle = (r.detalle+' '+nxt.detalle).replace(/\s+/g,' ').trim();
          merged.push({ fecha: r.fecha, detalle: detalle, cargo: r.cargo||nxt.cargo, abono: r.abono||nxt.abono });
          i += 2;
        }
      } else {
        i += 1;
      }
    }
  });
  const movimientos = [];
  merged.forEach(function(r){
    const fechaISO = fechaConContexto(r.fecha, ctx);
    if(!fechaISO) return;
    const cargo = parseMontoCLP(r.cargo);
    const abono = parseMontoCLP(r.abono);
    if(cargo===null && abono===null) return; // row with no amounts (opening/closing balance, noise)
    const detalleUpper = r.detalle.toUpperCase();
    let esEspecial = null;
    if(/SUELDO/.test(detalleUpper)) esEspecial = 'sueldo';
    else if(/CARGO POR PAGO TC|PAGO TARJETA DE CREDITO|PAGO TARJETA DE CR/.test(detalleUpper)) esEspecial = 'pago_tarjeta';
    const contraparte = r.detalle.match(/(?:DE|A)\s*:\s*(.+?)(?:\s+(?:INTERNET|CENTRAL))?$/i);
    const comercioSugerido = contraparte ? contraparte[1].trim() : r.detalle.replace(/\s+(INTERNET|CENTRAL)$/i,'').trim();
    movimientos.push({
      fecha: fechaISO,
      detalle: r.detalle,
      comercioSugerido: comercioSugerido || r.detalle,
      monto: abono!==null ? abono : -Math.abs(cargo),
      tipoMov: abono!==null ? 'ingreso' : 'gasto',
      esEspecial: esEspecial
    });
  });
  return movimientos;
}

export function parseTarjetaNacionalMovs(pagesWords){
  const merged = [];
  pagesWords.forEach(function(words){
    const rows = groupRows(words).map(function(r){ return bucketizeRow(r, TC_COLS); });
    rows.forEach(function(r){
      if(/^\d{2}\/\d{2}\/\d{2}$/.test(r.fecha) && /\$/.test(r.monto_op)) merged.push(r);
    });
  });
  const movimientos = [];
  merged.forEach(function(r){
    const [dd,mm,yy] = r.fecha.split('/');
    const fechaISO = '20'+yy+'-'+mm+'-'+dd;
    const monto = parseMontoCLP(r.monto_op);
    if(monto===null) return;
    // Sometimes pdf.js hands back the merchant name stuck to the operation code in a single
    // piece of text (e.g. "270711605897 VIRTUAL*RECAUDACION"), which starts inside the
    // "codigo" column even though it visually extends into "detalle" — so we strip the
    // numeric code from the start and use the rest as part of the detalle/comercio.
    const codigoSinNumero = r.codigo.replace(/^\d{6,}\s*/, '').trim();
    const detalleCompleto = (codigoSinNumero+' '+r.detalle).replace(/\s+/g,' ').trim();
    const filaCompleta = (r.codigo+' '+r.detalle).toUpperCase();
    let esEspecial = null;
    if(/MONTO CANCELADO/.test(filaCompleta)) esEspecial = 'pago_recibido'; // a payment made to the card, not a purchase

    // ---- compras en cuotas ----
    // Una compra en cuotas aparece en la cartola con el monto de la OPERACIÓN completa (los
    // $360.000 de la compra) en monto_op, y la cuota que se cobra ESTE mes ($30.000) en
    // valor_cuota, con "03/12" en ncuota. Hasta acá se usaba monto_op siempre, y eso rompía la
    // reconciliación de la peor forma posible: la app guarda cada cuota proyectada por el monto
    // de la CUOTA, así que la línea de $360.000 no calzaba con nada y el diff proponía las dos
    // cosas a la vez -- agregar un gasto nuevo de $360.000 (que no es plata que salió este mes)
    // y ELIMINAR la cuota proyectada correcta de $30.000, por "no estar respaldada". Aceptar ese
    // diff borraba el dato bueno y dejaba uno inflado 12 veces, todos los meses.
    //
    // Con valor_cuota la línea calza sola contra la cuota proyectada por monto+fecha+comercio,
    // que es exactamente como regenerateInstallmentsFor (shared-expenses.ts) dejó pensado que se
    // respaldaran. Por eso reconcile.ts no necesita cambiar nada: el problema era el número que
    // le llegaba, no cómo lo comparaba.
    const cuotaMatch = (r.ncuota || '').match(/(\d{1,2})\s*(?:\/|\s+DE\s+|-)\s*(\d{1,2})/i);
    const valorCuota = parseMontoCLP(r.valor_cuota);
    // Compra en el extranjero: el monto viene en dólares en la propia cartola. parseMontoCLP no
    // sirve acá -- borra el separador decimal, así que "US$51,25" le queda en 5125 ($5.125). Se
    // detecta sobre el texto CRUDO, antes de tocar los dígitos.
    const conMoneda = parseMontoConMoneda(r.monto_op);
    const esUSD = !!conMoneda && conMoneda.moneda === 'USD';
    const esCuota = !!cuotaMatch && valorCuota !== null && valorCuota !== 0;
    const montoFinal = esCuota ? valorCuota : monto;

    movimientos.push({
      fecha: fechaISO,
      detalle: detalleCompleto,
      comercioSugerido: detalleCompleto,
      monto: montoFinal<0 ? montoFinal : -Math.abs(montoFinal), // on a card statement, every purchase is an expense
      tipoMov: 'gasto',
      esEspecial: esEspecial,
      // Se arrastran para que el diff pueda decir "cuota 3 de 12" en pantalla y, sobre todo, para
      // desempatar cuando dos cuotas del mismo comercio caen en el mismo período con igual monto
      // (ver matchConfidence en reconcile.ts).
      cuotaNumero: esCuota ? parseInt(cuotaMatch[1], 10) : undefined,
      cuotaTotal: esCuota ? parseInt(cuotaMatch[2], 10) : undefined,
      montoOperacion: esCuota ? Math.abs(monto) : undefined,
      // En dólares el monto de arriba queda provisorio: la conversión se hace en
      // parseCartolaPdf, que sí puede esperar la consulta del tipo de cambio del día.
      moneda: esUSD ? 'USD' as const : undefined,
      montoOriginal: esUSD ? Math.abs(conMoneda.monto) : undefined
    });
  });
  return movimientos;
}

export async function parseStatementPDF(arrayBuffer, password){
  if(!ensurePdfJs()) throw new Error('No se pudo cargar el lector de PDF (revisa tu conexión a internet).');
  let pagesWords;
  try{
    pagesWords = await extractPdfPagesWords(arrayBuffer, password);
  }catch(err){
    // pdf.js throws this when the PDF is password-protected and the password is missing or
    // wrong — a clearer message than the library's generic one.
    if(err && err.name==='PasswordException') throw new Error('PDF_PASSWORD_REQUERIDA');
    throw err;
  }
  const tipo = detectarTipoCartola(pagesWords);
  let movimientos = [];
  if(tipo==='cuenta_corriente') movimientos = parseCuentaCorrienteMovs(pagesWords);
  else if(tipo==='tarjeta_nacional') movimientos = parseTarjetaNacionalMovs(pagesWords);
  // Stamp a stable id on each line (its own fecha+monto+detalle+position in the statement) --
  // parsing is deterministic, so re-processing the exact same file assigns the exact same ids,
  // which is what buildReconcileDiff/createTxFromMovement rely on to never duplicate a line
  // that was already turned into a transaction on a previous run (see reconcile.ts).
  movimientos.forEach(function(m, idx){ m.fuenteLineaId = movementLineId(m, idx); });
  // Las líneas en dólares se convierten acá y no en el parser porque esto requiere consultar el
  // dólar observado del día de cada compra, que es asíncrono. Se pide UNA vez por fecha distinta
  // (currency.ts además cachea), así que un viaje entero con veinte compras en tres días hace
  // tres consultas, no veinte. Si alguna no se consigue, esa línea queda con monto 0 y su monto
  // en dólares guardado: el mismo criterio que el import del correo -- lo que nunca puede pasar
  // es que un número en dólares entre a un campo que toda la app suma como pesos.
  const enUSD = movimientos.filter(function(m){ return m.moneda === 'USD'; });
  if(enUSD.length){
    const fechas = Array.from(new Set(enUSD.map(function(m){ return m.fecha; })));
    const tasas = {};
    for(const f of fechas){ tasas[f] = await tipoCambioUSDCLP(f); }
    enUSD.forEach(function(m){
      const tc = tasas[m.fecha];
      m.tipoCambio = tc || null;
      const signo = m.monto < 0 ? -1 : 1;
      m.monto = tc ? signo * convertirUSDaCLP(m.montoOriginal, tc) : 0;
    });
    // El id estable se recalcula: depende del monto, y el monto recién ahora es el definitivo.
    // Sin esto, reprocesar la misma cartola generaría un id distinto y la idempotencia se caería.
    movimientos.forEach(function(m, idx){ m.fuenteLineaId = movementLineId(m, idx); });
  }
  return {tipo, movimientos};
}

// ---- Statements captured by email (Menu > "Reconciliar con la cartola") ----
// Converts the bytea that Supabase returns (hex text like "\\x2550..." or, depending on
// the client, already a byte array) into the ArrayBuffer that pdf.js needs.
export function pgBytesToArrayBuffer(val){
  if(val instanceof ArrayBuffer) return val;
  if(Array.isArray(val)) return new Uint8Array(val).buffer;
  let hex = String(val||'');
  if(hex.slice(0,2)==='\\x') hex = hex.slice(2);
  const bytes = new Uint8Array(hex.length/2);
  for(let i=0;i<bytes.length;i++) bytes[i] = parseInt(hex.substr(i*2,2),16);
  return bytes.buffer;
}

// Cuánto viven las cartolas en la app. Tiene que decir lo MISMO que el
// `interval '2 months'` de backend/supabase/fix_retencion_cartolas.sql, en los dos lugares
// donde ese archivo lo escribe -- el plazo real lo aplica la base, esto es solo para el texto
// que se le muestra a la persona, y un texto que prometa un plazo distinto al que se cumple es
// peor que no decir nada. audit_retencion_cartolas.js falla si se desincronizan.
export const MESES_RETENCION_CARTOLAS = 2;

export async function loadAvailableStatements(){
  if(!sb || !currentHouseholdId) return;
  // La limpieza de vencidas va ANTES de listar, para que no aparezca en la lista una cartola
  // que está a punto de borrarse. El trigger de la base ya limpia cuando llega una cartola
  // nueva; esto cubre el caso que el trigger no puede ver: si dejan de llegar cartolas, sin
  // esta llamada la última tanda se quedaría guardada para siempre porque no habría ningún
  // insert que dispare el trigger. Si falla, no es grave: se listan igual y se reintenta la
  // próxima vez que se abra la pantalla.
  try{ await sb.rpc('limpiar_cartolas_vencidas'); }
  catch(err){ console.warn('Pitucas sin lucas — no se pudo limpiar cartolas vencidas:', err); }
  try{
    // Se traen TODAS, no solo las sin procesar. Antes se filtraba por `procesado = false`, y
    // eso hacía que una cartola desapareciera de la lista apenas se abría: no se podía volver a
    // ella, ni ver cuáles ya habías revisado, ni comparar dos meses. Con el borrado a los 2
    // meses (fix_retencion_cartolas.sql) la lista se mantiene corta sola.
    const { data, error } = await sb.from('cartolas_importadas')
      .select('id,tipo,nombre_archivo,recibido_en,periodo_desde,periodo_hasta,procesado')
      .eq('household_id', currentHouseholdId)
      .order('recibido_en', {ascending:false});
    if(error) throw error;
    state.reconciliar.disponibles = data || [];
  }catch(err){
    console.error('Pitucas sin lucas — error cargando cartolas por correo:', err);
    state.reconciliar.disponibles = [];
  }
  if(state.menuSection==='reconciliar') renderMenuView();
}

export async function useImportedStatement(id, password){
  if(state.demoMode){ toast('No disponible en modo demo'); return; }
  const item = state.reconciliar.disponibles.find(function(d){ return d.id===id; });
  if(!item) return;
  state.reconciliar.cargando = true;
  state.reconciliar.errorPassword = null;
  renderMenuView();
  try{
    const { data, error } = await sb.from('cartolas_importadas').select('contenido').eq('id', id).single();
    if(error) throw error;
    const buf = pgBytesToArrayBuffer(data.contenido);
    const res = await parseStatementPDF(buf, password);
    state.reconciliar.cargando = false;
    if(!res.tipo){
      state.reconciliar.error = 'No reconocí el formato de este PDF — pruébalo subiéndolo a mano para revisar.';
      renderMenuView();
      return;
    }
    state.reconciliar.archivo = item.nombre_archivo || (item.tipo==='cuenta_corriente' ? 'Cartola cuenta corriente' : 'Estado de cuenta tarjeta');
    res.movimientos.forEach(function(m){ m.__match = findSimilarTx(m); });
    state.reconciliar.tipo = res.tipo;
    state.reconciliar.movimientos = res.movimientos;
    state.reconciliar.usandoId = null;
    state.reconciliar.eliminarSeleccionados = [];
    // Se apila un nivel de navegación: así la flecha de volver (y el swipe desde el borde, y
    // el botón atrás del teléfono) llevan a la LISTA de cartolas y no afuera de Reconciliar.
    // navPeek evita apilar dos veces si se abre otra cartola sin haber cerrado la anterior.
    if(!navPeek() || navPeek().type!=='cartola-abierta') navPush({type:'cartola-abierta'});
    renderMenuView();
    // El período recién se puede saber acá: sale de los movimientos ya parseados, y para
    // parsearlos hacía falta la clave del PDF. Se guarda junto con "procesada" para que la
    // lista lo muestre exacto de ahora en adelante, en vez de la estimación.
    const per = statementPeriod(res.movimientos);
    const campos: any = {procesado:true};
    if(per){ campos.periodo_desde = per.desde; campos.periodo_hasta = per.hasta; }
    // Se actualiza también la copia en memoria, para no depender de recargar la lista: si no,
    // al volver atrás la cartola recién abierta seguiría mostrando la estimación.
    item.procesado = true;
    if(per){ item.periodo_desde = per.desde; item.periodo_hasta = per.hasta; }
    // En segundo plano — si fallara, en el peor caso se vuelve a ofrecer el mes que viene
    // (no se pierde nada por marcarla mal).
    sb.from('cartolas_importadas').update(campos).eq('id', id).then(function(){}, function(){});
  }catch(err){
    state.reconciliar.cargando = false;
    if(err && err.message==='PDF_PASSWORD_REQUERIDA'){
      state.reconciliar.errorPassword = password ? 'Esa clave no abrió el archivo — pruébala de nuevo.' : 'Este PDF pide una clave.';
    } else {
      state.reconciliar.errorPassword = 'No se pudo leer el archivo: '+(err && err.message ? err.message : err);
    }
    renderMenuView();
  }
}

// Statement picked by hand with "Elegir archivo PDF" (Menu > Reconciliar). Unlike the ones
// that arrive by email, here the file never leaves the browser — if it asks for a password,
// its ArrayBuffer is kept in memory (never the password) while the same kind of field used
// for email statements is shown, and reading is retried when the user presses "Abrir".
export async function tryOpenStatementFile(buffer, nombre, password){
  if(state.demoMode){ toast('No disponible en modo demo'); return; }
  state.reconciliar.cargando = true;
  state.reconciliar.error = null;
  state.reconciliar.errorPassword = null;
  renderMenuView();
  try{
    // pdf.js takes "ownership" of the ArrayBuffer we pass it (it transfers it to its internal
    // worker and leaves it unusable afterward) — that's why we always send it a COPY
    // (slice(0)) and keep the original intact in state, so we can retry with another
    // password as many times as needed without asking for the file again.
    const res = await parseStatementPDF(buffer.slice(0), password);
    state.reconciliar.cargando = false;
    state.reconciliar.archivoBuffer = null;
    state.reconciliar.archivoNombrePendiente = null;
    if(!res.tipo){
      state.reconciliar.error = 'No reconocí el formato de este PDF — por ahora solo lee cartolas de cuenta corriente y estados de cuenta de tarjeta de crédito de Banco Edwards / Banco de Chile.';
      renderMenuView();
      return;
    }
    state.reconciliar.archivo = nombre;
    res.movimientos.forEach(function(m){ m.__match = findSimilarTx(m); });
    state.reconciliar.tipo = res.tipo;
    state.reconciliar.movimientos = res.movimientos;
    state.reconciliar.eliminarSeleccionados = [];
    // Se apila un nivel de navegación: así la flecha de volver (y el swipe desde el borde, y
    // el botón atrás del teléfono) llevan a la LISTA de cartolas y no afuera de Reconciliar.
    // navPeek evita apilar dos veces si se abre otra cartola sin haber cerrado la anterior.
    if(!navPeek() || navPeek().type!=='cartola-abierta') navPush({type:'cartola-abierta'});
    renderMenuView();
  }catch(err){
    state.reconciliar.cargando = false;
    if(err && err.message==='PDF_PASSWORD_REQUERIDA'){
      state.reconciliar.archivoBuffer = buffer;
      state.reconciliar.archivoNombrePendiente = nombre;
      state.reconciliar.errorPassword = password ? 'Esa clave no abrió el archivo — pruébala de nuevo.' : 'Este PDF pide una clave.';
    } else {
      state.reconciliar.archivoBuffer = null;
      state.reconciliar.archivoNombrePendiente = null;
      state.reconciliar.error = 'No se pudo leer el archivo: '+(err && err.message ? err.message : err);
    }
    renderMenuView();
  }
}

// Looks for whether a similar transaction already exists (same date ±1 day, same amount,
// same ingreso/gasto direction) — so we don't suggest adding what's already there.
export function findSimilarTx(mov){
  // Primero lo que no es difuso: si alguna transacción ya lleva registrada ESTA línea
  // (fuenteLineaId), la línea está resuelta y punto -- sea porque se creó desde ella o porque se
  // emparejó a mano con un gasto que ya existía.
  //
  // Sin esto quedaba un hueco: emparejar una línea de $45.990 con un gasto subido a mano de
  // $46.000 la dejaba conciliada, pero esta función --que exige el monto con $1 de tolerancia--
  // seguía sin verla, así que la lista de arriba ofrecía "+ Agregar" para esa misma línea. Un
  // toque ahí creaba justo el duplicado que el merge acababa de evitar.
  if(mov.fuenteLineaId){
    const yaRegistrada = TRANSACTIONS.find(function(t){ return t.fuenteLineaId===mov.fuenteLineaId; });
    if(yaRegistrada) return yaRegistrada;
  }
  const montoAbs = Math.abs(mov.monto);
  return TRANSACTIONS.find(function(t){
    if(t.tipo !== mov.tipoMov) return false;
    if(Math.abs(t.monto - montoAbs) > 1) return false;
    const d1 = new Date(t.fecha+'T00:00:00'), d2 = new Date(mov.fecha+'T00:00:00');
    const diffDias = Math.abs(d1.getTime()-d2.getTime()) / 86400000;
    return diffDias <= 2;
  }) || null;
}

// The list of statements that already arrived by email on their own (still unused) — each
// one with a button to open it, which asks for the PDF's password right there (that
// password is never saved).
const MESES_CORTOS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

// De qué período es una cartola, que es lo que de verdad sirve para elegir cuál abrir -- no
// cuándo llegó. La que llega en septiembre cubre agosto, y si llegan dos el mismo mes (la de la
// cuenta y la de la tarjeta) la fecha de llegada no las distingue en nada.
//
// El período exacto solo se conoce después de abrir el PDF con su clave, así que hasta entonces
// se muestra una estimación -- el mes anterior al de llegada, que es como mandan las cartolas
// los bancos. Va marcada como estimación a propósito: decir un período que no se sabe, con la
// misma cara que uno que sí, haría que no se pudiera confiar en ninguno de los dos.
export function periodoCartolaLabel(d){
  if(d.periodo_desde && d.periodo_hasta){
    const [ay, am, ad] = d.periodo_desde.split('-').map(Number);
    const [by, bm, bd] = d.periodo_hasta.split('-').map(Number);
    if(ay===by && am===bm) return MESES_CORTOS[am-1]+' '+ay;
    if(ay===by) return ad+' '+MESES_CORTOS[am-1]+' – '+bd+' '+MESES_CORTOS[bm-1]+' '+by;
    return ad+' '+MESES_CORTOS[am-1]+' '+ay+' – '+bd+' '+MESES_CORTOS[bm-1]+' '+by;
  }
  // Sin período guardado no se inventa uno. La tentación era estimarlo restándole un mes a
  // recibido_en, pero recibido_en es cuándo el script IMPORTÓ la cartola, no cuándo el banco
  // mandó el correo: la primera vez que corre, el script se trae meses de correos viejos de una
  // sentada y todos quedan con la misma fecha. En una base real eso daba 19 cartolas de meses
  // distintos, todas estimadas como el mismo mes -- una etiqueta segura de sí misma y falsa,
  // que es peor que no tener ninguna.
  return null;
}

export function renderCartolasDisponiblesBlock(){
  const R = state.reconciliar;
  if(!R.disponibles.length) return '';
  const tipoLabel = {cuenta_corriente:'Cartola cuenta corriente', tarjeta_nacional:'Estado de cuenta tarjeta'};
  const filas = R.disponibles.map(function(d){
    const abriendo = R.usandoId===d.id;
    const label = tipoLabel[d.tipo] || d.nombre_archivo || 'Cartola';
    const fechaTxt = dayLabel(d.recibido_en.slice(0,10));
    if(abriendo){
      return '<div class="card" style="padding:14px;margin-bottom:8px;">'+
        '<div style="font-weight:700;font-size:13.5px;margin-bottom:2px;">'+label+'</div>'+
        '<div class="muted" style="font-size:12px;margin-bottom:10px;">Llegó por correo el '+fechaTxt+'</div>'+
        '<input type="password" inputmode="numeric" class="draft-input" data-statement-password-input placeholder="Últimos 4 dígitos de tu RUT antes del dígito verificador" value="'+(R.passwordDraft||'')+'">'+
        (R.errorPassword ? '<div class="field-error">'+R.errorPassword+'</div>' : '')+
        '<div style="display:flex;gap:8px;margin-top:10px;">'+
          '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-statement-cancel>Cancelar</button>'+
          '<button class="save-tx-btn" style="flex:1;" data-statement-open="'+d.id+'">Abrir</button>'+
        '</div>'+
      '</div>';
    }
    const periodo = periodoCartolaLabel(d);
    const yaRevisada = !!d.procesado;
    return '<div class="card" style="padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;">'+
      '<div style="min-width:0;">'+
        '<div style="font-weight:700;font-size:13.5px;">'+label+
          (periodo
            ? ' <span class="muted" style="font-weight:600;">· '+esc(periodo)+'</span>'
            // Los bancos mandan el archivo con el mismo nombre todos los meses, así que sin el
            // período dos cartolas distintas se ven idénticas. Se dice qué hacer para saberlo,
            // porque abrirla una vez lo deja guardado para siempre.
            : ' <span class="muted" style="font-weight:600;">· período sin identificar</span>')+
        '</div>'+
        '<div class="muted" style="font-size:12px;">'+
          (yaRevisada ? 'Ya la revisaste · llegó el '+fechaTxt : 'Llegó por correo el '+fechaTxt)+
        '</div>'+
      '</div>'+
      '<button class="chip" data-statement-use="'+d.id+'">'+(yaRevisada ? 'Ver de nuevo' : 'Usar esta')+'</button>'+
    '</div>';
  }).join('');
  // Aviso solo mientras haya alguna sin identificar: apenas estén todas abiertas, sobra.
  const sinPeriodo = R.disponibles.filter(function(d){ return !d.periodo_desde; }).length;
  const avisoPeriodo = !sinPeriodo ? '' :
    '<div class="file-format-hint" style="margin:0 0 10px;">Tu banco le pone el mismo nombre al archivo todos los meses, así que hasta abrirlas no se sabe de qué período son. Ábrela una vez con tu clave y el período queda guardado.</div>';
  return '<div class="section-title" style="margin-top:0;">Cartolas que llegaron por correo</div>'+avisoPeriodo+filas+
    // Se dice acá, donde están las cartolas a la vista, y se dice la parte que de verdad
    // preocupa: que lo que se borra es el PDF, no lo que ya sacaste de él.
    '<div class="file-format-hint" style="margin-top:2px;">Las cartolas se borran solas '+
      MESES_RETENCION_CARTOLAS+' meses después de llegar. Las transacciones que hayas creado '+
      'desde ellas se quedan — lo único que se borra es el PDF del banco.</div>';
}

export function renderMenuReconciliar(){
  const R = state.reconciliar;
  const head = menuScreenHead('Reconciliar con la cartola');
  if(R.cargando){
    document.getElementById('view-root').innerHTML = head+'<div class="card placeholder-card">'+ICONS.inbox+'<h3>Leyendo tu PDF…</h3></div>';
    return;
  }
  if(R.archivoNombrePendiente){
    document.getElementById('view-root').innerHTML = head+
      '<div class="card" style="padding:14px;">'+
        '<div style="font-weight:700;font-size:13.5px;margin-bottom:2px;">'+R.archivoNombrePendiente+'</div>'+
        '<div class="muted" style="font-size:12px;margin-bottom:10px;">Este PDF está protegido con clave.</div>'+
        '<input type="password" inputmode="numeric" class="draft-input" data-statement-password-input placeholder="Últimos 4 dígitos de tu RUT antes del dígito verificador" value="'+(R.passwordDraft||'')+'">'+
        (R.errorPassword ? '<div class="field-error">'+R.errorPassword+'</div>' : '')+
        '<div style="display:flex;gap:8px;margin-top:10px;">'+
          '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-reconcile-file-cancel>Cancelar</button>'+
          '<button class="save-tx-btn" style="flex:1;" data-reconcile-file-open>Abrir</button>'+
        '</div>'+
      '</div>';
    return;
  }
  if(!R.movimientos.length && !R.error){
    document.getElementById('view-root').innerHTML = head+
      renderCartolasDisponiblesBlock()+
      '<div class="card file-drop-card">'+ICONS.inbox+
        '<p>Sube el PDF de tu cuenta corriente o de tu estado de cuenta de tarjeta de crédito. La app compara cada movimiento contra lo que ya tienes registrado — nunca sube el archivo a ningún servidor, se lee acá mismo en tu navegador.</p>'+
        '<label class="save-tx-btn" style="display:inline-block;cursor:pointer;">Elegir archivo PDF<input type="file" accept="application/pdf" data-reconcile-file-input style="display:none;"></label>'+
      '</div>';
    return;
  }
  if(R.error){
    document.getElementById('view-root').innerHTML = head+
      '<div class="card placeholder-card">'+ICONS.ban+'<h3>No se pudo leer</h3><p>'+R.error+'</p>'+
      '<button class="save-tx-btn" style="margin-top:12px;" data-reconcile-reset>Probar con otro archivo</button></div>';
    return;
  }
  const normales = R.movimientos.filter(function(m){ return m.esEspecial!=='pago_tarjeta' && m.esEspecial!=='pago_recibido'; });
  const pagosTarjeta = R.movimientos.filter(function(m){ return m.esEspecial==='pago_tarjeta'; });
  const conMatch = normales.filter(function(m){ return !!m.__match; });
  const sinMatch = normales.filter(function(m){ return !m.__match; });

  let resumenTarjeta = '';
  if(pagosTarjeta.length){
    const totalPagos = pagosTarjeta.reduce(function(s,m){ return s+Math.abs(m.monto); },0);
    const ym = R.movimientos[0] ? periodoDe(R.movimientos[0].fecha) : periodoActual();
    const comprasRegistradas = txsOfMonth(ym).filter(function(t){ return t.tipo==='gasto' && PAYMENT_METHODS[t.medio] && PAYMENT_METHODS[t.medio].icon==='card'; }).reduce(function(s,t){ return s+t.monto; },0);
    resumenTarjeta = '<div class="card" style="padding:14px 16px;margin-bottom:14px;">'+
      '<div class="sheet-block-title" style="margin-bottom:6px;">Pago de tarjeta este mes</div>'+
      '<p class="muted" style="margin-bottom:4px;">Se pagó '+money(totalPagos)+' en '+pagosTarjeta.length+' cargo'+(pagosTarjeta.length===1?'':'s')+' de tarjeta de crédito.</p>'+
      '<p class="muted">Tienes '+money(comprasRegistradas)+' en compras con tarjeta registradas este mes — esto es solo referencial, la cartola de tarjeta detalla cada compra por separado.</p>'+
    '</div>';
  }

  function filaHtml(m, idx, yaRegistrada){
    // When it's not registered yet, besides "+ Agregar" (which classifies it as a normal
    // gasto/ingreso) we offer "No es gasto" for movements that shouldn't count in the
    // statistics -- e.g. a transfer between the user's own accounts -- without having to add
    // it first and then go mark it from the detail view.
    const acciones = yaRegistrada
      ? '<span class="tx-state state-cobrado-inline">Ya registrada</span>'
      : '<div style="display:flex;gap:6px;">'+
          '<button class="chip" data-reconcile-add="'+idx+'">+ Agregar</button>'+
          '<button class="chip" style="background:var(--surface-sunken);color:var(--text-secondary);" data-reconcile-not-expense="'+idx+'">'+(m.tipoMov==='ingreso'?'No es ingreso':'No es gasto')+'</button>'+
        '</div>';
    return '<div class="card" style="padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;">'+
      '<div style="min-width:0;">'+
        '<div style="font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">'+esc(m.comercioSugerido||m.detalle)+'</div>'+
        '<div class="muted" style="font-size:12px;">'+dayLabel(m.fecha)+(m.esEspecial==='sueldo'?' · Sueldo':'')+'</div>'+
      '</div>'+
      '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;">'+
        '<span class="tabular" style="font-weight:600;">'+(m.tipoMov==='ingreso'?'+':'')+money(Math.abs(m.monto))+'</span>'+
        acciones+
      '</div>'+
    '</div>';
  }

  const listaHtml = normales.map(function(m, idx){ return filaHtml(m, idx, !!m.__match); }).join('');

  document.getElementById('view-root').innerHTML = head+
    '<div class="card placeholder-card" style="padding:14px;margin-bottom:14px;">'+
      '<p class="muted" style="margin:0;">'+R.archivo+' — '+normales.length+' movimiento'+(normales.length===1?'':'s')+', '+conMatch.length+' ya registrado'+(conMatch.length===1?'':'s')+', '+sinMatch.length+' para revisar.</p>'+
    '</div>'+
    resumenTarjeta+
    (sinMatch.length ? '<button class="budget-add-link" data-reconcile-add-all style="margin-bottom:10px;">Agregar los '+sinMatch.length+' que faltan</button>' : '')+
    listaHtml+
    renderReconcileDiffSection(R)+
    '<button class="budget-add-link" data-reconcile-reset style="margin-top:10px;">Probar con otro archivo</button>';
}

// The full diff against automatic ('auto-mail'/'auto-cartola') transactions for this
// statement's own period (see reconcile.ts) -- ADDITIVE to the movement-by-movement list above
// (kept as-is, still useful for the direct-upload case and covered by its own tests), not a
// replacement: this section is the "review screen" for the whole statement at once. Every
// deletion still requires an explicit per-item checkbox + a confirm click -- never a single
// bulk-delete-everything button (non-negotiable, see DOCUMENTACION.md).
// Las transacciones entre las que se puede elegir al emparejar a mano una línea de cartola.
//
// A propósito NO se filtra por monto ni por comercio: si el matching difuso hubiera acertado,
// no estaríamos acá. El filtro es solo lo que no puede estar equivocado --el tipo (un cargo no
// puede ser un ingreso) y una ventana de fechas amplia-- más dejar fuera las ya conciliadas,
// que ya tienen su línea. Incluye las manuales: emparejar una de esas es justamente el caso
// central de esta función.
const DIAS_VENTANA_ELEGIR = 20;
export function candidatosParaElegir(mov){
  if(!mov) return [];
  const f0 = new Date(mov.fecha+'T00:00:00').getTime();
  return TRANSACTIONS
    .filter(function(t){
      if(t.tipo !== mov.tipoMov) return false;
      if(t.conciliada) return false;
      const d = Math.abs(new Date(t.fecha+'T00:00:00').getTime() - f0) / 86400000;
      return d <= DIAS_VENTANA_ELEGIR;
    })
    .slice()
    .sort(function(a,b){ return b.fecha.localeCompare(a.fecha); });
}
// El panel para elegir a mano, que reemplaza en su lugar a la fila de "revisar".
function renderElegirCalceHtml(mov){
  const cands = candidatosParaElegir(mov);
  if(!cands.length){
    return '<div class="file-format-hint" style="margin-top:8px;">No hay transacciones cercanas a esta fecha para emparejar. Puedes agregarla como nueva desde la lista de arriba.</div>'+
      '<button class="budget-add-link" data-elegir-calce-cancelar style="margin-top:6px;">Cancelar</button>';
  }
  return '<div style="margin-top:8px;">'+
    '<div class="muted" style="font-size:11.5px;margin-bottom:6px;">Elige cuál de tus transacciones es esta línea. Se empareja sin tocar su categoría, su nota ni sus cobros a personas.</div>'+
    cands.map(function(t){
      return '<button class="chip" style="display:block;width:100%;text-align:left;margin-bottom:6px;" '+
        'data-elegir-calce-tx="'+t.id+'" data-elegir-calce-linea="'+esc(mov.fuenteLineaId||'')+'">'+
        esc(t.comercio)+' · '+money(t.monto)+' · '+dayLabel(t.fecha)+
        (isProtectedOrigin(t) ? ' · a mano' : '')+
      '</button>';
    }).join('')+
    '<button class="budget-add-link" data-elegir-calce-cancelar>Cancelar</button>'+
  '</div>';
}

export function renderReconcileDiffSection(R){
  if(!R.movimientos.length) return '';
  const diff = buildReconcileDiff(R.movimientos, R.tipo);
  const totalAltas = diff.agregar.filter(function(i){ return i.confianza==='alta'; }).length;
  if(!diff.agregar.length && !diff.mergear.length && !diff.eliminarPropuesto.length && !diff.revisar.length && !diff.manualesIgnoradas.length){
    return '';
  }

  let html = '<div class="section-title">Revisión automática de este período</div>';

  // Va PRIMERO, antes de "faltan en la app": emparejar es lo que evita terminar con el gasto
  // duplicado, así que es la acción más valiosa y la que conviene ver antes de agregar nada.
  if(diff.mergear.length){
    const autos = diff.mergear.filter(function(i){ return !i.requiereConfirmacion; }).length;
    html += '<div class="card" style="padding:14px;margin-bottom:10px;">'+
      '<div class="sheet-block-title" style="margin-bottom:6px;">Ya están en la app ('+diff.mergear.length+')</div>'+
      '<p class="muted" style="margin-bottom:10px;">Estas líneas de la cartola corresponden a transacciones que ya tienes. Emparejarlas las deja marcadas como respaldadas por la cartola; <b>no se borra ni se cambia nada de lo que ya escribiste</b>.</p>'+
      (autos ? '<button class="budget-add-link" data-reconcile-merge-autos style="margin-bottom:8px;">Emparejar las '+autos+' que calzan exacto</button>' : '')+
      diff.mergear.map(function(item){
        const m = item.movimiento, t = item.tx;
        const dif = item.diferenciaMonto;
        // La diferencia se dice en los términos de la decisión: cuál es tu monto, cuál el del
        // banco, y que el tuyo se mantiene salvo que pidas lo contrario.
        const difTxt = dif===null ? ''
          : '<div class="muted" style="font-size:11.5px;margin-top:3px;">Tu monto: '+money(t.monto)+' · la cartola dice '+money(Math.abs(m.monto))+
            ' ('+(dif>0?'+':'')+money(dif)+'). Se mantiene el tuyo.</div>';
        const cobrosTxt = (t.porCobrar||[]).length
          ? '<div class="muted" style="font-size:11.5px;margin-top:3px;">Tiene '+(t.porCobrar.length)+' cobro'+(t.porCobrar.length===1?'':'s')+' a personas — no se tocan.</div>'
          : '';
        return '<div style="padding:10px 0;border-top:1px solid var(--border);">'+
          '<div style="font-weight:600;font-size:13px;">'+esc(m.comercioSugerido||m.detalle)+' — '+money(Math.abs(m.monto))+'</div>'+
          '<div class="muted" style="font-size:11.5px;">'+dayLabel(m.fecha)+' · calza con <b>'+esc(t.comercio)+'</b> ('+dayLabel(t.fecha)+')'+
            ' · confianza '+item.confianza+(item.requiereConfirmacion && isProtectedOrigin(t) ? ' · la subiste a mano' : '')+'</div>'+
          difTxt+ cobrosTxt+
          '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">'+
            '<button class="chip" data-reconcile-merge="'+esc(m.fuenteLineaId||'')+'" data-merge-tx="'+t.id+'">Es la misma</button>'+
            (dif!==null ? '<button class="chip" data-reconcile-merge="'+esc(m.fuenteLineaId||'')+'" data-merge-tx="'+t.id+'" data-merge-monto="1">Es la misma y usar '+money(Math.abs(m.monto))+'</button>' : '')+
          '</div>'+
        '</div>';
      }).join('')+
    '</div>';
  }

  if(diff.agregar.length){
    html += '<div class="card" style="padding:14px;margin-bottom:10px;">'+
      '<div class="sheet-block-title" style="margin-bottom:6px;">Faltan en la app ('+diff.agregar.length+')</div>'+
      '<p class="muted" style="margin-bottom:10px;">Están en la cartola pero ninguna transacción registrada calza con ellos.</p>'+
      (totalAltas ? '<button class="budget-add-link" data-reconcile-diff-add-altas style="margin-bottom:8px;">Agregar las '+totalAltas+' de confianza alta</button>' : '')+
      diff.agregar.map(function(item){
        const m = item.movimiento;
        // "Elegir a mano" va también acá, y no solo en "revisar". Es el caso MÁS común: cuando el
        // banco escribe el comercio distinto y el monto tampoco se parece, la línea no calza con
        // nada y cae en "faltan en la app" -- aunque sí corresponda a un gasto que ya existe.
        // Sin este botón, el único camino era agregarla y terminar con el gasto duplicado.
        const eligiendo = R.eligiendoParaLinea && R.eligiendoParaLinea===m.fuenteLineaId;
        return '<div style="padding:8px 0;border-top:1px solid var(--border);">'+
          '<div style="display:flex;justify-content:space-between;gap:10px;">'+
            '<div style="min-width:0;"><div style="font-weight:600;font-size:13px;">'+esc(m.comercioSugerido||m.detalle)+'</div>'+
            '<div class="muted" style="font-size:11.5px;">'+dayLabel(m.fecha)+' · confianza '+item.confianza+'</div></div>'+
            '<span class="tabular" style="font-weight:600;flex-shrink:0;">'+(m.tipoMov==='ingreso'?'+':'')+money(Math.abs(m.monto))+'</span>'+
          '</div>'+
          (eligiendo
            ? renderElegirCalceHtml(m)
            : '<button class="budget-add-link" data-elegir-calce-abrir="'+esc(m.fuenteLineaId||'')+'" style="margin-top:4px;">Ya la tengo — elegir cuál es</button>')+
        '</div>';
      }).join('')+
    '</div>';
  }

  if(diff.eliminarPropuesto.length){
    html += '<div class="card" style="padding:14px;margin-bottom:10px;">'+
      '<div class="sheet-block-title" style="margin-bottom:6px;">Posibles a eliminar ('+diff.eliminarPropuesto.length+')</div>'+
      '<p class="muted" style="margin-bottom:10px;">Registradas automáticamente, pero esta cartola no las respalda (o las muestra anuladas). Marca las que quieras eliminar — nunca se borran solas.</p>'+
      diff.eliminarPropuesto.map(function(item){
        const t = item.tx;
        const checked = R.eliminarSeleccionados.indexOf(t.id)!==-1;
        return '<label style="display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-top:1px solid var(--border);cursor:pointer;">'+
          '<input type="checkbox" data-reconcile-diff-elim-check="'+t.id+'" '+(checked?'checked':'')+' style="margin-top:3px;">'+
          '<div style="min-width:0;flex:1;"><div style="font-weight:600;font-size:13px;">'+esc(t.comercio)+' — '+money(t.monto)+'</div>'+
          '<div class="muted" style="font-size:11.5px;">'+dayLabel(t.fecha)+'</div>'+
          '<div class="muted" style="font-size:11.5px;margin-top:2px;">'+item.motivo+'</div></div>'+
        '</label>';
      }).join('')+
      '<button class="save-tx-btn" data-reconcile-diff-elim-confirmar style="margin-top:10px;width:100%;" '+(R.eliminarSeleccionados.length?'':'disabled')+'>Eliminar seleccionadas ('+R.eliminarSeleccionados.length+')</button>'+
    '</div>';
  }

  if(diff.revisar.length){
    html += '<div class="card" style="padding:14px;margin-bottom:10px;">'+
      '<div class="sheet-block-title" style="margin-bottom:6px;">Para revisar a mano ('+diff.revisar.length+')</div>'+
      '<p class="muted" style="margin-bottom:10px;">Coincidencia dudosa, o hay más de una candidata — no se toca nada automáticamente, decide tú.</p>'+
      diff.revisar.map(function(item){
        const m = item.movimiento;
        const candidatosTxt = item.candidatos.map(function(t){ return esc(t.comercio)+' ('+dayLabel(t.fecha)+', '+money(t.monto)+')'; }).join(' · ');
        const eligiendo = R.eligiendoParaLinea && R.eligiendoParaLinea===m.fuenteLineaId;
        return '<div style="padding:8px 0;border-top:1px solid var(--border);">'+
          '<div style="font-weight:600;font-size:13px;">'+esc(m.comercioSugerido||m.detalle)+' — '+money(Math.abs(m.monto))+' ('+dayLabel(m.fecha)+')</div>'+
          '<div class="muted" style="font-size:11.5px;">confianza '+item.confianza+' · posibles: '+candidatosTxt+'</div>'+
          (eligiendo
            ? renderElegirCalceHtml(m)
            : '<button class="budget-add-link" data-elegir-calce-abrir="'+esc(m.fuenteLineaId||'')+'" style="margin-top:6px;">Elegir a mano cuál es</button>')+
        '</div>';
      }).join('')+
    '</div>';
  }

  if(diff.manualesIgnoradas.length){
    html += '<details class="card" style="padding:14px;margin-bottom:10px;">'+
      '<summary style="font-weight:700;font-size:13.5px;cursor:pointer;">Manuales que no se tocan ('+diff.manualesIgnoradas.length+')</summary>'+
      '<p class="muted" style="margin:8px 0;">Son transacciones manuales — la reconciliación automática nunca las modifica ni elimina, aunque la cartola no las respalde.</p>'+
      diff.manualesIgnoradas.map(function(item){
        const t = item.tx;
        return '<div style="padding:6px 0;border-top:1px solid var(--border);">'+
          '<div style="font-weight:600;font-size:12.5px;">'+esc(t.comercio)+' — '+money(t.monto)+' ('+dayLabel(t.fecha)+')</div>'+
          '<div class="muted" style="font-size:11px;">'+item.motivo+'</div>'+
        '</div>';
      }).join('')+
    '</details>';
  }

  return html;
}

export function createTxFromMovement(m, opts?: {noEsGasto?: boolean}){
  opts = opts || {};
  const reglaByComercio = {};
  groupedRules().forEach(function(r){ reglaByComercio[r.comercio] = r; });
  const regla = reglaByComercio[m.comercioSugerido];
  const catId = m.esEspecial==='sueldo' ? 'sueldo' : (regla && regla.cat ? regla.cat : null);
  // This used to always be "Cuenta Vista", no matter which statement the movement came
  // from — so purchases pulled from your CARD STATEMENT (which by definition are never
  // cash nor from your checking account) ended up mislabeled. Now it's chosen based on the
  // statement: checking account → Cuenta Vista; credit card → a generic card payment
  // method (she can rename it or reassign the transaction later, from the detail view).
  const medioId = state.reconciliar.tipo === 'tarjeta_nacional' ? ensureUnknownPaymentMethod() : ensureCheckingAccountMethod();
  // opts.noEsGasto: for movements that appear on the statement but aren't a real gasto or
  // ingreso (e.g. a transfer between the user's own accounts) -- same 'no_es_gasto' state
  // that the "No es gasto" button uses in a normal transaction's detail view, so it's
  // excluded from the gasto/ingreso totals but recorded so it doesn't show up as pending again.
  TRANSACTIONS.unshift({
    id: 'trec'+(nextImportId()), fecha: m.fecha, hora:'00:00', comercio: m.comercioSugerido || m.detalle,
    monto: Math.abs(m.monto), medio: medioId, tipo: m.tipoMov,
    // Compra en el extranjero: m.monto ya viene convertido a pesos desde parseCartolaPdf (o en 0
    // si no se consiguió el tipo de cambio de ese día). Acá solo se arrastra la trazabilidad,
    // los mismos tres campos que guarda una compra en dólares ingresada a mano o importada del
    // correo -- las tres vías quedan idénticas.
    ...(m.moneda === 'USD' ? {moneda:'USD' as const, montoOriginal: m.montoOriginal, tipoCambio: m.tipoCambio || undefined} : {}),
    recurrencia: m.esEspecial==='sueldo' ? 'mensual' : 'variable',
    // Una línea en dólares SIN tipo de cambio llega con monto 0: no se puede dar por confirmada
    // aunque haya una regla que le calce la categoría, porque el número todavía no es real.
    estado: opts.noEsGasto ? 'no_es_gasto' : ((catId && !(m.moneda === 'USD' && !m.tipoCambio)) ? 'confirmado' : 'pendiente'),
    categorias: (!opts.noEsGasto && catId && !(m.moneda === 'USD' && !m.tipoCambio)) ? [{cat:catId, monto:Math.abs(m.monto)}] : [],
    porCobrar:[], reglaAuto:false,
    nota: opts.noEsGasto ? 'Agregada al reconciliar con la cartola — marcada como "'+(m.tipoMov==='ingreso'?'no es ingreso':'no es gasto')+'"' : 'Agregada al reconciliar con la cartola',
    // Came straight from a bank statement line, whether through the movement-by-movement
    // "+ Agregar" flow or the diff's bulk "agregar" -- reconcile.ts is allowed to later propose
    // deleting it (never a manual transaction). fuenteLineaId (when the movement has one, i.e.
    // it went through parseStatementPDF's line-id assignment) is the hard idempotency guarantee:
    // re-reconciling the exact same statement recognizes this line is already covered even if
    // matchConfidence's fuzzy comparison would somehow miss it a second time.
    origen:'auto-cartola', fuenteLineaId: m.fuenteLineaId
  });
  ensureMonthExists(periodoDeTx(m));
}

/* ---------- modo demo ---------- */
export function renderMenuDemo(){
  document.getElementById('view-root').innerHTML = menuScreenHead('Modo demo')+
    '<div class="card" style="padding:16px;">'+
      '<div class="menu-item-card" style="padding:0;">'+
        '<span class="menu-item-card-icon" style="--fill:var(--cat-butter-fill);--ink:var(--cat-butter-ink)">'+ICONS.lock+'</span>'+
        '<div class="menu-item-card-body"><div class="menu-item-card-name">Mostrar datos de ejemplo</div><div class="menu-item-card-sub">Útil para mostrar la app en público sin revelar tus números reales</div></div>'+
        '<button class="switch '+(state.demoMode?'on':'')+'" data-toggle-demo aria-label="Activar modo demo" aria-pressed="'+(state.demoMode?'true':'false')+'"></button>'+
      '</div>'+
      '<div class="platform-hint muted" style="margin-top:14px;">Cuando está activado, TODA tu data real (transacciones, categorías, grupos, inversiones) se reemplaza por un set de ejemplo con números inventados -- se ve completo, no enmascarado. Tu data real queda intacta y no se guarda nada de lo que hagas mientras el demo está activo; al desactivarlo vuelves exactamente donde estabas. No se puede importar por correo, leer boletas, reconciliar cartolas ni enviar notificaciones push mientras el demo está activo.</div>'+
    '</div>';
}

/* ---------- financial advisory (coming soon) ---------- */
export function renderMenuAsesoria(){
  document.getElementById('view-root').innerHTML = menuScreenHead('Asesoría financiera con Claude')+
    '<div class="card placeholder-card">'+ICONS.sparkle+'<h3>Próximamente</h3>'+
    '<p>La idea es conectar un asistente con acceso a tus transacciones, presupuestos y metas de inversión, para que puedas preguntarle directamente sobre tu plata — por ejemplo "¿en qué categoría me estoy pasando este mes?" o "¿cómo voy con la meta del pie del depto?".</p>'+
    '<p class="muted" style="margin-top:10px;">Todavía no está disponible en esta maqueta.</p>'+
    '</div>';
}

/* ---------- my account (session) ---------- */
export function transferInfoComplete(){
  const d = TRANSFER_INFO;
  return !!(d.nombre || d.rut || d.banco || d.tipoCuenta || d.numeroCuenta || d.email);
}
export function renderDatosTransferenciaCard(){
  const d = TRANSFER_INFO;
  if(state.editingTransferInfo){
    const dr = state.transferInfoDraft;
    return '<div class="card" style="padding:16px;margin-top:14px;">'+
      '<div class="budget-total-label">Datos de transferencia</div>'+
      '<p class="cat-picker-hint" style="margin:6px 0 10px;">Se usan solo para armar el texto que copias al pedir un cobro pendiente — no se comparten con nadie más.</p>'+
      '<label class="draft-label">Nombre</label>'+
      '<input type="text" class="draft-input" data-transfer-info-input="nombre" value="'+esc(dr.nombre)+'" placeholder="Nombre completo">'+
      '<label class="draft-label" style="margin-top:10px;">RUT</label>'+
      '<input type="text" class="draft-input" data-transfer-info-input="rut" value="'+esc(dr.rut)+'" placeholder="12.345.678-9">'+
      '<label class="draft-label" style="margin-top:10px;">Banco</label>'+
      '<input type="text" class="draft-input" data-transfer-info-input="banco" value="'+esc(dr.banco)+'" placeholder="Ej: Banco Estado">'+
      '<label class="draft-label" style="margin-top:10px;">Tipo de cuenta</label>'+
      '<input type="text" class="draft-input" data-transfer-info-input="tipoCuenta" value="'+esc(dr.tipoCuenta)+'" placeholder="Cuenta RUT, Vista, Corriente…">'+
      '<label class="draft-label" style="margin-top:10px;">Número de cuenta</label>'+
      '<input type="text" class="draft-input" data-transfer-info-input="numeroCuenta" value="'+esc(dr.numeroCuenta)+'" placeholder="0000000000">'+
      '<label class="draft-label" style="margin-top:10px;">Email (opcional)</label>'+
      '<input type="text" class="draft-input" data-transfer-info-input="email" value="'+esc(dr.email)+'" placeholder="tucorreo@ejemplo.cl">'+
      '<div style="display:flex;gap:10px;margin-top:14px;">'+
        '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-transfer-info>Cancelar</button>'+
        '<button class="save-tx-btn" style="flex:1;" data-save-transfer-info>Guardar</button>'+
      '</div>'+
    '</div>';
  }
  const completos = transferInfoComplete();
  return '<div class="card" style="padding:16px;margin-top:14px;">'+
    '<div class="budget-total-head">'+
      '<span class="budget-total-label">Datos de transferencia</span>'+
      '<button class="budget-edit-btn" data-edit-transfer-info aria-label="Editar datos de transferencia">'+ICONS.edit+'</button>'+
    '</div>'+
    (completos
      ? '<div class="datos-transferencia-figs">'+
          (d.nombre ? '<div>'+esc(d.nombre)+'</div>' : '')+
          (d.rut ? '<div>RUT '+esc(d.rut)+'</div>' : '')+
          ((d.banco||d.tipoCuenta) ? '<div>'+[d.banco,d.tipoCuenta].filter(Boolean).join(' · ')+'</div>' : '')+
          (d.numeroCuenta ? '<div>Cuenta '+esc(d.numeroCuenta)+'</div>' : '')+
          (d.email ? '<div>'+esc(d.email)+'</div>' : '')+
        '</div>'
      : '<p class="cat-picker-hint" style="margin:6px 0 0;">Agrégalos para poder copiar, listo para pegar en WhatsApp, un cobro pendiente junto con cómo te pueden transferir.</p>')+
  '</div>';
}
export function renderMenuCuenta(){
  const email = currentUser ? currentUser.email : '—';
  document.getElementById('view-root').innerHTML = menuScreenHead('Mi cuenta')+
    '<div class="card menu-item-card" style="padding:16px;">'+
      '<span class="menu-item-card-icon" style="--fill:var(--accent-soft);--ink:var(--accent-ink)">'+ICONS.lockSmall+'</span>'+
      '<div class="menu-item-card-body"><div class="menu-item-card-name">'+email+'</div><div class="menu-item-card-sub">Tus datos están protegidos: solo tú (o quien invites más adelante a tu hogar) puede verlos.</div></div>'+
    '</div>'+
    renderDatosTransferenciaCard()+
    '<button class="budget-delete-link" style="margin-top:14px;" data-auth-logout>Cerrar sesión</button>';
}
// Text ready to paste into WhatsApp with a transaction's pending charges (type "persona",
// unpaid), plus your transfer info if you already set it up in Mi cuenta. Reimbursements
// (health insurance, insurer, etc.) don't go in here — that's money an institution owes
// YOU, not something you send to a WhatsApp group so they transfer it to you.
export function buildChargeWhatsAppText(t){
  // A 'debo' row (see ReceivableItem.direccion) is money YOU owe someone else, not money to
  // collect — this message is for chasing what people owe YOU, so it's excluded here.
  const rows = (t.porCobrar||[]).filter(p=>p.tipo==='persona' && p.direccion!=='debo');
  const pendientes = rows.filter(p=>!p.pagado);
  if(pendientes.length===0) return null;
  // El total mostrado es el del GASTO completo (t.monto), no la suma de lo pendiente -- así la
  // persona que recibe el mensaje ve cuánto costó todo, no solo lo que a ella le falta pagar. Tu
  // propia parte (lo que te toca a ti del reparto, si participas) sale primero y numerada igual
  // que el resto, para que se vea que te estás sumando a la división y no solo cobrando.
  const otrosSum = rows.reduce((s,p)=>s+Math.round(p.monto||0),0);
  const tuParte = Math.max(Math.round(t.monto||0) - otrosSum, 0);
  const lines = ['Pendiente de pago'];
  let n = 1;
  if(tuParte>0){ lines.push(n+'. Tú '+fmt.format(tuParte)); n++; }
  pendientes.forEach(p=>{ lines.push(n+'. '+(p.persona||'Sin nombre')+' '+fmt.format(Math.round(p.monto||0))); n++; });
  lines.push('');
  lines.push('Total: '+fmt.format(Math.round(t.monto||0)));
  const d = TRANSFER_INFO;
  const datosLines = [];
  if(d.nombre) datosLines.push(d.nombre);
  if(d.banco || d.tipoCuenta) datosLines.push([d.banco,d.tipoCuenta].filter(Boolean).join(' · '));
  if(d.numeroCuenta) datosLines.push('Cuenta '+d.numeroCuenta);
  if(d.rut) datosLines.push('RUT '+d.rut);
  if(d.email) datosLines.push(d.email);
  if(datosLines.length){
    lines.push('');
    lines.push('Datos transferencia');
    datosLines.forEach(l=>lines.push(l));
  }
  return lines.join('\n');
}

/* ---------- import from your email (Gmail + Apps Script) ---------- */
export async function loadEmailImportScreen(){
  if(!sb || !currentHouseholdId){
    state.emailImportLoading = false;
    state.emailImportError = 'No hay conexión con el servidor todavía.';
    renderMenuView();
    return;
  }
  try{
    const { data: hh, error: hhErr } = await sb.from('households').select('import_token').eq('id', currentHouseholdId).single();
    if(hhErr) throw hhErr;
    state.importToken = hh ? hh.import_token : null;
    state.emailImportLoaded = true;
  }catch(err){
    console.error('Pitucas sin lucas — error cargando importación por correo:', err);
    state.emailImportError = translateAuthError(err);
  }
  state.emailImportLoading = false;
  renderMenuView();
}

export function guessPaymentMethodIdFromSuggestion(sug){
  if(!sug) return null;
  const m = String(sug).match(/(\d{4})\D*$/);
  if(!m) return null;
  const last4 = m[1];
  const found = Object.keys(PAYMENT_METHODS).find(function(id){ return (PAYMENT_METHODS[id].corto||'').indexOf(last4)>=0; });
  return found || null;
}
// The bank email already carries the last 4 digits of the card used (e.g. "****0507") —
// if a payment method with those digits already exists, that one is used. If not, instead
// of falling back to "Efectivo" (which looks wrong and forces correcting every transaction
// by hand), a new payment method with those digits is created on its own, so the card
// "appears" automatically. Later, from Menu > Medios de pago, she can rename it (e.g.
// "Visa BCH" instead of "Tarjeta ****0507") without losing the link to the transactions
// already assigned to that payment method.
export function ensurePaymentMethodForSuggestion(sug){
  // Some rules in the email script know the movement came out of the checking account
  // (a transfer, a Racional purchase) even though there's no card number to read — in
  // those cases they send the literal text 'cuenta_vista' instead of "****NNNN".
  if(sug==='cuenta_vista') return ensureCheckingAccountMethod();
  const existing = guessPaymentMethodIdFromSuggestion(sug);
  if(existing) return existing;
  if(!sug) return null;
  const m = String(sug).match(/(\d{4})\D*$/);
  if(!m) return null;
  const last4 = m[1];
  const id = 'tarjeta_'+last4;
  if(!PAYMENT_METHODS[id]){
    PAYMENT_METHODS[id] = { nombre: 'Tarjeta •••• '+last4, corto: '•••• '+last4, icon: 'card' };
  }
  return id;
}
// "Generic" payment methods for when we KNOW a transaction wasn't cash (it came from a
// bank email, or a statement/account summary) but we couldn't identify which specific
// card or account — before, in those cases, it fell back to the first payment method in
// the list (which on a new account is literally "Efectivo"), showing card purchases as if
// they'd been cash. Better to honestly show "sin identificar" (unidentified) and let her
// fix it by hand if she wants, than to invent a payment method that doesn't correspond.
export function ensureCheckingAccountMethod(){
  const id = 'cuenta_vista';
  if(!PAYMENT_METHODS[id]){ PAYMENT_METHODS[id] = {nombre:'Cuenta Vista', corto:'Cta. Vista', icon:'bank'}; }
  return id;
}
export function ensureUnknownPaymentMethod(){
  const id = 'medio_desconocido';
  if(!PAYMENT_METHODS[id]){ PAYMENT_METHODS[id] = {nombre:'Medio sin identificar', corto:'Sin identificar', icon:'card'}; }
  return id;
}
// An email import can tell WHICH platform a contribution went to (from the sender/subject),
// but never which of that platform's goals it was for -- so the best it can do on its own is
// that platform's "General" bucket (see generalCatIdFor/investmentCatOptions in
// views/inversiones.ts); she can reclassify it to a specific goal later from the transaction's
// detail, same as any other auto-classified import.
export function guessCatIdFromImportRow(row){
  if(row.tipo!=='inversion') return null; // gasto/ingreso: let her choose, same as in CSV import
  const f = (row.fuente||'').toLowerCase();
  const candidatos = ['racional','fintual','banco_chile','buda'];
  const found = candidatos.find(function(id){ return CATEGORIES[id] && f.indexOf(id.replace('_',''))>=0; });
  return found ? generalCatIdFor(found) : null;
}

// Previously, what the Google script found in the email sat in a separate inbox
// ("Importar desde tu correo") waiting for her to approve them one by one. Now they're
// added directly to Transacciones, marked as "pendiente" (no category) just like any
// other unclassified transaction — so she reviews them in the same place where she
// already reviews everything else, instead of having to remember to visit a separate screen.
// Builds the transaction that results from a row imported by email -- kept separate from
// absorbImportedRows so it can be tested without needing a real Supabase connection.
// This used to only try to guess the category for investments (guessCatIdFromImportRow)
// and ALWAYS left any imported gasto/ingreso pending, even if a classification rule
// already existed for that same comercio (e.g. "Copec Providencia" -> Transporte) — CSV
// statement import did use them (see importStatementRows), this one didn't. Now it checks
// the same rules, so it behaves the same regardless of where the transaction came from.
// Lee la info de moneda que el Apps Script deja en row.raw. Va ahí y no en columnas propias a
// propósito: `raw` es el bolsón por-fuente que la RPC importar_transaccion ya acepta, así que
// esto NO necesita migración de SQL ni cambiar la firma de la RPC -- lo único que hay que
// redesplegar a mano es el Apps Script, que iba a haber que redesplegarlo igual.
export function monedaDeFilaImportada(row){
  const raw = row && row.raw;
  if(!raw || raw.moneda !== 'USD') return null;
  const montoOriginal = Number(raw.monto_original);
  if(!isFinite(montoOriginal) || montoOriginal <= 0) return null;
  const tc = Number(raw.tipo_cambio);
  return { montoOriginal, tipoCambio: (isFinite(tc) && tc > 0) ? tc : null };
}
export function txFromEmailImport(row): Transaction {
  const reglaByComercio = {};
  groupedRules().forEach(function(r){ reglaByComercio[r.comercio] = r; });
  const regla = reglaByComercio[row.comercio];
  const catId = (regla && regla.cat) ? regla.cat : guessCatIdFromImportRow(row);
  const medioId = ensurePaymentMethodForSuggestion(row.medio_sugerido) || ensureUnknownPaymentMethod();
  // Compra en dólares. El Apps Script YA no convierte ni escribe "(US$51,25 a $950)" pegado al
  // nombre del comercio: solo reporta que fue en USD y cuánto. La conversión ocurre acá, con la
  // misma función que usa el ingreso manual -- una sola implementación para las tres vías.
  //
  // Si el Apps Script no pudo conseguir el tipo de cambio, monto queda en 0 y la transacción
  // llega como 'pendiente'. Eso es deliberado: lo que NUNCA puede pasar es que un número en
  // dólares entre a monto, que toda la app suma como pesos -- una compra de US$51 pesaría $51,
  // mil veces menos, y era exactamente lo que hacía antes. Con monto 0 y sin clasificar no
  // ensucia ningún total (lo sin clasificar no cuenta) y queda visible para arreglarla a mano.
  const usd = monedaDeFilaImportada(row);
  const montoCLP = usd
    ? (usd.tipoCambio ? convertirUSDaCLP(usd.montoOriginal, usd.tipoCambio) : 0)
    : Math.round(row.monto);
  const sinConvertir = !!usd && !usd.tipoCambio;
  return {
    id: 'temail'+(nextImportId()), fecha: row.fecha, hora: row.hora || '00:00', comercio: row.comercio,
    monto: montoCLP, medio: medioId, tipo: row.tipo,
    recurrencia: regla ? regla.recurrencia : 'variable',
    estado: (catId && !sinConvertir) ? 'confirmado' : 'pendiente',
    categorias: (catId && !sinConvertir) ? [{cat:catId, monto:montoCLP}] : [],
    porCobrar:[], reglaAuto: !!(regla && regla.cat),
    ...(usd ? {moneda:'USD' as const, montoOriginal: usd.montoOriginal, tipoCambio: usd.tipoCambio || undefined} : {}),
    // La nota nace VACÍA a propósito. Antes traía 'Importado automáticamente desde tu correo' como valor real, así que para
    // escribir algo propio había que borrarlo primero -- una transacción importada llegaba
    // con el campo ya ocupado por texto que la persona no escribió. Ese dato no se pierde:
    // importadoEmail/origen de acá abajo son los que lo registran, y el detalle ya muestra
    // su propia tarjeta "Importada desde tu correo". Ahora ese texto vive como placeholder
    // del campo (ver renderSheetContent en sheet.ts), o sea guía en gris que no hay que borrar.
    nota:'',
    importadoEmail:true,
    // Arrived by itself from the Apps Script email import -- reconcile.ts is allowed to later
    // propose deleting it (e.g. if a card statement shows the underlying charge was reversed).
    origen:'auto-mail'
  };
}
export async function absorbImportedRows(){
  if(!sb || !currentHouseholdId) return;
  try{
    const { data: rows, error } = await sb.from('transacciones_importadas').select('*')
      .eq('household_id', currentHouseholdId).eq('procesado', false).order('fecha', {ascending:true});
    if(error) throw error;
    if(!rows || !rows.length) return;
    rows.forEach(function(row){
      TRANSACTIONS.unshift(txFromEmailImport(row));
      ensureMonthExists(periodoDeTx(row));
    });
    render();
    // Antes esto marcaba "procesado" apenas se pintaba en pantalla, confiando en el guardado
    // automático debounced (que recién escribe a Supabase ~1.2s después, ver scheduleSave en
    // supabase.ts) -- si ese guardado fallaba (sin conexión, error de Supabase) o la app se
    // cerraba antes de que corriera, la transacción quedaba solo en memoria, nunca se guardaba,
    // y como el correo ya figuraba procesado, no se volvía a importar: se perdía en silencio.
    // Por eso ahora se espera la confirmación real del guardado antes de marcar procesado.
    clearTimeout(saveTimer);
    const guardado = await writeStateToSupabase();
    if(!guardado){
      toast('No se pudo guardar la transacción importada — revisa tu conexión, se reintentará más tarde');
      return;
    }
    toast(rows.length===1 ? 'Se agregó 1 transacción desde tu correo' : 'Se agregaron '+rows.length+' transacciones desde tu correo');
    const ids = rows.map(function(r){ return r.id; });
    await sb.from('transacciones_importadas').update({procesado:true}).in('id', ids);
  }catch(err){
    console.error('Pitucas sin lucas — error agregando transacciones importadas:', err);
  }
}

/* ---------- Shared expenses: sync with Supabase ----------
   These tables NEVER travel inside app_state (see supabase/schema_gastos_compartidos.sql) —
   they're read/written directly, and "my share" of an expense that someone else recorded is
   recalculated right here every time (syncSharedExpenses), it's never persisted. */
// Exported (not just a local literal) so the filter chips in sheet.ts can exclude it by id --
// see the note there for why it can never be offered as a real "tarjeta/medio" to filter by.
export const SHARED_EXPENSE_PAYMENT_METHOD_ID = 'grupo_compartido';
export function ensureSharedExpensePaymentMethod(){
  const id = SHARED_EXPENSE_PAYMENT_METHOD_ID;
  if(!PAYMENT_METHODS[id]){ PAYMENT_METHODS[id] = {nombre:'Gasto de grupo', corto:'Grupo', icon:'users'}; }
  return id;
}
// Recalculates, from SHARED_EXPENSES/GROUP_PARTICIPANTS/CATEGORY_MAPPINGS already loaded
// in memory, the "my share" (sharedByOthers) entries for expenses that someone else in the
// group paid and recorded. Pure with respect to the network: it never calls Supabase, it
// only reads/writes TRANSACTIONS — that's why it can be tested with test data injected
// directly (see audit_gastos_compartidos.js). It's called after loadSharedExpenses() and
// again every time a live (realtime) change arrives — there's never a need to call it "to
// undo" something: it always starts by deleting the old entries and rebuilds them all from
// scratch.
export function syncSharedExpenses(){
  // Se anotan ANTES de borrarlas: las que no vuelvan a construirse abajo son las que
  // desaparecieron del servidor, y hay un caso donde eso NO puede significar "bórrala y ya"
  // (ver materializarPartesDeGruposQueYaNoEstan, más abajo).
  const previas = TRANSACTIONS.filter(t=>t.sharedByOthers).map(t=>Object.assign({}, t));
  // Mutates TRANSACTIONS in place (splice), never reassigns it -- TRANSACTIONS is exposed
  // on window.__debug (and anywhere else that has saved a reference to the array) as the
  // array itself, not as a copy recalculated each time; reassigning it here would leave
  // those old references pointing at an array that's no longer the real one.
  for(let i=TRANSACTIONS.length-1;i>=0;i--){ if(TRANSACTIONS[i].sharedByOthers) TRANSACTIONS.splice(i,1); }
  if(!currentUser) return;
  SHARED_EXPENSES.forEach(g=>{
    const miParticipanteId = participantIdForUser(g.grupo_id, currentUser.id);
    if(!miParticipanteId) return;                    // no longer a member of that group
    if(g.pagado_por===miParticipanteId) return;       // I paid: my share is already in MY real transaction (porCobrar)
    const miReparto = (g.reparto||[]).find(r=>r.participante_id===miParticipanteId);
    if(!miReparto || miReparto.monto<=0) return;       // none of this expense is mine
    // Si este gasto ya se había conservado como movimiento propio (porque el grupo desapareció y
    // después volvió: te sacaron y te re-agregaron, por ejemplo), no se vuelve a construir la
    // versión derivada encima -- si no, quedaría duplicado. Se prefiere dejar la copia que ya
    // está guardada antes que borrarla para reemplazarla.
    if(TRANSACTIONS.some(t=>t.id==='compartido-'+g.id)) return;

    const registradorParticipanteId = participantIdForUser(g.grupo_id, g.registrado_por);
    const mapeo = registradorParticipanteId ? CATEGORY_MAPPINGS.find(m=>
      m.user_id===currentUser.id && m.de_participante===registradorParticipanteId && m.categoria_ajena===g.categoria_origen
    ) : null;

    const pagador = GROUP_PARTICIPANTS.find(p=>p.id===g.pagado_por);
    const grupo = GROUPS.find(gr=>gr.id===g.grupo_id);
    const tx: Transaction = {
      id: 'compartido-'+g.id,
      fecha: g.fecha, hora:'12:00',
      comercio: g.descripcion,
      monto: Math.round(miReparto.monto),
      medio: ensureSharedExpensePaymentMethod(),
      tipo:'gasto', recurrencia:'variable',
      estado: mapeo ? 'confirmado' : 'pendiente',
      categorias: mapeo ? [{cat: mapeo.categoria_propia, monto: Math.round(miReparto.monto)}] : [],
      porCobrar: [], reglaAuto:false,
      nota: 'Tu parte de "'+esc(g.descripcion)+'"'+(pagador?' — pagó '+pagador.nombre:'')+(grupo?' · grupo '+grupo.nombre:''),
      groupId: g.grupo_id, sharedExpenseId: g.id, sharedByOthers:true,
      suggestedOriginCategory: mapeo ? null : (g.categoria_origen||null)
      // origen deliberately left unset: this is a derived, never-persisted entry (see the note
      // on sharedByOthers in types.ts) reflecting ANOTHER person's real transaction, not
      // something a cartola of yours could ever back or contradict -- reconcile.ts's
      // isProtectedOrigin() already treats "no origen" as protected, which is exactly right here.
    };
    TRANSACTIONS.push(tx);
    ensureMonthExists(periodoDeTx(tx));
  });
  materializarPartesDeGruposQueYaNoEstan(previas);
}

// Tu parte de un gasto que registró otra persona es una entrada DERIVADA: no se guarda nunca, se
// recalcula entera desde SHARED_EXPENSES en cada sincronización (ver arriba). Eso es deliberado y
// casi siempre es lo correcto -- si quien lo registró lo edita o lo borra, tu vista lo sigue sin
// quedar nunca desincronizada.
//
// Pero tiene un agujero: si el GRUPO COMPLETO desaparece de tu vista (alguien lo eliminó, o te
// sacaron de él), no hay nada desde donde reconstruir, y tu parte de todo lo que ya había pasado
// se borra sola de tu historial -- sin que vos hicieras nada y sin copia local, porque nunca se
// persistió. La app ya había decidido que eso no debe pasar: deleteGroup() llama a
// preserveGroupTransactionsBeforeUnlink() justo para conservarlas. El problema es que eso corre
// SOLO en el navegador de quien aprieta el botón; para los demás miembros, la eliminación llega
// por realtime y se llevaba su historial en silencio.
//
// Esto cierra ese caso, y SOLO ese: si la entrada no se reconstruyó porque el grupo entero ya no
// está (o ya no sos parte), se conserva como transacción propia, real y persistida -- mismo
// criterio, mismos datos (monto, fecha, categoría), solo que desvinculada. Si el grupo SIGUE ahí
// y seguís adentro, que un gasto puntual haya desaparecido significa que quien lo registró lo
// borró a propósito: ahí se respeta el comportamiento derivado de siempre y la entrada se va,
// como corresponde a una corrección.
function materializarPartesDeGruposQueYaNoEstan(previas){
  previas.forEach(prev=>{
    if(TRANSACTIONS.some(t=>t.id===prev.id)) return;              // se reconstruyó: nada que hacer
    const grupoSigue = !!(prev.groupId && GROUPS.some(g=>g.id===prev.groupId) && participantIdForUser(prev.groupId, currentUser.id));
    if(grupoSigue) return;                                        // borraron ese gasto puntual, no el grupo
    const tx = Object.assign({}, prev, {
      sharedByOthers: false,
      groupId: undefined, sharedExpenseId: undefined, divisionTipo: undefined,
      // Pasa a ser un movimiento tuyo de verdad: 'manual' (y no el origen vacío de las
      // derivadas) deja explícito que no vino de ninguna importación automática -- reconcile.ts
      // ya trata ambos como protegidos, así que una cartola nunca va a proponer borrarla.
      origen: 'manual',
      nota: (prev.nota ? prev.nota+' — ' : '')+'El grupo ya no está: se conservó tu parte como movimiento propio.'
    });
    TRANSACTIONS.push(tx);
    ensureMonthExists(periodoDeTx(tx));
  });
}

// Manually classify a sharedByOthers entry with no category — besides setting the
// category on THIS transaction, it learns the mapping so the next expenses from the SAME
// person with that SAME source category classify themselves automatically the next time
// they get recalculated (syncSharedExpenses). It never creates new categories.
export async function classifySharedExpenseFromOthers(txId, catId){
  const tx = getTx(txId);
  if(!tx || !tx.sharedByOthers || !tx.sharedExpenseId) return false;
  const g = SHARED_EXPENSES.find(x=>x.id===tx.sharedExpenseId);
  tx.categorias = [{cat:catId, monto:tx.monto}];
  tx.estado = 'confirmado';
  tx.suggestedOriginCategory = null;
  if(g && currentUser){
    const registradorParticipanteId = participantIdForUser(g.grupo_id, g.registrado_por);
    if(registradorParticipanteId && g.categoria_origen){
      // The local mapping is ALWAYS updated (syncSharedExpenses classifying the next
      // expenses on its own depends on this, regardless of whether the remote write
      // manages to connect) — sb only decides whether an attempt is also made to save it
      // to Supabase for the next session; if that fails or there's no connection, this
      // session's mapping keeps working the same.
      setCategoryMappings(CATEGORY_MAPPINGS.filter(m=>!(m.user_id===currentUser.id && m.de_participante===registradorParticipanteId && m.categoria_ajena===g.categoria_origen)));
      const nuevo = {user_id:currentUser.id, de_participante:registradorParticipanteId, categoria_ajena:g.categoria_origen, categoria_propia:catId};
      CATEGORY_MAPPINGS.push(nuevo as CategoryMapping);
      if(sb){
        try{
          await sb.from('mapeo_categorias').upsert(nuevo, {onConflict:'user_id,de_participante,categoria_ajena'});
        }catch(err){ console.error('Pitucas sin lucas — error guardando el mapeo de categorías:', err); }
      }
    }
  }
  return true;
}

// Fetches everything about shared expenses at once (groups I'm a member of, their
// participants, their expenses + split, the already-recorded balances, and my own category
// mapping) and recalculates "my share". Called after loading the session and again when a
// live change arrives.
export async function loadSharedExpenses(){
  if(!sb || !currentUser) return;
  try{
    const [{data:grupos, error:eG}, {data:saldos, error:eS}, {data:mapeo, error:eM}] = await Promise.all([
      sb.from('grupos').select('*'),
      sb.from('saldos_pagados').select('*'),
      sb.from('mapeo_categorias').select('*').eq('user_id', currentUser.id)
    ]);
    if(eG) throw eG; if(eS) throw eS; if(eM) throw eM;
    setGroups(grupos||[]); setPaidBalances(saldos||[]); setCategoryMappings(mapeo||[]);
    const grupoIds = GROUPS.map(g=>g.id);
    if(!grupoIds.length){ setGroupParticipants([]); setSharedExpenses([]); syncSharedExpenses(); return; }

    const { data:participantes, error:eP } = await sb.from('grupo_participantes').select('*').in('grupo_id', grupoIds);
    if(eP) throw eP;
    setGroupParticipants(participantes||[]);

    const { data:gastos, error:eGA } = await sb.from('gastos_compartidos').select('*, gasto_reparto(*)').in('grupo_id', grupoIds).order('fecha', {ascending:false});
    if(eGA) throw eGA;
    setSharedExpenses((gastos||[]).map(g=>Object.assign({}, g, {reparto: g.gasto_reparto||[]})));

    syncSharedExpenses();
    render();
  }catch(err){
    console.error('Pitucas sin lucas — error cargando gastos compartidos:', err);
  }
}

// Realtime: any change made by ANY member of a group (creating/editing/deleting an
// expense, adding a participant, settling balances) reloads and recalculates for everyone
// else, without them having to leave and re-enter the app.
export let groupsRealtimeChannel = null;
// supabase.ts clears it to null on logout (resetToLoggedOutState) -- see the note about
// setters in state.ts.
export function setGroupsRealtimeChannel(v){ groupsRealtimeChannel = v; }
export function subscribeToGroupsLive(){
  if(!sb || groupsRealtimeChannel) return;
  groupsRealtimeChannel = sb.channel('gastos-compartidos')
    .on('postgres_changes', {event:'*', schema:'public', table:'grupos'}, loadSharedExpenses)
    .on('postgres_changes', {event:'*', schema:'public', table:'grupo_participantes'}, loadSharedExpenses)
    .on('postgres_changes', {event:'*', schema:'public', table:'gastos_compartidos'}, loadSharedExpenses)
    .on('postgres_changes', {event:'*', schema:'public', table:'gasto_reparto'}, loadSharedExpenses)
    .on('postgres_changes', {event:'*', schema:'public', table:'saldos_pagados'}, loadSharedExpenses)
    .subscribe();
}

export async function createGroup(nombre, icono){
  if(!sb || !currentUser) return {data:null, error:null};
  // .insert(...).select().single() en una sola llamada pide la fila de vuelta como parte del
  // mismo POST -- PostgREST hace eso con un SELECT aparte, que pasa por la política "ver mis
  // grupos" (is_grupo_member), no por "crear grupo". Postgres devuelve el MISMO mensaje genérico
  // ("new row violates row-level security policy") sin importar cuál de las dos políticas fue
  // la que realmente falló, así que separar el INSERT del SELECT-de-vuelta es la única forma de
  // saber cuál arreglar (ya pasó una vez antes con este mismo error, ver historial de este
  // archivo/PRs #4-#6 -- se dejaba como "diagnóstico temporal" y se revertía después, pero como
  // el mensaje genérico puede confundir a cualquiera de las dos políticas otra vez en el futuro,
  // esta vez se deja así de forma permanente en vez de volver a la versión ambigua).
  const insertRes = await sb.from('grupos').insert({nombre, icono: icono||'👥', creado_por: currentUser.id});
  if(insertRes.error){
    console.error('Pitucas sin lucas — error creando grupo (insert):', insertRes.error);
    return {data:null, error: insertRes.error, paso:'insert'};
  }
  const { data, error } = await sb.from('grupos').select('*').eq('creado_por', currentUser.id).order('created_at', {ascending:false}).limit(1).maybeSingle();
  if(error){
    // A diferencia de arriba, acá el grupo SÍ se guardó -- lo que falló fue solo volver a
    // leerlo para mostrarlo de inmediato. paso:'select' se lo dice al llamador para que no
    // muestre "no se pudo crear" cuando en realidad sí se creó.
    console.error('Pitucas sin lucas — el grupo se creó pero no se pudo volver a leer:', error);
    return {data:null, error, paso:'select'};
  }
  await loadSharedExpenses();
  return {data, error:null};
}

// Refinamiento F: eliminar un grupo borra solo su estructura compartida (la fila de grupos, y
// gastos_compartidos/gasto_reparto con ella por ON DELETE CASCADE) -- nunca las transacciones ya
// generadas a partir de él. Se llama justo después de un DELETE remoto exitoso y ANTES de
// loadSharedExpenses(): si no, ese refetch (syncSharedExpenses) borraría sin dejar rastro
// cualquier entrada "mi parte" derivada de este grupo -- sharedByOthers nunca se persiste, se
// recalcula solo desde SHARED_EXPENSES cada vez (ver types.ts). Cada una se convierte en una
// transacción normal, real y persistida en tu propio historial, desvinculada del grupo pero con
// su monto/categoría/fecha intactos; las que ya eran tuyas (tú registraste/pagaste, con su
// reparto ya congelado en porCobrar) solo se desvinculan del grupo, sin tocar ese reparto.
export function preserveGroupTransactionsBeforeUnlink(groupId){
  TRANSACTIONS.forEach(t=>{
    if(t.groupId!==groupId) return;
    if(t.sharedByOthers) t.sharedByOthers = false; // pasa de derivada/efímera a persistida de verdad
    t.groupId = undefined;
    t.sharedExpenseId = undefined;
    t.divisionTipo = undefined;
    t.porCobrar.forEach(p=>{ p.groupId = undefined; p.participantId = undefined; p.sharedExpenseId = undefined; });
  });
}
export async function deleteGroup(groupId){
  if(!sb) return {ok:false, error:null};
  const { error } = await sb.from('grupos').delete().eq('id', groupId);
  if(error){
    // Antes esto solo devolvía true/false, así que el toast del llamador siempre mostraba
    // "revisa tu conexión" sin importar cuál fuera el error real -- devolver el error de
    // Supabase deja ver el motivo real (permission denied, RLS, etc.) en vez de adivinar.
    console.error('Pitucas sin lucas — error eliminando grupo:', error);
    return {ok:false, error};
  }
  // Bug real reportado: "eliminé grupos, volví a iniciar sesión y los veo de nuevo". Postgres/
  // PostgREST NO devuelven error cuando una política de RLS bloquea el DELETE -- el borrado
  // simplemente afecta 0 filas EN SILENCIO, así que el código de arriba (error===null) mostraba
  // "Grupo eliminado" igual aunque el grupo siguiera ahí, intacto. Se confirma con una lectura
  // aparte que la fila de verdad desapareció antes de avisar éxito.
  const { data: sigueExistiendo, error: checkErr } = await sb.from('grupos').select('id').eq('id', groupId).maybeSingle();
  if(checkErr){
    console.error('Pitucas sin lucas — no se pudo confirmar que el grupo se borró:', checkErr);
    return {ok:false, error: checkErr};
  }
  if(sigueExistiendo){
    const fakeError = { message: 'No tienes permiso para eliminar este grupo (solo quien lo creó puede hacerlo).' };
    console.error('Pitucas sin lucas — el DELETE no dio error pero el grupo sigue existiendo (bloqueado por RLS):', groupId);
    return {ok:false, error: fakeError};
  }
  preserveGroupTransactionsBeforeUnlink(groupId);
  await loadSharedExpenses();
  return {ok:true, error:null};
}

export async function joinGroup(inviteCode, nombre){
  if(!sb) return {ok:false, error:null};
  // Igual que createGroup/deleteGroup: devolver el error real en vez de solo true/false, para
  // no mostrar siempre el mismo "revisa el código" genérico sin importar la causa real.
  const { error } = await sb.rpc('unirse_a_grupo', {p_invite_code:inviteCode, p_nombre:nombre});
  if(error){ console.error('Pitucas sin lucas — error uniéndose al grupo:', error); return {ok:false, error}; }
  await loadSharedExpenses();
  return {ok:true, error:null};
}

// Refinamiento A: antes de unirse, se muestra el roster completo del grupo (quiénes ya están,
// cuáles ya tienen cuenta vinculada) para poder reclamar un participante YA EXISTENTE en vez de
// siempre crear uno nuevo -- ver backend/supabase/schema_grupos_identidad.sql (roster_de_grupo,
// security definer: quien llama todavía no es miembro, no puede pasar por la política normal de
// select de grupo_participantes).
export async function fetchGroupRoster(inviteCode){
  if(!sb) return {ok:false, error:{message:'No hay conexión con el servidor todavía.'}};
  const { data, error } = await sb.rpc('roster_de_grupo', {p_invite_code:inviteCode});
  if(error){ console.error('Pitucas sin lucas — error buscando el grupo:', error); return {ok:false, error}; }
  if(!data || !data.length) return {ok:false, error:{message:'No encontré ningún grupo con ese código.'}};
  return {
    ok:true, error:null,
    roster:{
      grupoId: data[0].grupo_id, grupoNombre: data[0].grupo_nombre, grupoIcono: data[0].grupo_icono,
      participantes: data.map(row=>({id: row.participante_id, nombre: row.participante_nombre, reclamado: !!row.reclamado}))
    }
  };
}
// Vincula tu cuenta a un participante YA EXISTENTE sin reclamar (en vez de crear uno nuevo) --
// reclamar_participante en el backend ya rechaza un participante ya reclamado por otra persona,
// o si ya eres miembro de ese grupo con otro participante (ver el archivo SQL de arriba);
// deshacer esa doble validación acá sería redundante, no más seguro.
export async function claimParticipant(participantId, inviteCode){
  if(!sb) return {ok:false, error:null};
  const { error } = await sb.rpc('reclamar_participante', {p_participante_id:participantId, p_invite_code:inviteCode});
  if(error){ console.error('Pitucas sin lucas — error reclamando participante:', error); return {ok:false, error}; }
  await loadSharedExpenses();
  return {ok:true, error:null};
}

export async function addParticipantWithoutAccount(groupId, nombre, color){
  if(!sb) return null;
  const { data, error } = await sb.from('grupo_participantes').insert({grupo_id:groupId, nombre, color: color||'mint'}).select().single();
  if(error){ console.error('Pitucas sin lucas — error agregando participante:', error); return null; }
  await loadSharedExpenses();
  return data;
}
// Solo renombra -- sin .select() encadenado, para no repetir la misma ambigüedad de RLS que ya
// se encontró en createGroup (INSERT/UPDATE... RETURNING puede terminar pasando por la política
// de SELECT, no la de UPDATE, y Postgres devuelve el mismo mensaje genérico para las dos).
export async function editGroupParticipant(participantId, nombre){
  if(!sb) return {ok:false, error:null};
  const { error } = await sb.from('grupo_participantes').update({nombre}).eq('id', participantId);
  if(error){ console.error('Pitucas sin lucas — error editando participante:', error); return {ok:false, error}; }
  await loadSharedExpenses();
  return {ok:true, error:null};
}
export async function deleteGroupParticipant(participantId){
  if(!sb) return {ok:false, error:null};
  // grupo_participantes.id tiene on delete cascade desde gasto_reparto -- eliminar a alguien con
  // historial se llevaría por delante su parte de gastos ya repartidos, corrompiendo cuentas
  // cerradas. Se bloquea ANTES de tocar la base, con un motivo claro (no un error genérico).
  if(participantHasHistory(participantId)){
    return {ok:false, error:{message:'No se puede eliminar: ya tiene gastos o transferencias registradas en este grupo.'}};
  }
  const { error } = await sb.from('grupo_participantes').delete().eq('id', participantId);
  if(error){ console.error('Pitucas sin lucas — error eliminando participante:', error); return {ok:false, error}; }
  // Mismo bug de RLS silenciosa que ya se encontró en deleteGroup: un DELETE bloqueado por RLS
  // no devuelve error, solo borra 0 filas -- se confirma con una lectura aparte.
  const { data: sigueExistiendo, error: checkErr } = await sb.from('grupo_participantes').select('id').eq('id', participantId).maybeSingle();
  if(checkErr){ console.error('Pitucas sin lucas — no se pudo confirmar que el participante se borró:', checkErr); return {ok:false, error: checkErr}; }
  if(sigueExistiendo){
    return {ok:false, error:{message:'No tienes permiso para eliminar a este participante.'}};
  }
  await loadSharedExpenses();
  return {ok:true, error:null};
}

// Creates the shared expense + its split, and locally builds the transaction for whoever
// is recording it (tx_origen): if she paid, it's a normal transaction with porCobrar
// netting out everyone else's share (same as a regular friends split); if someone else
// paid, it's just a receipt (state 'no_es_gasto') that doesn't affect her budget — her own
// share, if she has one, reaches her the same as anyone else via syncSharedExpenses.
export async function crearGastoCompartido(opts){
  // opts: {groupId, descripcion, categoriaOrigen, monto, fecha, pagadoPorId, divisionTipo, reparto: {participanteId: monto}, medio}
  if(!sb || !currentUser) return null;
  const soyYoQuienPago = participantIdForUser(opts.groupId, currentUser.id)===opts.pagadoPorId;
  const miParticipanteId = participantIdForUser(opts.groupId, currentUser.id);
  const miParte = miParticipanteId!=null ? (opts.reparto[miParticipanteId]||0) : 0;
  const otrosSplits = Object.keys(opts.reparto).filter(pid=>pid!==miParticipanteId).map(pid=>({persona: (GROUP_PARTICIPANTS.find(p=>p.id===pid)||{}).nombre||'', monto: opts.reparto[pid], pagado:false, tipo:'persona' as const, montoRecibido:null, linkedTxId:null, groupId:opts.groupId, participanteId:pid}));

  // Built by hand from what she typed into "Agregar un gasto" -- same nature as saveDraftTx's
  // "Nueva transacción", so it gets the same 'manual' origen (never touched by reconciliation).
  const txOrigen: Transaction = soyYoQuienPago ? {
    id:'gasto-'+Date.now(), fecha:opts.fecha, hora:todayISO()===opts.fecha ? new Date().toTimeString().slice(0,5) : '12:00',
    comercio:opts.descripcion, monto:Math.round(opts.monto), medio:opts.medio||ensureSharedExpensePaymentMethod(),
    tipo:'gasto', recurrencia:'variable', estado: otrosSplits.length ? 'por_cobrar' : 'confirmado',
    categorias: opts.categoriaId ? [{cat:opts.categoriaId, monto:Math.round(opts.monto)}] : [],
    porCobrar: otrosSplits.map(s=>({...s, sharedExpenseId:undefined})), reglaAuto:false, nota:'',
    groupId: opts.groupId, origen:'manual'
  } : {
    id:'gasto-'+Date.now(), fecha:opts.fecha, hora:'12:00',
    comercio:opts.descripcion, monto:Math.round(opts.monto), medio:opts.medio||ensureSharedExpensePaymentMethod(),
    tipo:'gasto', recurrencia:'variable', estado:'no_es_gasto',
    categorias:[], porCobrar:[], reglaAuto:false,
    nota:'Registrado por ti para el grupo, pero lo pagó otra persona — no cuenta en tu presupuesto.',
    groupId: opts.groupId, origen:'manual'
  };
  TRANSACTIONS.push(txOrigen);
  ensureMonthExists(periodoDeTx(txOrigen));

  const { data: gasto, error } = await sb.from('gastos_compartidos').insert({
    grupo_id: opts.groupId, descripcion: opts.descripcion, categoria_origen: opts.categoriaOrigen||null,
    monto: Math.round(opts.monto), fecha: opts.fecha, pagado_por: opts.pagadoPorId,
    registrado_por: currentUser.id, division_tipo: opts.divisionTipo||'iguales', tx_origen_id: txOrigen.id
  }).select().single();
  if(error){ console.error('Pitucas sin lucas — error creando gasto compartido:', error); return null; }
  txOrigen.sharedExpenseId = gasto.id;
  txOrigen.porCobrar.forEach(p=>{ p.sharedExpenseId = gasto.id; });

  const filas = Object.keys(opts.reparto).map(pid=>({gasto_compartido_id:gasto.id, participante_id:pid, monto:Math.round(opts.reparto[pid])}));
  const { error: eR } = await sb.from('gasto_reparto').insert(filas);
  if(eR) console.error('Pitucas sin lucas — error creando el reparto del gasto:', eR);

  await loadSharedExpenses();
  return gasto;
}

// Shares an expense transaction that ALREADY EXISTS (created by the app's normal flow)
// with a group -- unlike crearGastoCompartido (which builds a brand new transaction from
// scratch for "Agregar un gasto" in the group view), this one reuses the transaction as is,
// with its category/comercio/monto/fecha already set, and just adds the split to it -- it's
// the "Compartir con un grupo" (share with a group) flow inside a transaction's detail view.
export async function shareExistingTransaction(txId, groupId, pagadoPorId, divisionTipo, reparto){
  if(!sb || !currentUser) return null;
  const tx = getTx(txId);
  if(!tx) return null;
  const miParticipanteId = participantIdForUser(groupId, currentUser.id);
  const soyYoQuienPago = miParticipanteId!=null && miParticipanteId===pagadoPorId;

  // Bug fix: this used to mutate tx.groupId/tx.porCobrar/tx.estado/tx.categorias UP FRONT,
  // before ever talking to Supabase, with no rollback if the insert below failed (offline, an
  // RLS/permission error, etc. -- exactly what this sandbox's own fixture-based tests hit). That
  // left the transaction stuck forever: renderShareGroupSection (views/grupos.ts) shows its
  // permanent read-only "ya se compartió, edita el reparto desde el grupo" card the instant
  // tx.groupId is set, regardless of whether tx.sharedExpenseId ever got assigned -- so a failed
  // share blocked editing the split from the transaction's own detail view AND left nothing on
  // the group side to edit it from either (the insert never landed), a dead end matching the
  // reported "creo un gasto en un grupo y después no puedo editarlo". Now the Supabase insert
  // happens FIRST and the transaction is left completely untouched on failure.
  const { data: gasto, error } = await sb.from('gastos_compartidos').insert({
    grupo_id: groupId, descripcion: tx.comercio, categoria_origen: tx.categorias[0] ? catInfo(tx.categorias[0].cat).nombre : null,
    monto: Math.round(tx.monto), fecha: tx.fecha, pagado_por: pagadoPorId,
    registrado_por: currentUser.id, division_tipo: divisionTipo||'iguales', tx_origen_id: tx.id
  }).select().single();
  if(error){ console.error('Pitucas sin lucas — error compartiendo la transacción:', error); return null; }

  const otrosSplits = Object.keys(reparto).filter(pid=>pid!==miParticipanteId).map(pid=>({
    persona: (GROUP_PARTICIPANTS.find(p=>p.id===pid)||{}).nombre||'', monto: reparto[pid], pagado:false,
    tipo:'persona' as const, montoRecibido:null, linkedTxId:null, groupId, participanteId:pid, sharedExpenseId: gasto.id
  }));

  if(soyYoQuienPago){
    tx.porCobrar = tx.porCobrar.concat(otrosSplits);
    if(otrosSplits.length) tx.estado = 'por_cobrar';
  } else {
    // The money didn't come out of my pocket -- this transaction becomes just a receipt
    // (doesn't count toward my budget); my own share, if I have one, reaches me the same
    // as any other participant via syncSharedExpenses.
    tx.categorias = []; tx.porCobrar = []; tx.estado = 'no_es_gasto';
    tx.nota = (tx.nota?tx.nota+' — ':'')+'Compartido con el grupo, pero lo pagó otra persona — no cuenta en tu presupuesto.';
  }
  tx.groupId = groupId;
  tx.sharedExpenseId = gasto.id;

  const filas = Object.keys(reparto).map(pid=>({gasto_compartido_id:gasto.id, participante_id:pid, monto:Math.round(reparto[pid])}));
  const { error: eR } = await sb.from('gasto_reparto').insert(filas);
  if(eR) console.error('Pitucas sin lucas — error creando el reparto del gasto:', eR);

  await loadSharedExpenses();
  return gasto;
}

// "Editar" un gasto ya compartido (grupo/división/participantes) -- gemelo de
// shareExistingTransaction de arriba, pero para UPDATE en vez de INSERT: reescribe la fila de
// gastos_compartidos y reemplaza su reparto entero (borrar + insertar de nuevo, más simple y a
// prueba de errores que tratar de diffear fila por fila cuando cambian tanto los montos como
// quiénes participan). Nunca crea una segunda fila -- eso duplicaría el gasto en el grupo.
export async function updateSharedTransaction(txId, groupId, pagadoPorId, divisionTipo, reparto){
  if(!sb || !currentUser) return false;
  const tx = getTx(txId);
  if(!tx || !tx.sharedExpenseId) return false;
  const sharedExpenseId = tx.sharedExpenseId;
  const miParticipanteId = participantIdForUser(groupId, currentUser.id);
  const soyYoQuienPago = miParticipanteId!=null && miParticipanteId===pagadoPorId;

  const { error: eUpdate } = await sb.from('gastos_compartidos').update({
    grupo_id: groupId, pagado_por: pagadoPorId, division_tipo: divisionTipo||'iguales'
  }).eq('id', sharedExpenseId);
  if(eUpdate){ console.error('Pitucas sin lucas — error actualizando el gasto compartido:', eUpdate); return false; }

  const { error: eDel } = await sb.from('gasto_reparto').delete().eq('gasto_compartido_id', sharedExpenseId);
  if(eDel){ console.error('Pitucas sin lucas — error limpiando el reparto anterior:', eDel); return false; }
  const filas = Object.keys(reparto).map(pid=>({gasto_compartido_id:sharedExpenseId, participante_id:pid, monto:Math.round(reparto[pid])}));
  const { error: eIns } = await sb.from('gasto_reparto').insert(filas);
  if(eIns){ console.error('Pitucas sin lucas — error creando el nuevo reparto:', eIns); return false; }

  const otrosSplits = Object.keys(reparto).filter(pid=>pid!==miParticipanteId).map(pid=>({
    persona: (GROUP_PARTICIPANTS.find(p=>p.id===pid)||{}).nombre||'', monto: reparto[pid], pagado:false,
    tipo:'persona' as const, montoRecibido:null, linkedTxId:null, groupId, participanteId:pid, sharedExpenseId
  }));
  if(soyYoQuienPago){
    tx.porCobrar = otrosSplits;
    tx.estado = otrosSplits.length ? 'por_cobrar' : 'confirmado';
  } else {
    tx.categorias = []; tx.porCobrar = []; tx.estado = 'no_es_gasto';
    if(!/lo pagó otra persona/.test(tx.nota||'')){
      tx.nota = (tx.nota?tx.nota+' — ':'')+'Compartido con el grupo, pero lo pagó otra persona — no cuenta en tu presupuesto.';
    }
  }
  tx.groupId = groupId;
  tx.divisionTipo = divisionTipo;
  await loadSharedExpenses();
  return true;
}

// "Quitar del grupo" -- deshace por completo la asignación de una transacción ya compartida.
// Borra la fila de gastos_compartidos (gasto_reparto se va con ella por ON DELETE CASCADE en el
// esquema); la transacción vuelve a ser tuya, normal y editable, desvinculada del grupo. Si era
// "lo pagó otra persona" (categorias/porCobrar ya vacíos desde que se compartió, ver
// shareExistingTransaction), esa categoría original no es recuperable -- queda para reclasificar
// a mano, mismo trade-off que ya existía al compartir en primer lugar.
export async function removeSharedTransaction(txId){
  if(!sb) return false;
  const tx = getTx(txId);
  if(!tx || !tx.sharedExpenseId) return false;
  const { error } = await sb.from('gastos_compartidos').delete().eq('id', tx.sharedExpenseId);
  if(error){ console.error('Pitucas sin lucas — error quitando el gasto del grupo:', error); return false; }
  tx.groupId = undefined;
  tx.sharedExpenseId = undefined;
  tx.divisionTipo = undefined;
  // El reparto (quién te debe qué) queda -- se congela como un reparto ad-hoc normal (mismo
  // mecanismo que "dividir con alguien" sin grupo), no se borra: quitar la asignación de grupo
  // nunca debe perder plata ya repartida.
  tx.porCobrar.forEach(p=>{ p.groupId = undefined; p.participantId = undefined; p.sharedExpenseId = undefined; });
  if(tx.estado==='no_es_gasto') tx.estado = 'confirmado';
  await loadSharedExpenses();
  return true;
}

// Just an accounting record — it never creates a real transaction. The money that's
// actually transferred should arrive on its own via statement/email and get uploaded
// through the app's normal import flows (deliberately: no forced transactions here).
export async function registerPaidBalance(groupId, deParticipanteId, aParticipanteId, monto){
  if(!sb) return false;
  const { error } = await sb.from('saldos_pagados').insert({grupo_id:groupId, de_participante:deParticipanteId, a_participante:aParticipanteId, monto:Math.round(monto)});
  if(error){ console.error('Pitucas sin lucas — error registrando el saldo pagado:', error); return false; }
  await loadSharedExpenses();
  return true;
}

/* ---------- real push notifications (Cloudflare Worker + Web Push) ----------
   Two alerts: (1) "a new transaction arrived from your email" -- triggered by the Apps
   Script, straight to the Worker, without going through here. (2) "you crossed 80/90/100%
   of a budget" -- can only happen while the app is open (an imported transaction never
   arrives with a category set, so it can never push a budget over the line on its own
   without her classifying it first) -- see checkBudgetPushAlerts() below. This section is
   only responsible for: enabling/disabling the browser permission, and sending alerts to
   the Worker. */
export function pushWorkerConfigured(){
  return typeof PUSH_WORKER_URL==='string' && PUSH_WORKER_URL.indexOf('PEGA_AQUI')===-1;
}
export function notifApiSupported(){
  return typeof navigator!=='undefined' && 'serviceWorker' in navigator &&
    typeof window!=='undefined' && 'PushManager' in window &&
    typeof Notification!=='undefined';
}
export function urlBase64ToUint8Array_(base64String){
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g,'+').replace(/_/g,'/');
  const rawData = atob(base64);
  const out = new Uint8Array(rawData.length);
  for(let i=0;i<rawData.length;++i) out[i] = rawData.charCodeAt(i);
  return out;
}
export async function loadNotifStatus(){
  state.notifLoading = true; state.notifError = null;
  renderMenuView();
  try{
    if(!notifApiSupported()){
      state.notifSubscribed = false;
    }else{
      const reg = await navigator.serviceWorker.getRegistration('./sw.js').catch(function(){ return null; });
      const sub = reg ? await reg.pushManager.getSubscription().catch(function(){ return null; }) : null;
      state.notifSubscribed = !!sub;
    }
    state.notifLoaded = true;
  }catch(err){
    console.error('Pitucas sin lucas — error revisando el estado de notificaciones:', err);
    state.notifError = 'No se pudo revisar el estado de las notificaciones.';
  }
  state.notifLoading = false;
  renderMenuView();
}
export async function enableNotifications(){
  if(state.demoMode){ toast('No disponible en modo demo'); return; }
  if(state.notifBusy) return;
  state.notifBusy = true; state.notifError = null; renderMenuView();
  try{
    if(!notifApiSupported()) throw new Error('Este navegador no soporta notificaciones push.');
    if(!pushWorkerConfigured()) throw new Error('Todavía falta desplegar el Worker de notificaciones (ver DOCUMENTACION.md).');
    const permission = await Notification.requestPermission();
    if(permission!=='granted') throw new Error('No diste el permiso de notificaciones (revísalo en los ajustes del navegador/celular).');
    const reg = await navigator.serviceWorker.register('./sw.js');
    await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if(!sub){
      sub = await reg.pushManager.subscribe({ userVisibleOnly:true, applicationServerKey: urlBase64ToUint8Array_(VAPID_PUBLIC_KEY) });
    }
    const json = sub.toJSON();
    if(!sb || !currentHouseholdId) throw new Error('No hay conexión con el servidor todavía.');
    const { error } = await sb.from('push_subscriptions').upsert({
      household_id: currentHouseholdId, endpoint: json.endpoint,
      p256dh: json.keys.p256dh, auth: json.keys.auth, user_agent: navigator.userAgent
    }, { onConflict:'household_id,endpoint' });
    if(error) throw error;
    state.notifSubscribed = true;
    toast('Notificaciones activadas en este dispositivo');
  }catch(err){
    console.error('Pitucas sin lucas — error activando notificaciones:', err);
    state.notifError = err && err.message ? err.message : 'No se pudo activar las notificaciones.';
  }
  state.notifBusy = false;
  renderMenuView();
}
export async function disableNotifications(){
  if(state.demoMode){ toast('No disponible en modo demo'); return; }
  if(state.notifBusy) return;
  state.notifBusy = true; state.notifError = null; renderMenuView();
  try{
    if(notifApiSupported()){
      const reg = await navigator.serviceWorker.getRegistration('./sw.js').catch(function(){ return null; });
      const sub = reg ? await reg.pushManager.getSubscription().catch(function(){ return null; }) : null;
      if(sub){
        const endpoint = sub.endpoint;
        await sub.unsubscribe().catch(function(){});
        if(sb && currentHouseholdId){
          await sb.from('push_subscriptions').delete().eq('household_id', currentHouseholdId).eq('endpoint', endpoint);
        }
      }
    }
    state.notifSubscribed = false;
    toast('Notificaciones desactivadas en este dispositivo');
  }catch(err){
    console.error('Pitucas sin lucas — error desactivando notificaciones:', err);
    state.notifError = err && err.message ? err.message : 'No se pudo desactivar las notificaciones.';
  }
  state.notifBusy = false;
  renderMenuView();
}
// Asks the Worker to send a push to every subscribed device for this household. Never
// throws or blocks anything else: a push is a small extra heads-up, never something the
// saving of real data depends on.
// Returns true/false based on whether the alert WAS ACTUALLY ATTEMPTED to be sent (not
// whether it arrived -- it's fire and forget). The return value matters: whoever calls
// this decides whether it's worth marking "already alerted" based on that result -- if the
// Worker isn't configured yet (for example, before jesu deploys it), the alert shouldn't
// be burned as if it had already been sent, or the day it gets deployed that past alert
// will never reach her.
export function enviarPushHogar(title, message?, url?){
  if(!pushWorkerConfigured() || !sb || !currentHouseholdId || !state.importToken) return false;
  fetch(PUSH_WORKER_URL+'/notify', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ household_id: currentHouseholdId, token: state.importToken, title: title, message: message||'', url: url||'./index.html' })
  }).catch(function(err){ console.error('Pitucas sin lucas — error mandando notificación push:', err); });
  return true;
}
// Unlike enviarPushHogar() (which is "fire and forget", never knowing whether it actually
// reached a device), this one DOES wait for the Worker's real response and shows it to the
// user -- built for the "Enviar aviso de prueba" (send test alert) button in Menu >
// Notificaciones, so problems can be diagnosed without guessing when something doesn't arrive.
export async function sendTestPush(){
  if(state.demoMode){ toast('No disponible en modo demo'); return; }
  if(state.notifTestBusy) return;
  state.notifTestBusy = true; state.notifTestResult = null; renderMenuView();
  try{
    if(!pushWorkerConfigured()) throw new Error('Todavía falta desplegar el Worker de notificaciones.');
    if(!sb || !currentHouseholdId || !state.importToken) throw new Error('No hay conexión con el servidor todavía -- espera un momento y prueba de nuevo.');
    const res = await fetch(PUSH_WORKER_URL+'/notify', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ household_id: currentHouseholdId, token: state.importToken, title: 'Aviso de prueba', message: 'Si ves esto, las notificaciones están funcionando.', url: './index.html' })
    });
    let data = null;
    try{ data = await res.json(); }catch(e){}
    if(!res.ok){
      state.notifTestResult = 'El Worker respondió con un error ('+res.status+'): '+(data && data.error ? data.error : 'sin más detalle.');
    }else if(data && data.delivered>0){
      state.notifTestResult = 'El Worker mandó el aviso a '+data.delivered+' dispositivo(s). Si aun así no te llegó, revisa que las notificaciones estén permitidas para este sitio en los ajustes de tu celular/navegador.';
    }else{
      state.notifTestResult = (data && data.note) ? data.note : 'El Worker respondió, pero no hay ningún dispositivo suscrito en tu hogar para mandarle el aviso -- prueba desactivar y activar notificaciones de nuevo en este dispositivo.';
    }
  }catch(err){
    state.notifTestResult = 'No se pudo hacer la prueba: '+(err && err.message ? err.message : err);
  }
  state.notifTestBusy = false;
  renderMenuView();
}
// Antes de mandar la foto al Worker, la reduce a un tamaño razonable (máx. 1600px de lado
// más largo) -- una foto de celular sin achicar pesa varios MB, lo que hace la subida lenta en
// datos móviles y encarece cada llamada a Gemini sin ninguna ganancia real de precisión
// (el parser no necesita más resolución que esa para leer una boleta).
function fotoBoletaABase64_(file){
  return new Promise(function(resolve, reject){
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = function(){
      URL.revokeObjectURL(url);
      const maxDim = 1600;
      let w = img.width, h = img.height;
      if(w>maxDim || h>maxDim){
        const scale = maxDim/Math.max(w,h);
        w = Math.round(w*scale); h = Math.round(h*scale);
      }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.85).split(',')[1]); // saca el prefijo "data:image/jpeg;base64,"
    };
    img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error('No se pudo leer la foto')); };
    img.src = url;
  });
}
// Manda la foto de una boleta al Worker de OCR (ver cloudflare-worker-ocr/worker.js) y devuelve
// los items ya separados -- nunca lanza (todos los caminos de error vuelven como {error}), para
// que quien llama siempre pueda caer de vuelta a agregar los items a mano en vez de dejar la
// hoja pegada en el paso "procesando".
export async function leerBoletaConOCR(file){
  if(!boletaWorkerConfigured()) return {error:'Todavía falta terminar de configurar el lector de boletas.'};
  if(!sb || !currentHouseholdId || !state.importToken) return {error:'No hay conexión con el servidor todavía -- espera un momento y prueba de nuevo.'};
  try{
    const imageBase64 = await fotoBoletaABase64_(file);
    const res = await fetch(OCR_WORKER_URL+'/leer-boleta', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ household_id: currentHouseholdId, token: state.importToken, image_base64: imageBase64 })
    });
    let data = null;
    try{ data = await res.json(); }catch(e){}
    if(!res.ok || !data || data.error){
      return {error: 'No se pudo leer la boleta'+(data && data.error ? (': '+data.error) : (' (error '+res.status+')'))+'.'};
    }
    if(!data.items || !data.items.length){
      return {error:'No se encontraron items en la foto -- prueba con otra foto más nítida, o agrégalos a mano.'};
    }
    return {items: data.items, comercio: data.comercio || null};
  }catch(err){
    console.error('Pitucas sin lucas — error leyendo boleta:', err);
    return {error:'No se pudo leer la boleta (revisa tu conexión).'};
  }
}
// Title/message for the budget push -- kept separate from checkBudgetPushAlerts() so the
// exact text can be tested without needing a real Supabase session (which is the only
// thing missing in the test environment, see shot_notificaciones_push.js).
export function budgetAlertText(catNombre, umbral, gastado, meta){
  return {
    titulo: catNombre+': has alcanzado el '+umbral+'% de tu presupuesto mensual!',
    mensaje: money(gastado)+' de '+money(meta)
  };
}
// Compares, category by category, whether the current month's spending just crossed a
// threshold (80/90/100%) that hadn't been alerted yet -- and if so, sends the push and
// marks it as already alerted (BUDGET_ALERTS_SENT) so it doesn't repeat. Called after any
// change that could move a category's spending (saving/editing/reclassifying a
// transaction) -- see the data-save-tx / data-cat-select / etc. below.
// Los umbrales que el gasto del PERÍODO EN CURSO ya cruzó y todavía no se avisaron. Es una función
// pura (no manda nada ni marca nada) para poder comprobar, con un test, que el período sobre el que
// se calcula es exactamente periodoActual() -- el mismo que ve Balance y Presupuesto.
export function umbralesPendientesDeAviso(){
  // Note: uses TODAY's period, not MONTHS[state.monthIndex] -- that one is just the period
  // currently being looked at on screen (Balance/Presupuesto might be showing a past one while a
  // change is being saved), and a budget is always about the current period.
  const month = periodoActual();
  const out = [];
  Object.keys(BUDGETS).forEach(function(catId){
    const cfg = BUDGETS[catId];
    if(!cfg || !cfg.meta || !cfg.alertas) return;
    const gastado = catMonthExpense(catId, month);
    const pct = (gastado/cfg.meta)*100;
    [80,90,100].forEach(function(umbral){
      if(!cfg.alertas[umbral] || pct<umbral) return;
      const key = catId+'|'+month+'|'+umbral;
      if(BUDGET_ALERTS_SENT[key]) return;
      out.push({catId, month, umbral, gastado, meta: cfg.meta, key});
    });
  });
  return out;
}
export function checkBudgetPushAlerts(){
  umbralesPendientesDeAviso().forEach(function(u){
    const cat = catInfo(u.catId);
    const aviso = budgetAlertText(cat.nombre, u.umbral, u.gastado, u.meta);
    const seIntento = enviarPushHogar(aviso.titulo, aviso.mensaje);
    // Only marked "already alerted" if sending was actually attempted -- if the Worker
    // isn't configured yet, this threshold crossing stays available to be alerted on the
    // day it is, instead of being lost forever.
    if(seIntento) BUDGET_ALERTS_SENT[u.key] = true;
  });
}

// El bloque de "cambiar el código", debajo del código mismo. Tres estados: el link discreto,
// la confirmación, y el aviso posterior.
//
// Por qué pide confirmación: rotar deja al Apps Script con el código viejo, y desde ese momento
// la importación automática DEJA de entrar hasta que la persona vaya a script.google.com y
// pegue el nuevo. Es la consecuencia que hay que decir antes, no después -- si no, el síntoma
// es "dejaron de aparecer mis compras" varios días más tarde, sin ninguna pista de la causa.
function rotarTokenBlock(){
  if(state.rotandoToken || state.confirmRotarToken){
    return '<div class="card" style="padding:14px 16px;margin-top:12px;border-color:var(--expense-ink);">'+
      '<div style="font-weight:700;font-size:13.5px;margin-bottom:6px;">¿Cambiar el código?</div>'+
      '<div class="muted" style="font-size:12.5px;">El código de ahora deja de servir al instante. Tu Apps Script se queda con el viejo, así que <b>las compras van a dejar de entrar solas</b> hasta que pegues el código nuevo allá. Hazlo si crees que alguien más pudo ver este código.</div>'+
      '<div style="display:flex;gap:10px;margin-top:12px;">'+
        '<button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-rotar-token-cancelar'+(state.rotandoToken?' disabled':'')+'>Cancelar</button>'+
        '<button class="save-tx-btn" style="flex:1;" data-rotar-token-confirmar'+(state.rotandoToken?' disabled':'')+'>'+
          (state.rotandoToken ? 'Cambiando…' : 'Sí, cambiarlo')+'</button>'+
      '</div>'+
    '</div>';
  }
  const error = state.rotarTokenError
    ? '<div class="file-format-hint" style="margin-top:10px;">'+state.rotarTokenError+'</div>' : '';
  if(state.tokenRotado){
    return '<div class="card" style="padding:14px 16px;margin-top:12px;border-color:var(--income-ink);">'+
      '<div style="font-weight:700;font-size:13.5px;color:var(--income-ink);margin-bottom:6px;">Código cambiado</div>'+
      '<div class="muted" style="font-size:12.5px;">Arriba está el nuevo. Cópialo y pégalo en tu Apps Script, en la línea <b>IMPORT_TOKEN</b> — hasta que lo hagas, las compras no van a entrar solas.</div>'+
    '</div>'+error;
  }
  return '<button class="budget-add-link" style="margin-top:12px;" data-rotar-token>Cambiar este código</button>'+error;
}

export function renderMenuImportarCorreo(){
  const head = menuScreenHead('Importar desde tu correo');
  if(state.emailImportLoading){
    document.getElementById('view-root').innerHTML = head+'<div class="card placeholder-card">Cargando…</div>';
    return;
  }
  if(state.emailImportError){
    document.getElementById('view-root').innerHTML = head+
      '<div class="card placeholder-card">'+ICONS.ban+'<h3>No se pudo cargar</h3><p>'+state.emailImportError+'</p>'+
      '<button class="save-tx-btn" style="margin-top:12px;" data-reload-email-import>Reintentar</button></div>';
    return;
  }
  const credBlock =
    '<div class="card" style="padding:16px;margin-bottom:14px;">'+
      '<div class="sheet-block-title" style="margin-bottom:8px;">Datos para tu Apps Script</div>'+
      '<p class="muted" style="margin-bottom:12px;">Un script de Google Apps Script (gratis, corre dentro de tu propia cuenta de Gmail) revisa cada cierto tiempo tus correos de notificación bancaria y manda cada transacción para acá. Estos dos códigos son los únicos datos que necesita — no sirven para nada más que eso.</p>'+
      '<label class="draft-label">Household ID</label>'+
      '<div style="display:flex;gap:8px;margin-bottom:12px;">'+
        '<input class="draft-input" readonly value="'+(currentHouseholdId||'')+'" style="font-size:11.5px;">'+
        '<button class="budget-edit-btn" data-copy-text="'+(currentHouseholdId||'')+'" aria-label="Copiar Household ID">'+ICONS.copy+'</button>'+
      '</div>'+
      '<label class="draft-label">Código de importación</label>'+
      '<div style="display:flex;gap:8px;">'+
        '<input class="draft-input" readonly value="'+(state.importToken||'')+'" style="font-size:11.5px;">'+
        '<button class="budget-edit-btn" data-copy-text="'+(state.importToken||'')+'" aria-label="Copiar código de importación">'+ICONS.copy+'</button>'+
      '</div>'+
      rotarTokenBlock()+
    '</div>';
  const infoBlock = '<div class="card placeholder-card">'+ICONS.checkCircle+'<h3>Se agregan solas</h3>'+
    '<p>Cuando el script encuentre una transacción nueva en tu correo, la agrega directo a tu pestaña de <b>Transacciones</b>, marcada como pendiente (sin categoría) para que la clasifiques ahí mismo — igual que cualquier otra transacción sin clasificar. Si alguna se agregó por error, ábrela y elimínala desde ahí.</p></div>';
  document.getElementById('view-root').innerHTML = head+credBlock+infoBlock;
}

export function renderMenuNotificaciones(){
  const head = menuScreenHead('Notificaciones');
  if(!notifApiSupported()){
    document.getElementById('view-root').innerHTML = head+
      '<div class="card placeholder-card">'+ICONS.ban+'<h3>No disponible en este navegador</h3>'+
      '<p>Este navegador no soporta notificaciones push. Prueba desde Chrome/Safari en tu celular, idealmente con la app instalada en tu pantalla de inicio.</p></div>';
    return;
  }
  if(state.notifLoading){
    document.getElementById('view-root').innerHTML = head+'<div class="card placeholder-card">Cargando…</div>';
    return;
  }
  const errorBlock = state.notifError ? '<div class="file-format-hint" style="margin-bottom:12px;">'+state.notifError+'</div>' : '';
  const statusBlock = '<div class="card placeholder-card">'+
    (state.notifSubscribed ? ICONS.checkCircle : ICONS.bell)+
    '<h3>'+(state.notifSubscribed ? 'Activadas en este dispositivo' : 'Notificaciones desactivadas')+'</h3>'+
    '<p>Te avisamos apenas llega una transacción nueva desde tu correo, y cuando un presupuesto de categoría cruza el 80%, 90% o 100% de su meta. Esto se activa por separado en cada celular/computador donde uses la app.</p>'+
    '<button class="save-tx-btn" style="margin-top:12px;" data-notif-toggle'+(state.notifBusy?' disabled':'')+'>'+
      (state.notifBusy ? 'Un momento…' : (state.notifSubscribed ? 'Desactivar en este dispositivo' : 'Activar en este dispositivo'))+
    '</button></div>';
  // Test button: sends a real alert and shows the Worker's response as is (unlike the
  // automatic transaction/budget alert, which is "fire and forget" and never tells you if
  // something failed along the way). Only makes sense if this device is already subscribed.
  const testBlock = !state.notifSubscribed ? '' :
    '<div class="card placeholder-card" style="margin-top:12px;">'+
      '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);" data-notif-test'+(state.notifTestBusy?' disabled':'')+'>'+
        (state.notifTestBusy ? 'Enviando…' : 'Enviar aviso de prueba')+
      '</button>'+
      (state.notifTestResult ? '<p class="platform-hint" style="margin-top:10px;">'+state.notifTestResult+'</p>' : '')+
    '</div>';
  document.getElementById('view-root').innerHTML = head+errorBlock+statusBlock+testBlock;
}

export function renderMenuView(){
  document.getElementById('header-title').textContent = 'Menú';
  if(state.menuSection==='cuenta') renderMenuCuenta();
  else if(state.menuSection==='periodo') renderMenuPeriodo();
  else if(state.menuSection==='categorias') renderMenuCategorias();
  else if(state.menuSection==='medios') renderMenuMedios();
  else if(state.menuSection==='reglas') renderMenuReglas();
  else if(state.menuSection==='exportar') renderMenuExportar();
  else if(state.menuSection==='respaldo') renderMenuRespaldo();
  else if(state.menuSection==='historial') renderMenuHistorial();
  else if(state.menuSection==='importar') renderMenuImportar();
  else if(state.menuSection==='importarcorreo') renderMenuImportarCorreo();
  else if(state.menuSection==='notificaciones') renderMenuNotificaciones();
  else if(state.menuSection==='reconciliar') renderMenuReconciliar();
  else if(state.menuSection==='demo') renderMenuDemo();
  else if(state.menuSection==='asesoria') renderMenuAsesoria();
  else renderMenuMain();
}

