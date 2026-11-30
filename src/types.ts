/* ===================== DATA MODEL (types) =====================
   First step of the TypeScript migration: type the shared data model -- what Transactions and
   practically the rest of the app uses -- so the compiler catches at write time a typo'd
   category name, a missing field on a transaction, or a function called with the wrong
   argument. The rest of the app (DOM, event handlers, Supabase) is still untyped for now ("any"
   where needed) -- it gets typed function by function afterwards, starting with the
   Transactions ones, without touching the test suite or the existing HTML-string render
   architecture.

   Note on string literal values: the union types below (TxType, TxStatus, Recurrence,
   SplitType) keep their SPANISH literal values ('gasto', 'confirmado', 'mensual', 'iguales',
   etc.) even though the type ALIASES and every field/variable NAME are in English. This is
   deliberate: TxType's values are checked against a real Postgres constraint
   (transacciones_importadas.tipo, see backend/supabase/schema_importar_correo.sql) and copied
   verbatim from imported rows into a Transaction (see txFromEmailImport in views/menu.ts) --
   translating them would silently break that data flow. The other unions don't have a proven
   external contract, but are treated the same way for consistency and to avoid missing a
   comparison site somewhere in the codebase. */
export type TxType = 'gasto' | 'ingreso' | 'inversion';
export type TxStatus = 'confirmado' | 'pendiente' | 'por_cobrar' | 'no_es_gasto';
export type Recurrence = 'variable' | 'mensual';

// Where a transaction came from -- the non-negotiable rule behind automatic reconciliation
// (see reconcile.ts) is that it can ONLY ever touch 'auto-mail'/'auto-cartola' transactions,
// never 'manual' ones. Left OPTIONAL on purpose: the ~90 fixture/demo transactions in state.ts
// predate this field entirely, and a couple of derived/system transactions (see the comments
// next to each TRANSACTIONS.push(...) call, e.g. writeOffReceivable in helpers.ts) don't fit
// neatly into any of the three buckets either. A transaction with origen missing/undefined is
// treated as PROTECTED, exactly like 'manual' -- reconcile.ts's isAutomaticOrigin()/isProtectedOrigin()
// are the single source of truth for that safety rule, never a raw `=== 'manual'` check.
export type TxOrigen = 'manual' | 'auto-mail' | 'auto-cartola';

// Taxonomy of a tipo:'ingreso' transaction's true NATURE -- separate from its category, because
// a category alone can't always say it (see the note on Transaction.naturalezaEntrada below).
// 'ingreso' is the only one that's real income (grows your net worth) and the only one ratios
// like tasa de ahorro/% de inversión are computed against; 'reembolso'/'cobro' just settle
// something already accounted for elsewhere (see incomeNatureOf/helpers.ts, which derives these
// two automatically from the existing porCobrar link -- they're never set by hand);
// 'movimiento_capital' is you moving/recovering your OWN money (an investment redemption
// registered as income instead of a negative 'inversion' transaction, selling an asset/property,
// a transfer between your own accounts); 'por_clasificar' is the safe default for anything
// ambiguous -- never silently assumed to be real income.
export type IncomeNature = 'ingreso' | 'reembolso' | 'cobro' | 'movimiento_capital' | 'por_clasificar';

export interface AssignedCategory { cat: string; monto: number; }

