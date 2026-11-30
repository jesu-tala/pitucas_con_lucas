/* ===================== PERÍODO (mes contable configurable) =====================
 * UNA sola fuente de "a qué período pertenece esta fecha". Ninguna otra parte de la app debe
 * derivar el mes por su cuenta (nada de fecha.slice(0,7), getMonth(), etc.): todo pasa por acá.
 *
 * Por qué existe: la tarjeta factura del 20 al 19 y el sueldo llega a fin de mes, así que el mes
 * calendario no calza con lo que de verdad se gastó y se pagó. `diaInicioPeriodo` (1-28, por
 * defecto 1) dice en qué día del mes parte el período.
 *
 * El período se NOMBRA por el mes en que TERMINA. Con inicio 20, "2026-12" = 20 nov – 19 dic 2026.
 * Con inicio 1 (el valor por defecto) el período ES el mes calendario: mismo resultado que antes
 * de existir esto, así que nada cambia hasta que alguien configure otro día.
 *
 * Regla: si diaInicio > 1 y el día de la fecha es >= diaInicio, el período es el mes SIGUIENTE;
 * si no, es el mismo mes.
 *
 * El período NUNCA se guarda en una transacción: se calcula siempre desde la fecha. Por eso
 * cambiar el día de inicio recalcula todo solo, sin tocar ningún dato guardado.
 *
 * Este archivo es una hoja del grafo de imports a propósito (no importa nada de state/helpers/
 * views): así lo puede usar cualquiera sin crear ciclos. Las fechas se manejan como texto
 * "YYYY-MM-DD" y aritmética pura (Date.UTC solo para sumar días), nunca con toISOString():
 * Chile es UTC-3, y una compra del 19 a las 22:00 pasaría a ser del 20 si la fecha se sacara
 * en UTC -- caería en el período equivocado.
 */

// Tipo "marcado": un string cualquiera NO es un Periodo. Solo lo fabrican las funciones de este
// archivo, así el compilador atrapa si alguien mezcla un mes calendario ("2026-11" sacado a mano
// de una fecha) donde se esperaba un período.
export type Periodo = string & { __periodo: true };

export const DIA_INICIO_MIN = 1;
export const DIA_INICIO_MAX = 28;   // hasta el 28 para que todos los meses tengan ese día

/* ---------- el ajuste ---------- */
let diaInicioPeriodo = 1;
export function getDiaInicioPeriodo(): number { return diaInicioPeriodo; }
// Devuelve el valor que quedó (ya saneado). Cualquier cosa que no sea un entero 1-28 vuelve a 1:
// un día inválido nunca debe llegar a un cálculo de fechas.
export function normalizarDiaInicio(v: any): number {
  const n = typeof v === 'number' ? v : parseInt(String(v==null ? '' : v).replace(/[^\d]/g,''), 10);
  return Number.isInteger(n) && n >= DIA_INICIO_MIN && n <= DIA_INICIO_MAX ? n : 1;
}
export function setDiaInicioPeriodo(v: any): number {
  diaInicioPeriodo = normalizarDiaInicio(v);
  return diaInicioPeriodo;
}

/* ---------- categorías que se imputan al mes de llegada ----------
 * Una categoría con `imputaAlMesDeLlegada` (el sueldo, normalmente) usa el MES CALENDARIO de su
 * fecha en vez de la regla del día de inicio: el sueldo del 30 nov paga el período que cerró el
 * 19 nov, así que cae en "2026-11" aunque por fecha caería en "2026-12".
 * Se le pasa la MISMA referencia de CATEGORIES (que se muta en el lugar, nunca se reasigna). */
let categoriasFuente: Record<string, { imputaAlMesDeLlegada?: boolean }> = {};
export function setCategoriasParaPeriodo(c: Record<string, { imputaAlMesDeLlegada?: boolean }>){ categoriasFuente = c; }

type CategoriaArg = string | { imputaAlMesDeLlegada?: boolean } | null | undefined;
function imputaAlMes(c: CategoriaArg): boolean {
  if(!c) return false;
  if(typeof c === 'string') return !!(categoriasFuente[c] && categoriasFuente[c].imputaAlMesDeLlegada);
  return !!c.imputaAlMesDeLlegada;
}

/* ---------- aritmética de fechas, sin zona horaria ---------- */
function pad2(n: number): string { return n < 10 ? '0'+n : String(n); }
function claveDe(y: number, m: number): Periodo { return (y+'-'+pad2(m)) as Periodo; }
function sumarMeses(y: number, m: number, n: number): [number, number] {
  const total = y*12 + (m-1) + n;
  return [Math.floor(total/12), (total%12)+1];
}
function ultimoDiaDelMes(y: number, m: number): number { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
function parseISO(fecha: string): [number, number, number] | null {
  const r = /^(\d{4})-(\d{2})-(\d{2})/.exec(fecha || '');
  if(!r) return null;
  const y = +r[1], m = +r[2], d = +r[3];
  return m >= 1 && m <= 12 && d >= 1 && d <= 31 ? [y, m, d] : null;
}
function isoDe(y: number, m: number, d: number): string { return y+'-'+pad2(m)+'-'+pad2(d); }

// La fecha de HOY en hora LOCAL del dispositivo, como "YYYY-MM-DD". Es la única forma correcta de
// sacar "hoy": toISOString() da la fecha en UTC, y de noche en Chile ya es "mañana".
export function fechaLocalISO(d: Date = new Date()): string {
  return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());
}
export function sumarDias(fecha: string, n: number): string {
  const p = parseISO(fecha);
  if(!p) return fecha;
  const d = new Date(Date.UTC(p[0], p[1]-1, p[2] + n));
  return isoDe(d.getUTCFullYear(), d.getUTCMonth()+1, d.getUTCDate());
}
export function diasEntre(desde: string, hasta: string): number {
  const a = parseISO(desde), b = parseISO(hasta);
  if(!a || !b) return 0;
  return Math.round((Date.UTC(b[0], b[1]-1, b[2]) - Date.UTC(a[0], a[1]-1, a[2])) / 86400000);
}

