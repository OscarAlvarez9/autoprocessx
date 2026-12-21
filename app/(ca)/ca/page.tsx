import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import HomeMuiCa from "@/components/mui/ca/HomeMuiCa"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Consultor SEO ecommerce: Shopify i WooCommerce | SEOscar"
const DESCRIPTION =
  "Òscar Álvarez, analista de dades i consultor SEO d'ecommerce. Posicionament, conversió i catàleg de la teva botiga en línia, del diagnòstic a la implementació."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, consultor SEO per a ecommerce a Barcelona" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ca_ES",
    siteName: "SEOscar",
    url: `${SITE_URL}/ca`,
  },
  alternates: i18nAlternates("/", "ca"),
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/ca/#service-home`,
  name: "Creixement ecommerce: SEO, GEO i CRO",
  description:
    "SEO tècnic i GEO/AI Search, optimització de la conversió (CRO), agent de vendes IA ancorat al catàleg i automatització amb n8n per a botigues en línia.",
  serviceType: "Ecommerce growth engineering",
  provider: { "@id": ORG_ID },
  areaServed: [{ "@type": "Country", name: "Espanya" }],
  inLanguage: "ca",
}

export default function HomeCa() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <ThemeRegistry>
        <HomeMuiCa />
      </ThemeRegistry>
    </>
  )
}
