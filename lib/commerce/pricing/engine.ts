import type { Cents, Issue, ManualReason, QuoteLine, QuoteResult, ServiceDefinition } from "@/lib/commerce/types"

export interface QuoteOptions {
  /**
   * Permite calcular con una tarifa en borrador. Solo para vista previa
   * interna y tests: una tarifa en borrador nunca habilita el pago.
   */
  allowDraft?: boolean
}

/**
 * Calcula el presupuesto de una configuración YA VALIDADA (ver validation.ts).
 * Función pura: mismo servicio + misma configuración = mismo resultado. El
 * servidor la vuelve a ejecutar antes de cobrar; el importe que envíe el
 * navegador nunca se usa.
 */
export function quote<C>(service: ServiceDefinition<C>, config: C, opts: QuoteOptions = {}): QuoteResult {
  const rs = service.ruleSet
  const issues: Issue[] = []
  const reasons: ManualReason[] = []
  const lines: QuoteLine[] = []

  for (const constraint of rs.constraints) issues.push(...constraint(config))

  const approved = rs.status === "approved"
  if (!approved && !(opts.allowDraft && rs.status === "draft")) reasons.push({ code: "ruleset_not_approved" })

  // Precio base
  if (rs.base.amount === null) reasons.push({ code: "pending_amount", ruleId: "base" })
  else lines.push(line("base", rs.base.label, 1, rs.base.amount))

  // Tramos de volumen
  for (const v of rs.volume) {
    const tierId = v.select(config)
    const tier = v.tiers.find((t) => t.id === tierId)
    if (!tier) {
      issues.push({ code: "unknown_option", path: v.id, message: { es: "Tramo no reconocido.", ca: "Tram no reconegut." } })
      continue
    }
    const ruleId = `${v.id}:${tier.id}`
    if (tier.requiresQuote) reasons.push({ code: "requires_quote", ruleId })
    else if (tier.amount === null) reasons.push({ code: "pending_amount", ruleId })
    else if (tier.amount > 0) lines.push(line(ruleId, tier.label, 1, tier.amount))
  }

  // Suplementos por unidades extra
  for (const s of rs.supplements) {
    const units = s.units(config)
    if (s.maxAutoUnits !== undefined && units > s.maxAutoUnits) {
      reasons.push({ code: "above_auto_limit", ruleId: s.id, units, max: s.maxAutoUnits })
      continue
    }
    const extra = Math.max(0, units - s.includedUnits)
    if (extra === 0) continue
    if (s.amountPerUnit === null) reasons.push({ code: "pending_amount", ruleId: s.id })
    else lines.push(line(s.id, s.label, extra, s.amountPerUnit))
  }

  // Opciones y módulos elegidos
  for (const id of rs.selectedOptions(config)) {
    const opt = rs.options.find((o) => o.id === id)
    if (!opt) {
      issues.push({ code: "unknown_option", path: "options", message: { es: `Opción no reconocida: ${id}.`, ca: `Opció no reconeguda: ${id}.` } })
      continue
    }
    if (opt.requiresQuote) reasons.push({ code: "requires_quote", ruleId: `option:${id}` })
    else if (opt.amount === null) reasons.push({ code: "pending_amount", ruleId: `option:${id}` })
    else if (opt.amount > 0) lines.push(line(`option:${id}`, opt.label, 1, opt.amount))
  }

  if (issues.length > 0) return { kind: "invalid", issues }
  if (reasons.length > 0) return { kind: "manual", ruleSetVersion: rs.version, reasons, knownLines: lines }

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0)
  const tax = taxOf(subtotal, rs.taxRateBps)
  return {
    kind: "priced",
    ruleSetVersion: rs.version,
    currency: rs.currency,
    lines,
    subtotal,
    taxRateBps: rs.taxRateBps,
    tax,
    total: subtotal + tax,
    // El pago solo se habilita con tarifa aprobada y el servicio autorizado.
    purchaseMode: approved && service.purchase.checkoutEnabled ? "checkout" : "quote_request",
  }
}

/** IVA redondeado al céntimo (redondeo comercial, mitad hacia arriba). */
export function taxOf(subtotal: Cents, taxRateBps: number): Cents {
  return Math.round((subtotal * taxRateBps) / 10_000)
}

function line(ruleId: string, label: QuoteLine["label"], quantity: number, unitAmount: Cents): QuoteLine {
  if (!Number.isInteger(unitAmount) || unitAmount < 0) throw new Error(`Importe no válido en la regla ${ruleId}`)
  return { ruleId, label, quantity, unitAmount, amount: unitAmount * quantity }
}
