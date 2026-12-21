import { describe, expect, it } from "vitest"
import { normalizeDomain, validateAuditConfig } from "@/lib/commerce/validation"
import { quote } from "@/lib/commerce/pricing/engine"
import { auditoriaSeo } from "@/lib/commerce/services/auditoria-seo"

describe("normalizeDomain", () => {
  it.each([
    ["mitienda.com", "mitienda.com"],
    ["  https://www.MiTienda.com/categoria?x=1 ", "mitienda.com"],
    ["http://tienda.es", "tienda.es"],
    ["botiga.cat/", "botiga.cat"],
    ["shop.mitienda.co.uk", "shop.mitienda.co.uk"],
    ["mitienda.com.", "mitienda.com"],
    ["peluquería.es", "xn--peluquera-n5a.es"],
  ])("%s → %s", (input, out) => {
    expect(normalizeDomain(input)).toBe(out)
  })

  it.each(["", "   ", "mitienda", "localhost", "192.168.1.10", "http://10.0.0.1", "ftp://mitienda.com", "javascript:alert(1)", "mi tienda.com", "-mal.com", "user:pass@mitienda.com", "mitienda.local", "a".repeat(300) + ".com"])(
    "rechaza %s",
    (input) => {
      expect(normalizeDomain(input)).toBeNull()
    },
  )
})

const ok = { domain: "https://www.MiTienda.com", platforms: ["woocommerce", "shopify"], catalogTier: "estandar", languages: 1, extras: [] }

describe("validateAuditConfig", () => {
  it("acepta y normaliza una configuración válida", () => {
    const r = validateAuditConfig(ok)
    expect(r).toEqual({ ok: true, config: { domain: "mitienda.com", platforms: ["shopify", "woocommerce"], catalogTier: "estandar", languages: 1, extras: [] } })
  })

  it("extras es opcional", () => {
    const { extras: _omit, ...rest } = ok
    void _omit
    expect(validateAuditConfig(rest).ok).toBe(true)
  })

  it.each([
    ["sin plataformas", { ...ok, platforms: [] }, "platforms"],
    ["plataforma no soportada (Magento)", { ...ok, platforms: ["magento"] }, "platforms"],
    ["plataformas repetidas", { ...ok, platforms: ["shopify", "shopify"] }, "platforms"],
    ["tramo inventado", { ...ok, catalogTier: "enorme" }, "catalogTier"],
    ["cero idiomas", { ...ok, languages: 0 }, "languages"],
    ["idiomas por encima del límite", { ...ok, languages: 31 }, "languages"],
    ["idiomas decimales", { ...ok, languages: 1.5 }, "languages"],
    ["idiomas como texto", { ...ok, languages: "2" }, "languages"],
    ["dominio no válido", { ...ok, domain: "localhost" }, "domain"],
    ["extras repetidos", { ...ok, extras: ["a", "a"] }, "extras"],
  ])("rechaza: %s", (_name, input, path) => {
    const r = validateAuditConfig(input)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.issues.map((i) => i.path)).toContain(path)
  })

  it("rechaza campos que no existen (por ejemplo, un precio enviado desde el navegador)", () => {
    const r = validateAuditConfig({ ...ok, price: 1 })
    expect(r.ok).toBe(false)
  })

  it.each([null, undefined, "texto", 42, []])("rechaza entradas que no son un objeto: %s", (input) => {
    expect(validateAuditConfig(input).ok).toBe(false)
  })

  it("los mensajes de error vienen en castellano y catalán", () => {
    const r = validateAuditConfig({ ...ok, domain: "localhost" })
    expect(!r.ok && r.issues[0].message.es && r.issues[0].message.ca).toBeTruthy()
  })
})

describe("validar y presupuestar de punta a punta", () => {
  it("lo que valida el servidor es lo que presupuesta el motor", () => {
    const v = validateAuditConfig({ ...ok, platforms: ["shopify"] })
    expect(v.ok).toBe(true)
    if (!v.ok) return
    expect(quote(auditoriaSeo, v.config, { allowDraft: true })).toMatchObject({ kind: "priced", total: 60_500 })
  })
})
