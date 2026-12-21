import ThemeRegistry from "@/components/mui/ThemeRegistry"
import WooMui from "@/components/mui/WooMui"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"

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
const FAQS = [
  { q: "¿Agencia WooCommerce o consultor?", a: "Consultor: trabajo solo. Analizo tu tienda, preparo el plan e implemento yo los cambios en tu WordPress, así que hablas siempre con quien toca el código. Si tienes un desarrollador de confianza, trabajo con él y le dejo cada cambio documentado." },
  { q: "¿Puedes integrar WooCommerce con mi ERP o con mi proveedor?", a: "Sí, siempre que el ERP o el proveedor den los datos por API, por exportación programada o en una hoja de cálculo. Los flujos leen esa fuente y escriben en WooCommerce por su API, con simulación previa y copia del estado anterior. En marea.es la fuente eran las hojas del proveedor: 2.293 referencias que ahora llegan solas a la tienda." },
  { q: "¿Implementas tú o solo das recomendaciones?", a: "Implemento. Trabajo sobre una copia de la tienda (staging) y, cuando está todo revisado y lo has confirmado, lo subimos a la tienda real. Las recomendaciones sin ejecutar se quedan en un PDF; lo que vende es lo que llega a producción." },
  { q: "¿Por qué mi tienda WooCommerce va lenta?", a: "Casi siempre por una combinación de hosting justo, plugins acumulados, un tema o maquetador pesado y una base de datos sin mantenimiento. En el diagnóstico mido cada capa por separado y te digo cuál pesa más en tu caso concreto, con números." },
  { q: "Uso Cloudflare. ¿Puede estar bloqueando a ChatGPT?", a: "Puede, y pasa a menudo: las protecciones anti-bot bloquean por defecto a los rastreadores de IA. Lo verifico contra tu dominio real y, si están bloqueados, se permite el paso a los bots legítimos de IA sin bajar la guardia frente al scraping malicioso." },
  { q: "¿Trabajas con tiendas WooCommerce de Barcelona?", a: "Sí. Vivo en Sant Andreu de Llavaneres, en el Maresme, así que con tiendas de Barcelona y alrededores las reuniones clave pueden ser en persona. La parte técnica es remota, y para el resto de España funciona igual por videollamada." },
  { q: "¿Tengo que migrar de WooCommerce para crecer?", a: "No. Si tu tienda ya factura en WooCommerce, migrar es el camino largo y caro. El corto es afinar lo que tienes: velocidad, rastreo, conversión y catálogo sobre tu instalación actual." },
  { q: "¿Cuánto cuesta?", a: "No hay tarifa pública porque cada instalación es distinta: no es lo mismo limpiar plugins que conectar un ERP. Trabajo con precio cerrado tras el diagnóstico, así sabes lo que pagas antes de empezar." },
]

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
