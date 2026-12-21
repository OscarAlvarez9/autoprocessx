import { describe, expect, it } from "vitest"
import { quote, taxOf } from "@/lib/commerce/pricing/engine"
import { auditoriaSeo, type AuditConfig } from "@/lib/commerce/services/auditoria-seo"
import type { RuleSet, ServiceDefinition } from "@/lib/commerce/types"

const base: AuditConfig = { domain: "mitienda.com", platforms: ["shopify"], catalogTier: "estandar", languages: 1, extras: [] }

function withRuleSet(patch: Partial<RuleSet<AuditConfig>>, checkoutEnabled = false): ServiceDefinition<AuditConfig> {
  return { ...auditoriaSeo, ruleSet: { ...auditoriaSeo.ruleSet, ...patch }, purchase: { ...auditoriaSeo.purchase, checkoutEnabled } }
}

// Tarifa sintética con todos los importes rellenos, para probar el motor sin
// depender de precios reales (que aún no están aprobados).
const fullRuleSet: RuleSet<AuditConfig> = {
  ...auditoriaSeo.ruleSet,
  version: "test@1",
  status: "approved",
  volume: [
    {
      id: "catalogo",
      label: { es: "Catálogo", ca: "Catàleg" },
      select: (c) => c.catalogTier,
      tiers: [
        { id: "estandar", label: { es: "E", ca: "E" }, amount: 0 },
        { id: "medio", label: { es: "M", ca: "M" }, amount: 20_000 },
        { id: "grande", label: { es: "G", ca: "G" }, amount: 60_000 },
        { id: "muy-grande", label: { es: "MG", ca: "MG" }, amount: null, requiresQuote: true },
      ],
    },
  ],
  supplements: [
    { id: "plataformas", label: { es: "P", ca: "P" }, units: (c) => c.platforms.length, includedUnits: 1, amountPerUnit: 15_000, maxAutoUnits: 3 },
    { id: "idiomas", label: { es: "I", ca: "I" }, units: (c) => c.languages, includedUnits: 1, amountPerUnit: 10_000, maxAutoUnits: 4 },
  ],
  options: [
    { id: "extra-a", label: { es: "A", ca: "A" }, amount: 5_000 },
    { id: "extra-b", label: { es: "B", ca: "B" }, amount: 7_000 },
    { id: "extra-manual", label: { es: "Manual", ca: "Manual" }, amount: 9_000, requiresQuote: true },
    { id: "extra-pendiente", label: { es: "Pendiente", ca: "Pendent" }, amount: null },
  ],
  constraints: [
    (c) =>
      c.extras.includes("extra-a") && c.extras.includes("extra-b")
        ? [{ code: "incompatible_options", path: "extras", message: { es: "A y B no van juntas.", ca: "A i B no van juntes." } }]
        : [],
  ],
}
const full = (checkoutEnabled = false): ServiceDefinition<AuditConfig> => ({ ...auditoriaSeo, ruleSet: fullRuleSet, purchase: { ...auditoriaSeo.purchase, checkoutEnabled } })

describe("tarifa real de la auditoría (borrador)", () => {
  it("no da precio público mientras la tarifa esté en borrador", () => {
    const r = quote(auditoriaSeo, base)
    expect(r.kind).toBe("manual")
    if (r.kind === "manual") expect(r.reasons).toContainEqual({ code: "ruleset_not_approved" })
  })

  it("en vista previa interna, la configuración mínima cuesta 500 € + 21 % IVA", () => {
    const r = quote(auditoriaSeo, base, { allowDraft: true })
    expect(r).toMatchObject({ kind: "priced", subtotal: 50_000, tax: 10_500, total: 60_500, currency: "EUR" })
  })

  it("una tarifa en borrador nunca habilita el pago, aunque el servicio lo permita", () => {
    const r = quote(withRuleSet({}, true), base, { allowDraft: true })
    expect(r.kind === "priced" && r.purchaseMode).toBe("quote_request")
  })

  it("los importes sin aprobar mandan a presupuesto personalizado, sin inventar precio", () => {
    const r = quote(auditoriaSeo, { ...base, catalogTier: "medio", platforms: ["shopify", "wordpress"], languages: 3 }, { allowDraft: true })
    expect(r.kind).toBe("manual")
    if (r.kind === "manual") {
      expect(r.reasons).toEqual(
        expect.arrayContaining([
          { code: "pending_amount", ruleId: "catalogo:medio" },
          { code: "pending_amount", ruleId: "plataformas" },
          { code: "pending_amount", ruleId: "idiomas" },
        ]),
      )
      // Lo que sí tiene precio se conserva para poder enseñar un "desde".
      expect(r.knownLines.map((l) => l.ruleId)).toEqual(["base"])
    }
  })

  it("un catálogo muy grande siempre requiere revisión manual", () => {
    const r = quote(auditoriaSeo, { ...base, catalogTier: "muy-grande" }, { allowDraft: true })
    expect(r.kind === "manual" && r.reasons).toContainEqual({ code: "requires_quote", ruleId: "catalogo:muy-grande" })
  })

  it("una tarifa retirada no da precio ni en vista previa", () => {
    const r = quote(withRuleSet({ status: "retired" }), base, { allowDraft: true })
    expect(r.kind === "manual" && r.reasons).toContainEqual({ code: "ruleset_not_approved" })
  })
})

