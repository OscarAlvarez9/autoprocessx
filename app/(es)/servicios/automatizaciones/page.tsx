import ThemeRegistry from "@/components/mui/ThemeRegistry"
import AutomatizacionMui from "@/components/mui/AutomatizacionMui"
import JsonLd from "@/components/JsonLd"
import { AUTOMATIZACION_FAQS } from "@/lib/automatizacionFaqs"

// FAQ citable (GEO): las mismas preguntas y respuestas que se ven en la página.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: AUTOMATIZACION_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function AutomatizacionesPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <AutomatizacionMui />
      </ThemeRegistry>
    </>
  )
}
