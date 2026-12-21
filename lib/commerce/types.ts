// SEOscar Commerce: tipos del catálogo, la configuración y los presupuestos.
//
// Módulos separados a propósito:
//   - catálogo y definición de servicios (lib/commerce/services/*)
//   - tarifas versionadas (ruleSet dentro de cada servicio)
//   - motor de presupuestación (lib/commerce/pricing/engine.ts)
//   - validación de la configuración (lib/commerce/validation.ts)
// La presentación (UI), el pago (Stripe), la persistencia (Neon) y los avisos
// (Resend) no viven aquí: consumen estos tipos.
//
// El navegador nunca es la fuente del precio: el servidor vuelve a validar la
// configuración y vuelve a ejecutar el motor antes de cualquier cobro.

export type Locale = "es" | "ca"
export type I18n = Record<Locale, string>

/** Importe en céntimos de euro. Nunca se opera con decimales. */
export type Cents = number

// ---------------------------------------------------------------------------
// Tarifas
// ---------------------------------------------------------------------------

/**
 * draft: no se muestra ni se cobra (solo vista previa interna y tests).
 * approved: el propietario la ha aprobado; puede mostrarse al público.
 * retired: tarifa antigua; se conserva para reconciliar presupuestos emitidos.
 */
export type RuleSetStatus = "draft" | "approved" | "retired"

/** Importe pendiente de decidir: el motor lo trata como "requiere presupuesto". */
export type PendingAmount = null

/** Una opción con precio propio (módulo, extra) o pendiente de presupuesto. */
export interface PricedOption {
  id: string
  label: I18n
  /** null = importe sin aprobar: la configuración pasa a revisión manual. */
  amount: Cents | PendingAmount
  /** true = esta opción siempre exige revisión manual, tenga o no importe. */
  requiresQuote?: boolean
}

/** Suplemento por unidades por encima de las incluidas (plataformas, idiomas). */
export interface UnitSupplement<C> {
  id: string
  label: I18n
  /** Cuántas unidades tiene la configuración. */
  units: (config: C) => number
  /** Unidades incluidas en el precio base. */
  includedUnits: number
  /** Precio de cada unidad extra; null = pendiente, pasa a revisión manual. */
  amountPerUnit: Cents | PendingAmount
  /** Por encima de este total de unidades siempre se revisa a mano. */
  maxAutoUnits?: number
}

/** Tramos de volumen (tamaño del catálogo). */
export interface VolumeTiers<C> {
  id: string
  label: I18n
  select: (config: C) => string
  tiers: PricedOption[]
}

/** Restricción de negocio: devuelve incidencias si la configuración no es válida. */
export type Constraint<C> = (config: C) => Issue[]

export interface RuleSet<C> {
  /** Identificador estable de la versión, p. ej. "auditoria-seo@2026-12-draft". */
  version: string
  status: RuleSetStatus
  currency: "EUR"
  /** IVA en puntos básicos: 2100 = 21 %. */
  taxRateBps: number
  /** false = los precios se muestran sin IVA y el IVA se suma aparte. */
  pricesIncludeTax: false
  base: { label: I18n; amount: Cents | PendingAmount }
  volume: VolumeTiers<C>[]
  supplements: UnitSupplement<C>[]
  /** Módulos u opciones con precio que el cliente puede elegir. */
  options: PricedOption[]
  selectedOptions: (config: C) => string[]
  constraints: Constraint<C>[]
}

// ---------------------------------------------------------------------------
// Servicios
// ---------------------------------------------------------------------------

export interface PurchasePolicy {
  /**
   * Si el pago online está permitido para este servicio. Aunque sea true,
   * solo se puede pagar una configuración con precio automático y una tarifa
   * aprobada. Desactivado hasta que el propietario lo apruebe.
   */
  checkoutEnabled: boolean
  /** Si se puede pedir una conversación antes de contratar (siempre recomendado). */
  callRequestEnabled: boolean
}

export interface ServiceDefinition<C> {
  id: string
  slug: I18n
  name: I18n
  ruleSet: RuleSet<C>
  purchase: PurchasePolicy
}

// ---------------------------------------------------------------------------
// Resultado del motor
// ---------------------------------------------------------------------------

export type IssueCode =
  | "invalid_field"
  | "incompatible_options"
  | "above_limit"
  | "unknown_option"

export interface Issue {
  code: IssueCode
  path?: string
  message: I18n
}

export type ManualReason =
  | { code: "ruleset_not_approved" }
  | { code: "pending_amount"; ruleId: string }
  | { code: "requires_quote"; ruleId: string }
  | { code: "above_auto_limit"; ruleId: string; units: number; max: number }

export interface QuoteLine {
  ruleId: string
  label: I18n
  quantity: number
  unitAmount: Cents
  amount: Cents
}

export type PurchaseMode = "checkout" | "quote_request"

export type QuoteResult =
  | { kind: "invalid"; issues: Issue[] }
  | {
      kind: "manual"
      ruleSetVersion: string
      reasons: ManualReason[]
      /** Las partes que sí tienen precio, por si se quiere mostrar un "desde". */
      knownLines: QuoteLine[]
    }
  | {
      kind: "priced"
      ruleSetVersion: string
      currency: "EUR"
      lines: QuoteLine[]
      subtotal: Cents
      taxRateBps: number
      tax: Cents
      total: Cents
      purchaseMode: PurchaseMode
    }