export interface ReceivableItem {
  persona: string;
  monto: number | null;
  pagado: boolean;
  // Si esta fila se dio por perdida, el id del gasto que se creó al hacerlo. Existe por dos
  // motivos: deja la acción reversible (deshacerla es borrar ESE gasto y limpiar este campo), y
  // marca la fila como resuelta sin tocar `pagado` -- que significa "me pagaron" y acá
  // justamente no pagaron. La fila se CONSERVA con todos sus datos: antes se borraba del array,
  // y con ella se perdían la persona y el monto, lo que hacía imposible volver atrás.
  perdidaTxId?: string;
  tipo: 'persona' | 'reembolso';
  montoRecibido: number | null;
  linkedTxId: string | null;
  // Only present if this split was born from "Share with a group" (see SHARED EXPENSES
  // below) -- a split built by hand between friends (the old flow) leaves them undefined.
  // The count in netExpenseTx()/hasReceivableType() is EXACTLY the same in both cases: this
  // is just extra metadata to be able to build the group view and the balance engine.
  groupId?: string;
  sharedExpenseId?: string;
  participantId?: string;
  // Which way the money moves, for a 'persona' row on a transaction with NO group (see
  // Transaction.pagador below): absent or 'me_deben' is the original/only case there ever was
  // (you paid, this person owes you their share) -- old data with no direccion at all keeps
  // meaning exactly that, zero migration needed. 'debo' is the new, symmetric case: someone
  // ELSE paid and you owe THEM your own share. A 'debo' row is always the only 'persona' row on
  // its transaction (this app only ever tracks YOUR relationship to whoever actually paid, never
  // a full N-way ledger between ad-hoc people -- see commitPersonaSplit in shared-expenses.ts).
  // Never set on a 'reembolso' row (that flow is untouched and has no notion of direction).
  direccion?: 'me_deben' | 'debo';
  // The raw division INPUT this participant had at commit time, in whatever unit the
  // transaction's divisionTipo was using -- an integer share count for 'iguales' (1 = an equal
  // split), a percentage for 'pct', or pesos for 'montos' (same number as `monto` in that case).
  // `monto` (above) is ALWAYS the derived peso amount, computed from this at commit time --
  // never the other way around. Without this field there was nowhere to remember "this person
  // had 1 parte" once saved: reopening a 'iguales' split (see draftFromExistingSplit in
  // shared-expenses.ts) had only `monto` to go on, so "1 parte" (~$5.000) got shown back as
  // "5000 partes" -- the literal peso figure read as a nonsensical share count. Left undefined
  // for a blank input (the participant relied on the mode's own default -- 1 part for 'iguales',
  // or an even split of whatever's left for 'montos'/'pct' -- see computeShareAmounts), and for
  // data saved before this field existed (undefined there too, with the same fallback meaning).
  divisionValor?: number;
  // Conciliar cobros/reembolsos con montos parciales y varios depósitos (ver
  // assignIncomeToReceivable en helpers.ts): cada entrada es "este depósito aportó tanto a este
  // por-cobrar". pagado/montoRecibido/linkedTxId (arriba) siguen existiendo por compatibilidad
  // hacia atrás -- receivableAssignedTotal() los trata como una asignación implícita única
  // cuando `asignaciones` todavía no existe (datos guardados antes de este campo) -- pero para
  // cualquier vínculo NUEVO, `asignaciones` es la única fuente de verdad: pagado/montoRecibido
  // se recalculan siempre desde acá (nunca se tocan a mano en ningún otro lugar), así el estado
  // pendiente/parcial/saldado nunca puede desincronizarse de lo realmente asignado.
  asignaciones?: ReceivableAssignment[];
}

export interface ReceivableAssignment {
  incomeTxId: string;
  monto: number;
}

// montoTotal is the full purchase price as originally entered (before splitting it across
// installments) -- kept so the per-cuota amount can be recomputed whenever `total` changes,
// and so turning "Pago en cuotas" back off can restore the original amount.
export interface InstallmentsInfo { total: number; montoTotal: number; }

