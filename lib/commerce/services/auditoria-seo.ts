import type { I18n, RuleSet, ServiceDefinition } from "@/lib/commerce/types"

// Auditoría SEO y GEO de ecommerce: primer servicio de SEOscar Commerce.
//
// Hechos que la web ya publica (components/mui/AuditoriaMui.tsx):
//   - Empieza en 500 € con catálogo estándar, una plataforma y un idioma.
//   - El precio solo sube por tres factores: tamaño del catálogo, número de
//     plataformas implicadas e idiomas o mercados.
//   - Plataformas: Shopify, WooCommerce, PrestaShop y webs a medida (Magento
//     no: decisión del propietario, 21-dic-2026).
//   - Incluye cuatro áreas (SEO y GEO de landings y fichas, fugas de
//     conversión, diseño CRO y medición) y cuatro entregables.
//
// PENDIENTE DE APROBACIÓN DEL PROPIETARIO (no inventar):
//   - Importes de los tramos de catálogo, de cada plataforma extra y de cada
//     idioma extra (null = el motor responde "requiere presupuesto").
//   - Límites de los tramos de catálogo (propuesta inicial, ver CATALOG_TIERS).
//   - Activar la tarifa (status "approved") y el pago online (checkoutEnabled).

export const PLATFORMS = ["shopify", "woocommerce", "prestashop", "wordpress", "a-medida"] as const
export type Platform = (typeof PLATFORMS)[number]

export const PLATFORM_LABELS: Record<Platform, I18n> = {
  shopify: { es: "Shopify", ca: "Shopify" },
  woocommerce: { es: "WooCommerce", ca: "WooCommerce" },
  prestashop: { es: "PrestaShop", ca: "PrestaShop" },
  wordpress: { es: "WordPress (web o blog)", ca: "WordPress (web o blog)" },
  "a-medida": { es: "Web a medida", ca: "Web a mida" },
}

/** Tramos de catálogo. Límites = propuesta inicial, pendientes de aprobar. */
export const CATALOG_TIERS = ["estandar", "medio", "grande", "muy-grande"] as const
export type CatalogTier = (typeof CATALOG_TIERS)[number]

export const CATALOG_TIER_LABELS: Record<CatalogTier, I18n> = {
  estandar: { es: "Hasta 500 productos", ca: "Fins a 500 productes" },
  medio: { es: "De 500 a 5.000 productos", ca: "De 500 a 5.000 productes" },
  grande: { es: "De 5.000 a 30.000 productos", ca: "De 5.000 a 30.000 productes" },
  "muy-grande": { es: "Más de 30.000 productos", ca: "Més de 30.000 productes" },
}

/** Las cuatro áreas que hoy incluye siempre la auditoría (no son opcionales). */
export const AUDIT_AREAS: { id: string; label: I18n }[] = [
  { id: "seo-geo", label: { es: "SEO y GEO de landings, categorías y fichas", ca: "SEO i GEO de landings, categories i fitxes" } },
  { id: "conversion", label: { es: "Fugas de conversión: ficha, carrito y checkout", ca: "Fuites de conversió: fitxa, cistella i checkout" } },
  { id: "diseno-cro", label: { es: "Diseño CRO accionable", ca: "Disseny CRO accionable" } },
  { id: "medicion", label: { es: "Medición: GA4, píxeles y embudo", ca: "Mesura: GA4, píxels i embut" } },
]

export const MAX_LANGUAGES = 30
export const MAX_PLATFORMS = PLATFORMS.length

export interface AuditConfig {
  /** Dominio normalizado (sin protocolo, sin ruta, en minúsculas). */
  domain: string
  /** Plataformas implicadas, sin repetir. Al menos una. */
  platforms: Platform[]
  catalogTier: CatalogTier
  /** Idiomas o mercados. Al menos uno. */
  languages: number
  /** Módulos opcionales (ninguno aprobado todavía). */
  extras: string[]
}

export const auditoriaRuleSet: RuleSet<AuditConfig> = {
  version: "auditoria-seo@2026-12-borrador",
  status: "draft",
  currency: "EUR",
  taxRateBps: 2100,
  pricesIncludeTax: false,
  base: {
    label: { es: "Auditoría SEO y GEO (catálogo estándar, una plataforma, un idioma)", ca: "Auditoria SEO i GEO (catàleg estàndard, una plataforma, un idioma)" },
    amount: 50_000,
  },
  volume: [
    {
      id: "catalogo",
      label: { es: "Tamaño del catálogo", ca: "Mida del catàleg" },
      select: (c) => c.catalogTier,
      tiers: [
        { id: "estandar", label: CATALOG_TIER_LABELS.estandar, amount: 0 },
        { id: "medio", label: CATALOG_TIER_LABELS.medio, amount: null },
        { id: "grande", label: CATALOG_TIER_LABELS.grande, amount: null },
        { id: "muy-grande", label: CATALOG_TIER_LABELS["muy-grande"], amount: null, requiresQuote: true },
      ],
    },
  ],
  supplements: [
    {
      id: "plataformas",
      label: { es: "Plataforma adicional", ca: "Plataforma addicional" },
      units: (c) => c.platforms.length,
      includedUnits: 1,
      amountPerUnit: null,
    },
    {
      id: "idiomas",
      label: { es: "Idioma o mercado adicional", ca: "Idioma o mercat addicional" },
      units: (c) => c.languages,
      includedUnits: 1,
      amountPerUnit: null,
    },
  ],
  options: [],
  selectedOptions: (c) => c.extras,
  constraints: [],
}

export const auditoriaSeo: ServiceDefinition<AuditConfig> = {
  id: "auditoria-seo",
  slug: { es: "auditoria-seo-geo", ca: "auditoria-seo-geo" },
  name: { es: "Auditoría SEO y GEO para ecommerce", ca: "Auditoria SEO i GEO per a ecommerce" },
  ruleSet: auditoriaRuleSet,
  purchase: { checkoutEnabled: false, callRequestEnabled: true },
}
