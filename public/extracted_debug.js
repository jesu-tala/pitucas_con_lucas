(() => {
  var __defProp = Object.defineProperty;
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

  // src/esc.ts
  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  __name(esc, "esc");

  // src/icons.ts
  var ICONS = {
    transacciones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    resumen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 3.2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="18" cy="6" r="1.6" fill="currentColor" stroke="none"/><circle cx="6" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="6" cy="18" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="18" r="1.6" fill="currentColor" stroke="none"/><circle cx="18" cy="18" r="1.6" fill="currentColor" stroke="none"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4h2l1.6 11.2A2 2 0 0 0 9.1 17H18a2 2 0 0 0 2-1.6L21.5 8H6"/><circle cx="10" cy="21" r="1.3" fill="currentColor" stroke="none"/><circle cx="18" cy="21" r="1.3" fill="currentColor" stroke="none"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16V11.5L6 6h12l2 5.5V16"/><path d="M4 16h16v2.5a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1V17h-9v1.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V16Z"/><circle cx="7.5" cy="13" r="1.1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13" r="1.1" fill="currentColor" stroke="none"/></svg>',
    utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v6.5a2 2 0 1 0 4 0V3M9 9.5V21"/><path d="M16.5 3c-1.5 1.4-2 3.2-2 5.2 0 1.7 1 2.8 2 3.3V21"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9"/><path d="M10 20v-5h4v5"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 5v14M16 5v14M3.5 9.5h4M16.5 9.5h4M3.5 14.5h4M16.5 14.5h4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.6-9.3C1 7.4 3 4.5 6.2 4.5c2 0 3.4 1.1 5.8 3.7 2.4-2.6 3.8-3.7 5.8-3.7 3.2 0 5.2 2.9 3.8 6.2C19.5 15.4 12 20 12 20Z"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 13.6-5.7L20 8.5M20 8.5V4M20 8.5h-4.5M20 12a8 8 0 0 1-13.6 5.7L4 15.5M4 15.5V20M4 15.5h4.5"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5c5 2 13 2 18 0"/></svg>',
    laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="5" width="15" height="10" rx="1.5"/><path d="M2.5 19.5h19"/></svg>',
    plusCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
    trending: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 17 10 10.5l4 4L20.5 7"/><path d="M15 7h5.5v5.5"/></svg>',
    bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 9.5 12 4l8.5 5.5"/><path d="M5 9.5v8.5M9.5 9.5v8.5M14.5 9.5v8.5M19 9.5v8.5M3 19h18"/></svg>',
    coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.3 15.2c.4.9 1.4 1.4 2.7 1.4 1.7 0 2.8-.8 2.8-2 0-3-5.5-1.5-5.5-4.4 0-1.2 1.1-2 2.7-2 1.3 0 2.3.5 2.7 1.4"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M3 9.5h18"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>',
    lockSmall: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2a4 4 0 0 0-4 4v3H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V6a4 4 0 0 0-4-4Zm-2 4a2 2 0 1 1 4 0v3h-4Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 7"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.6 2.6L16.5 9"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M2.8 19c.6-3 2.9-5 6.2-5s5.6 2 6.2 5"/><circle cx="17" cy="8.5" r="2.4"/><path d="M15.8 6.3A2.6 2.6 0 0 1 20.8 8c0 1.6-1.2 2.7-2.6 3.2"/><path d="M16.2 14.3c2.4.4 4 2 4.6 4.7"/></svg>',
    ban: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 .9h8a1 1 0 0 0 1-.9L18 7"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12h5l1.8 3h3.4l1.8-3h5"/><path d="M5.5 5h13l2 7v6a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 3.5 18v-6Z"/></svg>',
    tags: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8v8M12 8v8M15.5 8v8"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20.5 20.5 16 16"/></svg>',
    filterFunnel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6.2 7.2v5.3L10.2 20v-7.8Z"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 4.5 19.5 8.5 8 20H4v-4Z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v3.5M16 3v3.5"/></svg>',
    question: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.7 2.7 0 1 1 3.9 2.4c-.9.5-1.2.9-1.2 1.8"/><circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 3 8l9 4.5 9-4.5-9-4.5Z"/><path d="M3 12.5 12 17l9-4.5M3 16.5 12 21l9-4.5"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5a1.5 1.5 0 0 1 1.5-1.5h1.8l1-2h7.4l1 2h1.8A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z"/><circle cx="12" cy="13" r="3.3"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="8.5" cy="9.5" r="1.6" fill="currentColor" stroke="none"/><path d="M4 16.5l5-5 3.5 3.5L16 11l4.5 5.5"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="6" r="2.3"/><circle cx="6" cy="12" r="2.3"/><circle cx="18" cy="18" r="2.3"/><path d="M8 10.8 16 6.9M8 13.2l8 3.9"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10.5a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.2H4c.5-.7 2-2.2 2-6.2Z"/><path d="M9.5 19a2.6 2.6 0 0 0 5 0"/></svg>'
  };
  function icon(name, cls) {
    return '<span class="icon-wrap' + (cls ? " " + cls : "") + '">' + ICONS[name] + "</span>";
  }
  __name(icon, "icon");
  function catIconMarkup(name) {
    return ICONS[name] !== void 0 ? ICONS[name] : '<span class="emoji-icon">' + esc(name) + "</span>";
  }
  __name(catIconMarkup, "catIconMarkup");

  // src/periodo.ts
  var DIA_INICIO_MIN = 1;
  var DIA_INICIO_MAX = 28;
  var diaInicioPeriodo = 1;
  function getDiaInicioPeriodo() {
    return diaInicioPeriodo;
  }
  __name(getDiaInicioPeriodo, "getDiaInicioPeriodo");
  function normalizarDiaInicio(v) {
    const n = typeof v === "number" ? v : parseInt(String(v == null ? "" : v).replace(/[^\d]/g, ""), 10);
    return Number.isInteger(n) && n >= DIA_INICIO_MIN && n <= DIA_INICIO_MAX ? n : 1;
  }
  __name(normalizarDiaInicio, "normalizarDiaInicio");
  function setDiaInicioPeriodo(v) {
    diaInicioPeriodo = normalizarDiaInicio(v);
    return diaInicioPeriodo;
  }
  __name(setDiaInicioPeriodo, "setDiaInicioPeriodo");
  var categoriasFuente = {};
  function setCategoriasParaPeriodo(c) {
    categoriasFuente = c;
  }
  __name(setCategoriasParaPeriodo, "setCategoriasParaPeriodo");
  function imputaAlMes(c) {
    if (!c) return false;
    if (typeof c === "string") return !!(categoriasFuente[c] && categoriasFuente[c].imputaAlMesDeLlegada);
    return !!c.imputaAlMesDeLlegada;
  }
  __name(imputaAlMes, "imputaAlMes");
  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }
  __name(pad2, "pad2");
  function claveDe(y, m) {
    return y + "-" + pad2(m);
  }
  __name(claveDe, "claveDe");
  function sumarMeses(y, m, n) {
    const total = y * 12 + (m - 1) + n;
    return [Math.floor(total / 12), total % 12 + 1];
  }
  __name(sumarMeses, "sumarMeses");
  function ultimoDiaDelMes(y, m) {
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
  }
  __name(ultimoDiaDelMes, "ultimoDiaDelMes");
  function parseISO(fecha) {
    const r = /^(\d{4})-(\d{2})-(\d{2})/.exec(fecha || "");
    if (!r) return null;
    const y = +r[1], m = +r[2], d = +r[3];
    return m >= 1 && m <= 12 && d >= 1 && d <= 31 ? [y, m, d] : null;
  }
  __name(parseISO, "parseISO");
  function isoDe(y, m, d) {
    return y + "-" + pad2(m) + "-" + pad2(d);
  }
  __name(isoDe, "isoDe");
  function fechaLocalISO(d = /* @__PURE__ */ new Date()) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  __name(fechaLocalISO, "fechaLocalISO");
  function sumarDias(fecha, n) {
    const p = parseISO(fecha);
    if (!p) return fecha;
    const d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
    return isoDe(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
  }
  __name(sumarDias, "sumarDias");
  function diasEntre(desde, hasta) {
    const a = parseISO(desde), b = parseISO(hasta);
    if (!a || !b) return 0;
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 864e5);
  }
  __name(diasEntre, "diasEntre");
  function periodoDe(fecha, categoria) {
    const p = parseISO(fecha);
    if (!p) return String(fecha || "").slice(0, 7);
    const [y, m, d] = p;
    if (diaInicioPeriodo > 1 && d >= diaInicioPeriodo && !imputaAlMes(categoria)) {
      const [ny, nm] = sumarMeses(y, m, 1);
      return claveDe(ny, nm);
    }
    return claveDe(y, m);
  }
  __name(periodoDe, "periodoDe");
  function periodoDeTx(t) {
    const cats = t.categorias || [];
    const imputa = cats.length > 0 && cats.every((c) => imputaAlMes(c.cat));
    return periodoDe(t.fecha, imputa ? { imputaAlMesDeLlegada: true } : void 0);
  }
  __name(periodoDeTx, "periodoDeTx");
  function periodoActual() {
    return periodoDe(fechaLocalISO());
  }
  __name(periodoActual, "periodoActual");
  function rangoDePeriodo(clave) {
    const y = parseInt(clave.slice(0, 4), 10), m = parseInt(clave.slice(5, 7), 10);
    const dia = diaInicioPeriodo;
    if (dia <= 1) {
      return { desde: isoDe(y, m, 1), hasta: isoDe(y, m, ultimoDiaDelMes(y, m)) };
    }
    const [py, pm] = sumarMeses(y, m, -1);
    return { desde: isoDe(py, pm, dia), hasta: isoDe(y, m, dia - 1) };
  }
  __name(rangoDePeriodo, "rangoDePeriodo");
  function sumarPeriodos(clave, n) {
    const y = parseInt(clave.slice(0, 4), 10), m = parseInt(clave.slice(5, 7), 10);
    const [ny, nm] = sumarMeses(y, m, n);
    return claveDe(ny, nm);
  }
  __name(sumarPeriodos, "sumarPeriodos");
  function periodosDelAnio(year) {
    const out = [];
    for (let m = 1; m <= 12; m++) out.push(claveDe(Number(year), m));
    return out;
  }
  __name(periodosDelAnio, "periodosDelAnio");
  function anioDePeriodoDe(fecha, categoria) {
    return periodoDe(fecha, categoria).slice(0, 4);
  }
  __name(anioDePeriodoDe, "anioDePeriodoDe");
  var MES_CORTO = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  function fechaCorta(fecha) {
    const p = parseISO(fecha);
    return p ? p[2] + " " + MES_CORTO[p[1] - 1] : fecha;
  }
  __name(fechaCorta, "fechaCorta");
  function etiquetaRango(clave) {
    if (diaInicioPeriodo <= 1) return "";
    const r = rangoDePeriodo(clave);
    return fechaCorta(r.desde) + " \u2013 " + fechaCorta(r.hasta);
  }
  __name(etiquetaRango, "etiquetaRango");
  function etiquetaRangoAnio(year) {
    if (diaInicioPeriodo <= 1) return "";
    const d = rangoDePeriodo(year + "-01").desde, h = rangoDePeriodo(year + "-12").hasta;
    return fechaCorta(d) + " " + d.slice(0, 4) + " \u2013 " + fechaCorta(h) + " " + h.slice(0, 4);
  }
  __name(etiquetaRangoAnio, "etiquetaRangoAnio");
  function diaDelPeriodo(hoy = fechaLocalISO()) {
    const periodo = periodoDe(hoy);
    const r = rangoDePeriodo(periodo);
    return { dia: diasEntre(r.desde, hoy) + 1, total: diasEntre(r.desde, r.hasta) + 1, periodo };
  }
  __name(diaDelPeriodo, "diaDelPeriodo");
  function proximoReinicio(hoy = fechaLocalISO()) {
    const r = rangoDePeriodo(periodoDe(hoy));
    const fecha = sumarDias(r.hasta, 1);
    return { fecha, quedan: diasEntre(hoy, fecha) };
  }
  __name(proximoReinicio, "proximoReinicio");

  // src/helpers.ts
  function txsOfMonth(m) {
    return TRANSACTIONS.filter((t) => periodoDeTx(t) === m);
  }
  __name(txsOfMonth, "txsOfMonth");
  var FILTRO_APORTE_FIJO = "__aporte_fijo";
  function platformIdForInvestmentCat(catId) {
    if (!catId) return null;
    const goal = INVESTMENT_GOALS.find((g) => g.id === catId);
    if (goal) return goal.plataformaId;
    const SUF = "__general";
    return String(catId).slice(-SUF.length) === SUF ? String(catId).slice(0, -SUF.length) : null;
  }
  __name(platformIdForInvestmentCat, "platformIdForInvestmentCat");
  function esPlataformaContable(platId) {
    const cat = CATEGORIES[platId];
    return !!cat && cat.tipo === "inversion" && !(PLATFORM_DATA[platId] && PLATFORM_DATA[platId].archivada);
  }
  __name(esPlataformaContable, "esPlataformaContable");
  function metasContables() {
    return INVESTMENT_GOALS.filter((m) => esPlataformaContable(m.plataformaId));
  }
  __name(metasContables, "metasContables");
  function catDeInversionCuenta(catId) {
    const plat = platformIdForInvestmentCat(catId);
    return !!plat && esPlataformaContable(plat);
  }
  __name(catDeInversionCuenta, "catDeInversionCuenta");
  function catInfo(id) {
    if (id === FILTRO_APORTE_FIJO) return { nombre: "Aportes a metas con aporte fijo", tipo: "inversion", colorHue: 265, icon: "trending" };
    if (CATEGORIES[id]) return CATEGORIES[id];
    const goal = INVESTMENT_GOALS.find((m) => m.id === id);
    if (goal) {
      const plat = CATEGORIES[goal.plataformaId] || { colorHue: 265, icon: "trending" };
      return { nombre: goal.nombre, tipo: "inversion", colorHue: plat.colorHue, icon: plat.icon, plataformaId: goal.plataformaId, goalId: goal.id };
    }
    if (typeof id === "string" && id.endsWith("__general")) {
      const platId = id.slice(0, -"__general".length);
      const plat = CATEGORIES[platId];
      if (plat) return { nombre: plat.nombre + " \xB7 General", tipo: "inversion", colorHue: plat.colorHue, icon: plat.icon, plataformaId: platId, general: true };
    }
    return { nombre: "Sin categor\xEDa", colorHue: 265, icon: "more", tipo: "gasto", sinResolver: true };
  }
  __name(catInfo, "catInfo");
  function categoryFilterMatches(catId, filterId) {
    if (filterId === SIN_CATEGORIA_ID) return !catResuelve(catId);
    if (catId === filterId) return true;
    if (filterId === FILTRO_APORTE_FIJO) {
      const goal = INVESTMENT_GOALS.find((m) => m.id === catId);
      return !!goal && goal.aporteMensualMeta != null && catDeInversionCuenta(catId);
    }
    if (CATEGORIES[filterId] && CATEGORIES[filterId].tipo === "inversion") {
      if (catId === filterId + "__general") return true;
      const goal = INVESTMENT_GOALS.find((m) => m.id === catId);
      if (goal && goal.plataformaId === filterId) return true;
    }
    return false;
  }
  __name(categoryFilterMatches, "categoryFilterMatches");
  function lastSalaryTx() {
    const candidates = TRANSACTIONS.filter((t) => t.categorias.some((c) => c.cat === "sueldo")).slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
    return candidates[0] || null;
  }
  __name(lastSalaryTx, "lastSalaryTx");
  function sueldoEsperadoPara(periodo) {
    const imputadas = Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === "ingreso" && CATEGORIES[k].imputaAlMesDeLlegada);
    if (!imputadas.length) return null;
    const hoyP = periodoActual();
    if (periodo !== hoyP && periodo !== sumarPeriodos(hoyP, -1)) return null;
    const ya = txsOfMonth(periodo).some((t) => t.tipo === "ingreso" && t.estado !== "no_es_gasto" && t.categorias.some((c) => imputadas.includes(c.cat)));
    if (ya) return null;
    const ultimo = TRANSACTIONS.filter((t) => t.tipo === "ingreso" && t.categorias.some((c) => imputadas.includes(c.cat))).sort((a, b) => b.fecha.localeCompare(a.fecha))[0];
    if (!ultimo) return null;
    const dia = parseInt(ultimo.fecha.slice(8, 10), 10);
    const y = parseInt(periodo.slice(0, 4), 10), m = parseInt(periodo.slice(5, 7), 10);
    const ultimoDiaMes = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const fecha = y + "-" + String(m).padStart(2, "0") + "-" + String(Math.min(dia, ultimoDiaMes)).padStart(2, "0");
    if (periodo !== hoyP && fecha < todayISO()) return null;
    return fecha;
  }
  __name(sueldoEsperadoPara, "sueldoEsperadoPara");
  function currentMonthHasSalary() {
    return txsOfMonth(periodoDe(todayISO(), "sueldo")).some((t) => t.categorias.some((c) => c.cat === "sueldo"));
  }
  __name(currentMonthHasSalary, "currentMonthHasSalary");
  var GOAL_TERM = {
    corto: { label: "Corto", color: "sky" },
    medio: { label: "Medio", color: "sage" },
    largo: { label: "Largo", color: "lavender" }
  };
  function termChip(plazo) {
    if (!plazo || !GOAL_TERM[plazo]) return "";
    const p = GOAL_TERM[plazo];
    return '<span class="plazo-chip" style="background:var(--cat-' + p.color + "-fill);color:var(--cat-" + p.color + '-ink);">' + p.label + "</span>";
  }
  __name(termChip, "termChip");
  function paymentMethodInfo(id) {
    return PAYMENT_METHODS[id] || { nombre: "Medio desconocido", corto: "Sin medio", icon: "card" };
  }
  __name(paymentMethodInfo, "paymentMethodInfo");
  function paymentMethodTagIcon(medio) {
    if (medio.icon === "card") return "\u{1F4B3}";
    if (medio.icon === "cash") return "\u{1F4B0}";
    return "";
  }
  __name(paymentMethodTagIcon, "paymentMethodTagIcon");
  function catTotalAmount(t) {
    return t.categorias.reduce((s, c) => s + c.monto, 0);
  }
  __name(catTotalAmount, "catTotalAmount");
  function pendingEffectiveAmount(p) {
    const estado = receivableEstado(p);
    if (estado === "saldado") return receivableAssignedTotal(p);
    if (estado === "parcial" && p.tipo === "reembolso") return receivableAssignedTotal(p);
    return p.monto != null ? p.monto : 0;
  }
  __name(pendingEffectiveAmount, "pendingEffectiveAmount");
  function receivableTotal(t) {
    return t.porCobrar.reduce((s, p) => s + pendingEffectiveAmount(p), 0);
  }
  __name(receivableTotal, "receivableTotal");
  function receivableAssignedTotal(p) {
    if (p.asignaciones && p.asignaciones.length) return p.asignaciones.reduce((s, a) => s + (a.monto || 0), 0);
    if (p.pagado && p.linkedTxId) return p.montoRecibido != null ? p.montoRecibido : p.monto || 0;
    return 0;
  }
  __name(receivableAssignedTotal, "receivableAssignedTotal");
  function receivableEstado(p) {
    const asignado = receivableAssignedTotal(p);
    if (asignado <= 0) return "pendiente";
    const monto = p.monto;
    if (monto == null || monto <= 0) return "saldado";
    return asignado < monto ? "parcial" : "saldado";
  }
  __name(receivableEstado, "receivableEstado");
  function syncPagadoFromAsignaciones(p) {
    p.pagado = receivableEstado(p) === "saldado";
    p.montoRecibido = receivableAssignedTotal(p);
  }
  __name(syncPagadoFromAsignaciones, "syncPagadoFromAsignaciones");
  function confirmarSiEstabaPendiente(incomeTx) {
    if (incomeTx && incomeTx.estado === "pendiente") incomeTx.estado = "confirmado";
  }
  __name(confirmarSiEstabaPendiente, "confirmarSiEstabaPendiente");
  function assignIncomeToReceivable(expenseTxId, idx, incomeTxId, monto) {
    const expenseTx = getTx(expenseTxId), incomeTx = getTx(incomeTxId);
    if (!expenseTx || !incomeTx || !expenseTx.porCobrar[idx]) return false;
    const p = expenseTx.porCobrar[idx];
    const amt = Math.round(monto || 0);
    if (amt <= 0) return false;
    if (!p.asignaciones) p.asignaciones = [];
    const existing = p.asignaciones.find((a) => a.incomeTxId === incomeTxId);
    if (existing) existing.monto += amt;
    else p.asignaciones.push({ incomeTxId, monto: amt });
    confirmarSiEstabaPendiente(incomeTx);
    syncPagadoFromAsignaciones(p);
    return true;
  }
  __name(assignIncomeToReceivable, "assignIncomeToReceivable");
  function volverAPendienteSiQuedoSinNada(incomeTxId) {
    const incomeTx = getTx(incomeTxId);
    if (!incomeTx || incomeTx.estado !== "confirmado") return;
    if (receivablesLinkedFrom(incomeTxId).length) return;
    if ((incomeTx.categorias || []).length) return;
    if (incomeTx.naturalezaEntrada) return;
    incomeTx.estado = "pendiente";
  }
  __name(volverAPendienteSiQuedoSinNada, "volverAPendienteSiQuedoSinNada");
  function removeIncomeAssignment(expenseTxId, idx, incomeTxId) {
    const expenseTx = getTx(expenseTxId);
    if (!expenseTx || !expenseTx.porCobrar[idx]) return false;
    const p = expenseTx.porCobrar[idx];
    if (p.asignaciones && p.asignaciones.length) {
      const before = p.asignaciones.length;
      p.asignaciones = p.asignaciones.filter((a) => a.incomeTxId !== incomeTxId);
      if (p.asignaciones.length === before) return false;
      syncPagadoFromAsignaciones(p);
      volverAPendienteSiQuedoSinNada(incomeTxId);
      return true;
    }
    if (p.linkedTxId === incomeTxId) {
      p.pagado = false;
      p.montoRecibido = null;
      p.linkedTxId = null;
      volverAPendienteSiQuedoSinNada(incomeTxId);
      return true;
    }
    return false;
  }
  __name(removeIncomeAssignment, "removeIncomeAssignment");
  function receivablesLinkedFrom(incomeTxId) {
    const out = [];
    TRANSACTIONS.forEach((t) => {
      (t.porCobrar || []).forEach((p, idx) => {
        if (p.asignaciones && p.asignaciones.length) {
          const a = p.asignaciones.find((x) => x.incomeTxId === incomeTxId);
          if (a) out.push({ expenseTxId: t.id, idx, comercio: t.comercio, persona: p.persona, tipo: p.tipo || "persona", montoAsignado: a.monto });
        } else if (p.linkedTxId === incomeTxId) {
          out.push({ expenseTxId: t.id, idx, comercio: t.comercio, persona: p.persona, tipo: p.tipo || "persona", montoAsignado: p.montoRecibido != null ? p.montoRecibido : p.monto || 0 });
        }
      });
    });
    return out;
  }
  __name(receivablesLinkedFrom, "receivablesLinkedFrom");
  function incomeAssignedTotal(incomeTxId) {
    return receivablesLinkedFrom(incomeTxId).reduce((s, l) => s + l.montoAsignado, 0);
  }
  __name(incomeAssignedTotal, "incomeAssignedTotal");
  var SIN_CATEGORIA_ID = "__sin_categoria";
  function catBucketId(catId) {
    return catResuelve(catId) ? catId : SIN_CATEGORIA_ID;
  }
  __name(catBucketId, "catBucketId");
  function catResuelve(catId) {
    return !catInfo(catId).sinResolver;
  }
  __name(catResuelve, "catResuelve");
  function netExpenseTx(t) {
    if (t.tipo !== "gasto") return catTotalAmount(t);
    const deboRow = (t.porCobrar || []).find((p) => p.tipo === "persona" && p.direccion === "debo");
    if (deboRow) return Math.max(deboRow.monto || 0, 0);
    const personSplits = (t.porCobrar || []).filter((p) => p.tipo === "persona").reduce((s, p) => s + (p.monto || 0), 0);
    const reembolsos = (t.porCobrar || []).filter((p) => p.tipo === "reembolso").reduce((s, p) => s + pendingEffectiveAmount(p), 0);
    return Math.max(catTotalAmount(t) - personSplits - reembolsos, 0);
  }
  __name(netExpenseTx, "netExpenseTx");
  function netExpenseFactor(t) {
    const gross = catTotalAmount(t);
    return gross > 0 ? netExpenseTx(t) / gross : 1;
  }
  __name(netExpenseFactor, "netExpenseFactor");
  function catNetAmount(t, c) {
    if (t.tipo !== "gasto") return c.monto;
    return c.monto * netExpenseFactor(t);
  }
  __name(catNetAmount, "catNetAmount");
  function reimbursementExcess(t) {
    if (t.tipo !== "gasto") return 0;
    const personSplits = (t.porCobrar || []).filter((p) => p.tipo === "persona").reduce((s, p) => s + (p.monto || 0), 0);
    const disponibleParaReembolso = Math.max(catTotalAmount(t) - personSplits, 0);
    const reembolsos = (t.porCobrar || []).filter((p) => p.tipo === "reembolso").reduce((s, p) => s + pendingEffectiveAmount(p), 0);
    return Math.max(reembolsos - disponibleParaReembolso, 0);
  }
  __name(reimbursementExcess, "reimbursementExcess");
  function netIncomeTx(t) {
    if (t.tipo !== "ingreso") return catTotalAmount(t);
    const links = receivablesLinkedFrom(t.id);
    if (!links.length) return catTotalAmount(t);
    const gastoIds = Array.from(new Set(links.map((l) => l.expenseTxId)));
    let cuentaComoIngreso = 0;
    gastoIds.forEach((expenseTxId) => {
      const expenseTx = getTx(expenseTxId);
      if (!expenseTx) return;
      const gastoLinks = links.filter((l) => l.expenseTxId === expenseTxId);
      const exceso = reimbursementExcess(expenseTx);
      if (exceso <= 0) return;
      const totalAportadoAlGasto = (expenseTx.porCobrar || []).filter((p) => p.tipo === "reembolso").reduce((s, p) => s + receivableAssignedTotal(p), 0);
      const aportadoPorEsteDeposito = gastoLinks.reduce((s, l) => {
        const p = expenseTx.porCobrar[l.idx];
        return p && p.tipo === "reembolso" ? s + l.montoAsignado : s;
      }, 0);
      if (totalAportadoAlGasto > 0) cuentaComoIngreso += exceso * (aportadoPorEsteDeposito / totalAportadoAlGasto);
    });
    return Math.round(cuentaComoIngreso);
  }
  __name(netIncomeTx, "netIncomeTx");
  function netIncomeFactor(t) {
    const gross = catTotalAmount(t);
    return gross > 0 ? netIncomeTx(t) / gross : 1;
  }
  __name(netIncomeFactor, "netIncomeFactor");
  function incomeNatureOf(t) {
    const links = receivablesLinkedFrom(t.id);
    if (links.length) {
      const tipos = new Set(links.map((l) => l.tipo));
      if (tipos.has("reembolso")) return "reembolso";
      if (tipos.has("persona")) return "cobro";
    }
    if (t.naturalezaEntrada) return t.naturalezaEntrada;
    if (t.categorias.some((c) => c.cat === "sueldo" || c.cat === "pololos_extra")) return "ingreso";
    return "por_clasificar";
  }
  __name(incomeNatureOf, "incomeNatureOf");
  function incomeNatureAmount(t) {
    const nature = incomeNatureOf(t);
    if (nature === "reembolso") return netIncomeTx(t);
    return t.monto;
  }
  __name(incomeNatureAmount, "incomeNatureAmount");
  function aggregatedTxAmount(t) {
    if (t.tipo === "gasto") return netExpenseTx(t);
    if (t.tipo === "ingreso") return netIncomeTx(t);
    return catTotalAmount(t);
  }
  __name(aggregatedTxAmount, "aggregatedTxAmount");
  function allPendingReceivables() {
    const out = [];
    TRANSACTIONS.forEach((t) => {
      (t.porCobrar || []).forEach((p, idx) => {
        if (p.pagado) return;
        const asignado = receivableAssignedTotal(p);
        const restante = p.monto != null ? Math.max(p.monto - asignado, 0) : null;
        out.push({ expenseTxId: t.id, idx, comercio: t.comercio, fecha: t.fecha, persona: p.persona, monto: p.monto, tipo: p.tipo || "persona", asignado, restante, estado: receivableEstado(p) });
      });
    });
    return out.sort((a, b) => b.fecha.localeCompare(a.fecha));
  }
  __name(allPendingReceivables, "allPendingReceivables");
  function pendingLinkedTo(incomeTxId) {
    const links = receivablesLinkedFrom(incomeTxId);
    if (!links.length) return null;
    const first = links[0];
    return { expenseTxId: first.expenseTxId, idx: first.idx, comercio: first.comercio, persona: first.persona };
  }
  __name(pendingLinkedTo, "pendingLinkedTo");
  function resolvePending(expenseTxId, idx, incomeTxId) {
    const incomeTx = getTx(incomeTxId);
    if (!incomeTx) return false;
    return assignIncomeToReceivable(expenseTxId, idx, incomeTxId, incomeTx.monto);
  }
  __name(resolvePending, "resolvePending");
  function applyUnexpectedReimbursement(gastoTxId, incomeTxId) {
    const gastoTx = getTx(gastoTxId), incomeTx = getTx(incomeTxId);
    if (!gastoTx || !incomeTx || gastoTx.tipo !== "gasto") return false;
    gastoTx.porCobrar.push({
      persona: incomeTx.comercio || "Reembolso",
      monto: incomeTx.monto,
      pagado: true,
      tipo: "reembolso",
      montoRecibido: incomeTx.monto,
      linkedTxId: incomeTx.id
    });
    gastoTx.estado = "por_cobrar";
    confirmarSiEstabaPendiente(incomeTx);
    return true;
  }
  __name(applyUnexpectedReimbursement, "applyUnexpectedReimbursement");
  function writeOffReceivable(expenseTxId, idx) {
    const expenseTx = getTx(expenseTxId);
    if (!expenseTx || !expenseTx.porCobrar[idx]) return false;
    const p = expenseTx.porCobrar[idx];
    if (p.pagado || p.tipo !== "persona" || p.perdidaTxId) return false;
    const amount = Math.round(p.monto || 0);
    if (amount <= 0) {
      expenseTx.porCobrar.splice(idx, 1);
      return true;
    }
    const catId = expenseTx.categorias[0] ? expenseTx.categorias[0].cat : null;
    const newTx = {
      id: "perdida-" + Date.now(),
      fecha: todayISO(),
      hora: "12:00",
      comercio: (p.persona || "Cuenta por cobrar") + " \u2014 nunca pag\xF3",
      monto: amount,
      medio: expenseTx.medio,
      tipo: "gasto",
      recurrencia: "variable",
      estado: "confirmado",
      categorias: catId ? [{ cat: catId, monto: amount }] : [],
      porCobrar: [],
      reglaAuto: false,
      nota: "Dada por perdida: " + (p.persona || "esta persona") + ' nunca pag\xF3 su parte de "' + expenseTx.comercio + '" (' + dayLabel(expenseTx.fecha) + ").",
      // An explicit action she took in the app (tapping "dar por perdida"), not an automated
      // import -- treated as 'manual' so reconciliation against a bank statement never touches it.
      origen: "manual"
    };
    TRANSACTIONS.push(newTx);
    ensureMonthExists(periodoDeTx(newTx));
    p.perdidaTxId = newTx.id;
    return true;
  }
  __name(writeOffReceivable, "writeOffReceivable");
  function reimbursementTotalForMonths(monthKeys) {
    let total = 0, count = 0;
    TRANSACTIONS.forEach((t) => {
      (t.porCobrar || []).forEach((p) => {
        if (p.tipo === "reembolso" && p.pagado && p.linkedTxId) {
          const incomeTx = getTx(p.linkedTxId);
          if (incomeTx && monthKeys.includes(periodoDeTx(incomeTx))) {
            total += p.montoRecibido != null ? p.montoRecibido : 0;
            count++;
          }
        }
      });
    });
    return { total, count };
  }
  __name(reimbursementTotalForMonths, "reimbursementTotalForMonths");
  function monthlyReimbursementTotal(monthKey2) {
    return reimbursementTotalForMonths([monthKey2]);
  }
  __name(monthlyReimbursementTotal, "monthlyReimbursementTotal");
  function dayLabel(fecha) {
    const d = /* @__PURE__ */ new Date(fecha + "T00:00:00");
    const today = /* @__PURE__ */ new Date(todayISO() + "T00:00:00");
    const diff = Math.round((today.getTime() - d.getTime()) / 864e5);
    if (diff === 0) return "Hoy";
    if (diff === 1) return "Ayer";
    const days = ["domingo", "lunes", "martes", "mi\xE9rcoles", "jueves", "viernes", "s\xE1bado"];
    const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    return days[d.getDay()] + " " + d.getDate() + " de " + months[d.getMonth()];
  }
  __name(dayLabel, "dayLabel");
  function capitalizeFirst(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  __name(capitalizeFirst, "capitalizeFirst");
  function applyLockRule(tx) {
    const cat = tx.categorias[0] ? tx.categorias[0].cat : null;
    TRANSACTIONS.forEach((t) => {
      if (t.comercio === tx.comercio && t.id !== tx.id) {
        t.reglaAuto = true;
        t.tipo = tx.tipo;
        t.recurrencia = tx.recurrencia;
        if (cat) {
          t.categorias = [{ cat, monto: catTotalAmount(t) || t.monto }];
          if (t.estado === "pendiente") t.estado = "confirmado";
        }
      }
    });
    tx.reglaAuto = true;
  }
  __name(applyLockRule, "applyLockRule");
  function applyCuotaMonto(t, newMonto) {
    t.monto = newMonto;
    if (t.categorias.length === 1) {
      t.categorias[0].monto = newMonto;
    } else if (t.categorias.length > 1) {
      const oldTotal = catTotalAmount(t);
      if (oldTotal > 0) {
        let asignado = 0;
        t.categorias.forEach((c, idx) => {
          if (idx === t.categorias.length - 1) {
            c.monto = newMonto - asignado;
          } else {
            c.monto = Math.round(c.monto / oldTotal * newMonto);
            asignado += c.monto;
          }
        });
      }
    }
  }
  __name(applyCuotaMonto, "applyCuotaMonto");
  function allCollected(t) {
    return t.porCobrar.length > 0 && t.porCobrar.every((p) => p.pagado || !!p.perdidaTxId);
  }
  __name(allCollected, "allCollected");
  function deshacerWriteOff(expenseTxId, idx) {
    const expenseTx = getTx(expenseTxId);
    if (!expenseTx || !expenseTx.porCobrar[idx]) return false;
    const p = expenseTx.porCobrar[idx];
    if (!p.perdidaTxId) return false;
    const i = TRANSACTIONS.findIndex((t) => t.id === p.perdidaTxId);
    if (i >= 0) TRANSACTIONS.splice(i, 1);
    delete p.perdidaTxId;
    return true;
  }
  __name(deshacerWriteOff, "deshacerWriteOff");
  function hasReceivableType(t, tipo) {
    return (t.porCobrar || []).some((p) => p.tipo === tipo);
  }
  __name(hasReceivableType, "hasReceivableType");

  // src/nav.ts
  var stack = [];
  function navPush(frame) {
    stack.push(frame);
  }
  __name(navPush, "navPush");
  function navPop() {
    return stack.length ? stack.pop() : null;
  }
  __name(navPop, "navPop");
  function navPeek() {
    return stack.length ? stack[stack.length - 1] : null;
  }
  __name(navPeek, "navPeek");
  function navDepth() {
    return stack.length;
  }
  __name(navDepth, "navDepth");
  function navClear() {
    stack.length = 0;
  }
  __name(navClear, "navClear");
  function navPopIfTop(type) {
    if (stack.length && stack[stack.length - 1].type === type) {
      stack.pop();
      return true;
    }
    return false;
  }
  __name(navPopIfTop, "navPopIfTop");
  function navClearType(type) {
    stack = stack.filter((f) => f.type !== type);
  }
  __name(navClearType, "navClearType");
  function navStackSnapshot() {
    return stack.slice();
  }
  __name(navStackSnapshot, "navStackSnapshot");

  // src/category-colors.ts
  var FILL_LIGHT = { l: 0.86, c: 0.075 };
  var FILL_DARK = { l: 0.32, c: 0.1 };
  var INK_LIGHT = { l: 0.38, c: 0.13 };
  var INK_DARK = { l: 0.88, c: 0.09 };
  function oklch(l, c, h) {
    return "oklch(" + Math.round(l * 1e3) / 10 + "% " + c.toFixed(3) + " " + Math.round(h * 10) / 10 + ")";
  }
  __name(oklch, "oklch");
  function categoryFillCss(hue) {
    return "light-dark(" + oklch(FILL_LIGHT.l, FILL_LIGHT.c, hue) + "," + oklch(FILL_DARK.l, FILL_DARK.c, hue) + ")";
  }
  __name(categoryFillCss, "categoryFillCss");
  function categoryInkCss(hue) {
    return "light-dark(" + oklch(INK_LIGHT.l, INK_LIGHT.c, hue) + "," + oklch(INK_DARK.l, INK_DARK.c, hue) + ")";
  }
  __name(categoryInkCss, "categoryInkCss");
  function categoryColorVars(cat) {
    if (!cat) return "--fill:var(--surface-sunken);--ink:var(--text-tertiary)";
    return "--fill:" + categoryFillCss(cat.colorHue) + ";--ink:" + categoryInkCss(cat.colorHue);
  }
  __name(categoryColorVars, "categoryColorVars");
  var CATEGORY_COLOR_MIN_GAP = 25;
  function huesInUse(categories, tipo, excludeId) {
    return Object.keys(categories).filter((id) => id !== excludeId && categories[id].tipo === tipo && typeof categories[id].colorHue === "number").map((id) => categories[id].colorHue).sort((a, b) => a - b);
  }
  __name(huesInUse, "huesInUse");
  function circularGapMidpoint(hues) {
    if (hues.length === 0) return 265;
    if (hues.length === 1) return (hues[0] + 180) % 360;
    let bestGap = -1, bestMid = 0;
    for (let i = 0; i < hues.length; i++) {
      const a = hues[i];
      const b = i + 1 < hues.length ? hues[i + 1] : hues[0] + 360;
      const gap = b - a;
      if (gap > bestGap) {
        bestGap = gap;
        bestMid = (a + gap / 2) % 360;
      }
    }
    return bestMid;
  }
  __name(circularGapMidpoint, "circularGapMidpoint");
  function nextCategoryHue(categories, tipo) {
    return circularGapMidpoint(huesInUse(categories, tipo));
  }
  __name(nextCategoryHue, "nextCategoryHue");
  function angularDistance(a, b) {
    const d = Math.abs(a - b) % 360;
    return Math.min(d, 360 - d);
  }
  __name(angularDistance, "angularDistance");
  function categoriesCollidingWithHue(categories, tipo, hue, excludeId) {
    return Object.keys(categories).filter((id) => id !== excludeId && categories[id].tipo === tipo && angularDistance(categories[id].colorHue, hue) < CATEGORY_COLOR_MIN_GAP).map((id) => categories[id].nombre);
  }
  __name(categoriesCollidingWithHue, "categoriesCollidingWithHue");
  var LEGACY_COLOR_HUE = {
    lavender: 280,
    mint: 160,
    peach: 30,
    sky: 205,
    pink: 340,
    butter: 50,
    sage: 95,
    neutral: 30
  };
  function migrateLegacyCategoryColor(cat) {
    if (typeof cat.colorHue === "number") return cat.colorHue;
    if (typeof cat.color === "string" && LEGACY_COLOR_HUE[cat.color] != null) return LEGACY_COLOR_HUE[cat.color];
    return 265;
  }
  __name(migrateLegacyCategoryColor, "migrateLegacyCategoryColor");

  // src/ui/tabbar.ts
  function renderTabbar() {
    const tabs = [
      { id: "transacciones", label: "Transacciones", icon: "transacciones" },
      { id: "resumen", label: "Resumen", icon: "resumen" },
      { id: "grupos", label: "Grupos", icon: "users" },
      { id: "menu", label: "Men\xFA", icon: "menu" }
    ];
    document.getElementById("tabbar").innerHTML = tabs.map(
      (t) => '<button class="tab ' + (state.tab === t.id ? "active" : "") + '" data-tab="' + t.id + '">' + ICONS[t.icon] + "<span>" + t.label + "</span></button>"
    ).join("");
  }
  __name(renderTabbar, "renderTabbar");

  // src/reconcile.ts
  function isAutomaticOrigin(t) {
    return t.origen === "auto-mail" || t.origen === "auto-cartola";
  }
  __name(isAutomaticOrigin, "isAutomaticOrigin");
  function isProtectedOrigin(t) {
    return !isAutomaticOrigin(t);
  }
  __name(isProtectedOrigin, "isProtectedOrigin");
  function hashString(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) {
      h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
    }
    return h.toString(36);
  }
  __name(hashString, "hashString");
  function movementLineId(m, idx) {
    const detalle = (m.detalle || m.comercioSugerido || "").trim();
    return "ln" + hashString([m.fecha, Math.round(m.monto), detalle, idx].join("|"));
  }
  __name(movementLineId, "movementLineId");
  function normalizeComercio(s) {
    return normalize(s || "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  __name(normalizeComercio, "normalizeComercio");
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = new Array(n + 1);
    for (let j = 0; j <= n; j++) dp[j] = j;
    for (let i = 1; i <= m; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= n; j++) {
        const tmp = dp[j];
        dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
        prev = tmp;
      }
    }
    return dp[n];
  }
  __name(levenshtein, "levenshtein");
  function comerciosSonParecidos(na, nb) {
    if (!na || !nb) return false;
    if (na === nb) return true;
    if (na.length >= 3 && nb.length >= 3 && (na.indexOf(nb) !== -1 || nb.indexOf(na) !== -1)) return true;
    const dist = levenshtein(na, nb);
    const umbral = Math.max(2, Math.floor(Math.min(na.length, nb.length) * 0.3));
    return dist <= umbral;
  }
  __name(comerciosSonParecidos, "comerciosSonParecidos");
  function daysBetween(fechaA, fechaB) {
    const d1 = (/* @__PURE__ */ new Date(fechaA + "T00:00:00")).getTime();
    const d2 = (/* @__PURE__ */ new Date(fechaB + "T00:00:00")).getTime();
    return Math.abs(d1 - d2) / 864e5;
  }
  __name(daysBetween, "daysBetween");
  var TOLERANCIA_PCT = 0.015;
  var TOLERANCIA_MIN = 100;
  var TOLERANCIA_MAX = 3e3;
  function toleranciaMonto(monto) {
    const prop = Math.abs(monto) * TOLERANCIA_PCT;
    return Math.min(TOLERANCIA_MAX, Math.max(TOLERANCIA_MIN, prop));
  }
  __name(toleranciaMonto, "toleranciaMonto");
  function matchConfidence(mov, tx) {
    if (tx.tipo !== mov.tipoMov) return null;
    if (mov.cuotaNumero != null && tx.cuotaNumero != null && mov.cuotaNumero !== tx.cuotaNumero) return null;
    const montoAbs = Math.abs(mov.monto);
    const montoDiff = Math.abs(tx.monto - montoAbs);
    const diffDias = daysBetween(tx.fecha, mov.fecha);
    const movComercioTxt = mov.comercioSugerido || mov.detalle || "";
    const na = normalizeComercio(movComercioTxt), nb = normalizeComercio(tx.comercio);
    const comercioClose = comerciosSonParecidos(na, nb);
    if (montoDiff === 0 && diffDias <= 2 && comercioClose) return "alta";
    if (montoDiff === 0 && diffDias <= 2) return "media";
    if (montoDiff <= toleranciaMonto(tx.monto) && diffDias <= 2 && comercioClose) return "media";
    if (montoDiff <= 2 && diffDias <= 5) return "baja";
    return null;
  }
  __name(matchConfidence, "matchConfidence");
  function nivel(c) {
    return c === "alta" ? 3 : c === "media" ? 2 : 1;
  }
  __name(nivel, "nivel");
  function diasCorteDeFamilia(tipoCartola) {
    const iconEsperado = tipoCartola === "tarjeta_nacional" ? "card" : tipoCartola === "cuenta_corriente" ? "bank" : null;
    if (!iconEsperado) return [];
    const propios = Object.keys(PAYMENT_METHODS).filter((id) => PAYMENT_METHODS[id] && PAYMENT_METHODS[id].icon === iconEsperado).map((id) => PAYMENT_METHODS[id].diaCorte).filter((d) => typeof d === "number" && d >= 1 && d <= 31);
    if (propios.length) return propios;
    const inicio = getDiaInicioPeriodo();
    return tipoCartola === "tarjeta_nacional" && inicio > 1 ? [inicio - 1] : [];
  }
  __name(diasCorteDeFamilia, "diasCorteDeFamilia");
  function ventanaDeCorte(fechaISO, dia) {
    const [y, m, d] = fechaISO.split("-").map(Number);
    const pad = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "pad");
    const ultimoDia = /* @__PURE__ */ __name((yy, mm) => new Date(yy, mm, 0).getDate(), "ultimoDia");
    const cierreEsteMes = Math.min(dia, ultimoDia(y, m));
    let yHasta = y, mHasta = m;
    if (d > cierreEsteMes) {
      mHasta = m + 1;
      if (mHasta > 12) {
        mHasta = 1;
        yHasta = y + 1;
      }
    }
    const cierre = Math.min(dia, ultimoDia(yHasta, mHasta));
    let yDesde = yHasta, mDesde = mHasta - 1;
    if (mDesde < 1) {
      mDesde = 12;
      yDesde = yHasta - 1;
    }
    const aperturaDia = Math.min(dia, ultimoDia(yDesde, mDesde)) + 1;
    return {
      desde: yDesde + "-" + pad(mDesde) + "-" + pad(aperturaDia),
      hasta: yHasta + "-" + pad(mHasta) + "-" + pad(cierre)
    };
  }
  __name(ventanaDeCorte, "ventanaDeCorte");
  function periodoDeReconciliacion(movimientos, tipoCartola) {
    const derivado = statementPeriod(movimientos);
    if (!derivado) return null;
    const dias = diasCorteDeFamilia(tipoCartola);
    if (!dias.length) return derivado;
    let desde = derivado.desde, hasta = derivado.hasta;
    dias.forEach((dia) => {
      const v = ventanaDeCorte(derivado.hasta, dia);
      if (v.desde < desde) desde = v.desde;
      if (v.hasta > hasta) hasta = v.hasta;
    });
    return { desde, hasta };
  }
  __name(periodoDeReconciliacion, "periodoDeReconciliacion");
  function statementPeriod(movimientos) {
    const fechas = movimientos.map((m) => m.fecha).filter(Boolean).sort();
    if (!fechas.length) return null;
    return { desde: fechas[0], hasta: fechas[fechas.length - 1] };
  }
  __name(statementPeriod, "statementPeriod");
  function pareceAnulado(mov) {
    const t = ((mov.detalle || "") + " " + (mov.comercioSugerido || "")).toUpperCase();
    return /ANULAD|ANULACION|REVERS/.test(t);
  }
  __name(pareceAnulado, "pareceAnulado");
  function medioFamiliaCoincide(tx, tipoCartola) {
    const pm = PAYMENT_METHODS[tx.medio];
    if (!pm) return false;
    if (tipoCartola === "tarjeta_nacional") return pm.icon === "card";
    if (tipoCartola === "cuenta_corriente") return pm.icon === "bank";
    return false;
  }
  __name(medioFamiliaCoincide, "medioFamiliaCoincide");
  function buildTxPropuesta(mov, tipoCartola) {
    const origen = "auto-cartola";
    return {
      fecha: mov.fecha,
      comercio: mov.comercioSugerido || mov.detalle,
      monto: Math.abs(mov.monto),
      tipo: mov.tipoMov,
      origen,
      fuenteLineaId: mov.fuenteLineaId
    };
  }
  __name(buildTxPropuesta, "buildTxPropuesta");
  function buildReconcileDiff(movimientos, tipoCartola) {
    const normales = movimientos.filter((m) => m.esEspecial !== "pago_tarjeta" && m.esEspecial !== "pago_recibido");
    const periodo = periodoDeReconciliacion(movimientos, tipoCartola);
    const agregar = [];
    const mergear = [];
    const revisar = [];
    const eliminarPropuesto = [];
    const manualesIgnoradas = [];
    const proponerMerge = /* @__PURE__ */ __name((mov, tx, confianza) => {
      if (tx.conciliada) return;
      const dif = Math.round(Math.abs(mov.monto)) - Math.round(tx.monto);
      mergear.push({
        movimiento: mov,
        tx,
        confianza,
        // Toda transacción protegida (manual, o sin origen) exige confirmación explícita, sin
        // importar la confianza del calce: es la regla no negociable de este archivo aplicada al
        // merge, no solo al borrado.
        requiereConfirmacion: isProtectedOrigin(tx) || confianza !== "alta",
        diferenciaMonto: dif === 0 ? null : dif
      });
    }, "proponerMerge");
    normales.forEach((mov) => {
      if (mov.fuenteLineaId && TRANSACTIONS.some((t) => t.fuenteLineaId === mov.fuenteLineaId)) return;
      const candidatosAlta = [], candidatosMedia = [], candidatosBaja = [];
      TRANSACTIONS.forEach((t) => {
        const c = matchConfidence(mov, t);
        if (c === "alta") candidatosAlta.push(t);
        else if (c === "media") candidatosMedia.push(t);
        else if (c === "baja") candidatosBaja.push(t);
      });
      if (candidatosAlta.length === 1) {
        proponerMerge(mov, candidatosAlta[0], "alta");
        return;
      }
      if (candidatosAlta.length > 1) {
        revisar.push({ movimiento: mov, confianza: "alta", candidatos: candidatosAlta });
        return;
      }
      if (candidatosMedia.length === 1) {
        proponerMerge(mov, candidatosMedia[0], "media");
        return;
      }
      if (candidatosMedia.length > 1) {
        revisar.push({ movimiento: mov, confianza: "media", candidatos: candidatosMedia });
        return;
      }
      if (candidatosBaja.length >= 1) {
        revisar.push({ movimiento: mov, confianza: "baja", candidatos: candidatosBaja });
        return;
      }
      agregar.push({ movimiento: mov, confianza: "alta", txPropuesta: buildTxPropuesta(mov, tipoCartola) });
    });
    if (periodo) {
      TRANSACTIONS.filter((t) => medioFamiliaCoincide(t, tipoCartola) && t.fecha >= periodo.desde && t.fecha <= periodo.hasta).forEach((t) => {
        let mejor = null;
        let anulado = false;
        normales.forEach((mov) => {
          const c = matchConfidence(mov, t);
          if (c && (!mejor || nivel(c) > nivel(mejor))) mejor = c;
          if (c && (c === "alta" || c === "media") && pareceAnulado(mov)) anulado = true;
        });
        if (mejor && !anulado) return;
        if (isAutomaticOrigin(t)) {
          eliminarPropuesto.push({
            tx: t,
            motivo: anulado ? "La cartola muestra este cargo anulado o revertido." : "Esta cartola no muestra este movimiento en su per\xEDodo \u2014 puede que se haya anulado o que no corresponda."
          });
        } else {
          manualesIgnoradas.push({
            tx: t,
            motivo: anulado ? "La cartola la muestra anulada, pero es manual: nunca se toca ni se elimina." : "No aparece en esta cartola, pero es manual: nunca se toca."
          });
        }
      });
    }
    return { agregar, mergear, eliminarPropuesto, revisar, manualesIgnoradas };
  }
  __name(buildReconcileDiff, "buildReconcileDiff");
  function aplicarMerge(tx, mov, actualizarMonto) {
    const montoAntes = tx.monto;
    const porCobrarTotal = (tx.porCobrar || []).reduce((s, p) => s + (p.monto || 0), 0);
    if (!tx || !mov) return { ok: false, montoAntes, montoDespues: montoAntes, porCobrarTotal, porCobrarRecalculado: false };
    tx.conciliada = true;
    if (mov.fuenteLineaId) tx.fuenteLineaId = mov.fuenteLineaId;
    const montoCartola = Math.round(Math.abs(mov.monto));
    if (actualizarMonto && montoCartola !== Math.round(tx.monto)) {
      tx.monto = montoCartola;
      if ((tx.categorias || []).length === 1) tx.categorias[0].monto = tx.monto;
    }
    return { ok: true, montoAntes, montoDespues: tx.monto, porCobrarTotal, porCobrarRecalculado: false };
  }
  __name(aplicarMerge, "aplicarMerge");

  // src/currency.ts
  var MAX_DIAS_ATRAS = 7;
  var cache = {};
  function tipoCambioCacheado(fechaISO) {
    return Object.prototype.hasOwnProperty.call(cache, fechaISO) ? cache[fechaISO] : null;
  }
  __name(tipoCambioCacheado, "tipoCambioCacheado");
  function ddmmaaaa(d) {
    const p = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "p");
    return p(d.getDate()) + "-" + p(d.getMonth() + 1) + "-" + d.getFullYear();
  }
  __name(ddmmaaaa, "ddmmaaaa");
  async function tipoCambioUSDCLP(fechaISO) {
    if (Object.prototype.hasOwnProperty.call(cache, fechaISO)) return cache[fechaISO];
    const d = /* @__PURE__ */ new Date(fechaISO + "T12:00:00");
    if (isNaN(d.getTime())) return null;
    for (let intento = 0; intento < MAX_DIAS_ATRAS; intento++) {
      try {
        const res = await fetch("https://mindicador.cl/api/dolar/" + ddmmaaaa(d));
        if (res.ok) {
          const data = await res.json();
          const valor = data && data.serie && data.serie.length ? data.serie[0].valor : null;
          if (typeof valor === "number" && valor > 0) {
            cache[fechaISO] = valor;
            return valor;
          }
        }
      } catch (e) {
        console.warn("Pitucas sin lucas \u2014 no se pudo consultar el tipo de cambio:", String(e));
        return null;
      }
      d.setDate(d.getDate() - 1);
    }
    return null;
  }
  __name(tipoCambioUSDCLP, "tipoCambioUSDCLP");
  function convertirUSDaCLP(montoUSD, tipoCambio) {
    return Math.round((montoUSD || 0) * (tipoCambio || 0));
  }
  __name(convertirUSDaCLP, "convertirUSDaCLP");

  // src/ui/toasts.ts
  function toast(msg) {
    const stack2 = document.getElementById("toast-stack");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = icon("check") + "<span>" + esc(msg) + "</span>";
    stack2.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 250);
    }, 2400);
  }
  __name(toast, "toast");

  // src/views/evolucion.ts
  function monthTotals(monthKey2) {
    const monthTx = txsOfMonth(monthKey2);
    let ingresos = 0, entradas = 0, gastos = 0, inversiones = 0, cobros = 0, movimientoCapital = 0, porClasificar = 0;
    monthTx.forEach((t) => {
      if (t.estado === "no_es_gasto") return;
      if (t.tipo === "ingreso") {
        const bruto = t.monto;
        entradas += bruto;
        const nature = incomeNatureOf(t);
        if (nature === "ingreso") ingresos += bruto;
        else if (nature === "reembolso") ingresos += incomeNatureAmount(t);
        else if (nature === "cobro") cobros += bruto;
        else if (nature === "movimiento_capital") movimientoCapital += bruto;
        else porClasificar += bruto;
      } else if (t.tipo === "gasto") {
        gastos += aggregatedTxAmount(t);
      } else if (t.tipo === "inversion") {
        inversiones += aggregatedTxAmount(t);
      }
    });
    return {
      ingresos,
      entradas,
      gastos,
      inversiones,
      cobros,
      movimientoCapital,
      porClasificar,
      // Flujo de caja del mes: TODAS las entradas (no solo el ingreso real), para cuadrar con el
      // banco -- ver la nota de arriba.
      balance: entradas - gastos - inversiones,
      // Tasa de ahorro = cuánto de lo que ganaste realmente destinaste a invertir (no "lo que
      // sobró" -- eso puede incluir plata sin invertir todavía, sentada en la cuenta corriente,
      // que no es ahorro real en el sentido de construir patrimonio). Siempre sobre ingreso REAL,
      // nunca sobre el total de entradas.
      tasaAhorro: ingresos > 0 ? inversiones / ingresos * 100 : 0,
      tasaGastos: ingresos > 0 ? gastos / ingresos * 100 : 0
    };
  }
  __name(monthTotals, "monthTotals");
  function yearTotals(year) {
    const months = fullYearMonths(year);
    let ingresos = 0, entradas = 0, gastos = 0, inversiones = 0, cobros = 0, movimientoCapital = 0, porClasificar = 0;
    months.forEach((m) => {
      const t = monthTotals(m);
      ingresos += t.ingresos;
      entradas += t.entradas;
      gastos += t.gastos;
      inversiones += t.inversiones;
      cobros += t.cobros;
      movimientoCapital += t.movimientoCapital;
      porClasificar += t.porClasificar;
    });
    return {
      year,
      months,
      ingresos,
      entradas,
      gastos,
      inversiones,
      cobros,
      movimientoCapital,
      porClasificar,
      // Mismo motivo que en monthTotals: flujo de caja del año completo, no solo el ingreso real.
      balance: entradas - gastos - inversiones,
      // Tasa de ahorro = cuánto de lo que ganaste realmente destinaste a invertir (no "lo que
      // sobró" -- eso puede incluir plata sin invertir todavía, sentada en la cuenta corriente,
      // que no es ahorro real en el sentido de construir patrimonio). Siempre sobre ingreso REAL.
      tasaAhorro: ingresos > 0 ? inversiones / ingresos * 100 : 0,
      tasaGastos: ingresos > 0 ? gastos / ingresos * 100 : 0
    };
  }
  __name(yearTotals, "yearTotals");
  var PROJECTION_ASSUMPTIONS = { retornoAnual: 6 };
  function projectedContributions(mesesPromedio, aniosProyeccion) {
    const mesActual = periodoActual();
    const mesesConDatos = MONTHS.filter((m) => m <= mesActual).slice(-mesesPromedio);
    const promedioMensual = mesesConDatos.length ? mesesConDatos.reduce((s, m) => s + monthTotals(m).inversiones, 0) / mesesConDatos.length : 0;
    const aporteMensualUsado = state.simulatedContribution != null ? state.simulatedContribution : promedioMensual;
    const totalActual = activePlatformIds().reduce((s, id) => s + platformCurrentValue(id), 0);
    const aporteAnual = aporteMensualUsado * 12;
    const proyectadoSinRetorno = totalActual + aporteAnual * aniosProyeccion;
    const retornoAnual = PROJECTION_ASSUMPTIONS.retornoAnual;
    const r = retornoAnual / 100;
    const factor = Math.pow(1 + r, aniosProyeccion);
    const valorFuturoActual = totalActual * factor;
    const valorFuturoAportes = Math.abs(r) < 1e-4 ? aporteAnual * aniosProyeccion : aporteAnual * ((factor - 1) / r);
    const proyectadoConRetorno = valorFuturoActual + valorFuturoAportes;
    return { promedioMensual, aporteMensualUsado, totalActual, proyectadoSinRetorno, proyectadoConRetorno, retornoAnual, meses: mesesConDatos, anios: aniosProyeccion };
  }
  __name(projectedContributions, "projectedContributions");
  function buildSparkline(values, w, h, color) {
    if (values.length < 2) return "";
    const maxV = Math.max(...values), minV = Math.min(...values);
    const range = maxV - minV || 1;
    const stepX = w / (values.length - 1);
    const pad = 3;
    const pts = values.map((v, i) => [i * stepX, pad + (1 - (v - minV) / range) * (h - pad * 2)]);
    const d = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const last = pts[pts.length - 1];
    return '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" style="display:block;overflow:visible;"><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="3" fill="' + color + '"/></svg>';
  }
  __name(buildSparkline, "buildSparkline");
  function buildEvolutionBars(months, selMonth) {
    const totals = months.map(monthTotals);
    const maxVal = Math.max(1, ...totals.flatMap((t) => [t.ingresos, t.gastos, t.inversiones]));
    const W = 320, chartH = 128, padTop = 6, padBottom = 20, H = chartH + padTop + padBottom;
    const groupW = W / months.length;
    const barGap = 3, groupPad = 8;
    let out = "";
    months.forEach((m, i) => {
      const t = totals[i];
      const gx = i * groupW;
      const isSelected = m === selMonth;
      const vals = [t.ingresos, t.gastos, t.inversiones];
      const colors = ["var(--income-fill)", "var(--expense-fill)", "var(--invest-fill)"];
      const innerX = gx + groupPad / 2;
      const innerW = groupW - groupPad;
      const barW = (innerW - barGap * 2) / 3;
      let bars = "";
      vals.forEach((v, vi) => {
        const h = maxVal > 0 ? Math.max(2, v / maxVal * chartH) : 2;
        const bx = innerX + vi * (barW + barGap);
        const by = padTop + (chartH - h);
        bars += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + Math.max(0, barW).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2.5" fill="' + colors[vi] + '" opacity="' + (isSelected ? 1 : 0.4) + '"/>';
      });
      const short = MONTH_LABEL[m].split(" ")[0].slice(0, 3);
      out += '<g data-evo-month="' + m + '" style="cursor:pointer;"><rect x="' + gx.toFixed(1) + '" y="0" width="' + groupW.toFixed(1) + '" height="' + (padTop + chartH + 4).toFixed(1) + '" rx="8" fill="' + (isSelected ? "var(--surface-sunken)" : "transparent") + '"/>' + bars + '<text x="' + (gx + groupW / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="9.5" fill="' + (isSelected ? "var(--text)" : "var(--text-tertiary)") + '" font-weight="' + (isSelected ? "700" : "400") + '">' + short + "</text></g>";
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="display:block;overflow:visible;">' + out + "</svg>";
  }
  __name(buildEvolutionBars, "buildEvolutionBars");
  function metaContribTxs(meta) {
    return TRANSACTIONS.filter((t) => t.tipo === "inversion" && t.categorias.some((c) => c.cat === meta.id));
  }
  __name(metaContribTxs, "metaContribTxs");
  function metaContribAmount(t, metaId) {
    return t.categorias.filter((c) => c.cat === metaId).reduce((s, c) => s + c.monto, 0);
  }
  __name(metaContribAmount, "metaContribAmount");
  function metaAportadoNeto(meta) {
    const contribs = metaContribTxs(meta).reduce((s, t) => s + metaContribAmount(t, meta.id), 0);
    return (meta.startingAmount || 0) + contribs;
  }
  __name(metaAportadoNeto, "metaAportadoNeto");
  function metaHistorialAt(meta, monthKey2) {
    const start = meta.startMonth || monthKey2;
    if (monthKey2 < start) return null;
    const contribs = metaContribTxs(meta).filter((t) => periodoDeTx(t) <= monthKey2).reduce((s, t) => s + metaContribAmount(t, meta.id), 0);
    return (meta.startingAmount || 0) + contribs;
  }
  __name(metaHistorialAt, "metaHistorialAt");
  function metaMonths(meta) {
    const start = meta.startMonth || periodoActual();
    const end = MONTHS[MONTHS.length - 1] || start;
    const out = [];
    let y = parseInt(start.slice(0, 4), 10), m = parseInt(start.slice(5, 7), 10);
    const ey = parseInt(end.slice(0, 4), 10), em = parseInt(end.slice(5, 7), 10);
    while (y < ey || y === ey && m <= em) {
      out.push(y + "-" + String(m).padStart(2, "0"));
      m++;
      if (m > 12) {
        m = 1;
        y++;
      }
    }
    return out;
  }
  __name(metaMonths, "metaMonths");
  function metaAcumuladoActual(meta) {
    return metaAportadoNeto(meta);
  }
  __name(metaAcumuladoActual, "metaAcumuladoActual");
  function metaGananciaEstimada(meta) {
    const aportadoPlataforma = platformAportadoNeto(meta.plataformaId);
    if (aportadoPlataforma <= 0) return 0;
    const gananciaPlataforma = Math.max(0, platformCurrentValue(meta.plataformaId) - aportadoPlataforma);
    const share = metaAportadoNeto(meta) / aportadoPlataforma;
    return gananciaPlataforma * share;
  }
  __name(metaGananciaEstimada, "metaGananciaEstimada");
  function metaRacha(meta) {
    const months = metaMonths(meta);
    let racha = 0;
    for (let i = months.length - 1; i >= 0; i--) {
      if (meta.checks[months[i]]) racha++;
      else break;
    }
    return racha;
  }
  __name(metaRacha, "metaRacha");
  function goalsForPlatform(id) {
    return INVESTMENT_GOALS.filter((m) => m.plataformaId === id);
  }
  __name(goalsForPlatform, "goalsForPlatform");
  function platformGoalsSummary(id) {
    const metas = goalsForPlatform(id);
    const totalObjetivo = metas.reduce((s, m) => s + (m.montoObjetivo || 0), 0);
    const totalAcumulado = metas.reduce((s, m) => s + metaAcumuladoActual(m), 0);
    const rachas = metas.map(metaRacha);
    const rachaCombinada = metas.length > 0 && rachas.every((r) => r > 0) ? Math.min(...rachas) : 0;
    return { metas, totalObjetivo, totalAcumulado, rachaCombinada };
  }
  __name(platformGoalsSummary, "platformGoalsSummary");
  function annualInvestmentGoalProgress(year) {
    const fixedGoals = metasContables().filter((m) => m.aporteMensualMeta != null);
    const fixedGoalIds = new Set(fixedGoals.map((m) => m.id));
    const objetivoAnual = fixedGoals.reduce((s, m) => s + (m.aporteMensualMeta || 0), 0) * 12;
    const aporteAnio = fixedGoals.reduce(
      (s, m) => s + metaContribTxs(m).filter((t) => periodoDeTx(t).slice(0, 4) === year && t.estado !== "no_es_gasto").reduce((s2, t) => s2 + metaContribAmount(t, m.id), 0),
      0
    );
    let otrosAporteAnio = 0;
    TRANSACTIONS.forEach((t) => {
      if (t.tipo !== "inversion" || t.estado === "no_es_gasto" || periodoDeTx(t).slice(0, 4) !== year) return;
      t.categorias.forEach((c) => {
        if (fixedGoalIds.has(c.cat)) return;
        if (!catDeInversionCuenta(c.cat)) return;
        otrosAporteAnio += c.monto;
      });
    });
    return { objetivoAnual, aporteAnio, otrosAporteAnio };
  }
  __name(annualInvestmentGoalProgress, "annualInvestmentGoalProgress");
  function metaTotalRacha() {
    const year = periodoActual().slice(0, 4);
    const mesActual = periodoActual();
    const months = fullYearMonths(year).filter((m) => m <= mesActual);
    let racha = 0;
    for (let i = months.length - 1; i >= 0; i--) {
      if (TOTAL_GOAL_CHECKS[months[i]]) racha++;
      else break;
    }
    return racha;
  }
  __name(metaTotalRacha, "metaTotalRacha");
  function renderTotalChecksGrid() {
    const year = periodoActual().slice(0, 4);
    const months = fullYearMonths(year);
    const racha = metaTotalRacha();
    const cells = months.map((m) => {
      const checked = !!TOTAL_GOAL_CHECKS[m];
      const monthIdx = parseInt(m.slice(5, 7), 10) - 1;
      const short = MONTHS_LONG[monthIdx].slice(0, 3);
      const label = short.charAt(0).toUpperCase() + short.slice(1);
      return '<button class="meta-total-check-cell' + (checked ? " done" : "") + '" data-toggle-goal-total-check="' + m + '" aria-pressed="' + (checked ? "true" : "false") + '" aria-label="' + label + " " + year + (checked ? ": objetivo total cumplido" : ": no marcado") + '"><span class="mcc-icon">' + (checked ? ICONS.check : ICONS.close) + '</span><span class="mcc-label">' + label + "</span></button>";
    }).join("");
    return '<div class="meta-total-checks-label muted" style="display:flex;align-items:center;gap:6px;justify-content:space-between;"><span>\xBFCumpliste tu objetivo total cada mes?</span>' + (racha > 0 ? '<span class="meta-racha-badge">' + racha + " \u{1F525}</span>" : "") + '</div><div class="meta-total-checks-grid">' + cells + '</div><div class="meta-racha">' + (racha > 0 ? "Racha activa \u2014 cumpliste tu objetivo total " + racha + " " + (racha === 1 ? "mes" : "meses") + " seguidos hasta hoy" : "Sin racha activa \u2014 marca los meses en que cumpliste tu objetivo total") + "</div>";
  }
  __name(renderTotalChecksGrid, "renderTotalChecksGrid");
  function renderGoalEditForm(meta, plataformaId) {
    const d = state.goalDraft;
    const ctxId = meta ? meta.plataformaId : plataformaId || state.addGoalPlatformId;
    const ctxNombre = ctxId ? catInfo(ctxId).nombre : "";
    return '<div class="card meta-goal-card editing">' + (ctxNombre ? '<div class="meta-goal-ctx muted">' + (meta ? "Meta en " : "Nueva meta en ") + ctxNombre + "</div>" : "") + '<label class="draft-label">Nombre de la meta</label><input type="text" class="draft-input" data-goal-field="nombre" value="' + esc(d.nombre) + '" placeholder="Ej: Fondo de emergencia"><label class="draft-label" style="margin-top:12px;">Monto objetivo (opcional)</label><input type="text" inputmode="decimal" class="draft-input tabular" data-goal-field="montoObjetivo" value="' + d.montoObjetivo + '" placeholder="D\xE9jalo vac\xEDo si no juntas un total"><div class="platform-hint muted">Ponlo solo si esta meta es juntar un total (ej. el pie de un depto) \u2014 muestra una barra de progreso hacia ese monto. Si es una meta de aporte mensual sin un total fijo, d\xE9jalo vac\xEDo.</div><label class="draft-label" style="margin-top:12px;">Aporte mensual meta (opcional)</label><input type="text" inputmode="decimal" class="draft-input tabular" data-goal-field="aporteMensualMeta" value="' + d.aporteMensualMeta + '" placeholder="D\xE9jalo vac\xEDo si aportas lo que puedas"><div class="platform-hint muted">Si tienes un monto fijo que aportas cada mes, ponlo ac\xE1 \u2014 suma al objetivo de inversi\xF3n del a\xF1o y a tu meta de Inversi\xF3n en Balance. Si prefieres aportar "lo que m\xE1s puedas" sin comprometerte a un monto, d\xE9jalo vac\xEDo: igual cuenta como inversi\xF3n real cuando aportes.</div><label class="draft-label" style="margin-top:12px;">\xBFCu\xE1nto tienes ahorrado hasta ahora?</label><input type="text" inputmode="decimal" class="draft-input tabular" data-goal-field="aportadoInicial" value="' + d.aportadoInicial + '" placeholder="0"><div class="platform-hint muted">Lo que ya ten\xEDas guardado para esta meta antes de empezar a registrarla ac\xE1. Se suma a lo que categorices desde el mes de inicio de abajo.</div><label class="draft-label" style="margin-top:12px;">\xBFDesde qu\xE9 mes partiste con esta meta?</label><input type="month" class="draft-input" data-goal-field="mesInicio" value="' + d.mesInicio + '"><div class="platform-hint muted">Si empezaste antes de usar la app, hazla partir en ese mes \u2014 as\xED tus transacciones antiguas de ese per\xEDodo tambi\xE9n cuentan para el progreso.</div><label class="draft-label" style="margin-top:12px;">Plazo</label>' + segmentedHtml("meta-plazo", [{ id: "corto", label: "Corto" }, { id: "medio", label: "Medio" }, { id: "largo", label: "Largo" }], d.plazo, false) + '<label class="draft-label" style="margin-top:12px;">Comisi\xF3n anual / TAC (opcional)</label><input type="text" inputmode="decimal" class="draft-input tabular" data-goal-field="comision" value="' + d.comision + '" placeholder="Ej: 1.1"><div class="platform-hint muted">El % que te cobra el fondo espec\xEDfico de esta meta \u2014 ponlo t\xFA, la app no te sugiere ning\xFAn n\xFAmero. Se calcula sobre tu ganancia, no sobre el total ahorrado.</div><div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-goal-edit>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-goal="' + (meta ? meta.id : "nueva") + '">Guardar</button></div>' + (meta ? state.confirmDeleteGoalId === meta.id ? '<div class="file-format-hint" style="margin:12px 0 8px;">\xBFSeguro que quieres eliminar la meta "' + esc(meta.nombre) + '"? No se puede deshacer.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-goal>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-goal="' + meta.id + '">S\xED, eliminar</button></div>' : '<button class="budget-delete-link" data-ask-delete-goal="' + meta.id + '">Eliminar meta</button>' : "") + "</div>";
  }
  __name(renderGoalEditForm, "renderGoalEditForm");
  function metaChecksMonths(meta) {
    const year = periodoActual().slice(0, 4);
    const tracked = metaMonths(meta);
    const start = tracked.length ? tracked[0] : periodoActual();
    return fullYearMonths(year).filter((m) => m >= start);
  }
  __name(metaChecksMonths, "metaChecksMonths");
  function renderGoalCard(meta) {
    if (state.editingGoalId === meta.id) return renderGoalEditForm(meta);
    const trackedMonths = metaMonths(meta);
    const acumulado = metaAcumuladoActual(meta);
    const objetivoEsEstimado = meta.montoObjetivo == null && meta.aporteMensualMeta != null;
    const objetivoEfectivo = meta.montoObjetivo != null ? meta.montoObjetivo : objetivoEsEstimado ? meta.aporteMensualMeta * 12 : null;
    const tieneObjetivo = objetivoEfectivo != null;
    const pct = tieneObjetivo && objetivoEfectivo > 0 ? acumulado / objetivoEfectivo * 100 : 0;
    const racha = metaRacha(meta);
    const comision = meta.comision;
    const gananciaMeta = metaGananciaEstimada(meta);
    const comisionRow = comision != null ? '<div class="platform-comision-row"><span>Comisi\xF3n anual: <b class="tabular">' + comision + '%</b></span><span class="muted tabular">\u2248 ' + money(gananciaMeta * comision / 100) + "/a\xF1o sobre tu ganancia</span></div>" : "";
    const historialVals = trackedMonths.map((m) => metaHistorialAt(meta, m));
    const checksRow = metaChecksMonths(meta).map((m) => {
      const short = MONTH_LABEL[m].split(" ")[0].slice(0, 3);
      const done = !!meta.checks[m];
      return '<button class="meta-check-chip' + (done ? " done" : "") + '" data-toggle-goal-check="' + meta.id + '" data-toggle-goal-month="' + m + '"><span class="mcc-icon">' + (done ? ICONS.check : ICONS.close) + '</span><span class="mcc-label">' + short + "</span></button>";
    }).join("");
    const stockBlock = tieneObjetivo ? '<div class="meta-goal-figs"><span class="tabular gastado">' + money(acumulado) + '</span><span class="of-text"> de ' + money(objetivoEfectivo) + (objetivoEsEstimado ? " (estimado)" : "") + '</span><span class="budget-pct tabular">' + Math.round(pct) + '%</span></div><div class="budget-track"><div class="budget-fill" style="width:' + Math.max(0, Math.min(100, pct)) + '%;background:var(--accent);"></div></div>' : '<div class="meta-goal-figs"><span class="tabular gastado">' + money(acumulado) + '</span><span class="of-text"> aportado hasta ahora</span></div>';
    const aporteBlock = meta.aporteMensualMeta != null ? '<div class="meta-goal-aporte muted">Meta de aporte<br><span class="tabular" style="color:var(--text);font-weight:600;">' + money(meta.aporteMensualMeta) + "</span>/mes</div>" : "";
    return '<div class="card meta-goal-card"><div class="meta-goal-head"><span class="meta-goal-name">' + esc(meta.nombre) + "</span>" + termChip(meta.plazo) + (racha > 0 ? '<span class="meta-racha-badge">' + racha + " \u{1F525}</span>" : "") + '<button class="budget-edit-btn" data-edit-goal="' + meta.id + '" aria-label="Editar ' + esc(meta.nombre) + '">' + ICONS.edit + "</button></div>" + stockBlock + comisionRow + '<div class="meta-goal-spark-row"><div class="meta-goal-spark">' + buildSparkline(historialVals, 120, 32, "var(--accent)") + "</div>" + aporteBlock + '</div><div class="meta-check-row">' + checksRow + '</div><div class="meta-racha">' + (racha > 0 ? "Racha activa \u2014 cumpliste tu aporte " + racha + " " + (racha === 1 ? "mes" : "meses") + " seguidos hasta hoy" : "Sin racha activa \u2014 marca los meses en que cumpliste tu aporte") + "</div></div>";
  }
  __name(renderGoalCard, "renderGoalCard");
  function fullYearMonths(year) {
    const out = periodosDelAnio(year);
    out.forEach((key) => {
      if (!MONTH_LABEL[key]) MONTH_LABEL[key] = monthLabelFor(key);
    });
    return out;
  }
  __name(fullYearMonths, "fullYearMonths");
  function renderEvolutionView() {
    const year = periodoActual().slice(0, 4);
    const months = fullYearMonths(year);
    const mesActual = periodoActual();
    const selMonth = state.evolutionSelectedMonth && months.includes(state.evolutionSelectedMonth) ? state.evolutionSelectedMonth : mesActual;
    const sel = monthTotals(selMonth);
    const legendRow = '<div class="evo-legend-row"><span class="evo-legend-item"><span class="evo-dot" style="background:var(--income-fill)"></span>Ingresos</span><span class="evo-legend-item"><span class="evo-dot" style="background:var(--expense-fill)"></span>Gastos</span><span class="evo-legend-item"><span class="evo-dot" style="background:var(--invest-fill)"></span>Inversiones</span></div>';
    const detailRow = '<div class="evo-detail-row"><div class="evo-detail-item"><span class="evo-detail-label">Ingresos</span><span class="evo-detail-value tabular">' + money(sel.ingresos) + '</span></div><div class="evo-detail-item"><span class="evo-detail-label">Gastos</span><span class="evo-detail-value tabular">' + money(sel.gastos) + '</span></div><div class="evo-detail-item"><span class="evo-detail-label">Inversiones</span><span class="evo-detail-value tabular">' + money(sel.inversiones) + '</span></div><div class="evo-detail-item"><span class="evo-detail-label">Tasa de ahorro</span><span class="evo-detail-value tabular">' + Math.round(sel.tasaAhorro) + '%</span></div><div class="evo-detail-item"><span class="evo-detail-label">Tasa de gastos</span><span class="evo-detail-value tabular">' + Math.round(sel.tasaGastos) + "%</span></div></div>";
    const yr = yearTotals(selMonth.slice(0, 4));
    const yearRow = '<div class="evo-detail-row"><div class="evo-detail-item"><span class="evo-detail-label">Ingresos</span><span class="evo-detail-value tabular">' + money(yr.ingresos) + '</span></div><div class="evo-detail-item"><span class="evo-detail-label">Gastos</span><span class="evo-detail-value tabular">' + money(yr.gastos) + '</span></div><div class="evo-detail-item"><span class="evo-detail-label">Inversiones</span><span class="evo-detail-value tabular">' + money(yr.inversiones) + '</span></div><div class="evo-detail-item"><span class="evo-detail-label">Tasa de ahorro</span><span class="evo-detail-value tabular">' + Math.round(yr.tasaAhorro) + '%</span></div><div class="evo-detail-item"><span class="evo-detail-label">Tasa de gastos</span><span class="evo-detail-value tabular">' + Math.round(yr.tasaGastos) + "%</span></div></div>";
    const html = '<div class="section-title" style="margin-top:4px;">Ingresos, gastos e inversiones por mes</div><div class="card evo-card">' + legendRow + buildEvolutionBars(months, selMonth) + '<div class="evo-caption muted">Toca un mes para ver el detalle</div><div class="evo-detail-month">' + MONTH_LABEL[selMonth] + (etiquetaRango(selMonth) ? " \xB7 " + etiquetaRango(selMonth) : "") + "</div>" + detailRow + '</div><div class="section-title">Total del a\xF1o ' + yr.year + '</div><div class="card evo-card"><div class="evo-detail-month">' + (etiquetaRangoAnio(yr.year) || "Enero \u2013 Diciembre " + yr.year) + "</div>" + yearRow + // Composition (donut by category, Fijo/Variable/Inversión) lives in Balance, not here --
    // this is just a text link out, never a duplicated chart (Evolución stays "how things
    // change over time", Balance stays "composition").
    '<button class="budget-ver-mas" data-goto-balance-anual>Ver desglose del a\xF1o \u2192</button></div><div class="evo-caption muted" style="padding:0 4px;">\xBFBuscas tus metas de inversi\xF3n y tus plataformas? Ahora viven juntas en <b>Inversiones</b>.</div><div style="height:12px;"></div>';
    document.getElementById("resumen-content").innerHTML = html;
  }
  __name(renderEvolutionView, "renderEvolutionView");

  // src/ui/donut.ts
  function buildDonut(segments, size, strokeW) {
    const total = segments.reduce((s, x) => s + x.value, 0);
    const r = size / 2 - strokeW / 2 - 2;
    const cx = size / 2, cy = size / 2;
    const gapDeg = segments.length > 1 ? 6 : 0;
    let startAngle = -90;
    let paths = "";
    if (total <= 0) {
      paths = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--border)" stroke-width="' + strokeW + '"/>';
    } else if (segments.length === 1) {
      paths = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + segments[0].color + '" stroke-width="' + strokeW + '"/>';
    } else {
      const MIN_VISIBLE_SWEEP_DEG = 3;
      segments.forEach((seg) => {
        const frac = seg.value / total;
        if (frac <= 0) return;
        const sweep = Math.max(frac * 360 - gapDeg, MIN_VISIBLE_SWEEP_DEG);
        const a0 = startAngle;
        const a1 = startAngle + sweep;
        const large = sweep > 180 ? 1 : 0;
        const p0 = polar(cx, cy, r, a0);
        const p1 = polar(cx, cy, r, a1);
        paths += '<path class="arc-seg" data-cat="' + seg.id + '"' + (seg.extraAttrs || "") + ' d="M ' + p0.x + " " + p0.y + " A " + r + " " + r + " 0 " + large + " 1 " + p1.x + " " + p1.y + '" fill="none" stroke="' + seg.color + '" stroke-width="' + strokeW + '" stroke-linecap="round"/>';
        startAngle += frac * 360;
      });
    }
    return '<svg viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '">' + paths + "</svg>";
  }
  __name(buildDonut, "buildDonut");
  function polar(cx, cy, r, angleDeg) {
    const a = angleDeg * Math.PI / 180;
    return { x: (cx + r * Math.cos(a)).toFixed(2), y: (cy + r * Math.sin(a)).toFixed(2) };
  }
  __name(polar, "polar");
  var DONUT_OTROS_THRESHOLD_PCT = 3;
  function renderDonutBlock(titulo, subtitulo, tipo, monthTx, periodoFiltro) {
    const byCat = {};
    monthTx.filter((t) => t.tipo === tipo && t.estado !== "no_es_gasto").forEach((t) => {
      t.categorias.forEach((c) => {
        const v = tipo === "gasto" ? catNetAmount(t, c) : tipo === "ingreso" ? c.monto * netIncomeFactor(t) : c.monto;
        const key = catBucketId(c.cat);
        byCat[key] = (byCat[key] || 0) + v;
      });
    });
    const entries = Object.keys(byCat).map((id) => ({ id, value: byCat[id], info: catInfo(id) })).sort((a, b) => b.value - a.value);
    const total = entries.reduce((s, e) => s + e.value, 0);
    const smallIds = total > 0 ? entries.filter((e) => e.value / total * 100 < DONUT_OTROS_THRESHOLD_PCT).map((e) => e.id) : [];
    const grouped = smallIds.length > 1;
    const otrosIds = grouped ? smallIds : [];
    const ringEntries = !grouped ? entries : (function() {
      const big = entries.filter((e) => !otrosIds.includes(e.id));
      const otrosValue = entries.filter((e) => otrosIds.includes(e.id)).reduce((s, e) => s + e.value, 0);
      return big.concat([{ id: "otros", value: otrosValue, info: { nombre: "Otros", icon: "more", colorHue: 0, tipo }, isOtros: true }]);
    })();
    const segs = ringEntries.map((e) => ({
      value: e.value,
      color: e.isOtros ? "var(--text-tertiary)" : categoryFillCss(e.info.colorHue),
      id: e.id,
      nombre: e.info.nombre,
      extraAttrs: e.isOtros ? ' data-otros-ids="' + otrosIds.join(",") + '"' : ""
    }));
    const donutSvg = buildDonut(segs, 172, 24);
    const legend = entries.length === 0 ? '<div class="empty-state" style="padding:14px 4px;">' + icon("inbox") + "<div>Sin movimientos este mes.</div></div>" : entries.map((e) => {
      const pct = total > 0 ? Math.round(e.value / total * 100) : 0;
      const enOtros = otrosIds.includes(e.id);
      const mesDeLaNota = /^\d{4}-\d{2}$/.test(String(periodoFiltro || "")) ? periodoFiltro : null;
      const nota = mesDeLaNota ? notaCategoria(mesDeLaNota, e.id) : "";
      const botonNota = !mesDeLaNota ? "" : '<button class="legend-note-btn' + (nota ? " tiene-nota" : "") + '" data-nota-cat="' + esc(e.id) + '" data-nota-mes="' + esc(mesDeLaNota) + '" aria-label="' + (nota ? "Ver la nota de " : "Agregar una nota a ") + esc(e.info.nombre) + '">' + icon("edit") + "</button>";
      const filaHtml = '<button class="legend-row' + (enOtros ? " legend-row-otros" : "") + '" data-cat="' + e.id + '"><span class="legend-dot" style="--fill:' + categoryFillCss(e.info.colorHue) + '"></span><span class="legend-icon">' + catIconMarkup(e.info.icon) + '</span><span class="legend-name">' + esc(e.info.nombre) + (enOtros ? ' <span class="legend-otros-badge">Otros</span>' : "") + '</span><span class="legend-pct">' + pct + '%</span><span class="legend-value tabular">' + money(e.value) + "</span></button>";
      return '<div class="legend-row-wrap">' + filaHtml + botonNota + "</div>";
    }).join("");
    return '<div class="card donut-card" ' + (periodoFiltro ? 'data-periodo="' + periodoFiltro + '"' : "") + '><div class="donut-card-title">' + titulo + '</div><div class="donut-card-sub">' + subtitulo + '</div><div class="donut-row"><div class="donut-svg-wrap">' + donutSvg + '<div class="donut-center"><span class="dc-total tabular">' + (total > 0 ? moneyPlainMasked(total) : "$0") + '</span><span class="dc-label">total</span></div></div><div class="donut-legend">' + legend + "</div></div>" + renderDonutFueraDelDonut(tipo, monthTx, total) + "</div>";
  }
  __name(renderDonutBlock, "renderDonutBlock");
  function renderDonutFueraDelDonut(tipo, monthTx, totalDonut) {
    const sinCategoria = monthTx.filter((t) => t.tipo === tipo && t.estado !== "no_es_gasto" && !(t.categorias || []).length).reduce((s, t) => s + (t.monto || 0), 0);
    if (sinCategoria <= 0) return "";
    const queHacer = tipo === "ingreso" ? "Son entradas sin categor\xEDa \u2014 cobros que te devolvieron, movimientos entre tus cuentas o dep\xF3sitos sin clasificar. Clasif\xEDcalos y aparecen ac\xE1." : "Est\xE1n sin categor\xEDa todav\xEDa. Clasif\xEDcalos y aparecen ac\xE1.";
    return '<div class="file-format-hint" style="margin:10px 0 0;">Quedan <b>' + money(sinCategoria) + "</b> fuera de este gr\xE1fico. " + queHacer + "</div>";
  }
  __name(renderDonutFueraDelDonut, "renderDonutFueraDelDonut");
  function monthlyInvestmentGoalCLP() {
    return metasContables().reduce((s, m) => s + (m.aporteMensualMeta || 0), 0);
  }
  __name(monthlyInvestmentGoalCLP, "monthlyInvestmentGoalCLP");
  function referenceMonthlyIncome() {
    const monthIncome = monthTotals(periodoActual()).ingresos;
    if (monthIncome > 0) return monthIncome;
    const last = lastSalaryTx();
    return last ? last.monto : 0;
  }
  __name(referenceMonthlyIncome, "referenceMonthlyIncome");
  function investmentGoalPct() {
    const ref = referenceMonthlyIncome();
    return ref > 0 ? monthlyInvestmentGoalCLP() / ref * 100 : 0;
  }
  __name(investmentGoalPct, "investmentGoalPct");
  function sumSpendingGoalPct() {
    return SPENDING_GOAL_PCT.fijo + SPENDING_GOAL_PCT.variable + investmentGoalPct();
  }
  __name(sumSpendingGoalPct, "sumSpendingGoalPct");
  function goalZones(metaPct, masEsMejor) {
    if (masEsMejor) return [{ hasta: metaPct * 0.6, tono: "bad" }, { hasta: metaPct, tono: "ok" }, { hasta: 100, tono: "good" }];
    return [{ hasta: metaPct, tono: "good" }, { hasta: metaPct * 1.3, tono: "ok" }, { hasta: 100, tono: "bad" }];
  }
  __name(goalZones, "goalZones");
  function goalZoneRow(nombre, pct, monto, zones, sinIngresos, metaPct) {
    let gradient = "linear-gradient(to right";
    let prev = 0;
    zones.forEach((z) => {
      const color = "var(--" + (z.tono === "good" ? "income" : z.tono === "ok" ? "cat-butter" : "expense") + "-fill)";
      gradient += ", " + color + " " + prev + "%, " + color + " " + z.hasta + "%";
      prev = z.hasta;
    });
    gradient += ")";
    const pctText = sinIngresos ? "\u2014" : Math.round(pct) + "%";
    const marker = sinIngresos ? "" : '<div class="meta-marker" style="left:' + Math.max(0, Math.min(100, pct)) + '%"></div>';
    const goalMarker = sinIngresos || metaPct == null ? "" : '<div class="meta-goal-marker" style="left:' + Math.max(0, Math.min(100, metaPct)) + '%">' + Math.round(metaPct) + "%</div>";
    let statusHtml;
    if (sinIngresos) {
      statusHtml = '<span class="meta-status" style="background:var(--surface-sunken);color:var(--text-secondary);">Sin ingresos este mes</span>';
    } else {
      const zoneAt = zones.find((z) => pct <= z.hasta) || zones[zones.length - 1];
      const statusLabel = { good: "En buen rango", ok: "Un poco fuera de meta", bad: "Lejos de tu meta" }[zoneAt.tono];
      statusHtml = '<span class="meta-status ' + zoneAt.tono + '">' + statusLabel + "</span>";
    }
    return '<div class="meta-row"><div class="meta-row-head"><span class="meta-row-name">' + nombre + '</span><span class="meta-row-figs"><span class="meta-row-pct tabular">' + pctText + '</span><span class="meta-row-amt tabular">' + money(monto) + '</span></span></div><div class="meta-track-wrap">' + goalMarker + '<div class="meta-track" style="background:' + gradient + '">' + marker + "</div></div>" + statusHtml + "</div>";
  }
  __name(goalZoneRow, "goalZoneRow");
  function renderGoalSummaryCard(periodTx, ingresos, metaInvPct) {
    let fijo = 0, variable = 0, inversion = 0;
    periodTx.forEach((t) => {
      if (t.estado === "no_es_gasto") return;
      if (t.tipo === "gasto") {
        if (t.recurrencia === "variable") variable += netExpenseTx(t);
        else fijo += netExpenseTx(t);
      } else if (t.tipo === "inversion") {
        inversion += catTotalAmount(t);
      }
    });
    const sinIngresos = ingresos <= 0;
    const pctFijo = sinIngresos ? 0 : fijo / ingresos * 100, pctVar = sinIngresos ? 0 : variable / ingresos * 100, pctInv = sinIngresos ? 0 : inversion / ingresos * 100;
    const sumaMetas = SPENDING_GOAL_PCT.fijo + SPENDING_GOAL_PCT.variable + metaInvPct;
    const avisoSuma = sumaMetas > 100 ? '<div class="meta-caption warn">Ojo: tus 3 metas suman ' + Math.round(sumaMetas) + "% de tus ingresos \u2014 eso es m\xE1s del 100%, no calzan entre ellas. Ajusta Fijo/Variable en Presupuesto.</div>" : "";
    return '<div class="card meta-card"><div class="donut-card-title">Fijo \xB7 Variable \xB7 Inversi\xF3n</div><div class="donut-card-sub">Como porcentaje de tus ingresos del mes, contra tus propias metas</div>' + goalZoneRow("Gasto fijo", pctFijo, fijo, goalZones(SPENDING_GOAL_PCT.fijo, false), sinIngresos, SPENDING_GOAL_PCT.fijo) + goalZoneRow("Gasto variable", pctVar, variable, goalZones(SPENDING_GOAL_PCT.variable, false), sinIngresos, SPENDING_GOAL_PCT.variable) + goalZoneRow("Inversi\xF3n", pctInv, inversion, goalZones(metaInvPct, true), sinIngresos, metaInvPct) + '<div class="meta-caption">"Fijo" = tus gastos con recurrencia mensual o anual \xB7 "Variable" = el resto \xB7 tu meta de Inversi\xF3n (' + Math.round(metaInvPct) + "%) sale sola de lo que ya definiste en Inversiones. Edita Fijo/Variable en Presupuesto.</div>" + avisoSuma + "</div>";
  }
  __name(renderGoalSummaryCard, "renderGoalSummaryCard");
  function monthSwitcherHtml() {
    const month = MONTHS[state.monthIndex];
    return '<div class="month-switcher"><button data-month-nav="-1" ' + (state.monthIndex <= 0 ? "disabled" : "") + ' aria-label="Mes anterior">' + ICONS.chevL + '</button><span class="m-label">' + MONTH_LABEL[month] + (etiquetaRango(month) ? '<span class="m-range">' + etiquetaRango(month) + "</span>" : "") + '</span><button data-month-nav="1" ' + (state.monthIndex >= MONTHS.length - 1 ? "disabled" : "") + ' aria-label="Mes siguiente">' + ICONS.chevR + "</button></div>";
  }
  __name(monthSwitcherHtml, "monthSwitcherHtml");
  function yearSwitcherHtml(year) {
    const rango = etiquetaRangoAnio(year);
    return '<div class="month-switcher"><span class="m-label">A\xF1o ' + year + (rango ? '<span class="m-range">' + rango + "</span>" : "") + "</span></div>";
  }
  __name(yearSwitcherHtml, "yearSwitcherHtml");

  // src/views/presupuesto.ts
  function renderEntradasTile(t, periodo) {
    const sub = t.entradas !== t.ingresos ? '<div class="stat-sub">ingreso real: ' + money(t.ingresos) + "</div>" : "";
    return '<div class="card stat-tile stat-ingresos"><div class="stat-label">Entradas</div><div class="stat-value tabular"><button type="button" class="drill-num" data-drill-entradas="' + periodo + '">' + money(t.entradas) + "</button></div>" + sub + "</div>";
  }
  __name(renderEntradasTile, "renderEntradasTile");
  function renderOtrasEntradasCards(t) {
    let html = "";
    if (t.cobros > 0) html += '<div class="card reembolso-card"><span class="reembolso-icon">' + ICONS.users + '</span><div><div class="reembolso-label">Cobros</div><div class="reembolso-value tabular">' + money(t.cobros) + "</div></div></div>";
    if (t.movimientoCapital > 0) html += '<div class="card reembolso-card"><span class="reembolso-icon">' + ICONS.repeat + '</span><div><div class="reembolso-label">Movimientos de capital</div><div class="reembolso-value tabular">' + money(t.movimientoCapital) + "</div></div></div>";
    if (t.porClasificar > 0) html += '<div class="card reembolso-card"><span class="reembolso-icon">' + ICONS.question + '</span><div><div class="reembolso-label">Por clasificar (no cuenta como ingreso)</div><div class="reembolso-value tabular">' + money(t.porClasificar) + "</div></div></div>";
    return html;
  }
  __name(renderOtrasEntradasCards, "renderOtrasEntradasCards");
  function promTresLabel() {
    return getDiaInicioPeriodo() > 1 ? "Prom. 3 per\xEDodos" : "Prom. 3 meses";
  }
  __name(promTresLabel, "promTresLabel");
  function catMonthExpense(catId, monthKey2) {
    return txsOfMonth(monthKey2).filter((t) => t.tipo === "gasto" && t.estado !== "no_es_gasto").reduce((sum, t) => sum + t.categorias.filter((c) => c.cat === catId).reduce((s, c) => s + catNetAmount(t, c), 0), 0);
  }
  __name(catMonthExpense, "catMonthExpense");
  function priorMonths(monthKey2, n) {
    const idx = MONTHS.indexOf(monthKey2);
    const result = [];
    for (let i = idx - 1; i >= 0 && result.length < n; i--) {
      result.push(MONTHS[i]);
    }
    return result;
  }
  __name(priorMonths, "priorMonths");
  function catPromedio3Meses(catId, monthKey2) {
    const prior = priorMonths(monthKey2, 3);
    if (prior.length === 0) return null;
    const total = prior.reduce((s, m) => s + catMonthExpense(catId, m), 0);
    return total / prior.length;
  }
  __name(catPromedio3Meses, "catPromedio3Meses");
  function catGastoMesAnterior(catId, monthKey2) {
    const prior = priorMonths(monthKey2, 1);
    if (prior.length === 0) return null;
    return catMonthExpense(catId, prior[0]);
  }
  __name(catGastoMesAnterior, "catGastoMesAnterior");
  function budgetZoneColor(pct) {
    return pct >= 100 ? "var(--expense-fill)" : pct >= 80 ? "var(--cat-butter-fill)" : "var(--income-fill)";
  }
  __name(budgetZoneColor, "budgetZoneColor");
  function renderBudgetBar(pct) {
    const w = Math.max(0, Math.min(100, pct));
    return '<div class="budget-track"><div class="budget-fill" style="width:' + w + "%;background:" + budgetZoneColor(pct) + ';"></div></div>';
  }
  __name(renderBudgetBar, "renderBudgetBar");
  function budgetAlertBadge(pct, alertas) {
    if (!alertas) return "";
    const crossed = [100, 90, 80].find((t) => alertas[t] && pct >= t);
    if (crossed === void 0) return "";
    const tone = crossed >= 100 ? "bad" : crossed >= 90 ? "bad" : "ok";
    const label = crossed >= 100 ? "Llegaste al 100% de tu meta" : "Ya vas en el " + crossed + "% de tu meta";
    return '<span class="meta-status ' + tone + '" style="margin-top:8px;">' + label + "</span>";
  }
  __name(budgetAlertBadge, "budgetAlertBadge");
  function renderBudgetEditForm(catId, cfg) {
    const cat = catInfo(catId);
    const d = state.budgetDraft;
    const alertChip = /* @__PURE__ */ __name((t) => '<button class="alert-chip' + (d.alertas[t] ? " active" : "") + '" data-toggle-alert="' + t + '">' + t + "%</button>", "alertChip");
    return '<div class="card budget-cat-card editing"><div class="budget-cat-head"><span class="budget-cat-icon" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + '</span><span class="budget-cat-name">' + esc(cat.nombre) + '</span></div><label class="draft-label">Meta mensual</label><input type="text" inputmode="decimal" class="draft-input tabular" data-budget-goal-input value="' + d.meta + '" placeholder="0"><label class="draft-label" style="margin-top:12px;">Avisarme al</label><div class="alert-chip-row">' + alertChip(80) + alertChip(90) + alertChip(100) + '</div><div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-budget-edit>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-budget="' + catId + '">Guardar</button></div>' + (cfg ? state.confirmDeleteBudgetCatId === catId ? '<div class="file-format-hint" style="margin:12px 0 8px;">\xBFSeguro que quieres eliminar el presupuesto de "' + esc(cat.nombre) + '"? No se puede deshacer.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-budget>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-budget="' + catId + '">S\xED, eliminar</button></div>' : '<button class="budget-delete-link" data-ask-delete-budget="' + catId + '">Eliminar presupuesto</button>' : "") + "</div>";
  }
  __name(renderBudgetEditForm, "renderBudgetEditForm");
  function renderBudgetCatCard(catId) {
    const cat = catInfo(catId);
    const month = MONTHS[state.monthIndex];
    const cfg = BUDGETS[catId];
    if (state.editingBudgetCat === catId) {
      return renderBudgetEditForm(catId, cfg);
    }
    if (!cfg) {
      const gastadoSinMeta = catMonthExpense(catId, month);
      const promedioSinMeta = catPromedio3Meses(catId, month);
      const hayAlgoQueMostrar = gastadoSinMeta > 0 || promedioSinMeta !== null && promedioSinMeta > 0;
      const cifrasSinMeta = !hayAlgoQueMostrar ? "" : '<div class="budget-cat-figs budget-cat-figs-sinmeta"><span class="tabular gastado-sinmeta">' + money(gastadoSinMeta) + '</span><span class="of-text"> este mes</span></div><div class="budget-context muted">' + promTresLabel() + ": " + (promedioSinMeta === null ? "sin datos" : money(Math.round(promedioSinMeta))) + "</div>";
      return '<div class="card budget-cat-card empty"><span class="budget-cat-icon" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + '</span><span class="budget-cat-name">' + esc(cat.nombre) + '</span><button class="budget-add-link" data-edit-budget="' + catId + '">+ Agregar presupuesto</button>' + cifrasSinMeta + "</div>";
    }
    const gastado = catMonthExpense(catId, month);
    const meta = cfg.meta;
    const pct = meta > 0 ? gastado / meta * 100 : 0;
    const promedio3 = catPromedio3Meses(catId, month);
    const mesAnterior = catGastoMesAnterior(catId, month);
    const contexto = promTresLabel() + ": " + (promedio3 === null ? "sin datos" : money(Math.round(promedio3))) + " \xB7 " + (getDiaInicioPeriodo() > 1 ? "Per\xEDodo anterior" : "Mes anterior") + ": " + (mesAnterior === null ? "sin datos" : money(mesAnterior));
    return '<div class="card budget-cat-card"><div class="budget-cat-head"><span class="budget-cat-icon" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + '</span><span class="budget-cat-name">' + esc(cat.nombre) + '</span><button class="budget-edit-btn" data-edit-budget="' + catId + '" aria-label="Editar presupuesto de ' + esc(cat.nombre) + '">' + ICONS.edit + '</button></div><div class="budget-cat-figs"><span class="tabular gastado">' + money(gastado) + '</span><span class="of-text"> de ' + money(meta) + '</span><span class="budget-pct tabular">' + Math.round(pct) + "%</span></div>" + renderBudgetBar(pct) + budgetAlertBadge(pct, cfg.alertas) + '<div class="budget-context muted">' + contexto + '</div><button class="budget-ver-mas" data-budget-see-more="' + catId + '">Ver transacciones \u2192</button></div>';
  }
  __name(renderBudgetCatCard, "renderBudgetCatCard");
  function catIdsConPresupuesto() {
    return Object.keys(CATEGORIES).filter((id) => CATEGORIES[id].tipo === "gasto").filter((id) => BUDGETS[id]);
  }
  __name(catIdsConPresupuesto, "catIdsConPresupuesto");
  function sumaPresupuestosCategorias() {
    return catIdsConPresupuesto().reduce((s, id) => s + (BUDGETS[id].meta || 0), 0);
  }
  __name(sumaPresupuestosCategorias, "sumaPresupuestosCategorias");
  function renderBudgetCatsCalce(meta) {
    const sumaCats = sumaPresupuestosCategorias();
    if (sumaCats === 0) return "";
    const diff = meta - sumaCats;
    if (Math.abs(diff) < 1) {
      return '<div class="budget-cats-calce ok">' + ICONS.checkCircle + " Tus categor\xEDas calzan justo con el presupuesto total (" + money(sumaCats) + ").</div>";
    }
    if (diff > 0) {
      return '<div class="budget-cats-calce">Categor\xEDas: ' + money(sumaCats) + " asignados \xB7 quedan " + money(diff) + " del total sin repartir.</div>";
    }
    return '<div class="budget-cats-calce warn">Categor\xEDas: ' + money(sumaCats) + " asignados \xB7 " + money(Math.abs(diff)) + " m\xE1s que tu presupuesto total.</div>";
  }
  __name(renderBudgetCatsCalce, "renderBudgetCatsCalce");
  function reinicioPresupuestoHtml(month) {
    if (getDiaInicioPeriodo() <= 1 || month !== periodoActual()) return "";
    const r = proximoReinicio();
    return '<div class="budget-total-note muted" data-presupuesto-reinicio>Se reinicia el ' + fechaCorta(r.fecha) + " \xB7 quedan " + r.quedan + " d\xEDa" + (r.quedan === 1 ? "" : "s") + "</div>";
  }
  __name(reinicioPresupuestoHtml, "reinicioPresupuestoHtml");
  function renderBudgetTotalCard(month) {
    const monthTx = txsOfMonth(month);
    const gastoTotal = monthTx.filter((t) => t.tipo === "gasto" && t.estado !== "no_es_gasto").reduce((s, t) => s + netExpenseTx(t), 0);
    const meta = monthlyBudgetTotal;
    const pct = meta > 0 ? gastoTotal / meta * 100 : 0;
    const restante = meta - gastoTotal;
    if (state.editingBudgetTotal) {
      return '<div class="card budget-total-card editing"><div class="budget-total-label">Presupuesto total del mes</div><input type="text" inputmode="decimal" class="draft-input tabular" data-budget-total-input value="' + state.budgetTotalDraft + '" placeholder="0" style="margin-top:8px;"><div style="display:flex;gap:10px;margin-top:12px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-budget-total>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-budget-total>Guardar</button></div></div>';
    }
    return '<div class="card budget-total-card"><div class="budget-total-head"><span class="budget-total-label">Presupuesto total del mes</span><button class="budget-edit-btn" data-edit-budget-total aria-label="Editar presupuesto total">' + ICONS.edit + '</button></div><div class="budget-total-note muted">Son tus gastos del mes \u2014 no incluye lo que aportas a inversi\xF3n (eso se ve aparte en Balance).</div>' + reinicioPresupuestoHtml(month) + '<div class="budget-total-figs"><span class="tabular gastado">' + money(gastoTotal) + '</span><span class="of-text"> de ' + money(meta) + "</span></div>" + renderBudgetBar(pct) + '<div class="budget-total-remaining muted">' + (restante >= 0 ? "Te quedan " + money(restante) + " \xB7 llevas el " + Math.round(pct) + "% de tu presupuesto" : "Te pasaste por " + money(Math.abs(restante)) + " \xB7 ya usaste el " + Math.round(pct) + "% de tu presupuesto") + "</div>" + renderBudgetCatsCalce(meta) + "</div>";
  }
  __name(renderBudgetTotalCard, "renderBudgetTotalCard");
  function renderMetasGastoCard() {
    const metaInvPct = investmentGoalPct();
    const suma = SPENDING_GOAL_PCT.fijo + SPENDING_GOAL_PCT.variable + metaInvPct;
    const ref = referenceMonthlyIncome();
    const fijoCLP = ref > 0 ? Math.round(ref * SPENDING_GOAL_PCT.fijo / 100) : null;
    const variableCLP = ref > 0 ? Math.round(ref * SPENDING_GOAL_PCT.variable / 100) : null;
    const inversionCLP = monthlyInvestmentGoalCLP();
    if (state.editingSpendingGoals) {
      return '<div class="card metas-gasto-card editing"><div class="budget-total-label">Metas de Fijo / Variable (% de tus ingresos)</div><div class="metas-gasto-inputs"><label class="metas-gasto-input-row"><span>Fijo</span><input type="text" inputmode="decimal" class="draft-input tabular" data-spending-goals-input="fijo" value="' + state.spendingGoalsDraft.fijo + '" placeholder="0">%</label><label class="metas-gasto-input-row"><span>Variable</span><input type="text" inputmode="decimal" class="draft-input tabular" data-spending-goals-input="variable" value="' + state.spendingGoalsDraft.variable + '" placeholder="0">%</label></div><div class="metas-gasto-inversion-note muted">+ Inversi\xF3n: ' + Math.round(metaInvPct) + '% (desde Inversiones, no se edita ac\xE1)</div><div style="display:flex;gap:10px;margin-top:12px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-spending-goals>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-spending-goals>Guardar</button></div></div>';
    }
    return '<div class="card metas-gasto-card"><div class="budget-total-head"><span class="budget-total-label">Metas de Fijo / Variable / Inversi\xF3n</span><button class="budget-edit-btn" data-edit-spending-goals aria-label="Editar metas de Fijo/Variable">' + ICONS.edit + '</button></div><div class="metas-gasto-figs"><span class="metas-gasto-fig"><b class="tabular">' + SPENDING_GOAL_PCT.fijo + "%</b> Fijo" + (fijoCLP != null ? '<span class="metas-gasto-fig-abs tabular">' + money(fijoCLP) + "</span>" : "") + '</span><span class="metas-gasto-fig"><b class="tabular">' + SPENDING_GOAL_PCT.variable + "%</b> Variable" + (variableCLP != null ? '<span class="metas-gasto-fig-abs tabular">' + money(variableCLP) + "</span>" : "") + '</span><span class="metas-gasto-fig"><b class="tabular">' + Math.round(metaInvPct) + "%</b> Inversi\xF3n" + (inversionCLP > 0 ? '<span class="metas-gasto-fig-abs tabular">' + money(inversionCLP) + "</span>" : "") + '</span></div><div class="' + (Math.round(suma) > 100 ? "budget-cats-calce warn" : "budget-cats-calce") + '" style="border-top:none;padding-top:0;">' + (Math.round(suma) > 100 ? "Suman " + Math.round(suma) + "% de tus ingresos \u2014 m\xE1s del 100%, no calzan." : "Suman " + Math.round(suma) + "% de tus ingresos.") + "</div></div>";
  }
  __name(renderMetasGastoCard, "renderMetasGastoCard");
  function renderBudgetView() {
    const month = MONTHS[state.monthIndex];
    const gastoCatIds = Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === "gasto");
    const conPresupuesto = catIdsConPresupuesto();
    const sinPresupuesto = gastoCatIds.filter((id) => !BUDGETS[id]);
    const conHtml = conPresupuesto.length ? conPresupuesto.map(renderBudgetCatCard).join("") : '<div class="empty-state" style="padding:20px 4px;">' + ICONS.inbox + "<div>Todav\xEDa no tienes categor\xEDas con presupuesto.</div></div>";
    const sinHtml = sinPresupuesto.map(renderBudgetCatCard).join("");
    document.getElementById("resumen-content").innerHTML = monthSwitcherHtml() + renderBudgetTotalCard(month) + renderMetasGastoCard() + '<div class="section-title">Categor\xEDas con presupuesto</div>' + conHtml + (sinPresupuesto.length ? '<div class="section-title">Sin presupuesto</div>' + sinHtml : "") + '<div style="height:12px;"></div>';
  }
  __name(renderBudgetView, "renderBudgetView");
  function balancePeriodoSelectorHtml() {
    return segmentedHtml("balance-periodo", [{ id: "mes", label: "Mes" }, { id: "a\xF1o", label: "A\xF1o" }], state.balancePeriodo);
  }
  __name(balancePeriodoSelectorHtml, "balancePeriodoSelectorHtml");
  function diaDelPeriodoHtml(month) {
    if (getDiaInicioPeriodo() <= 1 || month !== periodoActual()) return "";
    const d = diaDelPeriodo();
    return '<div class="muted tabular" style="text-align:center;font-size:12.5px;margin:-4px 0 10px;">D\xEDa ' + d.dia + " de " + d.total + " del per\xEDodo</div>";
  }
  __name(diaDelPeriodoHtml, "diaDelPeriodoHtml");
  function sueldoEsperadoLineHtml(month) {
    const f = sueldoEsperadoPara(month);
    return f ? '<div class="muted" data-sueldo-esperado style="font-size:12.5px;padding:0 4px 10px;">Sueldo esperado: ' + fechaCorta(f) + "</div>" : "";
  }
  __name(sueldoEsperadoLineHtml, "sueldoEsperadoLineHtml");
  function renderBalanceView() {
    if (state.balancePeriodo === "a\xF1o") {
      renderBalanceViewAnio();
      return;
    }
    const month = MONTHS[state.monthIndex];
    const monthTx = txsOfMonth(month);
    const mt = monthTotals(month);
    const html = balancePeriodoSelectorHtml() + monthSwitcherHtml() + diaDelPeriodoHtml(month) + '<div class="stat-grid">' + renderEntradasTile(mt, month) + '<div class="card stat-tile stat-gastos"><div class="stat-label">Gastos</div><div class="stat-value tabular">' + money(mt.gastos) + '</div></div><div class="card stat-tile stat-inversiones"><div class="stat-label">Inversiones</div><div class="stat-value tabular">' + money(mt.inversiones) + '</div></div><div class="card stat-tile stat-balance"><div class="stat-label">Balance</div><div class="stat-value tabular" style="color:' + (mt.balance >= 0 ? "var(--income-ink)" : "var(--expense-ink)") + '">' + money(mt.balance) + "</div></div></div>" + sueldoEsperadoLineHtml(month) + renderReembolsoCard(monthlyReimbursementTotal(month), "Reembolsado este mes") + renderOtrasEntradasCards(mt) + renderGoalSummaryCard(monthTx, mt.ingresos, investmentGoalPct()) + renderDonutBlock("Ingresos por categor\xEDa", "De d\xF3nde lleg\xF3 la plata este mes", "ingreso", monthTx, month) + renderDonutBlock("Gastos por categor\xEDa", "A d\xF3nde se te fue la plata este mes", "gasto", monthTx, month) + renderDonutBlock("Inversiones por categor\xEDa", "Tus aportes por plataforma este mes", "inversion", monthTx, month);
    document.getElementById("resumen-content").innerHTML = html;
  }
  __name(renderBalanceView, "renderBalanceView");
  function renderBalanceViewAnio() {
    const year = periodoActual().slice(0, 4);
    const yr = yearTotals(year);
    const yearTx = fullYearMonths(year).flatMap((m) => txsOfMonth(m));
    const mesesTranscurridos = fullYearMonths(year).filter((m) => m <= periodoActual());
    const objetivoInversionAcumulado = monthlyInvestmentGoalCLP() * mesesTranscurridos.length;
    const metaInvPctAnio = yr.ingresos > 0 ? objetivoInversionAcumulado / yr.ingresos * 100 : 0;
    const html = balancePeriodoSelectorHtml() + yearSwitcherHtml(year) + '<div class="stat-grid">' + renderEntradasTile(yr, String(yr.year)) + '<div class="card stat-tile stat-gastos"><div class="stat-label">Gastos</div><div class="stat-value tabular">' + money(yr.gastos) + '</div></div><div class="card stat-tile stat-inversiones"><div class="stat-label">Inversiones</div><div class="stat-value tabular">' + money(yr.inversiones) + '</div></div><div class="card stat-tile stat-balance"><div class="stat-label">Balance</div><div class="stat-value tabular" style="color:' + (yr.balance >= 0 ? "var(--income-ink)" : "var(--expense-ink)") + '">' + money(yr.balance) + "</div></div></div>" + renderReembolsoCard(reimbursementTotalForMonths(fullYearMonths(year)), "Reembolsado este a\xF1o") + renderOtrasEntradasCards(yr) + renderGoalSummaryCard(yearTx, yr.ingresos, metaInvPctAnio) + renderDonutBlock("Ingresos por categor\xEDa", "De d\xF3nde lleg\xF3 la plata este a\xF1o", "ingreso", yearTx, year) + renderDonutBlock("Gastos por categor\xEDa", "A d\xF3nde se te fue la plata este a\xF1o", "gasto", yearTx, year) + renderDonutBlock("Inversiones por categor\xEDa", "Tus aportes por plataforma este a\xF1o", "inversion", yearTx, year);
    document.getElementById("resumen-content").innerHTML = html;
  }
  __name(renderBalanceViewAnio, "renderBalanceViewAnio");
  function renderReembolsoCard(r, label) {
    if (r.count === 0) return "";
    return '<div class="card reembolso-card"><span class="reembolso-icon">' + ICONS.checkCircle + '</span><div><div class="reembolso-label">' + label + '</div><div class="reembolso-value tabular">' + money(r.total) + "</div></div></div>";
  }
  __name(renderReembolsoCard, "renderReembolsoCard");
  function renderComingSoon(sub) {
    document.getElementById("resumen-content").innerHTML = '<div class="card placeholder-card">' + ICONS.sparkle + "<h3>Pr\xF3ximamente</h3><p>Esta secci\xF3n todav\xEDa no est\xE1 lista.</p></div>";
  }
  __name(renderComingSoon, "renderComingSoon");

  // src/views/inversiones.ts
  function platformIds() {
    return Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === "inversion");
  }
  __name(platformIds, "platformIds");
  function isPlatformArchived(id) {
    return !!(PLATFORM_DATA[id] && PLATFORM_DATA[id].archivada);
  }
  __name(isPlatformArchived, "isPlatformArchived");
  function activePlatformIds() {
    return platformIds().filter((id) => !isPlatformArchived(id));
  }
  __name(activePlatformIds, "activePlatformIds");
  function archivedPlatformIds() {
    return platformIds().filter((id) => isPlatformArchived(id));
  }
  __name(archivedPlatformIds, "archivedPlatformIds");
  function goalCapablePlatformIds() {
    return activePlatformIds().filter((id) => !PLATFORM_DATA[id].sinValuacion);
  }
  __name(goalCapablePlatformIds, "goalCapablePlatformIds");
  function generalCatIdFor(platformId) {
    return platformId + "__general";
  }
  __name(generalCatIdFor, "generalCatIdFor");
  function platformGeneralAmount(platformId) {
    const generalId = generalCatIdFor(platformId);
    let total = 0;
    TRANSACTIONS.forEach((t) => {
      if (t.tipo !== "inversion") return;
      t.categorias.forEach((c) => {
        if (c.cat === generalId) total += c.monto;
      });
    });
    return total;
  }
  __name(platformGeneralAmount, "platformGeneralAmount");
  function platformAportadoNeto(id) {
    return goalsForPlatform(id).reduce((s, m) => s + metaAportadoNeto(m), 0) + platformGeneralAmount(id);
  }
  __name(platformAportadoNeto, "platformAportadoNeto");
  function investmentCatOptions(selectedId) {
    const out = [];
    platformIds().forEach((platId) => {
      const plat = CATEGORIES[platId];
      const generalId = generalCatIdFor(platId);
      const goals = goalsForPlatform(platId);
      const belongsHere = selectedId === generalId || goals.some((g) => g.id === selectedId);
      if (isPlatformArchived(platId) && !belongsHere) return;
      goals.forEach((g) => out.push({ value: g.id, label: plat.nombre + " \xB7 " + g.nombre, plataformaId: platId, icon: plat.icon }));
      const generalLabel = goals.length === 0 && PLATFORM_DATA[platId].sinValuacion ? plat.nombre : plat.nombre + " \xB7 General";
      out.push({ value: generalId, label: generalLabel, plataformaId: platId, icon: plat.icon });
    });
    return out;
  }
  __name(investmentCatOptions, "investmentCatOptions");
  function platformValorMonths(id) {
    return MONTHS.filter((m) => PLATFORM_DATA[id].valorHistorial[m] != null);
  }
  __name(platformValorMonths, "platformValorMonths");
  function platformCurrentValue(id) {
    if (PLATFORM_DATA[id].sinValuacion) return platformAportadoNeto(id);
    const months = platformValorMonths(id);
    return months.length ? PLATFORM_DATA[id].valorHistorial[months[months.length - 1]] : 0;
  }
  __name(platformCurrentValue, "platformCurrentValue");
  function bumpPlatformValueForContribution(platformId, deltaMonto) {
    if (!platformId || !deltaMonto) return;
    const plat = PLATFORM_DATA[platformId];
    if (!plat || plat.sinValuacion) return;
    const mesActual = periodoActual();
    ensureMonthExists(mesActual);
    const base = plat.valorHistorial[mesActual] != null ? plat.valorHistorial[mesActual] : platformCurrentValue(platformId);
    plat.valorHistorial[mesActual] = base + deltaMonto;
  }
  __name(bumpPlatformValueForContribution, "bumpPlatformValueForContribution");
  function platformDiasDesdeActualizacion(id) {
    const hoy = /* @__PURE__ */ new Date(todayISO() + "T00:00:00");
    const fecha = /* @__PURE__ */ new Date(PLATFORM_DATA[id].fechaActualizacion + "T00:00:00");
    return Math.max(0, Math.round((hoy.getTime() - fecha.getTime()) / 864e5));
  }
  __name(platformDiasDesdeActualizacion, "platformDiasDesdeActualizacion");
  function inversionesMonthsCalendarYear() {
    return periodosDelAnio(periodoActual().slice(0, 4));
  }
  __name(inversionesMonthsCalendarYear, "inversionesMonthsCalendarYear");
  function mesTieneValorParaTodas(monthKey2) {
    const ids = activePlatformIds();
    return ids.length > 0 && ids.every((id) => PLATFORM_DATA[id].sinValuacion || PLATFORM_DATA[id].valorHistorial[monthKey2] != null);
  }
  __name(mesTieneValorParaTodas, "mesTieneValorParaTodas");
  function aportadoAcumuladoHastaMesONull(monthKey2) {
    if (!mesTieneValorParaTodas(monthKey2)) return null;
    let total = 0;
    TRANSACTIONS.forEach((t) => {
      if (t.tipo !== "inversion" || t.estado === "no_es_gasto") return;
      if (periodoDeTx(t) <= monthKey2) total += aggregatedTxAmount(t);
    });
    return total;
  }
  __name(aportadoAcumuladoHastaMesONull, "aportadoAcumuladoHastaMesONull");
  function platformGeneralAmountHastaMes(platformId, monthKey2) {
    const generalId = generalCatIdFor(platformId);
    let total = 0;
    TRANSACTIONS.forEach((t) => {
      if (t.tipo !== "inversion") return;
      if (periodoDeTx(t) > monthKey2) return;
      t.categorias.forEach((c) => {
        if (c.cat === generalId) total += c.monto;
      });
    });
    return total;
  }
  __name(platformGeneralAmountHastaMes, "platformGeneralAmountHastaMes");
  function platformAportadoNetoHastaMes(id, monthKey2) {
    return goalsForPlatform(id).reduce((s, m) => s + (metaHistorialAt(m, monthKey2) || 0), 0) + platformGeneralAmountHastaMes(id, monthKey2);
  }
  __name(platformAportadoNetoHastaMes, "platformAportadoNetoHastaMes");
  function valorTotalEnMesONull(monthKey2) {
    if (!mesTieneValorParaTodas(monthKey2)) return null;
    return activePlatformIds().reduce(
      (s, id) => s + (PLATFORM_DATA[id].sinValuacion ? platformAportadoNetoHastaMes(id, monthKey2) : PLATFORM_DATA[id].valorHistorial[monthKey2] || 0),
      0
    );
  }
  __name(valorTotalEnMesONull, "valorTotalEnMesONull");
  function buildDualLineChart(months, seriesA, seriesB, colorA, colorB) {
    const W = 320, H = 180, padL = 38, padR = 8, padTop = 16, padBottom = 24;
    const plotW = W - padL - padR, plotH = H - padTop - padBottom;
    const valoresReales = seriesA.concat(seriesB).filter((v) => v != null);
    const maxV = valoresReales.length ? Math.max(...valoresReales, 0) : 1;
    const minV = valoresReales.length ? Math.min(...valoresReales, 0) : 0;
    const range = maxV - minV || 1;
    const stepX = plotW / (months.length - 1 || 1);
    function xAt(i) {
      return padL + i * stepX;
    }
    __name(xAt, "xAt");
    function yAt(v) {
      return padTop + (1 - (v - minV) / range) * plotH;
    }
    __name(yAt, "yAt");
    function segmentos(vals) {
      const segs = [];
      let actual = [];
      vals.forEach((v, i) => {
        if (v == null) {
          if (actual.length) segs.push(actual);
          actual = [];
          return;
        }
        actual.push([xAt(i), yAt(v)]);
      });
      if (actual.length) segs.push(actual);
      return segs;
    }
    __name(segmentos, "segmentos");
    function pathsFor(segs, extraAttrs) {
      return segs.map(
        (seg) => '<path d="' + seg.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + '" ' + extraAttrs + "/>"
      ).join("");
    }
    __name(pathsFor, "pathsFor");
    const segsA = segmentos(seriesA), segsB = segmentos(seriesB);
    const linesA = pathsFor(segsA, 'fill="none" stroke="' + colorA + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"');
    const linesB = pathsFor(segsB, 'fill="none" stroke="' + colorB + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"');
    const dotsA = segsA.flat().map((p) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="' + colorA + '"/>').join("");
    const dotsB = segsB.flat().map((p) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="' + colorB + '" stroke="var(--surface)" stroke-width="1"/>').join("");
    const labelsX = months.map(
      (m, i) => '<text x="' + xAt(i).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="9" fill="var(--text-tertiary)">' + monthAbbr(parseInt(m.slice(5, 7), 10)) + "</text>"
    ).join("");
    const yTicks = [maxV, (maxV + minV) / 2, minV];
    const gridY = yTicks.map((v) => {
      const y = yAt(v);
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="2 3"/><text x="' + (padL - 6) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end" font-size="9" fill="var(--text-tertiary)">' + moneyShort(v) + "</text>";
    }).join("");
    function ultimoPunto(vals) {
      for (let i = vals.length - 1; i >= 0; i--) {
        if (vals[i] != null) return [xAt(i), yAt(vals[i]), vals[i]];
      }
      return null;
    }
    __name(ultimoPunto, "ultimoPunto");
    const lastA = ultimoPunto(seriesA), lastB = ultimoPunto(seriesB);
    let labelsFin = "";
    if (lastA && lastB) {
      let yA = lastA[1] - 8, yB = lastB[1] - 8;
      const minGap = 13;
      if (Math.abs(yA - yB) < minGap) {
        const mid = (yA + yB) / 2;
        if (yA <= yB) {
          yA = mid - minGap / 2;
          yB = mid + minGap / 2;
        } else {
          yA = mid + minGap / 2;
          yB = mid - minGap / 2;
        }
      }
      labelsFin = '<text x="' + lastA[0].toFixed(1) + '" y="' + Math.max(10, yA).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + colorA + '">' + moneyPlainMasked(lastA[2]) + '</text><text x="' + lastB[0].toFixed(1) + '" y="' + Math.max(10, yB).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + colorB + '">' + moneyPlainMasked(lastB[2]) + "</text>";
    } else if (lastA) {
      labelsFin = '<text x="' + lastA[0].toFixed(1) + '" y="' + Math.max(10, lastA[1] - 8).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + colorA + '">' + moneyPlainMasked(lastA[2]) + "</text>";
    } else if (lastB) {
      labelsFin = '<text x="' + lastB[0].toFixed(1) + '" y="' + Math.max(10, lastB[1] - 8).toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + colorB + '">' + moneyPlainMasked(lastB[2]) + "</text>";
    }
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" style="display:block;overflow:visible;">' + gridY + linesA + linesB + dotsA + dotsB + labelsX + labelsFin + "</svg>";
  }
  __name(buildDualLineChart, "buildDualLineChart");
  function renderPlatformEditForm(id) {
    const cat = catInfo(id);
    const d = state.platformDraft;
    return '<div class="card platform-card editing"><div class="platform-head"><span class="platform-icon" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + '</span><span class="platform-name">' + esc(cat.nombre) + '</span></div><label class="draft-label">Valor actual aproximado</label><input type="text" inputmode="decimal" class="draft-input tabular" data-platform-field="valor" value="' + d.valor + '" placeholder="0"><label class="draft-label" style="margin-top:12px;">Crecimiento anual estimado (opcional)</label><input type="text" inputmode="decimal" class="draft-input tabular" data-platform-field="tasaAnual" value="' + d.tasaAnual + '" placeholder="Sin estimar, ej: 6"><div class="platform-hint muted">Escr\xEDbelo solo si quieres que el valor "crezca" solo entre actualizaciones \u2014 la app no te sugiere ning\xFAn n\xFAmero. D\xE9jalo vac\xEDo para que se mueva solo con tus aportes y retiros.</div>' + // comision now lives on each goal (it depends on the specific fund/investment) — here
    // it's only offered when the platform doesn't yet have any goal of its own.
    (goalsForPlatform(id).length === 0 ? '<label class="draft-label" style="margin-top:12px;">Comisi\xF3n anual / TAC (opcional)</label><input type="text" inputmode="decimal" class="draft-input tabular" data-platform-field="comision" value="' + d.comision + '" placeholder="Ej: 1.1"><div class="platform-hint muted">El % que te cobra esta plataforma al a\xF1o (TAC, comisi\xF3n de administraci\xF3n, etc.) \u2014 ponlo t\xFA, la app no te sugiere ning\xFAn n\xFAmero. Se calcula sobre tu ganancia, no sobre el total de la cuenta. Si m\xE1s adelante le agregas metas, la comisi\xF3n se define por cada una, ya que puede variar por fondo.</div>' : "") + '<label class="draft-label" style="margin-top:12px;">Plazo de esta plataforma (opcional)</label>' + segmentedHtml("platform-plazo", [{ id: "corto", label: "Corto" }, { id: "medio", label: "Medio" }, { id: "largo", label: "Largo" }], d.plazo, false) + '<div class="platform-hint muted">Solo si esta plataforma no tiene metas propias con su plazo ya definido.</div><div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-platform-edit>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-platform="' + id + '">Guardar</button></div>' + platformDeleteBlock(id) + "</div>";
  }
  __name(renderPlatformEditForm, "renderPlatformEditForm");
  function platformDeleteBlock(id) {
    const enUso = isCategoryInUse(id) || isCategoryInUse(generalCatIdFor(id));
    const tieneMetas = goalsForPlatform(id).length > 0;
    if (tieneMetas) {
      return '<div class="file-format-hint">No se puede cerrar ni eliminar: tiene metas asociadas. Elim\xEDnalas primero.</div>';
    }
    if (!enUso) {
      if (state.confirmDeletePlatformId === id) {
        return '<div class="file-format-hint" style="margin-bottom:8px;">\xBFEliminar esta plataforma? No se puede deshacer, y tambi\xE9n desaparece de Men\xFA &gt; Categor\xEDas.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-platform>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--expense-ink);" data-confirm-delete-platform="' + id + '">S\xED, eliminar</button></div>';
      }
      return '<button class="budget-delete-link" style="margin-top:10px;" data-delete-platform="' + id + '">Eliminar plataforma</button>';
    }
    if (state.confirmArchivePlatformId === id) {
      return '<div class="file-format-hint" style="margin-bottom:8px;">\xBFCerrar esta plataforma? Deja de contar en "Mis plataformas", en el total invertido y en Men\xFA &gt; Categor\xEDas \u2014 tus transacciones pasadas no se tocan, y puedes reabrirla cuando quieras.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-archive-platform>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-confirm-archive-platform="' + id + '">S\xED, cerrar</button></div>';
    }
    return '<button class="budget-delete-link" style="margin-top:10px;" data-archive-platform="' + id + '">Cerrar plataforma</button><div class="platform-hint muted">Deja de contar en "Mis plataformas" y en el total invertido \u2014 tus transacciones pasadas no se tocan.</div>';
  }
  __name(platformDeleteBlock, "platformDeleteBlock");
  function renderNewPlatformForm() {
    const d = state.newPlatformDraft;
    return '<div class="card platform-card editing"><div class="platform-head"><span class="platform-name">Nueva plataforma</span></div><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-newplatform-field="nombre" value="' + esc(d.nombre) + '" placeholder="Ej: Banco Santander"><label class="draft-label" style="margin-top:12px;">\xCDcono</label><div class="icon-picker">' + CATEGORY_ICON_CHOICES.map((ic) => '<button type="button" data-newplatform-icon="' + ic + '" class="' + (d.icon === ic ? "active" : "") + '">' + ICONS[ic] + "</button>").join("") + '</div><label class="draft-label" style="margin-top:12px;">Color</label><div class="hue-picker-row"><span class="hue-swatch" style="background:' + categoryFillCss(d.colorHue) + ";color:" + categoryFillCss(d.colorHue) + ";border-color:" + categoryFillCss(d.colorHue) + '"></span><input type="range" min="0" max="359" value="' + d.colorHue + '" data-newplatform-hue class="hue-slider"></div>' + (function() {
      const colision = categoriesCollidingWithHue(CATEGORIES, "inversion", d.colorHue, null);
      return colision.length ? '<div class="file-format-hint" style="color:var(--expense-ink);">Ese color queda muy parecido al de "' + colision.join('", "') + '" -- en los gr\xE1ficos de torta se pueden ver como un solo bloque. Prueba otro tono.</div>' : "";
    })() + '<label class="draft-label" style="margin-top:12px;">Valor actual aproximado</label><input type="text" inputmode="decimal" class="draft-input tabular" data-newplatform-field="valor" value="' + d.valor + '" placeholder="0"><div class="platform-hint muted">Si ya tienes plata en esta plataforma, pon cu\xE1nto vale hoy \u2014 si acabas de abrirla, d\xE9jalo en 0.</div><label class="draft-label" style="margin-top:12px;">Plazo (opcional)</label>' + segmentedHtml("newplatform-plazo", [{ id: "corto", label: "Corto" }, { id: "medio", label: "Medio" }, { id: "largo", label: "Largo" }], d.plazo, false) + '<div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-newplatform>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-newplatform>Guardar</button></div></div>';
  }
  __name(renderNewPlatformForm, "renderNewPlatformForm");
  function renderPlatformGroup(id) {
    if (state.editingPlatformId === id) return '<div class="platform-group">' + renderPlatformEditForm(id) + "</div>";
    const cat = catInfo(id);
    const sinValuacion = !!PLATFORM_DATA[id].sinValuacion;
    const valorActual = platformCurrentValue(id);
    const aportado = platformAportadoNeto(id);
    const diff = valorActual - aportado;
    const dias = sinValuacion ? 0 : platformDiasDesdeActualizacion(id);
    const stale = !sinValuacion && dias > UPDATE_THRESHOLD_DAYS;
    const tieneMetas = goalsForPlatform(id).length > 0;
    const comision = PLATFORM_DATA[id].comision;
    const ganancia = Math.max(0, diff);
    const comisionRow = comision != null && !tieneMetas && !sinValuacion ? '<div class="platform-comision-row"><span>Comisi\xF3n anual: <b class="tabular">' + comision + '%</b></span><span class="muted tabular">\u2248 ' + money(ganancia * comision / 100) + "/a\xF1o sobre tu ganancia</span></div>" : "";
    const open = state.openPlatformId === id;
    const header = '<button class="platform-head-toggle" data-toggle-platform="' + id + '" aria-expanded="' + (open ? "true" : "false") + '"><span class="platform-icon" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + '</span><span class="platform-head-body"><span class="platform-name">' + esc(cat.nombre) + "</span>" + (sinValuacion ? "" : '<span class="platform-update-tag' + (stale ? " stale" : "") + '">Actualizado hace ' + dias + " " + (dias === 1 ? "d\xEDa" : "d\xEDas") + "</span>") + '</span><span class="platform-head-value tabular">' + money(valorActual) + '</span><span class="platform-chev' + (open ? " open" : "") + '">' + ICONS.chevR + "</span></button>";
    if (!open) return '<div class="card platform-group">' + header + "</div>";
    const { metas, totalObjetivo, totalAcumulado, rachaCombinada } = platformGoalsSummary(id);
    const addingHere = state.editingGoalId === "nueva" && state.addGoalPlatformId === id;
    const combinedPct = totalObjetivo > 0 ? totalAcumulado / totalObjetivo * 100 : 0;
    const combinedSummary = metas.length > 0 && totalObjetivo > 0 ? '<div class="platform-meta-summary"><div class="platform-meta-summary-head"><span>Tus metas en ' + esc(cat.nombre) + "</span>" + (rachaCombinada > 0 ? '<span class="meta-racha-badge">' + rachaCombinada + " \u{1F525}</span>" : "") + '</div><div class="platform-meta-summary-figs tabular">' + money(totalAcumulado) + '<span class="of-text"> de ' + money(totalObjetivo) + '</span><span class="budget-pct tabular">' + Math.round(combinedPct) + '%</span></div><div class="budget-track"><div class="budget-fill" style="width:' + Math.max(0, Math.min(100, combinedPct)) + '%;background:var(--accent);"></div></div></div>' : "";
    const metasBody = sinValuacion ? "" : combinedSummary + metas.map(renderGoalCard).join("") + (addingHere ? renderGoalEditForm(null, id) : '<button class="budget-add-link platform-add-meta-link" data-add-goal="' + id + '">+ Agregar meta a ' + esc(cat.nombre) + "</button>");
    const body = '<div class="platform-body"><div class="platform-figs"><div class="platform-fig"><span class="platform-fig-label">' + (sinValuacion ? "Aportado" : "Total en esta plataforma") + '</span><span class="platform-fig-value tabular">' + money(valorActual) + '</span></div><div class="platform-fig"><span class="platform-fig-label">Aportado neto</span><span class="platform-fig-value tabular muted">' + money(aportado) + "</span></div></div>" + // The plazo chip is only shown if it doesn't have its own goals yet — as soon as
    // you add a goal, its plazo takes over and this one becomes redundant.
    (!tieneMetas && !sinValuacion ? '<div class="platform-diff-row">' + termChip(PLATFORM_DATA[id].plazo) + "</div>" : "") + comisionRow + '<div class="platform-actions-row"><button class="budget-ver-mas" data-platform-see-more="' + id + '">Ver transacciones \u2192</button>' + // Nothing to update on a sinValuacion platform (no valuation, no comision of its own) --
    // no pencil button.
    (sinValuacion ? "" : '<button class="budget-edit-btn" data-edit-platform="' + id + '" aria-label="Actualizar valor de ' + esc(cat.nombre) + '">' + ICONS.edit + "</button>") + '</div><div class="platform-goal-nest">' + metasBody + "</div></div>";
    return '<div class="card platform-group open">' + header + body + "</div>";
  }
  __name(renderPlatformGroup, "renderPlatformGroup");
  function renderArchivedPlatformsBlock() {
    const ids = archivedPlatformIds();
    if (!ids.length) return "";
    return '<div class="section-title" style="margin-top:18px;">Plataformas cerradas</div>' + ids.map((id) => {
      const cat = catInfo(id);
      return '<div class="card platform-card archived-card"><div class="platform-head"><span class="platform-icon" style="--fill:var(--surface-sunken);--ink:var(--text-tertiary)">' + catIconMarkup(cat.icon) + '</span><span class="platform-name muted">' + esc(cat.nombre) + '</span><button class="budget-edit-btn" data-reopen-platform="' + id + '" aria-label="Reabrir ' + esc(cat.nombre) + '">' + ICONS.repeat + '</button></div><button class="budget-ver-mas" data-platform-see-more="' + id + '">Ver transacciones \u2192</button></div>';
    }).join("");
  }
  __name(renderArchivedPlatformsBlock, "renderArchivedPlatformsBlock");
  function round1(n) {
    return Math.round(n * 10) / 10;
  }
  __name(round1, "round1");
  function metasPorPlazo(plazo) {
    return metasContables().filter((m) => (m.plazo || null) === plazo);
  }
  __name(metasPorPlazo, "metasPorPlazo");
  function planMetaRowHtml(meta) {
    const pct = PLANNER.metaPcts[meta.id] || 0;
    const sub = meta.aporteMensualMeta != null ? "Meta de aporte: " + money(meta.aporteMensualMeta) + "/mes" : "Sin monto fijo \u2014 aporta lo que puedas";
    return '<div class="plan-row"><div class="plan-name">' + esc(meta.nombre) + "<small>" + sub + '</small></div><div class="plan-pctbox"><input type="text" inputmode="decimal" data-plan-goal-pct data-plan-goal-id="' + meta.id + '" value="' + pct + '"><span>%</span></div><div class="plan-amt tabular" data-plan-goal-amt="' + meta.id + '"></div></div>';
  }
  __name(planMetaRowHtml, "planMetaRowHtml");
  function planGroupBlock(plazoKey) {
    const info = GOAL_TERM[plazoKey];
    const metas = metasPorPlazo(plazoKey);
    const rows = metas.length ? metas.map(planMetaRowHtml).join("") : '<div class="plan-empty-hint muted">Sin metas de plazo ' + info.label.toLowerCase() + " todav\xEDa \u2014 agr\xE9galas en Inversiones.</div>";
    return '<div class="card plan-block"><div class="plan-block-head" style="color:var(--cat-' + info.color + '-ink);"><span class="tag" style="background:var(--cat-' + info.color + '-fill);"></span>' + info.label + " plazo</div>" + rows + (metas.length ? '<div class="plan-subtotal" style="color:var(--cat-' + info.color + '-ink);"><span>Subtotal ' + info.label.toLowerCase() + ' \xB7 <span data-plan-group-pct="' + plazoKey + '"></span>%</span><span class="plan-subtotal-amt tabular" data-plan-group-amt="' + plazoKey + '"></span></div>' : "") + "</div>";
  }
  __name(planGroupBlock, "planGroupBlock");
  function renderPlanificadorSection() {
    const P = PLANNER;
    const defaultBase = computeDefaultPlanBase();
    const mesActualLabel = MONTH_LABEL[periodoActual()] || "";
    return '<div class="section-title">Planificador de sueldo</div><div class="card plan-base-card"><div class="plan-base-input-row"><div class="plan-base-field"><label class="draft-label">Total mensual a repartir</label><div class="plan-base-input"><span>$</span><input type="text" inputmode="numeric" data-plan-base-input value="' + moneyPlain(P.base) + '"></div></div><div style="flex-shrink:0;"><span class="plan-total-pill" data-plan-total-pill><span class="dot"></span><span data-plan-total-txt></span></span><div class="plan-unassigned" data-plan-unassigned></div></div></div><div class="plan-base-hint muted">Sugerido: ingresos \u2212 gastos de ' + mesActualLabel + " = " + money(defaultBase) + '. Ed\xEDtalo si tu excedente real es otro.</div></div><div class="plan-bar" data-plan-bar></div><div class="plan-legend" data-plan-legend></div><div class="plan-cols">' + planGroupBlock("corto") + planGroupBlock("medio") + planGroupBlock("largo") + "</div>";
  }
  __name(renderPlanificadorSection, "renderPlanificadorSection");
  function updateProyeccionCompute() {
    const proy = projectedContributions(3, 20);
    const totalEl = document.querySelector("[data-proj-total]");
    if (totalEl) totalEl.textContent = money(proy.proyectadoConRetorno);
  }
  __name(updateProyeccionCompute, "updateProyeccionCompute");
  function updatePlanCompute() {
    const P = PLANNER;
    const base = P.base;
    const groupPct = { corto: 0, medio: 0, largo: 0 };
    ["corto", "medio", "largo"].forEach((plazoKey) => {
      metasPorPlazo(plazoKey).forEach((meta) => {
        const pct = P.metaPcts[meta.id] || 0;
        groupPct[plazoKey] += pct;
        const el = document.querySelector('[data-plan-goal-amt="' + meta.id + '"]');
        if (el) el.textContent = money(base * pct / 100);
      });
      const pctEl = document.querySelector('[data-plan-group-pct="' + plazoKey + '"]');
      if (pctEl) pctEl.textContent = String(round1(groupPct[plazoKey]));
      const amtEl = document.querySelector('[data-plan-group-amt="' + plazoKey + '"]');
      if (amtEl) amtEl.textContent = money(base * groupPct[plazoKey] / 100);
    });
    const total = groupPct.corto + groupPct.medio + groupPct.largo;
    const pillEl = document.querySelector("[data-plan-total-pill]");
    const txtEl = document.querySelector("[data-plan-total-txt]");
    const unEl = document.querySelector("[data-plan-unassigned]");
    const diff = 100 - total;
    if (pillEl && txtEl && unEl) {
      if (Math.abs(diff) < 0.05) {
        pillEl.classList.remove("warn");
        txtEl.textContent = "100% asignado";
        unEl.textContent = "";
      } else if (diff > 0) {
        pillEl.classList.remove("warn");
        txtEl.textContent = round1(total) + "% asignado";
        unEl.textContent = "Sin asignar: " + money(base * diff / 100) + " (" + round1(diff) + "%)";
      } else {
        pillEl.classList.add("warn");
        txtEl.textContent = round1(total) + "% \u2014 te pasaste";
        unEl.textContent = "Asignaste " + money(base * -diff / 100) + " (" + round1(-diff) + "%) m\xE1s de tu excedente";
      }
    }
    const barEl = document.querySelector("[data-plan-bar]");
    const legEl = document.querySelector("[data-plan-legend]");
    if (barEl && legEl) {
      barEl.innerHTML = "";
      legEl.innerHTML = "";
      const segs = [
        { pct: groupPct.corto, color: "var(--cat-sky-fill)" },
        { pct: groupPct.medio, color: "var(--cat-sage-fill)" },
        { pct: groupPct.largo, color: "var(--cat-lavender-fill)" }
      ];
      const denom = Math.max(total, 100);
      segs.forEach((s) => {
        if (s.pct <= 0) return;
        const d = document.createElement("span");
        d.style.width = s.pct / denom * 100 + "%";
        d.style.background = s.color;
        barEl.appendChild(d);
      });
      [["var(--cat-sky-fill)", "Corto"], ["var(--cat-sage-fill)", "Medio"], ["var(--cat-lavender-fill)", "Largo"]].forEach(([c, l]) => {
        const s = document.createElement("span");
        s.innerHTML = '<i style="background:' + c + '"></i>' + l;
        legEl.appendChild(s);
      });
    }
  }
  __name(updatePlanCompute, "updatePlanCompute");
  function renderInvestmentsView() {
    const ids = activePlatformIds();
    const totalValor = ids.reduce((s, id) => s + platformCurrentValue(id), 0);
    const totalAportado = ids.reduce((s, id) => s + platformAportadoNeto(id), 0);
    const invMonths = inversionesMonthsCalendarYear();
    const aportadoSerie = invMonths.map(aportadoAcumuladoHastaMesONull);
    const valorSerie = invMonths.map(valorTotalEnMesONull);
    const anio = periodoActual().slice(0, 4);
    const { objetivoAnual, aporteAnio, otrosAporteAnio } = annualInvestmentGoalProgress(anio);
    const anualPct = objetivoAnual > 0 ? aporteAnio / objetivoAnual * 100 : 0;
    const otrosAporteLine = otrosAporteAnio > 0 ? '<div class="platform-total-sub" style="margin-top:2px;">+ ' + money(otrosAporteAnio) + " en aportes sin objetivo fijo este a\xF1o</div>" : "";
    const goalBlock = !INVESTMENT_GOALS.length ? "" : objetivoAnual > 0 ? '<div class="platform-total-goal-block"><div class="platform-total-label" style="color:var(--accent-ink);">Objetivo de inversi\xF3n ' + anio + ' (aporte fijo mensual \xD7 12)</div><div class="platform-total-value tabular" style="font-size:20px;"><button type="button" class="drill-num" data-drill-aporte-anio="' + anio + '">' + money(aporteAnio) + '</button><span class="of-text"> de ' + money(objetivoAnual) + '</span></div><div class="budget-track" style="margin-top:10px;"><div class="budget-fill" style="width:' + Math.max(0, Math.min(100, anualPct)) + '%;background:var(--accent);"></div></div><div class="platform-total-sub"><span>' + Math.round(anualPct) + "% completado este a\xF1o</span></div>" + otrosAporteLine + // Small detail: how much "all your fixed-aporte goals" add up to per month, in money — and
    // along the way makes clear that this same number is what defines your Investment goal %
    // in Balance.
    '<div class="platform-total-sub" style="margin-top:2px;color:var(--text-tertiary);font-size:11.5px;">Aporte mensual objetivo: <b class="tabular">' + money(monthlyInvestmentGoalCLP()) + "</b> \xB7 " + Math.round(investmentGoalPct()) + "% de tus ingresos</div>" + renderTotalChecksGrid() + "</div>" : (
      // Every goal is flow-only (no fixed aporteMensualMeta at all) -- a 0/$0 bar would just look
      // broken, so this shows an honest message instead of a meaningless progress bar. The racha/
      // checks grid stays untouched either way (it's driven by TOTAL_GOAL_CHECKS, unrelated to
      // this calculation).
      '<div class="platform-total-goal-block"><div class="platform-total-label" style="color:var(--accent-ink);">Objetivo de inversi\xF3n ' + anio + '</div><p class="muted" style="font-size:12.5px;margin:4px 0 0;">Ninguna de tus metas tiene un aporte mensual fijo todav\xEDa, as\xED que no hay un objetivo anual que medir.' + (otrosAporteAnio > 0 ? " Aun as\xED, llevas " + money(otrosAporteAnio) + " invertidos este a\xF1o." : "") + "</p>" + renderTotalChecksGrid() + "</div>"
    );
    const proy = projectedContributions(3, 20);
    const proyeccionCard = proy.meses.length >= 2 ? '<div class="card proyeccion-card"><div class="proyeccion-head"><span class="proyeccion-icon">' + ICONS.sparkle + '</span><span class="proyeccion-title">Simulador</span></div><div class="proyeccion-value tabular" data-proj-total>' + money(proy.proyectadoConRetorno) + '</div><div class="proyeccion-sub">en ' + proy.anios + ' a\xF1os \xB7 pesos nominales (sin descontar inflaci\xF3n)</div><div class="proyeccion-text">Aportando <input type="text" inputmode="numeric" class="proy-inline-input proy-aporte-input" data-proj-contribution-input placeholder="' + moneyPlain(Math.round(proy.promedioMensual)) + '" value="' + (state.simulatedContribution != null ? moneyPlain(state.simulatedContribution) : "") + '">/mes al <input type="text" inputmode="decimal" class="proy-inline-input" data-proj-return-input value="' + proy.retornoAnual + '">% anual.</div><div class="proyeccion-caption">Promedio de tus \xFAltimas 3 inversiones mensuales: <b class="tabular">' + money(proy.promedioMensual) + "</b></div></div>" : "";
    const html = '<div class="card platform-total-card"><div class="platform-total-label">Total invertido</div><div class="platform-total-value tabular">' + money(totalValor) + '</div><div class="stat-grid stat-grid-compact" style="margin-top:14px;margin-bottom:0;"><div class="stat-tile stat-inversiones"><div class="stat-label">Aportado neto</div><div class="stat-value tabular">' + money(totalAportado) + "</div></div></div>" + goalBlock + '</div><div class="section-title" style="margin-top:4px;">Mis plataformas</div>' + ids.map(renderPlatformGroup).join("") + (state.creatingPlatform ? renderNewPlatformForm() : '<button class="budget-add-link" data-add-platform style="margin:4px 0 2px;margin-bottom:16px;">+ Agregar nueva plataforma</button>') + renderArchivedPlatformsBlock() + '<div class="section-title">Aportado vs. valor mes a mes</div><div class="card evo-card"><div class="evo-legend-row"><span class="evo-legend-item"><span class="evo-line-sample" style="background:var(--invest-ink);"></span>Aportado</span><span class="evo-legend-item"><span class="evo-line-sample dashed" style="border-color:var(--accent);"></span>Valor estimado</span></div>' + buildDualLineChart(invMonths, aportadoSerie, valorSerie, "var(--invest-ink)", "var(--accent)") + '<div class="evo-caption muted">El valor es una aproximaci\xF3n manual: sube y baja solo cuando t\xFA lo actualizas, o con tus aportes y retiros.</div></div>' + renderPlanificadorSection() + proyeccionCard + '<div class="plan-disclaimer">Herramienta de orden personal, no asesor\xEDa financiera formal. Para decisiones grandes, val\xEDdalo con una persona profesional licenciada.</div><div style="height:12px;"></div>';
    document.getElementById("resumen-content").innerHTML = html;
    updatePlanCompute();
  }
  __name(renderInvestmentsView, "renderInvestmentsView");
  function renderSummarySubContent() {
    if (state.summarySub === "balance") renderBalanceView();
    else if (state.summarySub === "presupuesto") renderBudgetView();
    else if (state.summarySub === "evolucion") renderEvolutionView();
    else if (state.summarySub === "inversiones") renderInvestmentsView();
    else renderComingSoon(state.summarySub);
  }
  __name(renderSummarySubContent, "renderSummarySubContent");
  var SUBS_META = {
    balance: { label: "Balance" },
    presupuesto: { label: "Presupuesto" },
    evolucion: { label: "Evoluci\xF3n" },
    inversiones: { label: "Inversiones" }
  };
  function renderSummarySubtabsInner() {
    return state.summarySubOrder.map(
      (id) => '<button class="subtab ' + (state.summarySub === id ? "active" : "") + (state.subtabDragId === id ? " dragging" : "") + '" data-summary-sub="' + id + '">' + SUBS_META[id].label + "</button>"
    ).join("");
  }
  __name(renderSummarySubtabsInner, "renderSummarySubtabsInner");
  function renderSummaryView() {
    document.getElementById("header-title").textContent = "Resumen";
    const subHtml = '<div class="subtabs" id="resumen-subtabs">' + renderSummarySubtabsInner() + "</div>";
    document.getElementById("view-root").innerHTML = subHtml + '<div id="resumen-content"></div>';
    renderSummarySubContent();
  }
  __name(renderSummaryView, "renderSummaryView");

  // src/views/menu.ts
  var CATEGORY_ICON_CHOICES = ["tags", "cart", "car", "utensils", "home", "film", "heart", "repeat", "briefcase", "laptop", "plusCircle", "trending", "bank", "coin", "card", "cash", "users", "layers", "sparkle", "more"];
  var MEDIO_ICON_CHOICES = ["card", "bank", "cash", "coin"];
  var CAT_EMOJI_CHOICES = [
    "\u{1F6D2}",
    "\u{1F37D}\uFE0F",
    "\u{1F695}",
    "\u{1F3E0}",
    "\u{1F48A}",
    "\u{1F37B}",
    "\u{1F4FA}",
    "\u{1F4BC}",
    "\u2728",
    "\u{1F331}",
    "\u{1FA99}",
    "\u{1F6CD}\uFE0F",
    "\u2708\uFE0F",
    "\u{1F381}",
    "\u{1F41C}",
    "\u{1F3C3}",
    "\u{1F3AC}",
    "\u{1F43E}",
    "\u{1F476}",
    "\u{1F4DA}",
    "\u{1F4BB}",
    "\u{1F3AE}",
    "\u{1F3B5}",
    "\u{1F485}",
    "\u2615",
    "\u{1F355}",
    "\u{1F9F4}",
    "\u{1F4A1}",
    "\u{1F68C}",
    "\u26FD",
    "\u{1F9F9}",
    "\u{1F3E5}",
    "\u{1F393}",
    "\u{1F9F8}",
    "\u{1F4F1}",
    "\u{1F5A5}\uFE0F",
    "\u{1F382}",
    "\u{1F3CB}\uFE0F",
    "\u26BD",
    "\u{1F3A8}",
    "\u{1F4E6}",
    "\u{1F9F3}",
    "\u{1F3E6}",
    "\u{1F4B5}",
    "\u{1F4C8}",
    "\u{1F697}",
    "\u{1F9FE}",
    "\u{1F397}\uFE0F"
  ];
  function isCategoryInUse(catId) {
    return TRANSACTIONS.some((t) => t.categorias.some((c) => c.cat === catId));
  }
  __name(isCategoryInUse, "isCategoryInUse");
  function isPaymentMethodInUse(medioId) {
    return TRANSACTIONS.some((t) => t.medio === medioId);
  }
  __name(isPaymentMethodInUse, "isPaymentMethodInUse");
  function groupedRules() {
    const map = {};
    TRANSACTIONS.forEach((t) => {
      if (!t.reglaAuto) return;
      (map[t.comercio] = map[t.comercio] || []).push(t);
    });
    return Object.keys(map).map((comercio) => {
      const txs = map[comercio].slice().sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));
      const recent = txs[0];
      return {
        comercio,
        count: txs.length,
        tipo: recent.tipo,
        recurrencia: recent.recurrencia,
        cat: recent.categorias[0] ? recent.categorias[0].cat : null
      };
    }).sort((a, b) => a.comercio.localeCompare(b.comercio));
  }
  __name(groupedRules, "groupedRules");
  function menuScreenHead(title) {
    return '<div class="menu-screen-head"><button class="menu-back-btn" data-menu-back aria-label="Volver al men\xFA">' + ICONS.chevL + '</button><h2 class="menu-screen-title">' + esc(title) + "</h2></div>";
  }
  __name(menuScreenHead, "menuScreenHead");
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  __name(downloadFile, "downloadFile");
  function csvEscape(s) {
    s = String(s == null ? "" : s);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  __name(csvEscape, "csvEscape");
  function buildTransactionsCSV() {
    const header = ["fecha", "hora", "comercio", "monto", "tipo", "categoria", "medio", "recurrencia", "estado"];
    const rows = TRANSACTIONS.slice().sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora)).map((t) => {
      const catNames = t.categorias.map((c) => catInfo(c.cat).nombre).join(" / ");
      const medioNombre = PAYMENT_METHODS[t.medio] ? PAYMENT_METHODS[t.medio].nombre : t.medio;
      return [t.fecha, t.hora, csvEscape(t.comercio), t.monto, t.tipo, csvEscape(catNames), csvEscape(medioNombre), t.recurrencia, t.estado].join(",");
    });
    return "\uFEFF" + header.join(",") + "\n" + rows.join("\n");
  }
  __name(buildTransactionsCSV, "buildTransactionsCSV");
  function buildBackupJSON() {
    const snapshot = Object.assign({ app: "Pitucas sin lucas", version: 2, exportadoEl: todayISO() }, buildFullStateBlob());
    return JSON.stringify(snapshot, null, 2);
  }
  __name(buildBackupJSON, "buildBackupJSON");
  function splitCsvLine(line) {
    const out = [];
    let cur = "", inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQ = !inQ;
        continue;
      }
      if (ch === "," && !inQ) {
        out.push(cur);
        cur = "";
        continue;
      }
      cur += ch;
    }
    out.push(cur);
    return out;
  }
  __name(splitCsvLine, "splitCsvLine");
  function normalizeFecha(raw) {
    raw = String(raw || "").trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const m = raw.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (m) return m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
    return null;
  }
  __name(normalizeFecha, "normalizeFecha");
  function parseCsvMonto(raw) {
    raw = String(raw || "").trim().replace(/\$/g, "").replace(/\s/g, "");
    if (raw === "") return NaN;
    const neg = /^-/.test(raw) || /^\(.*\)$/.test(raw);
    raw = raw.replace(/[()\-]/g, "");
    if (raw.includes(",") && raw.includes(".")) raw = raw.replace(/\./g, "").replace(",", ".");
    else if (raw.includes(",")) raw = raw.replace(",", ".");
    else raw = raw.replace(/\.(?=\d{3}(\D|$))/g, "");
    const v = parseFloat(raw);
    if (isNaN(v)) return NaN;
    return neg ? -v : v;
  }
  __name(parseCsvMonto, "parseCsvMonto");
  function parseStatementCSV(text) {
    const lines = String(text || "").split(/\r\n|\n|\r/).map((l) => l.trim()).filter((l) => l.length > 0);
    lines.shift();
    const rows = [], errors = [];
    lines.forEach((line, idx) => {
      const parts = splitCsvLine(line);
      if (parts.length < 3) {
        errors.push("L\xEDnea " + (idx + 2) + ": formato inv\xE1lido");
        return;
      }
      const fecha = normalizeFecha(parts[0]);
      const descripcion = (parts[1] || "").trim();
      const monto = parseCsvMonto(parts[2]);
      if (!fecha || !descripcion || isNaN(monto)) {
        errors.push("L\xEDnea " + (idx + 2) + ": no se pudo leer la fecha, descripci\xF3n o monto");
        return;
      }
      rows.push({ fecha, descripcion, monto });
    });
    return { rows, errors };
  }
  __name(parseStatementCSV, "parseStatementCSV");
  function importStatementRows(rows) {
    if (state.demoMode) {
      toast("No disponible en modo demo");
      return { creadas: 0, conRegla: 0, pendientes: 0 };
    }
    const reglaByComercio = {};
    groupedRules().forEach((r) => {
      reglaByComercio[r.comercio] = r;
    });
    let conRegla = 0, pendientes = 0;
    rows.forEach((row) => {
      const regla = reglaByComercio[row.descripcion];
      const tipo = regla ? regla.tipo : row.monto < 0 ? "gasto" : "ingreso";
      const monto = Math.abs(row.monto);
      const categorias = regla && regla.cat ? [{ cat: regla.cat, monto }] : [];
      const estado = regla && regla.cat ? "confirmado" : "pendiente";
      if (regla && regla.cat) conRegla++;
      else pendientes++;
      TRANSACTIONS.unshift({
        id: "timp" + nextImportId(),
        fecha: row.fecha,
        hora: "00:00",
        comercio: row.descripcion,
        monto,
        medio: ensureCheckingAccountMethod(),
        tipo,
        recurrencia: regla ? regla.recurrencia : "variable",
        estado,
        categorias,
        porCobrar: [],
        reglaAuto: !!(regla && regla.cat),
        nota: "Importado desde cartola CSV",
        // Came from a cartola CSV upload -- same family as a PDF statement's "auto-cartola",
        // reconcilable the same way (this older CSV path doesn't go through the diff engine's
        // idempotency, but a transaction it created still needs the right origen so a LATER PDF
        // reconciliation of the same period treats it correctly instead of as protected/manual).
        origen: "auto-cartola"
      });
    });
    return { creadas: rows.length, conRegla, pendientes };
  }
  __name(importStatementRows, "importStatementRows");
  var DIAS_PARA_RECORDAR_RESPALDO = 30;
  function respaldoInfo() {
    const hayDatos = TRANSACTIONS.length > 0;
    if (!ultimoRespaldo) return { nunca: true, dias: null, vencido: hayDatos, hayDatos };
    const hoy = (/* @__PURE__ */ new Date(todayISO() + "T12:00:00")).getTime();
    const ult = (/* @__PURE__ */ new Date(ultimoRespaldo + "T12:00:00")).getTime();
    const dias = Math.max(0, Math.round((hoy - ult) / 864e5));
    return { nunca: false, dias, vencido: hayDatos && dias >= DIAS_PARA_RECORDAR_RESPALDO, hayDatos };
  }
  __name(respaldoInfo, "respaldoInfo");
  function respaldoSubtitulo() {
    const r = respaldoInfo();
    if (r.nunca) return r.hayDatos ? "Nunca descargaste uno \u2014 hazlo ahora" : "Descarga una copia completa de tus datos";
    if (r.dias === 0) return "\xDAltimo respaldo: hoy";
    if (r.dias === 1) return "\xDAltimo respaldo: ayer";
    return "\xDAltimo respaldo: hace " + r.dias + " d\xEDas" + (r.vencido ? " \u2014 conviene bajar uno nuevo" : "");
  }
  __name(respaldoSubtitulo, "respaldoSubtitulo");
  function renderMenuMain() {
    const nReglas = groupedRules().length;
    const items = [
      { section: "cuenta", icon: "lockSmall", label: "Mi cuenta", sub: currentUser ? currentUser.email : "Sesi\xF3n" },
      { section: "periodo", icon: "calendar", label: "Inicio del mes", sub: getDiaInicioPeriodo() > 1 ? "El mes parte el d\xEDa " + getDiaInicioPeriodo() : "El mes parte el d\xEDa 1 (calendario)" },
      { section: "categorias", icon: "tags", label: "Categor\xEDas", sub: Object.keys(CATEGORIES).length + " categor\xEDas" },
      { section: "medios", icon: "card", label: "Medios de pago", sub: Object.keys(PAYMENT_METHODS).length + " medios de pago" },
      { section: "reglas", icon: "lockSmall", label: "Reglas de clasificaci\xF3n", sub: nReglas + " regla" + (nReglas === 1 ? "" : "s") + " autom\xE1tica" + (nReglas === 1 ? "" : "s") },
      { section: "exportar", icon: "trending", label: "Exportar a Excel", sub: "Descarga tus transacciones en un CSV" },
      { section: "respaldo", icon: "inbox", label: "Respaldo en JSON", sub: respaldoSubtitulo(), alerta: respaldoInfo().vencido },
      { section: "historial", icon: "repeat", label: "Volver a una versi\xF3n anterior", sub: "Respaldos autom\xE1ticos de los \xFAltimos 30 d\xEDas" },
      { section: "importar", icon: "plusCircle", label: "Importar CSV de cartola", sub: "Sube movimientos desde un archivo de tu banco" },
      { section: "importarcorreo", icon: "inbox", label: "Importar desde tu correo", sub: "Autom\xE1tico, v\xEDa Gmail" },
      { section: "notificaciones", icon: "bell", label: "Notificaciones", sub: state.notifSubscribed ? "Activadas en este dispositivo" : "Av\xEDsame de transacciones y presupuesto" },
      { section: "reconciliar", icon: "checkCircle", label: "Reconciliar con la cartola", sub: "Compara un mes contra el PDF de tu banco" },
      { section: "demo", icon: "lock", label: "Modo demo", sub: state.demoMode ? "Activado" : "Desactivado" },
      { section: "asesoria", icon: "sparkle", label: "Asesor\xEDa financiera con Claude", sub: "Pr\xF3ximamente" }
    ];
    document.getElementById("view-root").innerHTML = '<ul class="menu-list">' + items.map(
      (i) => '<li><button class="menu-list-item" data-menu-open="' + i.section + '"><span class="menu-item-icon">' + ICONS[i.icon] + '</span><span class="menu-item-label">' + esc(i.label) + '<span class="menu-item-sub' + (i.alerta ? " menu-item-sub-alerta" : "") + '">' + esc(i.sub) + '</span></span><span class="menu-item-chev">' + ICONS.chevL + "</span></button></li>"
    ).join("") + "</ul>";
  }
  __name(renderMenuMain, "renderMenuMain");
  function renderMenuPeriodo() {
    const guardado = getDiaInicioPeriodo();
    const d = state.diaInicioDraft !== "" ? state.diaInicioDraft : String(guardado);
    const ejemploDia = normalizarDiaInicio(d);
    const hoyP = periodoActual();
    let ejemplo = "";
    if (ejemploDia > 1) {
      const mesFin = MONTHS_LONG[parseInt(hoyP.slice(5, 7), 10) - 1];
      const mesIni = MONTHS_LONG[parseInt(sumarPeriodos(hoyP, -1).slice(5, 7), 10) - 1];
      ejemplo = "Con el d\xEDa " + ejemploDia + ', "' + mesFin + '" va del ' + ejemploDia + " de " + mesIni + " al " + (ejemploDia - 1) + " de " + mesFin + ". Cada per\xEDodo se llama por el mes en que termina.";
    } else {
      ejemplo = "Con el d\xEDa 1, cada mes va del 1 al \xFAltimo d\xEDa, como un mes calendario normal.";
    }
    document.getElementById("view-root").innerHTML = menuScreenHead("Inicio del mes") + '<div class="card" style="padding:16px;"><label class="draft-label">El mes parte el d\xEDa</label><input type="text" inputmode="numeric" maxlength="2" class="draft-input" data-dia-inicio-field value="' + esc(d) + '" placeholder="1"><div class="platform-hint muted">Entre 1 y 28. \xDAsalo si tu tarjeta factura, por ejemplo, del 20 al 19: Balance, Presupuesto, Inversiones y Evoluci\xF3n pasan a contar por ese per\xEDodo.</div><div class="file-format-hint" style="margin-top:10px;">' + esc(ejemplo) + '</div><div class="file-format-hint">No se modifica ninguna transacci\xF3n guardada: todo se recalcula solo. Si lo dejas en 1, vuelve a verse como siempre.</div><div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="flex:1;" data-save-dia-inicio>Guardar</button></div></div>';
  }
  __name(renderMenuPeriodo, "renderMenuPeriodo");
  function renderMenuCatEditForm() {
    const d = state.catDraft;
    const isNew = state.editingCategoryId === "nueva";
    return '<div class="card" style="padding:16px;"><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-cat-draft-field="nombre" value="' + esc(d.nombre) + '" placeholder="Ej: Mascotas"><label class="draft-label" style="margin-top:12px;">Tipo</label>' + segmentedHtml("cat-draft-tipo", [{ id: "gasto", label: "Gasto" }, { id: "ingreso", label: "Ingreso" }], d.tipo, !isNew) + (!isNew ? '<div class="platform-hint muted">El tipo no se puede cambiar una vez creada la categor\xEDa.</div>' : "") + (d.tipo === "ingreso" ? '<label class="draft-label" style="margin-top:12px;display:flex;align-items:center;gap:8px;"><input type="checkbox" data-cat-draft-imputa' + (d.imputaAlMesDeLlegada ? " checked" : "") + '> Imputar al per\xEDodo que cierra en el mes de llegada</label><div class="platform-hint muted">Para el sueldo: si llega a fin de mes y paga lo facturado hasta el 19, se cuenta en ese mes y no en el per\xEDodo siguiente. Solo importa si tu mes no parte el d\xEDa 1.</div>' : "") + '<label class="draft-label" style="margin-top:12px;">\xCDcono</label><div class="icon-picker emoji-icon-picker">' + CAT_EMOJI_CHOICES.map((em) => '<button type="button" data-cat-draft-icon="' + em + '" class="' + (d.icon === em ? "active" : "") + '">' + em + "</button>").join("") + '</div><input type="text" class="draft-input" data-cat-draft-field="icon" value="' + esc(d.icon) + '" maxlength="8" placeholder="O escribe/pega cualquier otro emoji \u{1F60A}" style="margin-top:8px;text-align:center;"><label class="draft-label" style="margin-top:12px;">Color</label><div class="hue-picker-row"><span class="hue-swatch" style="background:' + categoryFillCss(d.colorHue) + ";color:" + categoryFillCss(d.colorHue) + ";border-color:" + categoryFillCss(d.colorHue) + '"></span><input type="range" min="0" max="359" value="' + d.colorHue + '" data-cat-draft-hue class="hue-slider"></div>' + (function() {
      const excludeId = isNew ? null : state.editingCategoryId;
      const colision = categoriesCollidingWithHue(CATEGORIES, d.tipo, d.colorHue, excludeId);
      return colision.length ? '<div class="file-format-hint" style="color:var(--expense-ink);">Ese color queda muy parecido al de "' + colision.join('", "') + '" -- en los gr\xE1ficos de torta se pueden ver como un solo bloque. Prueba otro tono.</div>' : "";
    })() + '<div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-cat-edit>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-cat="' + (isNew ? "nueva" : state.editingCategoryId) + '">Guardar</button></div>' + (!isNew && !isCategoryInUse(state.editingCategoryId) ? state.confirmDeleteCatId === state.editingCategoryId ? '<div class="file-format-hint" style="margin:12px 0 8px;">\xBFSeguro que quieres eliminar la categor\xEDa "' + esc(d.nombre) + '"? No se puede deshacer.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-cat>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-cat="' + state.editingCategoryId + '">S\xED, eliminar</button></div>' : '<button class="budget-delete-link" data-ask-delete-cat="' + state.editingCategoryId + '">Eliminar categor\xEDa</button>' : "") + (!isNew && isCategoryInUse(state.editingCategoryId) ? '<div class="file-format-hint">No se puede eliminar: tiene transacciones asociadas.</div>' : "") + "</div>";
  }
  __name(renderMenuCatEditForm, "renderMenuCatEditForm");
  function renderMenuCategorias() {
    if (state.editingCategoryId) {
      document.getElementById("view-root").innerHTML = menuScreenHead("Categor\xEDas") + renderMenuCatEditForm();
      return;
    }
    function rowFor(id) {
      const c = CATEGORIES[id];
      return '<div class="card menu-item-card"><span class="menu-item-card-icon" style="' + categoryColorVars(c) + '">' + catIconMarkup(c.icon) + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + esc(c.nombre) + '</div></div><div class="menu-item-card-actions"><button class="budget-edit-btn" data-edit-cat="' + id + '" aria-label="Editar ' + esc(c.nombre) + '">' + ICONS.edit + "</button></div></div>";
    }
    __name(rowFor, "rowFor");
    function readonlyRowFor(id) {
      const c = CATEGORIES[id];
      return '<div class="card menu-item-card"><span class="menu-item-card-icon" style="' + categoryColorVars(c) + '">' + catIconMarkup(c.icon) + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + esc(c.nombre) + '</div><div class="menu-item-card-sub">Se administra desde Inversiones</div></div></div>';
    }
    __name(readonlyRowFor, "readonlyRowFor");
    const gastoIds = Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === "gasto");
    const ingresoIds = Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === "ingreso");
    const inversionIds = Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === "inversion" && !isPlatformArchived(k));
    document.getElementById("view-root").innerHTML = menuScreenHead("Categor\xEDas") + '<div class="menu-list-divider">Gastos</div>' + gastoIds.map(rowFor).join("") + '<div class="menu-list-divider">Ingresos</div>' + ingresoIds.map(rowFor).join("") + '<button class="budget-add-link" data-add-cat style="margin:2px 0 16px;">+ Agregar categor\xEDa</button><div class="menu-list-divider">Inversi\xF3n</div><p class="muted" style="font-size:12px;margin:0 0 8px;">Estas categor\xEDas nacen solas cuando creas una plataforma o meta en Inversiones.</p>' + inversionIds.map(readonlyRowFor).join("");
  }
  __name(renderMenuCategorias, "renderMenuCategorias");
  function renderMenuPaymentMethodEditForm() {
    const d = state.medioDraft;
    const isNew = state.editingPaymentMethodId === "nueva";
    return '<div class="card" style="padding:16px;"><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-payment-method-draft-field="nombre" value="' + esc(d.nombre) + '" placeholder="Ej: Mastercard Falabella"><label class="draft-label" style="margin-top:12px;">Detalle (opcional)</label><input type="text" class="draft-input" data-payment-method-draft-field="corto" value="' + esc(d.corto) + '" placeholder="Ej: \u2022\u2022\u2022\u2022 1234">' + // Solo para tarjetas: una cuenta corriente no tiene día de corte, y ofrecerlo ahí sería
    // pedir un dato que no existe.
    (d.icon === "card" ? '<label class="draft-label" style="margin-top:12px;">D\xEDa de corte (opcional)</label><input type="text" inputmode="numeric" class="draft-input tabular" data-payment-method-draft-field="diaCorte" value="' + esc(d.diaCorte == null ? "" : String(d.diaCorte)) + '" placeholder="Ej: 24"><div class="file-format-hint" style="margin:6px 0 0;">El d\xEDa del mes en que cierra la facturaci\xF3n de esta tarjeta. Se usa <b>solo para reconciliar</b> con la cartola: Balance, Presupuesto y Evoluci\xF3n siguen por mes calendario.</div>' : "") + '<label class="draft-label" style="margin-top:12px;">\xCDcono</label><div class="icon-picker" style="grid-template-columns:repeat(4,1fr);">' + MEDIO_ICON_CHOICES.map((ic) => '<button type="button" data-payment-method-draft-icon="' + ic + '" class="' + (d.icon === ic ? "active" : "") + '">' + ICONS[ic] + "</button>").join("") + '</div><div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-payment-method-edit>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-payment-method="' + (isNew ? "nueva" : state.editingPaymentMethodId) + '">Guardar</button></div>' + (!isNew && !isPaymentMethodInUse(state.editingPaymentMethodId) ? state.confirmDeletePaymentMethodId === state.editingPaymentMethodId ? '<div class="file-format-hint" style="margin:12px 0 8px;">\xBFSeguro que quieres eliminar el medio de pago "' + esc(d.nombre) + '"? No se puede deshacer.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-payment-method>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-payment-method="' + state.editingPaymentMethodId + '">S\xED, eliminar</button></div>' : '<button class="budget-delete-link" data-ask-delete-payment-method="' + state.editingPaymentMethodId + '">Eliminar medio de pago</button>' : "") + (!isNew && isPaymentMethodInUse(state.editingPaymentMethodId) ? '<div class="file-format-hint">No se puede eliminar: tiene transacciones asociadas.</div>' : "") + "</div>";
  }
  __name(renderMenuPaymentMethodEditForm, "renderMenuPaymentMethodEditForm");
  function renderMenuMedios() {
    if (state.editingPaymentMethodId) {
      document.getElementById("view-root").innerHTML = menuScreenHead("Medios de pago") + renderMenuPaymentMethodEditForm();
      return;
    }
    const rows = Object.keys(PAYMENT_METHODS).map((id) => {
      const m = PAYMENT_METHODS[id];
      return '<div class="card menu-item-card"><span class="menu-item-card-icon" style="--fill:var(--surface-sunken);--ink:var(--text-secondary);">' + ICONS[m.icon] + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + esc(m.nombre) + '</div><div class="menu-item-card-sub">' + esc(m.corto) + '</div></div><div class="menu-item-card-actions"><button class="budget-edit-btn" data-edit-payment-method="' + id + '" aria-label="Editar ' + esc(m.nombre) + '">' + ICONS.edit + "</button></div></div>";
    }).join("");
    document.getElementById("view-root").innerHTML = menuScreenHead("Medios de pago") + rows + '<button class="budget-add-link" data-add-payment-method style="margin:2px 0 4px;">+ Agregar medio de pago</button>';
  }
  __name(renderMenuMedios, "renderMenuMedios");
  function renderMenuReglas() {
    const reglas = groupedRules();
    document.getElementById("view-root").innerHTML = menuScreenHead("Reglas de clasificaci\xF3n") + '<p class="muted" style="font-size:12.5px;margin:0 0 14px;line-height:1.5;">Cuando activas el candado dentro del detalle de una transacci\xF3n, esa categor\xEDa, tipo y recurrencia se aplican a futuras compras del mismo comercio. Ac\xE1 puedes revisarlas y eliminarlas.</p>' + (reglas.length === 0 ? '<div class="card placeholder-card">' + ICONS.lockSmall + "<h3>Todav\xEDa no tienes reglas</h3><p>Act\xEDvalas desde el detalle de cualquier transacci\xF3n, con el \xEDcono de candado.</p></div>" : reglas.map((r) => {
      const cat = r.cat ? catInfo(r.cat) : null;
      const confirmando = state.confirmDeleteRuleComercio === r.comercio;
      return '<div class="card rule-card"><div class="rule-card-head"><span class="rule-card-comercio">' + esc(r.comercio) + '</span><span class="rule-card-count">' + r.count + " transac.</span>" + (confirmando ? "" : '<button class="budget-edit-btn" data-ask-delete-rule="' + encodeURIComponent(r.comercio) + '" aria-label="Eliminar regla de ' + esc(r.comercio) + '">' + ICONS.trash + "</button>") + '</div><div class="rule-card-detail">' + (cat ? '<span class="rule-card-catchip" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + " " + esc(cat.nombre) + "</span>" : "") + "<span>" + (r.tipo === "gasto" ? "Gasto" : r.tipo === "ingreso" ? "Ingreso" : "Inversi\xF3n") + "</span><span>\xB7</span><span>" + (r.recurrencia === "mensual" ? "Fijo mensual" : "Variable") + "</span></div>" + (confirmando ? '<div class="file-format-hint" style="margin:10px 0 8px;">\xBFSeguro que quieres eliminar la regla de "' + esc(r.comercio) + '"? Las transacciones ya clasificadas no cambian, pero las nuevas de este comercio dejar\xE1n de clasificarse solas.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-rule>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-rule="' + encodeURIComponent(r.comercio) + '">S\xED, eliminar</button></div>' : "") + "</div>";
    }).join("")) + renderGroupCategoryRulesSection();
  }
  __name(renderMenuReglas, "renderMenuReglas");
  function renderGroupCategoryRulesSection() {
    const catIds = Object.keys(GROUP_CATEGORY_RULES);
    if (!catIds.length) return "";
    return '<h3 style="font-size:14px;margin:22px 0 10px;">Reglas de grupo por categor\xEDa</h3>' + catIds.map((catId) => {
      const regla = GROUP_CATEGORY_RULES[catId];
      const cat = catInfo(catId);
      const grupo = GROUPS.find((g) => g.id === regla.groupId);
      const confirmando = state.confirmDeleteGroupRuleCatId === catId;
      return '<div class="card rule-card"><div class="rule-card-head"><span class="rule-card-comercio">' + esc(cat.nombre) + "</span>" + (confirmando ? "" : '<button class="budget-edit-btn" data-ask-delete-group-rule="' + catId + '" aria-label="Eliminar regla de grupo para ' + esc(cat.nombre) + '">' + ICONS.trash + "</button>") + '</div><div class="rule-card-detail"><span class="rule-card-catchip" style="' + categoryColorVars(cat) + '">' + catIconMarkup(cat.icon) + " " + esc(cat.nombre) + "</span><span>\u2192 " + esc(grupo ? grupo.icono + " " + grupo.nombre : "grupo eliminado") + "</span><span>\xB7</span><span>" + (regla.divisionTipo === "iguales" ? "Por partes" : regla.divisionTipo === "pct" ? "Por %" : "Monto fijo") + "</span></div>" + (confirmando ? '<div class="file-format-hint" style="margin:10px 0 8px;">\xBFEliminar la regla de "' + esc(cat.nombre) + '" \u2192 ' + (grupo ? grupo.nombre : "ese grupo") + '? Las transacciones ya compartidas no cambian -- solo deja de sugerirse la pr\xF3xima vez.</div><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-delete-group-rule>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-group-rule="' + catId + '">S\xED, eliminar</button></div>' : "") + "</div>";
    }).join("");
  }
  __name(renderGroupCategoryRulesSection, "renderGroupCategoryRulesSection");
  function renderMenuExportar() {
    document.getElementById("view-root").innerHTML = menuScreenHead("Exportar a Excel") + '<div class="card" style="padding:16px;"><div class="menu-item-card" style="padding:0;margin-bottom:16px;"><span class="menu-item-card-icon" style="--fill:var(--cat-sage-fill);--ink:var(--cat-sage-ink)">' + ICONS.trending + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + TRANSACTIONS.length + ' transacciones</div><div class="menu-item-card-sub">Se exportan todas, sin importar el filtro o mes abierto</div></div></div><button class="save-tx-btn" data-export-csv style="width:100%;">Descargar CSV</button><div class="file-format-hint">Se abre directo en Excel, Google Sheets o Numbers. Columnas: <code>fecha, hora, comercio, monto, tipo, categoria, medio, recurrencia, estado</code>.</div></div>';
  }
  __name(renderMenuExportar, "renderMenuExportar");
  function renderMenuRespaldo() {
    const r = respaldoInfo();
    const aviso = !r.vencido ? "" : '<div class="card" style="padding:14px 16px;margin-bottom:12px;border-color:var(--expense-ink);"><div style="font-weight:700;font-size:13.5px;color:var(--expense-ink);margin-bottom:4px;">' + (r.nunca ? "Todav\xEDa no tienes ning\xFAn respaldo" : "Tu \xFAltimo respaldo es de hace " + r.dias + " d\xEDas") + '</div><div class="muted" style="font-size:12.5px;">Este archivo es tu \xFAnica copia fuera de la app. Si algo se corrompe o se borra por error, es lo \xFAnico que permite recuperar tus categor\xEDas, medios de pago y transacciones tal como los ten\xEDas.</div></div>';
    document.getElementById("view-root").innerHTML = menuScreenHead("Respaldo en JSON") + aviso + '<div class="card" style="padding:16px;"><div class="menu-item-card" style="padding:0;margin-bottom:16px;"><span class="menu-item-card-icon" style="--fill:var(--cat-sky-fill);--ink:var(--cat-sky-ink)">' + ICONS.inbox + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">Copia completa de tus datos</div><div class="menu-item-card-sub">Transacciones, categor\xEDas, medios, presupuestos, metas y plataformas</div></div></div><button class="save-tx-btn" data-export-json style="width:100%;">Descargar JSON</button><div class="file-format-hint">' + (r.nunca ? "Todav\xEDa no has descargado ninguno." : "\xDAltimo descargado: " + dayLabel(ultimoRespaldo) + ".") + " Pensado para guardar una copia de respaldo o migrarla m\xE1s adelante \u2014 no se puede volver a importar desde esta maqueta.</div></div>";
  }
  __name(renderMenuRespaldo, "renderMenuRespaldo");
  function nTx(n) {
    return n + (n === 1 ? " transacci\xF3n" : " transacciones");
  }
  __name(nTx, "nTx");
  function pesoLegible(bytes) {
    if (!bytes || bytes < 1024) return (bytes || 0) + " B";
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }
  __name(pesoLegible, "pesoLegible");
  function fechaHoraSnapshot(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    const hora = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    const hoy = /* @__PURE__ */ new Date();
    hoy.setHours(0, 0, 0, 0);
    const dia = new Date(d);
    dia.setHours(0, 0, 0, 0);
    const dias = Math.round((hoy.getTime() - dia.getTime()) / 864e5);
    if (dias === 0) return "hoy " + hora;
    if (dias === 1) return "ayer " + hora;
    const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    return "hace " + dias + " d\xEDas \u2014 " + d.getDate() + " " + MES[d.getMonth()] + " " + hora;
  }
  __name(fechaHoraSnapshot, "fechaHoraSnapshot");
  function renderMenuHistorial() {
    const head = menuScreenHead("Volver a una versi\xF3n anterior");
    const root = document.getElementById("view-root");
    if (state.demoMode) {
      root.innerHTML = head + '<div class="card placeholder-card">' + ICONS.lockSmall + "<h3>No disponible en modo demo</h3><p>El historial son respaldos de tus datos reales. Sal del modo demo para verlo.</p></div>";
      return;
    }
    if (state.historialLoading) {
      root.innerHTML = head + '<div class="card placeholder-card">Cargando\u2026</div>';
      return;
    }
    const mensaje = !state.historialMensaje ? "" : '<div class="card" style="padding:14px 16px;margin-bottom:12px;border-color:var(--income-ink);"><div style="font-weight:700;font-size:13.5px;color:var(--income-ink);">' + state.historialMensaje + "</div></div>";
    const error = !state.historialError ? "" : '<div class="file-format-hint" style="margin-bottom:12px;">' + state.historialError + "</div>";
    const snaps = state.historialSnapshots || [];
    if (!snaps.length) {
      root.innerHTML = head + mensaje + error + '<div class="card placeholder-card">' + ICONS.repeat + "<h3>Todav\xEDa no hay versiones guardadas</h3><p>Cada vez que cambian tus datos se guarda sola una copia de c\xF3mo estaban antes. Aparecen ac\xE1 a medida que uses la app, y se conservan los \xFAltimos 30 d\xEDas.</p></div>";
      return;
    }
    const filas = snaps.map(function(sn) {
      const enConfirmacion = state.confirmRestaurarId === sn.id;
      const cuerpo = '<div class="menu-item-card" style="padding:0;"><span class="menu-item-card-icon" style="--fill:var(--cat-sky-fill);--ink:var(--cat-sky-ink)">' + ICONS.resumen + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + fechaHoraSnapshot(sn.snapshot_at) + '</div><div class="menu-item-card-sub">' + nTx(sn.n_transacciones) + " \xB7 " + pesoLegible(sn.peso_bytes) + "</div></div></div>";
      if (!enConfirmacion) {
        return '<div class="card" style="padding:14px 16px;margin-bottom:10px;">' + cuerpo + '<button class="budget-add-link" style="margin-top:10px;" data-historial-restaurar="' + sn.id + '">Restaurar esta versi\xF3n</button></div>';
      }
      return '<div class="card" style="padding:14px 16px;margin-bottom:10px;border-color:var(--expense-ink);">' + cuerpo + '<div class="muted" style="font-size:12.5px;margin-top:10px;">Tus datos de ahora (' + TRANSACTIONS.length + " transacci\xF3n" + (TRANSACTIONS.length === 1 ? "" : "es") + ') se reemplazan por los de esta versi\xF3n. Antes de reemplazarlos se guardan como una versi\xF3n m\xE1s, arriba de esta lista, as\xED que si te equivocas puedes volver.</div><div style="display:flex;gap:10px;margin-top:12px;"><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-historial-cancelar' + (state.historialRestaurando ? " disabled" : "") + '>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-historial-confirmar="' + sn.id + '"' + (state.historialRestaurando ? " disabled" : "") + ">" + (state.historialRestaurando ? "Restaurando\u2026" : "S\xED, restaurar") + "</button></div></div>";
    }).join("");
    root.innerHTML = head + mensaje + error + '<div class="file-format-hint" style="margin-bottom:12px;">Cada vez que cambian tus datos se guarda sola una copia de c\xF3mo estaban antes. Se conservan las 30 m\xE1s recientes y una por d\xEDa de los \xFAltimos 30 d\xEDas.</div>' + filas;
  }
  __name(renderMenuHistorial, "renderMenuHistorial");
  function renderMenuImportar() {
    const s = state.importSummary;
    document.getElementById("view-root").innerHTML = menuScreenHead("Importar CSV de cartola") + (s ? '<div class="card" style="padding:16px;"><div class="menu-item-card" style="padding:0;margin-bottom:14px;"><span class="menu-item-card-icon" style="--fill:var(--cat-mint-fill);--ink:var(--cat-mint-ink)">' + ICONS.checkCircle + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + s.archivo + '</div><div class="menu-item-card-sub">' + s.creadas + " fila" + (s.creadas === 1 ? "" : "s") + " le\xEDda" + (s.creadas === 1 ? "" : "s") + '</div></div></div><div class="rule-card-detail" style="margin-bottom:8px;">' + ICONS.check + "<span>" + s.creadas + ' transacciones creadas</span></div><div class="rule-card-detail" style="margin-bottom:8px;">' + ICONS.lockSmall + "<span>" + s.conRegla + ' categorizadas autom\xE1ticamente por una regla existente</span></div><div class="rule-card-detail" style="margin-bottom:' + (s.errores.length ? "8px" : "0") + ';">' + ICONS.question + "<span>" + s.pendientes + " quedaron pendientes de categorizar</span></div>" + (s.errores.length ? '<div class="rule-card-detail" style="color:var(--expense-ink);">' + s.errores.length + " fila" + (s.errores.length === 1 ? "" : "s") + " no se pudo leer</div>" : "") + '<button class="budget-add-link" data-import-again style="margin-top:14px;">Importar otro archivo</button>' + (s.pendientes > 0 ? '<button class="save-tx-btn" style="width:100%;margin-top:10px;" data-goto-pending>Ir a categorizarlas</button>' : "") + "</div>" : '<div class="card file-drop-card">' + ICONS.inbox + '<p>Sube un archivo CSV con tus movimientos. Cada fila necesita fecha, descripci\xF3n del comercio y monto (negativo para gastos, positivo para ingresos).</p><label class="save-tx-btn" style="display:inline-block;cursor:pointer;">Elegir archivo<input type="file" accept=".csv,text/csv" data-csv-file-input style="display:none;"></label><div class="file-format-hint">Formato esperado: <code>fecha,descripcion,monto</code><br>Ej: <code>2026-08-20,Jumbo \xD1u\xF1oa,-45000</code></div></div>');
  }
  __name(renderMenuImportar, "renderMenuImportar");
  var RECON_PDFJS_VERSION = "3.11.174";
  var CC_COLS = { fecha: [15, 50], detalle: [50, 236], sucursal: [236, 343], cargo: [343, 419], abono: [419, 533], saldo: [533, 650] };
  var TC_COLS = { lugar: [20, 97], fecha: [97, 140], codigo: [140, 194], detalle: [194, 379], monto_op: [379, 441], monto_pagar: [441, 503], ncuota: [503, 534], valor_cuota: [534, 650] };
  function ensurePdfJs() {
    if (typeof pdfjsLib === "undefined") return false;
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/" + RECON_PDFJS_VERSION + "/pdf.worker.min.js";
    }
    return true;
  }
  __name(ensurePdfJs, "ensurePdfJs");
  function parseMontoConMoneda(s) {
    if (!s) return null;
    const txt = String(s);
    const esUSD2 = /\bUSD?\b|US\s*\$|U\$S/i.test(txt);
    if (!esUSD2) {
      const v2 = parseMontoCLP(txt);
      return v2 === null ? null : { monto: v2, moneda: "CLP" };
    }
    const neg = /-/.test(txt);
    const soloNum = txt.replace(/[^0-9.,]/g, "");
    if (!soloNum) return null;
    const ultimoSep = Math.max(soloNum.lastIndexOf(","), soloNum.lastIndexOf("."));
    let entero = soloNum, decimales = "";
    if (ultimoSep !== -1 && soloNum.length - ultimoSep - 1 <= 2) {
      entero = soloNum.slice(0, ultimoSep);
      decimales = soloNum.slice(ultimoSep + 1);
    }
    const v = parseFloat(entero.replace(/[.,]/g, "") + (decimales ? "." + decimales : ""));
    if (!isFinite(v)) return null;
    return { monto: neg ? -v : v, moneda: "USD" };
  }
  __name(parseMontoConMoneda, "parseMontoConMoneda");
  function parseMontoCLP(s) {
    if (!s) return null;
    const neg = /-/.test(s);
    const digits = s.replace(/[^0-9]/g, "");
    if (!digits) return null;
    const v = parseInt(digits, 10);
    return neg ? -v : v;
  }
  __name(parseMontoCLP, "parseMontoCLP");
  async function extractPdfPagesWords(arrayBuffer, password) {
    const params = { data: arrayBuffer };
    if (password) params.password = password;
    const pdf = await pdfjsLib.getDocument(params).promise;
    const pages = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      const words = [];
      content.items.forEach(function(it) {
        const text = (it.str || "").trim();
        if (!text) return;
        words.push({ text, x0: it.transform[4], top: viewport.height - it.transform[5] });
      });
      pages.push(words);
    }
    return pages;
  }
  __name(extractPdfPagesWords, "extractPdfPagesWords");
  function groupRows(words) {
    const TOL = 4;
    const sorted = words.slice().sort(function(a, b) {
      return a.top - b.top;
    });
    const rows = [];
    sorted.forEach(function(w) {
      let row = null;
      for (let i = rows.length - 1; i >= 0; i--) {
        if (Math.abs(rows[i].top - w.top) <= TOL) {
          row = rows[i];
          break;
        }
        if (rows[i].top < w.top - TOL) break;
      }
      if (!row) {
        row = { top: w.top, items: [] };
        rows.push(row);
      }
      row.items.push(w);
      row.top = (row.top * (row.items.length - 1) + w.top) / row.items.length;
    });
    rows.sort(function(a, b) {
      return a.top - b.top;
    });
    return rows.map(function(r) {
      return r.items.slice().sort(function(a, b) {
        return a.x0 - b.x0;
      });
    });
  }
  __name(groupRows, "groupRows");
  function bucketColumn(x0, cols) {
    for (const name in cols) {
      const r = cols[name];
      if (x0 >= r[0] && x0 < r[1]) return name;
    }
    return null;
  }
  __name(bucketColumn, "bucketColumn");
  function bucketizeRow(row, cols) {
    const out = {};
    Object.keys(cols).forEach(function(k) {
      out[k] = [];
    });
    row.forEach(function(w) {
      const b = bucketColumn(w.x0, cols);
      if (b) out[b].push(w.text);
    });
    const flat = {};
    Object.keys(out).forEach(function(k) {
      flat[k] = out[k].join(" ").trim();
    });
    return flat;
  }
  __name(bucketizeRow, "bucketizeRow");
  function detectarTipoCartola(pagesWords) {
    const t = (pagesWords[0] || []).map(function(w) {
      return w.text;
    }).join(" ").toUpperCase();
    if (t.indexOf("TARJETA DE CR") !== -1 && t.indexOf("NACIONAL") !== -1) return "tarjeta_nacional";
    if (t.indexOf("CUENTA CORRIENTE") !== -1) return "cuenta_corriente";
    return null;
  }
  __name(detectarTipoCartola, "detectarTipoCartola");
  function contextoAnioCuentaCorriente(pagesWords) {
    const t = (pagesWords[0] || []).map(function(w) {
      return w.text;
    }).join(" ");
    const fechas = t.match(/\d{2}\/\d{2}\/\d{4}/g) || [];
    if (!fechas.length) return { year: (/* @__PURE__ */ new Date()).getFullYear(), month: (/* @__PURE__ */ new Date()).getMonth() + 1 };
    const ultima = fechas[fechas.length - 1];
    const [dd, mm, yyyy] = ultima.split("/").map(Number);
    return { year: yyyy, month: mm };
  }
  __name(contextoAnioCuentaCorriente, "contextoAnioCuentaCorriente");
  function fechaConContexto(ddmm, ctx) {
    const m = ddmm.match(/^(\d{2})\/(\d{2})$/);
    if (!m) return null;
    const dd = m[1], mm = parseInt(m[2], 10);
    const year = mm <= ctx.month ? ctx.year : ctx.year - 1;
    return year + "-" + String(mm).padStart(2, "0") + "-" + dd;
  }
  __name(fechaConContexto, "fechaConContexto");
  function parseCuentaCorrienteMovs(pagesWords) {
    const ctx = contextoAnioCuentaCorriente(pagesWords);
    const merged = [];
    pagesWords.forEach(function(words) {
      const rows = groupRows(words).map(function(r) {
        return bucketizeRow(r, CC_COLS);
      });
      let i = 0;
      while (i < rows.length) {
        const r = rows[i];
        if (/^\d{2}\/\d{2}$/.test(r.fecha)) {
          if (r.detalle && (r.cargo || r.abono)) {
            merged.push({ fecha: r.fecha, detalle: r.detalle, cargo: r.cargo, abono: r.abono });
            i += 1;
          } else {
            const nxt = rows[i + 1] || { detalle: "", sucursal: "", cargo: "", abono: "", saldo: "" };
            const detalle = (r.detalle + " " + nxt.detalle).replace(/\s+/g, " ").trim();
            merged.push({ fecha: r.fecha, detalle, cargo: r.cargo || nxt.cargo, abono: r.abono || nxt.abono });
            i += 2;
          }
        } else {
          i += 1;
        }
      }
    });
    const movimientos = [];
    merged.forEach(function(r) {
      const fechaISO = fechaConContexto(r.fecha, ctx);
      if (!fechaISO) return;
      const cargo = parseMontoCLP(r.cargo);
      const abono = parseMontoCLP(r.abono);
      if (cargo === null && abono === null) return;
      const detalleUpper = r.detalle.toUpperCase();
      let esEspecial = null;
      if (/SUELDO/.test(detalleUpper)) esEspecial = "sueldo";
      else if (/CARGO POR PAGO TC|PAGO TARJETA DE CREDITO|PAGO TARJETA DE CR/.test(detalleUpper)) esEspecial = "pago_tarjeta";
      const contraparte = r.detalle.match(/(?:DE|A)\s*:\s*(.+?)(?:\s+(?:INTERNET|CENTRAL))?$/i);
      const comercioSugerido = contraparte ? contraparte[1].trim() : r.detalle.replace(/\s+(INTERNET|CENTRAL)$/i, "").trim();
      movimientos.push({
        fecha: fechaISO,
        detalle: r.detalle,
        comercioSugerido: comercioSugerido || r.detalle,
        monto: abono !== null ? abono : -Math.abs(cargo),
        tipoMov: abono !== null ? "ingreso" : "gasto",
        esEspecial
      });
    });
    return movimientos;
  }
  __name(parseCuentaCorrienteMovs, "parseCuentaCorrienteMovs");
  function parseTarjetaNacionalMovs(pagesWords) {
    const merged = [];
    pagesWords.forEach(function(words) {
      const rows = groupRows(words).map(function(r) {
        return bucketizeRow(r, TC_COLS);
      });
      rows.forEach(function(r) {
        if (/^\d{2}\/\d{2}\/\d{2}$/.test(r.fecha) && /\$/.test(r.monto_op)) merged.push(r);
      });
    });
    const movimientos = [];
    merged.forEach(function(r) {
      const [dd, mm, yy] = r.fecha.split("/");
      const fechaISO = "20" + yy + "-" + mm + "-" + dd;
      const monto = parseMontoCLP(r.monto_op);
      if (monto === null) return;
      const codigoSinNumero = r.codigo.replace(/^\d{6,}\s*/, "").trim();
      const detalleCompleto = (codigoSinNumero + " " + r.detalle).replace(/\s+/g, " ").trim();
      const filaCompleta = (r.codigo + " " + r.detalle).toUpperCase();
      let esEspecial = null;
      if (/MONTO CANCELADO/.test(filaCompleta)) esEspecial = "pago_recibido";
      const cuotaMatch = (r.ncuota || "").match(/(\d{1,2})\s*(?:\/|\s+DE\s+|-)\s*(\d{1,2})/i);
      const valorCuota = parseMontoCLP(r.valor_cuota);
      const conMoneda = parseMontoConMoneda(r.monto_op);
      const esUSD2 = !!conMoneda && conMoneda.moneda === "USD";
      const esCuota = !!cuotaMatch && valorCuota !== null && valorCuota !== 0;
      const montoFinal = esCuota ? valorCuota : monto;
      movimientos.push({
        fecha: fechaISO,
        detalle: detalleCompleto,
        comercioSugerido: detalleCompleto,
        monto: montoFinal < 0 ? montoFinal : -Math.abs(montoFinal),
        // on a card statement, every purchase is an expense
        tipoMov: "gasto",
        esEspecial,
        // Se arrastran para que el diff pueda decir "cuota 3 de 12" en pantalla y, sobre todo, para
        // desempatar cuando dos cuotas del mismo comercio caen en el mismo período con igual monto
        // (ver matchConfidence en reconcile.ts).
        cuotaNumero: esCuota ? parseInt(cuotaMatch[1], 10) : void 0,
        cuotaTotal: esCuota ? parseInt(cuotaMatch[2], 10) : void 0,
        montoOperacion: esCuota ? Math.abs(monto) : void 0,
        // En dólares el monto de arriba queda provisorio: la conversión se hace en
        // parseCartolaPdf, que sí puede esperar la consulta del tipo de cambio del día.
        moneda: esUSD2 ? "USD" : void 0,
        montoOriginal: esUSD2 ? Math.abs(conMoneda.monto) : void 0
      });
    });
    return movimientos;
  }
  __name(parseTarjetaNacionalMovs, "parseTarjetaNacionalMovs");
  async function parseStatementPDF(arrayBuffer, password) {
    if (!ensurePdfJs()) throw new Error("No se pudo cargar el lector de PDF (revisa tu conexi\xF3n a internet).");
    let pagesWords;
    try {
      pagesWords = await extractPdfPagesWords(arrayBuffer, password);
    } catch (err) {
      if (err && err.name === "PasswordException") throw new Error("PDF_PASSWORD_REQUERIDA");
      throw err;
    }
    const tipo = detectarTipoCartola(pagesWords);
    let movimientos = [];
    if (tipo === "cuenta_corriente") movimientos = parseCuentaCorrienteMovs(pagesWords);
    else if (tipo === "tarjeta_nacional") movimientos = parseTarjetaNacionalMovs(pagesWords);
    movimientos.forEach(function(m, idx) {
      m.fuenteLineaId = movementLineId(m, idx);
    });
    const enUSD = movimientos.filter(function(m) {
      return m.moneda === "USD";
    });
    if (enUSD.length) {
      const fechas = Array.from(new Set(enUSD.map(function(m) {
        return m.fecha;
      })));
      const tasas = {};
      for (const f of fechas) {
        tasas[f] = await tipoCambioUSDCLP(f);
      }
      enUSD.forEach(function(m) {
        const tc = tasas[m.fecha];
        m.tipoCambio = tc || null;
        const signo = m.monto < 0 ? -1 : 1;
        m.monto = tc ? signo * convertirUSDaCLP(m.montoOriginal, tc) : 0;
      });
      movimientos.forEach(function(m, idx) {
        m.fuenteLineaId = movementLineId(m, idx);
      });
    }
    return { tipo, movimientos };
  }
  __name(parseStatementPDF, "parseStatementPDF");
  function pgBytesToArrayBuffer(val) {
    if (val instanceof ArrayBuffer) return val;
    if (Array.isArray(val)) return new Uint8Array(val).buffer;
    let hex = String(val || "");
    if (hex.slice(0, 2) === "\\x") hex = hex.slice(2);
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
    return bytes.buffer;
  }
  __name(pgBytesToArrayBuffer, "pgBytesToArrayBuffer");
  var MESES_RETENCION_CARTOLAS = 2;
  async function loadAvailableStatements() {
    if (!sb || !currentHouseholdId) return;
    try {
      await sb.rpc("limpiar_cartolas_vencidas");
    } catch (err) {
      console.warn("Pitucas sin lucas \u2014 no se pudo limpiar cartolas vencidas:", err);
    }
    try {
      const { data, error } = await sb.from("cartolas_importadas").select("id,tipo,nombre_archivo,recibido_en,periodo_desde,periodo_hasta,procesado").eq("household_id", currentHouseholdId).order("recibido_en", { ascending: false });
      if (error) throw error;
      state.reconciliar.disponibles = data || [];
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error cargando cartolas por correo:", err);
      state.reconciliar.disponibles = [];
    }
    if (state.menuSection === "reconciliar") renderMenuView();
  }
  __name(loadAvailableStatements, "loadAvailableStatements");
  async function useImportedStatement(id, password) {
    if (state.demoMode) {
      toast("No disponible en modo demo");
      return;
    }
    const item = state.reconciliar.disponibles.find(function(d) {
      return d.id === id;
    });
    if (!item) return;
    state.reconciliar.cargando = true;
    state.reconciliar.errorPassword = null;
    renderMenuView();
    try {
      const { data, error } = await sb.from("cartolas_importadas").select("contenido").eq("id", id).single();
      if (error) throw error;
      const buf = pgBytesToArrayBuffer(data.contenido);
      const res = await parseStatementPDF(buf, password);
      state.reconciliar.cargando = false;
      if (!res.tipo) {
        state.reconciliar.error = "No reconoc\xED el formato de este PDF \u2014 pru\xE9balo subi\xE9ndolo a mano para revisar.";
        renderMenuView();
        return;
      }
      state.reconciliar.archivo = item.nombre_archivo || (item.tipo === "cuenta_corriente" ? "Cartola cuenta corriente" : "Estado de cuenta tarjeta");
      res.movimientos.forEach(function(m) {
        m.__match = findSimilarTx(m);
      });
      state.reconciliar.tipo = res.tipo;
      state.reconciliar.movimientos = res.movimientos;
      state.reconciliar.usandoId = null;
      state.reconciliar.eliminarSeleccionados = [];
      if (!navPeek() || navPeek().type !== "cartola-abierta") navPush({ type: "cartola-abierta" });
      renderMenuView();
      const per = statementPeriod(res.movimientos);
      const campos = { procesado: true };
      if (per) {
        campos.periodo_desde = per.desde;
        campos.periodo_hasta = per.hasta;
      }
      item.procesado = true;
      if (per) {
        item.periodo_desde = per.desde;
        item.periodo_hasta = per.hasta;
      }
      sb.from("cartolas_importadas").update(campos).eq("id", id).then(function() {
      }, function() {
      });
    } catch (err) {
      state.reconciliar.cargando = false;
      if (err && err.message === "PDF_PASSWORD_REQUERIDA") {
        state.reconciliar.errorPassword = password ? "Esa clave no abri\xF3 el archivo \u2014 pru\xE9bala de nuevo." : "Este PDF pide una clave.";
      } else {
        state.reconciliar.errorPassword = "No se pudo leer el archivo: " + (err && err.message ? err.message : err);
      }
      renderMenuView();
    }
  }
  __name(useImportedStatement, "useImportedStatement");
  async function tryOpenStatementFile(buffer, nombre, password) {
    if (state.demoMode) {
      toast("No disponible en modo demo");
      return;
    }
    state.reconciliar.cargando = true;
    state.reconciliar.error = null;
    state.reconciliar.errorPassword = null;
    renderMenuView();
    try {
      const res = await parseStatementPDF(buffer.slice(0), password);
      state.reconciliar.cargando = false;
      state.reconciliar.archivoBuffer = null;
      state.reconciliar.archivoNombrePendiente = null;
      if (!res.tipo) {
        state.reconciliar.error = "No reconoc\xED el formato de este PDF \u2014 por ahora solo lee cartolas de cuenta corriente y estados de cuenta de tarjeta de cr\xE9dito de Banco Edwards / Banco de Chile.";
        renderMenuView();
        return;
      }
      state.reconciliar.archivo = nombre;
      res.movimientos.forEach(function(m) {
        m.__match = findSimilarTx(m);
      });
      state.reconciliar.tipo = res.tipo;
      state.reconciliar.movimientos = res.movimientos;
      state.reconciliar.eliminarSeleccionados = [];
      if (!navPeek() || navPeek().type !== "cartola-abierta") navPush({ type: "cartola-abierta" });
      renderMenuView();
    } catch (err) {
      state.reconciliar.cargando = false;
      if (err && err.message === "PDF_PASSWORD_REQUERIDA") {
        state.reconciliar.archivoBuffer = buffer;
        state.reconciliar.archivoNombrePendiente = nombre;
        state.reconciliar.errorPassword = password ? "Esa clave no abri\xF3 el archivo \u2014 pru\xE9bala de nuevo." : "Este PDF pide una clave.";
      } else {
        state.reconciliar.archivoBuffer = null;
        state.reconciliar.archivoNombrePendiente = null;
        state.reconciliar.error = "No se pudo leer el archivo: " + (err && err.message ? err.message : err);
      }
      renderMenuView();
    }
  }
  __name(tryOpenStatementFile, "tryOpenStatementFile");
  function findSimilarTx(mov) {
    if (mov.fuenteLineaId) {
      const yaRegistrada = TRANSACTIONS.find(function(t) {
        return t.fuenteLineaId === mov.fuenteLineaId;
      });
      if (yaRegistrada) return yaRegistrada;
    }
    const montoAbs = Math.abs(mov.monto);
    return TRANSACTIONS.find(function(t) {
      if (t.tipo !== mov.tipoMov) return false;
      if (Math.abs(t.monto - montoAbs) > 1) return false;
      const d1 = /* @__PURE__ */ new Date(t.fecha + "T00:00:00"), d2 = /* @__PURE__ */ new Date(mov.fecha + "T00:00:00");
      const diffDias = Math.abs(d1.getTime() - d2.getTime()) / 864e5;
      return diffDias <= 2;
    }) || null;
  }
  __name(findSimilarTx, "findSimilarTx");
  var MESES_CORTOS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function periodoCartolaLabel(d) {
    if (d.periodo_desde && d.periodo_hasta) {
      const [ay, am, ad] = d.periodo_desde.split("-").map(Number);
      const [by, bm, bd] = d.periodo_hasta.split("-").map(Number);
      if (ay === by && am === bm) return MESES_CORTOS[am - 1] + " " + ay;
      if (ay === by) return ad + " " + MESES_CORTOS[am - 1] + " \u2013 " + bd + " " + MESES_CORTOS[bm - 1] + " " + by;
      return ad + " " + MESES_CORTOS[am - 1] + " " + ay + " \u2013 " + bd + " " + MESES_CORTOS[bm - 1] + " " + by;
    }
    return null;
  }
  __name(periodoCartolaLabel, "periodoCartolaLabel");
  function renderCartolasDisponiblesBlock() {
    const R = state.reconciliar;
    if (!R.disponibles.length) return "";
    const tipoLabel = { cuenta_corriente: "Cartola cuenta corriente", tarjeta_nacional: "Estado de cuenta tarjeta" };
    const filas = R.disponibles.map(function(d) {
      const abriendo = R.usandoId === d.id;
      const label = tipoLabel[d.tipo] || d.nombre_archivo || "Cartola";
      const fechaTxt = dayLabel(d.recibido_en.slice(0, 10));
      if (abriendo) {
        return '<div class="card" style="padding:14px;margin-bottom:8px;"><div style="font-weight:700;font-size:13.5px;margin-bottom:2px;">' + label + '</div><div class="muted" style="font-size:12px;margin-bottom:10px;">Lleg\xF3 por correo el ' + fechaTxt + '</div><input type="password" inputmode="numeric" class="draft-input" data-statement-password-input placeholder="\xDAltimos 4 d\xEDgitos de tu RUT antes del d\xEDgito verificador" value="' + (R.passwordDraft || "") + '">' + (R.errorPassword ? '<div class="field-error">' + R.errorPassword + "</div>" : "") + '<div style="display:flex;gap:8px;margin-top:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-statement-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-statement-open="' + d.id + '">Abrir</button></div></div>';
      }
      const periodo = periodoCartolaLabel(d);
      const yaRevisada = !!d.procesado;
      return '<div class="card" style="padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;"><div style="min-width:0;"><div style="font-weight:700;font-size:13.5px;">' + label + (periodo ? ' <span class="muted" style="font-weight:600;">\xB7 ' + esc(periodo) + "</span>" : ' <span class="muted" style="font-weight:600;">\xB7 per\xEDodo sin identificar</span>') + '</div><div class="muted" style="font-size:12px;">' + (yaRevisada ? "Ya la revisaste \xB7 lleg\xF3 el " + fechaTxt : "Lleg\xF3 por correo el " + fechaTxt) + '</div></div><button class="chip" data-statement-use="' + d.id + '">' + (yaRevisada ? "Ver de nuevo" : "Usar esta") + "</button></div>";
    }).join("");
    const sinPeriodo = R.disponibles.filter(function(d) {
      return !d.periodo_desde;
    }).length;
    const avisoPeriodo = !sinPeriodo ? "" : '<div class="file-format-hint" style="margin:0 0 10px;">Tu banco le pone el mismo nombre al archivo todos los meses, as\xED que hasta abrirlas no se sabe de qu\xE9 per\xEDodo son. \xC1brela una vez con tu clave y el per\xEDodo queda guardado.</div>';
    return '<div class="section-title" style="margin-top:0;">Cartolas que llegaron por correo</div>' + avisoPeriodo + filas + // Se dice acá, donde están las cartolas a la vista, y se dice la parte que de verdad
    // preocupa: que lo que se borra es el PDF, no lo que ya sacaste de él.
    '<div class="file-format-hint" style="margin-top:2px;">Las cartolas se borran solas ' + MESES_RETENCION_CARTOLAS + " meses despu\xE9s de llegar. Las transacciones que hayas creado desde ellas se quedan \u2014 lo \xFAnico que se borra es el PDF del banco.</div>";
  }
  __name(renderCartolasDisponiblesBlock, "renderCartolasDisponiblesBlock");
  function renderMenuReconciliar() {
    const R = state.reconciliar;
    const head = menuScreenHead("Reconciliar con la cartola");
    if (R.cargando) {
      document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card">' + ICONS.inbox + "<h3>Leyendo tu PDF\u2026</h3></div>";
      return;
    }
    if (R.archivoNombrePendiente) {
      document.getElementById("view-root").innerHTML = head + '<div class="card" style="padding:14px;"><div style="font-weight:700;font-size:13.5px;margin-bottom:2px;">' + R.archivoNombrePendiente + '</div><div class="muted" style="font-size:12px;margin-bottom:10px;">Este PDF est\xE1 protegido con clave.</div><input type="password" inputmode="numeric" class="draft-input" data-statement-password-input placeholder="\xDAltimos 4 d\xEDgitos de tu RUT antes del d\xEDgito verificador" value="' + (R.passwordDraft || "") + '">' + (R.errorPassword ? '<div class="field-error">' + R.errorPassword + "</div>" : "") + '<div style="display:flex;gap:8px;margin-top:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-reconcile-file-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-reconcile-file-open>Abrir</button></div></div>';
      return;
    }
    if (!R.movimientos.length && !R.error) {
      document.getElementById("view-root").innerHTML = head + renderCartolasDisponiblesBlock() + '<div class="card file-drop-card">' + ICONS.inbox + '<p>Sube el PDF de tu cuenta corriente o de tu estado de cuenta de tarjeta de cr\xE9dito. La app compara cada movimiento contra lo que ya tienes registrado \u2014 nunca sube el archivo a ning\xFAn servidor, se lee ac\xE1 mismo en tu navegador.</p><label class="save-tx-btn" style="display:inline-block;cursor:pointer;">Elegir archivo PDF<input type="file" accept="application/pdf" data-reconcile-file-input style="display:none;"></label></div>';
      return;
    }
    if (R.error) {
      document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card">' + ICONS.ban + "<h3>No se pudo leer</h3><p>" + R.error + '</p><button class="save-tx-btn" style="margin-top:12px;" data-reconcile-reset>Probar con otro archivo</button></div>';
      return;
    }
    const normales = R.movimientos.filter(function(m) {
      return m.esEspecial !== "pago_tarjeta" && m.esEspecial !== "pago_recibido";
    });
    const pagosTarjeta = R.movimientos.filter(function(m) {
      return m.esEspecial === "pago_tarjeta";
    });
    const conMatch = normales.filter(function(m) {
      return !!m.__match;
    });
    const sinMatch = normales.filter(function(m) {
      return !m.__match;
    });
    let resumenTarjeta = "";
    if (pagosTarjeta.length) {
      const totalPagos = pagosTarjeta.reduce(function(s, m) {
        return s + Math.abs(m.monto);
      }, 0);
      const ym = R.movimientos[0] ? periodoDe(R.movimientos[0].fecha) : periodoActual();
      const comprasRegistradas = txsOfMonth(ym).filter(function(t) {
        return t.tipo === "gasto" && PAYMENT_METHODS[t.medio] && PAYMENT_METHODS[t.medio].icon === "card";
      }).reduce(function(s, t) {
        return s + t.monto;
      }, 0);
      resumenTarjeta = '<div class="card" style="padding:14px 16px;margin-bottom:14px;"><div class="sheet-block-title" style="margin-bottom:6px;">Pago de tarjeta este mes</div><p class="muted" style="margin-bottom:4px;">Se pag\xF3 ' + money(totalPagos) + " en " + pagosTarjeta.length + " cargo" + (pagosTarjeta.length === 1 ? "" : "s") + ' de tarjeta de cr\xE9dito.</p><p class="muted">Tienes ' + money(comprasRegistradas) + " en compras con tarjeta registradas este mes \u2014 esto es solo referencial, la cartola de tarjeta detalla cada compra por separado.</p></div>";
    }
    function filaHtml(m, idx, yaRegistrada) {
      const acciones = yaRegistrada ? '<span class="tx-state state-cobrado-inline">Ya registrada</span>' : '<div style="display:flex;gap:6px;"><button class="chip" data-reconcile-add="' + idx + '">+ Agregar</button><button class="chip" style="background:var(--surface-sunken);color:var(--text-secondary);" data-reconcile-not-expense="' + idx + '">' + (m.tipoMov === "ingreso" ? "No es ingreso" : "No es gasto") + "</button></div>";
      return '<div class="card" style="padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;"><div style="min-width:0;"><div style="font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(m.comercioSugerido || m.detalle) + '</div><div class="muted" style="font-size:12px;">' + dayLabel(m.fecha) + (m.esEspecial === "sueldo" ? " \xB7 Sueldo" : "") + '</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;"><span class="tabular" style="font-weight:600;">' + (m.tipoMov === "ingreso" ? "+" : "") + money(Math.abs(m.monto)) + "</span>" + acciones + "</div></div>";
    }
    __name(filaHtml, "filaHtml");
    const listaHtml = normales.map(function(m, idx) {
      return filaHtml(m, idx, !!m.__match);
    }).join("");
    document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card" style="padding:14px;margin-bottom:14px;"><p class="muted" style="margin:0;">' + R.archivo + " \u2014 " + normales.length + " movimiento" + (normales.length === 1 ? "" : "s") + ", " + conMatch.length + " ya registrado" + (conMatch.length === 1 ? "" : "s") + ", " + sinMatch.length + " para revisar.</p></div>" + resumenTarjeta + (sinMatch.length ? '<button class="budget-add-link" data-reconcile-add-all style="margin-bottom:10px;">Agregar los ' + sinMatch.length + " que faltan</button>" : "") + listaHtml + renderReconcileDiffSection(R) + '<button class="budget-add-link" data-reconcile-reset style="margin-top:10px;">Probar con otro archivo</button>';
  }
  __name(renderMenuReconciliar, "renderMenuReconciliar");
  var DIAS_VENTANA_ELEGIR = 20;
  function candidatosParaElegir(mov) {
    if (!mov) return [];
    const f0 = (/* @__PURE__ */ new Date(mov.fecha + "T00:00:00")).getTime();
    return TRANSACTIONS.filter(function(t) {
      if (t.tipo !== mov.tipoMov) return false;
      if (t.conciliada) return false;
      const d = Math.abs((/* @__PURE__ */ new Date(t.fecha + "T00:00:00")).getTime() - f0) / 864e5;
      return d <= DIAS_VENTANA_ELEGIR;
    }).slice().sort(function(a, b) {
      return b.fecha.localeCompare(a.fecha);
    });
  }
  __name(candidatosParaElegir, "candidatosParaElegir");
  function renderElegirCalceHtml(mov) {
    const cands = candidatosParaElegir(mov);
    if (!cands.length) {
      return '<div class="file-format-hint" style="margin-top:8px;">No hay transacciones cercanas a esta fecha para emparejar. Puedes agregarla como nueva desde la lista de arriba.</div><button class="budget-add-link" data-elegir-calce-cancelar style="margin-top:6px;">Cancelar</button>';
    }
    return '<div style="margin-top:8px;"><div class="muted" style="font-size:11.5px;margin-bottom:6px;">Elige cu\xE1l de tus transacciones es esta l\xEDnea. Se empareja sin tocar su categor\xEDa, su nota ni sus cobros a personas.</div>' + cands.map(function(t) {
      return '<button class="chip" style="display:block;width:100%;text-align:left;margin-bottom:6px;" data-elegir-calce-tx="' + t.id + '" data-elegir-calce-linea="' + esc(mov.fuenteLineaId || "") + '">' + esc(t.comercio) + " \xB7 " + money(t.monto) + " \xB7 " + dayLabel(t.fecha) + (isProtectedOrigin(t) ? " \xB7 a mano" : "") + "</button>";
    }).join("") + '<button class="budget-add-link" data-elegir-calce-cancelar>Cancelar</button></div>';
  }
  __name(renderElegirCalceHtml, "renderElegirCalceHtml");
  function renderReconcileDiffSection(R) {
    if (!R.movimientos.length) return "";
    const diff = buildReconcileDiff(R.movimientos, R.tipo);
    const totalAltas = diff.agregar.filter(function(i) {
      return i.confianza === "alta";
    }).length;
    if (!diff.agregar.length && !diff.mergear.length && !diff.eliminarPropuesto.length && !diff.revisar.length && !diff.manualesIgnoradas.length) {
      return "";
    }
    let html = '<div class="section-title">Revisi\xF3n autom\xE1tica de este per\xEDodo</div>';
    if (diff.mergear.length) {
      const autos = diff.mergear.filter(function(i) {
        return !i.requiereConfirmacion;
      }).length;
      html += '<div class="card" style="padding:14px;margin-bottom:10px;"><div class="sheet-block-title" style="margin-bottom:6px;">Ya est\xE1n en la app (' + diff.mergear.length + ')</div><p class="muted" style="margin-bottom:10px;">Estas l\xEDneas de la cartola corresponden a transacciones que ya tienes. Emparejarlas las deja marcadas como respaldadas por la cartola; <b>no se borra ni se cambia nada de lo que ya escribiste</b>.</p>' + (autos ? '<button class="budget-add-link" data-reconcile-merge-autos style="margin-bottom:8px;">Emparejar las ' + autos + " que calzan exacto</button>" : "") + diff.mergear.map(function(item) {
        const m = item.movimiento, t = item.tx;
        const dif = item.diferenciaMonto;
        const difTxt = dif === null ? "" : '<div class="muted" style="font-size:11.5px;margin-top:3px;">Tu monto: ' + money(t.monto) + " \xB7 la cartola dice " + money(Math.abs(m.monto)) + " (" + (dif > 0 ? "+" : "") + money(dif) + "). Se mantiene el tuyo.</div>";
        const cobrosTxt = (t.porCobrar || []).length ? '<div class="muted" style="font-size:11.5px;margin-top:3px;">Tiene ' + t.porCobrar.length + " cobro" + (t.porCobrar.length === 1 ? "" : "s") + " a personas \u2014 no se tocan.</div>" : "";
        return '<div style="padding:10px 0;border-top:1px solid var(--border);"><div style="font-weight:600;font-size:13px;">' + esc(m.comercioSugerido || m.detalle) + " \u2014 " + money(Math.abs(m.monto)) + '</div><div class="muted" style="font-size:11.5px;">' + dayLabel(m.fecha) + " \xB7 calza con <b>" + esc(t.comercio) + "</b> (" + dayLabel(t.fecha) + ") \xB7 confianza " + item.confianza + (item.requiereConfirmacion && isProtectedOrigin(t) ? " \xB7 la subiste a mano" : "") + "</div>" + difTxt + cobrosTxt + '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;"><button class="chip" data-reconcile-merge="' + esc(m.fuenteLineaId || "") + '" data-merge-tx="' + t.id + '">Es la misma</button>' + (dif !== null ? '<button class="chip" data-reconcile-merge="' + esc(m.fuenteLineaId || "") + '" data-merge-tx="' + t.id + '" data-merge-monto="1">Es la misma y usar ' + money(Math.abs(m.monto)) + "</button>" : "") + "</div></div>";
      }).join("") + "</div>";
    }
    if (diff.agregar.length) {
      html += '<div class="card" style="padding:14px;margin-bottom:10px;"><div class="sheet-block-title" style="margin-bottom:6px;">Faltan en la app (' + diff.agregar.length + ')</div><p class="muted" style="margin-bottom:10px;">Est\xE1n en la cartola pero ninguna transacci\xF3n registrada calza con ellos.</p>' + (totalAltas ? '<button class="budget-add-link" data-reconcile-diff-add-altas style="margin-bottom:8px;">Agregar las ' + totalAltas + " de confianza alta</button>" : "") + diff.agregar.map(function(item) {
        const m = item.movimiento;
        const eligiendo = R.eligiendoParaLinea && R.eligiendoParaLinea === m.fuenteLineaId;
        return '<div style="padding:8px 0;border-top:1px solid var(--border);"><div style="display:flex;justify-content:space-between;gap:10px;"><div style="min-width:0;"><div style="font-weight:600;font-size:13px;">' + esc(m.comercioSugerido || m.detalle) + '</div><div class="muted" style="font-size:11.5px;">' + dayLabel(m.fecha) + " \xB7 confianza " + item.confianza + '</div></div><span class="tabular" style="font-weight:600;flex-shrink:0;">' + (m.tipoMov === "ingreso" ? "+" : "") + money(Math.abs(m.monto)) + "</span></div>" + (eligiendo ? renderElegirCalceHtml(m) : '<button class="budget-add-link" data-elegir-calce-abrir="' + esc(m.fuenteLineaId || "") + '" style="margin-top:4px;">Ya la tengo \u2014 elegir cu\xE1l es</button>') + "</div>";
      }).join("") + "</div>";
    }
    if (diff.eliminarPropuesto.length) {
      html += '<div class="card" style="padding:14px;margin-bottom:10px;"><div class="sheet-block-title" style="margin-bottom:6px;">Posibles a eliminar (' + diff.eliminarPropuesto.length + ')</div><p class="muted" style="margin-bottom:10px;">Registradas autom\xE1ticamente, pero esta cartola no las respalda (o las muestra anuladas). Marca las que quieras eliminar \u2014 nunca se borran solas.</p>' + diff.eliminarPropuesto.map(function(item) {
        const t = item.tx;
        const checked = R.eliminarSeleccionados.indexOf(t.id) !== -1;
        return '<label style="display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-top:1px solid var(--border);cursor:pointer;"><input type="checkbox" data-reconcile-diff-elim-check="' + t.id + '" ' + (checked ? "checked" : "") + ' style="margin-top:3px;"><div style="min-width:0;flex:1;"><div style="font-weight:600;font-size:13px;">' + esc(t.comercio) + " \u2014 " + money(t.monto) + '</div><div class="muted" style="font-size:11.5px;">' + dayLabel(t.fecha) + '</div><div class="muted" style="font-size:11.5px;margin-top:2px;">' + item.motivo + "</div></div></label>";
      }).join("") + '<button class="save-tx-btn" data-reconcile-diff-elim-confirmar style="margin-top:10px;width:100%;" ' + (R.eliminarSeleccionados.length ? "" : "disabled") + ">Eliminar seleccionadas (" + R.eliminarSeleccionados.length + ")</button></div>";
    }
    if (diff.revisar.length) {
      html += '<div class="card" style="padding:14px;margin-bottom:10px;"><div class="sheet-block-title" style="margin-bottom:6px;">Para revisar a mano (' + diff.revisar.length + ')</div><p class="muted" style="margin-bottom:10px;">Coincidencia dudosa, o hay m\xE1s de una candidata \u2014 no se toca nada autom\xE1ticamente, decide t\xFA.</p>' + diff.revisar.map(function(item) {
        const m = item.movimiento;
        const candidatosTxt = item.candidatos.map(function(t) {
          return esc(t.comercio) + " (" + dayLabel(t.fecha) + ", " + money(t.monto) + ")";
        }).join(" \xB7 ");
        const eligiendo = R.eligiendoParaLinea && R.eligiendoParaLinea === m.fuenteLineaId;
        return '<div style="padding:8px 0;border-top:1px solid var(--border);"><div style="font-weight:600;font-size:13px;">' + esc(m.comercioSugerido || m.detalle) + " \u2014 " + money(Math.abs(m.monto)) + " (" + dayLabel(m.fecha) + ')</div><div class="muted" style="font-size:11.5px;">confianza ' + item.confianza + " \xB7 posibles: " + candidatosTxt + "</div>" + (eligiendo ? renderElegirCalceHtml(m) : '<button class="budget-add-link" data-elegir-calce-abrir="' + esc(m.fuenteLineaId || "") + '" style="margin-top:6px;">Elegir a mano cu\xE1l es</button>') + "</div>";
      }).join("") + "</div>";
    }
    if (diff.manualesIgnoradas.length) {
      html += '<details class="card" style="padding:14px;margin-bottom:10px;"><summary style="font-weight:700;font-size:13.5px;cursor:pointer;">Manuales que no se tocan (' + diff.manualesIgnoradas.length + ')</summary><p class="muted" style="margin:8px 0;">Son transacciones manuales \u2014 la reconciliaci\xF3n autom\xE1tica nunca las modifica ni elimina, aunque la cartola no las respalde.</p>' + diff.manualesIgnoradas.map(function(item) {
        const t = item.tx;
        return '<div style="padding:6px 0;border-top:1px solid var(--border);"><div style="font-weight:600;font-size:12.5px;">' + esc(t.comercio) + " \u2014 " + money(t.monto) + " (" + dayLabel(t.fecha) + ')</div><div class="muted" style="font-size:11px;">' + item.motivo + "</div></div>";
      }).join("") + "</details>";
    }
    return html;
  }
  __name(renderReconcileDiffSection, "renderReconcileDiffSection");
  function createTxFromMovement(m, opts) {
    opts = opts || {};
    const reglaByComercio = {};
    groupedRules().forEach(function(r) {
      reglaByComercio[r.comercio] = r;
    });
    const regla = reglaByComercio[m.comercioSugerido];
    const catId = m.esEspecial === "sueldo" ? "sueldo" : regla && regla.cat ? regla.cat : null;
    const medioId = state.reconciliar.tipo === "tarjeta_nacional" ? ensureUnknownPaymentMethod() : ensureCheckingAccountMethod();
    TRANSACTIONS.unshift({
      id: "trec" + nextImportId(),
      fecha: m.fecha,
      hora: "00:00",
      comercio: m.comercioSugerido || m.detalle,
      monto: Math.abs(m.monto),
      medio: medioId,
      tipo: m.tipoMov,
      // Compra en el extranjero: m.monto ya viene convertido a pesos desde parseCartolaPdf (o en 0
      // si no se consiguió el tipo de cambio de ese día). Acá solo se arrastra la trazabilidad,
      // los mismos tres campos que guarda una compra en dólares ingresada a mano o importada del
      // correo -- las tres vías quedan idénticas.
      ...m.moneda === "USD" ? { moneda: "USD", montoOriginal: m.montoOriginal, tipoCambio: m.tipoCambio || void 0 } : {},
      recurrencia: m.esEspecial === "sueldo" ? "mensual" : "variable",
      // Una línea en dólares SIN tipo de cambio llega con monto 0: no se puede dar por confirmada
      // aunque haya una regla que le calce la categoría, porque el número todavía no es real.
      estado: opts.noEsGasto ? "no_es_gasto" : catId && !(m.moneda === "USD" && !m.tipoCambio) ? "confirmado" : "pendiente",
      categorias: !opts.noEsGasto && catId && !(m.moneda === "USD" && !m.tipoCambio) ? [{ cat: catId, monto: Math.abs(m.monto) }] : [],
      porCobrar: [],
      reglaAuto: false,
      nota: opts.noEsGasto ? 'Agregada al reconciliar con la cartola \u2014 marcada como "' + (m.tipoMov === "ingreso" ? "no es ingreso" : "no es gasto") + '"' : "Agregada al reconciliar con la cartola",
      // Came straight from a bank statement line, whether through the movement-by-movement
      // "+ Agregar" flow or the diff's bulk "agregar" -- reconcile.ts is allowed to later propose
      // deleting it (never a manual transaction). fuenteLineaId (when the movement has one, i.e.
      // it went through parseStatementPDF's line-id assignment) is the hard idempotency guarantee:
      // re-reconciling the exact same statement recognizes this line is already covered even if
      // matchConfidence's fuzzy comparison would somehow miss it a second time.
      origen: "auto-cartola",
      fuenteLineaId: m.fuenteLineaId
    });
    ensureMonthExists(periodoDeTx(m));
  }
  __name(createTxFromMovement, "createTxFromMovement");
  function renderMenuDemo() {
    document.getElementById("view-root").innerHTML = menuScreenHead("Modo demo") + '<div class="card" style="padding:16px;"><div class="menu-item-card" style="padding:0;"><span class="menu-item-card-icon" style="--fill:var(--cat-butter-fill);--ink:var(--cat-butter-ink)">' + ICONS.lock + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">Mostrar datos de ejemplo</div><div class="menu-item-card-sub">\xDAtil para mostrar la app en p\xFAblico sin revelar tus n\xFAmeros reales</div></div><button class="switch ' + (state.demoMode ? "on" : "") + '" data-toggle-demo aria-label="Activar modo demo" aria-pressed="' + (state.demoMode ? "true" : "false") + '"></button></div><div class="platform-hint muted" style="margin-top:14px;">Cuando est\xE1 activado, TODA tu data real (transacciones, categor\xEDas, grupos, inversiones) se reemplaza por un set de ejemplo con n\xFAmeros inventados -- se ve completo, no enmascarado. Tu data real queda intacta y no se guarda nada de lo que hagas mientras el demo est\xE1 activo; al desactivarlo vuelves exactamente donde estabas. No se puede importar por correo, leer boletas, reconciliar cartolas ni enviar notificaciones push mientras el demo est\xE1 activo.</div></div>';
  }
  __name(renderMenuDemo, "renderMenuDemo");
  function renderMenuAsesoria() {
    document.getElementById("view-root").innerHTML = menuScreenHead("Asesor\xEDa financiera con Claude") + '<div class="card placeholder-card">' + ICONS.sparkle + '<h3>Pr\xF3ximamente</h3><p>La idea es conectar un asistente con acceso a tus transacciones, presupuestos y metas de inversi\xF3n, para que puedas preguntarle directamente sobre tu plata \u2014 por ejemplo "\xBFen qu\xE9 categor\xEDa me estoy pasando este mes?" o "\xBFc\xF3mo voy con la meta del pie del depto?".</p><p class="muted" style="margin-top:10px;">Todav\xEDa no est\xE1 disponible en esta maqueta.</p></div>';
  }
  __name(renderMenuAsesoria, "renderMenuAsesoria");
  function transferInfoComplete() {
    const d = TRANSFER_INFO;
    return !!(d.nombre || d.rut || d.banco || d.tipoCuenta || d.numeroCuenta || d.email);
  }
  __name(transferInfoComplete, "transferInfoComplete");
  function renderDatosTransferenciaCard() {
    const d = TRANSFER_INFO;
    if (state.editingTransferInfo) {
      const dr = state.transferInfoDraft;
      return '<div class="card" style="padding:16px;margin-top:14px;"><div class="budget-total-label">Datos de transferencia</div><p class="cat-picker-hint" style="margin:6px 0 10px;">Se usan solo para armar el texto que copias al pedir un cobro pendiente \u2014 no se comparten con nadie m\xE1s.</p><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-transfer-info-input="nombre" value="' + esc(dr.nombre) + '" placeholder="Nombre completo"><label class="draft-label" style="margin-top:10px;">RUT</label><input type="text" class="draft-input" data-transfer-info-input="rut" value="' + esc(dr.rut) + '" placeholder="12.345.678-9"><label class="draft-label" style="margin-top:10px;">Banco</label><input type="text" class="draft-input" data-transfer-info-input="banco" value="' + esc(dr.banco) + '" placeholder="Ej: Banco Estado"><label class="draft-label" style="margin-top:10px;">Tipo de cuenta</label><input type="text" class="draft-input" data-transfer-info-input="tipoCuenta" value="' + esc(dr.tipoCuenta) + '" placeholder="Cuenta RUT, Vista, Corriente\u2026"><label class="draft-label" style="margin-top:10px;">N\xFAmero de cuenta</label><input type="text" class="draft-input" data-transfer-info-input="numeroCuenta" value="' + esc(dr.numeroCuenta) + '" placeholder="0000000000"><label class="draft-label" style="margin-top:10px;">Email (opcional)</label><input type="text" class="draft-input" data-transfer-info-input="email" value="' + esc(dr.email) + '" placeholder="tucorreo@ejemplo.cl"><div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-transfer-info>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-transfer-info>Guardar</button></div></div>';
    }
    const completos = transferInfoComplete();
    return '<div class="card" style="padding:16px;margin-top:14px;"><div class="budget-total-head"><span class="budget-total-label">Datos de transferencia</span><button class="budget-edit-btn" data-edit-transfer-info aria-label="Editar datos de transferencia">' + ICONS.edit + "</button></div>" + (completos ? '<div class="datos-transferencia-figs">' + (d.nombre ? "<div>" + esc(d.nombre) + "</div>" : "") + (d.rut ? "<div>RUT " + esc(d.rut) + "</div>" : "") + (d.banco || d.tipoCuenta ? "<div>" + [d.banco, d.tipoCuenta].filter(Boolean).join(" \xB7 ") + "</div>" : "") + (d.numeroCuenta ? "<div>Cuenta " + esc(d.numeroCuenta) + "</div>" : "") + (d.email ? "<div>" + esc(d.email) + "</div>" : "") + "</div>" : '<p class="cat-picker-hint" style="margin:6px 0 0;">Agr\xE9galos para poder copiar, listo para pegar en WhatsApp, un cobro pendiente junto con c\xF3mo te pueden transferir.</p>') + "</div>";
  }
  __name(renderDatosTransferenciaCard, "renderDatosTransferenciaCard");
  function renderMenuCuenta() {
    const email = currentUser ? currentUser.email : "\u2014";
    document.getElementById("view-root").innerHTML = menuScreenHead("Mi cuenta") + '<div class="card menu-item-card" style="padding:16px;"><span class="menu-item-card-icon" style="--fill:var(--accent-soft);--ink:var(--accent-ink)">' + ICONS.lockSmall + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + email + '</div><div class="menu-item-card-sub">Tus datos est\xE1n protegidos: solo t\xFA (o quien invites m\xE1s adelante a tu hogar) puede verlos.</div></div></div>' + renderDatosTransferenciaCard() + '<button class="budget-delete-link" style="margin-top:14px;" data-auth-logout>Cerrar sesi\xF3n</button>';
  }
  __name(renderMenuCuenta, "renderMenuCuenta");
  function buildChargeWhatsAppText(t) {
    const rows = (t.porCobrar || []).filter((p) => p.tipo === "persona" && p.direccion !== "debo");
    const pendientes = rows.filter((p) => !p.pagado);
    if (pendientes.length === 0) return null;
    const otrosSum = rows.reduce((s, p) => s + Math.round(p.monto || 0), 0);
    const tuParte = Math.max(Math.round(t.monto || 0) - otrosSum, 0);
    const lines = ["Pendiente de pago"];
    let n = 1;
    if (tuParte > 0) {
      lines.push(n + ". T\xFA " + fmt.format(tuParte));
      n++;
    }
    pendientes.forEach((p) => {
      lines.push(n + ". " + (p.persona || "Sin nombre") + " " + fmt.format(Math.round(p.monto || 0)));
      n++;
    });
    lines.push("");
    lines.push("Total: " + fmt.format(Math.round(t.monto || 0)));
    const d = TRANSFER_INFO;
    const datosLines = [];
    if (d.nombre) datosLines.push(d.nombre);
    if (d.banco || d.tipoCuenta) datosLines.push([d.banco, d.tipoCuenta].filter(Boolean).join(" \xB7 "));
    if (d.numeroCuenta) datosLines.push("Cuenta " + d.numeroCuenta);
    if (d.rut) datosLines.push("RUT " + d.rut);
    if (d.email) datosLines.push(d.email);
    if (datosLines.length) {
      lines.push("");
      lines.push("Datos transferencia");
      datosLines.forEach((l) => lines.push(l));
    }
    return lines.join("\n");
  }
  __name(buildChargeWhatsAppText, "buildChargeWhatsAppText");
  async function loadEmailImportScreen() {
    if (!sb || !currentHouseholdId) {
      state.emailImportLoading = false;
      state.emailImportError = "No hay conexi\xF3n con el servidor todav\xEDa.";
      renderMenuView();
      return;
    }
    try {
      const { data: hh, error: hhErr } = await sb.from("households").select("import_token").eq("id", currentHouseholdId).single();
      if (hhErr) throw hhErr;
      state.importToken = hh ? hh.import_token : null;
      state.emailImportLoaded = true;
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error cargando importaci\xF3n por correo:", err);
      state.emailImportError = translateAuthError(err);
    }
    state.emailImportLoading = false;
    renderMenuView();
  }
  __name(loadEmailImportScreen, "loadEmailImportScreen");
  function guessPaymentMethodIdFromSuggestion(sug) {
    if (!sug) return null;
    const m = String(sug).match(/(\d{4})\D*$/);
    if (!m) return null;
    const last4 = m[1];
    const found = Object.keys(PAYMENT_METHODS).find(function(id) {
      return (PAYMENT_METHODS[id].corto || "").indexOf(last4) >= 0;
    });
    return found || null;
  }
  __name(guessPaymentMethodIdFromSuggestion, "guessPaymentMethodIdFromSuggestion");
  function ensurePaymentMethodForSuggestion(sug) {
    if (sug === "cuenta_vista") return ensureCheckingAccountMethod();
    const existing = guessPaymentMethodIdFromSuggestion(sug);
    if (existing) return existing;
    if (!sug) return null;
    const m = String(sug).match(/(\d{4})\D*$/);
    if (!m) return null;
    const last4 = m[1];
    const id = "tarjeta_" + last4;
    if (!PAYMENT_METHODS[id]) {
      PAYMENT_METHODS[id] = { nombre: "Tarjeta \u2022\u2022\u2022\u2022 " + last4, corto: "\u2022\u2022\u2022\u2022 " + last4, icon: "card" };
    }
    return id;
  }
  __name(ensurePaymentMethodForSuggestion, "ensurePaymentMethodForSuggestion");
  function ensureCheckingAccountMethod() {
    const id = "cuenta_vista";
    if (!PAYMENT_METHODS[id]) {
      PAYMENT_METHODS[id] = { nombre: "Cuenta Vista", corto: "Cta. Vista", icon: "bank" };
    }
    return id;
  }
  __name(ensureCheckingAccountMethod, "ensureCheckingAccountMethod");
  function ensureUnknownPaymentMethod() {
    const id = "medio_desconocido";
    if (!PAYMENT_METHODS[id]) {
      PAYMENT_METHODS[id] = { nombre: "Medio sin identificar", corto: "Sin identificar", icon: "card" };
    }
    return id;
  }
  __name(ensureUnknownPaymentMethod, "ensureUnknownPaymentMethod");
  function guessCatIdFromImportRow(row) {
    if (row.tipo !== "inversion") return null;
    const f = (row.fuente || "").toLowerCase();
    const candidatos = ["racional", "fintual", "banco_chile", "buda"];
    const found = candidatos.find(function(id) {
      return CATEGORIES[id] && f.indexOf(id.replace("_", "")) >= 0;
    });
    return found ? generalCatIdFor(found) : null;
  }
  __name(guessCatIdFromImportRow, "guessCatIdFromImportRow");
  function monedaDeFilaImportada(row) {
    const raw = row && row.raw;
    if (!raw || raw.moneda !== "USD") return null;
    const montoOriginal = Number(raw.monto_original);
    if (!isFinite(montoOriginal) || montoOriginal <= 0) return null;
    const tc = Number(raw.tipo_cambio);
    return { montoOriginal, tipoCambio: isFinite(tc) && tc > 0 ? tc : null };
  }
  __name(monedaDeFilaImportada, "monedaDeFilaImportada");
  function txFromEmailImport(row) {
    const reglaByComercio = {};
    groupedRules().forEach(function(r) {
      reglaByComercio[r.comercio] = r;
    });
    const regla = reglaByComercio[row.comercio];
    const catId = regla && regla.cat ? regla.cat : guessCatIdFromImportRow(row);
    const medioId = ensurePaymentMethodForSuggestion(row.medio_sugerido) || ensureUnknownPaymentMethod();
    const usd = monedaDeFilaImportada(row);
    const montoCLP = usd ? usd.tipoCambio ? convertirUSDaCLP(usd.montoOriginal, usd.tipoCambio) : 0 : Math.round(row.monto);
    const sinConvertir = !!usd && !usd.tipoCambio;
    return {
      id: "temail" + nextImportId(),
      fecha: row.fecha,
      hora: row.hora || "00:00",
      comercio: row.comercio,
      monto: montoCLP,
      medio: medioId,
      tipo: row.tipo,
      recurrencia: regla ? regla.recurrencia : "variable",
      estado: catId && !sinConvertir ? "confirmado" : "pendiente",
      categorias: catId && !sinConvertir ? [{ cat: catId, monto: montoCLP }] : [],
      porCobrar: [],
      reglaAuto: !!(regla && regla.cat),
      ...usd ? { moneda: "USD", montoOriginal: usd.montoOriginal, tipoCambio: usd.tipoCambio || void 0 } : {},
      // La nota nace VACÍA a propósito. Antes traía 'Importado automáticamente desde tu correo' como valor real, así que para
      // escribir algo propio había que borrarlo primero -- una transacción importada llegaba
      // con el campo ya ocupado por texto que la persona no escribió. Ese dato no se pierde:
      // importadoEmail/origen de acá abajo son los que lo registran, y el detalle ya muestra
      // su propia tarjeta "Importada desde tu correo". Ahora ese texto vive como placeholder
      // del campo (ver renderSheetContent en sheet.ts), o sea guía en gris que no hay que borrar.
      nota: "",
      importadoEmail: true,
      // Arrived by itself from the Apps Script email import -- reconcile.ts is allowed to later
      // propose deleting it (e.g. if a card statement shows the underlying charge was reversed).
      origen: "auto-mail"
    };
  }
  __name(txFromEmailImport, "txFromEmailImport");
  async function absorbImportedRows() {
    if (!sb || !currentHouseholdId) return;
    try {
      const { data: rows, error } = await sb.from("transacciones_importadas").select("*").eq("household_id", currentHouseholdId).eq("procesado", false).order("fecha", { ascending: true });
      if (error) throw error;
      if (!rows || !rows.length) return;
      rows.forEach(function(row) {
        TRANSACTIONS.unshift(txFromEmailImport(row));
        ensureMonthExists(periodoDeTx(row));
      });
      render();
      clearTimeout(saveTimer);
      const guardado = await writeStateToSupabase();
      if (!guardado) {
        toast("No se pudo guardar la transacci\xF3n importada \u2014 revisa tu conexi\xF3n, se reintentar\xE1 m\xE1s tarde");
        return;
      }
      toast(rows.length === 1 ? "Se agreg\xF3 1 transacci\xF3n desde tu correo" : "Se agregaron " + rows.length + " transacciones desde tu correo");
      const ids = rows.map(function(r) {
        return r.id;
      });
      await sb.from("transacciones_importadas").update({ procesado: true }).in("id", ids);
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error agregando transacciones importadas:", err);
    }
  }
  __name(absorbImportedRows, "absorbImportedRows");
  var SHARED_EXPENSE_PAYMENT_METHOD_ID = "grupo_compartido";
  function ensureSharedExpensePaymentMethod() {
    const id = SHARED_EXPENSE_PAYMENT_METHOD_ID;
    if (!PAYMENT_METHODS[id]) {
      PAYMENT_METHODS[id] = { nombre: "Gasto de grupo", corto: "Grupo", icon: "users" };
    }
    return id;
  }
  __name(ensureSharedExpensePaymentMethod, "ensureSharedExpensePaymentMethod");
  function syncSharedExpenses() {
    const previas = TRANSACTIONS.filter((t) => t.sharedByOthers).map((t) => Object.assign({}, t));
    for (let i = TRANSACTIONS.length - 1; i >= 0; i--) {
      if (TRANSACTIONS[i].sharedByOthers) TRANSACTIONS.splice(i, 1);
    }
    if (!currentUser) return;
    SHARED_EXPENSES.forEach((g) => {
      const miParticipanteId = participantIdForUser(g.grupo_id, currentUser.id);
      if (!miParticipanteId) return;
      if (g.pagado_por === miParticipanteId) return;
      const miReparto = (g.reparto || []).find((r) => r.participante_id === miParticipanteId);
      if (!miReparto || miReparto.monto <= 0) return;
      if (TRANSACTIONS.some((t) => t.id === "compartido-" + g.id)) return;
      const registradorParticipanteId = participantIdForUser(g.grupo_id, g.registrado_por);
      const mapeo = registradorParticipanteId ? CATEGORY_MAPPINGS.find(
        (m) => m.user_id === currentUser.id && m.de_participante === registradorParticipanteId && m.categoria_ajena === g.categoria_origen
      ) : null;
      const pagador = GROUP_PARTICIPANTS.find((p) => p.id === g.pagado_por);
      const grupo = GROUPS.find((gr) => gr.id === g.grupo_id);
      const tx = {
        id: "compartido-" + g.id,
        fecha: g.fecha,
        hora: "12:00",
        comercio: g.descripcion,
        monto: Math.round(miReparto.monto),
        medio: ensureSharedExpensePaymentMethod(),
        tipo: "gasto",
        recurrencia: "variable",
        estado: mapeo ? "confirmado" : "pendiente",
        categorias: mapeo ? [{ cat: mapeo.categoria_propia, monto: Math.round(miReparto.monto) }] : [],
        porCobrar: [],
        reglaAuto: false,
        nota: 'Tu parte de "' + esc(g.descripcion) + '"' + (pagador ? " \u2014 pag\xF3 " + pagador.nombre : "") + (grupo ? " \xB7 grupo " + grupo.nombre : ""),
        groupId: g.grupo_id,
        sharedExpenseId: g.id,
        sharedByOthers: true,
        suggestedOriginCategory: mapeo ? null : g.categoria_origen || null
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
  __name(syncSharedExpenses, "syncSharedExpenses");
  function materializarPartesDeGruposQueYaNoEstan(previas) {
    previas.forEach((prev) => {
      if (TRANSACTIONS.some((t) => t.id === prev.id)) return;
      const grupoSigue = !!(prev.groupId && GROUPS.some((g) => g.id === prev.groupId) && participantIdForUser(prev.groupId, currentUser.id));
      if (grupoSigue) return;
      const tx = Object.assign({}, prev, {
        sharedByOthers: false,
        groupId: void 0,
        sharedExpenseId: void 0,
        divisionTipo: void 0,
        // Pasa a ser un movimiento tuyo de verdad: 'manual' (y no el origen vacío de las
        // derivadas) deja explícito que no vino de ninguna importación automática -- reconcile.ts
        // ya trata ambos como protegidos, así que una cartola nunca va a proponer borrarla.
        origen: "manual",
        nota: (prev.nota ? prev.nota + " \u2014 " : "") + "El grupo ya no est\xE1: se conserv\xF3 tu parte como movimiento propio."
      });
      TRANSACTIONS.push(tx);
      ensureMonthExists(periodoDeTx(tx));
    });
  }
  __name(materializarPartesDeGruposQueYaNoEstan, "materializarPartesDeGruposQueYaNoEstan");
  async function classifySharedExpenseFromOthers(txId, catId) {
    const tx = getTx(txId);
    if (!tx || !tx.sharedByOthers || !tx.sharedExpenseId) return false;
    const g = SHARED_EXPENSES.find((x) => x.id === tx.sharedExpenseId);
    tx.categorias = [{ cat: catId, monto: tx.monto }];
    tx.estado = "confirmado";
    tx.suggestedOriginCategory = null;
    if (g && currentUser) {
      const registradorParticipanteId = participantIdForUser(g.grupo_id, g.registrado_por);
      if (registradorParticipanteId && g.categoria_origen) {
        setCategoryMappings(CATEGORY_MAPPINGS.filter((m) => !(m.user_id === currentUser.id && m.de_participante === registradorParticipanteId && m.categoria_ajena === g.categoria_origen)));
        const nuevo = { user_id: currentUser.id, de_participante: registradorParticipanteId, categoria_ajena: g.categoria_origen, categoria_propia: catId };
        CATEGORY_MAPPINGS.push(nuevo);
        if (sb) {
          try {
            await sb.from("mapeo_categorias").upsert(nuevo, { onConflict: "user_id,de_participante,categoria_ajena" });
          } catch (err) {
            console.error("Pitucas sin lucas \u2014 error guardando el mapeo de categor\xEDas:", err);
          }
        }
      }
    }
    return true;
  }
  __name(classifySharedExpenseFromOthers, "classifySharedExpenseFromOthers");
  async function loadSharedExpenses() {
    if (!sb || !currentUser) return;
    try {
      const [{ data: grupos, error: eG }, { data: saldos, error: eS }, { data: mapeo, error: eM }] = await Promise.all([
        sb.from("grupos").select("*"),
        sb.from("saldos_pagados").select("*"),
        sb.from("mapeo_categorias").select("*").eq("user_id", currentUser.id)
      ]);
      if (eG) throw eG;
      if (eS) throw eS;
      if (eM) throw eM;
      setGroups(grupos || []);
      setPaidBalances(saldos || []);
      setCategoryMappings(mapeo || []);
      const grupoIds = GROUPS.map((g) => g.id);
      if (!grupoIds.length) {
        setGroupParticipants([]);
        setSharedExpenses([]);
        syncSharedExpenses();
        return;
      }
      const { data: participantes, error: eP } = await sb.from("grupo_participantes").select("*").in("grupo_id", grupoIds);
      if (eP) throw eP;
      setGroupParticipants(participantes || []);
      const { data: gastos, error: eGA } = await sb.from("gastos_compartidos").select("*, gasto_reparto(*)").in("grupo_id", grupoIds).order("fecha", { ascending: false });
      if (eGA) throw eGA;
      setSharedExpenses((gastos || []).map((g) => Object.assign({}, g, { reparto: g.gasto_reparto || [] })));
      syncSharedExpenses();
      render();
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error cargando gastos compartidos:", err);
    }
  }
  __name(loadSharedExpenses, "loadSharedExpenses");
  var groupsRealtimeChannel = null;
  function setGroupsRealtimeChannel(v) {
    groupsRealtimeChannel = v;
  }
  __name(setGroupsRealtimeChannel, "setGroupsRealtimeChannel");
  function subscribeToGroupsLive() {
    if (!sb || groupsRealtimeChannel) return;
    groupsRealtimeChannel = sb.channel("gastos-compartidos").on("postgres_changes", { event: "*", schema: "public", table: "grupos" }, loadSharedExpenses).on("postgres_changes", { event: "*", schema: "public", table: "grupo_participantes" }, loadSharedExpenses).on("postgres_changes", { event: "*", schema: "public", table: "gastos_compartidos" }, loadSharedExpenses).on("postgres_changes", { event: "*", schema: "public", table: "gasto_reparto" }, loadSharedExpenses).on("postgres_changes", { event: "*", schema: "public", table: "saldos_pagados" }, loadSharedExpenses).subscribe();
  }
  __name(subscribeToGroupsLive, "subscribeToGroupsLive");
  async function createGroup(nombre, icono) {
    if (!sb || !currentUser) return { data: null, error: null };
    const insertRes = await sb.from("grupos").insert({ nombre, icono: icono || "\u{1F465}", creado_por: currentUser.id });
    if (insertRes.error) {
      console.error("Pitucas sin lucas \u2014 error creando grupo (insert):", insertRes.error);
      return { data: null, error: insertRes.error, paso: "insert" };
    }
    const { data, error } = await sb.from("grupos").select("*").eq("creado_por", currentUser.id).order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (error) {
      console.error("Pitucas sin lucas \u2014 el grupo se cre\xF3 pero no se pudo volver a leer:", error);
      return { data: null, error, paso: "select" };
    }
    await loadSharedExpenses();
    return { data, error: null };
  }
  __name(createGroup, "createGroup");
  function preserveGroupTransactionsBeforeUnlink(groupId) {
    TRANSACTIONS.forEach((t) => {
      if (t.groupId !== groupId) return;
      if (t.sharedByOthers) t.sharedByOthers = false;
      t.groupId = void 0;
      t.sharedExpenseId = void 0;
      t.divisionTipo = void 0;
      t.porCobrar.forEach((p) => {
        p.groupId = void 0;
        p.participantId = void 0;
        p.sharedExpenseId = void 0;
      });
    });
  }
  __name(preserveGroupTransactionsBeforeUnlink, "preserveGroupTransactionsBeforeUnlink");
  async function deleteGroup(groupId) {
    if (!sb) return { ok: false, error: null };
    const { error } = await sb.from("grupos").delete().eq("id", groupId);
    if (error) {
      console.error("Pitucas sin lucas \u2014 error eliminando grupo:", error);
      return { ok: false, error };
    }
    const { data: sigueExistiendo, error: checkErr } = await sb.from("grupos").select("id").eq("id", groupId).maybeSingle();
    if (checkErr) {
      console.error("Pitucas sin lucas \u2014 no se pudo confirmar que el grupo se borr\xF3:", checkErr);
      return { ok: false, error: checkErr };
    }
    if (sigueExistiendo) {
      const fakeError = { message: "No tienes permiso para eliminar este grupo (solo quien lo cre\xF3 puede hacerlo)." };
      console.error("Pitucas sin lucas \u2014 el DELETE no dio error pero el grupo sigue existiendo (bloqueado por RLS):", groupId);
      return { ok: false, error: fakeError };
    }
    preserveGroupTransactionsBeforeUnlink(groupId);
    await loadSharedExpenses();
    return { ok: true, error: null };
  }
  __name(deleteGroup, "deleteGroup");
  async function joinGroup(inviteCode, nombre) {
    if (!sb) return { ok: false, error: null };
    const { error } = await sb.rpc("unirse_a_grupo", { p_invite_code: inviteCode, p_nombre: nombre });
    if (error) {
      console.error("Pitucas sin lucas \u2014 error uni\xE9ndose al grupo:", error);
      return { ok: false, error };
    }
    await loadSharedExpenses();
    return { ok: true, error: null };
  }
  __name(joinGroup, "joinGroup");
  async function fetchGroupRoster(inviteCode) {
    if (!sb) return { ok: false, error: { message: "No hay conexi\xF3n con el servidor todav\xEDa." } };
    const { data, error } = await sb.rpc("roster_de_grupo", { p_invite_code: inviteCode });
    if (error) {
      console.error("Pitucas sin lucas \u2014 error buscando el grupo:", error);
      return { ok: false, error };
    }
    if (!data || !data.length) return { ok: false, error: { message: "No encontr\xE9 ning\xFAn grupo con ese c\xF3digo." } };
    return {
      ok: true,
      error: null,
      roster: {
        grupoId: data[0].grupo_id,
        grupoNombre: data[0].grupo_nombre,
        grupoIcono: data[0].grupo_icono,
        participantes: data.map((row) => ({ id: row.participante_id, nombre: row.participante_nombre, reclamado: !!row.reclamado }))
      }
    };
  }
  __name(fetchGroupRoster, "fetchGroupRoster");
  async function claimParticipant(participantId, inviteCode) {
    if (!sb) return { ok: false, error: null };
    const { error } = await sb.rpc("reclamar_participante", { p_participante_id: participantId, p_invite_code: inviteCode });
    if (error) {
      console.error("Pitucas sin lucas \u2014 error reclamando participante:", error);
      return { ok: false, error };
    }
    await loadSharedExpenses();
    return { ok: true, error: null };
  }
  __name(claimParticipant, "claimParticipant");
  async function addParticipantWithoutAccount(groupId, nombre, color) {
    if (!sb) return null;
    const { data, error } = await sb.from("grupo_participantes").insert({ grupo_id: groupId, nombre, color: color || "mint" }).select().single();
    if (error) {
      console.error("Pitucas sin lucas \u2014 error agregando participante:", error);
      return null;
    }
    await loadSharedExpenses();
    return data;
  }
  __name(addParticipantWithoutAccount, "addParticipantWithoutAccount");
  async function editGroupParticipant(participantId, nombre) {
    if (!sb) return { ok: false, error: null };
    const { error } = await sb.from("grupo_participantes").update({ nombre }).eq("id", participantId);
    if (error) {
      console.error("Pitucas sin lucas \u2014 error editando participante:", error);
      return { ok: false, error };
    }
    await loadSharedExpenses();
    return { ok: true, error: null };
  }
  __name(editGroupParticipant, "editGroupParticipant");
  async function deleteGroupParticipant(participantId) {
    if (!sb) return { ok: false, error: null };
    if (participantHasHistory(participantId)) {
      return { ok: false, error: { message: "No se puede eliminar: ya tiene gastos o transferencias registradas en este grupo." } };
    }
    const { error } = await sb.from("grupo_participantes").delete().eq("id", participantId);
    if (error) {
      console.error("Pitucas sin lucas \u2014 error eliminando participante:", error);
      return { ok: false, error };
    }
    const { data: sigueExistiendo, error: checkErr } = await sb.from("grupo_participantes").select("id").eq("id", participantId).maybeSingle();
    if (checkErr) {
      console.error("Pitucas sin lucas \u2014 no se pudo confirmar que el participante se borr\xF3:", checkErr);
      return { ok: false, error: checkErr };
    }
    if (sigueExistiendo) {
      return { ok: false, error: { message: "No tienes permiso para eliminar a este participante." } };
    }
    await loadSharedExpenses();
    return { ok: true, error: null };
  }
  __name(deleteGroupParticipant, "deleteGroupParticipant");
  async function crearGastoCompartido(opts) {
    if (!sb || !currentUser) return null;
    const soyYoQuienPago = participantIdForUser(opts.groupId, currentUser.id) === opts.pagadoPorId;
    const miParticipanteId = participantIdForUser(opts.groupId, currentUser.id);
    const miParte = miParticipanteId != null ? opts.reparto[miParticipanteId] || 0 : 0;
    const otrosSplits = Object.keys(opts.reparto).filter((pid) => pid !== miParticipanteId).map((pid) => ({ persona: (GROUP_PARTICIPANTS.find((p) => p.id === pid) || {}).nombre || "", monto: opts.reparto[pid], pagado: false, tipo: "persona", montoRecibido: null, linkedTxId: null, groupId: opts.groupId, participanteId: pid }));
    const txOrigen = soyYoQuienPago ? {
      id: "gasto-" + Date.now(),
      fecha: opts.fecha,
      hora: todayISO() === opts.fecha ? (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5) : "12:00",
      comercio: opts.descripcion,
      monto: Math.round(opts.monto),
      medio: opts.medio || ensureSharedExpensePaymentMethod(),
      tipo: "gasto",
      recurrencia: "variable",
      estado: otrosSplits.length ? "por_cobrar" : "confirmado",
      categorias: opts.categoriaId ? [{ cat: opts.categoriaId, monto: Math.round(opts.monto) }] : [],
      porCobrar: otrosSplits.map((s) => ({ ...s, sharedExpenseId: void 0 })),
      reglaAuto: false,
      nota: "",
      groupId: opts.groupId,
      origen: "manual"
    } : {
      id: "gasto-" + Date.now(),
      fecha: opts.fecha,
      hora: "12:00",
      comercio: opts.descripcion,
      monto: Math.round(opts.monto),
      medio: opts.medio || ensureSharedExpensePaymentMethod(),
      tipo: "gasto",
      recurrencia: "variable",
      estado: "no_es_gasto",
      categorias: [],
      porCobrar: [],
      reglaAuto: false,
      nota: "Registrado por ti para el grupo, pero lo pag\xF3 otra persona \u2014 no cuenta en tu presupuesto.",
      groupId: opts.groupId,
      origen: "manual"
    };
    TRANSACTIONS.push(txOrigen);
    ensureMonthExists(periodoDeTx(txOrigen));
    const { data: gasto, error } = await sb.from("gastos_compartidos").insert({
      grupo_id: opts.groupId,
      descripcion: opts.descripcion,
      categoria_origen: opts.categoriaOrigen || null,
      monto: Math.round(opts.monto),
      fecha: opts.fecha,
      pagado_por: opts.pagadoPorId,
      registrado_por: currentUser.id,
      division_tipo: opts.divisionTipo || "iguales",
      tx_origen_id: txOrigen.id
    }).select().single();
    if (error) {
      console.error("Pitucas sin lucas \u2014 error creando gasto compartido:", error);
      return null;
    }
    txOrigen.sharedExpenseId = gasto.id;
    txOrigen.porCobrar.forEach((p) => {
      p.sharedExpenseId = gasto.id;
    });
    const filas = Object.keys(opts.reparto).map((pid) => ({ gasto_compartido_id: gasto.id, participante_id: pid, monto: Math.round(opts.reparto[pid]) }));
    const { error: eR } = await sb.from("gasto_reparto").insert(filas);
    if (eR) console.error("Pitucas sin lucas \u2014 error creando el reparto del gasto:", eR);
    await loadSharedExpenses();
    return gasto;
  }
  __name(crearGastoCompartido, "crearGastoCompartido");
  async function shareExistingTransaction(txId, groupId, pagadoPorId, divisionTipo, reparto) {
    if (!sb || !currentUser) return null;
    const tx = getTx(txId);
    if (!tx) return null;
    const miParticipanteId = participantIdForUser(groupId, currentUser.id);
    const soyYoQuienPago = miParticipanteId != null && miParticipanteId === pagadoPorId;
    const { data: gasto, error } = await sb.from("gastos_compartidos").insert({
      grupo_id: groupId,
      descripcion: tx.comercio,
      categoria_origen: tx.categorias[0] ? catInfo(tx.categorias[0].cat).nombre : null,
      monto: Math.round(tx.monto),
      fecha: tx.fecha,
      pagado_por: pagadoPorId,
      registrado_por: currentUser.id,
      division_tipo: divisionTipo || "iguales",
      tx_origen_id: tx.id
    }).select().single();
    if (error) {
      console.error("Pitucas sin lucas \u2014 error compartiendo la transacci\xF3n:", error);
      return null;
    }
    const otrosSplits = Object.keys(reparto).filter((pid) => pid !== miParticipanteId).map((pid) => ({
      persona: (GROUP_PARTICIPANTS.find((p) => p.id === pid) || {}).nombre || "",
      monto: reparto[pid],
      pagado: false,
      tipo: "persona",
      montoRecibido: null,
      linkedTxId: null,
      groupId,
      participanteId: pid,
      sharedExpenseId: gasto.id
    }));
    if (soyYoQuienPago) {
      tx.porCobrar = tx.porCobrar.concat(otrosSplits);
      if (otrosSplits.length) tx.estado = "por_cobrar";
    } else {
      tx.categorias = [];
      tx.porCobrar = [];
      tx.estado = "no_es_gasto";
      tx.nota = (tx.nota ? tx.nota + " \u2014 " : "") + "Compartido con el grupo, pero lo pag\xF3 otra persona \u2014 no cuenta en tu presupuesto.";
    }
    tx.groupId = groupId;
    tx.sharedExpenseId = gasto.id;
    const filas = Object.keys(reparto).map((pid) => ({ gasto_compartido_id: gasto.id, participante_id: pid, monto: Math.round(reparto[pid]) }));
    const { error: eR } = await sb.from("gasto_reparto").insert(filas);
    if (eR) console.error("Pitucas sin lucas \u2014 error creando el reparto del gasto:", eR);
    await loadSharedExpenses();
    return gasto;
  }
  __name(shareExistingTransaction, "shareExistingTransaction");
  async function updateSharedTransaction(txId, groupId, pagadoPorId, divisionTipo, reparto) {
    if (!sb || !currentUser) return false;
    const tx = getTx(txId);
    if (!tx || !tx.sharedExpenseId) return false;
    const sharedExpenseId = tx.sharedExpenseId;
    const miParticipanteId = participantIdForUser(groupId, currentUser.id);
    const soyYoQuienPago = miParticipanteId != null && miParticipanteId === pagadoPorId;
    const { error: eUpdate } = await sb.from("gastos_compartidos").update({
      grupo_id: groupId,
      pagado_por: pagadoPorId,
      division_tipo: divisionTipo || "iguales"
    }).eq("id", sharedExpenseId);
    if (eUpdate) {
      console.error("Pitucas sin lucas \u2014 error actualizando el gasto compartido:", eUpdate);
      return false;
    }
    const { error: eDel } = await sb.from("gasto_reparto").delete().eq("gasto_compartido_id", sharedExpenseId);
    if (eDel) {
      console.error("Pitucas sin lucas \u2014 error limpiando el reparto anterior:", eDel);
      return false;
    }
    const filas = Object.keys(reparto).map((pid) => ({ gasto_compartido_id: sharedExpenseId, participante_id: pid, monto: Math.round(reparto[pid]) }));
    const { error: eIns } = await sb.from("gasto_reparto").insert(filas);
    if (eIns) {
      console.error("Pitucas sin lucas \u2014 error creando el nuevo reparto:", eIns);
      return false;
    }
    const otrosSplits = Object.keys(reparto).filter((pid) => pid !== miParticipanteId).map((pid) => ({
      persona: (GROUP_PARTICIPANTS.find((p) => p.id === pid) || {}).nombre || "",
      monto: reparto[pid],
      pagado: false,
      tipo: "persona",
      montoRecibido: null,
      linkedTxId: null,
      groupId,
      participanteId: pid,
      sharedExpenseId
    }));
    if (soyYoQuienPago) {
      tx.porCobrar = otrosSplits;
      tx.estado = otrosSplits.length ? "por_cobrar" : "confirmado";
    } else {
      tx.categorias = [];
      tx.porCobrar = [];
      tx.estado = "no_es_gasto";
      if (!/lo pagó otra persona/.test(tx.nota || "")) {
        tx.nota = (tx.nota ? tx.nota + " \u2014 " : "") + "Compartido con el grupo, pero lo pag\xF3 otra persona \u2014 no cuenta en tu presupuesto.";
      }
    }
    tx.groupId = groupId;
    tx.divisionTipo = divisionTipo;
    await loadSharedExpenses();
    return true;
  }
  __name(updateSharedTransaction, "updateSharedTransaction");
  async function removeSharedTransaction(txId) {
    if (!sb) return false;
    const tx = getTx(txId);
    if (!tx || !tx.sharedExpenseId) return false;
    const { error } = await sb.from("gastos_compartidos").delete().eq("id", tx.sharedExpenseId);
    if (error) {
      console.error("Pitucas sin lucas \u2014 error quitando el gasto del grupo:", error);
      return false;
    }
    tx.groupId = void 0;
    tx.sharedExpenseId = void 0;
    tx.divisionTipo = void 0;
    tx.porCobrar.forEach((p) => {
      p.groupId = void 0;
      p.participantId = void 0;
      p.sharedExpenseId = void 0;
    });
    if (tx.estado === "no_es_gasto") tx.estado = "confirmado";
    await loadSharedExpenses();
    return true;
  }
  __name(removeSharedTransaction, "removeSharedTransaction");
  async function registerPaidBalance(groupId, deParticipanteId, aParticipanteId, monto) {
    if (!sb) return false;
    const { error } = await sb.from("saldos_pagados").insert({ grupo_id: groupId, de_participante: deParticipanteId, a_participante: aParticipanteId, monto: Math.round(monto) });
    if (error) {
      console.error("Pitucas sin lucas \u2014 error registrando el saldo pagado:", error);
      return false;
    }
    await loadSharedExpenses();
    return true;
  }
  __name(registerPaidBalance, "registerPaidBalance");
  function pushWorkerConfigured() {
    return typeof PUSH_WORKER_URL === "string" && PUSH_WORKER_URL.indexOf("PEGA_AQUI") === -1;
  }
  __name(pushWorkerConfigured, "pushWorkerConfigured");
  function notifApiSupported() {
    return typeof navigator !== "undefined" && "serviceWorker" in navigator && typeof window !== "undefined" && "PushManager" in window && typeof Notification !== "undefined";
  }
  __name(notifApiSupported, "notifApiSupported");
  function urlBase64ToUint8Array_(base64String) {
    const padding = "=".repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = atob(base64);
    const out = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) out[i] = rawData.charCodeAt(i);
    return out;
  }
  __name(urlBase64ToUint8Array_, "urlBase64ToUint8Array_");
  async function loadNotifStatus() {
    state.notifLoading = true;
    state.notifError = null;
    renderMenuView();
    try {
      if (!notifApiSupported()) {
        state.notifSubscribed = false;
      } else {
        const reg = await navigator.serviceWorker.getRegistration("./sw.js").catch(function() {
          return null;
        });
        const sub = reg ? await reg.pushManager.getSubscription().catch(function() {
          return null;
        }) : null;
        state.notifSubscribed = !!sub;
      }
      state.notifLoaded = true;
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error revisando el estado de notificaciones:", err);
      state.notifError = "No se pudo revisar el estado de las notificaciones.";
    }
    state.notifLoading = false;
    renderMenuView();
  }
  __name(loadNotifStatus, "loadNotifStatus");
  async function enableNotifications() {
    if (state.demoMode) {
      toast("No disponible en modo demo");
      return;
    }
    if (state.notifBusy) return;
    state.notifBusy = true;
    state.notifError = null;
    renderMenuView();
    try {
      if (!notifApiSupported()) throw new Error("Este navegador no soporta notificaciones push.");
      if (!pushWorkerConfigured()) throw new Error("Todav\xEDa falta desplegar el Worker de notificaciones (ver DOCUMENTACION.md).");
      const permission = await Notification.requestPermission();
      if (permission !== "granted") throw new Error("No diste el permiso de notificaciones (rev\xEDsalo en los ajustes del navegador/celular).");
      const reg = await navigator.serviceWorker.register("./sw.js");
      await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array_(VAPID_PUBLIC_KEY) });
      }
      const json = sub.toJSON();
      if (!sb || !currentHouseholdId) throw new Error("No hay conexi\xF3n con el servidor todav\xEDa.");
      const { error } = await sb.from("push_subscriptions").upsert({
        household_id: currentHouseholdId,
        endpoint: json.endpoint,
        p256dh: json.keys.p256dh,
        auth: json.keys.auth,
        user_agent: navigator.userAgent
      }, { onConflict: "household_id,endpoint" });
      if (error) throw error;
      state.notifSubscribed = true;
      toast("Notificaciones activadas en este dispositivo");
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error activando notificaciones:", err);
      state.notifError = err && err.message ? err.message : "No se pudo activar las notificaciones.";
    }
    state.notifBusy = false;
    renderMenuView();
  }
  __name(enableNotifications, "enableNotifications");
  async function disableNotifications() {
    if (state.demoMode) {
      toast("No disponible en modo demo");
      return;
    }
    if (state.notifBusy) return;
    state.notifBusy = true;
    state.notifError = null;
    renderMenuView();
    try {
      if (notifApiSupported()) {
        const reg = await navigator.serviceWorker.getRegistration("./sw.js").catch(function() {
          return null;
        });
        const sub = reg ? await reg.pushManager.getSubscription().catch(function() {
          return null;
        }) : null;
        if (sub) {
          const endpoint = sub.endpoint;
          await sub.unsubscribe().catch(function() {
          });
          if (sb && currentHouseholdId) {
            await sb.from("push_subscriptions").delete().eq("household_id", currentHouseholdId).eq("endpoint", endpoint);
          }
        }
      }
      state.notifSubscribed = false;
      toast("Notificaciones desactivadas en este dispositivo");
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error desactivando notificaciones:", err);
      state.notifError = err && err.message ? err.message : "No se pudo desactivar las notificaciones.";
    }
    state.notifBusy = false;
    renderMenuView();
  }
  __name(disableNotifications, "disableNotifications");
  function enviarPushHogar(title, message, url) {
    if (!pushWorkerConfigured() || !sb || !currentHouseholdId || !state.importToken) return false;
    fetch(PUSH_WORKER_URL + "/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ household_id: currentHouseholdId, token: state.importToken, title, message: message || "", url: url || "./index.html" })
    }).catch(function(err) {
      console.error("Pitucas sin lucas \u2014 error mandando notificaci\xF3n push:", err);
    });
    return true;
  }
  __name(enviarPushHogar, "enviarPushHogar");
  async function sendTestPush() {
    if (state.demoMode) {
      toast("No disponible en modo demo");
      return;
    }
    if (state.notifTestBusy) return;
    state.notifTestBusy = true;
    state.notifTestResult = null;
    renderMenuView();
    try {
      if (!pushWorkerConfigured()) throw new Error("Todav\xEDa falta desplegar el Worker de notificaciones.");
      if (!sb || !currentHouseholdId || !state.importToken) throw new Error("No hay conexi\xF3n con el servidor todav\xEDa -- espera un momento y prueba de nuevo.");
      const res = await fetch(PUSH_WORKER_URL + "/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ household_id: currentHouseholdId, token: state.importToken, title: "Aviso de prueba", message: "Si ves esto, las notificaciones est\xE1n funcionando.", url: "./index.html" })
      });
      let data = null;
      try {
        data = await res.json();
      } catch (e) {
      }
      if (!res.ok) {
        state.notifTestResult = "El Worker respondi\xF3 con un error (" + res.status + "): " + (data && data.error ? data.error : "sin m\xE1s detalle.");
      } else if (data && data.delivered > 0) {
        state.notifTestResult = "El Worker mand\xF3 el aviso a " + data.delivered + " dispositivo(s). Si aun as\xED no te lleg\xF3, revisa que las notificaciones est\xE9n permitidas para este sitio en los ajustes de tu celular/navegador.";
      } else {
        state.notifTestResult = data && data.note ? data.note : "El Worker respondi\xF3, pero no hay ning\xFAn dispositivo suscrito en tu hogar para mandarle el aviso -- prueba desactivar y activar notificaciones de nuevo en este dispositivo.";
      }
    } catch (err) {
      state.notifTestResult = "No se pudo hacer la prueba: " + (err && err.message ? err.message : err);
    }
    state.notifTestBusy = false;
    renderMenuView();
  }
  __name(sendTestPush, "sendTestPush");
  function fotoBoletaABase64_(file) {
    return new Promise(function(resolve, reject) {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = function() {
        URL.revokeObjectURL(url);
        const maxDim = 1600;
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          const scale = maxDim / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.85).split(",")[1]);
      };
      img.onerror = function() {
        URL.revokeObjectURL(url);
        reject(new Error("No se pudo leer la foto"));
      };
      img.src = url;
    });
  }
  __name(fotoBoletaABase64_, "fotoBoletaABase64_");
  async function leerBoletaConOCR(file) {
    if (!boletaWorkerConfigured()) return { error: "Todav\xEDa falta terminar de configurar el lector de boletas." };
    if (!sb || !currentHouseholdId || !state.importToken) return { error: "No hay conexi\xF3n con el servidor todav\xEDa -- espera un momento y prueba de nuevo." };
    try {
      const imageBase64 = await fotoBoletaABase64_(file);
      const res = await fetch(OCR_WORKER_URL + "/leer-boleta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ household_id: currentHouseholdId, token: state.importToken, image_base64: imageBase64 })
      });
      let data = null;
      try {
        data = await res.json();
      } catch (e) {
      }
      if (!res.ok || !data || data.error) {
        return { error: "No se pudo leer la boleta" + (data && data.error ? ": " + data.error : " (error " + res.status + ")") + "." };
      }
      if (!data.items || !data.items.length) {
        return { error: "No se encontraron items en la foto -- prueba con otra foto m\xE1s n\xEDtida, o agr\xE9galos a mano." };
      }
      return { items: data.items, comercio: data.comercio || null };
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error leyendo boleta:", err);
      return { error: "No se pudo leer la boleta (revisa tu conexi\xF3n)." };
    }
  }
  __name(leerBoletaConOCR, "leerBoletaConOCR");
  function budgetAlertText(catNombre, umbral, gastado, meta) {
    return {
      titulo: catNombre + ": has alcanzado el " + umbral + "% de tu presupuesto mensual!",
      mensaje: money(gastado) + " de " + money(meta)
    };
  }
  __name(budgetAlertText, "budgetAlertText");
  function umbralesPendientesDeAviso() {
    const month = periodoActual();
    const out = [];
    Object.keys(BUDGETS).forEach(function(catId) {
      const cfg = BUDGETS[catId];
      if (!cfg || !cfg.meta || !cfg.alertas) return;
      const gastado = catMonthExpense(catId, month);
      const pct = gastado / cfg.meta * 100;
      [80, 90, 100].forEach(function(umbral) {
        if (!cfg.alertas[umbral] || pct < umbral) return;
        const key = catId + "|" + month + "|" + umbral;
        if (BUDGET_ALERTS_SENT[key]) return;
        out.push({ catId, month, umbral, gastado, meta: cfg.meta, key });
      });
    });
    return out;
  }
  __name(umbralesPendientesDeAviso, "umbralesPendientesDeAviso");
  function checkBudgetPushAlerts() {
    umbralesPendientesDeAviso().forEach(function(u) {
      const cat = catInfo(u.catId);
      const aviso = budgetAlertText(cat.nombre, u.umbral, u.gastado, u.meta);
      const seIntento = enviarPushHogar(aviso.titulo, aviso.mensaje);
      if (seIntento) BUDGET_ALERTS_SENT[u.key] = true;
    });
  }
  __name(checkBudgetPushAlerts, "checkBudgetPushAlerts");
  function rotarTokenBlock() {
    if (state.rotandoToken || state.confirmRotarToken) {
      return '<div class="card" style="padding:14px 16px;margin-top:12px;border-color:var(--expense-ink);"><div style="font-weight:700;font-size:13.5px;margin-bottom:6px;">\xBFCambiar el c\xF3digo?</div><div class="muted" style="font-size:12.5px;">El c\xF3digo de ahora deja de servir al instante. Tu Apps Script se queda con el viejo, as\xED que <b>las compras van a dejar de entrar solas</b> hasta que pegues el c\xF3digo nuevo all\xE1. Hazlo si crees que alguien m\xE1s pudo ver este c\xF3digo.</div><div style="display:flex;gap:10px;margin-top:12px;"><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-rotar-token-cancelar' + (state.rotandoToken ? " disabled" : "") + '>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-rotar-token-confirmar' + (state.rotandoToken ? " disabled" : "") + ">" + (state.rotandoToken ? "Cambiando\u2026" : "S\xED, cambiarlo") + "</button></div></div>";
    }
    const error = state.rotarTokenError ? '<div class="file-format-hint" style="margin-top:10px;">' + state.rotarTokenError + "</div>" : "";
    if (state.tokenRotado) {
      return '<div class="card" style="padding:14px 16px;margin-top:12px;border-color:var(--income-ink);"><div style="font-weight:700;font-size:13.5px;color:var(--income-ink);margin-bottom:6px;">C\xF3digo cambiado</div><div class="muted" style="font-size:12.5px;">Arriba est\xE1 el nuevo. C\xF3pialo y p\xE9galo en tu Apps Script, en la l\xEDnea <b>IMPORT_TOKEN</b> \u2014 hasta que lo hagas, las compras no van a entrar solas.</div></div>' + error;
    }
    return '<button class="budget-add-link" style="margin-top:12px;" data-rotar-token>Cambiar este c\xF3digo</button>' + error;
  }
  __name(rotarTokenBlock, "rotarTokenBlock");
  function renderMenuImportarCorreo() {
    const head = menuScreenHead("Importar desde tu correo");
    if (state.emailImportLoading) {
      document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card">Cargando\u2026</div>';
      return;
    }
    if (state.emailImportError) {
      document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card">' + ICONS.ban + "<h3>No se pudo cargar</h3><p>" + state.emailImportError + '</p><button class="save-tx-btn" style="margin-top:12px;" data-reload-email-import>Reintentar</button></div>';
      return;
    }
    const credBlock = '<div class="card" style="padding:16px;margin-bottom:14px;"><div class="sheet-block-title" style="margin-bottom:8px;">Datos para tu Apps Script</div><p class="muted" style="margin-bottom:12px;">Un script de Google Apps Script (gratis, corre dentro de tu propia cuenta de Gmail) revisa cada cierto tiempo tus correos de notificaci\xF3n bancaria y manda cada transacci\xF3n para ac\xE1. Estos dos c\xF3digos son los \xFAnicos datos que necesita \u2014 no sirven para nada m\xE1s que eso.</p><label class="draft-label">Household ID</label><div style="display:flex;gap:8px;margin-bottom:12px;"><input class="draft-input" readonly value="' + (currentHouseholdId || "") + '" style="font-size:11.5px;"><button class="budget-edit-btn" data-copy-text="' + (currentHouseholdId || "") + '" aria-label="Copiar Household ID">' + ICONS.copy + '</button></div><label class="draft-label">C\xF3digo de importaci\xF3n</label><div style="display:flex;gap:8px;"><input class="draft-input" readonly value="' + (state.importToken || "") + '" style="font-size:11.5px;"><button class="budget-edit-btn" data-copy-text="' + (state.importToken || "") + '" aria-label="Copiar c\xF3digo de importaci\xF3n">' + ICONS.copy + "</button></div>" + rotarTokenBlock() + "</div>";
    const infoBlock = '<div class="card placeholder-card">' + ICONS.checkCircle + "<h3>Se agregan solas</h3><p>Cuando el script encuentre una transacci\xF3n nueva en tu correo, la agrega directo a tu pesta\xF1a de <b>Transacciones</b>, marcada como pendiente (sin categor\xEDa) para que la clasifiques ah\xED mismo \u2014 igual que cualquier otra transacci\xF3n sin clasificar. Si alguna se agreg\xF3 por error, \xE1brela y elim\xEDnala desde ah\xED.</p></div>";
    document.getElementById("view-root").innerHTML = head + credBlock + infoBlock;
  }
  __name(renderMenuImportarCorreo, "renderMenuImportarCorreo");
  function renderMenuNotificaciones() {
    const head = menuScreenHead("Notificaciones");
    if (!notifApiSupported()) {
      document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card">' + ICONS.ban + "<h3>No disponible en este navegador</h3><p>Este navegador no soporta notificaciones push. Prueba desde Chrome/Safari en tu celular, idealmente con la app instalada en tu pantalla de inicio.</p></div>";
      return;
    }
    if (state.notifLoading) {
      document.getElementById("view-root").innerHTML = head + '<div class="card placeholder-card">Cargando\u2026</div>';
      return;
    }
    const errorBlock = state.notifError ? '<div class="file-format-hint" style="margin-bottom:12px;">' + state.notifError + "</div>" : "";
    const statusBlock = '<div class="card placeholder-card">' + (state.notifSubscribed ? ICONS.checkCircle : ICONS.bell) + "<h3>" + (state.notifSubscribed ? "Activadas en este dispositivo" : "Notificaciones desactivadas") + '</h3><p>Te avisamos apenas llega una transacci\xF3n nueva desde tu correo, y cuando un presupuesto de categor\xEDa cruza el 80%, 90% o 100% de su meta. Esto se activa por separado en cada celular/computador donde uses la app.</p><button class="save-tx-btn" style="margin-top:12px;" data-notif-toggle' + (state.notifBusy ? " disabled" : "") + ">" + (state.notifBusy ? "Un momento\u2026" : state.notifSubscribed ? "Desactivar en este dispositivo" : "Activar en este dispositivo") + "</button></div>";
    const testBlock = !state.notifSubscribed ? "" : '<div class="card placeholder-card" style="margin-top:12px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);" data-notif-test' + (state.notifTestBusy ? " disabled" : "") + ">" + (state.notifTestBusy ? "Enviando\u2026" : "Enviar aviso de prueba") + "</button>" + (state.notifTestResult ? '<p class="platform-hint" style="margin-top:10px;">' + state.notifTestResult + "</p>" : "") + "</div>";
    document.getElementById("view-root").innerHTML = head + errorBlock + statusBlock + testBlock;
  }
  __name(renderMenuNotificaciones, "renderMenuNotificaciones");
  function renderMenuView() {
    document.getElementById("header-title").textContent = "Men\xFA";
    if (state.menuSection === "cuenta") renderMenuCuenta();
    else if (state.menuSection === "periodo") renderMenuPeriodo();
    else if (state.menuSection === "categorias") renderMenuCategorias();
    else if (state.menuSection === "medios") renderMenuMedios();
    else if (state.menuSection === "reglas") renderMenuReglas();
    else if (state.menuSection === "exportar") renderMenuExportar();
    else if (state.menuSection === "respaldo") renderMenuRespaldo();
    else if (state.menuSection === "historial") renderMenuHistorial();
    else if (state.menuSection === "importar") renderMenuImportar();
    else if (state.menuSection === "importarcorreo") renderMenuImportarCorreo();
    else if (state.menuSection === "notificaciones") renderMenuNotificaciones();
    else if (state.menuSection === "reconciliar") renderMenuReconciliar();
    else if (state.menuSection === "demo") renderMenuDemo();
    else if (state.menuSection === "asesoria") renderMenuAsesoria();
    else renderMenuMain();
  }
  __name(renderMenuView, "renderMenuView");

  // src/demo.ts
  var realSnapshot = null;
  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }
  __name(clone, "clone");
  function pad22(n) {
    return n < 10 ? "0" + n : "" + n;
  }
  __name(pad22, "pad2");
  function ymdOf(d) {
    return d.getFullYear() + "-" + pad22(d.getMonth() + 1) + "-" + pad22(d.getDate());
  }
  __name(ymdOf, "ymdOf");
  function ymOf(d) {
    return d.getFullYear() + "-" + pad22(d.getMonth() + 1);
  }
  __name(ymOf, "ymOf");
  function dateInMonth(monthsBack, day) {
    const d = /* @__PURE__ */ new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - monthsBack);
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, lastDay));
    return ymdOf(d);
  }
  __name(dateInMonth, "dateInMonth");
  function monthKey(monthsBack) {
    const d = /* @__PURE__ */ new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - monthsBack);
    return ymOf(d);
  }
  __name(monthKey, "monthKey");
  function monthLabelOf(monthsBack) {
    const NOMBRES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const d = /* @__PURE__ */ new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - monthsBack);
    return NOMBRES[d.getMonth()] + " " + d.getFullYear();
  }
  __name(monthLabelOf, "monthLabelOf");
  function demoCategories() {
    const out = {};
    Object.keys(CATEGORY_SEED_DEFAULTS).forEach((k) => {
      out[k] = Object.assign({}, CATEGORY_SEED_DEFAULTS[k]);
    });
    out.fintual = { nombre: "Fintual", tipo: "inversion", colorHue: 160, icon: "trending" };
    out.racional = { nombre: "Racional", tipo: "inversion", colorHue: 30, icon: "trending" };
    out.banco_chile = { nombre: "Banco de Chile", tipo: "inversion", colorHue: 50, icon: "bank" };
    out.buda = { nombre: "Buda (cripto)", tipo: "inversion", colorHue: 340, icon: "coin" };
    return out;
  }
  __name(demoCategories, "demoCategories");
  function demoTransactions() {
    const tx = [];
    let n = 0;
    const id = /* @__PURE__ */ __name(() => "demo_t" + ++n, "id");
    const sueldos = [125e4, 125e4, 122e4, 12e5, 12e5];
    for (let m = 4; m >= 0; m--) {
      const sueldo = sueldos[m];
      tx.push({ id: id(), fecha: dateInMonth(m, 25), hora: "07:50", comercio: "Sueldo", monto: sueldo, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "sueldo", monto: sueldo }], porCobrar: [], reglaAuto: false, nota: "" });
      tx.push({ id: id(), fecha: dateInMonth(m, 5), hora: "10:00", comercio: "Arriendo depto", monto: 38e4, medio: "cuenta_vista", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "hogar", monto: 38e4 }], porCobrar: [], reglaAuto: true, nota: "" });
      tx.push({ id: id(), fecha: dateInMonth(m, 20), hora: "19:10", comercio: "Jumbo \xD1u\xF1oa", monto: 48e3 + m * 1e3, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 48e3 + m * 1e3 }], porCobrar: [], reglaAuto: false, nota: "" });
      tx.push({ id: id(), fecha: dateInMonth(m, 14), hora: "18:00", comercio: "Netflix", monto: 7990, medio: "visa_bch", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "suscripciones", monto: 7990 }], porCobrar: [], reglaAuto: true, nota: "" });
      tx.push({ id: id(), fecha: dateInMonth(m, 8), hora: "08:10", comercio: "Copec Providencia", monto: 19e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 19e3 }], porCobrar: [], reglaAuto: true, nota: "" });
      tx.push({ id: id(), fecha: dateInMonth(m, 10), hora: "10:00", comercio: "Aporte Fintual", monto: 1e5, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "fintual", monto: 1e5 }], porCobrar: [], reglaAuto: false, nota: "" });
    }
    tx.push({
      id: id(),
      fecha: dateInMonth(0, 12),
      hora: "12:30",
      comercio: "Farmacias Ahumada",
      monto: 15200,
      medio: "debito_bci",
      tipo: "gasto",
      recurrencia: "variable",
      estado: "por_cobrar",
      categorias: [{ cat: "salud", monto: 15200 }],
      porCobrar: [{ persona: "Isapre", monto: null, pagado: false, tipo: "reembolso", montoRecibido: null, linkedTxId: null }],
      reglaAuto: false,
      nota: "Reembolso de la isapre en camino"
    });
    tx.push({
      id: id(),
      fecha: dateInMonth(0, 6),
      hora: "21:00",
      comercio: "Restobar Lastarria",
      monto: 64e3,
      medio: "visa_bch",
      tipo: "gasto",
      recurrencia: "variable",
      estado: "por_cobrar",
      categorias: [{ cat: "restoranes", monto: 64e3 }],
      porCobrar: [
        { persona: "Caro", monto: 21333, divisionValor: 1, pagado: true, tipo: "persona", montoRecibido: 21333, linkedTxId: null },
        { persona: "Pancho", monto: 21333, divisionValor: 1, pagado: false, tipo: "persona", montoRecibido: null, linkedTxId: null }
      ],
      pagadorDivisionValor: 1,
      reglaAuto: false,
      nota: "Cumplea\xF1os"
    });
    tx.push({
      id: id(),
      fecha: dateInMonth(0, 15),
      hora: "16:20",
      comercio: "Falabella \xB7 Notebook",
      monto: 3e4,
      medio: "visa_bch",
      tipo: "gasto",
      recurrencia: "variable",
      estado: "confirmado",
      categorias: [{ cat: "hogar", monto: 3e4 }],
      porCobrar: [],
      reglaAuto: false,
      nota: "",
      cuotas: { total: 3, montoTotal: 9e4 }
    });
    tx.push({
      id: id(),
      fecha: dateInMonth(0, 3),
      hora: "14:10",
      comercio: "Transferencia entre mis cuentas",
      monto: 2e5,
      medio: "cuenta_vista",
      tipo: "gasto",
      recurrencia: "variable",
      estado: "no_es_gasto",
      categorias: [],
      porCobrar: [],
      reglaAuto: false,
      nota: "Traspaso, no es un gasto real"
    });
    tx.push({
      id: id(),
      fecha: dateInMonth(0, 16),
      hora: "09:00",
      comercio: "Freelance dise\xF1o web",
      monto: 18e4,
      medio: "cuenta_vista",
      tipo: "ingreso",
      recurrencia: "variable",
      estado: "confirmado",
      categorias: [{ cat: "pololos_extra", monto: 18e4 }],
      porCobrar: [],
      reglaAuto: false,
      nota: ""
    });
    tx.push({
      id: id(),
      fecha: dateInMonth(0, 2),
      hora: "12:00",
      comercio: "Venta bicicleta vieja",
      monto: 4e4,
      medio: "efectivo",
      tipo: "ingreso",
      recurrencia: "variable",
      estado: "confirmado",
      categorias: [],
      porCobrar: [],
      reglaAuto: false,
      nota: ""
    });
    return tx;
  }
  __name(demoTransactions, "demoTransactions");
  function demoBudgets() {
    return {
      supermercado: { meta: 18e4, alertas: { 80: true, 90: true, 100: true } },
      transporte: { meta: 9e4, alertas: { 80: true, 90: false, 100: true } },
      restoranes: { meta: 6e4, alertas: { 80: true, 90: true, 100: true } },
      hogar: { meta: 42e4, alertas: { 80: false, 90: false, 100: true } },
      salud: { meta: 3e4, alertas: { 80: true, 90: true, 100: true } },
      suscripciones: { meta: 15e3, alertas: { 80: true, 90: true, 100: true } }
    };
  }
  __name(demoBudgets, "demoBudgets");
  function demoPlatformData() {
    const hist = /* @__PURE__ */ __name((base, step) => {
      const out = {};
      for (let m = 4; m >= 0; m--) out[monthKey(m)] = base + (4 - m) * step;
      return out;
    }, "hist");
    return {
      fintual: { valorHistorial: hist(81600, 105e3), fechaActualizacion: dateInMonth(0, 10), tasaAnual: null, comision: null, plazo: "largo" },
      racional: { valorHistorial: hist(40800, 33e3), fechaActualizacion: dateInMonth(1, 10), tasaAnual: null, comision: null, plazo: "largo" },
      banco_chile: { valorHistorial: hist(37e5, 45e4), fechaActualizacion: dateInMonth(0, 5), tasaAnual: null, comision: null, plazo: null },
      buda: { valorHistorial: hist(2e5, 15e3), fechaActualizacion: dateInMonth(1, 1), tasaAnual: null, comision: null, plazo: "largo" }
    };
  }
  __name(demoPlatformData, "demoPlatformData");
  function demoInvestmentGoals() {
    const startMonth = monthKey(4);
    return [
      { id: "demo_m1", nombre: "Fondo de emergencia", montoObjetivo: 3e6, aporteMensualMeta: 15e4, plataformaId: "banco_chile", plazo: "corto", comision: null, startMonth, startingAmount: 208e4, checks: { [monthKey(4)]: true, [monthKey(3)]: true, [monthKey(2)]: true, [monthKey(1)]: true, [monthKey(0)]: true } },
      { id: "demo_m2", nombre: "Pie departamento", montoObjetivo: 8e6, aporteMensualMeta: 3e5, plataformaId: "banco_chile", plazo: "medio", comision: null, startMonth, startingAmount: 312e4, checks: { [monthKey(4)]: true, [monthKey(3)]: true, [monthKey(2)]: true, [monthKey(1)]: true, [monthKey(0)]: true } },
      { id: "demo_m3", nombre: "Jubilaci\xF3n (APV)", aporteMensualMeta: 1e5, plataformaId: "fintual", plazo: "largo", comision: null, startMonth, startingAmount: 0, checks: { [monthKey(4)]: true, [monthKey(3)]: true, [monthKey(2)]: true, [monthKey(1)]: true, [monthKey(0)]: true } },
      { id: "demo_m4", nombre: "Cripto largo plazo", aporteMensualMeta: 4e4, plataformaId: "buda", plazo: "largo", comision: null, startMonth, startingAmount: 0, checks: { [monthKey(4)]: true, [monthKey(3)]: true, [monthKey(2)]: false, [monthKey(1)]: true, [monthKey(0)]: true } }
    ];
  }
  __name(demoInvestmentGoals, "demoInvestmentGoals");
  function demoGroupsBundle() {
    const myId = currentUser ? currentUser.id : "demo-sin-sesion";
    const grupoId = "demo_g1";
    const pYo = "demo_p1", pCaro = "demo_p2";
    const grupos = [{ id: grupoId, nombre: "Depto con Caro", icono: "\u{1F3E0}", creado_por: myId, invite_code: "DEMO01", created_at: dateInMonth(1, 1) + "T00:00:00Z" }];
    const participantes = [
      { id: pYo, grupo_id: grupoId, user_id: myId, nombre: "T\xFA", color: "lavender" },
      { id: pCaro, grupo_id: grupoId, user_id: null, nombre: "Caro", color: "mint" }
    ];
    const gastosCompartidos = [
      {
        id: "demo_se1",
        grupo_id: grupoId,
        descripcion: "Supermercado del depto",
        categoria_origen: "supermercado",
        monto: 64e3,
        fecha: dateInMonth(0, 9),
        pagado_por: pYo,
        registrado_por: myId,
        division_tipo: "iguales",
        tx_origen_id: null,
        reparto: [
          { id: "demo_sp1", gasto_compartido_id: "demo_se1", participante_id: pYo, monto: 32e3 },
          { id: "demo_sp2", gasto_compartido_id: "demo_se1", participante_id: pCaro, monto: 32e3 }
        ]
      },
      {
        id: "demo_se2",
        grupo_id: grupoId,
        descripcion: "Cuenta de la luz",
        categoria_origen: "hogar",
        monto: 45e3,
        fecha: dateInMonth(0, 4),
        pagado_por: pCaro,
        registrado_por: myId,
        division_tipo: "iguales",
        tx_origen_id: null,
        reparto: [
          { id: "demo_sp3", gasto_compartido_id: "demo_se2", participante_id: pYo, monto: 22500 },
          { id: "demo_sp4", gasto_compartido_id: "demo_se2", participante_id: pCaro, monto: 22500 }
        ]
      }
    ];
    return { grupos, participantes, gastosCompartidos };
  }
  __name(demoGroupsBundle, "demoGroupsBundle");
  function buildDemoBlob() {
    const months = [];
    const monthLabel = {};
    for (let m = 4; m >= 0; m--) {
      const k = monthKey(m);
      months.push(k);
      monthLabel[k] = monthLabelOf(m);
    }
    return {
      transacciones: demoTransactions(),
      categorias: demoCategories(),
      mediosPago: {
        visa_bch: { nombre: "Visa Banco de Chile", corto: "\u2022\u2022\u2022\u2022 4821", icon: "card" },
        debito_bci: { nombre: "D\xE9bito BCI", corto: "\u2022\u2022\u2022\u2022 9034", icon: "card" },
        cuenta_vista: { nombre: "Cuenta Vista", corto: "Cta. Vista", icon: "bank" },
        efectivo: { nombre: "Efectivo", corto: "Efectivo", icon: "cash" }
      },
      presupuestos: demoBudgets(),
      monthlyBudgetTotal: 9e5,
      metasGastoPct: { fijo: 45, variable: 17 },
      datosTransferencia: { nombre: "Cuenta de ejemplo", rut: "11.111.111-1", banco: "Banco de Chile", tipoCuenta: "Cuenta Vista", numeroCuenta: "000000000", email: "demo@ejemplo.cl" },
      metasInversion: demoInvestmentGoals(),
      plataformas: demoPlatformData(),
      planificador: { base: 9e5, metaPcts: {} },
      metasTotalChecks: {},
      presupuestoAvisosEnviados: {},
      months,
      monthLabel,
      contactos: ["Caro", "Pancho"]
    };
  }
  __name(buildDemoBlob, "buildDemoBlob");
  function isDemoActive() {
    return realSnapshot !== null;
  }
  __name(isDemoActive, "isDemoActive");
  function enterDemoMode() {
    if (realSnapshot) return;
    const { grupos, participantes, gastosCompartidos } = { grupos: clone(GROUPS), participantes: clone(GROUP_PARTICIPANTS), gastosCompartidos: clone(SHARED_EXPENSES) };
    realSnapshot = {
      blob: buildFullStateBlob(),
      grupos,
      participantes,
      gastosCompartidos,
      saldosPagados: clone(PAID_BALANCES),
      mapeoCategorias: clone(CATEGORY_MAPPINGS),
      sb
    };
    if (groupsRealtimeChannel && sb) {
      sb.removeChannel(groupsRealtimeChannel);
      setGroupsRealtimeChannel(null);
    }
    setSb(null);
    applyStateBlob(buildDemoBlob());
    const bundle = demoGroupsBundle();
    setGroups(bundle.grupos);
    setGroupParticipants(bundle.participantes);
    setSharedExpenses(bundle.gastosCompartidos);
    setPaidBalances([]);
    setCategoryMappings([]);
    state.demoMode = true;
    render();
  }
  __name(enterDemoMode, "enterDemoMode");
  function exitDemoMode() {
    if (!realSnapshot) return;
    const snap = realSnapshot;
    realSnapshot = null;
    applyStateBlob(snap.blob);
    setGroups(snap.grupos);
    setGroupParticipants(snap.participantes);
    setSharedExpenses(snap.gastosCompartidos);
    setPaidBalances(snap.saldosPagados);
    setCategoryMappings(snap.mapeoCategorias);
    setSb(snap.sb);
    state.demoMode = false;
    if (snap.sb) subscribeToGroupsLive();
    render();
  }
  __name(exitDemoMode, "exitDemoMode");

  // src/group-export.ts
  var SPLIT_TYPE_LABELS = { iguales: "Por partes", pct: "Por %", montos: "Monto fijo" };
  function splitTypeLabel(tipo) {
    return SPLIT_TYPE_LABELS[tipo] || tipo;
  }
  __name(splitTypeLabel, "splitTypeLabel");
  function buildIntegrantesRows(groupId) {
    return groupBalances(groupId).map((b) => ({
      nombre: b.nombre,
      saldoNeto: Math.round(b.balance),
      totalPagado: Math.round(b.paid),
      totalLeCorresponde: Math.round(b.owed)
    }));
  }
  __name(buildIntegrantesRows, "buildIntegrantesRows");
  function buildTransaccionesRows(groupId) {
    const participantes = participantsOfGroup(groupId);
    return expensesOfGroup(groupId).slice().sort((a, b) => a.fecha.localeCompare(b.fecha)).map((g) => {
      const pagador = participantes.find((p) => p.id === g.pagado_por);
      return {
        fecha: g.fecha,
        descripcion: g.descripcion,
        categoria: g.categoria_origen || "",
        montoTotal: Math.round(g.monto),
        quienPago: pagador ? pagador.nombre : "?",
        modoDivision: splitTypeLabel(g.division_tipo)
      };
    });
  }
  __name(buildTransaccionesRows, "buildTransaccionesRows");
  function buildDetalleDivisionRows(groupId) {
    const participantes = participantsOfGroup(groupId);
    const rows = [];
    expensesOfGroup(groupId).slice().sort((a, b) => a.fecha.localeCompare(b.fecha)).forEach((g) => {
      (g.reparto || []).forEach((r) => {
        const p = participantes.find((pp) => pp.id === r.participante_id);
        rows.push({
          transaccion: g.fecha + " \u2014 " + g.descripcion,
          participante: p ? p.nombre : "?",
          parte: Math.round(r.monto)
        });
      });
    });
    return rows;
  }
  __name(buildDetalleDivisionRows, "buildDetalleDivisionRows");
  function buildTransferenciasRows(groupId) {
    const participantes = participantsOfGroup(groupId);
    const nombreDe = /* @__PURE__ */ __name((id) => {
      const p = participantes.find((x) => x.id === id);
      return p ? p.nombre : "?";
    }, "nombreDe");
    const saldadas = PAID_BALANCES.filter((s) => s.grupo_id === groupId).map((s) => ({
      fecha: s.fecha,
      de: nombreDe(s.de_participante),
      a: nombreDe(s.a_participante),
      monto: Math.round(s.monto),
      estado: "saldado"
    }));
    const pendientes = suggestedTransfers(groupId).map((t) => ({
      fecha: "",
      de: nombreDe(t.from),
      a: nombreDe(t.to),
      monto: Math.round(t.monto),
      estado: "pendiente"
    }));
    return saldadas.concat(pendientes);
  }
  __name(buildTransferenciasRows, "buildTransferenciasRows");
  function groupExportSheets(groupId) {
    return {
      "Integrantes": [["Nombre", "Saldo neto", "Total pagado", "Total que le corresponde"]].concat(
        buildIntegrantesRows(groupId).map((r) => [r.nombre, r.saldoNeto, r.totalPagado, r.totalLeCorresponde])
      ),
      "Transacciones": [["Fecha", "Descripci\xF3n", "Categor\xEDa", "Monto total", "Qui\xE9n pag\xF3", "Modo de divisi\xF3n"]].concat(
        buildTransaccionesRows(groupId).map((r) => [r.fecha, r.descripcion, r.categoria, r.montoTotal, r.quienPago, r.modoDivision])
      ),
      "Detalle de divisi\xF3n": [["Transacci\xF3n", "Participante", "Parte que le toca"]].concat(
        buildDetalleDivisionRows(groupId).map((r) => [r.transaccion, r.participante, r.parte])
      ),
      "Transferencias": [["Fecha", "De", "A", "Monto", "Estado"]].concat(
        buildTransferenciasRows(groupId).map((r) => [r.fecha, r.de, r.a, r.monto, r.estado])
      )
    };
  }
  __name(groupExportSheets, "groupExportSheets");
  function buildGroupExportWorkbookArrayBuffer(groupId) {
    const XLSXLib = window.XLSX;
    const sheets = groupExportSheets(groupId);
    const wb = XLSXLib.utils.book_new();
    Object.keys(sheets).forEach((name) => {
      const ws = XLSXLib.utils.aoa_to_sheet(sheets[name]);
      XLSXLib.utils.book_append_sheet(wb, ws, name);
    });
    return XLSXLib.write(wb, { bookType: "xlsx", type: "array" });
  }
  __name(buildGroupExportWorkbookArrayBuffer, "buildGroupExportWorkbookArrayBuffer");

  // src/views/transacciones.ts
  var PERSONAL_GROUP_ID = "__personal__";
  function applyCommonFilters(list) {
    if (state.categoryFilter) {
      list = list.filter((t) => t.categorias.some((c) => categoryFilterMatches(c.cat, state.categoryFilter)));
    }
    if (state.categoryFilterMonth) {
      list = state.categoryFilterMonth.length === 4 ? list.filter((t) => periodoDeTx(t).slice(0, 4) === state.categoryFilterMonth) : list.filter((t) => periodoDeTx(t) === state.categoryFilterMonth);
    }
    if (state.searchQuery.trim()) {
      const q = normalize(state.searchQuery);
      list = list.filter((t) => normalize(t.comercio).includes(q));
    }
    const af = state.advFilters;
    if (af.cats.length) {
      list = list.filter((t) => t.categorias.some((c) => af.cats.includes(c.cat)) || t.categorias.length === 0 && af.cats.includes("__sin_cat__"));
    }
    if (af.medios.length) {
      list = list.filter((t) => af.medios.includes(t.medio));
    }
    if (af.grupos.length) {
      list = list.filter((t) => af.grupos.includes(t.groupId || PERSONAL_GROUP_ID));
    }
    if (af.dateFrom) {
      list = list.filter((t) => t.fecha >= af.dateFrom);
    }
    if (af.dateTo) {
      list = list.filter((t) => t.fecha <= af.dateTo);
    }
    return list;
  }
  __name(applyCommonFilters, "applyCommonFilters");
  function filteredTx() {
    let list = TRANSACTIONS.slice().sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));
    if (state.filter === "entradas") list = list.filter((t) => t.tipo === "ingreso" && t.estado !== "no_es_gasto");
    else if (state.filter === "porcobrar") list = list.filter((t) => t.estado === "por_cobrar" && hasReceivableType(t, "persona") && !allCollected(t));
    else if (state.filter === "reembolso") list = list.filter((t) => t.estado === "por_cobrar" && hasReceivableType(t, "reembolso") && !allCollected(t));
    else if (state.filter === "pendientes") list = list.filter((t) => t.estado === "pendiente");
    return applyCommonFilters(list);
  }
  __name(filteredTx, "filteredTx");
  function renderFilterSummary() {
    const base = applyCommonFilters(TRANSACTIONS.slice());
    if (state.filter === "entradas") {
      const ingresos = base.filter((t) => t.tipo === "ingreso" && t.estado !== "no_es_gasto").reduce((s, t) => s + netIncomeTx(t), 0);
      const reembolsos = base.reduce((s, t) => s + t.porCobrar.filter((p) => p.pagado && p.tipo === "reembolso").reduce((ss, p) => ss + pendingEffectiveAmount(p), 0), 0);
      return '<div class="stat-grid" style="grid-template-columns:1fr 1fr;margin-bottom:14px;"><div class="card stat-tile stat-ingresos"><div class="stat-label">Entradas</div><div class="stat-value tabular">' + money(ingresos) + '</div></div><div class="card stat-tile" style="background:var(--surface);border:1px solid var(--border);"><div class="stat-label">Reembolsos</div><div class="stat-value tabular">' + money(reembolsos) + "</div></div></div>";
    }
    if (state.filter === "porcobrar") {
      const relevantes = base.filter((t) => t.estado === "por_cobrar" && hasReceivableType(t, "persona"));
      const bruto = relevantes.reduce((s, t) => s + t.monto, 0);
      const pendiente = relevantes.reduce((s, t) => s + t.porCobrar.filter((p) => p.tipo === "persona" && !p.pagado).reduce((ss, p) => ss + p.monto, 0), 0);
      const saldado = relevantes.reduce((s, t) => s + t.porCobrar.filter((p) => p.tipo === "persona" && p.pagado).reduce((ss, p) => ss + p.monto, 0), 0);
      return '<div class="stat-grid" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:14px;"><div class="card stat-tile" style="padding:11px 10px;background:var(--surface);border:1px solid var(--border);"><div class="stat-label" style="font-size:10.5px;">Salidas</div><div class="stat-value tabular" style="font-size:15px;">' + money(bruto) + '</div></div><div class="card stat-tile" style="padding:11px 10px;background:color-mix(in srgb, var(--invest-fill) 16%, var(--surface));"><div class="stat-label" style="font-size:10.5px;">Por cobrar</div><div class="stat-value tabular" style="font-size:15px;color:var(--invest-ink);">' + money(pendiente) + '</div></div><div class="card stat-tile" style="padding:11px 10px;background:color-mix(in srgb, var(--income-fill) 16%, var(--surface));"><div class="stat-label" style="font-size:10.5px;">Saldadas</div><div class="stat-value tabular" style="font-size:15px;color:var(--income-ink);">' + money(saldado) + "</div></div></div>";
    }
    if (state.filter === "reembolso") {
      const relevantes = base.filter((t) => t.estado === "por_cobrar" && hasReceivableType(t, "reembolso"));
      const bruto = relevantes.reduce((s, t) => s + t.monto, 0);
      const yaLlego = relevantes.reduce((s, t) => s + t.porCobrar.filter((p) => p.tipo === "reembolso" && p.pagado).reduce((ss, p) => ss + pendingEffectiveAmount(p), 0), 0);
      const pendiente = relevantes.reduce((s, t) => s + t.porCobrar.filter((p) => p.tipo === "reembolso" && !p.pagado).reduce((ss, p) => ss + (p.monto || 0), 0), 0);
      return '<div class="stat-grid" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:14px;"><div class="card stat-tile" style="padding:11px 10px;background:var(--surface);border:1px solid var(--border);"><div class="stat-label" style="font-size:10.5px;">Gasto original</div><div class="stat-value tabular" style="font-size:15px;">' + money(bruto) + '</div></div><div class="card stat-tile" style="padding:11px 10px;background:color-mix(in srgb, var(--cat-mint-fill) 30%, var(--surface));"><div class="stat-label" style="font-size:10.5px;">Ya lleg\xF3</div><div class="stat-value tabular" style="font-size:15px;color:var(--cat-mint-ink);">' + money(yaLlego) + '</div></div><div class="card stat-tile" style="padding:11px 10px;background:color-mix(in srgb, var(--invest-fill) 16%, var(--surface));"><div class="stat-label" style="font-size:10.5px;">Pendiente</div><div class="stat-value tabular" style="font-size:15px;color:var(--invest-ink);">' + money(pendiente) + "</div></div></div>";
    }
    if (state.filter === "pendientes") {
      const relevantes = base.filter((t) => t.estado === "pendiente");
      const total = relevantes.reduce((s, t) => s + t.monto, 0);
      return '<div class="card" style="padding:12px 14px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;"><span class="muted" style="font-size:12.5px;">' + relevantes.length + " transacci\xF3n" + (relevantes.length === 1 ? "" : "es") + ' sin clasificar</span><span class="tabular" style="font-weight:500;font-size:14px;">' + money(total) + "</span></div>";
    }
    return "";
  }
  __name(renderFilterSummary, "renderFilterSummary");
  function renderTxItem(t) {
    const cats = t.categorias;
    const isUnclassified = cats.length === 0 && t.estado !== "no_es_gasto";
    const primaryCat = cats[0] ? catInfo(cats[0].cat) : { nombre: "Sin categor\xEDa", colorHue: 265, icon: isUnclassified ? "question" : "more" };
    const isMulti = cats.length > 1;
    const isIncome = t.tipo === "ingreso";
    const isNoGasto = t.estado === "no_es_gasto";
    const isCobrado = t.estado === "por_cobrar" && allCollected(t);
    let amountClass = "neg";
    if (isIncome) amountClass = "pos";
    if (isNoGasto) amountClass = "muted-amt";
    let sign = isIncome ? "+" : isNoGasto ? "" : "";
    let amtDisplay = sign + money(t.monto);
    let leftLabel;
    if (t.cuotaProyectada) leftLabel = "Cuota " + t.cuotaNumero + "/" + t.cuotaTotal;
    else if (isMulti) leftLabel = cats.length + " categor\xEDas";
    else if (isUnclassified) leftLabel = "Sin clasificar";
    else leftLabel = primaryCat.nombre;
    let stateTag = "";
    if (isCobrado) stateTag = '<span class="tx-state state-cobrado-inline">' + (hasReceivableType(t, "reembolso") ? "Reembolsado" : "Saldado") + "</span>";
    else if (t.estado === "por_cobrar") stateTag = hasReceivableType(t, "reembolso") ? '<span class="tx-state state-reembolso">Reembolso</span>' : '<span class="tx-state state-porcobrar">Por cobrar</span>';
    else if (t.estado === "no_es_gasto") stateTag = '<span class="tx-state state-noesgasto">' + (isIncome ? "No es ingreso" : "No es gasto") + "</span>";
    const medio = paymentMethodInfo(t.medio);
    const montoRealInline = isCobrado ? '<span class="tx-amount-real tabular">' + money(netExpenseTx(t)) + "</span>" : "";
    const swiped = state.swipedTxId === t.id;
    const abre = swiped ? '<div class="tx-swipe-wrap swiped">' : "";
    const cierra = swiped ? '<button class="tx-swipe-trash" data-swipe-trash="' + t.id + '" aria-label="Eliminar ' + esc(t.comercio) + '">' + ICONS.trash + "</button></div>" : "";
    return abre + '<button class="tx-item" data-tx="' + t.id + '"><span class="tx-avatar" style="' + categoryColorVars(primaryCat) + '">' + catIconMarkup(primaryCat.icon) + '</span><span class="tx-info"><span class="tx-name">' + esc(t.comercio) + '</span><span class="tx-sub">' + (t.reglaAuto ? '<span class="lock-badge">' + ICONS.lockSmall + "</span>" : "") + '<span style="overflow:hidden;text-overflow:ellipsis;">' + esc(leftLabel) + "</span>" + stateTag + '</span></span><span class="tx-right"><span class="tx-amount tabular ' + amountClass + (isCobrado ? " tachado" : "") + '">' + amtDisplay + "</span>" + montoRealInline + '<div class="tx-right-sub"><span class="tx-hora">' + t.hora + "</span><span>\xB7</span>" + (paymentMethodTagIcon(medio) ? '<span class="medio-tag-icon">' + paymentMethodTagIcon(medio) + "</span>" : "") + esc(medio.corto) + "</div></span></button>" + cierra;
  }
  __name(renderTxItem, "renderTxItem");
  function advFilterCount() {
    const af = state.advFilters;
    return af.cats.length + af.medios.length + af.grupos.length + (af.dateFrom ? 1 : 0) + (af.dateTo ? 1 : 0);
  }
  __name(advFilterCount, "advFilterCount");
  function renderTxResultsInner() {
    const list = filteredTx();
    let groupsHtml = "";
    if (list.length === 0) {
      groupsHtml = '<div class="empty-state">' + ICONS.inbox + "<div>No hay transacciones que calcen con esta b\xFAsqueda o filtro.</div></div>";
    } else {
      const groups = [];
      let lastDay = null, curGroup = null;
      list.forEach((t) => {
        if (t.fecha !== lastDay) {
          curGroup = { fecha: t.fecha, items: [] };
          groups.push(curGroup);
          lastDay = t.fecha;
        }
        curGroup.items.push(t);
      });
      groupsHtml = groups.map(
        (g) => '<div class="day-group"><div class="day-label">' + capitalizeFirst(dayLabel(g.fecha)) + '</div><div class="tx-list">' + g.items.map(renderTxItem).join("") + "</div></div>"
      ).join("");
    }
    return renderFilterSummary() + groupsHtml;
  }
  __name(renderTxResultsInner, "renderTxResultsInner");
  function renderTxResultsOnly() {
    const el = document.getElementById("tx-results");
    if (el) el.innerHTML = renderTxResultsInner();
  }
  __name(renderTxResultsOnly, "renderTxResultsOnly");
  function renderTransactionsView() {
    document.getElementById("header-title").textContent = "Transacciones";
    const chips = [
      { id: "todas", label: "Todas" },
      { id: "entradas", label: "Entradas" },
      { id: "porcobrar", label: "Por cobrar" },
      { id: "reembolso", label: "Reembolso" },
      { id: "pendientes", label: "Pendientes" }
    ];
    let chipsHtml = chips.map((c) => '<button class="chip ' + (state.filter === c.id ? "active" : "") + '" data-filter="' + c.id + '">' + c.label + "</button>").join("");
    let filterPill = "";
    if (state.categoryFilter) {
      const periodoLabel = !state.categoryFilterMonth ? "" : state.categoryFilterMonth.length === 4 ? state.categoryFilterMonth : MONTH_LABEL[state.categoryFilterMonth];
      const pillLabel = catInfo(state.categoryFilter).nombre + (periodoLabel ? " \xB7 " + periodoLabel : "");
      filterPill = '<button class="chip filter-active" data-clear-catfilter="1">' + esc(pillLabel) + " " + ICONS.close + "</button>";
    }
    const advCount = advFilterCount();
    const searchRow = '<div class="search-row"><div class="search-field"><span class="search-icon">' + ICONS.search + '</span><input type="text" class="search-input" id="tx-search-input" placeholder="Buscar por comercio, ej: uber" value="' + (state.searchQuery || "").replace(/"/g, "&quot;") + '"><button class="search-clear" id="tx-search-clear" data-clear-search aria-label="Borrar b\xFAsqueda" ' + (state.searchQuery ? "" : "hidden") + ">" + ICONS.close + '</button></div><button class="filter-open-btn' + (advCount ? " active" : "") + '" data-open-filters aria-label="Filtros">' + ICONS.filterFunnel + (advCount ? '<span class="filter-badge">' + advCount + "</span>" : "") + "</button></div>";
    let sueldoBanner = "";
    if (state.filter === "todas" && !state.categoryFilter && !state.searchQuery.trim()) {
      const ym = periodoDe(todayISO(), "sueldo");
      const last = lastSalaryTx();
      if (last && !currentMonthHasSalary() && state.salaryBannerDismissedMonth !== ym) {
        sueldoBanner = '<div class="card sueldo-suggestion"><div class="sueldo-suggestion-title">\xBFYa te lleg\xF3 tu sueldo de ' + (MONTH_LABEL[ym] || monthLabelFor(ym)) + '?</div><div class="sueldo-suggestion-sub">Como no manda correo, no se agrega sola \u2014 la \xFAltima vez fue ' + money(last.monto) + '.</div><div class="sueldo-suggestion-actions"><button class="chip" data-dismiss-salary-suggestion>Todav\xEDa no</button><button class="save-tx-btn" data-confirm-salary-suggestion="' + last.id + '">Confirmar o ajustar</button></div></div>';
      }
    }
    const chipRowPrevio = document.querySelector("#view-root .chip-row");
    const chipScroll = chipRowPrevio ? chipRowPrevio.scrollLeft : 0;
    document.getElementById("view-root").innerHTML = searchRow + '<div class="chip-row">' + filterPill + chipsHtml + "</div>" + (state.filter === "todas" && !state.categoryFilter && !state.searchQuery.trim() ? renderCuotasProximasBanner() : "") + sueldoBanner + '<div id="tx-results">' + renderTxResultsInner() + '</div><div style="height:64px;"></div>';
    if (chipScroll) {
      const chipRowNuevo = document.querySelector("#view-root .chip-row");
      if (chipRowNuevo) chipRowNuevo.scrollLeft = chipScroll;
    }
  }
  __name(renderTransactionsView, "renderTransactionsView");
  function renderCuotasProximasBanner() {
    const hoy = todayISO();
    const proximas = TRANSACTIONS.filter((t) => t.cuotaProyectada && t.fecha > hoy).sort((a, b) => a.fecha.localeCompare(b.fecha));
    if (!proximas.length) return "";
    const totalProximas = proximas.reduce((s, t) => s + t.monto, 0);
    const maxFilas = 3;
    const filas = proximas.slice(0, maxFilas).map(
      (t) => '<div class="cuota-proxima-row"><span>' + esc(t.comercio) + " \xB7 cuota " + t.cuotaNumero + "/" + t.cuotaTotal + '<span class="cuota-proxima-fecha"> \xB7 ' + capitalizeFirst(dayLabel(t.fecha)) + '</span></span><span class="tabular">' + money(t.monto) + "</span></div>"
    ).join("");
    const resto = proximas.length > maxFilas ? '<div class="muted" style="font-size:11px;margin-top:4px;">+' + (proximas.length - maxFilas) + " m\xE1s</div>" : "";
    return '<div class="card cuotas-proximas-card"><div class="sueldo-suggestion-title">Pr\xF3ximas cuotas</div><div class="sueldo-suggestion-sub">' + proximas.length + " cuota" + (proximas.length === 1 ? "" : "s") + " por venir, " + money(totalProximas) + " en total.</div>" + filas + resto + "</div>";
  }
  __name(renderCuotasProximasBanner, "renderCuotasProximasBanner");
  function openSalarySuggestionSheet(lastId) {
    const last = getTx(lastId);
    const ym = periodoDe(todayISO(), "sueldo");
    const mesNombre = (MONTH_LABEL[ym] || monthLabelFor(ym) || "").split(" ")[0] || "";
    openNewTxSheet("ingreso");
    state.draftTx.comercio = mesNombre ? "Sueldo " + mesNombre : "Sueldo";
    state.draftTx.monto = last ? last.monto : 0;
    state.draftTx.medio = last ? last.medio : state.draftTx.medio;
    state.draftTx.recurrencia = "mensual";
    state.draftTx.categorias = [{ cat: "sueldo", monto: last ? last.monto : 0 }];
    renderSheet();
  }
  __name(openSalarySuggestionSheet, "openSalarySuggestionSheet");

  // src/events.ts
  var phone = document.getElementById("phone");
  function navigateBack() {
    const frame = navPeek();
    if (!frame) return false;
    if (frame.type === "sheet") {
      closeSheet();
      renderSheet();
      return true;
    }
    if (frame.type === "menu-section") {
      navPop();
      state.menuSection = null;
      state.editingCategoryId = null;
      state.editingPaymentMethodId = null;
      renderMenuView();
      return true;
    }
    if (frame.type === "group-detail") {
      navPop();
      state.openGroupId = null;
      state.addingParticipant = false;
      renderGroupsView();
      return true;
    }
    if (frame.type === "cartola-abierta") {
      navPop();
      limpiarCartolaAbierta();
      renderMenuView();
      return true;
    }
    return false;
  }
  __name(navigateBack, "navigateBack");
  function limpiarCartolaAbierta() {
    navPopIfTop("cartola-abierta");
    const R = state.reconciliar;
    R.archivo = null;
    R.tipo = null;
    R.movimientos = [];
    R.pagosTarjeta = null;
    R.error = null;
    R.errorPassword = null;
    R.cargando = false;
    R.usandoId = null;
    R.passwordDraft = "";
    R.archivoBuffer = null;
    R.archivoNombrePendiente = null;
    R.eliminarSeleccionados = [];
  }
  __name(limpiarCartolaAbierta, "limpiarCartolaAbierta");
  function resetTabToDefault(tab) {
    if (tab === "menu") {
      navClearType("menu-section");
      state.menuSection = null;
      state.editingCategoryId = null;
      state.editingPaymentMethodId = null;
    } else if (tab === "grupos") {
      navClearType("group-detail");
      state.openGroupId = null;
      state.addingParticipant = false;
    }
    render();
    const scrollEl = document.getElementById("view-root");
    if (scrollEl) scrollEl.scrollTop = 0;
  }
  __name(resetTabToDefault, "resetTabToDefault");
  function capturePeekHTML(frame) {
    const root = document.getElementById("view-root");
    if (!root) return null;
    if (frame.type === "menu-section") {
      const saved = state.menuSection;
      state.menuSection = null;
      renderMenuView();
      const html = root.innerHTML;
      state.menuSection = saved;
      renderMenuView();
      return html;
    }
    if (frame.type === "cartola-abierta") {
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
  __name(capturePeekHTML, "capturePeekHTML");
  phone.addEventListener("click", function(e) {
    const authTabBtn = e.target.closest("[data-auth-tab]");
    if (authTabBtn) {
      switchAuthMode(authTabBtn.getAttribute("data-auth-tab"));
      return;
    }
    const authLogoutBtn = e.target.closest("[data-auth-logout]");
    if (authLogoutBtn) {
      handleLogout();
      return;
    }
    const copyTextBtn = e.target.closest("[data-copy-text]");
    if (copyTextBtn) {
      const txt = copyTextBtn.getAttribute("data-copy-text");
      if (txt && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function() {
          toast("Copiado");
        }).catch(function() {
          toast("No se pudo copiar");
        });
      }
      return;
    }
    const reloadEmailImportBtn = e.target.closest("[data-reload-email-import]");
    if (reloadEmailImportBtn) {
      state.emailImportLoaded = false;
      state.emailImportError = null;
      state.emailImportLoading = true;
      renderMenuView();
      loadEmailImportScreen();
      return;
    }
    const askDeleteTxBtn = e.target.closest("[data-ask-delete-tx]");
    if (askDeleteTxBtn) {
      state.confirmDeleteTxId = askDeleteTxBtn.getAttribute("data-ask-delete-tx");
      renderSheet();
      return;
    }
    const cancelDeleteTxBtn = e.target.closest("[data-cancel-delete-tx]");
    if (cancelDeleteTxBtn) {
      state.confirmDeleteTxId = null;
      if (state.deleteSheet) {
        closeSheet();
      }
      state.swipedTxId = null;
      renderSheet();
      renderIfListVisible();
      return;
    }
    const confirmDeleteTxBtn = e.target.closest("[data-confirm-delete-tx]");
    if (confirmDeleteTxBtn) {
      const delId = confirmDeleteTxBtn.getAttribute("data-confirm-delete-tx");
      const txAEliminar = getTx(delId);
      if (txAEliminar && txAEliminar.tipo === "inversion" && txAEliminar.categorias[0]) {
        bumpPlatformValueForContribution(platformIdForInvestmentCat(txAEliminar.categorias[0].cat), -txAEliminar.monto);
      }
      setTransactions(TRANSACTIONS.filter(function(t) {
        return t.id !== delId;
      }));
      state.confirmDeleteTxId = null;
      state.swipedTxId = null;
      closeSheet();
      render();
      toast("Transacci\xF3n eliminada");
      return;
    }
    if (suppressNextSubtabClick) {
      setSuppressNextSubtabClick(false);
      return;
    }
    const fabBtn = e.target.closest("#fab-add");
    if (fabBtn) {
      openNewTxSheet();
      return;
    }
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      const tappedTab = tabBtn.getAttribute("data-tab");
      if (tappedTab === state.tab) {
        resetTabToDefault(tappedTab);
        return;
      }
      if (state.tab === "menu" && state.menuSection === "reconciliar") limpiarCartolaAbierta();
      state.tab = tappedTab;
      render();
      if (state.tab === "transacciones") absorbImportedRows();
      return;
    }
    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      state.filter = filterBtn.getAttribute("data-filter");
      render();
      return;
    }
    const drillEntradas = e.target.closest("[data-drill-entradas]");
    if (drillEntradas) {
      state.categoryFilter = null;
      state.categoryFilterMonth = drillEntradas.getAttribute("data-drill-entradas");
      state.filter = "entradas";
      state.tab = "transacciones";
      render();
      return;
    }
    const drillAporte = e.target.closest("[data-drill-aporte-anio]");
    if (drillAporte) {
      state.categoryFilter = FILTRO_APORTE_FIJO;
      state.categoryFilterMonth = drillAporte.getAttribute("data-drill-aporte-anio");
      state.filter = "todas";
      state.tab = "transacciones";
      render();
      return;
    }
    const dismissSueldo = e.target.closest("[data-dismiss-salary-suggestion]");
    if (dismissSueldo) {
      state.salaryBannerDismissedMonth = periodoDe(todayISO(), "sueldo");
      renderTransactionsView();
      return;
    }
    const confirmSueldo = e.target.closest("[data-confirm-salary-suggestion]");
    if (confirmSueldo) {
      openSalarySuggestionSheet(confirmSueldo.getAttribute("data-confirm-salary-suggestion"));
      return;
    }
    const clearCat = e.target.closest("[data-clear-catfilter]");
    if (clearCat) {
      state.categoryFilter = null;
      state.categoryFilterMonth = null;
      render();
      return;
    }
    const clearSearch = e.target.closest("[data-clear-search]");
    if (clearSearch) {
      state.searchQuery = "";
      renderTransactionsView();
      return;
    }
    const notaBtn = e.target.closest("[data-nota-cat]");
    if (notaBtn) {
      openNotaCategoria(notaBtn.getAttribute("data-nota-mes"), notaBtn.getAttribute("data-nota-cat"));
      return;
    }
    const notaGuardar = e.target.closest("[data-nota-guardar]");
    if (notaGuardar && state.notaSheet) {
      const ta = document.querySelector("[data-nota-texto]");
      setNotaCategoria(state.notaSheet.mes, state.notaSheet.catId, ta ? ta.value : "");
      const habia = !!(ta && ta.value.trim());
      closeSheet();
      render();
      toast(habia ? "Nota guardada" : "Nota borrada");
      return;
    }
    const notaBorrar = e.target.closest("[data-nota-borrar]");
    if (notaBorrar && state.notaSheet) {
      setNotaCategoria(state.notaSheet.mes, state.notaSheet.catId, "");
      closeSheet();
      render();
      toast("Nota borrada");
      return;
    }
    const openFiltersBtn = e.target.closest("[data-open-filters]");
    if (openFiltersBtn) {
      openFilterSheet();
      return;
    }
    const toggleFilterCat = e.target.closest("[data-toggle-filter-cat]");
    if (toggleFilterCat) {
      const cid = toggleFilterCat.getAttribute("data-toggle-filter-cat");
      const arr = state.advFilters.cats;
      const i = arr.indexOf(cid);
      if (i >= 0) arr.splice(i, 1);
      else arr.push(cid);
      renderSheet();
      return;
    }
    const toggleFilterMedio = e.target.closest("[data-toggle-filter-medio]");
    if (toggleFilterMedio) {
      const mid = toggleFilterMedio.getAttribute("data-toggle-filter-medio");
      const arr = state.advFilters.medios;
      const i = arr.indexOf(mid);
      if (i >= 0) arr.splice(i, 1);
      else arr.push(mid);
      renderSheet();
      return;
    }
    const toggleFilterGrupo = e.target.closest("[data-toggle-filter-grupo]");
    if (toggleFilterGrupo) {
      const gid = toggleFilterGrupo.getAttribute("data-toggle-filter-grupo");
      const arr = state.advFilters.grupos;
      const i = arr.indexOf(gid);
      if (i >= 0) arr.splice(i, 1);
      else arr.push(gid);
      renderSheet();
      return;
    }
    const clearAdv = e.target.closest("[data-clear-advfilters]");
    if (clearAdv) {
      state.advFilters = { cats: [], medios: [], grupos: [], dateFrom: "", dateTo: "" };
      renderSheet();
      return;
    }
    const applyAdv = e.target.closest("[data-apply-advfilters]");
    if (applyAdv) {
      closeSheet();
      renderTransactionsView();
      return;
    }
    const subBtn = e.target.closest("[data-summary-sub]");
    if (subBtn) {
      state.summarySub = subBtn.getAttribute("data-summary-sub");
      renderSummaryView();
      return;
    }
    const monthNav = e.target.closest("[data-month-nav]");
    if (monthNav && !monthNav.disabled) {
      const d = parseInt(monthNav.getAttribute("data-month-nav"), 10);
      state.monthIndex = Math.max(0, Math.min(MONTHS.length - 1, state.monthIndex + d));
      renderSummarySubContent();
      return;
    }
    const otrosArc = e.target.closest('[data-cat="otros"]');
    if (otrosArc) {
      const ids = (otrosArc.getAttribute("data-otros-ids") || "").split(",").filter(Boolean);
      const card = otrosArc.closest(".donut-card");
      (card || document).querySelectorAll(".legend-row-otros").forEach(function(row) {
        if (ids.includes(row.getAttribute("data-cat"))) row.classList.add("legend-otros-flash");
      });
      setTimeout(function() {
        (card || document).querySelectorAll(".legend-otros-flash").forEach(function(row) {
          row.classList.remove("legend-otros-flash");
        });
      }, 1200);
      return;
    }
    const legendRow = e.target.closest("[data-cat]");
    if (legendRow && (legendRow.classList.contains("legend-row") || legendRow.classList.contains("arc-seg"))) {
      const cid = legendRow.getAttribute("data-cat");
      state.categoryFilter = cid;
      const donutCard = legendRow.closest("[data-periodo]");
      state.categoryFilterMonth = donutCard ? donutCard.getAttribute("data-periodo") : MONTHS[state.monthIndex];
      state.filter = "todas";
      state.tab = "transacciones";
      render();
      return;
    }
    const txItem = e.target.closest("[data-tx]");
    if (txItem && txItem.classList.contains("tx-item")) {
      if (suppressRowSwipeClick) {
        suppressRowSwipeClick = false;
        return;
      }
      if (state.swipedTxId === txItem.getAttribute("data-tx")) {
        state.swipedTxId = null;
        renderIfListVisible();
        return;
      }
      state.swipedTxId = null;
      openSheet(txItem.getAttribute("data-tx"));
      return;
    }
    if (e.target.closest("#sheet-close-btn") || e.target === overlayEl() || e.target.closest("[data-close-sheet-done]")) {
      closeSheet();
      return;
    }
    const editarTCTx = e.target.closest("[data-editar-tc-tx]");
    if (editarTCTx) {
      state.editandoTCTx = editarTCTx.getAttribute("data-editar-tc-tx");
      renderSheet();
      setTimeout(function() {
        const el = document.querySelector("[data-tx-tipocambio]");
        if (el) {
          el.focus();
          el.select();
        }
      }, 50);
      return;
    }
    const editarTC = e.target.closest("[data-editar-tipocambio]");
    if (editarTC && state.draftTx) {
      state.draftTx.editandoTipoCambio = true;
      renderSheet();
      setTimeout(function() {
        const el = document.querySelector("[data-draft-tipocambio]");
        if (el) {
          el.focus();
          el.select();
        }
      }, 50);
      return;
    }
    const monedaBtn = e.target.closest("[data-draft-moneda]");
    if (monedaBtn && state.draftTx) {
      const nueva = monedaBtn.getAttribute("data-draft-moneda");
      if (nueva !== state.draftTx.moneda) {
        state.draftTx.moneda = nueva;
        state.draftTx.monto = 0;
        state.draftTx.montoOriginal = 0;
        state.draftTx.tipoCambio = null;
        state.draftTx.editandoTipoCambio = false;
        if (state.draftTx.categorias[0]) state.draftTx.categorias[0].monto = 0;
        if (nueva === "USD") pedirTipoCambio();
        renderSheet();
      }
      return;
    }
    const segBtn = e.target.closest("[data-seg-val]");
    if (segBtn && !segBtn.disabled) {
      const group = segBtn.closest("[data-seg]").getAttribute("data-seg");
      const val = segBtn.getAttribute("data-seg-val");
      if (group === "draft-tipo" && state.draftTx) {
        state.draftTx.tipo = val;
        state.draftTx.categorias = [];
        renderSheet();
        return;
      }
      if (group === "draft-recurrencia" && state.draftTx) {
        state.draftTx.recurrencia = val;
        renderSheet();
        return;
      }
      if (group === "meta-plazo") {
        state.goalDraft.plazo = val;
        renderInvestmentsView();
        return;
      }
      if (group === "platform-plazo") {
        state.platformDraft.plazo = val;
        renderInvestmentsView();
        return;
      }
      if (group === "balance-periodo") {
        state.balancePeriodo = val;
        renderBalanceView();
        return;
      }
      if (group === "newplatform-plazo") {
        state.newPlatformDraft.plazo = val;
        renderInvestmentsView();
        return;
      }
      if (group === "cat-draft-tipo") {
        state.catDraft.tipo = val;
        if (!state.catDraft.colorHueTouched) state.catDraft.colorHue = nextCategoryHue(CATEGORIES, val);
        renderMenuView();
        return;
      }
      if (group === "division-tipo" && state.shareDraft) {
        const d = state.shareDraft;
        const tipoAnterior = d.divisionTipo;
        d.divisionTipo = val;
        const t2 = currentEditableTx();
        if (t2) {
          if (val === "iguales") {
            d.participantesIncluidos.forEach((id) => {
              delete d.customValues[id];
            });
          } else {
            const base = computeShareAmounts(t2.monto, { ...d, divisionTipo: tipoAnterior });
            d.participantesIncluidos.forEach((id) => {
              d.customValues[id] = val === "pct" ? String(t2.monto ? Math.round((base[id] || 0) / t2.monto * 1e3) / 10 : 0) : String(base[id] || 0);
            });
          }
        }
        renderSheet();
        return;
      }
      const t = getTx(state.openTxId);
      if (t) {
        if (group === "tipo" && t.tipo !== val) {
          if (t.tipo === "inversion" && t.categorias[0]) {
            bumpPlatformValueForContribution(platformIdForInvestmentCat(t.categorias[0].cat), -t.monto);
          }
          t.tipo = val;
          t.categorias = [];
        }
        if (group === "recurrencia") t.recurrencia = val;
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const toggleCatEdit = e.target.closest("[data-toggle-catedit]");
    if (toggleCatEdit) {
      const id = toggleCatEdit.getAttribute("data-toggle-catedit");
      state.categoryEditMode[id] = true;
      renderSheet();
      return;
    }
    const cancelCatEdit = e.target.closest("[data-cancel-catedit]");
    if (cancelCatEdit) {
      const id = cancelCatEdit.getAttribute("data-cancel-catedit");
      state.categoryEditMode[id] = false;
      renderSheet();
      return;
    }
    const toggleCuotas = e.target.closest("[data-toggle-installments]");
    if (toggleCuotas) {
      const t = getTx(toggleCuotas.getAttribute("data-toggle-installments"));
      if (t) {
        if (t.cuotas) {
          applyCuotaMonto(t, t.cuotas.montoTotal);
          delete t.cuotas;
        } else {
          const montoTotal = t.monto;
          t.cuotas = { total: 2, montoTotal };
          applyCuotaMonto(t, Math.round(montoTotal / 2));
        }
        regenerateInstallmentsFor(t.id);
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const cuotasStep = e.target.closest("[data-installments-step]");
    if (cuotasStep) {
      const t = getTx(cuotasStep.getAttribute("data-tx"));
      if (t && t.cuotas) {
        const delta = parseInt(cuotasStep.getAttribute("data-installments-step"), 10);
        t.cuotas.total = Math.max(2, Math.min(24, t.cuotas.total + delta));
        applyCuotaMonto(t, Math.round(t.cuotas.montoTotal / t.cuotas.total));
        regenerateInstallmentsFor(t.id);
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const paidBtn = e.target.closest("[data-toggle-paid]");
    if (paidBtn) {
      const t = currentEditableTx();
      const idx = parseInt(paidBtn.getAttribute("data-toggle-paid"), 10);
      if (t && t.porCobrar[idx]) {
        t.porCobrar[idx].pagado = !t.porCobrar[idx].pagado;
        if (allCollected(t)) toast("\xA1Ya te pagaron todo!");
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const saveDraftBtn = e.target.closest("[data-save-draft]");
    if (saveDraftBtn && !saveDraftBtn.disabled) {
      const grupoIdOrigen = state.createExpenseFromGroupId;
      const tx = saveDraftTx();
      if (tx && grupoIdOrigen) {
        state.createExpenseFromGroupId = null;
        state.shareDraft = defaultShareDraft(tx.id, grupoIdOrigen);
        renderSheet();
        toast("Transacci\xF3n agregada \u2014 completa el reparto abajo");
      }
      return;
    }
    const cancelNewMedio = e.target.closest("[data-cancel-new-payment-method]");
    if (cancelNewMedio) {
      state.addingPaymentMethod = false;
      renderSheet();
      return;
    }
    const saveNewMedio = e.target.closest("[data-save-new-payment-method]");
    if (saveNewMedio && !saveNewMedio.disabled) {
      const nombre = state.newPaymentMethodDraft.nombre.trim();
      if (nombre && state.draftTx) {
        setPaymentMethodIdCounter(paymentMethodIdCounter + 1);
        const key = "custom_" + paymentMethodIdCounter;
        const ultimos4 = state.newPaymentMethodDraft.ultimos4.trim();
        PAYMENT_METHODS[key] = { nombre, corto: ultimos4 ? "\u2022\u2022\u2022\u2022 " + ultimos4 : nombre, icon: "card" };
        state.draftTx.medio = key;
        state.addingPaymentMethod = false;
        state.newPaymentMethodDraft = { nombre: "", ultimos4: "" };
        toast("Tarjeta agregada: " + nombre);
        renderSheet();
      }
      return;
    }
    const editBudgetBtn = e.target.closest("[data-edit-budget]");
    if (editBudgetBtn) {
      const catId = editBudgetBtn.getAttribute("data-edit-budget");
      const cfg = BUDGETS[catId];
      state.editingBudgetCat = catId;
      state.confirmDeleteBudgetCatId = null;
      state.budgetDraft = cfg ? { meta: String(cfg.meta), alertas: Object.assign({}, cfg.alertas) } : { meta: "", alertas: { 80: true, 90: true, 100: true } };
      renderBudgetView();
      return;
    }
    const cancelBudgetEdit = e.target.closest("[data-cancel-budget-edit]");
    if (cancelBudgetEdit) {
      state.editingBudgetCat = null;
      state.confirmDeleteBudgetCatId = null;
      renderBudgetView();
      return;
    }
    const toggleAlert = e.target.closest("[data-toggle-alert]");
    if (toggleAlert) {
      const t = toggleAlert.getAttribute("data-toggle-alert");
      state.budgetDraft.alertas[t] = !state.budgetDraft.alertas[t];
      renderBudgetView();
      return;
    }
    const saveBudget = e.target.closest("[data-save-budget]");
    if (saveBudget) {
      const catId = saveBudget.getAttribute("data-save-budget");
      const meta = safeEvalExpr(state.budgetDraft.meta);
      if (meta !== null && meta > 0) {
        BUDGETS[catId] = { meta: Math.round(meta), alertas: Object.assign({}, state.budgetDraft.alertas) };
        state.editingBudgetCat = null;
        toast("Presupuesto guardado: " + catInfo(catId).nombre);
        renderBudgetView();
      } else {
        toast("Pon una meta mensual v\xE1lida");
      }
      return;
    }
    const askDeleteBudgetBtn = e.target.closest("[data-ask-delete-budget]");
    if (askDeleteBudgetBtn) {
      state.confirmDeleteBudgetCatId = askDeleteBudgetBtn.getAttribute("data-ask-delete-budget");
      renderBudgetView();
      return;
    }
    const cancelDeleteBudgetBtn = e.target.closest("[data-cancel-delete-budget]");
    if (cancelDeleteBudgetBtn) {
      state.confirmDeleteBudgetCatId = null;
      renderBudgetView();
      return;
    }
    const deleteBudget = e.target.closest("[data-confirm-delete-budget]");
    if (deleteBudget) {
      const catId = deleteBudget.getAttribute("data-confirm-delete-budget");
      delete BUDGETS[catId];
      state.editingBudgetCat = null;
      state.confirmDeleteBudgetCatId = null;
      toast("Presupuesto eliminado");
      renderBudgetView();
      return;
    }
    const budgetVerMas = e.target.closest("[data-budget-see-more]");
    if (budgetVerMas) {
      const catId = budgetVerMas.getAttribute("data-budget-see-more");
      state.categoryFilter = catId;
      state.categoryFilterMonth = MONTHS[state.monthIndex];
      state.filter = "todas";
      state.tab = "transacciones";
      render();
      return;
    }
    const editBudgetTotal = e.target.closest("[data-edit-budget-total]");
    if (editBudgetTotal) {
      state.editingBudgetTotal = true;
      state.budgetTotalDraft = String(monthlyBudgetTotal);
      renderBudgetView();
      return;
    }
    const cancelBudgetTotal = e.target.closest("[data-cancel-budget-total]");
    if (cancelBudgetTotal) {
      state.editingBudgetTotal = false;
      renderBudgetView();
      return;
    }
    const saveBudgetTotal = e.target.closest("[data-save-budget-total]");
    if (saveBudgetTotal) {
      const v = safeEvalExpr(state.budgetTotalDraft);
      if (v !== null && v > 0) {
        setMonthlyBudgetTotal(Math.round(v));
        state.editingBudgetTotal = false;
        toast("Presupuesto total actualizado");
        renderBudgetView();
      } else {
        toast("Pon un presupuesto total v\xE1lido");
      }
      return;
    }
    const editMetasGasto = e.target.closest("[data-edit-spending-goals]");
    if (editMetasGasto) {
      state.editingSpendingGoals = true;
      state.spendingGoalsDraft = { fijo: String(SPENDING_GOAL_PCT.fijo), variable: String(SPENDING_GOAL_PCT.variable) };
      renderBudgetView();
      return;
    }
    const cancelMetasGasto = e.target.closest("[data-cancel-spending-goals]");
    if (cancelMetasGasto) {
      state.editingSpendingGoals = false;
      renderBudgetView();
      return;
    }
    const saveMetasGasto = e.target.closest("[data-save-spending-goals]");
    if (saveMetasGasto) {
      const fijo = safeEvalExpr(state.spendingGoalsDraft.fijo);
      const variable = safeEvalExpr(state.spendingGoalsDraft.variable);
      if (fijo !== null && fijo >= 0 && variable !== null && variable >= 0) {
        SPENDING_GOAL_PCT.fijo = Math.round(fijo);
        SPENDING_GOAL_PCT.variable = Math.round(variable);
        state.editingSpendingGoals = false;
        toast("Metas actualizadas");
        renderBudgetView();
      } else {
        toast("Pon valores v\xE1lidos para Fijo y Variable");
      }
      return;
    }
    const editDatosTransferencia = e.target.closest("[data-edit-transfer-info]");
    if (editDatosTransferencia) {
      state.editingTransferInfo = true;
      state.transferInfoDraft = Object.assign({}, TRANSFER_INFO);
      renderMenuView();
      return;
    }
    const cancelDatosTransferencia = e.target.closest("[data-cancel-transfer-info]");
    if (cancelDatosTransferencia) {
      state.editingTransferInfo = false;
      renderMenuView();
      return;
    }
    const saveDatosTransferencia = e.target.closest("[data-save-transfer-info]");
    if (saveDatosTransferencia) {
      setTransferInfo(Object.assign({}, state.transferInfoDraft));
      Object.keys(TRANSFER_INFO).forEach((k) => {
        TRANSFER_INFO[k] = (TRANSFER_INFO[k] || "").trim();
      });
      state.editingTransferInfo = false;
      toast("Datos de transferencia guardados");
      renderMenuView();
      return;
    }
    const copyChargeBtn = e.target.closest("[data-copy-charge]");
    if (copyChargeBtn) {
      const t = currentEditableTx();
      const txt = t ? buildChargeWhatsAppText(t) : null;
      if (!txt) {
        toast("No hay cobros pendientes para copiar");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function() {
          toast(transferInfoComplete() ? "Copiado \u2014 listo para pegar en WhatsApp" : "Copiado \u2014 agrega tus datos de transferencia en Men\xFA > Mi cuenta para incluirlos");
        }).catch(function() {
          toast("No se pudo copiar");
        });
      } else {
        toast("No se pudo copiar");
      }
      return;
    }
    const evoMonthGroup = e.target.closest("[data-evo-month]");
    if (evoMonthGroup) {
      state.evolutionSelectedMonth = evoMonthGroup.getAttribute("data-evo-month");
      renderEvolutionView();
      return;
    }
    const editGoalBtn = e.target.closest("[data-edit-goal]");
    if (editGoalBtn) {
      const id = editGoalBtn.getAttribute("data-edit-goal");
      const meta = INVESTMENT_GOALS.find((m) => m.id === id);
      state.editingGoalId = id;
      state.confirmDeleteGoalId = null;
      state.goalDraft = meta ? { nombre: meta.nombre, montoObjetivo: meta.montoObjetivo != null ? String(meta.montoObjetivo) : "", aporteMensualMeta: meta.aporteMensualMeta != null ? String(meta.aporteMensualMeta) : "", aportadoInicial: String(meta.startingAmount || 0), mesInicio: meta.startMonth || periodoActual(), plazo: meta.plazo || "", comision: meta.comision != null ? String(meta.comision) : "" } : { nombre: "", montoObjetivo: "", aporteMensualMeta: "", aportadoInicial: "", mesInicio: periodoActual(), plazo: "", comision: "" };
      renderInvestmentsView();
      return;
    }
    const addGoalBtn = e.target.closest("[data-add-goal]");
    if (addGoalBtn) {
      const addGoalPlatformId = addGoalBtn.getAttribute("data-add-goal");
      if (PLATFORM_DATA[addGoalPlatformId] && PLATFORM_DATA[addGoalPlatformId].sinValuacion) return;
      state.editingGoalId = "nueva";
      state.addGoalPlatformId = addGoalPlatformId;
      state.goalDraft = { nombre: "", montoObjetivo: "", aporteMensualMeta: "", aportadoInicial: "", mesInicio: periodoActual(), plazo: "", comision: "" };
      renderInvestmentsView();
      return;
    }
    const cancelMetaEdit = e.target.closest("[data-cancel-goal-edit]");
    if (cancelMetaEdit) {
      state.editingGoalId = null;
      state.addGoalPlatformId = null;
      state.confirmDeleteGoalId = null;
      renderInvestmentsView();
      return;
    }
    const saveGoalBtn = e.target.closest("[data-save-goal]");
    if (saveGoalBtn) {
      const id = saveGoalBtn.getAttribute("data-save-goal");
      const nombre = state.goalDraft.nombre.trim();
      const objetivoRaw = state.goalDraft.montoObjetivo.trim();
      const objetivoVal = objetivoRaw === "" ? null : safeEvalExpr(objetivoRaw);
      const objetivoValido = objetivoRaw === "" || objetivoVal !== null && objetivoVal > 0;
      const aporteRaw = state.goalDraft.aporteMensualMeta.trim();
      const aporteVal = aporteRaw === "" ? null : safeEvalExpr(aporteRaw);
      const aporteValido = aporteRaw === "" || aporteVal !== null && aporteVal >= 0;
      const comisionRaw = state.goalDraft.comision.trim();
      const comisionVal = comisionRaw === "" ? null : safeEvalExpr(comisionRaw);
      const comisionFinal = comisionRaw !== "" && comisionVal !== null ? comisionVal : null;
      const aportadoInicialRaw = state.goalDraft.aportadoInicial.trim();
      const aportadoInicialVal = aportadoInicialRaw === "" ? 0 : safeEvalExpr(aportadoInicialRaw);
      const startingAmount = aportadoInicialVal !== null && aportadoInicialVal >= 0 ? Math.round(aportadoInicialVal) : 0;
      const mesInicioRaw = (state.goalDraft.mesInicio || "").trim();
      const startMonth = /^\d{4}-\d{2}$/.test(mesInicioRaw) ? mesInicioRaw : periodoActual();
      if (nombre && objetivoValido && aporteValido) {
        const montoObjetivo = objetivoRaw !== "" && objetivoVal !== null ? Math.round(objetivoVal) : void 0;
        const aporteMensualMeta = aporteRaw !== "" && aporteVal !== null ? Math.round(aporteVal) : void 0;
        if (id === "nueva") {
          setGoalIdCounter(goalIdCounter + 1);
          const newId = "m" + goalIdCounter;
          INVESTMENT_GOALS.push({ id: newId, nombre, montoObjetivo, aporteMensualMeta, plataformaId: state.addGoalPlatformId, plazo: state.goalDraft.plazo || null, comision: comisionFinal, startMonth, startingAmount, checks: {} });
          toast("Meta creada: " + nombre);
        } else {
          const meta = INVESTMENT_GOALS.find((m) => m.id === id);
          if (meta) {
            meta.nombre = nombre;
            meta.montoObjetivo = montoObjetivo;
            meta.aporteMensualMeta = aporteMensualMeta;
            meta.plazo = state.goalDraft.plazo || null;
            meta.comision = comisionFinal;
            meta.startMonth = startMonth;
            meta.startingAmount = startingAmount;
          }
          toast("Meta actualizada");
        }
        state.editingGoalId = null;
        state.addGoalPlatformId = null;
        renderInvestmentsView();
      } else {
        toast("Completa el nombre y, si escribiste objetivo o aporte, que sean montos v\xE1lidos");
      }
      return;
    }
    const askDeleteGoalBtn = e.target.closest("[data-ask-delete-goal]");
    if (askDeleteGoalBtn) {
      state.confirmDeleteGoalId = askDeleteGoalBtn.getAttribute("data-ask-delete-goal");
      renderInvestmentsView();
      return;
    }
    const cancelDeleteGoalBtn = e.target.closest("[data-cancel-delete-goal]");
    if (cancelDeleteGoalBtn) {
      state.confirmDeleteGoalId = null;
      renderInvestmentsView();
      return;
    }
    const deleteGoalBtn = e.target.closest("[data-confirm-delete-goal]");
    if (deleteGoalBtn) {
      const id = deleteGoalBtn.getAttribute("data-confirm-delete-goal");
      setInvestmentGoals(INVESTMENT_GOALS.filter((m) => m.id !== id));
      state.editingGoalId = null;
      state.confirmDeleteGoalId = null;
      toast("Meta eliminada");
      renderInvestmentsView();
      return;
    }
    const gotoCreateGoalBtn = e.target.closest("[data-goto-create-goal]");
    if (gotoCreateGoalBtn) {
      const platId = gotoCreateGoalBtn.getAttribute("data-goto-create-goal") || goalCapablePlatformIds()[0] || platformIds().find((id) => !PLATFORM_DATA[id].sinValuacion);
      closeSheet();
      state.tab = "resumen";
      state.summarySub = "inversiones";
      if (platId) {
        state.openPlatformId = platId;
        state.editingGoalId = "nueva";
        state.addGoalPlatformId = platId;
        state.goalDraft = { nombre: "", montoObjetivo: "", aporteMensualMeta: "", aportadoInicial: "", mesInicio: periodoActual(), plazo: "", comision: "" };
        toast("Crea tu meta y vuelve a clasificar esta transacci\xF3n");
      } else {
        toast("Primero agrega una plataforma de inversi\xF3n");
      }
      render();
      return;
    }
    const toggleMetaCheck = e.target.closest("[data-toggle-goal-check]");
    if (toggleMetaCheck) {
      const id = toggleMetaCheck.getAttribute("data-toggle-goal-check");
      const mk = toggleMetaCheck.getAttribute("data-toggle-goal-month");
      const meta = INVESTMENT_GOALS.find((m) => m.id === id);
      if (meta) {
        meta.checks[mk] = !meta.checks[mk];
        renderInvestmentsView();
      }
      return;
    }
    const toggleMetaTotalCheck = e.target.closest("[data-toggle-goal-total-check]");
    if (toggleMetaTotalCheck) {
      const mk = toggleMetaTotalCheck.getAttribute("data-toggle-goal-total-check");
      TOTAL_GOAL_CHECKS[mk] = !TOTAL_GOAL_CHECKS[mk];
      renderInvestmentsView();
      return;
    }
    const togglePlatformBtn = e.target.closest("[data-toggle-platform]");
    if (togglePlatformBtn) {
      const id = togglePlatformBtn.getAttribute("data-toggle-platform");
      state.openPlatformId = state.openPlatformId === id ? null : id;
      renderInvestmentsView();
      return;
    }
    const editPlatformBtn = e.target.closest("[data-edit-platform]");
    if (editPlatformBtn) {
      const id = editPlatformBtn.getAttribute("data-edit-platform");
      state.editingPlatformId = id;
      state.confirmDeletePlatformId = null;
      state.confirmArchivePlatformId = null;
      state.platformDraft = {
        valor: String(platformCurrentValue(id)),
        tasaAnual: PLATFORM_DATA[id].tasaAnual != null ? String(PLATFORM_DATA[id].tasaAnual) : "",
        comision: PLATFORM_DATA[id].comision != null ? String(PLATFORM_DATA[id].comision) : "",
        plazo: PLATFORM_DATA[id].plazo || ""
      };
      renderInvestmentsView();
      return;
    }
    const cancelPlatformEdit = e.target.closest("[data-cancel-platform-edit]");
    if (cancelPlatformEdit) {
      state.editingPlatformId = null;
      state.confirmDeletePlatformId = null;
      state.confirmArchivePlatformId = null;
      renderInvestmentsView();
      return;
    }
    const savePlatformBtn = e.target.closest("[data-save-platform]");
    if (savePlatformBtn) {
      const id = savePlatformBtn.getAttribute("data-save-platform");
      const valor = safeEvalExpr(state.platformDraft.valor);
      const tasaRaw = state.platformDraft.tasaAnual.trim();
      const tasa = tasaRaw === "" ? null : safeEvalExpr(tasaRaw);
      const comisionRaw = state.platformDraft.comision.trim();
      const comisionVal = comisionRaw === "" ? null : safeEvalExpr(comisionRaw);
      if (valor !== null && valor >= 0) {
        const mesActual = periodoActual();
        PLATFORM_DATA[id].valorHistorial[mesActual] = Math.round(valor);
        PLATFORM_DATA[id].fechaActualizacion = todayISO();
        PLATFORM_DATA[id].tasaAnual = tasaRaw !== "" && tasa !== null ? tasa : null;
        PLATFORM_DATA[id].comision = comisionRaw !== "" && comisionVal !== null ? comisionVal : null;
        PLATFORM_DATA[id].plazo = state.platformDraft.plazo || null;
        state.editingPlatformId = null;
        toast("Valor actualizado: " + catInfo(id).nombre);
        renderInvestmentsView();
      } else {
        toast("Pon un valor v\xE1lido");
      }
      return;
    }
    const deletePlatformBtn = e.target.closest("[data-delete-platform]");
    if (deletePlatformBtn) {
      const id = deletePlatformBtn.getAttribute("data-delete-platform");
      if (isCategoryInUse(id) || isCategoryInUse(generalCatIdFor(id))) {
        toast("No puedes eliminar una plataforma con transacciones");
        return;
      }
      if (goalsForPlatform(id).length > 0) {
        toast("Elimina primero sus metas");
        return;
      }
      state.confirmDeletePlatformId = id;
      renderInvestmentsView();
      return;
    }
    const cancelDeletePlatformBtn = e.target.closest("[data-cancel-delete-platform]");
    if (cancelDeletePlatformBtn) {
      state.confirmDeletePlatformId = null;
      renderInvestmentsView();
      return;
    }
    const confirmDeletePlatformBtn = e.target.closest("[data-confirm-delete-platform]");
    if (confirmDeletePlatformBtn) {
      const id = confirmDeletePlatformBtn.getAttribute("data-confirm-delete-platform");
      if (isCategoryInUse(id) || isCategoryInUse(generalCatIdFor(id))) {
        toast("No puedes eliminar una plataforma con transacciones");
        return;
      }
      if (goalsForPlatform(id).length > 0) {
        toast("Elimina primero sus metas");
        return;
      }
      const nombre = catInfo(id).nombre;
      delete CATEGORIES[id];
      delete PLATFORM_DATA[id];
      state.editingPlatformId = null;
      state.confirmDeletePlatformId = null;
      toast("Plataforma eliminada: " + nombre);
      renderInvestmentsView();
      return;
    }
    const archivePlatformBtn = e.target.closest("[data-archive-platform]");
    if (archivePlatformBtn) {
      const id = archivePlatformBtn.getAttribute("data-archive-platform");
      if (goalsForPlatform(id).length > 0) {
        toast("Elimina primero sus metas");
        return;
      }
      state.confirmArchivePlatformId = id;
      renderInvestmentsView();
      return;
    }
    const cancelArchivePlatformBtn = e.target.closest("[data-cancel-archive-platform]");
    if (cancelArchivePlatformBtn) {
      state.confirmArchivePlatformId = null;
      renderInvestmentsView();
      return;
    }
    const confirmArchivePlatformBtn = e.target.closest("[data-confirm-archive-platform]");
    if (confirmArchivePlatformBtn) {
      const id = confirmArchivePlatformBtn.getAttribute("data-confirm-archive-platform");
      if (goalsForPlatform(id).length > 0) {
        toast("Elimina primero sus metas");
        return;
      }
      PLATFORM_DATA[id].archivada = true;
      state.editingPlatformId = null;
      state.confirmArchivePlatformId = null;
      toast("Plataforma cerrada: " + catInfo(id).nombre);
      renderInvestmentsView();
      return;
    }
    const reopenPlatformBtn = e.target.closest("[data-reopen-platform]");
    if (reopenPlatformBtn) {
      const id = reopenPlatformBtn.getAttribute("data-reopen-platform");
      PLATFORM_DATA[id].archivada = false;
      toast("Plataforma reabierta: " + catInfo(id).nombre);
      renderInvestmentsView();
      return;
    }
    const addPlatformBtn = e.target.closest("[data-add-platform]");
    if (addPlatformBtn) {
      state.creatingPlatform = true;
      state.newPlatformDraft = { nombre: "", icon: "bank", colorHue: nextCategoryHue(CATEGORIES, "inversion"), colorHueTouched: false, valor: "", plazo: "" };
      renderInvestmentsView();
      return;
    }
    const cancelNewPlatformBtn = e.target.closest("[data-cancel-newplatform]");
    if (cancelNewPlatformBtn) {
      state.creatingPlatform = false;
      renderInvestmentsView();
      return;
    }
    const newPlatformIconBtn = e.target.closest("[data-newplatform-icon]");
    if (newPlatformIconBtn) {
      state.newPlatformDraft.icon = newPlatformIconBtn.getAttribute("data-newplatform-icon");
      renderInvestmentsView();
      return;
    }
    const saveNewPlatformBtn = e.target.closest("[data-save-newplatform]");
    if (saveNewPlatformBtn) {
      const d = state.newPlatformDraft;
      if (!d.nombre.trim()) {
        toast("Ponle un nombre a la plataforma");
        return;
      }
      const valor = d.valor.trim() === "" ? 0 : safeEvalExpr(d.valor);
      if (valor === null || valor < 0) {
        toast("Pon un valor v\xE1lido (o d\xE9jalo en 0)");
        return;
      }
      const id = "plataforma_" + Date.now();
      CATEGORIES[id] = { nombre: d.nombre.trim(), tipo: "inversion", colorHue: d.colorHue, icon: d.icon };
      const valorHistorial = {};
      MONTHS.forEach((m) => {
        valorHistorial[m] = Math.round(valor);
      });
      PLATFORM_DATA[id] = { valorHistorial, fechaActualizacion: todayISO(), tasaAnual: null, comision: null, plazo: d.plazo || null };
      state.creatingPlatform = false;
      toast("Plataforma agregada: " + d.nombre.trim());
      renderInvestmentsView();
      return;
    }
    const platformVerMas = e.target.closest("[data-platform-see-more]");
    if (platformVerMas) {
      const id = platformVerMas.getAttribute("data-platform-see-more");
      state.categoryFilter = id;
      state.categoryFilterMonth = null;
      state.filter = "todas";
      state.tab = "transacciones";
      render();
      return;
    }
    const gotoBalanceAnual = e.target.closest("[data-goto-balance-anual]");
    if (gotoBalanceAnual) {
      state.tab = "resumen";
      state.summarySub = "balance";
      state.balancePeriodo = "a\xF1o";
      render();
      return;
    }
    const lockBtn = e.target.closest("[data-toggle-lock]");
    if (lockBtn) {
      const t = getTx(lockBtn.getAttribute("data-toggle-lock"));
      if (t) {
        if (!t.reglaAuto) {
          applyLockRule(t);
          toast("Regla creada para " + t.comercio);
        } else {
          t.reglaAuto = false;
        }
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const t = currentEditableTx();
      const act = actionBtn.getAttribute("data-action");
      if (t) {
        if (act === "confirmar") {
          if (t.categorias.length === 0) {
            toast("Primero elige una categor\xEDa");
          } else {
            t.estado = "confirmado";
            toast("Marcado como confirmado");
          }
        } else if (act === "porcobrar_persona") {
          const draftAbierto = !!(state.shareDraft && state.shareDraft.txId === t.id && !state.shareDraft.groupId);
          if (hasReceivableType(t, "persona")) {
            t.porCobrar = t.porCobrar.filter((p) => p.tipo !== "persona");
            delete t.pagador;
            delete t.divisionTipo;
            state.shareDraft = null;
            if (t.porCobrar.length === 0) {
              t.estado = t.categorias.length > 0 ? "confirmado" : "pendiente";
              state.splitCollectMode[t.id] = false;
            }
            toast("Se quit\xF3 el cobro pendiente");
          } else if (draftAbierto) {
            state.shareDraft = null;
            if (t.porCobrar.length === 0) {
              t.estado = t.categorias.length > 0 ? "confirmado" : "pendiente";
              state.splitCollectMode[t.id] = false;
            }
            toast("Se cancel\xF3 el reparto");
          } else {
            t.estado = "por_cobrar";
            state.splitCollectMode[t.id] = true;
            state.shareDraft = defaultPersonaSplitDraft(t.id);
            toast("Elige con qui\xE9n divides este gasto");
          }
        } else if (act === "porcobrar_reembolso") {
          if (hasReceivableType(t, "reembolso")) {
            t.porCobrar = t.porCobrar.filter((p) => p.tipo !== "reembolso");
            if (t.porCobrar.length === 0) {
              t.estado = t.categorias.length > 0 ? "confirmado" : "pendiente";
              state.splitCollectMode[t.id] = false;
            }
            toast("Se quit\xF3 el reembolso pendiente");
          } else {
            t.estado = "por_cobrar";
            state.splitCollectMode[t.id] = true;
            t.porCobrar.push({ persona: "", monto: null, pagado: false, tipo: "reembolso", montoRecibido: null, linkedTxId: null });
            toast("Marcado como reembolso pendiente");
          }
        } else if (act === "noesgasto") {
          const etiqueta = t.tipo === "ingreso" ? "no es ingreso" : "no es gasto";
          if (t.estado === "no_es_gasto") {
            t.estado = t.categorias.length > 0 ? "confirmado" : "pendiente";
            toast('Ya no est\xE1 marcado como "' + etiqueta + '"');
          } else {
            t.categorias = [];
            t.estado = "no_es_gasto";
            toast("Marcado como " + etiqueta);
          }
        } else if (act === "naturaleza-ingreso") {
          t.naturalezaEntrada = "ingreso";
          toast("Marcado como ingreso real");
        } else if (act === "naturaleza-capital") {
          t.naturalezaEntrada = "movimiento_capital";
          toast("Marcado como movimiento de capital (no cuenta como ingreso)");
        }
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const toggleCatSplit = e.target.closest("[data-toggle-catsplit]");
    if (toggleCatSplit) {
      const id = toggleCatSplit.getAttribute("data-toggle-catsplit");
      state.splitCategoryMode[id] = true;
      renderSheet();
      return;
    }
    const catUnitBtn = e.target.closest("[data-catunit]");
    if (catUnitBtn) {
      state.splitCategoryUnit[state.openTxId] = catUnitBtn.getAttribute("data-catunit");
      renderSheet();
      return;
    }
    const addCatRow = e.target.closest("[data-add-cat-row]");
    if (addCatRow) {
      const t = getTx(addCatRow.getAttribute("data-add-cat-row"));
      if (t) {
        const usedCats = t.categorias.map((c) => c.cat);
        const pool = Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === t.tipo && !usedCats.includes(k));
        const nextCat = pool[0] || Object.keys(CATEGORIES).find((k) => CATEGORIES[k].tipo === t.tipo);
        t.categorias.push({ cat: nextCat, monto: 0 });
        renderSheet();
      }
      return;
    }
    const rmCatRow = e.target.closest("[data-cat-remove]");
    if (rmCatRow) {
      const t = getTx(state.openTxId);
      const idx = parseInt(rmCatRow.getAttribute("data-cat-remove"), 10);
      if (t && t.categorias.length > 1) {
        const removedMonto = t.categorias[idx].monto;
        t.categorias.splice(idx, 1);
        t.categorias[0].monto += removedMonto;
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const toggleCobroSplit = e.target.closest("[data-toggle-chargesplit]");
    if (toggleCobroSplit) {
      state.splitCollectMode[toggleCobroSplit.getAttribute("data-toggle-chargesplit")] = true;
      renderSheet();
      return;
    }
    const chargeUnitBtn = e.target.closest("[data-chargeunit]");
    if (chargeUnitBtn) {
      const chargeUnitTx = currentEditableTx();
      if (chargeUnitTx) state.splitCollectUnit[chargeUnitTx.id] = chargeUnitBtn.getAttribute("data-chargeunit");
      renderSheet();
      return;
    }
    const chargeSplitOpenBtn = e.target.closest("[data-charge-split-open]");
    if (chargeSplitOpenBtn) {
      const t = currentEditableTx();
      if (t) {
        state.shareDraft = hasReceivableType(t, "persona") ? draftFromExistingSplit(t) : defaultPersonaSplitDraft(t.id);
        state.splitCollectMode[t.id] = true;
        renderSheet();
      }
      return;
    }
    const addReimbursementRow = e.target.closest("[data-add-reimbursement-row]");
    if (addReimbursementRow) {
      const t = currentEditableTx();
      if (t) {
        t.porCobrar.push({ persona: "", monto: null, pagado: false, tipo: "reembolso", montoRecibido: null, linkedTxId: null });
        if (t.estado !== "por_cobrar") {
          t.estado = "por_cobrar";
        }
        state.splitCollectMode[t.id] = true;
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const linkPendingBtn = e.target.closest("[data-link-pending]");
    if (linkPendingBtn) {
      const idx = parseInt(linkPendingBtn.getAttribute("data-link-pending"), 10);
      openLinkFromPending(state.openTxId, idx);
      return;
    }
    const writeOffBtn = e.target.closest("[data-write-off]");
    if (writeOffBtn) {
      const idx = parseInt(writeOffBtn.getAttribute("data-write-off"), 10);
      if (writeOffReceivable(state.openTxId, idx)) {
        toast("Registrada como gasto de este mes");
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const undoWriteOffBtn = e.target.closest("[data-undo-write-off]");
    if (undoWriteOffBtn) {
      const idx = parseInt(undoWriteOffBtn.getAttribute("data-undo-write-off"), 10);
      if (deshacerWriteOff(state.openTxId, idx)) {
        toast("Volvi\xF3 a quedar pendiente de cobro");
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const openLinkIncomeBtn = e.target.closest("[data-open-link-income]");
    if (openLinkIncomeBtn) {
      openLinkFromIncome(openLinkIncomeBtn.getAttribute("data-open-link-income"));
      return;
    }
    const unlinkPendingBtn = e.target.closest("[data-unlink-income]");
    if (unlinkPendingBtn) {
      const ingresoId = unlinkPendingBtn.getAttribute("data-unlink-income");
      const links = receivablesLinkedFrom(ingresoId);
      links.forEach((l) => removeIncomeAssignment(l.expenseTxId, l.idx, ingresoId));
      if (links.length) {
        toast("V\xEDnculo eliminado");
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const unassignBtn = e.target.closest("[data-unassign-income]");
    if (unassignBtn) {
      const [expenseTxId, idxStr, incomeTxId] = unassignBtn.getAttribute("data-unassign-income").split("|");
      if (removeIncomeAssignment(expenseTxId, parseInt(idxStr, 10), incomeTxId)) {
        toast("Asignaci\xF3n quitada");
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const selectIncomeBtn = e.target.closest("[data-select-income]");
    if (selectIncomeBtn && state.linkFlow && state.linkFlow.mode === "fromPendiente") {
      const incomeTxId = selectIncomeBtn.getAttribute("data-select-income");
      const incomeTx = getTx(incomeTxId);
      const gastoTx = getTx(state.linkFlow.expenseTxId);
      const p = gastoTx && gastoTx.porCobrar[state.linkFlow.idx];
      if (incomeTx && p) {
        state.linkFlow.seleccionado = incomeTxId;
        state.linkFlow.montoDraft = String(defaultAssignAmount(p, incomeTx));
        renderSheet();
      }
      return;
    }
    const selectPendingBtn = e.target.closest("[data-select-pending]");
    if (selectPendingBtn && state.linkFlow && state.linkFlow.mode === "fromIngreso") {
      const [expenseTxId, idxStr] = selectPendingBtn.getAttribute("data-select-pending").split("|");
      const idx = parseInt(idxStr, 10);
      const gastoTx = getTx(expenseTxId);
      const p = gastoTx && gastoTx.porCobrar[idx];
      const incomeTx = getTx(state.linkFlow.incomeTxId);
      if (p && incomeTx) {
        state.linkFlow.seleccionado = { expenseTxId, idx };
        state.linkFlow.montoDraft = String(defaultAssignAmount(p, incomeTx));
        renderSheet();
      }
      return;
    }
    const linkCancelBtn = e.target.closest("[data-link-cancel]");
    if (linkCancelBtn && state.linkFlow) {
      state.linkFlow.seleccionado = null;
      state.linkFlow.montoDraft = "";
      renderSheet();
      return;
    }
    const linkConfirmBtn = e.target.closest("[data-link-confirm]");
    if (linkConfirmBtn && state.linkFlow && state.linkFlow.seleccionado) {
      const monto = parseFloat(state.linkFlow.montoDraft);
      if (!monto || monto <= 0) {
        toast("Ingresa un monto v\xE1lido");
        return;
      }
      const lf = state.linkFlow;
      const expenseTxId = lf.mode === "fromPendiente" ? lf.expenseTxId : lf.seleccionado.expenseTxId;
      const idx = lf.mode === "fromPendiente" ? lf.idx : lf.seleccionado.idx;
      const incomeTxId = lf.mode === "fromPendiente" ? lf.seleccionado : lf.incomeTxId;
      const reabreId = lf.mode === "fromPendiente" ? expenseTxId : incomeTxId;
      if (assignIncomeToReceivable(expenseTxId, idx, incomeTxId, monto)) {
        state.linkFlow = null;
        toast("Asignado");
        openSheet(reabreId);
        renderIfListVisible();
      }
      return;
    }
    const toggleMostrarGastosReembolso = e.target.closest("[data-toggle-mostrar-gastos-reembolso]");
    if (toggleMostrarGastosReembolso && state.linkFlow && state.linkFlow.mode === "fromIngreso") {
      state.linkFlow.mostrarGastos = !state.linkFlow.mostrarGastos;
      renderSheet();
      return;
    }
    const pickGastoReembolsoBtn = e.target.closest("[data-pick-gasto-reembolso]");
    if (pickGastoReembolsoBtn && state.linkFlow && state.linkFlow.mode === "fromIngreso") {
      const gastoTxId = pickGastoReembolsoBtn.getAttribute("data-pick-gasto-reembolso");
      const incomeTxId = state.linkFlow.incomeTxId;
      if (applyUnexpectedReimbursement(gastoTxId, incomeTxId)) {
        state.linkFlow = null;
        toast("Reembolso aplicado \u2014 el gasto se descont\xF3 en su categor\xEDa");
        openSheet(incomeTxId);
        renderIfListVisible();
      }
      return;
    }
    const rmChargeRow = e.target.closest("[data-charge-remove]");
    if (rmChargeRow) {
      const t = currentEditableTx();
      const idx = parseInt(rmChargeRow.getAttribute("data-charge-remove"), 10);
      if (t && t.porCobrar[idx]) {
        t.porCobrar.splice(idx, 1);
        if (!t.porCobrar.some((p) => p.tipo === "persona")) {
          delete t.pagador;
          delete t.divisionTipo;
        }
        if (t.porCobrar.length === 0) {
          t.estado = t.categorias.length > 0 ? "confirmado" : "pendiente";
          state.splitCollectMode[t.id] = false;
        }
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const openReceiptBtn = e.target.closest("[data-open-receipt]");
    if (openReceiptBtn) {
      openReceiptFlow(openReceiptBtn.getAttribute("data-open-receipt"));
      return;
    }
    const receiptItemRemoveBtn = e.target.closest("[data-receipt-item-remove]");
    if (receiptItemRemoveBtn && state.boleta) {
      const idx = parseInt(receiptItemRemoveBtn.getAttribute("data-receipt-item-remove"), 10);
      state.boleta.items.splice(idx, 1);
      renderSheet();
      return;
    }
    const receiptAddItemBtn = e.target.closest("[data-receipt-add-item]");
    if (receiptAddItemBtn && state.boleta) {
      state.boleta.items.push({ id: nextReceiptItemId(), nombre: "", monto: 0 });
      renderSheet();
      return;
    }
    const receiptGotoBtn = e.target.closest("[data-receipt-goto]");
    if (receiptGotoBtn && state.boleta) {
      state.boleta.step = receiptGotoBtn.getAttribute("data-receipt-goto");
      renderSheet();
      return;
    }
    const receiptTogglePersonBtn = e.target.closest("[data-receipt-toggle-person]");
    if (receiptTogglePersonBtn && state.boleta) {
      const [itemIdStr, persona] = receiptTogglePersonBtn.getAttribute("data-receipt-toggle-person").split("|");
      const itemId = parseInt(itemIdStr, 10);
      const asign = state.boleta.asign;
      const list = asign[itemId] || (asign[itemId] = []);
      const pos = list.indexOf(persona);
      if (pos === -1) list.push(persona);
      else list.splice(pos, 1);
      renderSheet();
      return;
    }
    const receiptSaveBtn = e.target.closest("[data-receipt-save]");
    if (receiptSaveBtn && state.boleta) {
      saveReceipt();
      return;
    }
    const receiptTipUnitBtn = e.target.closest("[data-receipt-tip-unit]");
    if (receiptTipUnitBtn && state.boleta) {
      state.boleta.propinaUnit = receiptTipUnitBtn.getAttribute("data-receipt-tip-unit");
      state.boleta.propinaValor = "";
      renderSheet();
      return;
    }
    const receiptTipQuickBtn = e.target.closest("[data-receipt-tip-quick]");
    if (receiptTipQuickBtn && state.boleta) {
      state.boleta.propinaUnit = "%";
      state.boleta.propinaValor = receiptTipQuickBtn.getAttribute("data-receipt-tip-quick");
      renderSheet();
      return;
    }
    const menuOpenBtn = e.target.closest("[data-menu-open]");
    if (menuOpenBtn) {
      state.menuSection = menuOpenBtn.getAttribute("data-menu-open");
      navPush({ type: "menu-section" });
      try {
        history.pushState({}, "");
      } catch (err) {
      }
      if (state.menuSection === "importarcorreo" && !state.emailImportLoaded) {
        state.emailImportLoading = true;
        renderMenuView();
        loadEmailImportScreen();
        return;
      }
      if (state.menuSection === "reconciliar") {
        limpiarCartolaAbierta();
        loadAvailableStatements();
      }
      if (state.menuSection === "notificaciones" && !state.notifLoaded) {
        loadNotifStatus();
        return;
      }
      if (state.menuSection === "historial") {
        state.historialLoading = true;
        state.historialMensaje = null;
        state.confirmRestaurarId = null;
        renderMenuView();
        loadHistorialSnapshots().then(function() {
          renderMenuView();
        });
        return;
      }
      renderMenuView();
      return;
    }
    const rotarTokenBtn = e.target.closest("[data-rotar-token]");
    if (rotarTokenBtn) {
      state.confirmRotarToken = true;
      state.rotarTokenError = null;
      state.tokenRotado = false;
      renderMenuView();
      return;
    }
    const rotarTokenCancelarBtn = e.target.closest("[data-rotar-token-cancelar]");
    if (rotarTokenCancelarBtn) {
      state.confirmRotarToken = false;
      renderMenuView();
      return;
    }
    const rotarTokenConfirmarBtn = e.target.closest("[data-rotar-token-confirmar]");
    if (rotarTokenConfirmarBtn) {
      state.rotandoToken = true;
      state.rotarTokenError = null;
      renderMenuView();
      rotarImportToken().then(function(ok) {
        state.rotandoToken = false;
        state.confirmRotarToken = false;
        state.tokenRotado = ok;
        if (!ok) state.rotarTokenError = "No se pudo cambiar el c\xF3digo. Revisa tu conexi\xF3n e intenta de nuevo.";
        renderMenuView();
      });
      return;
    }
    const swipeTrashBtn = e.target.closest("[data-swipe-trash]");
    if (swipeTrashBtn) {
      openEliminarTx(swipeTrashBtn.getAttribute("data-swipe-trash"));
      return;
    }
    const histRestaurarBtn = e.target.closest("[data-historial-restaurar]");
    if (histRestaurarBtn) {
      state.confirmRestaurarId = histRestaurarBtn.getAttribute("data-historial-restaurar");
      state.historialMensaje = null;
      renderMenuView();
      return;
    }
    const histCancelarBtn = e.target.closest("[data-historial-cancelar]");
    if (histCancelarBtn) {
      state.confirmRestaurarId = null;
      renderMenuView();
      return;
    }
    const histConfirmarBtn = e.target.closest("[data-historial-confirmar]");
    if (histConfirmarBtn) {
      const id = histConfirmarBtn.getAttribute("data-historial-confirmar");
      const sn = (state.historialSnapshots || []).find(function(x) {
        return x.id === id;
      });
      state.historialRestaurando = true;
      renderMenuView();
      restaurarSnapshot(id).then(function(ok) {
        state.historialRestaurando = false;
        state.confirmRestaurarId = null;
        if (ok) {
          state.historialMensaje = "Listo: volviste a la versi\xF3n de " + (sn ? fechaHoraSnapshot(sn.snapshot_at) : "antes") + ".";
          loadHistorialSnapshots().then(function() {
            renderMenuView();
            render();
          });
        } else {
          state.historialError = "No se pudo restaurar. Revisa tu conexi\xF3n e intenta de nuevo.";
          renderMenuView();
        }
      });
      return;
    }
    const refrescarMatchesDeCartola = /* @__PURE__ */ __name(function() {
      (state.reconciliar.movimientos || []).forEach(function(m) {
        m.__match = findSimilarTx(m);
      });
    }, "refrescarMatchesDeCartola");
    const elegirAbrirBtn = e.target.closest("[data-elegir-calce-abrir]");
    if (elegirAbrirBtn) {
      state.reconciliar.eligiendoParaLinea = elegirAbrirBtn.getAttribute("data-elegir-calce-abrir");
      renderMenuView();
      return;
    }
    const elegirCancelarBtn = e.target.closest("[data-elegir-calce-cancelar]");
    if (elegirCancelarBtn) {
      state.reconciliar.eligiendoParaLinea = null;
      renderMenuView();
      return;
    }
    const elegirTxBtn = e.target.closest("[data-elegir-calce-tx]");
    if (elegirTxBtn) {
      const txId = elegirTxBtn.getAttribute("data-elegir-calce-tx");
      const lineaId = elegirTxBtn.getAttribute("data-elegir-calce-linea");
      const mov = state.reconciliar.movimientos.find(function(m) {
        return m.fuenteLineaId === lineaId;
      });
      const tx = getTx(txId);
      if (!mov || !tx) {
        toast("No encontr\xE9 esa l\xEDnea");
        return;
      }
      const res = aplicarMerge(tx, mov, false);
      state.reconciliar.eligiendoParaLinea = null;
      if (!res.ok) {
        toast("No se pudo emparejar");
        return;
      }
      toast("Emparejada con " + tx.comercio);
      refrescarMatchesDeCartola();
      renderMenuView();
      renderIfListVisible();
      return;
    }
    const mergeBtn = e.target.closest("[data-reconcile-merge]");
    if (mergeBtn) {
      const lineaId = mergeBtn.getAttribute("data-reconcile-merge");
      const txId = mergeBtn.getAttribute("data-merge-tx");
      const conMonto = mergeBtn.hasAttribute("data-merge-monto");
      const mov = state.reconciliar.movimientos.find(function(m) {
        return m.fuenteLineaId === lineaId;
      });
      const tx = getTx(txId);
      if (!mov || !tx) {
        toast("No encontr\xE9 esa l\xEDnea");
        return;
      }
      const res = aplicarMerge(tx, mov, conMonto);
      if (!res.ok) {
        toast("No se pudo emparejar");
        return;
      }
      if (conMonto && res.montoAntes !== res.montoDespues && res.porCobrarTotal > 0) {
        toast("Emparejada y monto actualizado \u2014 lo que te deben no se recalcul\xF3");
      } else if (conMonto && res.montoAntes !== res.montoDespues) {
        toast("Emparejada y monto actualizado a " + money(res.montoDespues));
      } else {
        toast("Emparejada con la cartola");
      }
      refrescarMatchesDeCartola();
      renderMenuView();
      renderIfListVisible();
      return;
    }
    const mergeAutosBtn = e.target.closest("[data-reconcile-merge-autos]");
    if (mergeAutosBtn) {
      const diff = buildReconcileDiff(state.reconciliar.movimientos, state.reconciliar.tipo);
      let n = 0;
      diff.mergear.forEach(function(item) {
        if (item.requiereConfirmacion) return;
        if (aplicarMerge(item.tx, item.movimiento, false).ok) n++;
      });
      toast(n ? "Se emparejaron " + n : "No hab\xEDa ninguna para emparejar sola");
      refrescarMatchesDeCartola();
      renderMenuView();
      renderIfListVisible();
      return;
    }
    const notifToggleBtn = e.target.closest("[data-notif-toggle]");
    if (notifToggleBtn) {
      if (state.notifSubscribed) disableNotifications();
      else enableNotifications();
      return;
    }
    const notifTestBtn = e.target.closest("[data-notif-test]");
    if (notifTestBtn) {
      sendTestPush();
      return;
    }
    const menuBackBtn = e.target.closest("[data-menu-back]");
    if (menuBackBtn) {
      navigateBack();
      return;
    }
    const groupBackBtn = e.target.closest("[data-group-back]");
    if (groupBackBtn) {
      navigateBack();
      return;
    }
    const groupOpenBtn = e.target.closest("[data-group-open]");
    if (groupOpenBtn) {
      state.openGroupId = groupOpenBtn.getAttribute("data-group-open");
      navPush({ type: "group-detail" });
      try {
        history.pushState({}, "");
      } catch (err) {
      }
      renderGroupsView();
      return;
    }
    const groupCreateOpenBtn = e.target.closest("[data-group-create-open]");
    if (groupCreateOpenBtn) {
      state.creatingGroup = true;
      state.groupDraft = { nombre: "", icono: "\u{1F465}" };
      renderGroupsView();
      return;
    }
    const groupCreateCancelBtn = e.target.closest("[data-group-create-cancel]");
    if (groupCreateCancelBtn) {
      state.creatingGroup = false;
      renderGroupsView();
      return;
    }
    const groupDraftIconBtn = e.target.closest("[data-group-draft-icon]");
    if (groupDraftIconBtn) {
      state.groupDraft.icono = groupDraftIconBtn.getAttribute("data-group-draft-icon");
      renderGroupsView();
      return;
    }
    const groupCreateConfirmBtn = e.target.closest("[data-group-create-confirm]");
    if (groupCreateConfirmBtn) {
      const d = state.groupDraft;
      if (d.nombre.trim()) {
        createGroup(d.nombre.trim(), d.icono).then(function(res) {
          state.creatingGroup = false;
          if (res.data) {
            toast('Grupo "' + res.data.nombre + '" creado');
          } else if (res.paso === "select") {
            toast("El grupo se cre\xF3, pero no se pudo confirmar en pantalla \u2014 revisa la lista o recarga la app.");
          } else {
            toast("No se pudo crear el grupo \u2014 " + (res.error ? res.error.message : "revisa tu conexi\xF3n"));
          }
          renderGroupsView();
        });
      }
      return;
    }
    const groupJoinOpenBtn = e.target.closest("[data-group-join-open]");
    if (groupJoinOpenBtn) {
      state.joiningGroup = true;
      state.joinDraft = { inviteCode: "", nombre: "", roster: null, loadingRoster: false, errorRoster: null, selectedParticipantId: null, addingNew: false };
      renderGroupsView();
      return;
    }
    const groupJoinCancelBtn = e.target.closest("[data-group-join-cancel]");
    if (groupJoinCancelBtn) {
      state.joiningGroup = false;
      renderGroupsView();
      return;
    }
    const groupJoinBuscarBtn = e.target.closest("[data-group-join-buscar]");
    if (groupJoinBuscarBtn) {
      const d = state.joinDraft;
      if (d.inviteCode.trim()) {
        d.loadingRoster = true;
        d.errorRoster = null;
        renderGroupsView();
        fetchGroupRoster(d.inviteCode.trim()).then(function(res) {
          d.loadingRoster = false;
          if (res.ok) d.roster = res.roster;
          else d.errorRoster = res.error ? res.error.message : "No se pudo buscar el grupo.";
          renderGroupsView();
        });
      }
      return;
    }
    const joinSelectParticipantEl = e.target.closest("[data-join-select-participant]");
    if (joinSelectParticipantEl) {
      const d = state.joinDraft;
      d.selectedParticipantId = joinSelectParticipantEl.getAttribute("data-join-select-participant");
      d.addingNew = false;
      renderGroupsView();
      return;
    }
    const joinSelectNuevoEl = e.target.closest("[data-join-select-nuevo]");
    if (joinSelectNuevoEl) {
      const d = state.joinDraft;
      d.addingNew = true;
      d.selectedParticipantId = null;
      renderGroupsView();
      return;
    }
    const groupJoinConfirmBtn = e.target.closest("[data-group-join-confirm]");
    if (groupJoinConfirmBtn) {
      const d = state.joinDraft;
      if (d.selectedParticipantId) {
        claimParticipant(d.selectedParticipantId, d.roster.grupoId).then(function(res) {
          state.joiningGroup = false;
          toast(res.ok ? "Te uniste al grupo" : "No se pudo unir \u2014 " + (res.error ? res.error.message : "revisa el c\xF3digo"));
          renderGroupsView();
        });
      } else if (d.addingNew && d.nombre.trim()) {
        joinGroup(d.inviteCode.trim(), d.nombre.trim()).then(function(res) {
          state.joiningGroup = false;
          toast(res.ok ? "Te uniste al grupo" : "No se pudo unir \u2014 " + (res.error ? res.error.message : "revisa el c\xF3digo"));
          renderGroupsView();
        });
      }
      return;
    }
    const groupAddParticipantOpenBtn = e.target.closest("[data-group-add-participant-open]");
    if (groupAddParticipantOpenBtn) {
      state.addingParticipant = true;
      state.participantDraft = { nombre: "" };
      renderGroupsView();
      return;
    }
    const groupAddParticipantCancelBtn = e.target.closest("[data-group-add-participant-cancel]");
    if (groupAddParticipantCancelBtn) {
      state.addingParticipant = false;
      renderGroupsView();
      return;
    }
    const groupAddParticipantConfirmBtn = e.target.closest("[data-group-add-participant-confirm]");
    if (groupAddParticipantConfirmBtn) {
      const gid = groupAddParticipantConfirmBtn.getAttribute("data-group-add-participant-confirm");
      const nombre = state.participantDraft.nombre.trim();
      if (nombre) {
        addParticipantWithoutAccount(gid, nombre, "peach").then(function(p) {
          state.addingParticipant = false;
          toast(p ? p.nombre + " se agreg\xF3 al grupo" : "No se pudo agregar \u2014 revisa tu conexi\xF3n");
          renderGroupsView();
        });
      }
      return;
    }
    const openEditParticipantBtn = e.target.closest("[data-open-edit-participant]");
    if (openEditParticipantBtn) {
      const pid = openEditParticipantBtn.getAttribute("data-open-edit-participant");
      const p = GROUP_PARTICIPANTS.find((p2) => p2.id === pid);
      state.editingParticipantId = pid;
      state.editParticipantDraft = p ? p.nombre : "";
      renderGroupsView();
      return;
    }
    const cancelEditParticipantBtn = e.target.closest("[data-cancel-edit-participant]");
    if (cancelEditParticipantBtn) {
      state.editingParticipantId = null;
      renderGroupsView();
      return;
    }
    const saveEditParticipantBtn = e.target.closest("[data-save-edit-participant]");
    if (saveEditParticipantBtn) {
      const pid = saveEditParticipantBtn.getAttribute("data-save-edit-participant");
      const nombre = state.editParticipantDraft.trim();
      if (nombre) {
        editGroupParticipant(pid, nombre).then(function(res) {
          state.editingParticipantId = null;
          toast(res.ok ? "Nombre actualizado" : "No se pudo editar \u2014 " + (res.error ? res.error.message : "revisa tu conexi\xF3n"));
          renderGroupsView();
        });
      }
      return;
    }
    const askDeleteParticipantBtn = e.target.closest("[data-ask-delete-participant]");
    if (askDeleteParticipantBtn) {
      state.confirmDeleteParticipantId = askDeleteParticipantBtn.getAttribute("data-ask-delete-participant");
      renderGroupsView();
      return;
    }
    const cancelDeleteParticipantBtn = e.target.closest("[data-cancel-delete-participant]");
    if (cancelDeleteParticipantBtn) {
      state.confirmDeleteParticipantId = null;
      renderGroupsView();
      return;
    }
    const confirmDeleteParticipantBtn = e.target.closest("[data-confirm-delete-participant]");
    if (confirmDeleteParticipantBtn) {
      const pid = confirmDeleteParticipantBtn.getAttribute("data-confirm-delete-participant");
      deleteGroupParticipant(pid).then(function(res) {
        state.confirmDeleteParticipantId = null;
        toast(res.ok ? "Participante eliminado" : "No se pudo eliminar \u2014 " + (res.error ? res.error.message : "revisa tu conexi\xF3n"));
        renderGroupsView();
      });
      return;
    }
    const groupTabBtn = e.target.closest("[data-group-tab]");
    if (groupTabBtn) {
      state.groupDetailTab = groupTabBtn.getAttribute("data-group-tab");
      state.openGroupExpenseId = null;
      renderGroupsView();
      return;
    }
    const groupExpenseOpenBtn = e.target.closest("[data-group-expense-open]");
    if (groupExpenseOpenBtn) {
      const id = groupExpenseOpenBtn.getAttribute("data-group-expense-open");
      state.openGroupExpenseId = state.openGroupExpenseId === id ? null : id;
      renderGroupsView();
      return;
    }
    const groupExpenseCloseBtn = e.target.closest("[data-group-expense-close]");
    if (groupExpenseCloseBtn) {
      state.openGroupExpenseId = null;
      renderGroupsView();
      return;
    }
    const markTransferBtn = e.target.closest("[data-mark-transfer-paid]");
    if (markTransferBtn) {
      const [gid, fromId, toId, montoStr] = markTransferBtn.getAttribute("data-mark-transfer-paid").split("|");
      registerPaidBalance(gid, fromId, toId, parseInt(montoStr, 10)).then(function(ok) {
        toast(ok ? "Transferencia registrada" : "No se pudo registrar la transferencia \u2014 revisa tu conexi\xF3n");
        renderGroupsView();
      });
      return;
    }
    const manualTransferOpenBtn = e.target.closest("[data-manual-transfer-open]");
    if (manualTransferOpenBtn) {
      const gid = manualTransferOpenBtn.getAttribute("data-manual-transfer-open");
      const participantes = participantsOfGroup(gid);
      state.showManualTransferForm = true;
      state.manualTransferDraft = {
        deId: participantes[0] ? participantes[0].id : null,
        aId: participantes[1] ? participantes[1].id : participantes[0] ? participantes[0].id : null,
        monto: 0,
        fecha: todayISO()
      };
      renderGroupsView();
      return;
    }
    const manualTransferCancelBtn = e.target.closest("[data-manual-transfer-cancel]");
    if (manualTransferCancelBtn) {
      state.showManualTransferForm = false;
      renderGroupsView();
      return;
    }
    const manualTransferConfirmBtn = e.target.closest("[data-manual-transfer-confirm]");
    if (manualTransferConfirmBtn) {
      const gid = manualTransferConfirmBtn.getAttribute("data-manual-transfer-confirm");
      const d = state.manualTransferDraft;
      if (d && d.deId && d.aId && d.deId !== d.aId && d.monto > 0) {
        registerPaidBalance(gid, d.deId, d.aId, d.monto).then(function(ok) {
          state.showManualTransferForm = false;
          toast(ok ? "Transferencia registrada" : "No se pudo registrar la transferencia \u2014 revisa tu conexi\xF3n");
          renderGroupsView();
        });
      }
      return;
    }
    const groupCreateExpenseOpenBtn = e.target.closest("[data-group-create-expense-open]");
    if (groupCreateExpenseOpenBtn) {
      state.createExpenseFromGroupId = groupCreateExpenseOpenBtn.getAttribute("data-group-create-expense-open");
      openNewTxSheet("gasto");
      return;
    }
    const askDeleteGroupBtn = e.target.closest("[data-ask-delete-group]");
    if (askDeleteGroupBtn) {
      state.confirmDeleteGroupId = askDeleteGroupBtn.getAttribute("data-ask-delete-group");
      renderGroupsView();
      return;
    }
    const cancelDeleteGroupBtn = e.target.closest("[data-cancel-delete-group]");
    if (cancelDeleteGroupBtn) {
      state.confirmDeleteGroupId = null;
      renderGroupsView();
      return;
    }
    const confirmDeleteGroupBtn = e.target.closest("[data-confirm-delete-group]");
    if (confirmDeleteGroupBtn) {
      const gid = confirmDeleteGroupBtn.getAttribute("data-confirm-delete-group");
      deleteGroup(gid).then(function(res) {
        state.confirmDeleteGroupId = null;
        if (res.ok) {
          state.openGroupId = null;
          toast("Grupo eliminado");
        } else toast("No se pudo eliminar el grupo \u2014 " + (res.error ? res.error.message : "revisa tu conexi\xF3n"));
        renderGroupsView();
      });
      return;
    }
    const shareOpenBtn = e.target.closest("[data-share-open]");
    if (shareOpenBtn) {
      const txId = shareOpenBtn.getAttribute("data-share-open");
      const t = getTx(txId);
      state.shareDraft = t ? shareDraftForTx(t) : defaultShareDraft(txId);
      state.shareDraftSaveAsRule = false;
      renderSheet();
      return;
    }
    const shareCancelBtn = e.target.closest("[data-share-cancel]");
    if (shareCancelBtn) {
      state.shareDraft = null;
      renderSheet();
      return;
    }
    const shareEditBtn = e.target.closest("[data-share-edit]");
    if (shareEditBtn) {
      const t = getTx(shareEditBtn.getAttribute("data-share-edit"));
      if (t) state.shareDraft = draftFromExistingGroupSplit(t);
      state.shareDraftSaveAsRule = false;
      renderSheet();
      return;
    }
    const shareRemoveAskBtn = e.target.closest("[data-share-remove-ask]");
    if (shareRemoveAskBtn) {
      state.confirmRemoveShareId = shareRemoveAskBtn.getAttribute("data-share-remove-ask");
      renderSheet();
      return;
    }
    const shareRemoveCancelBtn = e.target.closest("[data-share-remove-cancel]");
    if (shareRemoveCancelBtn) {
      state.confirmRemoveShareId = null;
      renderSheet();
      return;
    }
    const shareRemoveConfirmBtn = e.target.closest("[data-share-remove-confirm]");
    if (shareRemoveConfirmBtn) {
      const txId = shareRemoveConfirmBtn.getAttribute("data-share-remove-confirm");
      removeSharedTransaction(txId).then(function(ok) {
        state.confirmRemoveShareId = null;
        toast(ok ? "Gasto quitado del grupo" : "No se pudo quitar \u2014 revisa tu conexi\xF3n");
        renderSheet();
        renderIfListVisible();
      });
      return;
    }
    const shareAddNameBtn = e.target.closest("[data-share-add-name]");
    if (shareAddNameBtn && state.shareDraft) {
      const row = shareAddNameBtn.closest(".split-row");
      const input = row ? row.querySelector("[data-share-new-name]") : null;
      const name = input ? input.value.trim() : "";
      if (name) {
        const d = state.shareDraft;
        if (!d.extraParticipants.includes(name)) d.extraParticipants.push(name);
        if (!d.participantesIncluidos.includes(name)) d.participantesIncluidos.push(name);
        if (!CONTACTS.includes(name)) CONTACTS.push(name);
        resetCustomValuesOnMembershipChange(d);
        renderSheet();
      }
      return;
    }
    const openEditContactBtn = e.target.closest("[data-open-edit-contact]");
    if (openEditContactBtn) {
      const name = openEditContactBtn.getAttribute("data-open-edit-contact");
      state.editingContactName = name;
      state.editContactDraft = name;
      renderSheet();
      return;
    }
    const cancelEditContactBtn = e.target.closest("[data-cancel-edit-contact]");
    if (cancelEditContactBtn) {
      state.editingContactName = null;
      renderSheet();
      return;
    }
    const saveEditContactBtn = e.target.closest("[data-save-edit-contact]");
    if (saveEditContactBtn) {
      const oldName = saveEditContactBtn.getAttribute("data-save-edit-contact");
      const newName = state.editContactDraft.trim();
      if (newName && newName !== oldName) {
        if (CONTACTS.includes(newName)) {
          toast("Ya existe una persona con ese nombre");
        } else {
          const idx = CONTACTS.indexOf(oldName);
          if (idx !== -1) CONTACTS[idx] = newName;
          if (state.shareDraft) {
            const d = state.shareDraft;
            const i2 = d.participantesIncluidos.indexOf(oldName);
            if (i2 !== -1) d.participantesIncluidos[i2] = newName;
            if (d.customValues[oldName] != null) {
              d.customValues[newName] = d.customValues[oldName];
              delete d.customValues[oldName];
            }
            const i3 = d.extraParticipants.indexOf(oldName);
            if (i3 !== -1) d.extraParticipants[i3] = newName;
            if (d.pagadoPorId === oldName) d.pagadoPorId = newName;
          }
          toast("Nombre actualizado");
        }
      }
      state.editingContactName = null;
      renderSheet();
      return;
    }
    const askDeleteContactBtn = e.target.closest("[data-ask-delete-contact]");
    if (askDeleteContactBtn) {
      state.confirmDeleteContactName = askDeleteContactBtn.getAttribute("data-ask-delete-contact");
      renderSheet();
      return;
    }
    const cancelDeleteContactBtn = e.target.closest("[data-cancel-delete-contact]");
    if (cancelDeleteContactBtn) {
      state.confirmDeleteContactName = null;
      renderSheet();
      return;
    }
    const confirmDeleteContactBtn = e.target.closest("[data-confirm-delete-contact]");
    if (confirmDeleteContactBtn) {
      const name = confirmDeleteContactBtn.getAttribute("data-confirm-delete-contact");
      const idx = CONTACTS.indexOf(name);
      if (idx !== -1) CONTACTS.splice(idx, 1);
      if (state.shareDraft) {
        const d = state.shareDraft;
        const i2 = d.participantesIncluidos.indexOf(name);
        if (i2 !== -1) d.participantesIncluidos.splice(i2, 1);
        delete d.customValues[name];
        const i3 = d.extraParticipants.indexOf(name);
        if (i3 !== -1) d.extraParticipants.splice(i3, 1);
        if (d.pagadoPorId === name) d.pagadoPorId = "tu";
        resetCustomValuesOnMembershipChange(d);
      }
      state.confirmDeleteContactName = null;
      toast("Quitado de la lista de personas");
      renderSheet();
      return;
    }
    const shareConfirmBtn = e.target.closest("[data-share-confirm]");
    if (shareConfirmBtn) {
      const txId = shareConfirmBtn.getAttribute("data-share-confirm");
      const d = state.shareDraft;
      const t = currentEditableTx();
      if (d && t && d.txId === txId && d.pagadoPorId && d.participantesIncluidos.length > 0) {
        const reparto = computeShareAmounts(t.monto, d);
        const suma = shareAmountsSum(reparto, d.participantesIncluidos);
        if (suma !== t.monto) return;
        if (d.groupId && state.shareDraftSaveAsRule && t.categorias.length === 1) {
          GROUP_CATEGORY_RULES[t.categorias[0].cat] = {
            groupId: d.groupId,
            divisionTipo: d.divisionTipo,
            pagadoPorId: d.pagadoPorId,
            customValues: Object.assign({}, d.customValues)
          };
        }
        if (d.groupId && t.sharedExpenseId) {
          updateSharedTransaction(txId, d.groupId, d.pagadoPorId, d.divisionTipo, reparto).then(function(ok) {
            state.shareDraft = null;
            toast(ok ? "Cambios guardados" : "No se pudo guardar \u2014 revisa tu conexi\xF3n");
            render();
          });
        } else if (d.groupId) {
          shareExistingTransaction(txId, d.groupId, d.pagadoPorId, d.divisionTipo, reparto).then(function(gasto) {
            state.shareDraft = null;
            toast(gasto ? "Gasto compartido" : "No se pudo compartir \u2014 revisa tu conexi\xF3n");
            render();
          });
        } else {
          commitPersonaSplit(t, d, reparto);
          state.shareDraft = null;
          toast("Reparto guardado");
          renderSheet();
          renderIfListVisible();
        }
      }
      return;
    }
    const addCatBtn = e.target.closest("[data-add-cat]");
    if (addCatBtn) {
      state.editingCategoryId = "nueva";
      state.catDraft = { nombre: "", tipo: "gasto", colorHue: nextCategoryHue(CATEGORIES, "gasto"), colorHueTouched: false, icon: "\u{1F3F7}\uFE0F", imputaAlMesDeLlegada: false };
      renderMenuView();
      return;
    }
    const editCatBtn = e.target.closest("[data-edit-cat]");
    if (editCatBtn) {
      const id = editCatBtn.getAttribute("data-edit-cat");
      const c = CATEGORIES[id];
      state.editingCategoryId = id;
      state.confirmDeleteCatId = null;
      state.catDraft = { nombre: c.nombre, tipo: c.tipo, colorHue: c.colorHue, colorHueTouched: true, icon: c.icon, imputaAlMesDeLlegada: !!c.imputaAlMesDeLlegada };
      renderMenuView();
      return;
    }
    const cancelCatEditBtn = e.target.closest("[data-cancel-cat-edit]");
    if (cancelCatEditBtn) {
      state.editingCategoryId = null;
      state.confirmDeleteCatId = null;
      renderMenuView();
      return;
    }
    const catDraftIconBtn = e.target.closest("[data-cat-draft-icon]");
    if (catDraftIconBtn) {
      state.catDraft.icon = catDraftIconBtn.getAttribute("data-cat-draft-icon");
      renderMenuView();
      return;
    }
    const saveCatBtn = e.target.closest("[data-save-cat]");
    if (saveCatBtn) {
      const idAttr = saveCatBtn.getAttribute("data-save-cat");
      const d = state.catDraft;
      if (!d.nombre.trim()) {
        toast("Ponle un nombre a la categor\xEDa");
        return;
      }
      if (idAttr === "nueva") {
        const nueva = { nombre: d.nombre.trim(), tipo: d.tipo, colorHue: d.colorHue, icon: d.icon };
        if (d.tipo === "ingreso" && d.imputaAlMesDeLlegada) nueva.imputaAlMesDeLlegada = true;
        CATEGORIES["cat_" + Date.now()] = nueva;
        toast("Categor\xEDa creada");
      } else {
        CATEGORIES[idAttr].nombre = d.nombre.trim();
        CATEGORIES[idAttr].colorHue = d.colorHue;
        CATEGORIES[idAttr].icon = d.icon;
        if (CATEGORIES[idAttr].tipo === "ingreso" && d.imputaAlMesDeLlegada) CATEGORIES[idAttr].imputaAlMesDeLlegada = true;
        else delete CATEGORIES[idAttr].imputaAlMesDeLlegada;
        asegurarPeriodosDeTransacciones();
        toast("Categor\xEDa actualizada");
      }
      state.editingCategoryId = null;
      renderMenuView();
      return;
    }
    const saveDiaInicioBtn = e.target.closest("[data-save-dia-inicio]");
    if (saveDiaInicioBtn) {
      const raw = state.diaInicioDraft !== "" ? state.diaInicioDraft : String(getDiaInicioPeriodo());
      const n = parseInt(String(raw).replace(/\D/g, ""), 10);
      if (!(n >= DIA_INICIO_MIN && n <= DIA_INICIO_MAX)) {
        toast("Pon un d\xEDa entre " + DIA_INICIO_MIN + " y " + DIA_INICIO_MAX);
        return;
      }
      aplicarDiaInicioPeriodo(n);
      state.diaInicioDraft = "";
      toast(n === 1 ? "Listo: el mes vuelve a partir el d\xEDa 1" : "Listo: el mes parte el d\xEDa " + n);
      renderMenuView();
      return;
    }
    const askDeleteCatBtn = e.target.closest("[data-ask-delete-cat]");
    if (askDeleteCatBtn) {
      state.confirmDeleteCatId = askDeleteCatBtn.getAttribute("data-ask-delete-cat");
      renderMenuView();
      return;
    }
    const cancelDeleteCatBtn = e.target.closest("[data-cancel-delete-cat]");
    if (cancelDeleteCatBtn) {
      state.confirmDeleteCatId = null;
      renderMenuView();
      return;
    }
    const deleteCatBtn = e.target.closest("[data-confirm-delete-cat]");
    if (deleteCatBtn) {
      const id = deleteCatBtn.getAttribute("data-confirm-delete-cat");
      if (isCategoryInUse(id)) {
        toast("No puedes eliminar una categor\xEDa con transacciones");
        return;
      }
      delete CATEGORIES[id];
      delete BUDGETS[id];
      state.editingCategoryId = null;
      state.confirmDeleteCatId = null;
      toast("Categor\xEDa eliminada");
      renderMenuView();
      return;
    }
    const addPaymentMethodBtn = e.target.closest("[data-add-payment-method]");
    if (addPaymentMethodBtn) {
      state.editingPaymentMethodId = "nueva";
      state.medioDraft = { nombre: "", corto: "", icon: "card", diaCorte: "" };
      renderMenuView();
      return;
    }
    const editPaymentMethodBtn = e.target.closest("[data-edit-payment-method]");
    if (editPaymentMethodBtn) {
      const id = editPaymentMethodBtn.getAttribute("data-edit-payment-method");
      const m = PAYMENT_METHODS[id];
      state.editingPaymentMethodId = id;
      state.confirmDeletePaymentMethodId = null;
      state.medioDraft = { nombre: m.nombre, corto: m.corto, icon: m.icon, diaCorte: m.diaCorte == null ? "" : String(m.diaCorte) };
      renderMenuView();
      return;
    }
    const cancelPaymentMethodEditBtn = e.target.closest("[data-cancel-payment-method-edit]");
    if (cancelPaymentMethodEditBtn) {
      state.editingPaymentMethodId = null;
      state.confirmDeletePaymentMethodId = null;
      renderMenuView();
      return;
    }
    const paymentMethodDraftIconBtn = e.target.closest("[data-payment-method-draft-icon]");
    if (paymentMethodDraftIconBtn) {
      state.medioDraft.icon = paymentMethodDraftIconBtn.getAttribute("data-payment-method-draft-icon");
      renderMenuView();
      return;
    }
    const savePaymentMethodBtn = e.target.closest("[data-save-payment-method]");
    if (savePaymentMethodBtn) {
      const idAttr = savePaymentMethodBtn.getAttribute("data-save-payment-method");
      const d = state.medioDraft;
      if (!d.nombre.trim()) {
        toast("Ponle un nombre al medio de pago");
        return;
      }
      const diaCorte = d.icon === "card" ? parseInt(String(d.diaCorte || "").replace(/[^\d]/g, ""), 10) : NaN;
      const corteValido = !isNaN(diaCorte) && diaCorte >= 1 && diaCorte <= 31 ? diaCorte : void 0;
      if (idAttr === "nueva") {
        PAYMENT_METHODS["medio_" + Date.now()] = { nombre: d.nombre.trim(), corto: d.corto.trim(), icon: d.icon, diaCorte: corteValido };
        toast("Medio de pago creado");
      } else {
        PAYMENT_METHODS[idAttr].nombre = d.nombre.trim();
        PAYMENT_METHODS[idAttr].corto = d.corto.trim();
        PAYMENT_METHODS[idAttr].icon = d.icon;
        PAYMENT_METHODS[idAttr].diaCorte = corteValido;
        toast("Medio de pago actualizado");
      }
      state.editingPaymentMethodId = null;
      renderMenuView();
      return;
    }
    const askDeletePaymentMethodBtn = e.target.closest("[data-ask-delete-payment-method]");
    if (askDeletePaymentMethodBtn) {
      state.confirmDeletePaymentMethodId = askDeletePaymentMethodBtn.getAttribute("data-ask-delete-payment-method");
      renderMenuView();
      return;
    }
    const cancelDeletePaymentMethodBtn = e.target.closest("[data-cancel-delete-payment-method]");
    if (cancelDeletePaymentMethodBtn) {
      state.confirmDeletePaymentMethodId = null;
      renderMenuView();
      return;
    }
    const deletePaymentMethodBtn = e.target.closest("[data-confirm-delete-payment-method]");
    if (deletePaymentMethodBtn) {
      const id = deletePaymentMethodBtn.getAttribute("data-confirm-delete-payment-method");
      if (isPaymentMethodInUse(id)) {
        toast("No puedes eliminar un medio de pago con transacciones");
        return;
      }
      delete PAYMENT_METHODS[id];
      state.editingPaymentMethodId = null;
      state.confirmDeletePaymentMethodId = null;
      toast("Medio de pago eliminado");
      renderMenuView();
      return;
    }
    const askDeleteRuleBtn = e.target.closest("[data-ask-delete-rule]");
    if (askDeleteRuleBtn) {
      state.confirmDeleteRuleComercio = decodeURIComponent(askDeleteRuleBtn.getAttribute("data-ask-delete-rule"));
      renderMenuView();
      return;
    }
    const cancelDeleteRuleBtn = e.target.closest("[data-cancel-delete-rule]");
    if (cancelDeleteRuleBtn) {
      state.confirmDeleteRuleComercio = null;
      renderMenuView();
      return;
    }
    const deleteRuleBtn = e.target.closest("[data-confirm-delete-rule]");
    if (deleteRuleBtn) {
      const comercio = decodeURIComponent(deleteRuleBtn.getAttribute("data-confirm-delete-rule"));
      TRANSACTIONS.forEach((t) => {
        if (t.comercio === comercio) t.reglaAuto = false;
      });
      state.confirmDeleteRuleComercio = null;
      toast("Regla eliminada para " + comercio);
      renderMenuView();
      return;
    }
    const askDeleteGroupRuleBtn = e.target.closest("[data-ask-delete-group-rule]");
    if (askDeleteGroupRuleBtn) {
      state.confirmDeleteGroupRuleCatId = askDeleteGroupRuleBtn.getAttribute("data-ask-delete-group-rule");
      renderMenuView();
      return;
    }
    const cancelDeleteGroupRuleBtn = e.target.closest("[data-cancel-delete-group-rule]");
    if (cancelDeleteGroupRuleBtn) {
      state.confirmDeleteGroupRuleCatId = null;
      renderMenuView();
      return;
    }
    const deleteGroupRuleBtn = e.target.closest("[data-confirm-delete-group-rule]");
    if (deleteGroupRuleBtn) {
      const catId = deleteGroupRuleBtn.getAttribute("data-confirm-delete-group-rule");
      delete GROUP_CATEGORY_RULES[catId];
      state.confirmDeleteGroupRuleCatId = null;
      toast("Regla de grupo eliminada");
      renderMenuView();
      return;
    }
    const exportCsvBtn = e.target.closest("[data-export-csv]");
    if (exportCsvBtn) {
      downloadFile("pitucas-sin-lucas-transacciones-" + todayISO() + ".csv", buildTransactionsCSV(), "text/csv;charset=utf-8;");
      toast("CSV descargado");
      return;
    }
    const exportJsonBtn = e.target.closest("[data-export-json]");
    if (exportJsonBtn) {
      downloadFile("pitucas-sin-lucas-respaldo-" + todayISO() + ".json", buildBackupJSON(), "application/json;charset=utf-8;");
      setUltimoRespaldo2(todayISO());
      toast("Respaldo JSON descargado");
      renderMenuView();
      return;
    }
    const exportGroupBtn = e.target.closest("[data-export-group]");
    if (exportGroupBtn) {
      const groupId = exportGroupBtn.getAttribute("data-export-group");
      const g = GROUPS.find((x) => x.id === groupId);
      const buffer = buildGroupExportWorkbookArrayBuffer(groupId);
      downloadFile("pitucas-sin-lucas-grupo-" + (g ? g.nombre.replace(/[^a-z0-9]+/gi, "-").toLowerCase() : groupId) + "-" + todayISO() + ".xlsx", buffer, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      toast("Info del grupo descargada");
      return;
    }
    const importAgainBtn = e.target.closest("[data-import-again]");
    if (importAgainBtn) {
      state.importSummary = null;
      renderMenuView();
      return;
    }
    const reconciliarReset = e.target.closest("[data-reconcile-reset]");
    if (reconciliarReset) {
      state.reconciliar = {
        archivo: null,
        cargando: false,
        error: null,
        tipo: null,
        movimientos: [],
        pagosTarjeta: null,
        disponibles: state.reconciliar.disponibles,
        usandoId: null,
        passwordDraft: "",
        errorPassword: null,
        archivoBuffer: null,
        archivoNombrePendiente: null,
        eliminarSeleccionados: []
      };
      renderMenuView();
      return;
    }
    const reconciliarArchivoAbrir = e.target.closest("[data-reconcile-file-open]");
    if (reconciliarArchivoAbrir) {
      tryOpenStatementFile(state.reconciliar.archivoBuffer, state.reconciliar.archivoNombrePendiente, state.reconciliar.passwordDraft);
      return;
    }
    const reconciliarArchivoCancelar = e.target.closest("[data-reconcile-file-cancel]");
    if (reconciliarArchivoCancelar) {
      state.reconciliar.archivoBuffer = null;
      state.reconciliar.archivoNombrePendiente = null;
      state.reconciliar.errorPassword = null;
      state.reconciliar.passwordDraft = "";
      renderMenuView();
      return;
    }
    const cartolaUsar = e.target.closest("[data-statement-use]");
    if (cartolaUsar) {
      state.reconciliar.usandoId = cartolaUsar.getAttribute("data-statement-use");
      state.reconciliar.passwordDraft = "";
      state.reconciliar.errorPassword = null;
      renderMenuView();
      return;
    }
    const cartolaCancelar = e.target.closest("[data-statement-cancel]");
    if (cartolaCancelar) {
      state.reconciliar.usandoId = null;
      state.reconciliar.errorPassword = null;
      renderMenuView();
      return;
    }
    const cartolaAbrir = e.target.closest("[data-statement-open]");
    if (cartolaAbrir) {
      useImportedStatement(cartolaAbrir.getAttribute("data-statement-open"), state.reconciliar.passwordDraft);
      return;
    }
    const reconciliarAgregar = e.target.closest("[data-reconcile-add]");
    if (reconciliarAgregar) {
      const idx = parseInt(reconciliarAgregar.getAttribute("data-reconcile-add"), 10);
      const normales = state.reconciliar.movimientos.filter(function(m2) {
        return m2.esEspecial !== "pago_tarjeta" && m2.esEspecial !== "pago_recibido";
      });
      const m = normales[idx];
      if (m && !m.__match) {
        createTxFromMovement(m);
        m.__match = findSimilarTx(m);
        renderMenuView();
        renderIfListVisible();
        toast("Transacci\xF3n agregada");
      }
      return;
    }
    const reconciliarNoEsGasto = e.target.closest("[data-reconcile-not-expense]");
    if (reconciliarNoEsGasto) {
      const idx = parseInt(reconciliarNoEsGasto.getAttribute("data-reconcile-not-expense"), 10);
      const normales = state.reconciliar.movimientos.filter(function(m2) {
        return m2.esEspecial !== "pago_tarjeta" && m2.esEspecial !== "pago_recibido";
      });
      const m = normales[idx];
      if (m && !m.__match) {
        createTxFromMovement(m, { noEsGasto: true });
        m.__match = findSimilarTx(m);
        renderMenuView();
        renderIfListVisible();
        toast('Agregada como "no es gasto"');
      }
      return;
    }
    const reconciliarAgregarTodo = e.target.closest("[data-reconcile-add-all]");
    if (reconciliarAgregarTodo) {
      const normales = state.reconciliar.movimientos.filter(function(m) {
        return m.esEspecial !== "pago_tarjeta" && m.esEspecial !== "pago_recibido";
      });
      let n = 0;
      normales.forEach(function(m) {
        if (!m.__match) {
          createTxFromMovement(m);
          m.__match = findSimilarTx(m);
          n++;
        }
      });
      renderMenuView();
      renderIfListVisible();
      toast(n === 1 ? "Se agreg\xF3 1 transacci\xF3n" : "Se agregaron " + n + " transacciones");
      return;
    }
    const reconciliarDiffAddAltas = e.target.closest("[data-reconcile-diff-add-altas]");
    if (reconciliarDiffAddAltas) {
      const diff = buildReconcileDiff(state.reconciliar.movimientos, state.reconciliar.tipo);
      const altas = diff.agregar.filter(function(item) {
        return item.confianza === "alta";
      });
      altas.forEach(function(item) {
        createTxFromMovement(item.movimiento);
        item.movimiento.__match = findSimilarTx(item.movimiento);
      });
      renderMenuView();
      renderIfListVisible();
      toast(altas.length === 1 ? "Se agreg\xF3 1 transacci\xF3n" : "Se agregaron " + altas.length + " transacciones");
      return;
    }
    const reconciliarDiffElimConfirmar = e.target.closest("[data-reconcile-diff-elim-confirmar]");
    if (reconciliarDiffElimConfirmar) {
      const diff = buildReconcileDiff(state.reconciliar.movimientos, state.reconciliar.tipo);
      const idsPropuestos = diff.eliminarPropuesto.map(function(item) {
        return item.tx.id;
      });
      const aEliminar = state.reconciliar.eliminarSeleccionados.filter(function(id) {
        return idsPropuestos.indexOf(id) !== -1;
      });
      if (aEliminar.length) {
        setTransactions(TRANSACTIONS.filter(function(t) {
          return aEliminar.indexOf(t.id) === -1;
        }));
        state.reconciliar.eliminarSeleccionados = [];
        renderMenuView();
        renderIfListVisible();
        toast(aEliminar.length === 1 ? "Se elimin\xF3 1 transacci\xF3n" : "Se eliminaron " + aEliminar.length + " transacciones");
      }
      return;
    }
    const gotoPendingBtn = e.target.closest("[data-goto-pending]");
    if (gotoPendingBtn) {
      state.filter = "pendientes";
      state.tab = "transacciones";
      render();
      return;
    }
    const toggleDemoBtn = e.target.closest("[data-toggle-demo]");
    if (toggleDemoBtn) {
      if (state.demoMode) exitDemoMode();
      else enterDemoMode();
      toast(state.demoMode ? "Modo demo activado" : "Modo demo desactivado");
      return;
    }
  });
  phone.addEventListener("change", function(e) {
    const catDraftHueChange = e.target.closest("[data-cat-draft-hue]");
    if (catDraftHueChange) {
      renderMenuView();
      return;
    }
    const newPlatformHueChange = e.target.closest("[data-newplatform-hue]");
    if (newPlatformHueChange) {
      renderInvestmentsView();
      return;
    }
    const sel = e.target.closest("[data-cat-select]");
    if (sel) {
      const t = getTx(state.openTxId);
      const idx = parseInt(sel.getAttribute("data-cat-select"), 10);
      if (t && t.sharedByOthers && sel.value) {
        classifySharedExpenseFromOthers(t.id, sel.value).catch(function(err) {
          console.error("Pitucas sin lucas \u2014 error clasificando el gasto ajeno:", err);
        });
        state.categoryEditMode[t.id] = false;
        toast("Clasificada como " + catInfo(sel.value).nombre);
        renderSheet();
        renderIfListVisible();
        return;
      }
      if (t) {
        const oldCat = t.categorias[idx] ? t.categorias[idx].cat : null;
        const oldMontoRow = t.categorias[idx] ? t.categorias[idx].monto : 0;
        if (sel.value === "") {
          if (t.categorias[idx]) {
            const removedMonto = t.categorias[idx].monto;
            t.categorias.splice(idx, 1);
            if (t.categorias[0]) t.categorias[0].monto += removedMonto;
          }
        } else if (t.categorias[idx]) {
          t.categorias[idx].cat = sel.value;
        } else {
          t.categorias[idx] = { cat: sel.value, monto: t.monto };
        }
        if (t.tipo === "inversion") {
          const newCat = sel.value || null;
          const oldPlatform = platformIdForInvestmentCat(oldCat);
          const newPlatform = platformIdForInvestmentCat(newCat);
          if (oldPlatform !== newPlatform) {
            if (oldPlatform) bumpPlatformValueForContribution(oldPlatform, -oldMontoRow);
            if (newPlatform) bumpPlatformValueForContribution(newPlatform, t.monto);
          }
        }
        if (t.categorias.length > 0 && t.estado === "pendiente") t.estado = "confirmado";
        renderSheet();
        renderIfListVisible();
      }
      return;
    }
    const draftCatSelect = e.target.closest("[data-draft-cat-select]");
    if (draftCatSelect && state.draftTx) {
      const val = draftCatSelect.value;
      state.draftTx.categorias = val ? [{ cat: val, monto: state.draftTx.monto }] : [];
      renderSheet();
      return;
    }
    const draftMedio = e.target.closest('[data-draft-field="medio"]');
    if (draftMedio && state.draftTx) {
      if (draftMedio.value === "__nuevo_medio__") {
        state.addingPaymentMethod = true;
        state.newPaymentMethodDraft = { nombre: "", ultimos4: "" };
        renderSheet();
        setTimeout(() => {
          const el = document.querySelector('[data-new-payment-method-field="nombre"]');
          if (el) el.focus();
        }, 50);
        return;
      }
      state.draftTx.medio = draftMedio.value;
      return;
    }
    const txPaymentMethodSelect = e.target.closest("[data-tx-payment-method-select]");
    if (txPaymentMethodSelect) {
      const t = getTx(txPaymentMethodSelect.getAttribute("data-tx-payment-method-select"));
      if (t) {
        t.medio = txPaymentMethodSelect.value;
        renderIfListVisible();
      }
      return;
    }
    const shareGroupSelect = e.target.closest("[data-share-group]");
    if (shareGroupSelect && state.shareDraft) {
      state.shareDraft = defaultShareDraft(state.shareDraft.txId, shareGroupSelect.value);
      renderSheet();
      return;
    }
    const sharePagadorSelect = e.target.closest("[data-share-pagador]");
    if (sharePagadorSelect && state.shareDraft) {
      state.shareDraft.pagadoPorId = sharePagadorSelect.value;
      renderSheet();
      return;
    }
    const shareSaveAsRuleBox = e.target.closest("[data-share-save-as-rule]");
    if (shareSaveAsRuleBox) {
      state.shareDraftSaveAsRule = shareSaveAsRuleBox.checked;
      return;
    }
    const compartirIncluirBox = e.target.closest("[data-share-include]");
    if (compartirIncluirBox && state.shareDraft) {
      const pid = compartirIncluirBox.getAttribute("data-share-include");
      const d = state.shareDraft;
      const idx = d.participantesIncluidos.indexOf(pid);
      if (compartirIncluirBox.checked && idx === -1) d.participantesIncluidos.push(pid);
      else if (!compartirIncluirBox.checked && idx !== -1) d.participantesIncluidos.splice(idx, 1);
      resetCustomValuesOnMembershipChange(d);
      renderSheet();
      return;
    }
    const manualTransferSelect = e.target.closest('[data-manual-transfer-field="deId"], [data-manual-transfer-field="aId"]');
    if (manualTransferSelect && state.manualTransferDraft) {
      state.manualTransferDraft[manualTransferSelect.getAttribute("data-manual-transfer-field")] = manualTransferSelect.value;
      renderGroupsView();
      return;
    }
    const manualTransferDate = e.target.closest('[data-manual-transfer-field="fecha"]');
    if (manualTransferDate && state.manualTransferDraft) {
      state.manualTransferDraft.fecha = manualTransferDate.value;
      return;
    }
    const reconciliarElimCheck = e.target.closest("[data-reconcile-diff-elim-check]");
    if (reconciliarElimCheck) {
      const txId = reconciliarElimCheck.getAttribute("data-reconcile-diff-elim-check");
      const sel2 = state.reconciliar.eliminarSeleccionados;
      const idx = sel2.indexOf(txId);
      if (reconciliarElimCheck.checked && idx === -1) sel2.push(txId);
      else if (!reconciliarElimCheck.checked && idx !== -1) sel2.splice(idx, 1);
      renderMenuView();
      return;
    }
    const filterDate = e.target.closest("[data-filter-date]");
    if (filterDate) {
      const which = filterDate.getAttribute("data-filter-date");
      if (which === "from") state.advFilters.dateFrom = filterDate.value;
      else state.advFilters.dateTo = filterDate.value;
      return;
    }
    const csvFileInput = e.target.closest("[data-csv-file-input]");
    if (csvFileInput) {
      const file = csvFileInput.files && csvFileInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(ev) {
          const { rows, errors } = parseStatementCSV(String(ev.target.result || ""));
          const result = importStatementRows(rows);
          state.importSummary = { archivo: file.name, errores: errors, creadas: result.creadas, conRegla: result.conRegla, pendientes: result.pendientes };
          renderMenuView();
          renderIfListVisible();
          toast(result.creadas + " transacciones importadas");
        };
        reader.readAsText(file, "UTF-8");
      }
      return;
    }
    const receiptFileInput = e.target.closest("[data-receipt-file-input]");
    if (receiptFileInput && state.boleta) {
      const file = receiptFileInput.files && receiptFileInput.files[0];
      if (file) {
        state.boleta.step = "procesando";
        renderSheet();
        leerBoletaConOCR(file).then(function(resultado) {
          if (!state.boleta || state.boleta.step !== "procesando") return;
          if (resultado.error) {
            toast(resultado.error);
            state.boleta.step = "items";
            renderSheet();
            return;
          }
          state.boleta.items = resultado.items.map(function(it) {
            return { id: nextReceiptItemId(), nombre: it.nombre || "", monto: Math.round(it.monto) || 0 };
          });
          if (resultado.comercio) state.boleta.comercio = resultado.comercio;
          state.boleta.step = "items";
          renderSheet();
        });
      }
      return;
    }
    const reconcileFileInput = e.target.closest("[data-reconcile-file-input]");
    if (reconcileFileInput) {
      const file = reconcileFileInput.files && reconcileFileInput.files[0];
      if (file) {
        state.reconciliar.passwordDraft = "";
        const reader = new FileReader();
        reader.onload = function(ev) {
          tryOpenStatementFile(ev.target.result, file.name, "");
        };
        state.reconciliar.cargando = true;
        state.reconciliar.error = null;
        renderMenuView();
        reader.readAsArrayBuffer(file);
      }
      return;
    }
  });
  async function pedirTipoCambio() {
    const d = state.draftTx;
    if (!d || d.moneda !== "USD") return;
    const cacheado = tipoCambioCacheado(d.fecha);
    if (cacheado) {
      aplicarTipoCambio(d.fecha, cacheado);
      return;
    }
    d.tipoCambioCargando = true;
    renderSheet();
    const fechaPedida = d.fecha;
    const valor = await tipoCambioUSDCLP(fechaPedida);
    if (!state.draftTx || state.draftTx.moneda !== "USD") return;
    state.draftTx.tipoCambioCargando = false;
    if (state.draftTx.fecha !== fechaPedida) {
      renderSheet();
      return;
    }
    aplicarTipoCambio(fechaPedida, valor);
  }
  __name(pedirTipoCambio, "pedirTipoCambio");
  function aplicarTipoCambio(fecha, valor) {
    const d = state.draftTx;
    if (!d || d.fecha !== fecha) return;
    d.tipoCambioCargando = false;
    d.tipoCambio = valor || null;
    d.monto = d.tipoCambio ? convertirUSDaCLP(d.montoOriginal || 0, d.tipoCambio) : 0;
    if (d.categorias[0]) d.categorias[0].monto = d.monto;
    renderSheet();
  }
  __name(aplicarTipoCambio, "aplicarTipoCambio");
  phone.addEventListener("input", function(e) {
    const searchInput = e.target.closest("#tx-search-input");
    if (searchInput) {
      state.searchQuery = searchInput.value;
      const clearBtn = document.getElementById("tx-search-clear");
      if (clearBtn) clearBtn.hidden = !state.searchQuery;
      renderTxResultsOnly();
      return;
    }
    const amtInput = e.target.closest("[data-cat-amount]");
    if (amtInput) {
      const t = getTx(state.openTxId);
      const idx = parseInt(amtInput.getAttribute("data-cat-amount"), 10);
      if (t && t.categorias[idx]) {
        const unit = state.splitCategoryUnit[t.id] || "$";
        const v = safeEvalExpr(amtInput.value);
        if (v !== null) {
          t.categorias[idx].monto = unit === "%" ? Math.round(t.monto * v / 100) : Math.round(v);
          const catRowsWrap = amtInput.closest(".cat-rows");
          const remainingEl = catRowsWrap ? catRowsWrap.querySelector(".split-remaining span:last-child") : null;
          if (remainingEl) {
            const sum = t.categorias.reduce((s, c) => s + c.monto, 0);
            const diff = t.monto - sum;
            remainingEl.textContent = money(diff);
            remainingEl.className = (Math.abs(diff) < 1 ? "ok" : "bad") + " tabular";
          }
        }
      }
      return;
    }
    const cobroAmt = e.target.closest("[data-charge-amount]");
    if (cobroAmt) {
      const t = currentEditableTx();
      const idx = parseInt(cobroAmt.getAttribute("data-charge-amount"), 10);
      if (t && t.porCobrar[idx]) {
        const unit = state.splitCollectUnit[t.id] || "$";
        const v = safeEvalExpr(cobroAmt.value);
        if (v !== null) {
          t.porCobrar[idx].monto = unit === "%" ? Math.round(t.monto * v / 100) : Math.round(v);
          const remainingEl = cobroAmt.closest(".split-block").querySelector(".split-remaining span:last-child");
          if (remainingEl) {
            const totalCobro = receivableTotal(t);
            const tuParte = t.monto - totalCobro;
            remainingEl.textContent = money(tuParte);
            remainingEl.className = (tuParte < 0 ? "bad" : "ok") + " tabular";
          }
        }
      }
      return;
    }
    const shareValueInput = e.target.closest("[data-share-value]");
    if (shareValueInput && state.shareDraft) {
      const id = shareValueInput.getAttribute("data-share-value");
      const d = state.shareDraft;
      d.customValues[id] = shareValueInput.value;
      const t = currentEditableTx();
      if (t) {
        const reparto = computeShareAmounts(t.monto, d);
        const suma = shareAmountsSum(reparto, d.participantesIncluidos);
        const ok = suma === t.monto && d.participantesIncluidos.length > 0;
        const wrap = shareValueInput.closest(".sheet-block");
        if (wrap) {
          const remainingEl = wrap.querySelector(".split-remaining span:last-child");
          if (remainingEl) {
            remainingEl.textContent = money(suma) + " de " + money(t.monto);
            remainingEl.className = (ok ? "ok" : "bad") + " tabular";
          }
          const errEl = wrap.querySelector(".field-error");
          if (errEl) {
            const remaining = t.monto - suma;
            errEl.textContent = ok ? "" : remaining > 0 ? "Faltan " + money(remaining) + " por repartir" : "Sobran " + money(-remaining) + " por repartir";
            errEl.style.display = ok ? "none" : "";
          }
          const confirmBtn = wrap.querySelector("[data-share-confirm]");
          if (confirmBtn) confirmBtn.disabled = !ok;
          if (d.divisionTipo === "iguales") {
            wrap.querySelectorAll("[data-share-computed]").forEach((el) => {
              const pid = el.getAttribute("data-share-computed");
              el.textContent = money(reparto[pid] || 0);
            });
          }
        }
      }
      return;
    }
    const cobroName = e.target.closest("[data-charge-name]");
    if (cobroName) {
      const t = currentEditableTx();
      const idx = parseInt(cobroName.getAttribute("data-charge-name"), 10);
      if (t && t.porCobrar[idx]) {
        t.porCobrar[idx].persona = cobroName.value;
      }
      return;
    }
    const boletaItemNombre = e.target.closest("[data-receipt-item-name]");
    if (boletaItemNombre && state.boleta) {
      const idx = parseInt(boletaItemNombre.getAttribute("data-receipt-item-name"), 10);
      state.boleta.items[idx].nombre = boletaItemNombre.value;
      return;
    }
    const boletaItemMonto = e.target.closest("[data-receipt-item-amount]");
    if (boletaItemMonto && state.boleta) {
      const idx = parseInt(boletaItemMonto.getAttribute("data-receipt-item-amount"), 10);
      const v = safeEvalMoneyExpr(boletaItemMonto.value);
      if (v !== null) {
        state.boleta.items[idx].monto = Math.round(v);
        liveFormatThousands(boletaItemMonto);
        const summaryEl = document.getElementById("boleta-totals-summary");
        if (summaryEl) summaryEl.innerHTML = renderReceiptItemsTotalsSummary();
        const continueBtn = document.querySelector('[data-receipt-goto="asignar"]');
        if (continueBtn) continueBtn.disabled = !(state.boleta.items.length > 0 && receiptTotal() > 0);
      }
      return;
    }
    const receiptTipInput = e.target.closest("[data-receipt-tip-input]");
    if (receiptTipInput && state.boleta) {
      state.boleta.propinaValor = receiptTipInput.value;
      const summaryEl = document.getElementById("boleta-totals-summary");
      if (summaryEl) summaryEl.innerHTML = renderReceiptItemsTotalsSummary();
      return;
    }
    const txFieldMonto = e.target.closest('[data-tx-field="monto"]');
    if (txFieldMonto) {
      const tx = getTx(txFieldMonto.getAttribute("data-tx"));
      if (tx) {
        const oldMonto = tx.monto;
        const newMonto = parseInt(txFieldMonto.value.replace(/\D/g, ""), 10) || 0;
        tx.monto = newMonto;
        if (tx.categorias.length === 1) {
          tx.categorias[0].monto = newMonto;
        } else if (tx.categorias.length > 1) {
          const oldTotal = tx.categorias.reduce((s, c) => s + c.monto, 0);
          if (oldTotal > 0) {
            let asignado = 0;
            tx.categorias.forEach((c, idx) => {
              if (idx === tx.categorias.length - 1) {
                c.monto = newMonto - asignado;
              } else {
                c.monto = Math.round(c.monto / oldTotal * newMonto);
                asignado += c.monto;
              }
            });
          }
        }
        if (tx.tipo === "inversion" && tx.categorias[0] && newMonto !== oldMonto) {
          bumpPlatformValueForContribution(platformIdForInvestmentCat(tx.categorias[0].cat), newMonto - oldMonto);
        }
        liveFormatThousands(txFieldMonto);
        const echoEl = txFieldMonto.closest(".edit-amount-row").querySelector(".edit-amount-echo");
        const txt = (tx.tipo === "ingreso" ? "+" : "") + money(tx.monto);
        if (echoEl) echoEl.textContent = txt;
        const headEl = document.querySelector(".sheet-amount");
        if (headEl) headEl.textContent = txt;
      }
      return;
    }
    const txFieldComercio = e.target.closest('[data-tx-field="comercio"]');
    if (txFieldComercio) {
      const tx = getTx(txFieldComercio.getAttribute("data-tx"));
      if (tx) {
        tx.comercio = txFieldComercio.value;
        const titleEl = document.getElementById("sheet-title-el");
        if (titleEl) titleEl.textContent = tx.comercio;
      }
      return;
    }
    const txFieldFecha = e.target.closest('[data-tx-field="fecha"]');
    if (txFieldFecha && txFieldFecha.value) {
      const tx = getTx(txFieldFecha.getAttribute("data-tx"));
      if (tx) {
        tx.fecha = txFieldFecha.value;
        ensureMonthExists(periodoDeTx(tx));
        const hintEl = document.querySelector(".edit-day-hint");
        if (hintEl) hintEl.textContent = dayLabel(tx.fecha);
        const metaEl = document.querySelector(".sheet-top .meta");
        if (metaEl) metaEl.textContent = dayLabel(tx.fecha) + " \xB7 " + tx.hora + " \xB7 " + paymentMethodInfo(tx.medio).nombre;
      }
      return;
    }
    const txFieldHora = e.target.closest('[data-tx-field="hora"]');
    if (txFieldHora && txFieldHora.value) {
      const tx = getTx(txFieldHora.getAttribute("data-tx"));
      if (tx) {
        tx.hora = txFieldHora.value;
        const metaEl = document.querySelector(".sheet-top .meta");
        if (metaEl) metaEl.textContent = dayLabel(tx.fecha) + " \xB7 " + tx.hora + " \xB7 " + paymentMethodInfo(tx.medio).nombre;
      }
      return;
    }
    const txFieldNota = e.target.closest('[data-tx-field="nota"]');
    if (txFieldNota) {
      const tx = getTx(txFieldNota.getAttribute("data-tx"));
      if (tx) {
        tx.nota = txFieldNota.value;
        const notaEl = document.querySelector(".sheet-top [data-note-echo]");
        if (notaEl) {
          notaEl.textContent = tx.nota;
          notaEl.style.display = tx.nota ? "" : "none";
        }
      }
      return;
    }
    const newPaymentMethodField = e.target.closest("[data-new-payment-method-field]");
    if (newPaymentMethodField) {
      const field = newPaymentMethodField.getAttribute("data-new-payment-method-field");
      if (field === "nombre") state.newPaymentMethodDraft.nombre = newPaymentMethodField.value;
      else if (field === "ultimos4") state.newPaymentMethodDraft.ultimos4 = newPaymentMethodField.value.replace(/\D/g, "").slice(0, 4);
      const saveNewBtn = document.querySelector("[data-save-new-payment-method]");
      if (saveNewBtn) saveNewBtn.disabled = !state.newPaymentMethodDraft.nombre.trim();
      return;
    }
    const budgetGoalInput = e.target.closest("[data-budget-goal-input]");
    if (budgetGoalInput) {
      state.budgetDraft.meta = stripThousandsMarks(budgetGoalInput.value);
      liveFormatThousands(budgetGoalInput);
      return;
    }
    const budgetTotalInput = e.target.closest("[data-budget-total-input]");
    if (budgetTotalInput) {
      state.budgetTotalDraft = stripThousandsMarks(budgetTotalInput.value);
      liveFormatThousands(budgetTotalInput);
      return;
    }
    const spendingGoalsInput = e.target.closest("[data-spending-goals-input]");
    if (spendingGoalsInput) {
      state.spendingGoalsDraft[spendingGoalsInput.getAttribute("data-spending-goals-input")] = spendingGoalsInput.value;
      return;
    }
    const transferInfoInput = e.target.closest("[data-transfer-info-input]");
    if (transferInfoInput) {
      state.transferInfoDraft[transferInfoInput.getAttribute("data-transfer-info-input")] = transferInfoInput.value;
      return;
    }
    const statementPasswordInput = e.target.closest("[data-statement-password-input]");
    if (statementPasswordInput) {
      state.reconciliar.passwordDraft = statementPasswordInput.value;
      return;
    }
    const goalField = e.target.closest("[data-goal-field]");
    if (goalField) {
      const goalFieldName = goalField.getAttribute("data-goal-field");
      const esMonto = goalFieldName === "montoObjetivo" || goalFieldName === "aporteMensualMeta" || goalFieldName === "aportadoInicial";
      state.goalDraft[goalFieldName] = esMonto ? stripThousandsMarks(goalField.value) : goalField.value;
      if (esMonto) liveFormatThousands(goalField);
      return;
    }
    const platformField = e.target.closest("[data-platform-field]");
    if (platformField) {
      const platformFieldName = platformField.getAttribute("data-platform-field");
      const esValor = platformFieldName === "valor";
      state.platformDraft[platformFieldName] = esValor ? stripThousandsMarks(platformField.value) : platformField.value;
      if (esValor) liveFormatThousands(platformField);
      return;
    }
    const newPlatformField = e.target.closest("[data-newplatform-field]");
    if (newPlatformField) {
      const newPlatformFieldName = newPlatformField.getAttribute("data-newplatform-field");
      const esValor = newPlatformFieldName === "valor";
      state.newPlatformDraft[newPlatformFieldName] = esValor ? stripThousandsMarks(newPlatformField.value) : newPlatformField.value;
      if (esValor) liveFormatThousands(newPlatformField);
      return;
    }
    const diaInicioField = e.target.closest("[data-dia-inicio-field]");
    if (diaInicioField) {
      state.diaInicioDraft = diaInicioField.value.replace(/\D/g, "");
      return;
    }
    const catDraftImputa = e.target.closest("[data-cat-draft-imputa]");
    if (catDraftImputa) {
      state.catDraft.imputaAlMesDeLlegada = !!catDraftImputa.checked;
      return;
    }
    const catDraftField = e.target.closest("[data-cat-draft-field]");
    if (catDraftField) {
      state.catDraft[catDraftField.getAttribute("data-cat-draft-field")] = catDraftField.value;
      return;
    }
    const catDraftHue = e.target.closest("[data-cat-draft-hue]");
    if (catDraftHue) {
      state.catDraft.colorHue = parseInt(catDraftHue.value, 10);
      state.catDraft.colorHueTouched = true;
      const swatch = catDraftHue.parentElement ? catDraftHue.parentElement.querySelector(".hue-swatch") : null;
      if (swatch) {
        const css = categoryFillCss(state.catDraft.colorHue);
        swatch.style.background = css;
        swatch.style.color = css;
        swatch.style.borderColor = css;
      }
      return;
    }
    const newPlatformHue = e.target.closest("[data-newplatform-hue]");
    if (newPlatformHue) {
      state.newPlatformDraft.colorHue = parseInt(newPlatformHue.value, 10);
      state.newPlatformDraft.colorHueTouched = true;
      const swatch = newPlatformHue.parentElement ? newPlatformHue.parentElement.querySelector(".hue-swatch") : null;
      if (swatch) {
        const css = categoryFillCss(state.newPlatformDraft.colorHue);
        swatch.style.background = css;
        swatch.style.color = css;
        swatch.style.borderColor = css;
      }
      return;
    }
    const paymentMethodDraftField = e.target.closest("[data-payment-method-draft-field]");
    if (paymentMethodDraftField) {
      state.medioDraft[paymentMethodDraftField.getAttribute("data-payment-method-draft-field")] = paymentMethodDraftField.value;
      return;
    }
    const groupDraftField = e.target.closest("[data-group-draft-field]");
    if (groupDraftField) {
      state.groupDraft[groupDraftField.getAttribute("data-group-draft-field")] = groupDraftField.value;
      return;
    }
    const joinDraftField = e.target.closest("[data-join-draft-field]");
    if (joinDraftField) {
      state.joinDraft[joinDraftField.getAttribute("data-join-draft-field")] = joinDraftField.value;
      return;
    }
    const participantDraftField = e.target.closest("[data-participant-draft-field]");
    if (participantDraftField) {
      state.participantDraft[participantDraftField.getAttribute("data-participant-draft-field")] = participantDraftField.value;
      return;
    }
    const editParticipantName = e.target.closest("[data-edit-participant-name]");
    if (editParticipantName) {
      state.editParticipantDraft = editParticipantName.value;
      const saveBtn = document.querySelector("[data-save-edit-participant]");
      if (saveBtn) saveBtn.disabled = !state.editParticipantDraft.trim();
      return;
    }
    const editContactName = e.target.closest("[data-edit-contact-name]");
    if (editContactName) {
      state.editContactDraft = editContactName.value;
      const saveBtn = document.querySelector("[data-save-edit-contact]");
      if (saveBtn) saveBtn.disabled = !state.editContactDraft.trim();
      return;
    }
    const linkMontoField = e.target.closest("[data-link-monto-field]");
    if (linkMontoField && state.linkFlow) {
      const v = safeEvalMoneyExpr(linkMontoField.value);
      if (v !== null) state.linkFlow.montoDraft = String(v);
      liveFormatThousands(linkMontoField);
      return;
    }
    const manualTransferMonto = e.target.closest('[data-manual-transfer-field="monto"]');
    if (manualTransferMonto && state.manualTransferDraft) {
      const v = safeEvalMoneyExpr(manualTransferMonto.value);
      if (v !== null) state.manualTransferDraft.monto = v;
      liveFormatThousands(manualTransferMonto);
      const confirmBtn = document.querySelector("[data-manual-transfer-confirm]");
      if (confirmBtn) {
        const d = state.manualTransferDraft;
        confirmBtn.disabled = !(d.deId && d.aId && d.deId !== d.aId && d.monto > 0);
      }
      return;
    }
    const planBaseInput = e.target.closest("[data-plan-base-input]");
    if (planBaseInput) {
      PLANNER.base = parseInt(planBaseInput.value.replace(/\D/g, ""), 10) || 0;
      liveFormatThousands(planBaseInput);
      updatePlanCompute();
      return;
    }
    const planGoalPctInput = e.target.closest("[data-plan-goal-pct]");
    if (planGoalPctInput) {
      const metaId = planGoalPctInput.getAttribute("data-plan-goal-id");
      const v = parseFloat(planGoalPctInput.value.replace(",", "."));
      PLANNER.metaPcts[metaId] = isNaN(v) ? 0 : v;
      updatePlanCompute();
      return;
    }
    const projContributionInput = e.target.closest("[data-proj-contribution-input]");
    if (projContributionInput) {
      const raw = projContributionInput.value.trim();
      state.simulatedContribution = raw === "" ? null : parseInt(raw.replace(/\D/g, ""), 10) || 0;
      liveFormatThousands(projContributionInput);
      updateProyeccionCompute();
      return;
    }
    const projReturnInput = e.target.closest("[data-proj-return-input]");
    if (projReturnInput) {
      const v = parseFloat(projReturnInput.value.replace(",", "."));
      PROJECTION_ASSUMPTIONS.retornoAnual = isNaN(v) ? 0 : v;
      updateProyeccionCompute();
      return;
    }
    const tcTx = e.target.closest("[data-tx-tipocambio]");
    if (tcTx) {
      const t = getTx(tcTx.getAttribute("data-tx-tipocambio"));
      if (t && t.montoOriginal) {
        const v = parseFloat(String(tcTx.value).replace(/\./g, "").replace(",", "."));
        const tc = isFinite(v) && v > 0 ? v : null;
        t.tipoCambio = tc || void 0;
        t.monto = tc ? convertirUSDaCLP(t.montoOriginal, tc) : 0;
        if (t.categorias[0]) t.categorias[0].monto = t.monto;
        if (tc && t.estado === "pendiente" && t.categorias.length > 0) t.estado = "confirmado";
        const amtEl = document.querySelector(".sheet-amount");
        if (amtEl) amtEl.textContent = money(t.monto);
        renderIfListVisible();
      }
      return;
    }
    const tcManual = e.target.closest("[data-draft-tipocambio]");
    if (tcManual && state.draftTx) {
      const v = parseFloat(String(tcManual.value).replace(/\./g, "").replace(",", "."));
      state.draftTx.tipoCambio = isFinite(v) && v > 0 ? v : null;
      state.draftTx.monto = state.draftTx.tipoCambio ? convertirUSDaCLP(state.draftTx.montoOriginal || 0, state.draftTx.tipoCambio) : 0;
      if (state.draftTx.categorias[0]) state.draftTx.categorias[0].monto = state.draftTx.monto;
      const sb2 = document.querySelector("[data-save-draft]");
      if (sb2) sb2.disabled = !(state.draftTx.comercio.trim().length > 0 && state.draftTx.monto > 0);
      return;
    }
    const draftField = e.target.closest("[data-draft-field]");
    if (draftField && state.draftTx) {
      const field = draftField.getAttribute("data-draft-field");
      if (field === "comercio") {
        state.draftTx.comercio = draftField.value;
      } else if (field === "fecha") {
        state.draftTx.fecha = draftField.value;
        if (state.draftTx.moneda === "USD") {
          state.draftTx.tipoCambio = null;
          pedirTipoCambio();
        }
      } else if (field === "monto") {
        const v = safeEvalMoneyExpr(draftField.value);
        if (v !== null) {
          if (state.draftTx.moneda === "USD") {
            state.draftTx.montoOriginal = v;
            state.draftTx.monto = state.draftTx.tipoCambio ? convertirUSDaCLP(v, state.draftTx.tipoCambio) : 0;
          } else {
            state.draftTx.monto = v;
          }
          if (state.draftTx.categorias[0]) state.draftTx.categorias[0].monto = state.draftTx.monto;
        }
        liveFormatThousands(draftField);
        if (state.draftTx.moneda === "USD") {
          const cont = document.querySelector("[data-conversion]");
          if (cont) cont.innerHTML = conversionInnerHtml(state.draftTx);
        }
      }
      const saveBtn = document.querySelector("[data-save-draft]");
      if (saveBtn) saveBtn.disabled = !(state.draftTx.comercio.trim().length > 0 && state.draftTx.monto > 0);
      return;
    }
  });
  phone.addEventListener("focusout", function(e) {
    const txFieldStale = e.target.closest('[data-tx-field="monto"], [data-tx-field="fecha"], [data-tx-field="comercio"]');
    if (txFieldStale) {
      render();
      return;
    }
    const amtInput = e.target.closest("[data-cat-amount]");
    if (amtInput) {
      const t = getTx(state.openTxId);
      const idx = parseInt(amtInput.getAttribute("data-cat-amount"), 10);
      if (t && t.categorias[idx]) {
        const unit = state.splitCategoryUnit[t.id] || "$";
        const shown = unit === "%" ? t.categorias[idx].monto / t.monto * 100 : t.categorias[idx].monto;
        amtInput.value = formatEditableNumber(shown);
      }
      return;
    }
    const cobroAmt = e.target.closest("[data-charge-amount]");
    if (cobroAmt) {
      const t = currentEditableTx();
      const idx = parseInt(cobroAmt.getAttribute("data-charge-amount"), 10);
      if (t && t.porCobrar[idx] && t.porCobrar[idx].monto != null) {
        const unit = state.splitCollectUnit[t.id] || "$";
        const shown = unit === "%" ? t.porCobrar[idx].monto / t.monto * 100 : t.porCobrar[idx].monto;
        cobroAmt.value = formatEditableNumber(shown);
      }
      return;
    }
    const draftMonto = e.target.closest('[data-draft-field="monto"]');
    if (draftMonto && state.draftTx) {
      draftMonto.value = state.draftTx.monto ? formatEditableNumber(state.draftTx.monto) : "";
      return;
    }
    const boletaItemMontoOut = e.target.closest("[data-receipt-item-amount]");
    if (boletaItemMontoOut && state.boleta) {
      const idx = parseInt(boletaItemMontoOut.getAttribute("data-receipt-item-amount"), 10);
      const item = state.boleta.items[idx];
      if (item) boletaItemMontoOut.value = formatEditableNumber(item.monto);
      return;
    }
    const planBaseInput = e.target.closest("[data-plan-base-input]");
    if (planBaseInput) {
      planBaseInput.value = moneyPlain(PLANNER.base);
      return;
    }
    const boletaPropinaInputOut = e.target.closest("[data-receipt-tip-input]");
    if (boletaPropinaInputOut && state.boleta && state.boleta.propinaValor !== "") {
      const v = safeEvalExpr(String(state.boleta.propinaValor));
      if (v != null) boletaPropinaInputOut.value = state.boleta.propinaUnit === "%" ? String(v) : formatEditableNumber(v);
      return;
    }
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && (state.openTxId || state.creatingNew || state.filterSheetOpen || state.linkFlow || state.boleta)) closeSheet();
  });
  phone.addEventListener("mousedown", function(e) {
    const btn = e.target.closest("button");
    if (btn) e.preventDefault();
  });
  var SUBTAB_DRAG_THRESHOLD = 6;
  phone.addEventListener("pointerdown", function(e) {
    if (e.button != null && e.button !== 0) return;
    const pill = e.target.closest("[data-summary-sub]");
    const container = document.getElementById("resumen-subtabs");
    if (!pill || !container) return;
    setSubtabDrag({
      id: pill.getAttribute("data-summary-sub"),
      pointerId: e.pointerId,
      startX: e.clientX,
      dragging: false,
      container
    });
  });
  phone.addEventListener("pointermove", function(e) {
    if (!subtabDrag || e.pointerId !== subtabDrag.pointerId) return;
    if (!subtabDrag.dragging) {
      if (Math.abs(e.clientX - subtabDrag.startX) < SUBTAB_DRAG_THRESHOLD) return;
      subtabDrag.dragging = true;
      state.subtabDragId = subtabDrag.id;
      try {
        subtabDrag.container.setPointerCapture(e.pointerId);
      } catch (err) {
      }
      subtabDrag.container.innerHTML = renderSummarySubtabsInner();
    }
    e.preventDefault();
    const hovered = document.elementFromPoint(e.clientX, e.clientY);
    const hoveredPill = hovered && hovered.closest && hovered.closest("[data-summary-sub]");
    if (!hoveredPill) return;
    const hoveredId = hoveredPill.getAttribute("data-summary-sub");
    if (hoveredId === subtabDrag.id) return;
    const order = state.summarySubOrder;
    const from = order.indexOf(subtabDrag.id);
    const to = order.indexOf(hoveredId);
    if (from === -1 || to === -1) return;
    order.splice(from, 1);
    order.splice(to, 0, subtabDrag.id);
    subtabDrag.container.innerHTML = renderSummarySubtabsInner();
  });
  function endSubtabDrag(e) {
    if (!subtabDrag || e.pointerId !== subtabDrag.pointerId) return;
    const wasDragging = subtabDrag.dragging;
    const container = subtabDrag.container;
    try {
      container.releasePointerCapture(e.pointerId);
    } catch (err) {
    }
    setSubtabDrag(null);
    state.subtabDragId = null;
    if (wasDragging) {
      setSuppressNextSubtabClick(true);
      setTimeout(function() {
        setSuppressNextSubtabClick(false);
      }, 0);
      container.innerHTML = renderSummarySubtabsInner();
    }
  }
  __name(endSubtabDrag, "endSubtabDrag");
  phone.addEventListener("pointerup", endSubtabDrag);
  phone.addEventListener("pointercancel", endSubtabDrag);
  var ROW_SWIPE_THRESHOLD_PX = 55;
  var suppressRowSwipeClick = false;
  var rowSwipe = null;
  phone.addEventListener("pointerdown", function(e) {
    if (state.openTxId || state.deleteSheet) return;
    const row = e.target.closest ? e.target.closest(".tx-item[data-tx]") : null;
    if (!row) return;
    rowSwipe = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      txId: row.getAttribute("data-tx"),
      armado: false
    };
  }, { passive: true });
  phone.addEventListener("pointermove", function(e) {
    if (!rowSwipe || e.pointerId !== rowSwipe.pointerId || rowSwipe.armado) return;
    const dx = e.clientX - rowSwipe.startX;
    const dy = e.clientY - rowSwipe.startY;
    if (dx > -ROW_SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return;
    rowSwipe.armado = true;
    suppressRowSwipeClick = true;
    state.swipedTxId = rowSwipe.txId;
    renderIfListVisible();
  }, { passive: true });
  phone.addEventListener("pointerup", function(e) {
    if (rowSwipe && e.pointerId === rowSwipe.pointerId) rowSwipe = null;
  }, { passive: true });
  phone.addEventListener("pointercancel", function(e) {
    if (rowSwipe && e.pointerId === rowSwipe.pointerId) rowSwipe = null;
  }, { passive: true });
  var EDGE_ZONE_PX = 24;
  var EDGE_SWIPE_THRESHOLD_PX = 80;
  var EDGE_SWIPE_VELOCITY_PXMS = 0.5;
  var edgeSwipe = null;
  phone.addEventListener("pointerdown", function(e) {
    if (e.button != null && e.button !== 0) return;
    if (edgeSwipe || sheetDrag) return;
    if (overlayEl().classList.contains("open")) return;
    if (navDepth() === 0) return;
    if (e.clientX > EDGE_ZONE_PX) return;
    edgeSwipe = { pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, startTime: Date.now(), dragging: false, rejected: false };
  });
  phone.addEventListener("pointermove", function(e) {
    if (!edgeSwipe || e.pointerId !== edgeSwipe.pointerId || edgeSwipe.rejected) return;
    const dx = e.clientX - edgeSwipe.startX;
    const dy = e.clientY - edgeSwipe.startY;
    if (!edgeSwipe.dragging) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dy) >= Math.abs(dx) || dx <= 0) {
        edgeSwipe.rejected = true;
        return;
      }
      edgeSwipe.dragging = true;
      try {
        phone.setPointerCapture(e.pointerId);
      } catch (err) {
      }
      const frame = navPeek();
      const peekEl = document.getElementById("view-root-peek");
      if (frame && peekEl) {
        const html = capturePeekHTML(frame);
        if (html != null) {
          peekEl.innerHTML = html;
          peekEl.hidden = false;
        }
      }
      const rootEl2 = document.getElementById("view-root");
      if (rootEl2) rootEl2.style.transition = "none";
    }
    e.preventDefault();
    const rootEl = document.getElementById("view-root");
    if (rootEl) rootEl.style.transform = "translateX(" + Math.max(0, Math.min(dx, window.innerWidth)) + "px)";
  });
  function endEdgeSwipe(e) {
    if (!edgeSwipe || e.pointerId !== edgeSwipe.pointerId) return;
    const wasDragging = edgeSwipe.dragging;
    const dx = e.clientX - edgeSwipe.startX;
    const velocity = dx / Math.max(1, Date.now() - edgeSwipe.startTime);
    try {
      phone.releasePointerCapture(e.pointerId);
    } catch (err) {
    }
    edgeSwipe = null;
    if (!wasDragging) return;
    const rootEl = document.getElementById("view-root");
    const peekEl = document.getElementById("view-root-peek");
    if (!rootEl) return;
    rootEl.style.transition = "";
    if (dx > EDGE_SWIPE_THRESHOLD_PX || velocity > EDGE_SWIPE_VELOCITY_PXMS) {
      rootEl.style.transform = "translateX(100%)";
      setTimeout(function() {
        navigateBack();
        rootEl.style.transform = "";
        if (peekEl) {
          peekEl.hidden = true;
          peekEl.innerHTML = "";
        }
      }, 220);
    } else {
      rootEl.style.transform = "";
      setTimeout(function() {
        if (peekEl) {
          peekEl.hidden = true;
          peekEl.innerHTML = "";
        }
      }, 220);
    }
  }
  __name(endEdgeSwipe, "endEdgeSwipe");
  phone.addEventListener("pointerup", endEdgeSwipe);
  phone.addEventListener("pointercancel", endEdgeSwipe);
  var SHEET_DISMISS_THRESHOLD_PX = 120;
  var SHEET_DISMISS_VELOCITY_PXMS = 0.6;
  var sheetDrag = null;
  phone.addEventListener("pointerdown", function(e) {
    if (e.button != null && e.button !== 0) return;
    if (sheetDrag || edgeSwipe) return;
    if (!overlayEl().classList.contains("open")) return;
    const onHandle = !!e.target.closest(".sheet-handle");
    const contentEl = document.getElementById("sheet-content");
    const onContentAtTop = !onHandle && !!e.target.closest("#sheet-content") && !!contentEl && contentEl.scrollTop <= 0;
    if (!onHandle && !onContentAtTop) return;
    sheetDrag = { pointerId: e.pointerId, startY: e.clientY, startTime: Date.now(), dragging: false };
  });
  phone.addEventListener("pointermove", function(e) {
    if (!sheetDrag || e.pointerId !== sheetDrag.pointerId) return;
    const dy = e.clientY - sheetDrag.startY;
    if (!sheetDrag.dragging) {
      if (dy < 8) return;
      sheetDrag.dragging = true;
      try {
        phone.setPointerCapture(e.pointerId);
      } catch (err) {
      }
      const sheetEl2 = document.getElementById("sheet");
      if (sheetEl2) sheetEl2.style.transition = "none";
    }
    e.preventDefault();
    const sheetEl = document.getElementById("sheet");
    if (sheetEl) sheetEl.style.transform = "translateY(" + Math.max(0, dy) + "px)";
  });
  function endSheetDrag(e) {
    if (!sheetDrag || e.pointerId !== sheetDrag.pointerId) return;
    const wasDragging = sheetDrag.dragging;
    const dy = e.clientY - sheetDrag.startY;
    const velocity = dy / Math.max(1, Date.now() - sheetDrag.startTime);
    try {
      phone.releasePointerCapture(e.pointerId);
    } catch (err) {
    }
    sheetDrag = null;
    if (!wasDragging) return;
    const sheetEl = document.getElementById("sheet");
    if (!sheetEl) return;
    sheetEl.style.transition = "";
    if (dy > SHEET_DISMISS_THRESHOLD_PX || velocity > SHEET_DISMISS_VELOCITY_PXMS) {
      const sheetHeight = sheetEl.getBoundingClientRect().height || window.innerHeight;
      sheetEl.style.transform = "translateY(" + sheetHeight + "px)";
      setTimeout(function() {
        closeSheet();
        renderSheet();
      }, 260);
    } else {
      sheetEl.style.transform = "";
    }
  }
  __name(endSheetDrag, "endSheetDrag");
  phone.addEventListener("pointerup", endSheetDrag);
  phone.addEventListener("pointercancel", endSheetDrag);
  try {
    history.pushState({ navRoot: true }, "");
  } catch (err) {
  }
  window.addEventListener("popstate", function() {
    navigateBack();
  });
  function overlayEl() {
    return document.getElementById("sheet-overlay");
  }
  __name(overlayEl, "overlayEl");
  function renderIfListVisible() {
    if (state.tab === "transacciones") renderTransactionsView();
    else if (state.tab === "resumen") renderSummarySubContent();
  }
  __name(renderIfListVisible, "renderIfListVisible");

  // src/supabase.ts
  var SUPABASE_URL = "https://wuxdctmhbuttzssiknkt.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_uLIIyeomS52mPIie__KvAA_ErW-lYhb";
  var VAPID_PUBLIC_KEY = "BBVwNyDtQKLPpTNpIRMLpl13w9_3ucBwbZKyStc-v5LFU3shPh9Q7HfrmDxR4m60riF1-3dGth9Iwe3BOTgF_uk";
  var PUSH_WORKER_URL = "https://curly-thunder-b4c6.talajesu.workers.dev";
  var OCR_WORKER_URL = PUSH_WORKER_URL;
  function boletaWorkerConfigured() {
    return typeof OCR_WORKER_URL === "string" && OCR_WORKER_URL.indexOf("PEGA_AQUI") === -1;
  }
  __name(boletaWorkerConfigured, "boletaWorkerConfigured");
  var sb = null;
  function setSb(v) {
    sb = v;
  }
  __name(setSb, "setSb");
  var currentUser = null;
  var currentHouseholdId = null;
  var authMode = "login";
  var suppressAutoSave = true;
  var saveTimer = null;
  var lastSavedBlobJSON = null;
  function emptyAppStateBlob() {
    const ym = periodoActual();
    const catsBase = {};
    Object.keys(CATEGORY_SEED_DEFAULTS).forEach(function(k) {
      catsBase[k] = Object.assign({}, CATEGORY_SEED_DEFAULTS[k]);
    });
    const monthLabelObj = {};
    monthLabelObj[ym] = monthLabelFor(ym);
    return {
      transacciones: [],
      categorias: catsBase,
      mediosPago: { efectivo: { nombre: "Efectivo", corto: "Efectivo", icon: "cash" } },
      presupuestos: {},
      monthlyBudgetTotal: 0,
      metasGastoPct: { fijo: 45, variable: 17 },
      datosTransferencia: { nombre: "", rut: "", banco: "", tipoCuenta: "", numeroCuenta: "", email: "" },
      metasInversion: [],
      plataformas: {},
      planificador: { base: 0, metaPcts: {} },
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
  __name(emptyAppStateBlob, "emptyAppStateBlob");
  function deepClone(v) {
    return JSON.parse(JSON.stringify(v));
  }
  __name(deepClone, "deepClone");
  function buildFullStateBlob() {
    return deepClone({
      // sharedByOthers is never persisted -- it's recalculated on its own from gastos_compartidos/
      // gasto_reparto every time (see syncSharedExpenses), so it can never end up
      // out of sync with the real source or duplicated.
      transacciones: TRANSACTIONS.filter((t) => !t.sharedByOthers),
      categorias: CATEGORIES,
      mediosPago: PAYMENT_METHODS,
      presupuestos: BUDGETS,
      monthlyBudgetTotal,
      metasGastoPct: SPENDING_GOAL_PCT,
      datosTransferencia: TRANSFER_INFO,
      metasInversion: INVESTMENT_GOALS,
      plataformas: PLATFORM_DATA,
      planificador: PLANNER,
      metasTotalChecks: TOTAL_GOAL_CHECKS,
      presupuestoAvisosEnviados: BUDGET_ALERTS_SENT,
      notasCategoria: NOTAS_CATEGORIA,
      diaInicioPeriodo: getDiaInicioPeriodo(),
      months: MONTHS,
      monthLabel: MONTH_LABEL,
      contactos: CONTACTS,
      reglasGrupoCategoria: GROUP_CATEGORY_RULES,
      ultimoRespaldo
    });
  }
  __name(buildFullStateBlob, "buildFullStateBlob");
  function applyStateBlob(blob) {
    Object.keys(CATEGORIES).forEach(function(k) {
      delete CATEGORIES[k];
    });
    const categoriasBlob = blob.categorias && Object.keys(blob.categorias).length ? blob.categorias : deepClone(CATEGORY_SEED_DEFAULTS);
    Object.assign(CATEGORIES, categoriasBlob);
    Object.keys(CATEGORIES).forEach(function(k) {
      CATEGORIES[k].colorHue = migrateLegacyCategoryColor(CATEGORIES[k]);
      delete CATEGORIES[k].color;
    });
    Object.keys(PAYMENT_METHODS).forEach(function(k) {
      delete PAYMENT_METHODS[k];
    });
    const mediosBlob = blob.mediosPago && Object.keys(blob.mediosPago).length ? blob.mediosPago : { efectivo: { nombre: "Efectivo", corto: "Efectivo", icon: "cash" } };
    Object.assign(PAYMENT_METHODS, mediosBlob);
    setDiaInicioPeriodo(blob.diaInicioPeriodo);
    setTransactions(blob.transacciones || []);
    TRANSACTIONS.forEach(function(t) {
      if (t.estado === "pendiente" && t.categorias.length > 0) t.estado = "confirmado";
    });
    const NOTA_IMPORT_LEGADA = "Importado autom\xE1ticamente desde tu correo";
    TRANSACTIONS.forEach(function(t) {
      if (t.importadoEmail && t.nota === NOTA_IMPORT_LEGADA) t.nota = "";
    });
    TRANSACTIONS.forEach(function(t) {
      if (t.cuotas && t.cuotas.montoTotal == null) {
        const montoTotal = t.monto;
        t.cuotas.montoTotal = montoTotal;
        applyCuotaMonto(t, Math.round(montoTotal / t.cuotas.total));
        regenerateInstallmentsFor(t.id);
      }
    });
    setContacts(blob.contactos || []);
    setNotasCategoria(blob.notasCategoria || {});
    setUltimoRespaldo2(blob.ultimoRespaldo || null);
    setGroupCategoryRules(blob.reglasGrupoCategoria || {});
    setBudgets(blob.presupuestos || {});
    setMonthlyBudgetTotal(blob.monthlyBudgetTotal || 0);
    setSpendingGoalPct(blob.metasGastoPct || { fijo: 45, variable: 17 });
    setTransferInfo(blob.datosTransferencia || { nombre: "", rut: "", banco: "", tipoCuenta: "", numeroCuenta: "", email: "" });
    setInvestmentGoals(blob.metasInversion || []);
    setPlatformData(blob.plataformas || {});
    setTotalGoalChecks(blob.metasTotalChecks || {});
    setBudgetAlertsSent(blob.presupuestoAvisosEnviados || {});
    const ym = periodoActual();
    const meses = blob.months && blob.months.length ? blob.months.slice().sort() : [ym];
    MONTHS.length = 0;
    meses.forEach(function(m) {
      MONTHS.push(m);
    });
    Object.keys(MONTH_LABEL).forEach(function(k) {
      delete MONTH_LABEL[k];
    });
    const ml = blob.monthLabel || {};
    MONTHS.forEach(function(m) {
      MONTH_LABEL[m] = ml[m] || monthLabelFor(m);
    });
    asegurarPeriodosDeTransacciones();
    setPlanner(blob.planificador || getPlannerDefaults());
    setGoalIdCounter(INVESTMENT_GOALS.reduce(function(mx, m) {
      const n = parseInt(String(m.id).replace(/[^0-9]/g, ""), 10);
      return isNaN(n) ? mx : Math.max(mx, n);
    }, 0));
    setImportIdCounter(TRANSACTIONS.reduce(function(mx, t) {
      const m = /^(?:timp|trec|temail)(\d+)$/.exec(t.id);
      if (!m) return mx;
      const n = parseInt(m[1], 10);
      return isNaN(n) ? mx : Math.max(mx, n);
    }, 0));
    state.monthIndex = currentMonthIndex();
    state.tab = "transacciones";
    state.summarySub = "balance";
    state.menuSection = null;
    state.openTxId = null;
    state.creatingNew = false;
    state.draftTx = null;
    state.categoryFilter = null;
    state.categoryFilterMonth = null;
    state.evolutionSelectedMonth = null;
    state.editingPlatformId = null;
    state.creatingPlatform = false;
    state.confirmDeletePlatformId = null;
    state.confirmArchivePlatformId = null;
    state.confirmDeleteTxId = null;
    state.demoMode = false;
  }
  __name(applyStateBlob, "applyStateBlob");
  var syncHideTimer = null;
  function updateSyncIndicator(status) {
    const el = document.getElementById("sync-indicator");
    if (!el) return;
    clearTimeout(syncHideTimer);
    el.classList.toggle("error", status === "error" || status === "demasiado-grande");
    if (status === "demasiado-grande") {
      el.hidden = false;
      el.textContent = "Tus datos no caben \u2014 borra algo viejo";
    } else if (status === "error") {
      el.hidden = false;
      el.textContent = "Sin conexi\xF3n \u2014 no se guard\xF3";
    } else {
      el.hidden = true;
    }
  }
  __name(updateSyncIndicator, "updateSyncIndicator");
  var MAX_BYTES_BLOB = 2097152;
  function bytesDe(texto) {
    if (texto.length < MAX_BYTES_BLOB / 3) return texto.length;
    return new TextEncoder().encode(texto).length;
  }
  __name(bytesDe, "bytesDe");
  function esErrorDeTamano(error) {
    if (!error) return false;
    if (error.code === "23514") return true;
    return /el máximo es/i.test(String(error.message || ""));
  }
  __name(esErrorDeTamano, "esErrorDeTamano");
  async function writeStateToSupabase() {
    if (!sb || !currentHouseholdId) return true;
    const blobJSON = JSON.stringify(buildFullStateBlob());
    if (bytesDe(blobJSON) > MAX_BYTES_BLOB) {
      console.error("Pitucas sin lucas \u2014 el blob supera el techo de", MAX_BYTES_BLOB, "bytes");
      updateSyncIndicator("demasiado-grande");
      return false;
    }
    if (blobJSON === lastSavedBlobJSON) return true;
    updateSyncIndicator("saving");
    try {
      const { error } = await sb.from("app_state").update({
        data: JSON.parse(blobJSON),
        updated_at: (/* @__PURE__ */ new Date()).toISOString(),
        updated_by: currentUser ? currentUser.id : null
      }).eq("household_id", currentHouseholdId);
      if (error) {
        console.error("Pitucas sin lucas \u2014 error guardando en Supabase:", error);
        updateSyncIndicator(esErrorDeTamano(error) ? "demasiado-grande" : "error");
        return false;
      }
      lastSavedBlobJSON = blobJSON;
      updateSyncIndicator("saved");
      checkBudgetPushAlerts();
      return true;
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error de red guardando en Supabase:", err);
      updateSyncIndicator("error");
      return false;
    }
  }
  __name(writeStateToSupabase, "writeStateToSupabase");
  async function rotarImportToken() {
    if (!sb || !currentHouseholdId) return false;
    try {
      const { data, error } = await sb.rpc("rotar_import_token");
      if (error) throw error;
      if (!data) throw new Error("el servidor no devolvi\xF3 un c\xF3digo nuevo");
      state.importToken = data;
      return true;
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error rotando el c\xF3digo de importaci\xF3n:", err);
      return false;
    }
  }
  __name(rotarImportToken, "rotarImportToken");
  async function loadHistorialSnapshots() {
    if (!sb || !currentHouseholdId) {
      state.historialSnapshots = [];
      state.historialLoading = false;
      return;
    }
    state.historialLoading = true;
    state.historialError = null;
    try {
      const { data, error } = await sb.from("app_state_historial").select("id, snapshot_at, n_transacciones, peso_bytes").eq("household_id", currentHouseholdId).order("snapshot_at", { ascending: false });
      if (error) throw error;
      state.historialSnapshots = data || [];
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error cargando el historial:", err);
      state.historialError = "No se pudo cargar el historial. Revisa tu conexi\xF3n e intenta de nuevo.";
      state.historialSnapshots = [];
    }
    state.historialLoading = false;
  }
  __name(loadHistorialSnapshots, "loadHistorialSnapshots");
  async function restaurarSnapshot(snapshotId) {
    if (!sb || !currentHouseholdId) return false;
    try {
      suppressAutoSave = true;
      clearTimeout(saveTimer);
      const { error } = await sb.rpc("restaurar_snapshot", { p_snapshot_id: snapshotId });
      if (error) throw error;
      const { data: stateRow, error: readErr } = await sb.from("app_state").select("data").eq("household_id", currentHouseholdId).single();
      if (readErr) throw readErr;
      applyStateBlob(stateRow && stateRow.data || emptyAppStateBlob());
      lastSavedBlobJSON = JSON.stringify(buildFullStateBlob());
      return true;
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error restaurando el respaldo:", err);
      return false;
    } finally {
      setTimeout(function() {
        suppressAutoSave = false;
      }, 0);
    }
  }
  __name(restaurarSnapshot, "restaurarSnapshot");
  function scheduleSave() {
    if (suppressAutoSave || !sb || !currentHouseholdId) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(writeStateToSupabase, 1200);
  }
  __name(scheduleSave, "scheduleSave");
  function showAuthError(msg) {
    const el = document.getElementById("auth-error");
    el.textContent = msg;
    el.hidden = false;
  }
  __name(showAuthError, "showAuthError");
  function clearAuthError() {
    const el = document.getElementById("auth-error");
    el.hidden = true;
    el.textContent = "";
  }
  __name(clearAuthError, "clearAuthError");
  function showAuthHint(msg, success) {
    const el = document.getElementById("auth-hint");
    el.textContent = msg;
    el.hidden = false;
    el.classList.toggle("success", !!success);
  }
  __name(showAuthHint, "showAuthHint");
  function clearAuthHint() {
    const el = document.getElementById("auth-hint");
    el.hidden = true;
    el.textContent = "";
    el.classList.remove("success");
  }
  __name(clearAuthHint, "clearAuthHint");
  function setAuthLoading(isLoading) {
    const btn = document.getElementById("auth-submit-btn");
    btn.disabled = isLoading;
    btn.textContent = isLoading ? "Un momento\u2026" : authMode === "login" ? "Iniciar sesi\xF3n" : "Crear cuenta";
  }
  __name(setAuthLoading, "setAuthLoading");
  function showAuthChecking() {
    document.getElementById("auth-checking").hidden = false;
    document.getElementById("auth-content").hidden = true;
  }
  __name(showAuthChecking, "showAuthChecking");
  function showAuthForm() {
    document.getElementById("auth-checking").hidden = true;
    document.getElementById("auth-content").hidden = false;
    document.getElementById("auth-recovery-content").hidden = true;
  }
  __name(showAuthForm, "showAuthForm");
  function switchAuthMode(mode) {
    authMode = mode;
    clearAuthError();
    clearAuthHint();
    document.querySelectorAll("[data-auth-tab]").forEach(function(b) {
      b.classList.toggle("active", b.getAttribute("data-auth-tab") === mode);
    });
    document.getElementById("auth-password").setAttribute("autocomplete", mode === "signup" ? "new-password" : "current-password");
    document.getElementById("auth-forgot-btn").hidden = mode !== "login";
    setAuthLoading(false);
  }
  __name(switchAuthMode, "switchAuthMode");
  function translateAuthError(err) {
    const msg = err && err.message || "";
    if (/Invalid login credentials/i.test(msg)) return "Correo o contrase\xF1a incorrectos.";
    if (/User already registered/i.test(msg)) return "Ya existe una cuenta con ese correo \u2014 intenta iniciar sesi\xF3n.";
    if (/Password should be at least|password.*6/i.test(msg)) return "La contrase\xF1a debe tener al menos 6 caracteres.";
    if (/Unable to validate email|invalid.*email/i.test(msg)) return "Ese correo no parece v\xE1lido.";
    if (/Failed to fetch|NetworkError|network/i.test(msg)) return "No se pudo conectar. Revisa tu internet e intenta de nuevo.";
    if (/provider is not enabled|Unsupported provider/i.test(msg)) return "El login con Google todav\xEDa no est\xE1 activado en el servidor.";
    if (/security purposes.*after|rate limit/i.test(msg)) return "Espera un momento antes de volver a intentarlo.";
    return msg || "Ocurri\xF3 un error inesperado. Intenta de nuevo.";
  }
  __name(translateAuthError, "translateAuthError");
  async function handleGoogleSignIn() {
    if (!sb) {
      showAuthError("No se pudo cargar la conexi\xF3n con el servidor. Recarga la p\xE1gina.");
      return;
    }
    clearAuthError();
    clearAuthHint();
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + window.location.pathname }
    });
    if (error) showAuthError(translateAuthError(error));
  }
  __name(handleGoogleSignIn, "handleGoogleSignIn");
  var inPasswordRecovery = false;
  function showAuthRecoveryForm() {
    document.getElementById("auth-content").hidden = true;
    document.getElementById("auth-recovery-content").hidden = false;
  }
  __name(showAuthRecoveryForm, "showAuthRecoveryForm");
  async function handleForgotPassword() {
    if (!sb) {
      showAuthError("No se pudo cargar la conexi\xF3n con el servidor. Recarga la p\xE1gina.");
      return;
    }
    const email = document.getElementById("auth-email").value.trim();
    clearAuthError();
    clearAuthHint();
    if (!email) {
      showAuthError('Escribe tu correo arriba primero, y despu\xE9s toca "\xBFOlvidaste tu contrase\xF1a?".');
      return;
    }
    setAuthLoading(true);
    const { error } = await sb.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + window.location.pathname
    });
    setAuthLoading(false);
    if (error) {
      showAuthError(translateAuthError(error));
      return;
    }
    showAuthHint("Te mandamos un correo a " + email + " con un link para elegir una contrase\xF1a nueva.", true);
  }
  __name(handleForgotPassword, "handleForgotPassword");
  function showRecoveryError(msg) {
    const el = document.getElementById("auth-recovery-error");
    el.textContent = msg;
    el.hidden = false;
  }
  __name(showRecoveryError, "showRecoveryError");
  function clearRecoveryError() {
    const el = document.getElementById("auth-recovery-error");
    el.hidden = true;
    el.textContent = "";
  }
  __name(clearRecoveryError, "clearRecoveryError");
  async function handlePasswordRecoverySubmit() {
    if (!sb) return;
    const password = document.getElementById("auth-recovery-password").value;
    clearRecoveryError();
    if (password.length < 6) {
      showRecoveryError("La contrase\xF1a debe tener al menos 6 caracteres.");
      return;
    }
    const btn = document.getElementById("auth-recovery-submit-btn");
    btn.disabled = true;
    btn.textContent = "Un momento\u2026";
    const { error } = await sb.auth.updateUser({ password });
    btn.disabled = false;
    btn.textContent = "Guardar y entrar";
    if (error) {
      showRecoveryError(translateAuthError(error));
      return;
    }
    inPasswordRecovery = false;
    document.getElementById("auth-recovery-content").hidden = true;
    const { data } = await sb.auth.getSession();
    if (data && data.session && data.session.user) onAuthenticated(data.session.user);
  }
  __name(handlePasswordRecoverySubmit, "handlePasswordRecoverySubmit");
  async function handleAuthSubmit() {
    if (!sb) {
      showAuthError("No se pudo cargar la conexi\xF3n con el servidor. Recarga la p\xE1gina.");
      return;
    }
    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;
    clearAuthError();
    clearAuthHint();
    if (!email || !password) {
      showAuthError("Completa tu correo y tu contrase\xF1a.");
      return;
    }
    if (password.length < 6) {
      showAuthError("La contrase\xF1a debe tener al menos 6 caracteres.");
      return;
    }
    setAuthLoading(true);
    try {
      if (authMode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await sb.auth.signUp({ email, password });
        if (error) throw error;
        if (!data.session) {
          setAuthLoading(false);
          switchAuthMode("login");
          showAuthHint("Cuenta creada \u2014 revisa tu correo (" + email + ") para confirmarla, y despu\xE9s inicia sesi\xF3n aqu\xED.", true);
          return;
        }
      }
    } catch (err) {
      setAuthLoading(false);
      showAuthError(translateAuthError(err));
    }
  }
  __name(handleAuthSubmit, "handleAuthSubmit");
  async function onAuthenticated(user) {
    if (inPasswordRecovery) {
      showAuthForm();
      showAuthRecoveryForm();
      return;
    }
    if (currentUser && currentUser.id === user.id) return;
    currentUser = user;
    setAuthLoading(true);
    showAuthHint("Cargando tus datos\u2026", false);
    try {
      const { data: memberRows, error: memberErr } = await sb.from("household_members").select("household_id").eq("user_id", user.id).limit(1);
      if (memberErr) throw memberErr;
      if (!memberRows || !memberRows.length) {
        throw new Error("Tu cuenta todav\xEDa no tiene un hogar asociado. Cierra sesi\xF3n, espera unos segundos y vuelve a entrar \u2014 se crea autom\xE1ticamente al registrarte.");
      }
      currentHouseholdId = memberRows[0].household_id;
      try {
        const { data: hhRow, error: hhErr } = await sb.from("households").select("import_token").eq("id", currentHouseholdId).single();
        if (!hhErr && hhRow) {
          state.importToken = hhRow.import_token;
          state.emailImportLoaded = true;
        }
      } catch (e) {
        console.error("Pitucas sin lucas \u2014 error precargando el c\xF3digo de importaci\xF3n:", e);
      }
      const { data: stateRow, error: stateErr } = await sb.from("app_state").select("data").eq("household_id", currentHouseholdId).single();
      if (stateErr) throw stateErr;
      const blob = stateRow && stateRow.data || {};
      suppressAutoSave = true;
      if (!blob || !Object.keys(blob).length) {
        applyStateBlob(emptyAppStateBlob());
        lastSavedBlobJSON = null;
        await writeStateToSupabase();
      } else {
        applyStateBlob(blob);
        lastSavedBlobJSON = JSON.stringify(buildFullStateBlob());
      }
      document.getElementById("auth-gate").hidden = true;
      clearAuthError();
      clearAuthHint();
      render();
      setTimeout(function() {
        suppressAutoSave = false;
        absorbImportedRows();
        loadSharedExpenses();
        subscribeToGroupsLive();
      }, 0);
    } catch (err) {
      console.error("Pitucas sin lucas \u2014 error cargando datos del hogar:", err);
      setAuthLoading(false);
      showAuthForm();
      showAuthError(translateAuthError(err));
    }
  }
  __name(onAuthenticated, "onAuthenticated");
  function resetToLoggedOutState() {
    suppressAutoSave = true;
    applyStateBlob(emptyAppStateBlob());
    setGroups([]);
    setGroupParticipants([]);
    setSharedExpenses([]);
    setPaidBalances([]);
    setCategoryMappings([]);
    state.workspace = "personal";
    state.openGroupId = null;
    if (groupsRealtimeChannel && sb) {
      sb.removeChannel(groupsRealtimeChannel);
      setGroupsRealtimeChannel(null);
    }
    state.emailImportLoaded = false;
    state.emailImportError = null;
    state.importToken = null;
    state.notifLoaded = false;
    state.notifError = null;
    state.notifSubscribed = false;
    state.notifBusy = false;
    state.notifTestBusy = false;
    state.notifTestResult = null;
    document.getElementById("auth-email").value = "";
    document.getElementById("auth-password").value = "";
    document.getElementById("auth-recovery-password").value = "";
    inPasswordRecovery = false;
    clearAuthError();
    clearAuthHint();
    switchAuthMode("login");
    document.getElementById("auth-gate").hidden = false;
    showAuthForm();
    setTimeout(function() {
      suppressAutoSave = false;
    }, 0);
  }
  __name(resetToLoggedOutState, "resetToLoggedOutState");
  async function handleLogout() {
    clearTimeout(saveTimer);
    if (currentHouseholdId) await writeStateToSupabase();
    if (sb) await sb.auth.signOut();
    currentUser = null;
    currentHouseholdId = null;
    resetToLoggedOutState();
  }
  __name(handleLogout, "handleLogout");
  function initSupabaseAuth() {
    sb = typeof window !== "undefined" && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
    if ((window.location.hash + window.location.search).indexOf("type=recovery") !== -1) {
      inPasswordRecovery = true;
    }
    const syncIndicatorEl = document.getElementById("sync-indicator");
    const autoSaveObserver = new MutationObserver(function(mutList) {
      const soloIndicador = syncIndicatorEl && mutList.every(function(m) {
        return m.target === syncIndicatorEl || syncIndicatorEl.contains(m.target);
      });
      if (soloIndicador) return;
      scheduleSave();
    });
    autoSaveObserver.observe(phone, { childList: true, subtree: true, characterData: true });
    document.addEventListener("visibilitychange", function() {
      if (document.hidden && saveTimer) {
        clearTimeout(saveTimer);
        writeStateToSupabase();
      }
    });
    document.getElementById("auth-form").addEventListener("submit", function(e) {
      e.preventDefault();
      handleAuthSubmit();
    });
    document.getElementById("auth-google-btn").addEventListener("click", function() {
      handleGoogleSignIn();
    });
    document.getElementById("auth-forgot-btn").addEventListener("click", function() {
      handleForgotPassword();
    });
    document.getElementById("auth-recovery-form").addEventListener("submit", function(e) {
      e.preventDefault();
      handlePasswordRecoverySubmit();
    });
    if (sb) {
      sb.auth.onAuthStateChange(function(event, session) {
        if (event === "PASSWORD_RECOVERY") {
          inPasswordRecovery = true;
          showAuthForm();
          showAuthRecoveryForm();
          return;
        }
        if (event === "SIGNED_OUT") {
          if (currentUser) {
            currentUser = null;
            currentHouseholdId = null;
            resetToLoggedOutState();
          }
          return;
        }
        if (session && session.user) onAuthenticated(session.user);
      });
      sb.auth.getSession().then(function(res) {
        const session = res && res.data && res.data.session;
        if (session && session.user) onAuthenticated(session.user);
        else {
          setAuthLoading(false);
          showAuthForm();
        }
      }).catch(function(err) {
        console.error("Pitucas sin lucas \u2014 error obteniendo la sesi\xF3n:", err);
        setAuthLoading(false);
        showAuthForm();
        showAuthError("No se pudo conectar con el servidor. Revisa tu internet y recarga la p\xE1gina.");
      });
    } else {
      setAuthLoading(false);
      showAuthForm();
      showAuthError("No se pudo cargar la librer\xEDa de conexi\xF3n (revisa tu internet y recarga la p\xE1gina).");
    }
  }
  __name(initSupabaseAuth, "initSupabaseAuth");

  // src/views/grupos.ts
  function avatarHtml(nombre, color, size) {
    const s = size || 28;
    const inicial = esc((nombre || "?").trim().charAt(0).toUpperCase() || "?");
    const c = esc(color || "lavender");
    return '<span class="avatar-circle" style="width:' + s + "px;height:" + s + "px;font-size:" + Math.round(s * 0.42) + "px;--fill:var(--cat-" + c + "-fill);--ink:var(--cat-" + c + '-ink);">' + inicial + "</span>";
  }
  __name(avatarHtml, "avatarHtml");
  function groupScreenHead(title) {
    return '<div class="menu-screen-head"><button class="menu-back-btn" data-group-back aria-label="Volver a Grupos">' + ICONS.chevL + '</button><h2 class="menu-screen-title">' + esc(title) + "</h2></div>";
  }
  __name(groupScreenHead, "groupScreenHead");
  function myParticipantInGroup(groupId) {
    if (!currentUser) return null;
    return GROUP_PARTICIPANTS.find((p) => p.grupo_id === groupId && p.user_id === currentUser.id) || null;
  }
  __name(myParticipantInGroup, "myParticipantInGroup");
  function defaultShareDraft(txId, groupId) {
    const gid = groupId || (GROUPS[0] ? GROUPS[0].id : null);
    if (!gid) return null;
    const participantes = participantsOfGroup(gid);
    const mi = myParticipantInGroup(gid);
    return {
      txId,
      groupId: gid,
      divisionTipo: "iguales",
      pagadoPorId: mi ? mi.id : participantes[0] ? participantes[0].id : null,
      participantesIncluidos: participantes.map((p) => p.id),
      customValues: {},
      extraParticipants: []
    };
  }
  __name(defaultShareDraft, "defaultShareDraft");
  function shareDraftForTx(tx) {
    const catId = tx.categorias[0] ? tx.categorias[0].cat : null;
    const regla = catId ? GROUP_CATEGORY_RULES[catId] : null;
    if (!regla || !GROUPS.find((g) => g.id === regla.groupId)) return defaultShareDraft(tx.id);
    const participantes = participantsOfGroup(regla.groupId);
    if (!participantes.length) return defaultShareDraft(tx.id);
    const idsValidos = new Set(participantes.map((p) => p.id));
    const participantesIncluidos = Object.keys(regla.customValues).filter((id) => idsValidos.has(id));
    if (!participantesIncluidos.length) return defaultShareDraft(tx.id, regla.groupId);
    const mi = myParticipantInGroup(regla.groupId);
    const pagadoPorId = idsValidos.has(regla.pagadoPorId) ? regla.pagadoPorId : mi ? mi.id : participantes[0].id;
    if (!participantesIncluidos.includes(pagadoPorId)) participantesIncluidos.push(pagadoPorId);
    const customValues = {};
    participantesIncluidos.forEach((id) => {
      customValues[id] = regla.customValues[id] || "";
    });
    return {
      txId: tx.id,
      groupId: regla.groupId,
      divisionTipo: regla.divisionTipo,
      pagadoPorId,
      participantesIncluidos,
      customValues,
      extraParticipants: []
    };
  }
  __name(shareDraftForTx, "shareDraftForTx");
  function shareDraftParticipants(d) {
    if (d.groupId) return participantsOfGroup(d.groupId);
    const nombres = ["T\xFA", ...CONTACTS, ...d.extraParticipants];
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    nombres.forEach((n) => {
      const id = n === "T\xFA" ? "tu" : n;
      if (seen.has(id)) return;
      seen.add(id);
      out.push({ id, nombre: n, color: "lavender" });
    });
    return out;
  }
  __name(shareDraftParticipants, "shareDraftParticipants");
  function renderShareGroupSection(tx) {
    if (tx.tipo !== "gasto" || tx.sharedByOthers) return "";
    if (tx.groupId) {
      const g = GROUPS.find((x) => x.id === tx.groupId);
      const d2 = state.shareDraft && state.shareDraft.txId === tx.id && state.shareDraft.groupId ? state.shareDraft : null;
      if (d2) return renderSplitDraftForm(tx, d2);
      if (state.confirmRemoveShareId === tx.id) {
        return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Compartido con un grupo</div><p class="muted" style="font-size:12.5px;">\xBFQuitar este gasto de "' + esc(g ? g.nombre : "el grupo") + '"? Deja de estar compartido -- no borra nada del historial del grupo.</p><div style="display:flex;gap:10px;margin-top:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-share-remove-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-share-remove-confirm="' + tx.id + '">S\xED, quitar</button></div></div>';
      }
      return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Compartido con un grupo</div><p class="muted" style="font-size:12.5px;margin:0 0 10px;">Este gasto est\xE1 compartido con <b>' + esc(g ? g.nombre : "un grupo") + '</b>.</p><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-share-edit="' + tx.id + '">Editar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-share-remove-ask="' + tx.id + '">Quitar del grupo</button></div></div>';
    }
    if (!GROUPS.length) return "";
    const d = state.shareDraft && state.shareDraft.txId === tx.id && state.shareDraft.groupId ? state.shareDraft : null;
    if (!d) {
      return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Compartir con un grupo</div><button class="split-add" data-share-open="' + tx.id + '">' + ICONS.users + " Elegir un grupo</button></div>";
    }
    return renderSplitDraftForm(tx, d);
  }
  __name(renderShareGroupSection, "renderShareGroupSection");
  function renderSplitDraftForm(tx, d) {
    const participantes = shareDraftParticipants(d);
    const reparto = computeShareAmounts(tx.monto, d);
    const suma = shareAmountsSum(reparto, d.participantesIncluidos);
    const ok = suma === tx.monto && d.participantesIncluidos.length > 0;
    const remaining = tx.monto - suma;
    const modalidadSeg = segmentedHtml("division-tipo", [
      { id: "iguales", label: "Por partes" },
      { id: "pct", label: "Por %" },
      { id: "montos", label: "Monto fijo" }
    ], d.divisionTipo);
    const groupSelectHtml = !d.groupId ? "" : '<label class="draft-label">Grupo</label><select data-share-group>' + GROUPS.map((g) => '<option value="' + g.id + '" ' + (g.id === d.groupId ? "selected" : "") + ">" + esc(g.icono) + " " + esc(g.nombre) + "</option>").join("") + "</select>";
    const rows = participantes.map((p) => {
      const isContact = !d.groupId && p.id !== "tu";
      if (isContact && state.editingContactName === p.id) {
        return '<div class="split-row" style="align-items:center;gap:6px;">' + avatarHtml(p.nombre, p.color, 24) + '<input type="text" class="draft-input" style="flex:1;margin-left:8px;" data-edit-contact-name value="' + state.editContactDraft.replace(/"/g, "&quot;") + '" autofocus><button class="chip" data-cancel-edit-contact>Cancelar</button><button class="chip" style="background:var(--accent-soft);color:var(--accent-ink);" data-save-edit-contact="' + p.id + '" ' + (state.editContactDraft.trim() ? "" : "disabled") + ">Guardar</button></div>";
      }
      if (isContact && state.confirmDeleteContactName === p.id) {
        return '<div class="split-row" style="align-items:center;flex-wrap:wrap;gap:6px;"><span style="flex:1 1 100%;font-size:12.5px;" class="muted">\xBFQuitar a <b>' + esc(p.nombre) + "</b> de la lista de personas? No borra gastos ya repartidos con " + esc(p.nombre) + '.</span><button class="chip" data-cancel-delete-contact>Cancelar</button><button class="chip" style="background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-contact="' + p.id + '">S\xED, quitar</button></div>';
      }
      const incluido = d.participantesIncluidos.includes(p.id);
      const raw = d.customValues[p.id] || "";
      const computedReadout = '<span class="tabular muted" data-share-computed="' + p.id + '" style="margin-left:8px;font-size:12px;flex-shrink:0;">' + money(reparto[p.id] || 0) + "</span>";
      const valueField = !incluido ? '<span class="tabular muted">\u2014</span>' : d.divisionTipo === "iguales" ? '<span class="num-wrap"><input type="text" inputmode="decimal" data-share-value="' + p.id + '" value="' + raw + '" placeholder="1" style="width:44px;"><span>partes</span></span>' + computedReadout : '<span class="num-wrap"><input type="text" inputmode="decimal" data-share-value="' + p.id + '" value="' + raw + '"><span>' + (d.divisionTipo === "pct" ? "%" : "$") + "</span></span>" + (raw === "" ? computedReadout : "");
      return '<div class="split-row" style="align-items:center;"><input type="checkbox" data-share-include="' + p.id + '" ' + (incluido ? "checked" : "") + ' style="width:18px;height:18px;flex-shrink:0;margin-right:8px;">' + avatarHtml(p.nombre, p.color, 24) + '<span style="flex:1;margin-left:8px;">' + esc(p.nombre) + "</span>" + valueField + (isContact ? '<button type="button" class="rm-btn" data-open-edit-contact="' + p.id + '" aria-label="Editar a ' + esc(p.nombre) + '">' + ICONS.edit + '</button><button type="button" class="rm-btn" data-ask-delete-contact="' + p.id + '" aria-label="Quitar a ' + esc(p.nombre) + '">' + ICONS.trash + "</button>" : "") + "</div>";
    }).join("");
    const addPersonRow = d.groupId ? "" : '<div class="split-row" style="align-items:center;"><input type="text" class="draft-input" data-share-new-name placeholder="Agregar otra persona\u2026" style="flex:1;"><button type="button" class="split-add" data-share-add-name style="margin-left:8px;width:auto;padding:0 14px;">' + ICONS.plus + "</button></div>";
    const editandoExistente = !!(d.groupId && tx.sharedExpenseId);
    const catUnica = d.groupId && tx.categorias.length === 1 ? catInfo(tx.categorias[0].cat) : null;
    const saveAsRuleHtml = !catUnica ? "" : '<label class="split-row" style="align-items:center;cursor:pointer;margin-top:6px;"><input type="checkbox" data-share-save-as-rule ' + (state.shareDraftSaveAsRule ? "checked" : "") + ' style="width:18px;height:18px;flex-shrink:0;margin-right:8px;"><span style="flex:1;font-size:13px;">Usar siempre esta divisi\xF3n para <b>' + esc(catUnica.nombre) + "</b></span></label>";
    return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">' + (editandoExistente ? "Editar reparto del grupo" : d.groupId ? "Compartir con un grupo" : "Dividir este gasto") + "</div>" + groupSelectHtml + '<label class="draft-label" style="margin-top:12px;">\xBFC\xF3mo se divide?</label>' + modalidadSeg + // Un segmented (fila de botones) se ve bien con 2-4 opciones, pero con un grupo grande (10+
    // personas) se desborda y queda ilegible -- un <select> escala a cualquier cantidad de gente.
    '<label class="draft-label" style="margin-top:12px;">\xBFQui\xE9n pag\xF3?</label><select data-share-pagador>' + participantes.map((p) => '<option value="' + p.id + '" ' + (p.id === d.pagadoPorId ? "selected" : "") + ">" + esc(p.nombre) + "</option>").join("") + '</select><label class="draft-label" style="margin-top:12px;">\xBFEntre qui\xE9nes se divide?</label>' + rows + addPersonRow + '<div class="split-remaining"><span>Total repartido</span><span class="' + (ok ? "ok" : "bad") + ' tabular">' + money(suma) + " de " + money(tx.monto) + '</span></div><div class="field-error" style="' + (ok ? "display:none;" : "") + '">' + (remaining > 0 ? "Faltan " + money(remaining) + " por repartir" : remaining < 0 ? "Sobran " + money(-remaining) + " por repartir" : "") + "</div>" + saveAsRuleHtml + '<div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-share-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-share-confirm="' + tx.id + '" ' + (ok ? "" : "disabled") + ">" + (editandoExistente ? "Guardar cambios" : d.groupId ? "Compartir" : "Guardar reparto") + "</button></div></div>";
  }
  __name(renderSplitDraftForm, "renderSplitDraftForm");
  function renderGroupsView() {
    document.getElementById("header-title").textContent = "Grupos";
    if (state.openGroupId) renderGroupDetail(state.openGroupId);
    else renderGroupsList();
  }
  __name(renderGroupsView, "renderGroupsView");
  function renderGroupsList() {
    const cont = document.getElementById("view-root");
    if (state.joiningGroup) {
      cont.innerHTML = renderJoinGroupForm();
      return;
    }
    if (state.creatingGroup) {
      cont.innerHTML = renderCreateGroupForm();
      return;
    }
    if (!GROUPS.length) {
      cont.innerHTML = '<div class="empty-state" style="padding:40px 20px;text-align:center;"><div style="font-size:38px;">\u{1F465}</div><p class="muted" style="margin:12px 0 20px;">Todav\xEDa no tienes ning\xFAn grupo. Crea uno para dividir gastos con tu pareja, tu familia, tus roomies o un viaje.</p><div style="display:flex;gap:10px;max-width:360px;margin:0 auto;"><button class="save-tx-btn" style="flex:1;" data-group-create-open>' + ICONS.plus + ' Crear grupo</button><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-group-join-open>Unirme con un c\xF3digo</button></div></div>';
      return;
    }
    const cards = GROUPS.map((g) => {
      const mi = myParticipantInGroup(g.id);
      const myBalance = mi ? (groupBalances(g.id).find((s) => s.participantId === mi.id) || { balance: 0 }).balance : 0;
      const n = participantsOfGroup(g.id).length;
      const balanceTxt = myBalance === 0 ? "Todo saldado" : myBalance > 0 ? "Te deben " + money(myBalance) : "Debes " + money(-myBalance);
      return '<li><button class="menu-list-item" data-group-open="' + g.id + '"><span class="menu-item-icon" style="font-size:20px;">' + esc(g.icono || "\u{1F465}") + '</span><span class="menu-item-label">' + esc(g.nombre) + '<span class="menu-item-sub">' + n + " participante" + (n === 1 ? "" : "s") + " \xB7 " + balanceTxt + '</span></span><span class="menu-item-chev">' + ICONS.chevL + "</span></button></li>";
    }).join("");
    cont.innerHTML = '<ul class="menu-list">' + cards + '</ul><div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="flex:1;" data-group-create-open>' + ICONS.plus + ' Crear grupo</button><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-group-join-open>Unirme con un c\xF3digo</button></div>';
  }
  __name(renderGroupsList, "renderGroupsList");
  function renderCreateGroupForm() {
    const d = state.groupDraft;
    const iconos = ["\u{1F465}", "\u{1F3E0}", "\u2764\uFE0F", "\u2708\uFE0F", "\u{1F389}", "\u{1F393}"];
    return groupScreenHead("Crear grupo") + '<div class="sheet-block card" style="padding:16px;"><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-group-draft-field="nombre" value="' + esc(d.nombre) + '" placeholder="Ej: Depto, Familia, Viaje a Chilo\xE9"><label class="draft-label" style="margin-top:12px;">\xCDcono</label><div class="icon-picker emoji-icon-picker">' + iconos.map((em) => '<button type="button" data-group-draft-icon="' + em + '" class="' + (d.icono === em ? "active" : "") + '">' + em + "</button>").join("") + '</div><div class="platform-hint muted" style="margin-top:10px;">Quedas t\xFA como primer participante -- despu\xE9s puedes invitar a alguien m\xE1s con cuenta, o agregar a alguien sin cuenta que t\xFA administres.</div><div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-group-create-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-group-create-confirm>Crear</button></div></div>';
  }
  __name(renderCreateGroupForm, "renderCreateGroupForm");
  function renderJoinGroupForm() {
    const d = state.joinDraft;
    if (!d.roster) {
      return groupScreenHead("Unirme a un grupo") + '<div class="sheet-block card" style="padding:16px;"><div class="platform-hint muted" style="margin-bottom:12px;">Pide el c\xF3digo de invitaci\xF3n a alg\xFAn miembro del grupo (lo ve al entrar al grupo, m\xE1s abajo).</div><label class="draft-label">C\xF3digo de invitaci\xF3n</label><input type="text" class="draft-input" data-join-draft-field="inviteCode" value="' + d.inviteCode + '" placeholder="Pega el c\xF3digo ac\xE1">' + (d.errorRoster ? '<div class="field-error">' + d.errorRoster + "</div>" : "") + '<div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-group-join-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-group-join-buscar ' + (d.loadingRoster ? "disabled" : "") + ">" + (d.loadingRoster ? "Buscando\u2026" : "Buscar grupo") + "</button></div></div>";
    }
    const r = d.roster;
    const rows = r.participantes.map((p) => {
      const seleccionado = d.selectedParticipantId === p.id;
      return '<label class="split-row" style="align-items:center;' + (p.reclamado ? "opacity:.5;" : "cursor:pointer;") + '"><input type="radio" name="join-participant" ' + (p.reclamado ? "disabled" : "") + " " + (seleccionado ? "checked" : "") + ' data-join-select-participant="' + p.id + '" style="width:18px;height:18px;flex-shrink:0;margin-right:8px;"><span style="flex:1;">' + esc(p.nombre) + "</span>" + (p.reclamado ? '<span class="muted" style="font-size:12px;">Ya reclamado</span>' : "") + "</label>";
    }).join("");
    const confirmHabilitado = !!d.selectedParticipantId || d.addingNew;
    return groupScreenHead('Unirme a "' + esc(r.grupoNombre) + '"') + '<div class="sheet-block card" style="padding:16px;"><div class="platform-hint muted" style="margin-bottom:10px;">\xBFCu\xE1l de estos participantes eres t\xFA?</div>' + rows + '<label class="split-row" style="align-items:center;cursor:pointer;"><input type="radio" name="join-participant" ' + (d.addingNew ? "checked" : "") + ' data-join-select-nuevo style="width:18px;height:18px;flex-shrink:0;margin-right:8px;"><span style="flex:1;">No estoy en la lista</span></label>' + (d.addingNew ? '<input type="text" class="draft-input" style="margin-top:8px;" data-join-draft-field="nombre" value="' + esc(d.nombre) + '" placeholder="Tu nombre en este grupo" autofocus>' : "") + (d.errorRoster ? '<div class="field-error">' + d.errorRoster + "</div>" : "") + '<div style="display:flex;gap:10px;margin-top:16px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-group-join-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-group-join-confirm ' + (confirmHabilitado ? "" : "disabled") + ">Unirme</button></div></div>";
  }
  __name(renderJoinGroupForm, "renderJoinGroupForm");
  var GROUP_TABS_META = {
    gastos: { label: "Gastos" },
    balances: { label: "Balances" },
    transferencias: { label: "Transferencias" }
  };
  function renderGroupSubtabsInner() {
    return Object.keys(GROUP_TABS_META).map(
      (id) => '<button class="subtab ' + (state.groupDetailTab === id ? "active" : "") + '" data-group-tab="' + id + '">' + GROUP_TABS_META[id].label + "</button>"
    ).join("");
  }
  __name(renderGroupSubtabsInner, "renderGroupSubtabsInner");
  function categoryForSharedExpense(g, groupId) {
    if (!g.categoria_origen || !currentUser) return null;
    if (g.registrado_por === currentUser.id) {
      const id = Object.keys(CATEGORIES).find((k) => CATEGORIES[k].nombre === g.categoria_origen);
      return id ? catInfo(id) : null;
    }
    const registradorParticipanteId = participantIdForUser(groupId, g.registrado_por);
    const mapeo = registradorParticipanteId ? CATEGORY_MAPPINGS.find(
      (m) => m.user_id === currentUser.id && m.de_participante === registradorParticipanteId && m.categoria_ajena === g.categoria_origen
    ) : null;
    return mapeo ? catInfo(mapeo.categoria_propia) : null;
  }
  __name(categoryForSharedExpense, "categoryForSharedExpense");
  function catAvatarHtml(ci) {
    return '<span class="tx-avatar" style="' + categoryColorVars(ci) + '">' + (ci ? catIconMarkup(ci.icon) : ICONS.more) + "</span>";
  }
  __name(catAvatarHtml, "catAvatarHtml");
  function renderGroupExpenseDetailCard(gasto, groupId) {
    const participantes = participantsOfGroup(groupId);
    const pagador = participantes.find((p) => p.id === gasto.pagado_por);
    const ci = categoryForSharedExpense(gasto, groupId);
    return '<div class="sheet-block card" style="padding:16px;margin-top:10px;"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">' + catAvatarHtml(ci) + '<span style="flex:1;"><span class="sheet-block-title" style="margin:0;display:block;">' + esc(gasto.descripcion) + '</span><span class="muted" style="font-size:12px;">' + dayLabel(gasto.fecha) + '</span></span><span class="tabular" style="font-weight:700;">' + money(gasto.monto) + '</span></div><div class="muted" style="font-size:12.5px;margin-bottom:8px;">Pag\xF3 ' + esc(pagador ? pagador.nombre : "?") + "</div>" + (gasto.reparto || []).map((r) => {
      const p = participantes.find((pp) => pp.id === r.participante_id);
      return '<div class="split-row" style="align-items:center;">' + avatarHtml(p ? p.nombre : "?", p ? p.color : "neutral", 24) + '<span style="flex:1;margin-left:8px;">' + esc(p ? p.nombre : "?") + '</span><span class="tabular muted">' + money(r.monto) + "</span></div>";
    }).join("") + '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);width:100%;margin-top:12px;" data-group-expense-close>Cerrar</button></div>';
  }
  __name(renderGroupExpenseDetailCard, "renderGroupExpenseDetailCard");
  function renderGroupGastosTab(groupId) {
    const participantes = participantsOfGroup(groupId);
    const gastos = expensesOfGroup(groupId).slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
    const total = gastos.reduce((s, g) => s + g.monto, 0);
    const abierto = state.openGroupExpenseId ? gastos.find((g) => g.id === state.openGroupExpenseId) : null;
    return '<div class="card stat-tile" style="padding:16px;text-align:center;margin-bottom:14px;"><div class="stat-label">Total gastado por el grupo</div><div class="stat-value tabular" style="font-size:24px;">' + money(total) + '</div></div><div class="sheet-block card" style="padding:16px;">' + (gastos.length ? '<div class="tx-list" style="box-shadow:none;border:none;">' + gastos.map((gc) => {
      const pagador = participantes.find((p) => p.id === gc.pagado_por);
      const ci = categoryForSharedExpense(gc, groupId);
      const entre = (gc.reparto || []).map((r) => {
        const p = participantes.find((pp) => pp.id === r.participante_id);
        return p ? p.nombre : "?";
      }).join(", ");
      return '<div class="tx-item" data-group-expense-open="' + gc.id + '">' + catAvatarHtml(ci) + '<span class="tx-info"><span class="tx-name">' + esc(gc.descripcion) + '</span><span class="tx-sub">' + dayLabel(gc.fecha) + " \xB7 pag\xF3 " + esc(pagador ? pagador.nombre : "?") + " \xB7 entre " + esc(entre) + '</span></span><span class="tx-right"><span class="tx-amount tabular">' + money(gc.monto) + "</span></span></div>";
    }).join("") + "</div>" : '<p class="muted" style="padding:8px 0;">Todav\xEDa no hay gastos en este grupo.</p>') + '<button class="split-add" data-group-create-expense-open="' + groupId + '">' + ICONS.plus + " Agregar un gasto</button></div>" + (abierto ? renderGroupExpenseDetailCard(abierto, groupId) : "");
  }
  __name(renderGroupGastosTab, "renderGroupGastosTab");
  function renderGroupBalancesTab(groupId) {
    const balances = groupBalances(groupId);
    const transfers = suggestedTransfers(groupId);
    const mi = myParticipantInGroup(groupId);
    const participantesRaw = participantsOfGroup(groupId);
    const personSection = '<div class="sheet-block card" style="padding:16px;margin-bottom:14px;"><div class="sheet-block-title">Saldo por persona</div>' + balances.map((s) => {
      const isMe = !!(mi && s.participantId === mi.id);
      const pRaw = participantesRaw.find((p) => p.id === s.participantId);
      const sinCuenta = !!(pRaw && !pRaw.user_id);
      if (state.editingParticipantId === s.participantId) {
        return '<div class="split-row" style="align-items:center;gap:6px;">' + avatarHtml(s.nombre, s.color) + '<input type="text" class="draft-input" style="flex:1;margin-left:10px;" data-edit-participant-name value="' + state.editParticipantDraft.replace(/"/g, "&quot;") + '" autofocus><button class="chip" data-cancel-edit-participant>Cancelar</button><button class="chip" style="background:var(--accent-soft);color:var(--accent-ink);" data-save-edit-participant="' + s.participantId + '" ' + (state.editParticipantDraft.trim() ? "" : "disabled") + ">Guardar</button></div>";
      }
      if (state.confirmDeleteParticipantId === s.participantId) {
        return '<div class="split-row" style="align-items:center;flex-wrap:wrap;gap:6px;"><span style="flex:1 1 100%;font-size:12.5px;" class="muted">\xBFEliminar a <b>' + esc(s.nombre) + '</b> de este grupo?</span><button class="chip" data-cancel-delete-participant>Cancelar</button><button class="chip" style="background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-participant="' + s.participantId + '">S\xED, eliminar</button></div>';
      }
      return '<div class="split-row" style="align-items:center;">' + avatarHtml(s.nombre, s.color) + '<span style="flex:1;margin-left:10px;">' + esc(s.nombre) + (isMe ? " (t\xFA)" : "") + '</span><span class="tabular" style="color:' + (s.balance > 0 ? "var(--income-ink)" : s.balance < 0 ? "var(--expense-ink)" : "var(--text-secondary)") + ';font-weight:600;">' + (s.balance === 0 ? "Al d\xEDa" : (s.balance > 0 ? isMe ? "Te deben " : "Le deben " : isMe ? "Debes " : "Debe ") + money(Math.abs(s.balance))) + "</span>" + (sinCuenta ? '<button class="rm-btn" data-open-edit-participant="' + s.participantId + '" aria-label="Editar a ' + esc(s.nombre) + '">' + ICONS.edit + '</button><button class="rm-btn" data-ask-delete-participant="' + s.participantId + '" aria-label="Eliminar a ' + esc(s.nombre) + '">' + ICONS.trash + "</button>" : "") + "</div>";
    }).join("") + '<button class="split-add" data-group-add-participant-open="' + groupId + '">' + ICONS.plus + " Agregar persona</button>" + (state.addingParticipant ? renderAddParticipantForm(groupId) : "") + "</div>";
    const transferSection = '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Reembolsos sugeridos</div>' + (transfers.length ? transfers.map((t) => {
      const from = balances.find((b) => b.participantId === t.from);
      const to = balances.find((b) => b.participantId === t.to);
      const involvesMe = !!(mi && (t.from === mi.id || t.to === mi.id));
      return '<div class="split-row" style="align-items:center;' + (involvesMe ? "background:var(--accent-soft);border-radius:10px;padding:6px 8px;margin:2px -8px;" : "") + '">' + avatarHtml(from ? from.nombre : "?", from ? from.color : "neutral", 26) + '<span style="flex:1;margin-left:8px;">' + esc(from ? from.nombre : "?") + " \u2192 " + esc(to ? to.nombre : "?") + '</span><span class="tabular" style="font-weight:600;margin-right:8px;">' + money(t.monto) + '</span><button class="chip" data-mark-transfer-paid="' + groupId + "|" + t.from + "|" + t.to + "|" + Math.round(t.monto) + '">Marcar como pagado</button></div>';
    }).join("") : '<p class="muted" style="padding:8px 0;">Ya est\xE1 todo al d\xEDa -- no hay transferencias pendientes.</p>') + "</div>";
    return personSection + transferSection;
  }
  __name(renderGroupBalancesTab, "renderGroupBalancesTab");
  function renderManualTransferForm(groupId) {
    const d = state.manualTransferDraft;
    const participantes = participantsOfGroup(groupId);
    const ok = d.deId && d.aId && d.deId !== d.aId && d.monto > 0;
    return '<div class="sheet-block card" style="padding:12px;background:var(--surface-sunken);"><label class="draft-label">De</label><select data-manual-transfer-field="deId">' + participantes.map((p) => '<option value="' + p.id + '" ' + (p.id === d.deId ? "selected" : "") + ">" + esc(p.nombre) + "</option>").join("") + '</select><label class="draft-label" style="margin-top:10px;">A</label><select data-manual-transfer-field="aId">' + participantes.map((p) => '<option value="' + p.id + '" ' + (p.id === d.aId ? "selected" : "") + ">" + esc(p.nombre) + "</option>").join("") + '</select><label class="draft-label" style="margin-top:10px;">Monto</label><input type="text" inputmode="decimal" class="draft-input amount tabular" data-manual-transfer-field="monto" value="' + (d.monto || "") + '" placeholder="0"><label class="draft-label" style="margin-top:10px;">Fecha</label><input type="date" class="draft-input" data-manual-transfer-field="fecha" value="' + d.fecha + '">' + (d.deId === d.aId ? '<p class="muted" style="font-size:12px;margin:8px 0 0;">Elige dos personas distintas.</p>' : "") + '<div style="display:flex;gap:10px;margin-top:12px;"><button class="save-tx-btn" style="background:var(--surface);color:var(--text);flex:1;" data-manual-transfer-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-manual-transfer-confirm="' + groupId + '" ' + (ok ? "" : "disabled") + ">Registrar</button></div></div>";
  }
  __name(renderManualTransferForm, "renderManualTransferForm");
  function renderGroupTransferenciasTab(groupId) {
    const participantes = participantsOfGroup(groupId);
    const nombreDe = /* @__PURE__ */ __name((id) => {
      const p = participantes.find((x) => x.id === id);
      return p ? p.nombre : "?";
    }, "nombreDe");
    const colorDe = /* @__PURE__ */ __name((id) => {
      const p = participantes.find((x) => x.id === id);
      return p ? p.color : "neutral";
    }, "colorDe");
    const historial = PAID_BALANCES.filter((s) => s.grupo_id === groupId).slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
    const historyCard = '<div class="sheet-block card" style="padding:16px;margin-bottom:14px;"><div class="sheet-block-title">Historial de transferencias</div>' + (historial.length ? historial.map((s) => {
      return '<div class="split-row" style="align-items:center;">' + avatarHtml(nombreDe(s.de_participante), colorDe(s.de_participante), 26) + '<span style="flex:1;margin-left:8px;">' + nombreDe(s.de_participante) + " \u2192 " + nombreDe(s.a_participante) + '</span><span class="tabular" style="font-weight:600;margin-right:8px;">' + money(s.monto) + '</span><span class="muted" style="font-size:11.5px;">' + dayLabel(s.fecha) + "</span></div>";
    }).join("") : '<p class="muted" style="padding:8px 0;">Todav\xEDa no hay transferencias registradas.</p>') + "</div>";
    const manualCard = state.showManualTransferForm ? renderManualTransferForm(groupId) : '<button class="split-add" data-manual-transfer-open="' + groupId + '">' + ICONS.plus + " Registrar una transferencia</button>";
    return historyCard + manualCard;
  }
  __name(renderGroupTransferenciasTab, "renderGroupTransferenciasTab");
  function renderGroupDetail(groupId) {
    const g = GROUPS.find((x) => x.id === groupId);
    const cont = document.getElementById("view-root");
    if (!g) {
      state.openGroupId = null;
      renderGroupsList();
      return;
    }
    const tab = state.groupDetailTab || "gastos";
    const subtabsHtml = '<div class="subtabs">' + renderGroupSubtabsInner() + "</div>";
    const contentHtml = tab === "balances" ? renderGroupBalancesTab(groupId) : tab === "transferencias" ? renderGroupTransferenciasTab(groupId) : renderGroupGastosTab(groupId);
    const inviteBlock = '<div class="card" style="padding:14px 16px;margin-top:12px;"><div class="sheet-block-title" style="margin-bottom:8px;">C\xF3digo de invitaci\xF3n</div><p class="muted" style="margin-bottom:10px;font-size:12px;">Comp\xE1rtelo con quien quieras que se una a "' + esc(g.nombre) + '".</p><div style="display:flex;gap:8px;"><input class="draft-input" readonly value="' + g.invite_code + '" style="font-size:11.5px;"><button class="budget-edit-btn" data-copy-text="' + g.invite_code + '" aria-label="Copiar c\xF3digo de invitaci\xF3n">' + ICONS.copy + "</button></div></div>";
    const canDelete = !!(currentUser && g.creado_por === currentUser.id);
    const deleteBlock = !canDelete ? "" : state.confirmDeleteGroupId === groupId ? '<div class="sheet-block card" style="padding:16px;margin-top:14px;"><p class="muted" style="font-size:12.5px;margin:0 0 10px;">\xBFSeguro que quieres eliminar "' + esc(g.nombre) + '"? Se borran todos sus gastos y saldos, para todos los participantes. No se puede deshacer.</p><div style="display:flex;gap:8px;"><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-cancel-delete-group>Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-group="' + groupId + '">S\xED, eliminar</button></div></div>' : '<button class="split-add" style="color:var(--expense-ink);margin-top:14px;" data-ask-delete-group="' + groupId + '">' + ICONS.trash + " Eliminar grupo</button>";
    const exportBlock = '<button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);width:100%;margin-top:12px;" data-export-group="' + groupId + '">Exportar info del grupo (.xlsx)</button>';
    cont.innerHTML = groupScreenHead(g.nombre) + subtabsHtml + contentHtml + inviteBlock + exportBlock + deleteBlock;
  }
  __name(renderGroupDetail, "renderGroupDetail");
  function renderAddParticipantForm(groupId) {
    const d = state.participantDraft;
    return '<div class="sheet-block card" style="padding:12px;margin-top:10px;background:var(--surface-sunken);"><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-participant-draft-field="nombre" value="' + esc(d.nombre) + '" placeholder="Sin cuenta -- la administras t\xFA"><div style="display:flex;gap:10px;margin-top:10px;"><button class="save-tx-btn" style="background:var(--surface);color:var(--text);flex:1;" data-group-add-participant-cancel>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-group-add-participant-confirm="' + groupId + '">Agregar</button></div></div>';
  }
  __name(renderAddParticipantForm, "renderAddParticipantForm");

  // src/render.ts
  function render() {
    renderTabbar();
    if (state.tab === "transacciones") renderTransactionsView();
    else if (state.tab === "resumen") renderSummaryView();
    else if (state.tab === "grupos") renderGroupsView();
    else renderMenuView();
    const fab = document.getElementById("fab-add");
    if (fab) fab.hidden = state.tab !== "transacciones";
    const demoBanner = document.getElementById("demo-banner");
    if (demoBanner) {
      demoBanner.hidden = !state.demoMode;
      if (state.demoMode) demoBanner.innerHTML = ICONS.lock + "<span>Demo</span>";
    }
    renderSheet();
  }
  __name(render, "render");

  // src/sheet.ts
  function getTx(id) {
    return TRANSACTIONS.find((t) => t.id === id);
  }
  __name(getTx, "getTx");
  var DRAFT_TX_ID = "__draft__";
  function currentEditableTx() {
    return state.creatingNew ? state.draftTx : state.openTxId ? getTx(state.openTxId) : null;
  }
  __name(currentEditableTx, "currentEditableTx");
  function segmentedHtml(name, options, value, disabled) {
    return '<div class="segmented" data-seg="' + name + '">' + options.map(
      (o) => '<button data-seg-val="' + o.id + '" class="' + (value === o.id ? "active" : "") + '" ' + (disabled ? "disabled" : "") + ">" + esc(o.label) + "</button>"
    ).join("") + "</div>";
  }
  __name(segmentedHtml, "segmentedHtml");
  function investOrPlainOptions(tipo, selectedCat) {
    if (tipo === "inversion") return investmentCatOptions(selectedCat).map((o) => ({ value: o.value, label: o.label }));
    return Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo === tipo).map((k) => {
      const icon2 = CATEGORIES[k].icon;
      const label = (ICONS[icon2] === void 0 ? icon2 + " " : "") + CATEGORIES[k].nombre;
      return { value: k, label };
    });
  }
  __name(investOrPlainOptions, "investOrPlainOptions");
  function renderCategoryRows(t, allowSplit) {
    const unit = allowSplit ? state.splitCategoryUnit[t.id] || "$" : "$";
    const list = t.categorias.length ? t.categorias : [{ cat: "", monto: t.monto }];
    const rows = list.map((c, idx) => {
      const ci = c.cat ? catInfo(c.cat) : null;
      const opts = '<option value="">Sin categor\xEDa</option>' + investOrPlainOptions(t.tipo, c.cat).map(
        (o) => '<option value="' + o.value + '" ' + (c.cat === o.value ? "selected" : "") + ">" + esc(o.label) + "</option>"
      ).join("");
      const shown = unit === "%" ? t.monto ? Math.round(c.monto / t.monto * 1e3) / 10 : 0 : c.monto;
      return '<div class="split-row" data-cat-row="' + idx + '"><span class="cat-row-icon" style="' + categoryColorVars(ci) + '">' + (ci ? catIconMarkup(ci.icon) : ICONS.more) + '</span><select data-cat-select="' + idx + '">' + opts + '</select><span class="num-wrap"><input type="text" inputmode="decimal" data-cat-amount="' + idx + '" value="' + shown + '"><span>' + unit + "</span></span>" + (list.length > 1 && allowSplit ? '<button class="rm-btn" data-cat-remove="' + idx + '">' + ICONS.trash + "</button>" : "") + "</div>";
    }).join("");
    if (!allowSplit) return '<div class="cat-rows">' + rows + "</div>";
    const sum = t.categorias.reduce((s, c) => s + c.monto, 0);
    const diff = t.monto - sum;
    const ok = Math.abs(diff) < 1;
    return '<div class="cat-rows"><div class="split-mode-row"><span class="muted" style="font-size:12.5px;">Repartir el monto total</span><div class="mini-toggle"><button data-catunit="$" class="' + (unit === "$" ? "active" : "") + '">$</button><button data-catunit="%" class="' + (unit === "%" ? "active" : "") + '">%</button></div></div>' + rows + '<button class="split-add" data-add-cat-row="' + t.id + '">' + ICONS.plus + " Agregar categor\xEDa</button>" + (t.categorias.length > 0 ? '<div class="split-remaining"><span>Por asignar</span><span class="' + (ok ? "ok" : "bad") + ' tabular">' + money(diff) + "</span></div>" : "") + "</div>";
  }
  __name(renderCategoryRows, "renderCategoryRows");
  function renderPersonaSettlementRows(t) {
    const isDraft = t.id === DRAFT_TX_ID;
    const personaEntries = t.porCobrar.map((p, idx) => ({ p, idx })).filter((x) => x.p.tipo === "persona");
    if (personaEntries.length === 0) {
      return '<button class="split-add" data-charge-split-open="' + t.id + '">' + ICONS.users + " Dividir este gasto con alguien</button>";
    }
    const rows = personaEntries.map(({ p, idx }) => {
      const isDebo = p.direccion === "debo";
      const etiqueta = isDebo ? "Le debes a " + esc(p.persona || "esta persona") : esc(p.persona || "Sin nombre") + " te debe";
      const nameField = '<span style="flex:1;min-width:0;"><span class="persona-label" style="font-size:13px;font-weight:600;">' + etiqueta + "</span></span>";
      const parcialHint = receivableEstado(p) === "parcial" ? '<span class="pend-esperado muted">ya pag\xF3 ' + moneyPlainMasked(receivableAssignedTotal(p)) + "</span>" : "";
      const amtField = '<span class="persona-amt tabular" style="font-size:13px;font-weight:500;width:96px;text-align:right;flex-shrink:0;">' + moneyPlainMasked(pendingEffectiveAmount(p)) + parcialHint + "</span>";
      const linkBtn = !p.pagado && !isDebo && !isDraft ? '<button class="link-btn" data-link-pending="' + idx + '" aria-label="Vincular a un dep\xF3sito">' + ICONS.inbox + "</button>" : "";
      const yaPerdida = !!p.perdidaTxId;
      const writeOffLink = isDraft || isDebo || p.pagado ? "" : yaPerdida ? '<button class="split-toggle-link" data-undo-write-off="' + idx + '" style="display:block;margin:-2px 0 10px;font-size:11px;">Dada por perdida \u2014 volver a dejarla pendiente</button>' : '<button class="split-toggle-link" data-write-off="' + idx + '" style="display:block;margin:-2px 0 10px;font-size:11px;">Dar por perdida \u2014 pasarla a gasto de este mes</button>';
      return '<div><div class="split-row' + (p.pagado ? " paid" : "") + (yaPerdida ? " perdida" : "") + '" data-charge-row="' + idx + '"><button class="chk-pagado' + (p.pagado ? " checked" : "") + '" data-toggle-paid="' + idx + '" aria-label="Marcar como ' + (isDebo ? "pagado" : "cobrado") + '" aria-pressed="' + (p.pagado ? "true" : "false") + '"' + (yaPerdida ? " disabled" : "") + ">" + ICONS.check + "</button>" + nameField + amtField + linkBtn + '<button class="rm-btn" data-charge-remove="' + idx + '">' + ICONS.trash + "</button></div>" + writeOffLink + "</div>";
    }).join("");
    return rows + '<button class="split-toggle-link" data-charge-split-open="' + t.id + '" style="display:block;margin-top:4px;">Editar reparto</button>';
  }
  __name(renderPersonaSettlementRows, "renderPersonaSettlementRows");
  function renderChargeSplitBlock(t) {
    const mode = state.splitCollectMode[t.id] || t.porCobrar.length > 0;
    if (!mode) {
      return "";
    }
    const isDraft = t.id === DRAFT_TX_ID;
    const hasPersona = hasReceivableType(t, "persona");
    const hasReembolso = hasReceivableType(t, "reembolso");
    const soloPersona = hasPersona && !hasReembolso;
    const soloReembolso = hasReembolso && !hasPersona;
    const unit = state.splitCollectUnit[t.id] || "$";
    const todosPagados = allCollected(t);
    const personaDraftOpen = state.shareDraft && state.shareDraft.txId === t.id && !state.shareDraft.groupId;
    const personaSection = personaDraftOpen ? renderSplitDraftForm(t, state.shareDraft) : renderPersonaSettlementRows(t);
    const reembolsoRows = t.porCobrar.map((p, idx) => ({ p, idx })).filter((x) => x.p.tipo === "reembolso").map(({ p, idx }) => {
      const montoConocido = p.monto != null;
      const shown = !montoConocido ? "" : unit === "%" ? Math.round(p.monto / t.monto * 1e3) / 10 : p.monto;
      const nameField = p.pagado ? '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span class="pend-tipo-tag">Reembolso</span><span class="persona-label" style="font-size:13px;font-weight:600;">' + esc(p.persona || "Sin nombre") + "</span></span>" : '<span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;"><span class="pend-tipo-tag">Reembolso</span><input type="text" class="persona-label" style="width:100%;" data-charge-name="' + idx + '" value="' + esc(p.persona) + '" placeholder="Isapre, seguro\u2026"></span>';
      const parcialHint = receivableEstado(p) === "parcial" ? '<span class="pend-esperado muted">ya lleg\xF3 ' + moneyPlainMasked(receivableAssignedTotal(p)) + "</span>" : "";
      const amtField = p.pagado ? '<span class="persona-amt tabular" style="font-size:13px;font-weight:500;width:96px;text-align:right;flex-shrink:0;">' + moneyPlainMasked(pendingEffectiveAmount(p)) + " " + unit + (p.montoRecibido != null && p.monto != null && p.montoRecibido !== p.monto ? '<span class="pend-esperado muted">de ' + moneyPlainMasked(p.monto) + " esperado</span>" : "") + "</span>" : '<span class="num-wrap persona-amt"><input type="text" inputmode="decimal" data-charge-amount="' + idx + '" value="' + shown + '" placeholder="Por confirmar"><span>' + unit + "</span></span>" + parcialHint;
      const linkBtn = p.pagado || isDraft ? "" : '<button class="link-btn" data-link-pending="' + idx + '" aria-label="Vincular a un dep\xF3sito">' + ICONS.inbox + "</button>";
      return '<div><div class="split-row' + (p.pagado ? " paid" : "") + '" data-charge-row="' + idx + '"><button class="chk-pagado' + (p.pagado ? " checked" : "") + '" data-toggle-paid="' + idx + '" aria-label="Marcar ' + esc(p.persona || "este reembolso") + ' como pagado" aria-pressed="' + (p.pagado ? "true" : "false") + '">' + ICONS.check + "</button>" + nameField + amtField + linkBtn + '<button class="rm-btn" data-charge-remove="' + idx + '">' + ICONS.trash + "</button></div></div>";
    }).join("");
    const totalCobro = receivableTotal(t);
    const deboRow = t.porCobrar.find((p) => p.tipo === "persona" && p.direccion === "debo");
    const tuParte = deboRow ? pendingEffectiveAmount(deboRow) : t.monto - totalCobro;
    const bad = tuParte < 0;
    const tieneCobroPersonaPendiente = t.porCobrar.some((p) => p.tipo === "persona" && !p.pagado && p.direccion !== "debo");
    const copyBtn = tieneCobroPersonaPendiente ? '<button class="boleta-entry-link" data-copy-charge="' + t.id + '">' + ICONS.copy + " Copiar para WhatsApp</button>" : "";
    return '<div class="split-block">' + (todosPagados ? '<div class="cobro-banner-done">' + ICONS.checkCircle + "<span>Ya te pagaron/reembolsaron todo lo de esta transacci\xF3n.</span></div>" : "") + (soloReembolso || isDraft ? "" : '<button class="boleta-entry-link" data-open-receipt="' + t.id + '">' + ICONS.camera + " Subir foto de la boleta y repartir autom\xE1tico</button>") + personaSection + '<div class="split-mode-row" style="margin-top:14px;"><span class="muted" style="font-size:12.5px;">Reembolso pendiente</span><div class="mini-toggle"><button data-chargeunit="$" class="' + (unit === "$" ? "active" : "") + '">$</button><button data-chargeunit="%" class="' + (unit === "%" ? "active" : "") + '">%</button></div></div>' + (reembolsoRows || '<p class="muted" style="font-size:12.5px;padding:6px 0;">Agrega el reembolso que esperas por este gasto (isapre, seguro, etc).</p>') + (soloPersona ? "" : '<button class="split-add" data-add-reimbursement-row="' + t.id + '">' + ICONS.plus + " Agregar reembolso</button>") + '<div class="split-remaining"><span>Tu parte del gasto</span><span class="' + (bad ? "bad" : "ok") + ' tabular">' + money(tuParte) + "</span></div>" + copyBtn + "</div>";
  }
  __name(renderChargeSplitBlock, "renderChargeSplitBlock");
  function renderDraftCategoryRow(d) {
    const chosen = d.categorias[0] ? d.categorias[0].cat : "";
    if (d.tipo === "inversion" && INVESTMENT_GOALS.length === 0) return renderInvestGoalEmptyState();
    const ci = chosen ? catInfo(chosen) : null;
    const opts = '<option value="">Sin categor\xEDa</option>' + investOrPlainOptions(d.tipo, chosen).map(
      (o) => '<option value="' + o.value + '" ' + (chosen === o.value ? "selected" : "") + ">" + esc(o.label) + "</option>"
    ).join("");
    return '<div class="cat-rows"><div class="split-row" data-draft-cat-row><span class="cat-row-icon" style="' + categoryColorVars(ci) + '">' + (ci ? catIconMarkup(ci.icon) : ICONS.more) + "</span><select data-draft-cat-select>" + opts + "</select></div></div>";
  }
  __name(renderDraftCategoryRow, "renderDraftCategoryRow");
  function renderInvestGoalEmptyState(contextPlatformId) {
    const platId = contextPlatformId || goalCapablePlatformIds()[0] || platformIds()[0] || "";
    return '<div class="card placeholder-card" style="padding:18px 14px;">' + ICONS.inbox + "<h3>No tienes metas creadas</h3><p>Crea tu primera meta de inversi\xF3n para poder clasificar tus aportes.</p>" + (platId ? '<button class="save-tx-btn" style="width:100%;margin-top:10px;" data-goto-create-goal="' + platId + '">+ Crear meta de inversi\xF3n</button>' : "") + "</div>";
  }
  __name(renderInvestGoalEmptyState, "renderInvestGoalEmptyState");
  function pendingCardTitle(t, tieneCobro) {
    const tieneReembolso = hasReceivableType(t, "reembolso");
    if (tieneCobro && tieneReembolso) return "Cobros y reembolsos pendientes";
    if (tieneCobro) return "Cobros pendientes";
    if (tieneReembolso) return "Reembolso pendiente";
    return null;
  }
  __name(pendingCardTitle, "pendingCardTitle");
  function renderQuickActionsBlock(t) {
    const draftPersonaAbierto = !!(state.shareDraft && state.shareDraft.txId === t.id && !state.shareDraft.groupId);
    const tieneCobro = hasReceivableType(t, "persona") || draftPersonaAbierto;
    const cardTitle = pendingCardTitle(t, tieneCobro);
    return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Acciones r\xE1pidas</div><div class="quick-actions"><button class="action-btn ' + (t.estado === "confirmado" ? "selected" : "") + '" data-action="confirmar" data-tx="' + t.id + '">' + ICONS.checkCircle + ' Confirmar gasto</button><button class="action-btn ' + (tieneCobro ? "selected" : "") + '" data-action="porcobrar_persona" data-tx="' + t.id + '">' + ICONS.users + ' Por cobrar a alguien</button><button class="action-btn ' + (hasReceivableType(t, "reembolso") ? "selected" : "") + '" data-action="porcobrar_reembolso" data-tx="' + t.id + '">' + ICONS.inbox + ' Reembolso pendiente</button><button class="action-btn ' + (t.estado === "no_es_gasto" ? "selected" : "") + '" data-action="noesgasto" data-tx="' + t.id + '">' + ICONS.ban + " No es gasto</button></div></div>" + (t.estado === "por_cobrar" && cardTitle ? '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">' + cardTitle + "</div>" + renderChargeSplitBlock(t) + "</div>" : "");
  }
  __name(renderQuickActionsBlock, "renderQuickActionsBlock");
  function renderIncomeQuickActionsBlock(t) {
    return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Acciones r\xE1pidas</div><div class="quick-actions"><button class="action-btn ' + (t.estado === "no_es_gasto" ? "selected" : "") + '" data-action="noesgasto" data-tx="' + t.id + '">' + ICONS.ban + " No es ingreso</button></div></div>";
  }
  __name(renderIncomeQuickActionsBlock, "renderIncomeQuickActionsBlock");
  function renderIncomeNatureBlock(t) {
    if (t.estado === "no_es_gasto" || t.categorias.length === 0) return "";
    const nature = incomeNatureOf(t);
    if (nature === "cobro" || nature === "reembolso") return "";
    if (nature === "ingreso" && !t.naturalezaEntrada) return "";
    const porClasificar = nature === "por_clasificar";
    return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">' + (porClasificar ? "\xBFQu\xE9 tipo de entrada es esta?" : "Tipo de entrada") + "</div>" + (porClasificar ? '<p class="muted" style="font-size:12.5px;margin:0 0 10px;">Esta categor\xEDa puede ser ingreso real o solo un movimiento de tu propia plata (ej. rescatar una inversi\xF3n, vender un activo). Elige para que no infle tu tasa de ahorro por error.</p>' : "") + '<div class="quick-actions"><button class="action-btn ' + (nature === "ingreso" ? "selected" : "") + '" data-action="naturaleza-ingreso" data-tx="' + t.id + '">' + ICONS.trending + ' Es ingreso real</button><button class="action-btn ' + (nature === "movimiento_capital" ? "selected" : "") + '" data-action="naturaleza-capital" data-tx="' + t.id + '">' + ICONS.repeat + " Es movimiento de capital</button></div></div>";
  }
  __name(renderIncomeNatureBlock, "renderIncomeNatureBlock");
  function origenEnOtraMonedaHtml(t) {
    if (!t || t.moneda !== "USD" || !t.montoOriginal) return "";
    const enUSD = "US$" + Number(t.montoOriginal).toLocaleString("es-CL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (state.editandoTCTx === t.id) {
      const actual = t.tipoCambio ? String(t.tipoCambio).replace(".", ",") : "";
      return '<div class="sheet-moneda-origen-edit"><span class="meta">' + enUSD + ' \xB7 d\xF3lar a</span><input type="text" inputmode="decimal" class="draft-input tabular" data-tx-tipocambio="' + t.id + '" value="' + esc(actual) + '" placeholder="965,71"></div>';
    }
    if (!t.tipoCambio) {
      return '<button class="meta sheet-moneda-origen sin-convertir" data-editar-tc-tx="' + t.id + '">' + enUSD + " \xB7 falta el tipo de cambio \u2014 t\xF3calo para escribirlo</button>";
    }
    return '<button class="meta sheet-moneda-origen" data-editar-tc-tx="' + t.id + '">' + enUSD + " \xB7 d\xF3lar a $" + String(t.tipoCambio).replace(".", ",") + "</button>";
  }
  __name(origenEnOtraMonedaHtml, "origenEnOtraMonedaHtml");
  function renderSheetContent(t) {
    const isIncome = t.tipo === "ingreso";
    const isInvest = t.tipo === "inversion";
    const cats = t.categorias;
    const needsClassifying = cats.length === 0 && t.estado === "pendiente";
    const categoriaSection = isInvest && INVESTMENT_GOALS.length === 0 ? renderInvestGoalEmptyState() : needsClassifying ? (t.sharedByOthers ? '<p class="cat-picker-hint">Este es tu parte de un gasto de grupo' + (t.suggestedOriginCategory ? ' que la otra persona anot\xF3 como "' + t.suggestedOriginCategory + '"' : "") + ". Elige tu categor\xEDa y la pr\xF3xima vez que registre algo as\xED se va a clasificar sola.</p>" : '<p class="cat-picker-hint">Todav\xEDa no le has puesto categor\xEDa. Elige una para clasificarla (y luego puedes activar el candado para que se repita sola).</p>') + // Antes acá se mostraba una grilla de chips SIEMPRE ABIERTA (catPickerGrid /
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
    renderCategoryRows(t, false) : renderCategoryRows(t, !isInvest);
    const naturalezaDelDeposito = t.tipo === "ingreso" ? incomeNatureOf(t) : null;
    const esDepositoVinculado = naturalezaDelDeposito === "cobro" || naturalezaDelDeposito === "reembolso";
    const tipoSelector = esDepositoVinculado ? (function() {
      const esCobro = naturalezaDelDeposito === "cobro";
      const excedente = netIncomeTx(t);
      return '<div class="cobro-banner-done">' + ICONS.checkCircle + "<span>" + (esCobro ? "Cobro recibido" : "Reembolso recibido") + '</span></div><p class="cat-picker-hint" style="margin:8px 0 0;">' + (esCobro ? "No suma a tus ingresos: es plata que hab\xEDas adelantado y te devolvieron. El gasto original ya se contabiliz\xF3 cuando ocurri\xF3." : "No suma a tus ingresos: el gasto original ya se contabiliz\xF3 cuando ocurri\xF3, y este reembolso se descuenta de ah\xED.") + "</p>" + (!esCobro && excedente > 0 ? '<p class="cat-picker-hint" style="margin:8px 0 0;">Te devolvieron ' + money(excedente) + " m\xE1s de lo que hab\xEDas gastado, as\xED que <b>solo esa diferencia</b> cuenta como ingreso.</p>" : "");
    })() : segmentedHtml("tipo", [{ id: "gasto", label: "Gasto" }, { id: "ingreso", label: "Ingreso" }, { id: "inversion", label: "Inversi\xF3n" }], t.tipo);
    const recurrenciaSelector = segmentedHtml("recurrencia", [
      { id: "variable", label: "Variable" },
      { id: "mensual", label: "Mensual" },
      { id: "anual", label: "Anual" }
    ], t.recurrencia);
    const cuotaBlock = t.tipo !== "gasto" || isInvest ? "" : t.cuotaProyectada ? '<div class="sheet-block card" style="padding:16px;"><div class="cuota-note">' + ICONS.layers + "<span>Esta es la cuota " + t.cuotaNumero + " de " + t.cuotaTotal + " de la compra en <b>" + esc(t.comercio) + "</b>. Se gener\xF3 sola a partir de la cuota 1 y va a dejar de aparecer despu\xE9s de la cuota " + t.cuotaTotal + ".</span></div></div>" : '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Pago en cuotas</div><div class="cuota-row"><span class="cuota-icon">' + ICONS.layers + '</span><span class="cuota-text">La pagaste en cuotas y quieres verla los pr\xF3ximos meses</span><button class="switch ' + (t.cuotas ? "on" : "") + '" data-toggle-installments="' + t.id + '" aria-label="Pago en cuotas" aria-pressed="' + (t.cuotas ? "true" : "false") + '"></button></div>' + (t.cuotas ? '<div class="cuota-stepper-wrap"><span class="cs-label">N\xFAmero de cuotas</span><div class="stepper"><button data-installments-step="-1" data-tx="' + t.id + '" aria-label="Menos cuotas">' + ICONS.minus + '</button><span class="count tabular">' + t.cuotas.total + '</span><button data-installments-step="1" data-tx="' + t.id + '" aria-label="M\xE1s cuotas">' + ICONS.plus + '</button></div></div><div class="muted" style="font-size:12px;margin-top:6px;">' + money(t.monto) + " al mes \xB7 " + money(t.cuotas.montoTotal) + " en total</div>" : "") + "</div>";
    const medioOptsExisting = Object.keys(PAYMENT_METHODS).map(function(k) {
      return '<option value="' + k + '" ' + (t.medio === k ? "selected" : "") + ">" + esc(PAYMENT_METHODS[k].nombre) + "</option>";
    }).join("");
    const importedBlock = !t.importadoEmail ? "" : '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Importada desde tu correo</div><p class="muted" style="font-size:12.5px;margin:0;">Esta transacci\xF3n se agreg\xF3 sola a partir de un correo de tu banco.</p></div>';
    const tipoRecurrenciaCard = t.estado === "no_es_gasto" ? "" : isInvest ? '<div class="sheet-block card" style="padding:16px;"><div class="draft-label" style="margin-bottom:7px;">Tipo</div>' + tipoSelector + "</div>" : '<div class="sheet-block card" style="padding:16px;"><div class="draft-label" style="margin-bottom:7px;">Tipo</div>' + tipoSelector + '<div class="draft-label" style="margin:16px 0 7px;">Recurrencia</div>' + recurrenciaSelector + '<p class="cat-picker-hint" style="margin-top:8px;">"Mensual" y "Anual" cuentan como <b>gasto fijo</b> en tus metas de Resumen \xB7 Balance \u2014 "Variable" es todo lo dem\xE1s. No existe una opci\xF3n separada llamada "Fijo".</p></div>';
    return '<div class="sheet-top"><div class="merchant" id="sheet-title-el">' + esc(t.comercio) + '</div><div class="meta">' + dayLabel(t.fecha) + " \xB7 " + t.hora + " \xB7 " + esc(paymentMethodInfo(t.medio).nombre) + '</div><div class="sheet-amount ' + (isIncome ? "pos" : "") + ' tabular">' + (isIncome ? "+" : "") + money(t.monto) + "</div>" + // Compra en otra moneda: sin esto la transacción guardada se veía EXACTAMENTE igual que un
    // gasto en pesos y no había forma de saber que habían sido US$51,25 -- los tres campos se
    // guardaban, pero ninguna vista los mostraba, así que la trazabilidad existía solo en la
    // base de datos. Va justo bajo el monto, que es donde se mira para entender la cifra.
    origenEnOtraMonedaHtml(t) + '<div class="meta" data-note-echo style="margin-top:6px;' + (t.nota ? "" : "display:none;") + '">' + esc(t.nota || "") + '</div></div><div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Nombre, monto y fecha</div><div class="draft-field"><label class="draft-label">Nombre</label><input type="text" class="draft-input" data-tx-field="comercio" data-tx="' + t.id + '" value="' + esc(t.comercio) + '"></div><div class="draft-field"><label class="draft-label">Monto</label><div class="edit-amount-row"><input type="text" inputmode="decimal" class="draft-input tabular" data-tx-field="monto" data-tx="' + t.id + '" value="' + t.monto + '"><span class="edit-amount-echo tabular">' + (isIncome ? "+" : "") + money(t.monto) + '</span></div></div><div class="edit-field-pair"><div class="edit-field-col draft-field"><label class="draft-label">Fecha</label><input type="date" class="draft-input" data-tx-field="fecha" data-tx="' + t.id + '" value="' + t.fecha + '"></div><div class="edit-field-col draft-field"><label class="draft-label">Hora</label><input type="time" class="draft-input" data-tx-field="hora" data-tx="' + t.id + '" value="' + t.hora + '"></div></div><div class="muted edit-day-hint">' + dayLabel(t.fecha) + '</div><div class="draft-field" style="margin:14px 0 0;"><label class="draft-label">Con qu\xE9 pagaste</label><select class="draft-select" data-tx-payment-method-select="' + t.id + '">' + medioOptsExisting + "</select></div></div>" + tipoRecurrenciaCard + cuotaBlock + '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Categor\xEDa' + (cats.length > 1 ? "s" : "") + "</div>" + categoriaSection + "</div>" + (isInvest ? "" : '<div class="sheet-block card lock-card' + (t.reglaAuto ? " active-rule" : "") + '" style="padding:14px 16px;"><div class="lock-row"><span class="lock-icon">' + ICONS.lock + '</span><span class="lock-text">' + (t.reglaAuto ? "Ya clasificamos siempre as\xED lo de <b>" + esc(t.comercio) + "</b>" : "Clasificar siempre as\xED los gastos de <b>" + esc(t.comercio) + "</b>") + '</span><button class="switch ' + (t.reglaAuto ? "on" : "") + '" data-toggle-lock="' + t.id + '" aria-label="Activar regla autom\xE1tica" aria-pressed="' + (t.reglaAuto ? "true" : "false") + '"></button></div></div>') + (isInvest ? "" : isIncome ? renderIncomeQuickActionsBlock(t) + renderIncomeNatureBlock(t) + (function() {
      const vinculo = pendingLinkedTo(t.id);
      const hayAlgoQueVincular = allPendingReceivables().length > 0 || TRANSACTIONS.some((g) => g.tipo === "gasto" && g.estado !== "no_es_gasto");
      if (t.estado === "no_es_gasto" || !vinculo && (t.categorias.length > 0 || !hayAlgoQueVincular)) return "";
      return '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Cobros y reembolsos</div>' + (vinculo ? '<div class="cobro-banner-done">' + ICONS.checkCircle + "<span>Vinculado a " + (vinculo.persona || "un pendiente") + " \xB7 " + esc(vinculo.comercio) + '</span></div><button class="split-toggle-link" data-unlink-income="' + t.id + '">Quitar v\xEDnculo</button>' : '<p class="muted" style="font-size:12.5px;margin:0 0 10px;">Si este dep\xF3sito corresponde a un cobro o reembolso pendiente, vinc\xFAlalo para tacharlo de la lista.</p><button class="action-btn" data-open-link-income="' + t.id + '">' + ICONS.inbox + " Vincular a un pendiente</button>") + "</div>";
    })() : renderQuickActionsBlock(t)) + renderShareGroupSection(t) + '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Nota</div><input type="text" class="draft-input nota-input" data-tx-field="nota" data-tx="' + t.id + '" value="' + esc(t.nota || "") + '" placeholder="' + esc(t.importadoEmail ? "Importado autom\xE1ticamente desde tu correo" : "Agregar notas personales") + '"></div>' + importedBlock + (state.confirmDeleteTxId === t.id ? '<div class="sheet-delete-confirm"><p class="muted" style="font-size:12.5px;margin:0 0 10px;">\xBFSeguro que quieres eliminar esta transacci\xF3n? No se puede deshacer.</p><div style="display:flex;gap:8px;"><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-cancel-delete-tx="' + t.id + '">Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-tx="' + t.id + '">S\xED, eliminar</button></div></div>' : '<div class="sheet-bottom-actions"><button class="sheet-delete-btn" data-ask-delete-tx="' + t.id + '" aria-label="Eliminar transacci\xF3n">' + ICONS.trash + '</button><button class="sheet-done-btn" data-close-sheet-done>' + ICONS.check + " Listo</button></div>");
  }
  __name(renderSheetContent, "renderSheetContent");
  function openSheetOverlay() {
    const overlay = document.getElementById("sheet-overlay");
    const wasOpen = overlay.classList.contains("open");
    overlay.classList.add("open");
    if (!wasOpen) {
      navPush({ type: "sheet" });
      try {
        history.pushState({}, "");
      } catch (err) {
      }
    }
  }
  __name(openSheetOverlay, "openSheetOverlay");
  function openSheet(txId) {
    state.openTxId = txId;
    state.creatingNew = false;
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
    setTimeout(() => {
      const b = document.getElementById("sheet-close-btn");
      if (b) b.focus();
    }, 260);
  }
  __name(openSheet, "openSheet");
  var draftIdCounter = 1;
  var paymentMethodIdCounter = 0;
  function setPaymentMethodIdCounter(v) {
    paymentMethodIdCounter = v;
  }
  __name(setPaymentMethodIdCounter, "setPaymentMethodIdCounter");
  function esUSD(d) {
    return !!d && d.moneda === "USD";
  }
  __name(esUSD, "esUSD");
  function monedaSelectorHtml(d) {
    return '<div class="segmented moneda-seg" data-seg="draft-moneda"><button data-draft-moneda="CLP" class="' + (esUSD(d) ? "" : "active") + '">$ CLP</button><button data-draft-moneda="USD" class="' + (esUSD(d) ? "active" : "") + '">US$</button></div>';
  }
  __name(monedaSelectorHtml, "monedaSelectorHtml");
  function conversionInnerHtml(d) {
    if (!esUSD(d)) return "";
    if (d.tipoCambioCargando) return '<p class="cat-picker-hint" style="margin:8px 0 0;">Buscando el d\xF3lar del ' + dayLabel(d.fecha) + "\u2026</p>";
    if (d.tipoCambio && !d.editandoTipoCambio) {
      return '<p class="cat-picker-hint" style="margin:8px 0 0;">US$' + (d.montoOriginal || 0).toLocaleString("es-CL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " = <b>" + money(d.monto || 0) + "</b><br>D\xF3lar observado del " + dayLabel(d.fecha) + ": $" + String(d.tipoCambio).replace(".", ",") + ' \xB7 <button class="split-toggle-link" data-editar-tipocambio style="padding:0;">cambiarlo</button></p>';
    }
    const valorActual = d.tipoCambio ? String(d.tipoCambio).replace(".", ",") : "";
    return '<div style="margin-top:8px;"><p class="cat-picker-hint" style="margin:0 0 6px;">' + (d.editandoTipoCambio ? "Escribe el tipo de cambio que quieras usar para esta compra." : "No se pudo conseguir el d\xF3lar de ese d\xEDa. Escr\xEDbelo a mano para poder guardar.") + '</p><input type="text" inputmode="decimal" class="draft-input tabular" data-draft-tipocambio placeholder="Ej: 965,71" value="' + esc(valorActual) + '"></div>';
  }
  __name(conversionInnerHtml, "conversionInnerHtml");
  function conversionHtml(d) {
    return "<div data-conversion>" + conversionInnerHtml(d) + "</div>";
  }
  __name(conversionHtml, "conversionHtml");
  function openNewTxSheet(tipoInicial) {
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
      comercio: "",
      monto: 0,
      fecha: todayISO(),
      hora: "12:00",
      medio: Object.keys(PAYMENT_METHODS)[0] || "efectivo",
      // monto es SIEMPRE pesos. En USD, el campo de monto edita montoOriginal y monto queda
      // como su conversión -- así todo lo que mira el borrador antes de guardar (la categoría,
      // dividir el gasto, por cobrar) ya ve pesos y no hay que acordarse de convertir en cada uno.
      moneda: "CLP",
      montoOriginal: 0,
      tipoCambio: null,
      editandoTipoCambio: false,
      tipo: tipoInicial || "gasto",
      recurrencia: "variable",
      categorias: [],
      porCobrar: [],
      // Undefined (not yet set) rather than a real estado -- Acciones rápidas has something to
      // toggle from a clean slate; saveDraftTx() below only falls back to the old
      // categorías-based default when this is still undefined (the user never touched the block).
      estado: void 0
    };
    state.addingPaymentMethod = false;
    state.newPaymentMethodDraft = { nombre: "", ultimos4: "" };
    delete state.splitCollectMode[DRAFT_TX_ID];
    delete state.splitCollectUnit[DRAFT_TX_ID];
    if (state.shareDraft && state.shareDraft.txId === DRAFT_TX_ID) state.shareDraft = null;
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
    setTimeout(() => {
      const el = document.querySelector('[data-draft-field="comercio"]');
      if (el) el.focus();
    }, 260);
  }
  __name(openNewTxSheet, "openNewTxSheet");
  function renderEliminarTxContent() {
    const t = getTx(state.deleteSheet.txId);
    if (!t) return "";
    return '<div class="sheet-block card"><div class="sheet-block-title">\xBFEliminar esta transacci\xF3n?</div><div class="menu-item-card" style="padding:0;margin:10px 0 12px;"><span class="menu-item-card-icon" style="--fill:var(--cat-pink-fill);--ink:var(--expense-ink)">' + ICONS.trash + '</span><div class="menu-item-card-body"><div class="menu-item-card-name">' + esc(t.comercio) + '</div><div class="menu-item-card-sub">' + money(t.monto) + " \xB7 " + dayLabel(t.fecha) + '</div></div></div><p class="muted" style="font-size:12.5px;margin:0 0 14px;">No se puede deshacer.</p><div style="display:flex;gap:10px;"><button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-cancel-delete-tx="' + t.id + '">Cancelar</button><button class="save-tx-btn" style="flex:1;background:var(--cat-pink-fill);color:var(--expense-ink);" data-confirm-delete-tx="' + t.id + '">S\xED, eliminar</button></div></div>';
  }
  __name(renderEliminarTxContent, "renderEliminarTxContent");
  function openEliminarTx(txId) {
    state.openTxId = null;
    state.creatingNew = false;
    state.filterSheetOpen = false;
    state.notaSheet = null;
    state.deleteSheet = { txId };
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
  }
  __name(openEliminarTx, "openEliminarTx");
  function renderNotaCategoriaContent() {
    const { mes, catId } = state.notaSheet;
    const info = catInfo(catId);
    const texto = notaCategoria(mes, catId);
    return '<div class="sheet-top"><div class="merchant">' + esc(info.nombre) + '</div><div class="meta">Nota de ' + esc(MONTH_LABEL[mes] || mes) + '</div></div><div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Tu nota</div><p class="cat-picker-hint" style="margin:0 0 10px;">Para acordarte de por qu\xE9 gastaste lo que gastaste este mes. Es solo de este mes: la nota de otro mes es otra.</p><textarea class="draft-input nota-cat-input" data-nota-texto rows="4" placeholder="Ej: cumplea\xF1os de mi mam\xE1, pagu\xE9 yo la mesa">' + esc(texto) + '</textarea><div style="display:flex;gap:8px;margin-top:12px;">' + (texto ? '<button class="save-tx-btn" style="flex:1;background:var(--surface-sunken);color:var(--text);" data-nota-borrar>Borrar</button>' : "") + '<button class="save-tx-btn" style="flex:1;" data-nota-guardar>Guardar</button></div></div>';
  }
  __name(renderNotaCategoriaContent, "renderNotaCategoriaContent");
  function openNotaCategoria(mes, catId) {
    state.openTxId = null;
    state.creatingNew = false;
    state.filterSheetOpen = false;
    state.notaSheet = { mes, catId };
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
  }
  __name(openNotaCategoria, "openNotaCategoria");
  function openFilterSheet() {
    state.openTxId = null;
    state.creatingNew = false;
    state.filterSheetOpen = true;
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
  }
  __name(openFilterSheet, "openFilterSheet");
  function closeSheet() {
    state.openTxId = null;
    state.creatingNew = false;
    state.notaSheet = null;
    state.deleteSheet = null;
    state.swipedTxId = null;
    state.editandoTCTx = null;
    state.draftTx = null;
    state.filterSheetOpen = false;
    state.linkFlow = null;
    state.boleta = null;
    state.confirmDeleteTxId = null;
    document.getElementById("sheet-overlay").classList.remove("open");
    const sheetEl = document.getElementById("sheet");
    if (sheetEl) {
      sheetEl.style.transform = "";
      sheetEl.style.transition = "";
    }
    navPopIfTop("sheet");
  }
  __name(closeSheet, "closeSheet");
  function openLinkFromPending(expenseTxId, idx) {
    state.linkFlow = { mode: "fromPendiente", expenseTxId, idx, seleccionado: null, montoDraft: "" };
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
  }
  __name(openLinkFromPending, "openLinkFromPending");
  function openLinkFromIncome(incomeTxId) {
    state.linkFlow = { mode: "fromIngreso", incomeTxId, mostrarGastos: false, seleccionado: null, montoDraft: "" };
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
  }
  __name(openLinkFromIncome, "openLinkFromIncome");
  function defaultAssignAmount(p, incomeTx) {
    const restanteDelPendiente = p.monto != null ? Math.max(p.monto - receivableAssignedTotal(p), 0) : Infinity;
    const restanteDelDeposito = Math.max(incomeTx.monto - incomeAssignedTotal(incomeTx.id), 0);
    const base = Math.min(restanteDelPendiente, restanteDelDeposito);
    return base > 0 && base !== Infinity ? base : restanteDelDeposito > 0 ? restanteDelDeposito : incomeTx.monto;
  }
  __name(defaultAssignAmount, "defaultAssignAmount");
  function renderAssignAmountStep(p, gastoTx, incomeTx, idx) {
    const d = state.linkFlow;
    const restante = p.monto != null ? Math.max(p.monto - receivableAssignedTotal(p), 0) : null;
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">\xBFCu\xE1nto de este dep\xF3sito?</div><div class="meta">' + (p.persona || "Este pendiente") + " \u2014 " + esc(gastoTx.comercio) + (restante != null ? " \xB7 quedan " + money(restante) : " \xB7 monto por confirmar") + '</div></div><div class="card" style="padding:14px 16px;margin-top:6px;"><div class="split-row" style="align-items:center;margin-bottom:10px;"><span class="link-pick-body"><span class="link-pick-name">' + esc(incomeTx.comercio) + '</span><span class="link-pick-sub">' + dayLabel(incomeTx.fecha) + '</span></span><span class="link-pick-amt tabular pos">+' + money(incomeTx.monto) + '</span></div><label class="draft-label">Monto a asignar</label><input type="text" inputmode="decimal" class="draft-input amount tabular" data-link-monto-field value="' + (d.montoDraft || "") + '" placeholder="0"><div style="display:flex;gap:10px;margin-top:14px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-link-cancel>Volver</button><button class="save-tx-btn" style="flex:1;" data-link-confirm>Asignar</button></div></div>';
  }
  __name(renderAssignAmountStep, "renderAssignAmountStep");
  function renderLinkFlowContent() {
    const lf = state.linkFlow;
    if (lf.mode === "fromPendiente") {
      const gastoTx = getTx(lf.expenseTxId);
      const p = gastoTx ? gastoTx.porCobrar[lf.idx] : null;
      if (!gastoTx || !p) return '<div class="sheet-top"><div class="merchant">Ya no existe</div></div>';
      if (lf.seleccionado) {
        const incomeTx = getTx(lf.seleccionado);
        if (incomeTx) return renderAssignAmountStep(p, gastoTx, incomeTx, lf.idx);
        lf.seleccionado = null;
      }
      const asignaciones = p.asignaciones && p.asignaciones.length ? p.asignaciones : p.linkedTxId ? [{ incomeTxId: p.linkedTxId, monto: p.montoRecibido }] : [];
      const yaAsignadoTotal = receivableAssignedTotal(p);
      const asignadosHtml = asignaciones.length ? '<div class="card" style="padding:12px 16px;margin-bottom:12px;"><div class="sheet-block-title" style="margin-bottom:6px;">Pagos ya asignados</div>' + asignaciones.map((a) => {
        const it = getTx(a.incomeTxId);
        return '<div class="split-row" style="align-items:center;"><span style="flex:1;">' + esc(it ? it.comercio : "Dep\xF3sito") + '</span><span class="tabular muted" style="margin-right:8px;">' + money(a.monto) + '</span><button class="rm-btn" data-unassign-income="' + lf.expenseTxId + "|" + lf.idx + "|" + a.incomeTxId + '" aria-label="Quitar esta asignaci\xF3n">' + ICONS.trash + "</button></div>";
      }).join("") + "</div>" : "";
      const ingresos = TRANSACTIONS.filter((t) => t.tipo === "ingreso").slice().sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));
      const rows = ingresos.map((t) => {
        const restanteDeposito = Math.max(t.monto - incomeAssignedTotal(t.id), 0);
        return '<button class="link-pick-row" data-select-income="' + t.id + '"><span class="link-pick-body"><span class="link-pick-name">' + esc(t.comercio) + '</span><span class="link-pick-sub">' + dayLabel(t.fecha) + (restanteDeposito < t.monto ? " \xB7 le quedan " + money(restanteDeposito) + " sin asignar" : "") + '</span></span><span class="link-pick-amt tabular pos">+' + money(t.monto) + "</span></button>";
      }).join("");
      return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">\xBFQu\xE9 dep\xF3sito corresponde?</div><div class="meta">Elige el ingreso que corresponde a ' + (p.persona || "este pendiente") + " \u2014 " + esc(gastoTx.comercio) + (yaAsignadoTotal > 0 ? " \xB7 ya asignado: " + money(yaAsignadoTotal) : "") + ".</div></div>" + asignadosHtml + (ingresos.length ? rows : '<div class="card placeholder-card">' + ICONS.inbox + "<h3>No tienes ingresos registrados</h3><p>Cuando tengas una transacci\xF3n de ingreso, aparecer\xE1 ac\xE1 para vincularla.</p></div>");
    } else {
      const ingresoTx = getTx(lf.incomeTxId);
      if (!ingresoTx) return '<div class="sheet-top"><div class="merchant">Ya no existe</div></div>';
      if (lf.seleccionado) {
        const gastoTx = getTx(lf.seleccionado.expenseTxId);
        const p = gastoTx ? gastoTx.porCobrar[lf.seleccionado.idx] : null;
        if (gastoTx && p) return renderAssignAmountStep(p, gastoTx, ingresoTx, lf.seleccionado.idx);
        lf.seleccionado = null;
      }
      const pendientes = allPendingReceivables();
      const yaAsignadoDelDeposito = incomeAssignedTotal(ingresoTx.id);
      const linksDeEsteDeposito = receivablesLinkedFrom(ingresoTx.id);
      const asignadosHtml = linksDeEsteDeposito.length ? '<div class="card" style="padding:12px 16px;margin-bottom:12px;"><div class="sheet-block-title" style="margin-bottom:6px;">Ya asignado a</div>' + linksDeEsteDeposito.map((l) => {
        return '<div class="split-row" style="align-items:center;"><span style="flex:1;">' + (l.persona || "Sin nombre") + " \u2014 " + esc(l.comercio) + '</span><span class="tabular muted" style="margin-right:8px;">' + money(l.montoAsignado) + '</span><button class="rm-btn" data-unassign-income="' + l.expenseTxId + "|" + l.idx + "|" + ingresoTx.id + '" aria-label="Quitar esta asignaci\xF3n">' + ICONS.trash + "</button></div>";
      }).join("") + "</div>" : "";
      const rows = pendientes.map((p) => {
        const montoTxt = p.monto != null ? money(p.restante) + " restante" : "monto por confirmar";
        return '<button class="link-pick-row" data-select-pending="' + p.expenseTxId + "|" + p.idx + '"><span class="link-pick-body"><span class="link-pick-name">' + esc(p.persona || "Sin nombre") + (p.tipo === "reembolso" ? ' <span class="pend-tipo-tag" style="margin-left:4px;">Reembolso</span>' : "") + (p.estado === "parcial" ? ' <span class="pend-tipo-tag" style="margin-left:4px;">Parcial</span>' : "") + '</span><span class="link-pick-sub">' + esc(p.comercio) + " \xB7 " + dayLabel(p.fecha) + '</span></span><span class="link-pick-amt tabular muted">' + montoTxt + "</span></button>";
      }).join("");
      const gastos = TRANSACTIONS.filter((t) => t.tipo === "gasto" && t.estado !== "no_es_gasto").slice().sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora));
      const gastoRows = gastos.map(
        (t) => '<button class="link-pick-row" data-pick-gasto-reembolso="' + t.id + '"><span class="link-pick-body"><span class="link-pick-name">' + esc(t.comercio) + '</span><span class="link-pick-sub">' + dayLabel(t.fecha) + '</span></span><span class="link-pick-amt tabular muted">' + money(t.monto) + "</span></button>"
      ).join("");
      const reembolsoInesperado = '<button class="split-toggle-link" data-toggle-mostrar-gastos-reembolso style="display:block;margin:14px 0 8px;">' + (lf.mostrarGastos ? "Ocultar gastos" : "\xBFEs un reembolso que no esperabas? Elige el gasto original") + "</button>" + (lf.mostrarGastos ? gastos.length ? gastoRows : '<p class="muted" style="font-size:12.5px;">No tienes gastos registrados todav\xEDa.</p>' : "");
      return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">\xBFA qu\xE9 pendiente corresponde?</div><div class="meta">Este dep\xF3sito de ' + money(ingresoTx.monto) + " (" + esc(ingresoTx.comercio) + ")" + (yaAsignadoDelDeposito > 0 ? " ya tiene " + money(yaAsignadoDelDeposito) + " asignado" : "") + ".</div></div>" + asignadosHtml + (pendientes.length ? rows : '<div class="card placeholder-card">' + ICONS.checkCircle + "<h3>No tienes pendientes</h3><p>No hay ning\xFAn cobro o reembolso pendiente para vincular todav\xEDa.</p></div>") + reembolsoInesperado;
    }
  }
  __name(renderLinkFlowContent, "renderLinkFlowContent");
  var receiptItemIdCounter2 = 0;
  function nextReceiptItemId() {
    receiptItemIdCounter2++;
    return receiptItemIdCounter2;
  }
  __name(nextReceiptItemId, "nextReceiptItemId");
  function receiptPeople() {
    return ["Yo"].concat(CONTACTS);
  }
  __name(receiptPeople, "receiptPeople");
  function openReceiptFlow(expenseTxId) {
    const gastoTx = getTx(expenseTxId);
    if (!gastoTx) return;
    state.boleta = { step: "capturar", expenseTxId, comercio: gastoTx.comercio, items: [], asign: {}, propinaUnit: "%", propinaValor: "" };
    openSheetOverlay();
    renderSheet();
    document.getElementById("sheet-content").scrollTop = 0;
  }
  __name(openReceiptFlow, "openReceiptFlow");
  function receiptPersonTotals() {
    const b = state.boleta;
    const totals = {};
    receiptPeople().forEach((p) => totals[p] = 0);
    b.items.forEach((item) => {
      const asignados = b.asign[item.id] || [];
      if (asignados.length === 0) return;
      const share = item.monto / asignados.length;
      asignados.forEach((p) => {
        totals[p] = (totals[p] || 0) + share;
      });
    });
    return totals;
  }
  __name(receiptPersonTotals, "receiptPersonTotals");
  function receiptTotal() {
    return state.boleta.items.reduce((s, i) => s + i.monto, 0);
  }
  __name(receiptTotal, "receiptTotal");
  function receiptTipAmount() {
    const b = state.boleta;
    const v = b.propinaValor === "" ? null : safeEvalExpr(String(b.propinaValor));
    if (v == null || v <= 0) return 0;
    return b.propinaUnit === "%" ? Math.round(receiptTotal() * v / 100) : Math.round(v);
  }
  __name(receiptTipAmount, "receiptTipAmount");
  function receiptTotalWithTip() {
    return receiptTotal() + receiptTipAmount();
  }
  __name(receiptTotalWithTip, "receiptTotalWithTip");
  function receiptPersonTotalsWithTip() {
    const subtotal = receiptTotal();
    const propina = receiptTipAmount();
    const base = receiptPersonTotals();
    if (propina <= 0 || subtotal <= 0) return base;
    const factor = (subtotal + propina) / subtotal;
    const out = {};
    Object.keys(base).forEach((p) => {
      out[p] = base[p] * factor;
    });
    return out;
  }
  __name(receiptPersonTotalsWithTip, "receiptPersonTotalsWithTip");
  function renderReceiptCapture() {
    const b = state.boleta;
    const configurado = boletaWorkerConfigured();
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">Boleta de ' + esc(b.comercio || "esta transacci\xF3n") + '</div><div class="meta">S\xE1cale una foto o s\xFAbela desde tu galer\xEDa y la convertimos en una lista de items para repartir.</div></div><div class="boleta-capture-row"><label class="boleta-capture-btn" style="cursor:pointer;">' + ICONS.camera + '<span>Tomar foto</span><input type="file" accept="image/*" capture="environment" data-receipt-file-input style="display:none;"></label><label class="boleta-capture-btn" style="cursor:pointer;">' + ICONS.image + '<span>Elegir de galer\xEDa</span><input type="file" accept="image/*" data-receipt-file-input style="display:none;"></label></div>' + (configurado ? "" : '<div class="file-format-hint">Todav\xEDa falta terminar de configurar el lector de boletas -- mientras tanto puedes agregar los items a mano en el siguiente paso.</div>') + '<button class="split-add" data-receipt-goto="items">' + ICONS.plus + " Prefiero agregar los items a mano</button>";
  }
  __name(renderReceiptCapture, "renderReceiptCapture");
  function renderReceiptProcessing() {
    return '<div class="boleta-processing"><div class="boleta-spinner"></div><span>Leyendo tu boleta\u2026</span></div>';
  }
  __name(renderReceiptProcessing, "renderReceiptProcessing");
  function renderReceiptItems() {
    const b = state.boleta;
    const rows = b.items.map(
      (item, idx) => '<div class="split-row" data-receipt-item-row="' + idx + '"><input type="text" data-receipt-item-name="' + idx + '" value="' + esc(item.nombre) + '" placeholder="Nombre del item"><span class="num-wrap"><input type="text" inputmode="decimal" data-receipt-item-amount="' + idx + '" value="' + item.monto + '"><span>$</span></span><button class="rm-btn" data-receipt-item-remove="' + idx + '">' + ICONS.trash + "</button></div>"
    ).join("");
    const total = receiptTotal();
    const canContinue = b.items.length > 0 && total > 0;
    const quickChips = [10, 15, 20].map(
      (pct) => '<button class="boleta-tip-chip' + (b.propinaUnit === "%" && Number(b.propinaValor) === pct ? " active" : "") + '" data-receipt-tip-quick="' + pct + '">' + pct + "%</button>"
    ).join("");
    const propinaCard = '<div class="card boleta-propina-card"><div class="split-mode-row"><span class="muted" style="font-size:12.5px;">\xBFAgregaste propina?</span><div class="mini-toggle"><button data-receipt-tip-unit="%" class="' + (b.propinaUnit === "%" ? "active" : "") + '">%</button><button data-receipt-tip-unit="$" class="' + (b.propinaUnit === "$" ? "active" : "") + '">$</button></div></div>' + (b.propinaUnit === "%" ? '<div class="boleta-tip-chips">' + quickChips + "</div>" : "") + '<span class="num-wrap"><input type="text" inputmode="decimal" data-receipt-tip-input value="' + b.propinaValor + '" placeholder="' + (b.propinaUnit === "%" ? "Otro %" : "Monto $") + '"><span>' + b.propinaUnit + "</span></span></div>";
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">' + esc(b.comercio || "Tu boleta") + '</div><div class="meta">Revisa los items \u2014 puedes editarlos, agregar o borrar antes de repartir.</div></div>' + rows + '<button class="split-add" data-receipt-add-item>' + ICONS.plus + " Agregar item</button>" + propinaCard + '<div id="boleta-totals-summary">' + renderReceiptItemsTotalsSummary() + '</div><button class="save-tx-btn" style="width:100%;margin-top:14px;" data-receipt-goto="asignar" ' + (canContinue ? "" : "disabled") + ">Continuar</button>";
  }
  __name(renderReceiptItems, "renderReceiptItems");
  function renderReceiptItemsTotalsSummary() {
    const total = receiptTotal();
    const propina = receiptTipAmount();
    const totalConPropina = receiptTotalWithTip();
    return propina > 0 ? '<div class="split-remaining"><span>Subtotal (sin propina)</span><span class="tabular muted">' + money(total) + '</span></div><div class="split-remaining"><span>Propina</span><span class="tabular">' + money(propina) + '</span></div><div class="split-remaining"><span>Total con propina</span><span class="tabular" style="font-weight:800;">' + money(totalConPropina) + "</span></div>" : '<div class="split-remaining"><span>Total de la boleta</span><span class="tabular">' + money(total) + "</span></div>";
  }
  __name(renderReceiptItemsTotalsSummary, "renderReceiptItemsTotalsSummary");
  function renderReceiptAssign() {
    const b = state.boleta;
    const personas = receiptPeople();
    const itemBlocks = b.items.map((item) => {
      const asignados = b.asign[item.id] || [];
      const chips = personas.map(
        (p) => '<button class="boleta-person-chip' + (asignados.includes(p) ? " active" : "") + '" data-receipt-toggle-person="' + item.id + "|" + p + '">' + p + "</button>"
      ).join("");
      return '<div class="card boleta-item-block"><div class="boleta-item-head"><span class="boleta-item-name">' + esc(item.nombre) + '</span><span class="boleta-item-amt tabular">' + money(item.monto) + '</span></div><div class="boleta-person-chips">' + chips + "</div>" + (asignados.length === 0 ? '<div class="file-format-hint" style="margin-top:8px;">Sin asignar todav\xEDa.</div>' : "") + "</div>";
    }).join("");
    const totals = receiptPersonTotalsWithTip();
    const totalsSin = receiptPersonTotals();
    const conPropina = receiptTipAmount() > 0;
    const sinAsignar = b.items.some((i) => !(b.asign[i.id] || []).length);
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">\xBFQui\xE9n se comi\xF3 qu\xE9?</div><div class="meta">Toca los nombres de cada item \u2014 si lo comieron entre varios, se divide en partes iguales.</div></div>' + itemBlocks + '<div class="card boleta-totals-card">' + personas.map((p) => receiptTotalRowHtml(p, totalsSin[p] || 0, totals[p] || 0, conPropina, false)).join("") + '</div><button class="save-tx-btn" style="width:100%;margin-top:14px;" data-receipt-goto="resumen" ' + (sinAsignar ? "disabled" : "") + ">Continuar</button>" + (sinAsignar ? '<div class="field-error">Asigna cada item a al menos una persona para continuar.</div>' : "");
  }
  __name(renderReceiptAssign, "renderReceiptAssign");
  function receiptTotalRowHtml(nombre, sinPropina, conPropinaMonto, showBoth, esYo) {
    const amt = showBoth ? '<span class="amt-group"><span class="muted tabular boleta-amt-sin">' + money(sinPropina) + ' sin propina</span><span class="amt tabular">' + money(conPropinaMonto) + "</span></span>" : '<span class="amt tabular">' + money(conPropinaMonto) + "</span>";
    return '<div class="boleta-total-row"><span class="name">' + nombre + (esYo ? " (t\xFA)" : "") + "</span>" + amt + "</div>";
  }
  __name(receiptTotalRowHtml, "receiptTotalRowHtml");
  function renderReceiptSummary() {
    const b = state.boleta;
    const totals = receiptPersonTotalsWithTip();
    const totalsSin = receiptPersonTotals();
    const conPropina = receiptTipAmount() > 0;
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">As\xED queda repartido</div><div class="meta">Total de la boleta: ' + money(receiptTotalWithTip()) + (conPropina ? " (incluye propina)" : "") + '</div></div><div class="card boleta-totals-card">' + receiptPeople().map((p) => receiptTotalRowHtml(p, totalsSin[p] || 0, totals[p] || 0, conPropina, p === "Yo")).join("") + '</div><div class="boleta-preview-banner">' + ICONS.sparkle + '<span>Pr\xF3ximamente: vas a poder mandarles un link para que cada uno marque lo que consumi\xF3, sin que tengas que calcular t\xFA.</span></div><button class="save-tx-btn" style="width:100%;margin-top:14px;" data-receipt-save>Guardar reparto en la transacci\xF3n</button>';
  }
  __name(renderReceiptSummary, "renderReceiptSummary");
  function renderReceiptSheetContent() {
    const step = state.boleta.step;
    if (step === "capturar") return renderReceiptCapture();
    if (step === "procesando") return renderReceiptProcessing();
    if (step === "items") return renderReceiptItems();
    if (step === "asignar") return renderReceiptAssign();
    return renderReceiptSummary();
  }
  __name(renderReceiptSheetContent, "renderReceiptSheetContent");
  function saveReceipt() {
    const b = state.boleta;
    const gastoTx = getTx(b.expenseTxId);
    if (!gastoTx) return;
    const totals = receiptPersonTotalsWithTip();
    const nuevoPorCobrar = receiptPeople().filter((p) => p !== "Yo" && totals[p] > 0).map((p) => ({ persona: p, monto: Math.round(totals[p]), pagado: false, tipo: "persona", montoRecibido: null, linkedTxId: null }));
    gastoTx.porCobrar = nuevoPorCobrar;
    if (nuevoPorCobrar.length > 0) gastoTx.estado = "por_cobrar";
    state.splitCollectMode[gastoTx.id] = true;
    state.boleta = null;
    closeSheet();
    render();
    openSheet(gastoTx.id);
    toast("Reparto guardado en la transacci\xF3n");
  }
  __name(saveReceipt, "saveReceipt");
  function chipToggle(attrName, id, label, icon2, active) {
    return '<button class="cat-picker-chip" data-' + attrName + '="' + id + '" ' + (active ? 'style="background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink);"' : "") + ">" + (icon2 ? catIconMarkup(icon2) + " " : "") + esc(label) + "</button>";
  }
  __name(chipToggle, "chipToggle");
  function renderFilterSheetContent() {
    const af = state.advFilters;
    const catChips = '<div class="cat-picker-grid">' + chipToggle("toggle-filter-cat", "__sin_cat__", "Sin categor\xEDa", null, af.cats.includes("__sin_cat__")) + Object.keys(CATEGORIES).filter((k) => CATEGORIES[k].tipo !== "inversion").map((k) => chipToggle("toggle-filter-cat", k, CATEGORIES[k].nombre, CATEGORIES[k].icon, af.cats.includes(k))).join("") + investmentCatOptions().map((o) => chipToggle("toggle-filter-cat", o.value, o.label, o.icon, af.cats.includes(o.value))).join("") + "</div>";
    const medioChips = '<div class="cat-picker-grid">' + Object.keys(PAYMENT_METHODS).filter((k) => k !== SHARED_EXPENSE_PAYMENT_METHOD_ID).map((k) => chipToggle("toggle-filter-medio", k, PAYMENT_METHODS[k].nombre, PAYMENT_METHODS[k].icon, af.medios.includes(k))).join("") + "</div>";
    const grupoChips = GROUPS.length ? '<div class="cat-picker-grid">' + chipToggle("toggle-filter-grupo", PERSONAL_GROUP_ID, "Personal", "\u{1F64B}", af.grupos.includes(PERSONAL_GROUP_ID)) + GROUPS.map((g) => chipToggle("toggle-filter-grupo", g.id, g.nombre, g.icono, af.grupos.includes(g.id))).join("") + "</div>" : "";
    const count = advFilterCount();
    return '<div class="sheet-top" style="text-align:left;padding:8px 2px 4px;"><div class="merchant" style="font-size:17px;">Filtros</div><div class="meta">Filtra las transacciones por categor\xEDa, tarjeta, grupo o fecha.</div></div><div class="sheet-block"><div class="sheet-block-title">Categor\xEDa</div>' + catChips + '</div><div class="sheet-block"><div class="sheet-block-title">Tarjeta / medio</div>' + medioChips + "</div>" + (grupoChips ? '<div class="sheet-block"><div class="sheet-block-title">Grupo</div>' + grupoChips + "</div>" : "") + '<div class="sheet-block"><div class="sheet-block-title">Rango de fechas</div><div class="filter-date-row"><input type="date" data-filter-date="from" value="' + (af.dateFrom || "") + '" aria-label="Desde"><input type="date" data-filter-date="to" value="' + (af.dateTo || "") + '" aria-label="Hasta"></div></div><div class="sheet-block" style="display:flex;gap:10px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-clear-advfilters>Limpiar' + (count ? " (" + count + ")" : "") + '</button><button class="save-tx-btn" style="flex:1;" data-apply-advfilters>Ver resultados</button></div>';
  }
  __name(renderFilterSheetContent, "renderFilterSheetContent");
  function renderNewTxSheetContent(d) {
    const tipoOpts = [{ id: "gasto", label: "Gasto" }, { id: "ingreso", label: "Ingreso" }, { id: "inversion", label: "Inversi\xF3n" }];
    const medioOpts = Object.keys(PAYMENT_METHODS).map((k) => '<option value="' + k + '" ' + (d.medio === k ? "selected" : "") + ">" + esc(PAYMENT_METHODS[k].nombre) + "</option>").join("") + '<option value="__nuevo_medio__">+ Agregar tarjeta o medio nuevo\u2026</option>';
    const canSave = d.comercio.trim().length > 0 && d.monto > 0;
    const nm = state.newPaymentMethodDraft;
    const isInvestDraft = d.tipo === "inversion";
    const newPaymentMethodForm = state.addingPaymentMethod ? '<div class="new-medio-form"><label class="draft-label">Nombre de la tarjeta o medio</label><input type="text" class="draft-input" data-new-payment-method-field="nombre" value="' + esc(nm.nombre) + '" placeholder="Ej: Visa Falabella, Mach\u2026"><label class="draft-label" style="margin-top:12px;">\xDAltimos 4 d\xEDgitos (opcional)</label><input type="text" inputmode="numeric" maxlength="4" class="draft-input" data-new-payment-method-field="ultimos4" value="' + esc(nm.ultimos4) + '" placeholder="Ej: 1234"><div style="display:flex;gap:10px;margin-top:12px;"><button class="save-tx-btn" style="background:var(--surface-sunken);color:var(--text);flex:1;" data-cancel-new-payment-method>Cancelar</button><button class="save-tx-btn" style="flex:1;" data-save-new-payment-method ' + (nm.nombre.trim() ? "" : "disabled") + ">Agregar</button></div></div>" : "";
    return '<div class="sheet-top" style="padding-top:4px;"><div class="meta" style="font-size:13px;font-weight:700;color:var(--text);">Nueva transacci\xF3n</div></div><div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Comercio y monto</div><div class="draft-field"><label class="draft-label">Comercio</label><input type="text" class="draft-input" data-draft-field="comercio" value="' + esc(d.comercio) + '" placeholder="Ej: Jumbo, Uber, Sueldo\u2026"></div><div class="draft-field" style="margin-top:14px;"><label class="draft-label">Monto</label>' + monedaSelectorHtml(d) + '<input type="text" inputmode="decimal" class="draft-input amount tabular" data-draft-field="monto" value="' + (esUSD(d) ? d.montoOriginal || "" : d.monto || "") + '" placeholder="0">' + conversionHtml(d) + '</div><div class="draft-field" style="margin-top:14px;"><label class="draft-label">Fecha</label><input type="date" class="draft-input" data-draft-field="fecha" value="' + d.fecha + '"></div></div><div class="sheet-block card" style="padding:16px;"><div class="draft-label" style="margin-bottom:7px;">Tipo</div>' + segmentedHtml("draft-tipo", tipoOpts, d.tipo) + (isInvestDraft ? "" : '<div class="draft-label" style="margin:16px 0 7px;">Recurrencia</div>' + segmentedHtml("draft-recurrencia", [{ id: "variable", label: "Variable" }, { id: "mensual", label: "Mensual" }, { id: "anual", label: "Anual" }], d.recurrencia)) + '</div><div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Categor\xEDa</div>' + renderDraftCategoryRow(d) + "</div>" + // Acciones rápidas (marcar por cobrar a alguien/reembolso pendiente/no es gasto) BEFORE the
    // transaction is even saved -- the whole point of this fix, mirroring exactly what a gasto's
    // detail already offers after saving (same block, same events.ts handlers, resolved via
    // currentEditableTx() instead of getTx() while state.creatingNew is true). Only for gasto,
    // same gating as the saved-tx detail (there isIncome/isInvest both skip it).
    (d.tipo === "gasto" ? renderQuickActionsBlock(d) : d.tipo === "ingreso" ? renderIncomeQuickActionsBlock(d) : "") + '<div class="sheet-block card" style="padding:16px;"><div class="sheet-block-title">Medio de pago</div>' + (state.addingPaymentMethod ? "" : '<select class="draft-select" data-draft-field="medio">' + medioOpts + "</select>") + newPaymentMethodForm + '</div><button class="save-tx-btn" data-save-draft="1" ' + (canSave ? "" : "disabled") + ">Guardar transacci\xF3n</button>" + (canSave ? "" : '<div class="field-error">Ponle un nombre de comercio y un monto para poder guardar.</div>');
  }
  __name(renderNewTxSheetContent, "renderNewTxSheetContent");
  function saveDraftTx() {
    const d = state.draftTx;
    if (!d || d.comercio.trim().length === 0 || !(d.monto > 0)) return null;
    draftIdCounter++;
    const id = "manual-" + Date.now() + "-" + draftIdCounter;
    const tx = {
      id,
      fecha: d.fecha,
      hora: d.hora,
      comercio: d.comercio.trim(),
      monto: Math.round(d.monto),
      medio: d.medio,
      tipo: d.tipo,
      recurrencia: d.recurrencia,
      // d.estado is only ever set once Acciones rápidas has been touched on the draft (see
      // renderQuickActionsBlock/the data-action dispatcher in events.ts, both now operating on
      // state.draftTx via currentEditableTx() the same way they operate on a saved Transaction) --
      // the old categorías-based default is still the fallback for the plain "just save it" path,
      // exactly as it always was.
      estado: d.estado || (d.categorias.length > 0 ? "confirmado" : "pendiente"),
      categorias: d.categorias.length > 0 ? [{ cat: d.categorias[0].cat, monto: Math.round(d.monto) }] : [],
      // Same reasoning: whatever porCobrar rows (persona and/or reembolso) got built pre-save
      // carry straight over -- this is a data-continuity fix, not a new accounting rule, so a
      // gasto created with "Por cobrar a alguien" already filled in ends up identical to one
      // saved bare and then edited the old two-step way.
      porCobrar: d.porCobrar && d.porCobrar.length > 0 ? d.porCobrar : [],
      reglaAuto: false,
      nota: "",
      // monto (arriba) ya está en pesos -- el campo de monto en USD escribe montoOriginal y
      // deja monto convertido, así que acá no hay que convertir nada, solo arrastrar la
      // trazabilidad. Una compra en pesos no lleva ninguno de los tres campos.
      origen: "manual"
      // typed by hand right here -- the reconciliation engine (reconcile.ts) can never touch this
    };
    if (esUSD(d) && d.tipoCambio) {
      tx.moneda = "USD";
      tx.montoOriginal = d.montoOriginal;
      tx.tipoCambio = d.tipoCambio;
    }
    if (d.pagador) tx.pagador = d.pagador;
    if (d.divisionTipo) tx.divisionTipo = d.divisionTipo;
    TRANSACTIONS.push(tx);
    ensureMonthExists(periodoDeTx(tx));
    if (tx.tipo === "inversion" && tx.categorias[0]) {
      bumpPlatformValueForContribution(platformIdForInvestmentCat(tx.categorias[0].cat), tx.monto);
    }
    if (state.createExpenseFromGroupId) {
      state.openTxId = id;
      state.creatingNew = false;
      renderSheet();
      document.getElementById("sheet-content").scrollTop = 0;
    } else {
      state.categoryFilter = null;
      state.categoryFilterMonth = null;
      state.filter = "todas";
      state.tab = "transacciones";
      closeSheet();
      render();
      toast("Transacci\xF3n agregada");
    }
    return tx;
  }
  __name(saveDraftTx, "saveDraftTx");
  function renderSheet() {
    if (state.boleta) {
      const contentEl2 = document.getElementById("sheet-content");
      contentEl2.innerHTML = renderReceiptSheetContent();
      document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
      return;
    }
    if (state.linkFlow) {
      const contentEl2 = document.getElementById("sheet-content");
      contentEl2.innerHTML = renderLinkFlowContent();
      document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
      return;
    }
    if (state.filterSheetOpen) {
      const contentEl2 = document.getElementById("sheet-content");
      contentEl2.innerHTML = renderFilterSheetContent();
      document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
      return;
    }
    if (state.deleteSheet) {
      const contentEl2 = document.getElementById("sheet-content");
      contentEl2.innerHTML = renderEliminarTxContent();
      document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
      return;
    }
    if (state.notaSheet) {
      const contentEl2 = document.getElementById("sheet-content");
      contentEl2.innerHTML = renderNotaCategoriaContent();
      document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
      return;
    }
    if (state.creatingNew) {
      const contentEl2 = document.getElementById("sheet-content");
      contentEl2.innerHTML = renderNewTxSheetContent(state.draftTx);
      document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
      return;
    }
    if (!state.openTxId) {
      return;
    }
    const t = getTx(state.openTxId);
    if (!t) {
      closeSheet();
      return;
    }
    const contentEl = document.getElementById("sheet-content");
    contentEl.innerHTML = renderSheetContent(t);
    document.getElementById("sheet-close-btn").innerHTML = ICONS.close;
  }
  __name(renderSheet, "renderSheet");

  // src/shared-expenses.ts
  function participantsOfGroup(groupId) {
    return GROUP_PARTICIPANTS.filter((p) => p.grupo_id === groupId);
  }
  __name(participantsOfGroup, "participantsOfGroup");
  function expensesOfGroup(groupId) {
    return SHARED_EXPENSES.filter((g) => g.grupo_id === groupId);
  }
  __name(expensesOfGroup, "expensesOfGroup");
  function participantHasHistory(participantId) {
    if (SHARED_EXPENSES.some((g) => g.pagado_por === participantId)) return true;
    if (SHARED_EXPENSES.some((g) => splitsOfExpense(g).some((r) => r.participante_id === participantId))) return true;
    if (PAID_BALANCES.some((s) => s.de_participante === participantId || s.a_participante === participantId)) return true;
    return false;
  }
  __name(participantHasHistory, "participantHasHistory");
  function splitsOfExpense(g) {
    return g.reparto || [];
  }
  __name(splitsOfExpense, "splitsOfExpense");
  function participantIdForUser(groupId, userId) {
    const p = GROUP_PARTICIPANTS.find((x) => x.grupo_id === groupId && x.user_id === userId);
    return p ? p.id : null;
  }
  __name(participantIdForUser, "participantIdForUser");
  function groupBalances(groupId) {
    const participants = participantsOfGroup(groupId);
    const expenses = expensesOfGroup(groupId);
    const settlements = PAID_BALANCES.filter((s) => s.grupo_id === groupId);
    return participants.map((p) => {
      const paid = expenses.filter((g) => g.pagado_por === p.id).reduce((s, g) => s + g.monto, 0);
      const owed = expenses.reduce((s, g) => {
        const item = splitsOfExpense(g).find((r) => r.participante_id === p.id);
        return s + (item ? item.monto : 0);
      }, 0);
      const paidToOthers = settlements.filter((s) => s.de_participante === p.id).reduce((s, x) => s + x.monto, 0);
      const receivedFromOthers = settlements.filter((s) => s.a_participante === p.id).reduce((s, x) => s + x.monto, 0);
      const balance = paid - owed + paidToOthers - receivedFromOthers;
      return { participantId: p.id, nombre: p.nombre, color: p.color, paid, owed, balance };
    });
  }
  __name(groupBalances, "groupBalances");
  function suggestedTransfers(groupId) {
    const balances = groupBalances(groupId).map((s) => ({ id: s.participantId, balance: Math.round(s.balance) }));
    const debtors = balances.filter((s) => s.balance < 0).map((s) => ({ id: s.id, monto: -s.balance })).sort((a, b) => b.monto - a.monto);
    const creditors = balances.filter((s) => s.balance > 0).map((s) => ({ id: s.id, monto: s.balance })).sort((a, b) => b.monto - a.monto);
    const out = [];
    let i = 0, j = 0;
    while (i < debtors.length && j < creditors.length) {
      const d = debtors[i], a = creditors[j];
      const monto = Math.min(d.monto, a.monto);
      if (monto > 0) out.push({ from: d.id, to: a.id, monto });
      d.monto -= monto;
      a.monto -= monto;
      if (d.monto <= 0) i++;
      if (a.monto <= 0) j++;
    }
    return out;
  }
  __name(suggestedTransfers, "suggestedTransfers");
  function splitEqually(monto, participantIds) {
    const n = participantIds.length;
    const out = {};
    if (n === 0) return out;
    const base = Math.floor(monto / n);
    const resto = Math.round(monto) - base * n;
    participantIds.forEach((id, idx) => {
      out[id] = base + (idx < resto ? 1 : 0);
    });
    return out;
  }
  __name(splitEqually, "splitEqually");
  function splitByShares(total, participantIds, partes) {
    const n = participantIds.length;
    const out = {};
    if (n === 0) return out;
    const sumPartes = participantIds.reduce((s, id) => s + Math.max(0, partes[id] || 0), 0);
    if (sumPartes <= 0) return splitEqually(total, participantIds);
    const base = {};
    let sumaBase = 0;
    participantIds.forEach((id) => {
      const b = Math.floor(total * Math.max(0, partes[id] || 0) / sumPartes);
      base[id] = b;
      sumaBase += b;
    });
    let resto = Math.round(total) - sumaBase;
    participantIds.forEach((id) => {
      out[id] = base[id] + (resto > 0 ? 1 : 0);
      if (resto > 0) resto--;
    });
    return out;
  }
  __name(splitByShares, "splitByShares");
  function computeShareAmounts(total, draft) {
    const ids = draft.participantesIncluidos;
    if (draft.divisionTipo === "iguales") {
      const partes = {};
      ids.forEach((id) => {
        const raw = draft.customValues[id];
        const v = raw == null || raw === "" ? 1 : safeEvalExpr(raw);
        partes[id] = v == null || v <= 0 ? 1 : v;
      });
      return splitByShares(total, ids, partes);
    }
    const out = {};
    const blancos = [];
    let asignado = 0;
    ids.forEach((id) => {
      const raw = draft.customValues[id];
      const v = raw == null || raw === "" ? null : safeEvalExpr(raw);
      if (v == null) {
        blancos.push(id);
        return;
      }
      const monto = draft.divisionTipo === "pct" ? Math.round(total * v / 100) : Math.round(v);
      out[id] = monto;
      asignado += monto;
    });
    if (blancos.length) {
      const partesIguales = {};
      blancos.forEach((id) => {
        partesIguales[id] = 1;
      });
      Object.assign(out, splitByShares(total - asignado, blancos, partesIguales));
    }
    return out;
  }
  __name(computeShareAmounts, "computeShareAmounts");
  function resetCustomValuesOnMembershipChange(d) {
    if (d.divisionTipo === "iguales") return;
    d.participantesIncluidos.forEach((id) => {
      delete d.customValues[id];
    });
  }
  __name(resetCustomValuesOnMembershipChange, "resetCustomValuesOnMembershipChange");
  function shareAmountsSum(amounts, includedIds) {
    return includedIds.reduce((s, id) => s + (amounts[id] || 0), 0);
  }
  __name(shareAmountsSum, "shareAmountsSum");
  function defaultPersonaSplitDraft(txId) {
    return {
      txId,
      groupId: null,
      divisionTipo: "iguales",
      pagadoPorId: "tu",
      participantesIncluidos: ["tu"],
      customValues: {},
      extraParticipants: []
    };
  }
  __name(defaultPersonaSplitDraft, "defaultPersonaSplitDraft");
  function draftFromExistingSplit(t) {
    const divisionTipo = t.divisionTipo || "iguales";
    const personaRows = (t.porCobrar || []).filter((p) => p.tipo === "persona");
    const deboRow = personaRows.find((p) => p.direccion === "debo");
    const seed = /* @__PURE__ */ __name((monto, divisionValor) => {
      if (divisionValor != null) return String(divisionValor);
      if (divisionTipo === "iguales") return "";
      if (divisionTipo === "pct") return String(t.monto ? Math.round(monto / t.monto * 1e3) / 10 : 0);
      return String(monto);
    }, "seed");
    if (t.pagador || deboRow) {
      const pagadoPorId = t.pagador || (deboRow ? deboRow.persona : "tu");
      const monto = deboRow ? deboRow.monto || 0 : 0;
      const customValues2 = {};
      customValues2["tu"] = seed(monto, deboRow ? deboRow.divisionValor : void 0);
      customValues2[pagadoPorId] = seed(t.monto - monto, t.pagadorDivisionValor);
      return {
        txId: t.id,
        groupId: null,
        divisionTipo,
        pagadoPorId,
        participantesIncluidos: ["tu", pagadoPorId],
        customValues: customValues2,
        extraParticipants: [pagadoPorId]
      };
    }
    const participantesIncluidos = ["tu", ...personaRows.map((p) => p.persona)];
    const customValues = {};
    const sumaOtros = personaRows.reduce((s, p) => s + (p.monto || 0), 0);
    customValues["tu"] = seed(t.monto - sumaOtros, t.pagadorDivisionValor);
    personaRows.forEach((p) => {
      customValues[p.persona] = seed(p.monto || 0, p.divisionValor);
    });
    return {
      txId: t.id,
      groupId: null,
      divisionTipo,
      pagadoPorId: "tu",
      participantesIncluidos,
      customValues,
      extraParticipants: personaRows.map((p) => p.persona)
    };
  }
  __name(draftFromExistingSplit, "draftFromExistingSplit");
  function draftFromExistingGroupSplit(t) {
    const gasto = SHARED_EXPENSES.find((g) => g.id === t.sharedExpenseId);
    if (!gasto) {
      const participantes = participantsOfGroup(t.groupId);
      return {
        txId: t.id,
        groupId: t.groupId,
        divisionTipo: "iguales",
        pagadoPorId: participantes[0] ? participantes[0].id : null,
        participantesIncluidos: participantes.map((p) => p.id),
        customValues: {},
        extraParticipants: []
      };
    }
    const divisionTipo = gasto.division_tipo || "iguales";
    const total = gasto.monto;
    const seed = /* @__PURE__ */ __name((monto) => {
      if (divisionTipo === "iguales") return "";
      if (divisionTipo === "pct") return String(total ? Math.round(monto / total * 1e3) / 10 : 0);
      return String(monto);
    }, "seed");
    const reparto = gasto.reparto || [];
    const participantesIncluidos = reparto.map((r) => r.participante_id);
    if (!participantesIncluidos.includes(gasto.pagado_por)) participantesIncluidos.push(gasto.pagado_por);
    const customValues = {};
    reparto.forEach((r) => {
      customValues[r.participante_id] = seed(r.monto);
    });
    if (customValues[gasto.pagado_por] == null) {
      const sumaOtros = reparto.reduce((s, r) => s + r.monto, 0);
      customValues[gasto.pagado_por] = seed(total - sumaOtros);
    }
    return {
      txId: t.id,
      groupId: t.groupId,
      divisionTipo,
      pagadoPorId: gasto.pagado_por,
      participantesIncluidos,
      customValues,
      extraParticipants: []
    };
  }
  __name(draftFromExistingGroupSplit, "draftFromExistingGroupSplit");
  function rawDivisionValor(draft, id) {
    const raw = draft.customValues[id];
    if (raw == null || raw === "") return void 0;
    const v = safeEvalExpr(raw);
    return v == null ? void 0 : v;
  }
  __name(rawDivisionValor, "rawDivisionValor");
  function commitPersonaSplit(t, draft, amounts) {
    const reembolsoRows = (t.porCobrar || []).filter((p) => p.tipo === "reembolso");
    let personaRows;
    if (draft.pagadoPorId === "tu") {
      personaRows = draft.participantesIncluidos.filter((id) => id !== "tu").map((id) => ({
        persona: id,
        monto: amounts[id] || 0,
        pagado: false,
        tipo: "persona",
        montoRecibido: null,
        linkedTxId: null,
        direccion: "me_deben",
        divisionValor: rawDivisionValor(draft, id)
      }));
      delete t.pagador;
    } else {
      personaRows = [{
        persona: draft.pagadoPorId,
        monto: amounts["tu"] || 0,
        pagado: false,
        tipo: "persona",
        montoRecibido: null,
        linkedTxId: null,
        direccion: "debo",
        divisionValor: rawDivisionValor(draft, "tu")
      }];
      t.pagador = draft.pagadoPorId;
    }
    t.pagadorDivisionValor = rawDivisionValor(draft, draft.pagadoPorId);
    t.divisionTipo = draft.divisionTipo;
    t.porCobrar = personaRows.concat(reembolsoRows);
    t.estado = personaRows.length > 0 || reembolsoRows.length > 0 ? "por_cobrar" : t.categorias.length > 0 ? "confirmado" : "pendiente";
  }
  __name(commitPersonaSplit, "commitPersonaSplit");
  function safeEvalExpr(raw) {
    const cleaned = String(raw).replace(/,/g, ".").replace(/\s+/g, "");
    if (cleaned === "" || !/^[0-9+\-*/().]*$/.test(cleaned)) return null;
    let pos = 0;
    function peek() {
      return cleaned[pos];
    }
    __name(peek, "peek");
    function parseExpr() {
      let v = parseTerm();
      while (peek() === "+" || peek() === "-") {
        const op = peek();
        pos++;
        const rhs = parseTerm();
        v = op === "+" ? v + rhs : v - rhs;
      }
      return v;
    }
    __name(parseExpr, "parseExpr");
    function parseTerm() {
      let v = parseFactor();
      while (peek() === "*" || peek() === "/") {
        const op = peek();
        pos++;
        const rhs = parseFactor();
        v = op === "*" ? v * rhs : v / rhs;
      }
      return v;
    }
    __name(parseTerm, "parseTerm");
    function parseFactor() {
      if (peek() === "(") {
        pos++;
        const v = parseExpr();
        if (peek() === ")") pos++;
        else throw 0;
        return v;
      }
      if (peek() === "-") {
        pos++;
        return -parseFactor();
      }
      if (peek() === "+") {
        pos++;
        return parseFactor();
      }
      const start = pos;
      while (/[0-9.]/.test(peek() || "")) pos++;
      if (start === pos) throw 0;
      return parseFloat(cleaned.slice(start, pos));
    }
    __name(parseFactor, "parseFactor");
    try {
      const result = parseExpr();
      if (pos !== cleaned.length) return null;
      return isFinite(result) ? result : null;
    } catch (e) {
      return null;
    }
  }
  __name(safeEvalExpr, "safeEvalExpr");
  function formatEditableNumber(v) {
    const r = Math.round(v * 100) / 100;
    return Math.abs(r - Math.round(r)) < 1e-3 ? String(Math.round(r)) : String(r);
  }
  __name(formatEditableNumber, "formatEditableNumber");
  function liveFormatThousands(el) {
    const raw = el.value;
    const negative = raw.trim().charAt(0) === "-";
    const digitsOnly = raw.replace(/[^\d]/g, "");
    const plainNumber = (negative ? "-" : "") + digitsOnly;
    if (raw.replace(/\./g, "") !== plainNumber || !digitsOnly) return;
    const cursorFromEnd = raw.length - (el.selectionStart == null ? raw.length : el.selectionStart);
    const formatted = (negative ? "-" : "") + digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    if (formatted === raw) return;
    el.value = formatted;
    const pos = Math.max(0, formatted.length - cursorFromEnd);
    el.setSelectionRange(pos, pos);
  }
  __name(liveFormatThousands, "liveFormatThousands");
  function stripThousandsMarks(raw) {
    const negative = raw.trim().charAt(0) === "-";
    const digitsOnly = raw.replace(/[^\d]/g, "");
    const plainNumber = (negative ? "-" : "") + digitsOnly;
    return digitsOnly && raw.replace(/\./g, "") === plainNumber ? plainNumber : raw;
  }
  __name(stripThousandsMarks, "stripThousandsMarks");
  function safeEvalMoneyExpr(raw) {
    return safeEvalExpr(stripThousandsMarks(raw));
  }
  __name(safeEvalMoneyExpr, "safeEvalMoneyExpr");
  function monthAddStr(ym, n) {
    const [y, m] = ym.split("-").map(Number);
    const total = y * 12 + (m - 1) + n;
    const ny = Math.floor(total / 12), nm = total % 12 + 1;
    return ny + "-" + String(nm).padStart(2, "0");
  }
  __name(monthAddStr, "monthAddStr");
  function monthLabelFor(ym) {
    const [y, m] = ym.split("-").map(Number);
    const name = MONTHS_LONG[m - 1];
    return name.charAt(0).toUpperCase() + name.slice(1) + " " + y;
  }
  __name(monthLabelFor, "monthLabelFor");
  function ensureMonthExists(ym) {
    if (!MONTHS.includes(ym)) {
      MONTHS.push(ym);
      MONTHS.sort();
      MONTH_LABEL[ym] = monthLabelFor(ym);
    }
    state.monthIndex = Math.min(state.monthIndex, MONTHS.length - 1);
  }
  __name(ensureMonthExists, "ensureMonthExists");
  function asegurarPeriodosDeTransacciones() {
    TRANSACTIONS.forEach((t) => {
      const ym = periodoDeTx(t);
      if (!MONTHS.includes(ym)) {
        MONTHS.push(ym);
      }
      if (!MONTH_LABEL[ym]) MONTH_LABEL[ym] = monthLabelFor(ym);
    });
    const hoy = periodoActual();
    if (!MONTHS.includes(hoy)) {
      MONTHS.push(hoy);
    }
    if (!MONTH_LABEL[hoy]) MONTH_LABEL[hoy] = monthLabelFor(hoy);
    MONTHS.sort();
  }
  __name(asegurarPeriodosDeTransacciones, "asegurarPeriodosDeTransacciones");
  function aplicarDiaInicioPeriodo(v) {
    const n = setDiaInicioPeriodo(v);
    asegurarPeriodosDeTransacciones();
    state.monthIndex = MONTHS.indexOf(periodoActual());
    state.categoryFilterMonth = null;
    state.evolutionSelectedMonth = null;
    return n;
  }
  __name(aplicarDiaInicioPeriodo, "aplicarDiaInicioPeriodo");
  function dateForInstallment(rootFecha, monthsAhead) {
    const ym = monthAddStr(rootFecha.slice(0, 7), monthsAhead);
    const day = parseInt(rootFecha.slice(8, 10), 10);
    const [y, m] = ym.split("-").map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    return ym + "-" + String(Math.min(day, lastDay)).padStart(2, "0");
  }
  __name(dateForInstallment, "dateForInstallment");
  function regenerateInstallmentsFor(rootId) {
    setTransactions(TRANSACTIONS.filter((t) => t.cuotaOf !== rootId));
    const root = getTx(rootId);
    if (root && root.cuotas && root.cuotas.total > 1) {
      for (let k = 2; k <= root.cuotas.total; k++) {
        const fecha = dateForInstallment(root.fecha, k - 1);
        ensureMonthExists(periodoDeTx({ fecha, categorias: root.categorias }));
        TRANSACTIONS.push({
          id: root.id + "-c" + k,
          fecha,
          hora: root.hora,
          comercio: root.comercio,
          monto: root.monto,
          medio: root.medio,
          tipo: root.tipo,
          recurrencia: root.recurrencia,
          estado: "confirmado",
          categorias: root.categorias.map((c) => ({ cat: c.cat, monto: c.monto })),
          porCobrar: [],
          reglaAuto: false,
          nota: root.nota,
          cuotaOf: root.id,
          cuotaNumero: k,
          cuotaTotal: root.cuotas.total,
          cuotaProyectada: true,
          // Same purchase as the root (installment 1), just a future month's charge -- inherits
          // its origen so reconcile.ts protects/allows it exactly like the root would be
          // protected/allowed (a manual cuota purchase's future installments stay manual too; an
          // auto-imported one's future installments stay reconcilable). No fuenteLineaId: unlike
          // the root, this row isn't (yet) backed by any specific statement line -- it only
          // becomes "backed" once a real future statement is reconciled against it, purely via
          // matchConfidence (fecha/monto/comercio), the same as any other automatic transaction.
          origen: root.origen
        });
      }
    }
  }
  __name(regenerateInstallmentsFor, "regenerateInstallmentsFor");

  // src/state.ts
  var CATEGORIES = {
    supermercado: { nombre: "Supermercado", tipo: "gasto", colorHue: 0, icon: "\u{1F6D2}" },
    restoranes: { nombre: "Restoranes y bares", tipo: "gasto", colorHue: 28, icon: "\u{1F37D}\uFE0F" },
    transporte: { nombre: "Transporte", tipo: "gasto", colorHue: 55, icon: "\u{1F695}" },
    hogar: { nombre: "Hogar", tipo: "gasto", colorHue: 83, icon: "\u{1F3E0}" },
    salud: { nombre: "Salud", tipo: "gasto", colorHue: 111, icon: "\u{1F48A}" },
    entretenimiento: { nombre: "Entretenimiento", tipo: "gasto", colorHue: 138, icon: "\u{1F3AC}" },
    deporte: { nombre: "Deporte", tipo: "gasto", colorHue: 166, icon: "\u{1F3C3}" },
    carrete: { nombre: "Carrete", tipo: "gasto", colorHue: 194, icon: "\u{1F37B}" },
    suscripciones: { nombre: "Suscripciones", tipo: "gasto", colorHue: 222, icon: "\u{1F4FA}" },
    compras: { nombre: "Compras", tipo: "gasto", colorHue: 249, icon: "\u{1F6CD}\uFE0F" },
    viajes: { nombre: "Viajes", tipo: "gasto", colorHue: 277, icon: "\u2708\uFE0F" },
    regalos: { nombre: "Regalos y donaciones", tipo: "gasto", colorHue: 305, icon: "\u{1F381}" },
    gastos_hormiga: { nombre: "Gastos hormiga", tipo: "gasto", colorHue: 332, icon: "\u{1F41C}" },
    sueldo: { nombre: "Sueldo", tipo: "ingreso", colorHue: 0, icon: "\u{1F4BC}" },
    pololos_extra: { nombre: "Pololos extra", tipo: "ingreso", colorHue: 180, icon: "\u2728" },
    fintual: { nombre: "Fintual", tipo: "inversion", colorHue: 0, icon: "trending" },
    racional: { nombre: "Racional", tipo: "inversion", colorHue: 72, icon: "trending" },
    banco_chile: { nombre: "Banco de Chile", tipo: "inversion", colorHue: 144, icon: "bank" },
    buda: { nombre: "Buda (cripto)", tipo: "inversion", colorHue: 216, icon: "coin" },
    // "Otros": a catch-all system-seeded platform (same family as the 4 above -- not something
    // the user creates by hand via "+ Agregar nueva plataforma") for one-off investments that
    // don't belong anywhere else and don't warrant their own platform/goal (see PLATFORM_DATA.otros
    // below and platformCurrentValue()/investmentCatOptions() in views/inversiones.ts). Placed
    // last on purpose: several fallbacks (activePlatformIds()[0], etc.) pick "the first active
    // platform" as a default when creating a goal, and 'otros' can never host a goal -- see
    // goalCapablePlatformIds() in views/inversiones.ts for the explicit guard against that anyway.
    otros: { nombre: "Otros", tipo: "inversion", colorHue: 288, icon: "layers" }
  };
  setCategoriasParaPeriodo(CATEGORIES);
  var CATEGORY_SEED_DEFAULTS = (function() {
    const out = {};
    Object.keys(CATEGORIES).forEach(function(k) {
      if (CATEGORIES[k].tipo !== "inversion") out[k] = Object.assign({}, CATEGORIES[k]);
    });
    return out;
  })();
  var PAYMENT_METHODS = {
    visa_bch: { nombre: "Visa Banco de Chile", corto: "\u2022\u2022\u2022\u2022 4821", icon: "card" },
    debito_bci: { nombre: "D\xE9bito BCI", corto: "\u2022\u2022\u2022\u2022 9034", icon: "card" },
    cuenta_vista: { nombre: "Cuenta Vista", corto: "Cta. Vista", icon: "bank" },
    efectivo: { nombre: "Efectivo", corto: "Efectivo", icon: "cash" }
  };
  var CONTACTS = ["Cata", "Fran", "Pancho", "Mam\xE1"];
  var BUDGETS = {
    supermercado: { meta: 18e4, alertas: { 80: true, 90: true, 100: true } },
    transporte: { meta: 9e4, alertas: { 80: true, 90: false, 100: true } },
    restoranes: { meta: 6e4, alertas: { 80: true, 90: true, 100: true } },
    hogar: { meta: 42e4, alertas: { 80: false, 90: false, 100: true } },
    salud: { meta: 3e4, alertas: { 80: true, 90: true, 100: true } },
    suscripciones: { meta: 15e3, alertas: { 80: true, 90: true, 100: true } }
  };
  var monthlyBudgetTotal = 9e5;
  var SPENDING_GOAL_PCT = { fijo: 45, variable: 17 };
  var TRANSFER_INFO = { nombre: "", rut: "", banco: "", tipoCuenta: "", numeroCuenta: "", email: "" };
  var goalIdCounter = 5;
  var importIdCounter3 = 0;
  var INVESTMENT_GOALS = [
    {
      id: "m1",
      nombre: "Fondo de emergencia",
      montoObjetivo: 3e6,
      aporteMensualMeta: 15e4,
      plataformaId: "banco_chile",
      plazo: "corto",
      comision: null,
      // This goal predates the app by a few months (per the user's own account) -- startingAmount
      // is what she'd already saved before April 2026 (2150000, the old aportadoNeto minus the
      // 70000 that t44+t69 below now contribute for real), so the total keeps landing in the same
      // place as before the redesign instead of jumping.
      startMonth: "2026-04",
      startingAmount: 208e4,
      checks: { "2026-04": true, "2026-05": true, "2026-06": false, "2026-07": true, "2026-08": true }
    },
    {
      id: "m2",
      nombre: "Pie departamento",
      montoObjetivo: 8e6,
      aporteMensualMeta: 3e5,
      plataformaId: "banco_chile",
      plazo: "medio",
      comision: null,
      // Same idea: old aportadoNeto (3200000) minus the 80000 that t17+t57 now contribute for real.
      startMonth: "2026-04",
      startingAmount: 312e4,
      checks: { "2026-04": true, "2026-05": true, "2026-06": true, "2026-07": true, "2026-08": true }
    },
    // fintual/racional/buda didn't have any goal of their own before this redesign -- their old
    // "Aporte X" transactions categorized straight to the platform. Rather than dumping all of
    // that history into an anonymous "General" bucket, each platform gets one plausible goal to
    // receive it (see the categorias reassignment on the transactions below), starting from
    // scratch (startingAmount:0) since there's no pre-app history to seed for these three.
    {
      id: "m3",
      nombre: "APV Fintual",
      montoObjetivo: 3e6,
      aporteMensualMeta: 1e5,
      plataformaId: "fintual",
      plazo: "largo",
      comision: null,
      startMonth: "2026-04",
      startingAmount: 0,
      checks: {}
    },
    {
      id: "m4",
      nombre: "Portafolio Racional",
      montoObjetivo: 15e5,
      aporteMensualMeta: 5e4,
      plataformaId: "racional",
      plazo: "largo",
      comision: null,
      startMonth: "2026-04",
      startingAmount: 0,
      checks: {}
    },
    {
      id: "m5",
      nombre: "Cripto especulativo",
      montoObjetivo: 3e5,
      aporteMensualMeta: 2e4,
      plataformaId: "buda",
      plazo: "corto",
      comision: null,
      startMonth: "2026-04",
      startingAmount: 0,
      checks: {}
    }
  ];
  var TOTAL_GOAL_CHECKS = { "2026-01": true, "2026-02": true, "2026-03": true, "2026-04": true, "2026-05": true, "2026-06": false, "2026-07": true, "2026-08": true };
  var NOTAS_CATEGORIA = {};
  function setNotasCategoria(v) {
    NOTAS_CATEGORIA = v || {};
  }
  __name(setNotasCategoria, "setNotasCategoria");
  function setNotaCategoria(mes, catId, texto) {
    const limpio = String(texto == null ? "" : texto).trim();
    if (!limpio) {
      if (NOTAS_CATEGORIA[mes]) {
        delete NOTAS_CATEGORIA[mes][catId];
        if (!Object.keys(NOTAS_CATEGORIA[mes]).length) delete NOTAS_CATEGORIA[mes];
      }
      return;
    }
    if (!NOTAS_CATEGORIA[mes]) NOTAS_CATEGORIA[mes] = {};
    NOTAS_CATEGORIA[mes][catId] = limpio;
  }
  __name(setNotaCategoria, "setNotaCategoria");
  function notaCategoria(mes, catId) {
    return NOTAS_CATEGORIA[mes] && NOTAS_CATEGORIA[mes][catId] || "";
  }
  __name(notaCategoria, "notaCategoria");
  var BUDGET_ALERTS_SENT = {};
  var UPDATE_THRESHOLD_DAYS = 30;
  var PLATFORM_DATA = {
    fintual: {
      valorHistorial: { "2026-04": 81600, "2026-05": 185400, "2026-06": 291200, "2026-07": 395600, "2026-08": 504e3 },
      fechaActualizacion: "2026-08-20",
      tasaAnual: null,
      comision: null,
      plazo: "largo"
    },
    racional: {
      valorHistorial: { "2026-04": 40800, "2026-05": 91800, "2026-06": 142800, "2026-07": 143500, "2026-08": 206e3 },
      fechaActualizacion: "2026-07-10",
      tasaAnual: null,
      comision: null,
      plazo: "largo"
    },
    banco_chile: {
      // This is the savings account where "Fondo de emergencia" + "Pie departamento" live (not
      // the APV, which is actually in Fintual) — that's why the value here is the sum of those
      // two goals month by month.
      // No term of its own: its two goals already bring their own (corto/medio) separately.
      valorHistorial: { "2026-04": 37e5, "2026-05": 415e4, "2026-06": 45e5, "2026-07": 5e6, "2026-08": 55e5 },
      fechaActualizacion: "2026-06-15",
      tasaAnual: null,
      comision: null,
      plazo: null
    },
    buda: {
      valorHistorial: { "2026-04": 0, "2026-05": 0, "2026-06": 0, "2026-07": 46e3, "2026-08": 17500 },
      fechaActualizacion: "2026-08-25",
      tasaAnual: null,
      comision: null,
      plazo: null
    },
    // "Otros": no valuation of its own to track (sinValuacion) -- its "value" is always exactly
    // what's been contributed to it (see platformCurrentValue() in views/inversiones.ts), so
    // there's never anything to type into valorHistorial/fechaActualizacion by hand.
    otros: {
      valorHistorial: {},
      fechaActualizacion: null,
      tasaAnual: null,
      comision: null,
      plazo: null,
      sinValuacion: true
    }
  };
  function computeDefaultPlanBase() {
    const currentMonth = periodoActual();
    const t = monthTotals(currentMonth);
    return Math.max(0, Math.round(t.ingresos - t.gastos));
  }
  __name(computeDefaultPlanBase, "computeDefaultPlanBase");
  function computeDefaultGoalPcts(base) {
    const out = {};
    INVESTMENT_GOALS.forEach((m) => {
      out[m.id] = base > 0 ? round1((m.aporteMensualMeta || 0) / base * 100) : 0;
    });
    return out;
  }
  __name(computeDefaultGoalPcts, "computeDefaultGoalPcts");
  function getPlannerDefaults() {
    const base = computeDefaultPlanBase();
    return {
      base,
      metaPcts: computeDefaultGoalPcts(base)
    };
  }
  __name(getPlannerDefaults, "getPlannerDefaults");
  var TRANSACTIONS = [
    { id: "t1", fecha: "2026-08-28", hora: "09:12", comercio: "Jumbo \xD1u\xF1oa", monto: 45e3, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 31500 }, { cat: "hogar", monto: 13500 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t2", fecha: "2026-08-28", hora: "08:05", comercio: "Copec Providencia", monto: 18e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 18e3 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t3", fecha: "2026-08-27", hora: "20:40", comercio: "Uber", monto: 6200, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 6200 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t4", fecha: "2026-08-27", hora: "13:15", comercio: "Copec Las Condes", monto: 22e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 22e3 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t5", fecha: "2026-08-26", hora: "21:03", comercio: "Restobar Lastarria", monto: 64e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "por_cobrar", categorias: [{ cat: "restoranes", monto: 64e3 }], porCobrar: [{ persona: "Cata", monto: 21333, pagado: true, tipo: "persona", montoRecibido: 21333, linkedTxId: null }, { persona: "Fran", monto: 21333, pagado: true, tipo: "persona", montoRecibido: 21333, linkedTxId: "t72" }], reglaAuto: false, nota: "Cumplea\xF1os Cata" },
    { id: "t6", fecha: "2026-08-25", hora: "07:50", comercio: "Sueldo Agosto", monto: 125e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "sueldo", monto: 125e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t7", fecha: "2026-08-24", hora: "19:00", comercio: "Netflix", monto: 7990, medio: "visa_bch", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "suscripciones", monto: 7990 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t8", fecha: "2026-08-23", hora: "12:30", comercio: "Farmacias Ahumada", monto: 15200, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "por_cobrar", categorias: [{ cat: "salud", monto: 15200 }], porCobrar: [{ persona: "Isapre", monto: null, pagado: false, tipo: "reembolso", montoRecibido: null, linkedTxId: null }], reglaAuto: false, nota: "Espero reembolso de la isapre" },
    { id: "t9", fecha: "2026-08-22", hora: "10:00", comercio: "Aporte Fintual", monto: 1e5, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m3", monto: 1e5 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t70", fecha: "2026-08-16", hora: "11:40", comercio: "Retiro parcial Buda", monto: -2e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "m5", monto: -2e4 }], porCobrar: [], reglaAuto: false, nota: "Retiro" },
    { id: "t71", fecha: "2026-07-20", hora: "10:00", comercio: "Reembolso Isapre", monto: 7500, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [], porCobrar: [], reglaAuto: false, nota: "" },
    // Fran transferred you her share of Restobar Lastarria (t5) — a real deposit, linked to that
    // 'persona' type pending item. That money must NOT add to "Income": it was already deducted
    // from "Expenses" when the bill was split, so counting it again here would double it in your
    // favor.
    { id: "t72", fecha: "2026-08-27", hora: "10:15", comercio: "Transferencia de Fran", monto: 21333, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [], porCobrar: [], reglaAuto: false, nota: "Su parte de la cena en Restobar Lastarria" },
    { id: "t10", fecha: "2026-08-21", hora: "18:22", comercio: "Cine Hoyts Costanera", monto: 12e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "entretenimiento", monto: 12e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t11", fecha: "2026-08-20", hora: "09:00", comercio: "Freelance dise\xF1o web", monto: 18e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "pololos_extra", monto: 18e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t30", fecha: "2026-08-28", hora: "19:45", comercio: "Compra Transbank *8842", monto: 12500, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "pendiente", categorias: [], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t31", fecha: "2026-08-10", hora: "16:20", comercio: "Falabella \xB7 Notebook", monto: 3e4, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "hogar", monto: 3e4 }], porCobrar: [], reglaAuto: false, nota: "", cuotas: { total: 3, montoTotal: 9e4 } },
    { id: "t32", fecha: "2026-08-07", hora: "13:30", comercio: "Sushi Bar Vitacura", monto: 36e3, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "por_cobrar", categorias: [{ cat: "restoranes", monto: 36e3 }], porCobrar: [{ persona: "Pancho", monto: 18e3, pagado: true, tipo: "persona", montoRecibido: 18e3, linkedTxId: null }], reglaAuto: false, nota: "" },
    { id: "t12", fecha: "2026-08-18", hora: "11:00", comercio: "L\xEDder Express", monto: 23800, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 23800 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t13", fecha: "2026-08-15", hora: "14:10", comercio: "Transferencia entre mis cuentas", monto: 2e5, medio: "cuenta_vista", tipo: "gasto", recurrencia: "variable", estado: "no_es_gasto", categorias: [], porCobrar: [], reglaAuto: false, nota: "Traspaso, no es un gasto real" },
    { id: "t14", fecha: "2026-08-12", hora: "08:40", comercio: "Copec Providencia", monto: 19500, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 19500 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t15", fecha: "2026-08-05", hora: "10:00", comercio: "Arriendo Depto", monto: 38e4, medio: "cuenta_vista", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "hogar", monto: 38e4 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t16", fecha: "2026-08-01", hora: "09:00", comercio: "Aporte Racional", monto: 6e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m4", monto: 6e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t17", fecha: "2026-07-31", hora: "10:00", comercio: "Aporte Banco de Chile", monto: 5e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m2", monto: 5e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t18", fecha: "2026-07-28", hora: "09:00", comercio: "Sueldo Julio", monto: 125e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "sueldo", monto: 125e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t19", fecha: "2026-07-26", hora: "20:00", comercio: "Jumbo \xD1u\xF1oa", monto: 52e3, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 52e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t20", fecha: "2026-07-24", hora: "13:00", comercio: "Copec Las Condes", monto: 21e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 21e3 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t21", fecha: "2026-07-20", hora: "19:30", comercio: "Rappi Delivery", monto: 14500, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "restoranes", monto: 14500 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t22", fecha: "2026-07-18", hora: "09:00", comercio: "Freelance dise\xF1o web", monto: 15e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "pololos_extra", monto: 15e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t23", fecha: "2026-07-15", hora: "11:00", comercio: "Farmacias Cruz Verde", monto: 9800, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "por_cobrar", categorias: [{ cat: "salud", monto: 9800 }], porCobrar: [{ persona: "Seguro complementario", monto: 8e3, pagado: true, tipo: "reembolso", montoRecibido: 7500, linkedTxId: "t71" }], reglaAuto: false, nota: "" },
    { id: "t24", fecha: "2026-07-14", hora: "18:00", comercio: "Netflix", monto: 7990, medio: "visa_bch", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "suscripciones", monto: 7990 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t25", fecha: "2026-07-10", hora: "10:00", comercio: "Arriendo Depto", monto: 38e4, medio: "cuenta_vista", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "hogar", monto: 38e4 }], porCobrar: [], reglaAuto: true, nota: "" },
    { id: "t26", fecha: "2026-07-08", hora: "12:00", comercio: "Aporte Fintual", monto: 1e5, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m3", monto: 1e5 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t27", fecha: "2026-07-05", hora: "21:00", comercio: "Cine Hoyts Costanera", monto: 12e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "entretenimiento", monto: 12e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t28", fecha: "2026-07-03", hora: "10:00", comercio: "Aporte Buda", monto: 4e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "m5", monto: 4e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t29", fecha: "2026-07-02", hora: "08:20", comercio: "Uber", monto: 5400, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 5400 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t33", fecha: "2026-06-25", hora: "07:50", comercio: "Sueldo Junio", monto: 122e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "sueldo", monto: 122e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t34", fecha: "2026-06-18", hora: "09:00", comercio: "Freelance dise\xF1o web", monto: 9e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "pololos_extra", monto: 9e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t35", fecha: "2026-06-20", hora: "19:10", comercio: "Jumbo \xD1u\xF1oa", monto: 48e3, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 48e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t36", fecha: "2026-06-22", hora: "13:05", comercio: "Copec Las Condes", monto: 20500, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 20500 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t37", fecha: "2026-06-14", hora: "19:40", comercio: "Rappi Delivery", monto: 16e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "restoranes", monto: 16e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t38", fecha: "2026-06-10", hora: "10:00", comercio: "Arriendo Depto", monto: 38e4, medio: "cuenta_vista", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "hogar", monto: 38e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t39", fecha: "2026-06-12", hora: "18:00", comercio: "Netflix", monto: 7990, medio: "visa_bch", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "suscripciones", monto: 7990 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t40", fecha: "2026-06-08", hora: "11:20", comercio: "Farmacias Cruz Verde", monto: 11200, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "salud", monto: 11200 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t41", fecha: "2026-06-06", hora: "21:00", comercio: "Cine Hoyts Costanera", monto: 12e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "entretenimiento", monto: 12e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t42", fecha: "2026-06-05", hora: "10:00", comercio: "Aporte Fintual", monto: 1e5, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m3", monto: 1e5 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t43", fecha: "2026-06-03", hora: "10:00", comercio: "Aporte Racional", monto: 5e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m4", monto: 5e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t44", fecha: "2026-06-02", hora: "10:00", comercio: "Aporte Banco de Chile", monto: 4e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m1", monto: 4e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t45", fecha: "2026-05-25", hora: "07:50", comercio: "Sueldo Mayo", monto: 12e5, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "sueldo", monto: 12e5 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t46", fecha: "2026-05-16", hora: "09:00", comercio: "Freelance dise\xF1o web", monto: 6e4, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "pololos_extra", monto: 6e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t47", fecha: "2026-05-19", hora: "19:30", comercio: "Jumbo \xD1u\xF1oa", monto: 50500, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 50500 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t48", fecha: "2026-05-21", hora: "08:10", comercio: "Copec Providencia", monto: 19e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 19e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t49", fecha: "2026-05-11", hora: "20:45", comercio: "Uber", monto: 5800, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 5800 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t50", fecha: "2026-05-09", hora: "19:15", comercio: "Rappi Delivery", monto: 13200, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "restoranes", monto: 13200 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t51", fecha: "2026-05-10", hora: "10:00", comercio: "Arriendo Depto", monto: 38e4, medio: "cuenta_vista", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "hogar", monto: 38e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t52", fecha: "2026-05-12", hora: "18:00", comercio: "Netflix", monto: 7990, medio: "visa_bch", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "suscripciones", monto: 7990 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t53", fecha: "2026-05-07", hora: "12:30", comercio: "Farmacias Ahumada", monto: 13500, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "salud", monto: 13500 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t54", fecha: "2026-05-04", hora: "21:00", comercio: "Cine Hoyts Costanera", monto: 12e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "entretenimiento", monto: 12e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t55", fecha: "2026-05-05", hora: "10:00", comercio: "Aporte Fintual", monto: 1e5, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m3", monto: 1e5 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t56", fecha: "2026-05-03", hora: "10:00", comercio: "Aporte Racional", monto: 5e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m4", monto: 5e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t57", fecha: "2026-05-02", hora: "10:00", comercio: "Aporte Banco de Chile", monto: 3e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m2", monto: 3e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t58", fecha: "2026-04-25", hora: "07:50", comercio: "Sueldo Abril", monto: 12e5, medio: "cuenta_vista", tipo: "ingreso", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "sueldo", monto: 12e5 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t59", fecha: "2026-04-14", hora: "12:00", comercio: "Venta bicicleta", monto: 4e4, medio: "efectivo", tipo: "ingreso", recurrencia: "variable", estado: "confirmado", categorias: [], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t60", fecha: "2026-04-20", hora: "19:20", comercio: "Jumbo \xD1u\xF1oa", monto: 46e3, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "supermercado", monto: 46e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t61", fecha: "2026-04-22", hora: "13:00", comercio: "Copec Las Condes", monto: 18500, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "transporte", monto: 18500 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t62", fecha: "2026-04-08", hora: "19:00", comercio: "Rappi Delivery", monto: 11e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "restoranes", monto: 11e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t63", fecha: "2026-04-10", hora: "10:00", comercio: "Arriendo Depto", monto: 38e4, medio: "cuenta_vista", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "hogar", monto: 38e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t64", fecha: "2026-04-12", hora: "18:00", comercio: "Netflix", monto: 7990, medio: "visa_bch", tipo: "gasto", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "suscripciones", monto: 7990 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t65", fecha: "2026-04-06", hora: "11:00", comercio: "Farmacias Cruz Verde", monto: 8900, medio: "debito_bci", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "salud", monto: 8900 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t66", fecha: "2026-04-03", hora: "21:00", comercio: "Cine Hoyts Costanera", monto: 12e3, medio: "visa_bch", tipo: "gasto", recurrencia: "variable", estado: "confirmado", categorias: [{ cat: "entretenimiento", monto: 12e3 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t67", fecha: "2026-04-05", hora: "10:00", comercio: "Aporte Fintual", monto: 8e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m3", monto: 8e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t68", fecha: "2026-04-03", hora: "10:00", comercio: "Aporte Racional", monto: 4e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m4", monto: 4e4 }], porCobrar: [], reglaAuto: false, nota: "" },
    { id: "t69", fecha: "2026-04-02", hora: "10:00", comercio: "Aporte Banco de Chile", monto: 3e4, medio: "cuenta_vista", tipo: "inversion", recurrencia: "mensual", estado: "confirmado", categorias: [{ cat: "m1", monto: 3e4 }], porCobrar: [], reglaAuto: false, nota: "" }
  ];
  var PLANNER = getPlannerDefaults();
  var GROUPS = [];
  var GROUP_PARTICIPANTS = [];
  var SHARED_EXPENSES = [];
  var PAID_BALANCES = [];
  var CATEGORY_MAPPINGS = [];
  var GROUP_CATEGORY_RULES = {};
  function setGroupCategoryRules(v) {
    GROUP_CATEGORY_RULES = v;
  }
  __name(setGroupCategoryRules, "setGroupCategoryRules");
  var MONTHS = ["2026-04", "2026-05", "2026-06", "2026-07", "2026-08"];
  var MONTH_LABEL = { "2026-04": "Abril 2026", "2026-05": "Mayo 2026", "2026-06": "Junio 2026", "2026-07": "Julio 2026", "2026-08": "Agosto 2026" };
  var MONTHS_LONG = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function currentMonthIndex() {
    const ym = periodoActual();
    if (!MONTHS.includes(ym)) {
      MONTHS.push(ym);
      MONTHS.sort();
      if (!MONTH_LABEL[ym]) MONTH_LABEL[ym] = monthLabelFor(ym);
    }
    return MONTHS.indexOf(ym);
  }
  __name(currentMonthIndex, "currentMonthIndex");
  var fmt = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
  function money(n) {
    return fmt.format(Math.round(n));
  }
  __name(money, "money");
  function moneyPlain(n) {
    return new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 }).format(Math.round(n));
  }
  __name(moneyPlain, "moneyPlain");
  function moneyPlainMasked(n) {
    return moneyPlain(n);
  }
  __name(moneyPlainMasked, "moneyPlainMasked");
  function moneyShort(n) {
    const abs = Math.abs(Math.round(n));
    const sign = n < 0 ? "\u2212" : "";
    if (abs >= 1e6) return sign + "$" + (abs / 1e6).toFixed(abs >= 1e7 ? 0 : 1).replace(".", ",") + "M";
    if (abs >= 1e3) return sign + "$" + Math.round(abs / 1e3) + "K";
    return sign + "$" + abs;
  }
  __name(moneyShort, "moneyShort");
  function monthAbbr(monthNum1based) {
    const s = MONTHS_LONG[monthNum1based - 1];
    return s.charAt(0).toUpperCase() + s.slice(1, 3);
  }
  __name(monthAbbr, "monthAbbr");
  var state = {
    tab: "transacciones",
    // transacciones | resumen | menu
    summarySub: "balance",
    // balance | presupuesto | evolucion | inversiones
    filter: "todas",
    // todas | entradas | porcobrar | pendientes
    categoryFilter: null,
    // cat id or null
    categoryFilterMonth: null,
    // 'YYYY-MM', a bare 'YYYY' (Balance año mode -- the whole year, not just one month), or null, set together with categoryFilter from a Balance drill-down
    monthIndex: currentMonthIndex(),
    balancePeriodo: "mes",
    // mes | año — Resumen > Balance shows the current month or the full current year (never a past/future year)
    openTxId: null,
    creatingNew: false,
    draftTx: null,
    splitCategoryMode: {},
    // per tx id: bool
    splitCategoryUnit: {},
    // per tx id: '%'|'$'
    splitCollectMode: {},
    splitCollectUnit: {},
    categoryEditMode: {},
    // per tx id: bool — true while the category is being re-picked
    searchQuery: "",
    // free text to search by merchant in Transactions
    advFilters: { cats: [], medios: [], grupos: [], dateFrom: "", dateTo: "" },
    filterSheetOpen: false,
    // {mes, catId} mientras el pop-up de la nota de una categoría está abierto; null si no.
    notaSheet: null,
    // Fila de Transacciones corrida hacia la izquierda, mostrando el basurero al lado. Solo una a
    // la vez: deslizar otra cierra la anterior.
    swipedTxId: null,
    // Pop-up de confirmación de borrado. Va como hoja (igual que notaSheet) y no como un bloque
    // debajo de la fila: debajo empujaba la lista y se leía como parte de la transacción, no como
    // una pregunta que hay que contestar.
    deleteSheet: null,
    // id de la transacción cuyo tipo de cambio se está editando en el detalle, o null.
    editandoTCTx: null,
    addingPaymentMethod: false,
    // true while the "add card" mini-form is shown
    newPaymentMethodDraft: { nombre: "", ultimos4: "" },
    editingBudgetCat: null,
    // catId being edited inline, or null
    confirmDeleteBudgetCatId: null,
    // catId showing "are you sure?" before actually deleting its budget
    budgetDraft: { meta: "", alertas: { 80: true, 90: true, 100: true } },
    editingBudgetTotal: false,
    budgetTotalDraft: "",
    editingSpendingGoals: false,
    spendingGoalsDraft: { fijo: "", variable: "" },
    editingTransferInfo: false,
    transferInfoDraft: { nombre: "", rut: "", banco: "", tipoCuenta: "", numeroCuenta: "", email: "" },
    editingGoalId: null,
    // id of the goal being edited, or 'nueva', or null
    goalDraft: { nombre: "", montoObjetivo: "", aporteMensualMeta: "", plazo: "", comision: "" },
    addGoalPlatformId: null,
    // platform a new goal will end up associated with
    confirmDeleteGoalId: null,
    // id of the goal showing "are you sure?" before actually deleting it
    evolutionSelectedMonth: null,
    // month tapped on the Evolution chart, or null (= latest month)
    openPlatformId: null,
    // id of the platform with its accordion expanded in Investments, or null (all closed)
    editingPlatformId: null,
    // id of the platform being edited ("update value"), or null
    platformDraft: { valor: "", tasaAnual: "", comision: "", plazo: "" },
    creatingPlatform: false,
    // true while the "new platform" form is shown
    confirmDeletePlatformId: null,
    // id of the platform showing "are you sure?" before actually deleting it
    confirmArchivePlatformId: null,
    // same "are you sure?" but for "closing" a platform (reversible, but still asked)
    newPlatformDraft: { nombre: "", icon: "bank", colorHue: 0, colorHueTouched: false, valor: "", plazo: "" },
    // Monthly amount the user typed by hand in the Investments simulator, replacing the real
    // average of their last 3 months -- null while untouched (uses the average).
    simulatedContribution: null,
    summarySubOrder: ["balance", "presupuesto", "evolucion", "inversiones"],
    // order of Summary sub-tabs, reorderable via drag and drop
    subtabDragId: null,
    // id of the sub-tab currently being dragged, or null
    // ---- Menu ----
    menuSection: null,
    // null | 'categorias' | 'medios' | 'reglas' | 'exportar' | 'respaldo' | 'importar' | 'demo' | 'asesoria' | 'cuenta' | 'importarcorreo' | 'notificaciones' | 'historial' | 'periodo'
    emailImportLoaded: false,
    // whether the import code has already been loaded at least once
    emailImportLoading: false,
    emailImportError: null,
    importToken: null,
    // household's import code (households.import_token), for Apps Script and the push Worker
    // ---- Push notifications (new imported transaction, budget alert) ----
    notifLoaded: false,
    // whether this browser's subscription status has already been checked at least once
    notifLoading: false,
    notifError: null,
    notifSubscribed: false,
    // whether THIS browser already has a push subscription saved
    notifBusy: false,
    // subscribing/unsubscribing right now (disables the button)
    notifTestBusy: false,
    // sending the test notification right now
    notifTestResult: null,
    // text with the Worker's actual result (unlike enviarPushHogar, this one DOES wait for the response)
    // ---- Rotación del código de importación (Menú > Importar desde tu correo) ----
    confirmRotarToken: false,
    // mostrando el "¿seguro?" antes de cambiar el código
    rotandoToken: false,
    // rotación en curso (deshabilita los botones)
    tokenRotado: false,
    // ya se rotó en esta visita: cambia el texto para avisar que hay que pegarlo en el Apps Script
    rotarTokenError: null,
    // ---- Historial del blob (Menú > Volver a una versión anterior) ----
    historialLoading: false,
    historialError: null,
    historialSnapshots: null,
    // [{id, snapshot_at, n_transacciones, peso_bytes}] del más nuevo al más viejo, o null si no se ha cargado
    confirmRestaurarId: null,
    // id del snapshot mostrando "¿seguro?" antes de restaurar de verdad
    historialRestaurando: false,
    // restauración en curso (deshabilita los botones)
    historialMensaje: null,
    // resultado de la última restauración, para mostrarlo en pantalla
    confirmDeleteTxId: null,
    // id of the transaction showing "are you sure you want to delete it?"
    salaryBannerDismissedMonth: null,
    // 'YYYY-MM' of the month "Not now" was tapped on the salary suggestion
    editingCategoryId: null,
    // catId being edited, 'nueva', or null
    confirmDeleteCatId: null,
    // catId showing "are you sure?" before actually deleting it
    catDraft: { nombre: "", tipo: "gasto", colorHue: 95, colorHueTouched: false, icon: "more", imputaAlMesDeLlegada: false },
    diaInicioDraft: "",
    // texto del campo "El mes parte el día" mientras se edita (Menú > Período)
    editingPaymentMethodId: null,
    // medioId being edited, 'nueva', or null (different from the mini-form inside the new-transaction sheet)
    confirmDeletePaymentMethodId: null,
    // medioId showing "are you sure?" before actually deleting it
    medioDraft: { nombre: "", corto: "", icon: "card", diaCorte: "" },
    confirmDeleteRuleComercio: null,
    // comercio (rule key) showing "are you sure?" before actually deleting it
    confirmDeleteGroupRuleCatId: null,
    // categoryId with a pending "are you sure?" before deleting its group rule (refinamiento C)
    demoMode: false,
    importSummary: null,
    // result of the last CSV imported, to show on screen
    reconciliar: {
      archivo: null,
      // name of the PDF that was read
      cargando: false,
      error: null,
      tipo: null,
      // 'cuenta_corriente' | 'tarjeta_nacional'
      movimientos: [],
      // [{fecha,detalle,monto,tipoMov,esEspecial,yaRegistrada,idSugerido}]
      pagosTarjeta: null,
      // separate summary for the "CARGO POR PAGO TC" rows
      disponibles: [],
      // statements that arrived by themselves via email, not used yet
      usandoId: null,
      // id of the one about to be opened (asking for the password), or null
      passwordDraft: "",
      errorPassword: null,
      archivoBuffer: null,
      // ArrayBuffer of a manually chosen PDF that asked for a password, while waiting for it to be typed
      archivoNombrePendiente: null,
      // name of that file, or null if none is pending a password
      // ids of eliminarPropuesto transactions checked in the automatic-reconciliation review
      // (see reconcile.ts/renderReconcileDiffSection) -- "Eliminar seleccionadas" only acts on
      // these, and only after this per-item confirmation; reset whenever a (new) statement loads.
      eliminarSeleccionados: [],
      // fuenteLineaId de la línea de cartola para la que se está eligiendo el calce a mano, o
      // null. Elegir a mano existe porque el matching difuso no siempre acierta: un comercio que
      // el banco escribe distinto, una fecha corrida, un monto que no se parece. La persona sabe
      // cuál es; la app solo tiene que dejarla decirlo.
      eligiendoParaLinea: null
    },
    // ---- Pending charges and reimbursements (link a deposit to a pending item, or vice versa) ----
    linkFlow: null,
    // null | {mode:'fromPendiente', expenseTxId, idx} | {mode:'fromIngreso', incomeTxId}
    // ---- Split receipt (real OCR via cloudflare-worker-ocr/, "share by link" step still simulated) ----
    boleta: null,
    // null when the assistant is closed, or {step, expenseTxId, comercio, items, asign} —
    // always tied to an already-existing transaction marked "por cobrar"
    // ---- Shared expenses ----
    workspace: "personal",
    // 'personal' | groupId — which workspace is being viewed right now
    openGroupId: null,
    // groupId whose detail view is open, or null (group list)
    creatingGroup: false,
    // true while the "Create group" form is shown
    groupDraft: { nombre: "", icono: "\u{1F465}" },
    joiningGroup: false,
    // true while the "Join with a code" form is shown
    // roster: null (still entering the code) | {grupoId, grupoNombre, grupoIcono, participantes:
    // [{id, nombre, reclamado}]} once fetched -- lets you pick "cuál eres tú" (reclamar un
    // participante existente) or "no estoy en la lista" (addingNew, nombre = tu nombre nuevo)
    // before actually joining (ver fetchGroupRoster/claimParticipant/joinGroup en views/menu.ts).
    joinDraft: { inviteCode: "", nombre: "", roster: null, loadingRoster: false, errorRoster: null, selectedParticipantId: null, addingNew: false },
    addingParticipant: false,
    // true while "Add person" (no account) inside a group is shown
    participantDraft: { nombre: "" },
    editingParticipantId: null,
    // participantId being renamed right now (no-account only), or null
    editParticipantDraft: "",
    // the name being typed while editingParticipantId is set
    confirmDeleteParticipantId: null,
    // participantId with a pending "sure you want to delete?" ask, or null
    settleWithId: null,
    // participantId being "Settled up" right now, or null
    // "Share with a group" inside a expense transaction's detail/creation:
    shareDraft: null,
    // null, or {groupId, pagadoPorId, divisionTipo, participantesIncluidos:[], montosManuales:{}}
    shareDraftSaveAsRule: false,
    // checkbox "guardar como regla" dentro del draft (refinamiento C) -- solo tiene efecto si la tx tiene 1 sola categoría
    confirmRemoveShareId: null,
    // txId with a pending "quitar del grupo" ask (renderShareGroupSection), or null
    // Editing/deleting a CONTACTS entry from within "divide this expense" (no group) -- same
    // ask-before-delete shape as editingParticipantId/confirmDeleteParticipantId above, but keyed
    // by the contact's NAME (their id in that flow, see shareDraftParticipants in views/grupos.ts)
    // instead of a real participantId, since a plain CONTACTS entry is just a string, not a row
    // with its own id. Kept separate from the participant fields on purpose: they mean different
    // things (a group's real, relational participant vs. a no-group quick-pick name) and could in
    // theory be "open" on two different sheets at once.
    editingContactName: null,
    editContactDraft: "",
    confirmDeleteContactName: null,
    confirmDeleteGroupId: null,
    // ---- Group detail: 3 Tricount-style sub-tabs (see views/grupos.ts renderGroupDetail) ----
    groupDetailTab: "gastos",
    // 'gastos' | 'balances' | 'transferencias' -- which sub-tab is open
    openGroupExpenseId: null,
    // id of the SharedExpense whose inline detail card is expanded in "Gastos", or null
    showManualTransferForm: false,
    // true while "Registrar una transferencia" (manual, Tab "Transferencias") is open
    manualTransferDraft: null,
    // null, or {deId, aId, monto, fecha}
    // groupId of origin when "new transaction" was opened from a group's "Add an expense"
    // button (instead of Transactions' +) -- saveDraftTx() uses it to, on save, leave the
    // transaction open in its detail with "Share with a group" already pre-filled with this
    // group, instead of going back to the Transactions list like in the normal flow.
    createExpenseFromGroupId: null
  };
  var subtabDrag = null;
  var suppressNextSubtabClick = false;
  function todayISO() {
    return fechaLocalISO();
  }
  __name(todayISO, "todayISO");
  function normalize(s) {
    return (s || "").toString().toLowerCase().normalize("NFD").replace(new RegExp("[\u0300-\u036F]", "g"), "");
  }
  __name(normalize, "normalize");
  function setTransactions(v) {
    TRANSACTIONS = v;
  }
  __name(setTransactions, "setTransactions");
  function setContacts(v) {
    CONTACTS = v;
  }
  __name(setContacts, "setContacts");
  var ultimoRespaldo = null;
  function setUltimoRespaldo2(v) {
    ultimoRespaldo = v;
  }
  __name(setUltimoRespaldo2, "setUltimoRespaldo");
  function setBudgets(v) {
    BUDGETS = v;
  }
  __name(setBudgets, "setBudgets");
  function setMonthlyBudgetTotal(v) {
    monthlyBudgetTotal = v;
  }
  __name(setMonthlyBudgetTotal, "setMonthlyBudgetTotal");
  function setSpendingGoalPct(v) {
    SPENDING_GOAL_PCT = v;
  }
  __name(setSpendingGoalPct, "setSpendingGoalPct");
  function setTransferInfo(v) {
    TRANSFER_INFO = v;
  }
  __name(setTransferInfo, "setTransferInfo");
  function setInvestmentGoals(v) {
    INVESTMENT_GOALS = v;
  }
  __name(setInvestmentGoals, "setInvestmentGoals");
  function setPlatformData(v) {
    PLATFORM_DATA = v;
  }
  __name(setPlatformData, "setPlatformData");
  function setTotalGoalChecks(v) {
    TOTAL_GOAL_CHECKS = v;
  }
  __name(setTotalGoalChecks, "setTotalGoalChecks");
  function setBudgetAlertsSent(v) {
    BUDGET_ALERTS_SENT = v;
  }
  __name(setBudgetAlertsSent, "setBudgetAlertsSent");
  function setPlanner(v) {
    PLANNER = v;
  }
  __name(setPlanner, "setPlanner");
  function setGroups(v) {
    GROUPS = v;
  }
  __name(setGroups, "setGroups");
  function setGroupParticipants(v) {
    GROUP_PARTICIPANTS = v;
  }
  __name(setGroupParticipants, "setGroupParticipants");
  function setSharedExpenses(v) {
    SHARED_EXPENSES = v;
  }
  __name(setSharedExpenses, "setSharedExpenses");
  function setPaidBalances(v) {
    PAID_BALANCES = v;
  }
  __name(setPaidBalances, "setPaidBalances");
  function setCategoryMappings(v) {
    CATEGORY_MAPPINGS = v;
  }
  __name(setCategoryMappings, "setCategoryMappings");
  function setGoalIdCounter(v) {
    goalIdCounter = v;
  }
  __name(setGoalIdCounter, "setGoalIdCounter");
  function setImportIdCounter(v) {
    importIdCounter3 = v;
  }
  __name(setImportIdCounter, "setImportIdCounter");
  function nextImportId() {
    importIdCounter3++;
    return importIdCounter3;
  }
  __name(nextImportId, "nextImportId");
  function setSubtabDrag(v) {
    subtabDrag = v;
  }
  __name(setSubtabDrag, "setSubtabDrag");
  function setSuppressNextSubtabClick(v) {
    suppressNextSubtabClick = v;
  }
  __name(setSuppressNextSubtabClick, "setSuppressNextSubtabClick");

  // src/app.ts
  function setAppHeight() {
    const vv = window.visualViewport;
    if (vv && vv.height < window.innerHeight - 150) {
      document.documentElement.style.setProperty("--app-height", vv.height + "px");
    } else {
      document.documentElement.style.removeProperty("--app-height");
    }
  }
  __name(setAppHeight, "setAppHeight");
  setAppHeight();
  ["resize", "orientationchange", "pageshow", "visibilitychange"].forEach(function(ev) {
    window.addEventListener(ev, setAppHeight);
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", setAppHeight);
    window.visualViewport.addEventListener("scroll", setAppHeight);
  }
  requestAnimationFrame(function() {
    requestAnimationFrame(setAppHeight);
  });
  document.getElementById("fab-add").innerHTML = ICONS.plus;
  document.getElementById("auth-brand-icon").innerHTML = ICONS.lock;
  document.getElementById("auth-recovery-brand-icon").innerHTML = ICONS.lock;
  regenerateInstallmentsFor("t31");

  window.__debug = {
    TRANSACTIONS: TRANSACTIONS, CATEGORIES: CATEGORIES, PAYMENT_METHODS: PAYMENT_METHODS, BUDGETS: BUDGETS,
    INVESTMENT_GOALS: INVESTMENT_GOALS, PLATFORM_DATA: PLATFORM_DATA,
    PLANNER: PLANNER, MONTHS: MONTHS, MONTH_LABEL: MONTH_LABEL,
    state: state, render: render, monthTotals: monthTotals, yearTotals: yearTotals,
    metaAcumuladoActual: metaAcumuladoActual, annualInvestmentGoalProgress: annualInvestmentGoalProgress,
    metaAportadoNeto: metaAportadoNeto, metaMonths: metaMonths, metaHistorialAt: metaHistorialAt,
    metaContribTxs: metaContribTxs, metaContribAmount: metaContribAmount,
    investmentCatOptions: investmentCatOptions, generalCatIdFor: generalCatIdFor,
    goalsForPlatform: goalsForPlatform, goalCapablePlatformIds: goalCapablePlatformIds,
    platformIds: platformIds, platformAportadoNeto: platformAportadoNeto,
    platformAportadoNetoHastaMes: platformAportadoNetoHastaMes, valorTotalEnMesONull: valorTotalEnMesONull,
    aportadoAcumuladoHastaMesONull: aportadoAcumuladoHastaMesONull,
    platformCurrentValue: platformCurrentValue, computeDefaultPlanBase: computeDefaultPlanBase,
    ensurePaymentMethodForSuggestion: ensurePaymentMethodForSuggestion, guessPaymentMethodIdFromSuggestion: guessPaymentMethodIdFromSuggestion,
    lastSalaryTx: lastSalaryTx, currentMonthHasSalary: currentMonthHasSalary, todayISO: todayISO,
    parseStatementPDF: parseStatementPDF, findSimilarTx: findSimilarTx, createTxFromMovement: createTxFromMovement,
    SPENDING_GOAL_PCT: SPENDING_GOAL_PCT, investmentGoalPct: investmentGoalPct, monthlyInvestmentGoalCLP: monthlyInvestmentGoalCLP, metasContables: metasContables,
    referenceMonthlyIncome: referenceMonthlyIncome, sumSpendingGoalPct: sumSpendingGoalPct,
    monthlyBudgetTotal: monthlyBudgetTotal, sumaPresupuestosCategorias: sumaPresupuestosCategorias, catIdsConPresupuesto: catIdsConPresupuesto,
    pgBytesToArrayBuffer: pgBytesToArrayBuffer, hasReceivableType: hasReceivableType,
    parseMontoConMoneda: parseMontoConMoneda, parseMontoCLP: parseMontoCLP,
  netExpenseTx: netExpenseTx, aggregatedTxAmount: aggregatedTxAmount, catBucketId: catBucketId, setMonthlyBudgetTotal: setMonthlyBudgetTotal, categoryFilterMatches: categoryFilterMatches, NOTAS_CATEGORIA: NOTAS_CATEGORIA, setNotaCategoria: setNotaCategoria, notaCategoria: notaCategoria,
    reimbursementTotalForMonths: reimbursementTotalForMonths,
    incomeNatureOf: incomeNatureOf, incomeNatureAmount: incomeNatureAmount,
    netIncomeTx: netIncomeTx, catNetAmount: catNetAmount, resolvePending: resolvePending,
    reimbursementExcess: reimbursementExcess, applyUnexpectedReimbursement: applyUnexpectedReimbursement,
    get TRANSFER_INFO(){ return TRANSFER_INFO; }, set TRANSFER_INFO(v){ TRANSFER_INFO = v; },
    buildChargeWhatsAppText: buildChargeWhatsAppText, transferInfoComplete: transferInfoComplete,
    ensureCheckingAccountMethod: ensureCheckingAccountMethod, ensureUnknownPaymentMethod: ensureUnknownPaymentMethod,
    importStatementRows: importStatementRows, catInfo: catInfo, writeOffReceivable: writeOffReceivable, deshacerWriteOff: deshacerWriteOff, allCollected: allCollected,
    catIconMarkup: catIconMarkup, updateSyncIndicator: updateSyncIndicator,
    inversionesMonthsCalendarYear: inversionesMonthsCalendarYear, moneyShort: moneyShort,
    activePlatformIds: activePlatformIds, allPendingReceivables: allPendingReceivables,
    pendingLinkedTo: pendingLinkedTo, metaTotalRacha: metaTotalRacha,
    receivableAssignedTotal: receivableAssignedTotal, receivableEstado: receivableEstado,
    assignIncomeToReceivable: assignIncomeToReceivable, removeIncomeAssignment: removeIncomeAssignment,
    incomeAssignedTotal: incomeAssignedTotal, receivablesLinkedFrom: receivablesLinkedFrom,
    metaChecksMonths: metaChecksMonths, metaRacha: metaRacha, TOTAL_GOAL_CHECKS: TOTAL_GOAL_CHECKS,
    fullYearMonths: fullYearMonths, moneyPlain: moneyPlain, money: money, projectedContributions: projectedContributions,
    notifApiSupported: notifApiSupported, pushWorkerConfigured: pushWorkerConfigured,
    checkBudgetPushAlerts: checkBudgetPushAlerts, enviarPushHogar: enviarPushHogar,
    get BUDGET_ALERTS_SENT(){ return BUDGET_ALERTS_SENT; },
    set BUDGET_ALERTS_SENT(v){ BUDGET_ALERTS_SENT = v; },
    catMonthExpense: catMonthExpense, txFromEmailImport: txFromEmailImport, groupedRules: groupedRules,
    buildDonut: buildDonut, sendTestPush: sendTestPush,
    enableNotifications: enableNotifications, disableNotifications: disableNotifications,
    useImportedStatement: useImportedStatement,
    enterDemoMode: enterDemoMode, exitDemoMode: exitDemoMode, isDemoActive: isDemoActive,
    preserveGroupTransactionsBeforeUnlink: preserveGroupTransactionsBeforeUnlink,
    navPush: navPush, navPop: navPop, navPeek: navPeek, navDepth: navDepth,
    navClear: navClear, navClearType: navClearType, navPopIfTop: navPopIfTop,
    navStackSnapshot: navStackSnapshot, navigateBack: navigateBack,
    categoriesCollidingWithHue: categoriesCollidingWithHue, nextCategoryHue: nextCategoryHue,
    categoryFillCss: categoryFillCss, categoryInkCss: categoryInkCss, categoryColorVars: categoryColorVars,
    DONUT_OTROS_THRESHOLD_PCT: DONUT_OTROS_THRESHOLD_PCT,
    budgetAlertText: budgetAlertText, tryOpenStatementFile: tryOpenStatementFile,
    setTransactions: setTransactions,
    get GROUPS(){ return GROUPS; }, set GROUPS(v){ GROUPS = v; },
    get GROUP_PARTICIPANTS(){ return GROUP_PARTICIPANTS; }, set GROUP_PARTICIPANTS(v){ GROUP_PARTICIPANTS = v; },
    get SHARED_EXPENSES(){ return SHARED_EXPENSES; }, set SHARED_EXPENSES(v){ SHARED_EXPENSES = v; },
    get PAID_BALANCES(){ return PAID_BALANCES; }, set PAID_BALANCES(v){ PAID_BALANCES = v; },
    get CATEGORY_MAPPINGS(){ return CATEGORY_MAPPINGS; }, set CATEGORY_MAPPINGS(v){ CATEGORY_MAPPINGS = v; },
    get GROUP_CATEGORY_RULES(){ return GROUP_CATEGORY_RULES; }, set GROUP_CATEGORY_RULES(v){ GROUP_CATEGORY_RULES = v; },
    shareDraftForTx: shareDraftForTx,
    groupBalances: groupBalances, suggestedTransfers: suggestedTransfers, splitEqually: splitEqually,
    participantsOfGroup: participantsOfGroup, expensesOfGroup: expensesOfGroup,
    syncSharedExpenses: syncSharedExpenses, participantIdForUser: participantIdForUser,
    classifySharedExpenseFromOthers: classifySharedExpenseFromOthers, ensureSharedExpensePaymentMethod: ensureSharedExpensePaymentMethod,
    registerPaidBalance: registerPaidBalance, categoryForSharedExpense: categoryForSharedExpense,
    get currentUser(){ return currentUser; }, set currentUser(v){ currentUser = v; },
    get currentHouseholdId(){ return currentHouseholdId; }, set currentHouseholdId(v){ currentHouseholdId = v; },
    get inPasswordRecovery(){ return inPasswordRecovery; }, set inPasswordRecovery(v){ inPasswordRecovery = v; },
    onAuthenticated: onAuthenticated, showAuthRecoveryForm: showAuthRecoveryForm,
    handlePasswordRecoverySubmit: handlePasswordRecoverySubmit,
    get sb(){ return sb; }, set sb(v){ sb = v; },
    absorbImportedRows: absorbImportedRows, writeStateToSupabase: writeStateToSupabase,
    applyStateBlob: applyStateBlob, buildFullStateBlob: buildFullStateBlob, emptyAppStateBlob: emptyAppStateBlob,
    nextImportId: nextImportId,
    get CONTACTS(){ return CONTACTS; }, set CONTACTS(v){ CONTACTS = v; },
    get OCR_WORKER_URL(){ return OCR_WORKER_URL; }, set OCR_WORKER_URL(v){ OCR_WORKER_URL = v; },
    openReceiptFlow: openReceiptFlow,
    buildReconcileDiff: buildReconcileDiff, aplicarMerge: aplicarMerge, periodoDeReconciliacion: periodoDeReconciliacion, candidatosParaElegir: candidatosParaElegir, diasCorteDeFamilia: diasCorteDeFamilia, matchConfidence: matchConfidence, movementLineId: movementLineId,
    normalizeComercio: normalizeComercio, isAutomaticOrigin: isAutomaticOrigin, isProtectedOrigin: isProtectedOrigin,
    statementPeriod: statementPeriod, regenerateInstallmentsFor: regenerateInstallmentsFor,
    buildIntegrantesRows: buildIntegrantesRows, buildTransaccionesRows: buildTransaccionesRows,
    buildDetalleDivisionRows: buildDetalleDivisionRows, buildTransferenciasRows: buildTransferenciasRows,
    groupExportSheets: groupExportSheets, buildGroupExportWorkbookArrayBuffer: buildGroupExportWorkbookArrayBuffer,
    splitTypeLabel: splitTypeLabel,
    esc: esc, toast: toast,
    renderMenuView: renderMenuView, fechaHoraSnapshot: fechaHoraSnapshot,
    bytesDe: bytesDe, MAX_BYTES_BLOB: MAX_BYTES_BLOB, updateSyncIndicator: updateSyncIndicator,
    respaldoInfo: respaldoInfo, DIAS_PARA_RECORDAR_RESPALDO: DIAS_PARA_RECORDAR_RESPALDO,
    get ultimoRespaldo(){ return ultimoRespaldo; }, set ultimoRespaldo(v){ ultimoRespaldo = v; },
    periodoDe: periodoDe, periodoDeTx: periodoDeTx, periodoActual: periodoActual, rangoDePeriodo: rangoDePeriodo,
    setDiaInicioPeriodo: setDiaInicioPeriodo, getDiaInicioPeriodo: getDiaInicioPeriodo, aplicarDiaInicioPeriodo: aplicarDiaInicioPeriodo,
    sumarPeriodos: sumarPeriodos, periodosDelAnio: periodosDelAnio, etiquetaRango: etiquetaRango, etiquetaRangoAnio: etiquetaRangoAnio,
    diaDelPeriodo: diaDelPeriodo, proximoReinicio: proximoReinicio, fechaLocalISO: fechaLocalISO,
    sueldoEsperadoPara: sueldoEsperadoPara, umbralesPendientesDeAviso: umbralesPendientesDeAviso, txsOfMonth: txsOfMonth, asegurarPeriodosDeTransacciones: asegurarPeriodosDeTransacciones
  };
  state.monthIndex = currentMonthIndex();
  render();
  initSupabaseAuth();
})();