export interface Transaction {
  id: string;
  fecha: string;    // 'YYYY-MM-DD'
  hora: string;     // 'HH:MM'
  comercio: string;
  monto: number;
  medio: string;    // PAYMENT_METHODS key
  tipo: TxType;
  recurrencia: Recurrence;
  estado: TxStatus;
  categorias: AssignedCategory[];
  porCobrar: ReceivableItem[];
  reglaAuto: boolean;
  nota: string;
  cuotas?: InstallmentsInfo;
  // Fields that only exist on the future installments that regenerateInstallmentsFor() generates by
  // itself from installment 1 (root.cuotas.total>1) -- not present on a normal transaction.
  cuotaOf?: string;
  // Moneda en que se registró la compra. Ausente o 'CLP' = pesos, que es el caso normal.
  // 'USD' significa que monto (arriba) es el resultado de convertir montoOriginal al tipoCambio
  // del día de la compra: monto SIEMPRE está en pesos, en toda la app, sin excepción -- Balance,
  // Evolución, Presupuesto y las metas suman monto y no necesitan saber nada de esto.
  // montoOriginal y tipoCambio existen para trazabilidad: poder mostrar "US$51,25 a $965,71" sin
  // deducirlo, y poder rehacer la conversión si alguna vez se guardó con un valor equivocado.
  moneda?: 'CLP' | 'USD';
  montoOriginal?: number;
  tipoCambio?: number;
  cuotaNumero?: number;
  cuotaTotal?: number;
  cuotaProyectada?: boolean;
  // Only meaningful on a tipo:'ingreso' transaction -- an explicit override of its IncomeNature,
  // for when the category alone is ambiguous (a custom category, or one like "Inversiones"/
  // "Propiedades" that could be either real income -- a dividend, rent -- or a movimiento de
  // capital -- redeeming/selling the underlying asset). Absent means "derive it" (see
  // incomeNatureOf in helpers.ts): 'reembolso'/'cobro' come from an existing porCobrar link,
  // 'sueldo'/'pololos_extra' default to 'ingreso' as the only two unambiguous categories that
  // exist out of the box, and anything else starts 'por_clasificar' until reclassified by hand --
  // never silently counted as real income. Old data (from before this field existed) has none
  // set either, so it's classified the exact same way retroactively -- no migration needed.
  naturalezaEntrada?: IncomeNature;
  // true on a transaction that arrived by itself via email (automatic import) -- different from
  // a bank statement PDF, which is uploaded by hand from Reconcile.
  importadoEmail?: boolean;
  // ---- Automatic reconciliation against a bank statement (see reconcile.ts) ----
  // origen: see the note on TxOrigen above -- who/what created this transaction, and therefore
  // whether reconcile.ts is even allowed to consider proposing to delete it.
  origen?: TxOrigen;
  // fuenteLineaId: a stable id built from a statement line's own fields (fecha+monto+detalle+
  // its position in the statement) -- see reconcile.ts's movementLineId(). Stamped on a
  // transaction created FROM that line (by createTxFromMovement, or by the diff's bulk "agregar")
  // so re-processing the exact same statement can never propose adding the same line twice, even
  // if fuzzy matching (matchConfidence) would fail to recognize it a second time -- this is the
  // hard guarantee idempotency needs; fuzzy matching alone is only ever a probabilistic signal.
  fuenteLineaId?: string;
  // conciliada: esta transacción ya fue respaldada por una línea de una cartola, y la línea
  // quedó registrada en fuenteLineaId. Es lo que distingue "la cartola la confirma" de "la
  // cartola no la menciona", que son dos cosas muy distintas al revisar un mes: la segunda es
  // candidata a eliminar (si es automática) y la primera no se toca nunca más.
  //
  // Se escribe SOLO al aplicar un merge, nunca al construir el diff -- buildReconcileDiff no
  // muta nada, es la regla de ese archivo.
  conciliada?: boolean;
  // ---- Splitting an expense with people (no group) ----
  // pagador: who actually paid, for the NO-group porCobrar path only -- a transaction WITH a
  // group (groupId set, below) already has its own equivalent concept (SharedExpense.pagado_por
  // in Supabase), this field doesn't apply there. Absent/undefined means "Tú" (the account
  // owner), which is the only case that ever existed before this field: old data with no
  // pagador at all keeps meaning exactly that, zero migration needed. Only ever set to something
  // else when porCobrar holds the single synthetic 'debo' row (see ReceivableItem.direccion) --
  // i.e. someone else paid and you owe them your own share.
  pagador?: string;
  // divisionTipo: which of the 3 modalities (see SplitType, further below) produced the CURRENT
  // porCobrar split -- purely descriptive (lets "Editar reparto" reopen the same modality you
  // used last), never re-derives or re-validates old amounts by itself. Absent means either
  // legacy data (from before this field existed) or a transaction with no split at all -- either
  // way, whatever is already in porCobrar keeps rendering/behaving exactly as it does today.
  divisionTipo?: SplitType;
  // The PAYER's own raw division input (see ReceivableItem.divisionValor for everyone else) --
  // whoever actually paid (pagador above, or "Tú" when pagador is absent) never gets their own
  // porCobrar row (their share is always implicit: whatever's left of the total), so there's
  // nowhere on a row to remember it. Without this, reopening a custom (non-equal) split would
  // silently reset the payer's own weight/%/monto back to the mode's default on reload, quietly
  // corrupting a real custom split. Same undefined-means-"use the mode's default" convention as
  // ReceivableItem.divisionValor.
  pagadorDivisionValor?: number;
  // ---- Shared expenses ----
  // groupId: present if THIS transaction (yours, real, editable) was shared with a group --
  // everyone else's split lives in porCobrar (above), same as an old-style friends split.
  groupId?: string;
  // sharedExpenseId: the id of the row in gastos_compartidos that this transaction originated
  // (if groupId is present) or that "my share" was derived from (if sharedByOthers is true).
  sharedExpenseId?: string;
  // sharedByOthers: true ONLY on a derived entry ("my share" of an expense that ANOTHER
  // person in the group registered) -- never persisted to app_state (buildFullStateBlob
  // filters it out) nor edited by hand: it's recalculated by itself from gasto_reparto every
  // time the app loads or a live change arrives, so it can never end up out of sync if the
  // other person edits/deletes the expense.
  sharedByOthers?: boolean;
  // Only on a sharedByOthers entry that has no category yet: the text of categoria_origen
  // (name+emoji in the taxonomy of whoever registered it) to show as a suggestion in
  // catPickerGrid -- never used as an id of your own category, it's only for display.
  suggestedOriginCategory?: string | null;
}

