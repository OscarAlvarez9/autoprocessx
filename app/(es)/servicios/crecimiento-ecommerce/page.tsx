import ThemeRegistry from "@/components/mui/ThemeRegistry"
import CrecimientoMui, { type CrecimientoFaq } from "@/components/mui/CrecimientoMui"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"

// Fuente única de las FAQs: se pintan en la página (por props) y en el
// FAQPage con el mismo texto. Sin precios, sin plazos garantizados.
const FAQS: CrecimientoFaq[] = [
  {
    q: "¿Cuánto cuesta el servicio de crecimiento ecommerce?",
    a: "No publico precio porque depende de tres cosas: el tamaño del catálogo, qué palancas hay que trabajar (SEO, conversión, automatización) y cuánta implementación hace falta cada mes. Después del diagnóstico gratis te doy la cifra por escrito, antes de que decidas nada.",
  },
  {
    q: "¿Hay permanencia?",
    a: "No. Es un servicio mes a mes y puedes dejarlo cuando quieras. Lo que se ha implementado se queda en tu tienda y es tuyo. Cuando acabamos, si quieres, hay un mantenimiento opcional aparte; no es obligatorio.",
  },
  {
    q: "¿Cuánto tarda en notarse?",
    a: "Depende de la palanca y de tu volumen, y no voy a prometerte una fecha. Un cambio de conversión se puede leer en cuanto hay visitas y pedidos suficientes para comparar; el SEO va más lento porque Google tiene que rastrear y reevaluar las páginas. Por eso cada cambio sale con su punto de partida anotado y cada mes ves qué ha pasado en tus datos.",
  },
  {
    q: "¿Qué necesito darte para empezar?",
    a: "Acceso de administración a la tienda (colaborador en Shopify o usuario en WooCommerce), GA4 y Search Console, y la hoja del proveedor si vamos a tocar el catálogo. Si no tienes analítica bien montada, el primer paso es dejarla fiable. Y una persona de tu lado que confirme los cambios antes de publicarlos; el trabajo lo hago yo.",
  },
  {
    q: "¿En qué plataformas trabajas?",
    a: "Shopify y WooCommerce, sobre la tienda que ya tienes y sin migrar. Si tu tienda está en otra plataforma, lo vemos en el diagnóstico y te digo con sinceridad si encaja.",
  },
  {
    q: "¿Gestionas también campañas de pago?",
    a: "Sí, también llevo campañas de Google Ads y Meta Ads. Si en tu caso tiene sentido, lo vemos en el diagnóstico: primero me aseguro de que la medición y los píxeles sean fiables y de que la tienda convierta ese tráfico, y luego trabajo las campañas.",
  },
  {
    q: "¿En qué se diferencia de la auditoría?",
    a: "La auditoría es un producto cerrado: un documento con todo lo que aplicar en tu tienda y en qué orden, que puedes ejecutar con quien quieras. El crecimiento ecommerce es continuo y lo aplico todo yo: cada mes decido qué toca, lo hago en tu tienda y mido el resultado. Puedes empezar por la auditoría o ir directo al pack.",
  },
  {
    q: "¿Lo implementas tú o solo recomiendas?",
    a: "Lo aplico todo yo, sobre tu tienda: fichas, categorías, tema, configuración, medición y automatizaciones. Tú solo confirmas los cambios antes de publicarlos y recibes cada mes el informe con lo hecho y lo medido.",
  },
]

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/servicios/crecimiento-ecommerce/#service`,
  name: "Crecimiento ecommerce mes a mes",
  description:
    "Servicio continuo para tiendas online que ya facturan en Shopify o WooCommerce: cada mes, análisis de datos, plan priorizado por impacto en ventas, implementación en la tienda de SEO ecommerce, CRO y automatización de catálogo cuando hace falta, medición antes y después e informe mensual. Sobre la plataforma actual, sin migrar y sin permanencia.",
  serviceType: "SEO y CRO ecommerce aplicados en la tienda",
  url: `${SITE_URL}/servicios/crecimiento-ecommerce`,
  provider: { "@id": ORG_ID },
  areaServed: [{ "@type": "Country", name: "España" }],
  audience: { "@type": "BusinessAudience", audienceType: "Tiendas online que ya facturan en Shopify o WooCommerce" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Qué incluye cada mes",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SEO ecommerce",
          description: "Arquitectura de categorías y filtros, fichas de producto con datos estructurados, SEO técnico de la tienda y visibilidad en buscadores de IA.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "CRO y optimización de ventas",
          description: "Medición fiable con GA4 y eventos de compra, localización de fricciones en ficha, carrito y checkout, cambios implementados y medidos, y tests A/B cuando el tráfico lo permite.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Automatización de catálogo y procesos",
          description: "Cuando el cuello de botella es operativo: alta y actualización de productos desde la hoja del proveedor, fotos, stock, atributos y filtros con flujos en n8n.",
        },
      },
    ],
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function CrecimientoEcommercePage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <CrecimientoMui faqs={FAQS} />
      </ThemeRegistry>
    </>
  )
}
