import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import WooCa from "@/components/mui/ca/WooCa"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { i18nAlternates } from "@/lib/i18n"
import { WOO_FAQS_CA } from "@/lib/wooFaqs"

const TITLE = "Agència WooCommerce: SEO, rendiment i catàleg | SEOscar"
const DESCRIPTION = "Consultor WooCommerce i SEO WordPress que implementa: SEO tècnic, velocitat, integració amb ERP i catàleg sobre el teu propi WordPress. Barcelona i tot Espanya."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["agència WooCommerce", "consultor WooCommerce", "expert WooCommerce Barcelona", "WooCommerce WordPress Barcelona", "SEO WooCommerce", "WPO WooCommerce", "integració WooCommerce ERP"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agència i consultor WooCommerce" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ca_ES",
    url: `${SITE_URL}/ca/agencia-woocommerce`,
  },
  alternates: i18nAlternates("/agencia-woocommerce", "ca"),
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/ca/agencia-woocommerce/#service`,
  name: "Agència i consultor WooCommerce: SEO, rendiment i catàleg",
  description:
    "Consultoria i implementació per a botigues WooCommerce sobre WordPress: SEO tècnic, rendiment (WPO), CRO, integració amb ERP i automatització del catàleg, sobre la instal·lació actual i sense migrar.",
  serviceType: "Consultoria i implementació WooCommerce",
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "City", name: "Barcelona" },
    { "@type": "Country", name: "Espanya" },
  ],
}

// Les mateixes preguntes i respostes que es veuen a la pàgina (FAQS de WooCa).
const FAQS = WOO_FAQS_CA

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function AgenciaWooCommercePageCa() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <WooCa />
      </ThemeRegistry>
    </>
  )
}
