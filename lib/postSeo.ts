// Title y meta description de los artículos del blog, escritos a mano. Por
// defecto el title es el título del post en Contentful más " | SEOscar", y la
// meta es su excerpt: en muchos casos pasaban de 60 caracteres, prometían de
// más o arrastraban la marca antigua. Lo que no esté aquí sigue con lo de
// Contentful.
//
// Los title van sin " | SEOscar": en un artículo la marca resta caracteres a
// la keyword y no aporta.

// h1 (opcional) sustituye el título visible que viene de Contentful: solo para
// erratas o para separar la intención de dos artículos que se pisan.
export const POST_SEO: Record<string, { title?: string; description?: string; h1?: string }> = {
  // Lote de 9 artículos SEO ecommerce (2026-11), servidos desde el repo (lib/localPosts.ts).
  "categorias-ecommerce-seo": { title: "SEO de categorías ecommerce: cómo optimizarlas paso a paso" },
  "checklist-auditoria-seo-ecommerce": { title: "Cómo hacer una auditoría SEO de tu tienda online: checklist" },
  "contenido-duplicado-ecommerce": { title: "Contenido duplicado ecommerce: causas y cómo arreglarlo" },
  "enlazado-interno-ecommerce": { title: "Enlazado interno en ecommerce: categorías, fichas y menús" },
  "google-merchant-center-tienda": { title: "Feed Google Shopping: cómo prepararlo para fichas gratuitas" },
  "keyword-research-tienda-online": { title: "Keyword research para ecommerce: cómo elegir qué posicionar" },
  "link-building-ecommerce": { title: "Link building ecommerce: cómo conseguir enlaces de calidad" },
  "paginacion-seo-ecommerce": { title: "Paginación SEO en ecommerce: scroll infinito y cargar más" },
  "productos-agotados-seo": {
    title: "Productos agotados y SEO: qué hacer con cada ficha y URL",
    description: "Productos agotados y SEO: cuándo mantener la URL, cuándo redirigir con 301, cuándo usar 410 y cómo evitar el soft 404 en tu tienda online, caso a caso.",
  },
  // El title de Contentful tenía 65 caracteres.
  "que-es-un-chatbot": { title: "Qué es un chatbot y cómo funciona, con ejemplos de tiendas" },
  "chatbot-web-tienda": { title: "Chatbot con IA en tu tienda online: cómo integrarlo bien" },
  // Lote SEO técnico (2026-12), servidos desde el repo.
  "core-web-vitals-tienda-online": { title: "Core Web Vitals en tienda online: WooCommerce y Shopify" },
  "canibalizacion-seo-ecommerce": { title: "Canibalización SEO en ecommerce: detectarla y resolverla" },
  "shopify-markets-hreflang": { title: "Shopify Markets y hreflang: tienda en castellano y catalán" },
  // n8n: precio y self-hosted atienden búsquedas distintas. El de precio ya no
  // dice "self-hosted" en el title, y el de self-hosted lleva su keyword.
  "n8n-precio": {
    title: "Cuánto cuesta n8n: precios de la nube y el coste real de uso",
    h1: "¿Cuánto cuesta n8n? Precios de la nube y lo que no sale en la web",
  },
  "n8n-self-hosted-vps": {
    title: "n8n self-hosted: cómo instalarlo en tu servidor con Docker",
    h1: "n8n self-hosted en tu propio servidor: guía con Docker, backups y seguridad",
  },
  "chatbot-whatsapp-gratis": {
    title: "Chatbot de WhatsApp gratis de Meta: qué hace y qué no hace",
    h1: "Chatbot de WhatsApp gratis de Meta: qué hace y dónde te limita",
  },
  "chatgpt-shopping-tienda-online": { title: "ChatGPT Shopping: qué cambia y qué hacer en tu tienda online" },
  "seo-ecommerce": { title: "SEO para ecommerce: guía completa para tiendas que ya venden" },
  "que-es-geo": {
    title: "Qué es GEO (Generative Engine Optimization) y cómo aplicarlo",
    description: "Qué es GEO, en qué se diferencia del SEO y qué hacer para que ChatGPT, Perplexity y Google AI citen tu web. Guía práctica con ejemplos de tiendas reales.",
  },
  "como-aparecer-en-chatgpt": { title: "Cómo aparecer en ChatGPT como empresa: guía práctica 2026" },
  "un-ano-ai-mode-espana": { title: "AI Mode de Google, un año en España: qué cambia en tiendas" },
  "agentic-commerce-tiendas": { title: "Agentic commerce en España: qué es real hoy y qué es humo" },
  "ai-act-chatbot-tienda-online": { title: "Artículo 50 del AI Act: lo que tu chatbot debe cumplir ya" },
  "ai-chatbot-empresa": {
    title: "AI chatbot vs chatbot tradicional: qué cambia de verdad",
    description: "Qué diferencia a un chatbot con IA conectado a tus datos de uno de guiones rígidos: cuándo compensa, qué cuesta mantenerlo y casos en web y WhatsApp.",
  },
  "aplicaciones-ia-corporativas": { title: "Aplicaciones IA corporativas: qué son y cuándo invertir" },
  "arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como-arreglarlo": {
    title: "Arquitectura SEO: cómo arreglar una web que es un laberinto",
    description: "Tu arquitectura web decide qué posiciona y qué queda enterrado. Cómo detectar páginas huérfanas, profundidad excesiva y canibalizaciones en tu auditoría.",
  },
  // Sin el "ROI 6-8 meses" ni las "1000+ facturas/mes" de la meta de Contentful: no están respaldados.
  "automatizacion-facturas-ia": {
    title: "Automatizar facturas con IA: OCR, clasificación y tu ERP",
    description: "Cómo automatizar la gestión de facturas con IA: OCR, clasificación y envío al ERP con un pipeline de n8n, Claude y Supabase, paso a paso.",
  },
  "automatizaciones-black-friday": { title: "Black Friday 2026: 7 automatizaciones para tu tienda online" },
  "automatizaciones-ia-empresas": { title: "Automatizaciones IA en empresas: qué son y cuándo compensan" },
  // Sin el "72 % de conversión" de la meta de Contentful: no está demostrado.
  "chatbot-whatsapp-empresa": {
    title: "Chatbot WhatsApp para empresa: cómo montar uno que venda",
    description: "Guía para montar un chatbot de WhatsApp con IA que cualifique leads 24/7 en tu empresa: stack con n8n y Claude y cómo conectarlo a tu CRM.",
  },
  "chatgpt-ads-espana": { title: "ChatGPT Ads en España: qué es y qué significa para tu tienda" },
  "claude-seo-es-tan-bueno-como-parece-o-nos-va-a-quitar-el-trabajo": {
    title: "Claude para SEO: qué hace bien y dónde todavía no llega",
    description: "¿Sirve Claude para el SEO de verdad? Lo probé: lo que hace bien, dónde falla y por qué no sustituye el criterio de un consultor SEO. Análisis sin humo.",
  },
  "eu-ai-act-empresas": { title: "EU AI Act 2026: qué exige, plazos y cómo afecta a tu empresa" },
  "google-universal-cart-ucp": { title: "Universal Cart de Google: qué es y cómo afecta a tu tienda" },
  "ia-empresas-espana-2026": {
    title: "IA en empresas españolas 2026: datos de adopción por sector",
    description: "Cuántas empresas españolas usan IA en 2026, en qué sectores y qué las frena: datos de McKinsey, Gartner y AMETIC, barreras y lo que cambia el AI Act.",
  },
  "multi-agent-systems": { title: "Multi-agent systems: cuándo necesitas más de un agente IA" },
  "n8n-vs-make-vs-zapier": { title: "n8n vs Make vs Zapier: comparativa honesta de precios 2026" },
  "que-es-rag": { title: "Qué es RAG (Retrieval-Augmented Generation) y para qué sirve" },
  // Títulos de Contentful fuera de 55-60 caracteres (dic-2026).
  "que-es-n8n": { title: "Qué es n8n, cómo funciona y para qué lo usa una empresa" },
  "geo-shopify": { title: "GEO para Shopify: que ChatGPT y la IA encuentren tu catálogo" },
  "verifactu-shopify": { title: "Verifactu en Shopify: qué hace la plataforma y qué te toca" },
  "ficha-de-producto-seo": { title: "Fichas de producto SEO: que posicionen en Google y en la IA" },
  "politica-uso-ia-empresa": { title: "Política de uso de IA en la empresa: ordenarla sin prohibir" },
  "crear-agente-ia": { title: "Crear un agente de IA para tu tienda con n8n: paso a paso" },
  "ia-para-ecommerce": { title: "IA para ecommerce: los usos que ya dan dinero y los que no" },
  "verifactu-woocommerce": { title: "Verifactu en WooCommerce: fechas y qué hacer antes de enero" },
  "n8n-mcp": { title: "n8n y MCP: agentes que usan tus herramientas sin conectores" },
  "obligaciones-digitales-pymes-2027": { title: "Obligaciones digitales 2027 para pymes: IA y facturación" },
}
