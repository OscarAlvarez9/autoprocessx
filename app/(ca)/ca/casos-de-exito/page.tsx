import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import CasosMui from "@/components/mui/CasosMui"
import JsonLd from "@/components/JsonLd"
import { SITE_URL } from "@/lib/seo"
import { i18nAlternates } from "@/lib/i18n"
import { caseDescription } from "@/lib/casesEcom"
import { casosEnOrden } from "@/lib/casosListado"

const TITLE = "Casos d'èxit ecommerce: SEO, CRO, GEO i catàleg | SEOscar"
const DESCRIPTION =
  "Casos d'èxit ecommerce a WooCommerce i Shopify: el problema de partida, el que vaig fer i el resultat. A més, automatització, IA i SEO per a negoci local i B2B."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["casos d'èxit ecommerce", "casos ecommerce", "casos d'èxit WooCommerce", "casos d'èxit Shopify", "SEO ecommerce resultats", "automatització de catàleg cas", "CRO botiga en línia"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agència d'ecommerce a Barcelona" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ca_ES",
    url: `${SITE_URL}/ca/casos-de-exito`,
  },
  alternates: i18nAlternates("/casos-de-exito", "ca"),
}

// Mismo ItemList que la versión castellana, con los textos en catalán.
const casos = casosEnOrden("ca")

const caseListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Casos d'èxit ecommerce de SEOscar",
  url: `${SITE_URL}/ca/casos-de-exito`,
  inLanguage: "ca",
  numberOfItems: casos.length,
  itemListElement: casos.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${SITE_URL}/ca/casos-de-exito/${c.slug}`,
    name: c.client,
    description: caseDescription(c, "ca"),
  })),
}

export default function CasosDeExitoPageCa() {
  return (
    <>
      <JsonLd data={caseListSchema} />
      <ThemeRegistry>
        <CasosMui />
      </ThemeRegistry>
    </>
  )
}
