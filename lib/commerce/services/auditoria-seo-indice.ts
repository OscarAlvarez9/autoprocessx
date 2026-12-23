import type { I18n } from "@/lib/commerce/types"
import {
  CATALOG_TIER_LABELS,
  PLATFORM_LABELS,
  type AuditConfig,
} from "@/lib/commerce/services/auditoria-seo"

// Índice de la auditoría que el configurador va escribiendo mientras el
// cliente responde. Cada apartado sale de lo que ya publica la página de la
// auditoría (components/mui/AuditoriaMui.tsx): no promete nada que no esté
// allí. Los apartados que dependen de una respuesta llevan `reason`, que la
// interfaz enseña para que se vea por qué han aparecido.
//
// Para cambiar el índice basta con tocar este archivo: el configurador lo
// pinta tal cual.

export interface IndexChapter {
  id: string
  title: I18n
  detail: I18n
  /** Por qué aparece este apartado (solo los que dependen de una respuesta). */
  reason?: I18n
}

type IndexInput = Pick<AuditConfig, "platforms" | "languages"> & {
  catalogTier: AuditConfig["catalogTier"] | null
}

const ch = (id: string, title: I18n, detail: I18n, reason?: I18n): IndexChapter =>
  reason ? { id, title, detail, reason } : { id, title, detail }

export function auditIndex(c: IndexInput): IndexChapter[] {
  const out: IndexChapter[] = []

  out.push(
    ch(
      "landings",
      { es: "Landings y categorías", ca: "Landings i categories" },
      {
        es: "Arquitectura, contenido e intención de búsqueda: qué páginas sobran, cuáles faltan y cuáles se pisan.",
        ca: "Arquitectura, contingut i intenció de cerca: quines pàgines sobren, quines falten i quines es trepitgen.",
      },
    ),
  )

  out.push(
    ch(
      "catalogo",
      { es: "Categorías, filtros y variantes", ca: "Categories, filtres i variants" },
      {
        es: "Donde más se rompe el SEO de un ecommerce, y escala con el catálogo.",
        ca: "On més es trenca el SEO d'un ecommerce, i escala amb el catàleg.",
      },
      c.catalogTier ? CATALOG_TIER_LABELS[c.catalogTier] : undefined,
    ),
  )

  out.push(
    ch(
      "fichas",
      { es: "Fichas de producto", ca: "Fitxes de producte" },
      {
        es: "Título, contenido, Schema de producto y señales de compra.",
        ca: "Títol, contingut, Schema de producte i senyals de compra.",
      },
    ),
  )

  for (const p of c.platforms) {
    const label = PLATFORM_LABELS[p]
    out.push(
      ch(
        `plataforma-${p}`,
        { es: `Revisión sobre ${label.es}`, ca: `Revisió sobre ${label.ca}` },
        {
          es: "Sobre tu web tal y como está, sin migrar nada.",
          ca: "Sobre la teva web tal com està, sense migrar res.",
        },
        { es: "Plataforma que has marcado", ca: "Plataforma que has marcat" },
      ),
    )
  }

  if (c.languages > 1) {
    out.push(
      ch(
        "idiomas",
        { es: `Idiomas y mercados (${c.languages})`, ca: `Idiomes i mercats (${c.languages})` },
        {
          es: "Hreflang, canonicals cruzados y contenido propio para cada idioma.",
          ca: "Hreflang, canonicals creuats i contingut propi per a cada idioma.",
        },
        { es: `Vendes en ${c.languages} idiomas`, ca: `Vens en ${c.languages} idiomes` },
      ),
    )
  }

  out.push(
    ch(
      "geo",
      { es: "GEO: si la IA recomienda tu tienda", ca: "GEO: si la IA recomana la teva botiga" },
      {
        es: "Si ChatGPT, Perplexity y los AI Overviews te citan, y qué te falta para que lo hagan.",
        ca: "Si ChatGPT, Perplexity i els AI Overviews et citen, i què et falta perquè ho facin.",
      },
    ),
    ch(
      "conversion",
      { es: "Fugas de conversión", ca: "Fuites de conversió" },
      {
        es: "Ficha, carrito y checkout: dónde se escapa la venta.",
        ca: "Fitxa, cistella i checkout: on s'escapa la venda.",
      },
    ),
    ch(
      "cro",
      { es: "Diseño CRO", ca: "Disseny CRO" },
      {
        es: "Jerarquía, fricción y confianza, con ojos de comprador.",
        ca: "Jerarquia, fricció i confiança, amb ulls de comprador.",
      },
    ),
    ch(
      "medicion",
      { es: "Medición", ca: "Mesura" },
      {
        es: "GA4, píxeles y un embudo medible de punta a punta.",
        ca: "GA4, píxels i un embut mesurable de punta a punta.",
      },
    ),
    ch(
      "plan",
      { es: "Plan priorizado por impacto", ca: "Pla prioritzat per impacte" },
      {
        es: "Cada mejora ordenada por lo que aporta a la venta, no por lo fácil que es.",
        ca: "Cada millora ordenada pel que aporta a la venda, no pel fàcil que és.",
      },
    ),
  )

  return out
}