/* ---------- la función central ---------- */
export function periodoDe(fecha: string, categoria?: CategoriaArg): Periodo {
  const p = parseISO(fecha);
  // Una fecha mal formada nunca debería llegar acá; si llega, se comporta como siempre lo hizo
  // la app (los primeros 7 caracteres) en vez de tirar una excepción en medio de un render.
  if(!p) return String(fecha||'').slice(0,7) as Periodo;
  const [y, m, d] = p;
  if(diaInicioPeriodo > 1 && d >= diaInicioPeriodo && !imputaAlMes(categoria)){
    const [ny, nm] = sumarMeses(y, m, 1);
    return claveDe(ny, nm);
  }
  return claveDe(y, m);
}

// Período de una transacción. Una transacción puede repartirse en varias categorías; usa el mes
// de llegada solo si TODAS sus categorías lo piden (un sueldo puro). Si mezcla una que lo pide con
// una que no, manda la regla normal: el período de una transacción tiene que ser UNO solo para
// que cada peso se cuente en un único lugar.
export function periodoDeTx(t: { fecha: string; categorias?: { cat: string }[] }): Periodo {
  const cats = t.categorias || [];
  const imputa = cats.length > 0 && cats.every(c => imputaAlMes(c.cat));
  return periodoDe(t.fecha, imputa ? { imputaAlMesDeLlegada: true } : undefined);
}

export function periodoActual(): Periodo { return periodoDe(fechaLocalISO()); }

/* ---------- rango de un período ---------- */
export function rangoDePeriodo(clave: string): { desde: string; hasta: string } {
  const y = parseInt(clave.slice(0,4), 10), m = parseInt(clave.slice(5,7), 10);
  const dia = diaInicioPeriodo;
  if(dia <= 1){
    return { desde: isoDe(y, m, 1), hasta: isoDe(y, m, ultimoDiaDelMes(y, m)) };
  }
  const [py, pm] = sumarMeses(y, m, -1);
  return { desde: isoDe(py, pm, dia), hasta: isoDe(y, m, dia-1) };
}

// Suma n períodos a una clave (n puede ser negativo).
export function sumarPeriodos(clave: string, n: number): Periodo {
  const y = parseInt(clave.slice(0,4), 10), m = parseInt(clave.slice(5,7), 10);
  const [ny, nm] = sumarMeses(y, m, n);
  return claveDe(ny, nm);
}

// Los 12 períodos de un año: "YYYY-01" ... "YYYY-12". Con inicio 20, el año YYYY va del 20 dic
// del año anterior al 19 dic de YYYY, porque cada período se nombra por el mes en que termina.
export function periodosDelAnio(year: string | number): Periodo[] {
  const out: Periodo[] = [];
  for(let m = 1; m <= 12; m++) out.push(claveDe(Number(year), m));
  return out;
}

// El año al que pertenece una fecha: el año de su PERÍODO (no el año calendario).
export function anioDePeriodoDe(fecha: string, categoria?: CategoriaArg): string {
  return periodoDe(fecha, categoria).slice(0,4);
}

/* ---------- textos ---------- */
const MES_CORTO = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
// "20 nov"
export function fechaCorta(fecha: string): string {
  const p = parseISO(fecha);
  return p ? p[2]+' '+MES_CORTO[p[1]-1] : fecha;
}
// "20 nov – 19 dic". Vacío cuando el período es el mes calendario (inicio 1): ahí el rango no
// aporta nada y el selector se ve igual que siempre.
export function etiquetaRango(clave: string): string {
  if(diaInicioPeriodo <= 1) return '';
  const r = rangoDePeriodo(clave);
  return fechaCorta(r.desde)+' – '+fechaCorta(r.hasta);
}

// "20 dic 2025 – 19 dic 2026": el año de períodos completo. Vacío con inicio 1.
export function etiquetaRangoAnio(year: string | number): string {
  if(diaInicioPeriodo <= 1) return '';
  const d = rangoDePeriodo(year+'-01').desde, h = rangoDePeriodo(year+'-12').hasta;
  return fechaCorta(d)+' '+d.slice(0,4)+' – '+fechaCorta(h)+' '+h.slice(0,4);
}

// Dónde va hoy dentro del período en curso: "día 12 de 30". Se cuenta desde 1.
export function diaDelPeriodo(hoy: string = fechaLocalISO()): { dia: number; total: number; periodo: Periodo } {
  const periodo = periodoDe(hoy);
  const r = rangoDePeriodo(periodo);
  return { dia: diasEntre(r.desde, hoy) + 1, total: diasEntre(r.desde, r.hasta) + 1, periodo };
}
// Cuándo parte el período siguiente (el presupuesto se reinicia ese día) y cuántos días faltan.
export function proximoReinicio(hoy: string = fechaLocalISO()): { fecha: string; quedan: number } {
  const r = rangoDePeriodo(periodoDe(hoy));
  const fecha = sumarDias(r.hasta, 1);
  return { fecha, quedan: diasEntre(hoy, fecha) };
}