describe("motor de precios con tarifa completa", () => {
  it("suma base, tramo, unidades extra y opciones, con IVA aparte", () => {
    const r = quote(full(), { ...base, catalogTier: "medio", platforms: ["shopify", "wordpress"], languages: 3, extras: ["extra-a"] })
    expect(r.kind).toBe("priced")
    if (r.kind !== "priced") return
    expect(r.lines.map((l) => [l.ruleId, l.quantity, l.amount])).toEqual([
      ["base", 1, 50_000],
      ["catalogo:medio", 1, 20_000],
      ["plataformas", 1, 15_000],
      ["idiomas", 2, 20_000],
      ["option:extra-a", 1, 5_000],
    ])
    expect(r.subtotal).toBe(110_000)
    expect(r.tax).toBe(23_100)
    expect(r.total).toBe(133_100)
    expect(r.ruleSetVersion).toBe("test@1")
  })

  it("tramo con importe 0 no añade línea", () => {
    const r = quote(full(), base)
    expect(r.kind === "priced" && r.lines.map((l) => l.ruleId)).toEqual(["base"])
  })

  it("respeta los límites de volumen: por encima del máximo automático, revisión manual", () => {
    const r = quote(full(), { ...base, languages: 5 })
    expect(r.kind === "manual" && r.reasons).toContainEqual({ code: "above_auto_limit", ruleId: "idiomas", units: 5, max: 4 })
    const atLimit = quote(full(), { ...base, languages: 4 })
    expect(atLimit.kind).toBe("priced")
  })

  it("rechaza opciones incompatibles", () => {
    const r = quote(full(), { ...base, extras: ["extra-a", "extra-b"] })
    expect(r.kind).toBe("invalid")
    if (r.kind === "invalid") expect(r.issues[0].code).toBe("incompatible_options")
  })

  it("rechaza opciones desconocidas", () => {
    const r = quote(full(), { ...base, extras: ["no-existe"] })
    expect(r.kind === "invalid" && r.issues[0].code).toBe("unknown_option")
  })

  it("rechaza tramos desconocidos", () => {
    const r = quote(full(), { ...base, catalogTier: "inventado" as AuditConfig["catalogTier"] })
    expect(r.kind).toBe("invalid")
  })

  it("opción que requiere presupuesto u opción sin importe: revisión manual", () => {
    expect(quote(full(), { ...base, extras: ["extra-manual"] }).kind).toBe("manual")
    expect(quote(full(), { ...base, extras: ["extra-pendiente"] }).kind).toBe("manual")
  })

  it("elegibilidad: solo hay pago con tarifa aprobada y servicio con pago activado", () => {
    expect(quote(full(false), base)).toMatchObject({ kind: "priced", purchaseMode: "quote_request" })
    expect(quote(full(true), base)).toMatchObject({ kind: "priced", purchaseMode: "checkout" })
  })

  it("es determinista", () => {
    const cfg = { ...base, catalogTier: "grande" as const, languages: 2 }
    expect(quote(full(), cfg)).toEqual(quote(full(), cfg))
  })

  it("no acepta importes no enteros o negativos en una tarifa", () => {
    const bad = { ...fullRuleSet, base: { ...fullRuleSet.base, amount: 499.5 } }
    expect(() => quote({ ...full(), ruleSet: bad }, base)).toThrow()
  })
})

describe("IVA", () => {
  it("redondea al céntimo", () => {
    expect(taxOf(333, 2100)).toBe(70) // 69,93 → 70
    expect(taxOf(50_000, 2100)).toBe(10_500)
    expect(taxOf(0, 2100)).toBe(0)
  })
})