/* ---- Shared expenses: groups, participants and the expense itself (outside app_state) ----
   These rows live in Supabase (see supabase/schema_gastos_compartidos.sql), NEVER in the
   app_state blob (which is private per household and can't cross different accounts) -- a
   group brings together participants from any account, or even people with no account. */
export type SplitType = 'iguales' | 'montos' | 'pct';

// Refinamiento C: "categoría siempre es de este grupo" (ej. Arriendo -> siempre grupo Hogar, con
// una división por defecto). A diferencia de una regla de clasificación (reglaAuto, derivada de
// transacciones pasadas y que SÍ las reescribe retroactivamente -- ver applyLockRule en
// helpers.ts), esta SOLO pre-llena el draft de una transacción NUEVA al compartirla (nunca
// toca transacciones ya guardadas) -- cada una guarda su propio snapshot al confirmar, como
// cualquier otro reparto (ver commitPersonaSplit/shareExistingTransaction). Vive en tu propio
// app_state (es una preferencia tuya, no algo compartido con el grupo), a diferencia de
// grupos/gastos_compartidos. customValues usa el mismo formato que ShareDraft.customValues
// (participantId -> el input crudo en la unidad de divisionTipo).
export interface GroupCategoryRule {
  groupId: string;
  divisionTipo: SplitType;
  pagadoPorId: string;
  customValues: Record<string, string>;
}

// This interface mirrors the `grupos` table row-for-row -- supabase-js returns rows as plain
// objects keyed by column name, so these field names ARE the actual over-the-wire column names
// (see backend/supabase/schema_gastos_compartidos.sql) and stay Spanish/snake_case on purpose,
// even though the interface name itself is translated.
export interface Group {
  id: string;
  nombre: string;
  icono: string;
  creado_por: string;
  invite_code: string;
  created_at: string;
}

// Mirrors `grupo_participantes` -- see the note on Group above.
export interface GroupParticipant {
  id: string;
  grupo_id: string;
  user_id: string | null;  // null = no account, another member administers it
  nombre: string;
  color: string;
}

// Mirrors `gasto_reparto` -- see the note on Group above.
export interface ExpenseSplit {
  id: string;
  gasto_compartido_id: string;
  participante_id: string;
  monto: number;
}

// Mirrors `gastos_compartidos` -- see the note on Group above.
export interface SharedExpense {
  id: string;
  grupo_id: string;
  descripcion: string;
  categoria_origen: string | null;
  monto: number;
  fecha: string;
  pagado_por: string;      // GroupParticipant.id
  registrado_por: string;  // auth.users.id
  division_tipo: SplitType;
  tx_origen_id: string | null;
  reparto?: ExpenseSplit[]; // filled in when read together with its splits (join)
}

// Mirrors `saldos_pagados` -- see the note on Group above.
export interface PaidBalance {
  id: string;
  grupo_id: string;
  de_participante: string;
  a_participante: string;
  monto: number;
  fecha: string;
}

// Mirrors `mapeo_categorias` -- see the note on Group above.
export interface CategoryMapping {
  id: string;
  user_id: string;
  de_participante: string;
  categoria_ajena: string;
  categoria_propia: string;
}

// Net balance of a participant within a group, already resolved to "is owed" / "owes".
export interface ParticipantBalance {
  participantId: string;
  nombre: string;
  color: string;
  paid: number;
  owed: number;
  balance: number; // positive = is owed, negative = owes
}

// A transfer suggested by the minimal settlement ("who pays whom to settle everything").
export interface SuggestedTransfer {
  from: string;   // participantId
  to: string;     // participantId
  monto: number;
}

