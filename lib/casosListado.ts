// Orden y agrupación del listado /casos-de-exito (y su ItemList JSON-LD).
// No añade datos: reordena los casos de lib/casesEcom.ts y dice a qué servicio
// corresponde cada uno. Primero el ecommerce, coherente con el posicionamiento;
// después automatización e IA, SEO local y SEO para servicios y B2B. Un caso
// nuevo cae solo en su grupo por su `service`, así que nunca se queda fuera.

import type { Locale } from "./i18n"
import { SERVICES, casesByService, type Caso, type ServiceKey } from "./casesEcom"

export type GrupoKey = "ecommerce" | "ia" | "local" | "servicios"

type Txt = { label: string; blurb: string }

export const GRUPOS: { key: GrupoKey; id: string; es: Txt; ca: Txt }[] = [
  {
    key: "ecommerce",
    id: "ecommerce",
    es: { label: "Ecommerce y venta online", blurb: "Tiendas en WooCommerce y Shopify, y una web que vende por presupuesto. SEO, CRO y catálogo." },
    ca: { label: "Ecommerce i venda en línia", blurb: "Botigues a WooCommerce i Shopify, i una web que ven per pressupost. SEO, CRO i catàleg." },
  },
  {
    key: "ia",
    id: "automatizacion-ia",
    es: { label: "Automatización e IA aplicada", blurb: "Flujos de n8n en producción y plataformas propias con IA." },
    ca: { label: "Automatització i IA aplicada", blurb: "Fluxos d'n8n en producció i plataformes pròpies amb IA." },
  },
  {
    key: "local",
    id: "seo-local",
    es: { label: "SEO local", blurb: "Negocios que necesitaban aparecer en su zona, en Google y en Maps." },
    ca: { label: "SEO local", blurb: "Negocis que necessitaven aparèixer a la seva zona, a Google i a Maps." },
  },
  {
    key: "servicios",
    id: "seo-servicios-b2b",
    es: { label: "SEO para servicios y B2B", blurb: "Webs de servicios profesionales, industriales y de gama alta que tenían que captar contactos." },
    ca: { label: "SEO per a serveis i B2B", blurb: "Webs de serveis professionals, industrials i de gamma alta que havien de captar contactes." },
  },
]

// Proyectos de IA que vienen de lib/projects con service "seo".
const IA_SLUGS = new Set(["regalalo-io"])
// Casos de SEO local (ficha de Google, Maps, páginas por zona).
const LOCAL_SLUGS = new Set(["clinica-de-la-ansiedad", "quad-studios", "bebubbleibiza", "salvador-mendoza"])

export function grupoDe(c: Caso): GrupoKey {
  if (c.service === "crecimiento") return "ecommerce"
  if (c.service === "automatizacion" || c.service === "amedida" || IA_SLUGS.has(c.slug)) return "ia"
  if (LOCAL_SLUGS.has(c.slug)) return "local"
  return "servicios"
}

/* ---------- servicio al que corresponde cada caso ---------- */

type Servicio = { href: string; es: string; ca: string }

const S = {
  catalogo: { href: "/servicios/automatizacion-gestion-productos", es: "Automatización de catálogo", ca: "Automatització de catàleg" },
  seoEcom: { href: "/servicios/crecimiento-ecommerce", es: "SEO ecommerce", ca: "SEO ecommerce" },
  seoCro: { href: "/servicios/crecimiento-ecommerce", es: "SEO y CRO", ca: "SEO i CRO" },
  automatizacion: { href: "/servicios/automatizaciones", es: "Automatización", ca: "Automatització" },
  amedida: { href: "/servicios/a-medida", es: "Plataforma a medida", ca: "Plataforma a mida" },
  geo: { href: "/posicionamiento-geo", es: "Posicionamiento GEO", ca: "Posicionament GEO" },
  seoMaresme: { href: "/agencia-seo-maresme", es: "SEO local en el Maresme", ca: "SEO local al Maresme" },
  seoLocal: { href: "/seo-catalunya", es: "SEO local", ca: "SEO local" },
  consultoria: { href: "/consultor-seo-barcelona", es: "Consultoría SEO", ca: "Consultoria SEO" },
} satisfies Record<string, Servicio>

const POR_CASO: Record<string, Servicio[]> = {
  "marea-es": [S.catalogo, S.seoEcom],
  "farmacia-garcia-del-cerro": [S.seoEcom],
  "totfinestra": [S.seoCro],
  "opoai-plataforma-estudio-oposiciones": [S.amedida, S.geo],
  "clinica-de-la-ansiedad": [S.seoMaresme],
}

const POR_GRUPO: Record<GrupoKey, Servicio[]> = {
  ecommerce: [S.seoEcom],
  ia: [S.automatizacion],
  local: [S.seoLocal],
  servicios: [S.consultoria],
}

export function serviciosDe(c: Caso, locale: Locale = "es"): { href: string; label: string }[] {
  let list = POR_CASO[c.slug]
  if (!list) {
    if (c.service === "amedida") list = [S.amedida]
    else list = POR_GRUPO[grupoDe(c)]
  }
  return list.map((s) => ({ href: s.href, label: locale === "ca" ? s.ca : s.es }))
}

/* ---------- listado ---------- */

/** Todos los casos publicados, sin repetir, en el idioma pedido. */
// Los escritos a mano (automatización, a medida) van antes que los que
// vienen de lib/projects (service "seo"), para que dentro de cada grupo
// abran los casos con más detalle.
const ORDEN: ServiceKey[] = ["crecimiento", "automatizacion", "amedida", "seo"]

function todos(locale: Locale): Caso[] {
  const seen = new Set<string>()
  const keys = [...ORDEN, ...SERVICES.map((s) => s.key).filter((k) => !ORDEN.includes(k))]
  return keys.flatMap((k) => casesByService(k, locale)).filter((c) => (seen.has(c.slug) ? false : (seen.add(c.slug), true)))
}

/** Casos agrupados en el orden del listado. Los grupos vacíos no salen. */
export function casosAgrupados(locale: Locale = "es") {
  const list = todos(locale)
  return GRUPOS.map((g) => ({ key: g.key, id: g.id, ...g[locale === "ca" ? "ca" : "es"], casos: list.filter((c) => grupoDe(c) === g.key) })).filter((g) => g.casos.length > 0)
}

/** Lista plana en el orden del listado, para el ItemList. */
export function casosEnOrden(locale: Locale = "es"): Caso[] {
  return casosAgrupados(locale).flatMap((g) => g.casos)
}

/* ---------- textos de la tarjeta, sacados de los datos publicados ---------- */

/** Primera frase del reto: el punto de partida en una línea. */
export function puntoDePartida(c: Caso): string {
  const [first] = c.reto.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿"'])/)
  return first ?? c.reto
}

/** Solo cifras publicadas: una métrica sin número ("Premium") no se enseña. */
export function cifrasPublicadas(c: Caso, max = 2) {
  return c.metrics.filter((m) => m.value && /\d/.test(m.value) && !m.value.includes("[[")).slice(0, max)
}
