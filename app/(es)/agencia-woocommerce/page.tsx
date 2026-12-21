import ThemeRegistry from "@/components/mui/ThemeRegistry"
import WooMui from "@/components/mui/WooMui"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { WOO_FAQS } from "@/lib/wooFaqs"

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/agencia-woocommerce/#service`,
  name: "Agencia y consultor WooCommerce: SEO, rendimiento y catálogo",
  description:
    "Consultoría e implementación para tiendas WooCommerce sobre WordPress: SEO técnico, rendimiento (WPO), CRO, integración con ERP y automatización del catálogo, sobre la instalación actual y sin migrar.",
  serviceType: "Consultoría e implementación WooCommerce",
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "City", name: "Barcelona" },
    { "@type": "Country", name: "España" },
  ],
}

// Las mismas preguntas y respuestas que se ven en la página (FAQS de WooMui).
const FAQS = WOO_FAQS

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function AgenciaWooCommercePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <WooMui />
      </ThemeRegistry>
    </>
  )
}