export interface Category {
  nombre: string;
  tipo: TxType;
  // Hue angle (0-359) in a fixed pastel OKLCH band -- see category-colors.ts. Assigned once at
  // creation time via farthest-point-on-the-hue-circle insertion (nextCategoryHue) so a brand
  // new category starts out as visually distinct from its siblings as the current set allows,
  // then persisted forever (never recomputed on the fly, so it stays stable across renders and
  // as other categories come and go). The user can still override it by hand afterwards.
  colorHue: number;
  icon: string;     // an ICONS name, or a bare emoji (see catIconMarkup)
  // Solo tiene sentido en una categoría de ingreso (el sueldo): en vez de la regla del día de
  // inicio del período, usa el MES CALENDARIO de su fecha. El sueldo del 30 nov paga el período
  // que cerró el 19 nov, así que cae en "2026-11". Ver periodo.ts. Ausente = desactivado.
  imputaAlMesDeLlegada?: boolean;
}

export interface PaymentMethod {
  nombre: string;
  corto: string;
  icon: string;     // an ICONS name ('card' | 'bank' | 'cash' | ...)
  // Día del mes en que cierra la facturación de esta tarjeta (1-31). Cada tarjeta cierra
  // distinto, y el mes calendario no calza con ninguna: una cartola puede ir del 25 al 24.
  //
  // Aplica SOLO a la reconciliación -- define qué período se compara con la cartola. No cambia
  // el mes calendario del resto de la app: Balance, Presupuesto y Evolución siguen por mes
  // calendario, y eso no se negocia (ver periodoDeReconciliacion en reconcile.ts).
  diaCorte?: number;
}

/* ---- Investments: goals + platforms (see the notes on INVESTMENT_GOALS/PLATFORM_DATA in
   state.ts for the full data-model story) ---- */
export type GoalTerm = 'corto' | 'medio' | 'largo';

// montoObjetivo and aporteMensualMeta are BOTH optional, independently -- a goal can be a pure
// "stock" goal (save up to a total, e.g. a house down payment: montoObjetivo set, no fixed
// monthly target), a pure "flow" goal (contribute whatever you can each month: no montoObjetivo,
// no aporteMensualMeta either), a fixed-flow goal (a committed monthly amount that feeds the
// annual objective and Balance's Investment %, with or without a stock target on top), or any
// other combination -- see annualInvestmentGoalProgress() in views/evolucion.ts and
// renderGoalCard() in views/evolucion.ts for how each shows up (or doesn't) in the UI.
export interface InvestmentGoal {
  id: string;
  nombre: string;
  montoObjetivo?: number;
  aporteMensualMeta?: number;
  plataformaId: string;
  plazo: GoalTerm | null;
  comision: number | null;
  startMonth: string;
  startingAmount: number;
  checks: Record<string, boolean>;
}

export interface PlatformData {
  valorHistorial: Record<string, number>;
  fechaActualizacion: string | null;
  tasaAnual: number | null;
  comision: number | null;
  plazo: GoalTerm | null;
  archivada?: boolean;
  // true on a platform with no valuation of its own to track (e.g. the seeded "Otros" catch-all
  // for one-off investments that don't belong to any real platform) -- its "value" is always
  // exactly what's been contributed to it, so gain/loss is $0 by construction. See
  // platformCurrentValue()/platformAportadoNetoHastaMes() in views/inversiones.ts.
  sinValuacion?: boolean;
}


/* ===================== STATE (types) =====================
   The state has ~80 fields -- typing all of them at once wasn't the goal of this first step.
   The ones the Transactions screen uses are typed here (that's the screen the migration was
   said to keep following, function by function); the rest is covered by the "[key: string]:
   any" index below, and gets added to this interface as more screens get typed -- without
   breaking anything in the meantime. */
export interface AdvFilters { cats: string[]; medios: string[]; grupos: string[]; dateFrom: string; dateTo: string; }

export interface AppState {
  tab: string;                         // transacciones | resumen | menu
  filter: string;                      // todas | entradas | porcobrar | reembolso | pendientes
  categoryFilter: string | null;
  categoryFilterMonth: string | null;
  searchQuery: string;
  advFilters: AdvFilters;
  openTxId: string | null;
  creatingNew: boolean;
  draftTx: any;
  confirmDeleteTxId: string | null;
  [key: string]: any;                  // rest of the state, still untyped
}
