import { describe, expect, it } from "vitest"
import { auditIndex } from "@/lib/commerce/services/auditoria-seo-indice"

const ids = (xs: { id: string }[]) => xs.map((x) => x.id)

describe("auditIndex", () => {
  it("sin respuestas enseña los apartados fijos y ninguno condicionado", () => {
    const idx = auditIndex({ platforms: [], catalogTier: null, languages: 1 })
    expect(ids(idx)).toEqual(["landings", "catalogo", "fichas", "geo", "conversion", "cro", "medicion", "plan"])
    expect(idx.every((c) => c.reason === undefined)).toBe(true)
  })

  it("añade un apartado por plataforma, en el orden marcado", () => {
    const idx = auditIndex({ platforms: ["shopify", "wordpress"], catalogTier: "estandar", languages: 1 })
    expect(ids(idx)).toContain("plataforma-shopify")
    expect(ids(idx).indexOf("plataforma-shopify")).toBeLessThan(ids(idx).indexOf("plataforma-wordpress"))
  })

  it("el apartado de idiomas solo aparece con más de un idioma y lleva el número", () => {
    expect(ids(auditIndex({ platforms: ["shopify"], catalogTier: "estandar", languages: 1 }))).not.toContain("idiomas")
    const idx = auditIndex({ platforms: ["shopify"], catalogTier: "estandar", languages: 3 })
    const lang = idx.find((c) => c.id === "idiomas")
    expect(lang?.title.es).toBe("Idiomas y mercados (3)")
    expect(lang?.reason?.es).toBe("Vendes en 3 idiomas")
  })

  it("el apartado de catálogo explica el tramo elegido", () => {
    const idx = auditIndex({ platforms: ["shopify"], catalogTier: "medio", languages: 1 })
    expect(idx.find((c) => c.id === "catalogo")?.reason?.es).toBe("De 500 a 5.000 productos")
  })

  it("ningún texto lleva raya larga", () => {
    const idx = auditIndex({ platforms: ["shopify", "a-medida"], catalogTier: "grande", languages: 4 })
    const all = JSON.stringify(idx)
    expect(all.includes("\u2014")).toBe(false)
  })
})
