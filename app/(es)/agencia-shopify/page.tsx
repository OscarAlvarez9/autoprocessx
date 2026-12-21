import ThemeRegistry from "@/components/mui/ThemeRegistry"
import ShopifyMui from "@/components/mui/ShopifyMui"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/agencia-shopify/#service`,
  name: "Agencia Shopify en Barcelona: SEO, CRO y catálogo para tiendas Shopify",
  description:
    "SEO técnico sobre el tema, CRO y automatización del catálogo para tiendas Shopify y Shopify Plus, sobre la tienda actual y sin migrar. Reuniones en persona en Barcelona y alrededores y trabajo en remoto para toda España.",
  serviceType: "Optimización de tiendas Shopify",
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "City", name: "Barcelona" },
    { "@type": "Country", name: "España" },
  ],
}

// Las mismas preguntas y respuestas que se ven en la página (FAQS de ShopifyMui).
const FAQS = [
  { q: "¿Eres una agencia Shopify o trabajas solo?", a: "Trabajo solo. La página se llama agencia Shopify porque así se busca el servicio, pero quien analiza tu tienda, prepara el plan y hace los cambios en el tema soy yo, Óscar. Hablas siempre con quien hace el trabajo." },
  { q: "¿Podemos reunirnos en persona en Barcelona?", a: "Sí. Tengo la base en Sant Andreu de Llavaneres y me desplazo a Barcelona y alrededores para las reuniones que lo merecen: el arranque, la revisión del plan o una decisión importante. El trabajo diario es remoto, y con tiendas del resto de España todo va por videollamada." },
  { q: "¿Tengo que migrar o cambiar de tema?", a: "No. Trabajo sobre tu Shopify y tu tema actuales. Una migración es cara, arriesgada para el SEO y casi nunca es el cuello de botella; lo habitual es que haya más margen en lo que ya tienes." },
  { q: "¿Qué necesitas de mi tienda para empezar?", a: "Para el diagnóstico basta con la URL de tu tienda y unas pocas preguntas. Si seguimos, necesito acceso a Search Console y a la analítica, y una cuenta propia en tu Shopify para implementar los cambios." },
  { q: "¿Necesito Shopify Plus para mejorar la conversión?", a: "Para la mayoría de tiendas, no. Plus desbloquea la personalización del checkout, pero casi todo el margen de conversión está antes del checkout: ficha, carrito, confianza y velocidad. Primero se exprime eso; Plus se plantea cuando los números lo justifican." },
  { q: "¿Las apps están frenando mi tienda?", a: "Probablemente alguna sí. Cada app añade peso y varias dejan restos al desinstalarse. En el diagnóstico mido cuánto pesa cada script y qué aporta cada app a la venta. Lo habitual es poder eliminar varias sin perder ninguna función." },
  { q: "¿Cuánto cuesta?", a: "Cada tienda es distinta, así que no hay tarifas de catálogo. El precio sale del diagnóstico, con un plan priorizado para que sepas qué pagas y por qué." },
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

export default function AgenciaShopifyPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <ShopifyMui />
      </ThemeRegistry>
    </>
  )
}
