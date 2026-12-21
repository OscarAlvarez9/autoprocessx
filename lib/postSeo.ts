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
  "categorias-ecommerce-seo": {
    title: "SEO de categorías ecommerce: cómo optimizarlas paso a paso",
    description: "SEO de categorías en ecommerce: intención de búsqueda, title y H1, dónde va el texto, filtro o subcategoría, enlaces internos y cómo medirlo en Search Console.",
  },
  "checklist-auditoria-seo-ecommerce": {
    title: "Cómo hacer una auditoría SEO de tu tienda online: checklist",
    description: "Cómo hacer una auditoría SEO de una tienda online paso a paso: indexación, categorías, fichas, filtros, duplicados, schema, velocidad, enlaces y Search Console.",
  },
  "contenido-duplicado-ecommerce": {
    title: "Contenido duplicado ecommerce: causas y cómo arreglarlo",
    description: "Contenido duplicado en ecommerce: variantes, filtros y descripciones del fabricante. Cómo detectarlo, cuándo usar canonical o noindex y qué reescribir primero.",
  },
  "enlazado-interno-ecommerce": {
    title: "Enlazado interno en ecommerce: categorías, fichas y menús",
    description: "Enlazado interno ecommerce: cómo usar el menú, las migas de pan, los productos relacionados y el blog para que Google rastree y priorice las páginas que venden.",
  },
  "google-merchant-center-tienda": {
    title: "Feed Google Shopping: cómo prepararlo para fichas gratuitas",
    description: "Cómo preparar el feed de Google Shopping para las fichas gratuitas: qué pide Merchant Center, atributos clave, la conexión con Shopify o WooCommerce y rechazos.",
  },
  "keyword-research-tienda-online": {
    title: "Keyword research para ecommerce: cómo elegir qué posicionar",
    description: "Keyword research ecommerce paso a paso: parte de Search Console, mira la intención, asigna cada palabra clave a una categoría, filtro o ficha y evita duplicar.",
  },
  "link-building-ecommerce": {
    title: "Link building ecommerce: cómo conseguir enlaces de calidad",
    description: "Link building ecommerce sin comprar a ciegas: a qué páginas apuntar, tácticas que funcionan en tiendas online, qué evitar y cómo medir sin prometer posiciones.",
  },
  "paginacion-seo-ecommerce": {
    title: "Paginación SEO en ecommerce: scroll infinito y cargar más",
    description: "Paginación SEO para tiendas online: URLs propias por página, enlaces reales, canonical a sí misma y scroll infinito o cargar más sin ocultar productos a Google.",
  },
  "productos-agotados-seo": {
    title: "Productos agotados y SEO: qué hacer con cada ficha y URL",
    description: "Productos agotados y SEO: cuándo mantener la URL, cuándo redirigir con 301, cuándo usar 410 y cómo evitar el soft 404 en tu tienda, caso a caso y a gran escala.",
  },
  // El title de Contentful tenía 65 caracteres.
  "que-es-un-chatbot": {
    title: "Qué es un chatbot y cómo funciona, con ejemplos de tiendas",
    description: "Qué es un chatbot, cómo funciona por dentro y en qué se diferencia uno de reglas de uno con IA. Seis ejemplos reales de tiendas online y lo que pide hoy la ley.",
  },
  "chatbot-web-tienda": {
    title: "Chatbot con IA en tu tienda online: cómo integrarlo bien",
    description: "Chatbot web con IA en Shopify o WooCommerce: dónde colocarlo, cómo cargarlo en diferido, qué datos debe leer, cuándo pasar a un humano y qué aviso exige la ley.",
  },
  // Lote SEO técnico (2026-12), servidos desde el repo.
  "core-web-vitals-tienda-online": {
    title: "Core Web Vitals en tienda online: WooCommerce y Shopify",
    description: "Core Web Vitals en tu tienda online: qué miden LCP, INP y CLS, por qué PageSpeed te asusta y cómo acelerar WooCommerce y Shopify paso a paso sin buscar el 100.",
  },
  "canibalizacion-seo-ecommerce": {
    title: "Canibalización SEO en ecommerce: detectarla y resolverla",
    description: "Canibalización SEO en tiendas: cómo detectarla en Search Console, cuándo no basta con el canonical y qué hacer con las URL sin indexar en Shopify y WooCommerce.",
  },
  "shopify-markets-hreflang": {
    title: "Shopify Markets y hreflang: tienda en castellano y catalán",
    description: "Shopify Markets y hreflang: cómo publicar tu tienda en castellano y catalán, qué etiquetas genera Shopify, cuándo desactivarlas y cómo se hace con WooCommerce.",
  },
  // n8n: precio y self-hosted atienden búsquedas distintas. El de precio ya no
  // dice "self-hosted" en el title, y el de self-hosted lleva su keyword.
  "n8n-precio": {
    title: "Cuánto cuesta n8n: precios de la nube y el coste real de uso",
    description: "Precio de n8n explicado sin humo: qué es gratis de verdad, cómo cobran los planes Cloud por ejecución (no por tarea) y cuánto cuesta el self-hosted en servidor.",
    h1: "¿Cuánto cuesta n8n? Precios de la nube y lo que no sale en la web",
  },
  "n8n-self-hosted-vps": {
    title: "n8n self-hosted: cómo instalarlo en tu servidor con Docker",
    description: "Guía real para montar n8n con Docker y Postgres en un VPS propio: elección del servidor, docker compose, HTTPS, acceso restringido, backups y cómo actualizarlo.",
    h1: "n8n self-hosted en tu propio servidor: guía con Docker, backups y seguridad",
  },
  "chatbot-whatsapp-gratis": {
    title: "Chatbot de WhatsApp gratis de Meta: qué hace y qué no hace",
    h1: "Chatbot de WhatsApp gratis de Meta: qué hace y dónde te limita",
    description: "Chatbot de WhatsApp gratis: qué puedes montar con la app de WhatsApp Business, qué prohíbe Meta desde enero de 2026 en la API oficial y cuándo compensa pagarla.",
  },
  "chatgpt-shopping-tienda-online": {
    title: "ChatGPT Shopping: qué cambia y qué hacer en tu tienda online",
    description: "ChatGPT Shopping ya recomienda productos y permite comprar sin salir del chat en algunos mercados. Te cuento qué datos lee de tu tienda y qué preparar primero.",
  },
  "seo-ecommerce": {
    title: "SEO para ecommerce: guía completa para tiendas que ya venden",
    description: "SEO para ecommerce contado por quien lo implementa: arquitectura de categorías, fichas de producto, filtros, datos estructurados, migraciones y Search Console.",
  },
  "que-es-geo": {
    title: "Qué es GEO (Generative Engine Optimization) y cómo aplicarlo",
    description: "Qué es GEO (Generative Engine Optimization), en qué se diferencia del SEO y cómo lograr que ChatGPT, Perplexity o Gemini citen tu web: pilares, pasos y plazos.",
  },
  "como-aparecer-en-chatgpt": {
    title: "Cómo aparecer en ChatGPT como empresa: guía práctica 2026",
    description: "Guía para posicionar tu empresa en ChatGPT y otros LLMs: cómo elige a quién recomendar, auditoría de 20 prompts, 5 pilares, schema, llms.txt y plan de 90 días.",
  },
  "un-ano-ai-mode-espana": {
    title: "AI Mode de Google, un año en España: qué cambia en tiendas",
    description: "AI Mode en España cumple un año: qué es, en qué se diferencia de AI Overviews, qué veo en Search Console de tiendas reales y qué cambiar en fichas y categorías.",
  },
  "agentic-commerce-tiendas": {
    title: "Agentic commerce en España: qué es real hoy y qué es humo",
    description: "Agentic commerce para tiendas españolas: qué funciona ya, qué se retiró (Instant Checkout de ChatGPT), qué son ACP, UCP y AP2 y qué preparar en este trimestre.",
  },
  "ai-act-chatbot-tienda-online": {
    title: "Artículo 50 del AI Act: lo que tu chatbot debe cumplir ya",
    description: "AI Act y chatbot: el artículo 50 obliga a avisar de que hablas con una IA desde el 2 de agosto de 2026. Checklist para web y WhatsApp y cómo redactar el aviso.",
  },
  "ai-chatbot-empresa": {
    title: "AI chatbot vs chatbot tradicional: qué cambia de verdad",
    description: "Qué diferencia a un chatbot con IA conectado a tus datos de uno de guiones rígidos: cuándo compensa, cómo se entrena, qué cuesta mantenerlo y casos en WhatsApp.",
  },
  "aplicaciones-ia-corporativas": {
    title: "Aplicaciones IA corporativas: qué son y cuándo invertir",
    description: "Aplicaciones IA corporativas propias, con RAG, agentes y bases vectoriales: en qué se diferencian de un SaaS, su stack técnico, casos reales y cuándo invertir.",
  },
  "arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como-arreglarlo": {
    title: "Arquitectura SEO: cómo arreglar una web que es un laberinto",
    description: "Tu arquitectura web decide qué posiciona y qué queda enterrado. Cómo detectar páginas huérfanas, profundidad excesiva y canibalizaciones al hacer tu auditoría.",
  },
  // Sin el "ROI 6-8 meses" ni las "1000+ facturas/mes" de la meta de Contentful: no están respaldados.
  "automatizacion-facturas-ia": {
    title: "Automatizar facturas con IA: OCR, clasificación y tu ERP",
    description: "Cómo automatizar la gestión de facturas con IA: OCR, clasificación, validación y envío al ERP con un pipeline de n8n, Claude y Supabase, paso a paso y trazable.",
  },
  "automatizaciones-black-friday": {
    title: "Black Friday 2026: 7 automatizaciones para tu tienda online",
    description: "Shopify Black Friday 2026: siete automatizaciones (stock, carrito abandonado, soporte, alertas, post-compra e informe diario) para dejar activas ya en octubre.",
  },
  "automatizaciones-ia-empresas": {
    title: "Automatizaciones IA en empresas: qué son y cuándo compensan",
    description: "Automatizaciones con IA para empresas: RPA frente a IA, 7 procesos para empezar, stack con n8n y Claude, costes por tamaño y cuándo uno propio supera a un SaaS.",
  },
  // Sin el "72 % de conversión" de la meta de Contentful: no está demostrado.
  "chatbot-whatsapp-empresa": {
    title: "Chatbot WhatsApp para empresa: cómo montar uno que venda",
    description: "Guía para montar un chatbot de WhatsApp con IA que cualifique leads 24/7 en tu empresa: coste de la API, stack con n8n, Claude y 360dialog y cómo medir ventas.",
  },
  "chatgpt-ads-espana": {
    title: "ChatGPT Ads en España: qué es y qué significa para tu tienda",
    description: "ChatGPT Ads en España: qué se ha lanzado, quién ve los anuncios, por qué no sustituyen al GEO y cuándo tiene sentido probarlos en tu tienda online y qué medir.",
  },
  "claude-seo-es-tan-bueno-como-parece-o-nos-va-a-quitar-el-trabajo": {
    title: "Claude para SEO: qué hace bien y dónde todavía no llega",
    description: "¿Sirve Claude para el SEO de verdad? Lo probé: lo que hace bien, dónde falla y por qué no sustituye el criterio de un consultor SEO. Mi análisis y mi veredicto.",
  },
  "eu-ai-act-empresas": {
    title: "EU AI Act 2026: qué exige, plazos y cómo afecta a tu empresa",
    description: "Guía práctica del EU AI Act para empresas: niveles de riesgo, obligaciones, prohibiciones y multas de hasta el 7% de la facturación. Checklist de cumplimiento.",
  },
  "google-universal-cart-ucp": { title: "Universal Cart de Google: qué es y cómo afecta a tu tienda" },
  "ia-empresas-espana-2026": {
    title: "IA en empresas españolas 2026: datos de adopción por sector",
    description: "Cuántas empresas españolas usan IA en 2026, en qué sectores y para qué: datos de McKinsey, Gartner y AMETIC, barreras que la frenan y qué cambia con el AI Act.",
  },
  "multi-agent-systems": {
    title: "Multi-agent systems: cuándo necesitas más de un agente IA",
    description: "Cuándo un sistema multiagente aporta valor real frente a un solo agente de IA: patrones, el stack con LangGraph y n8n con MCP, y el caso real de Pelican Catchy.",
  },
  "n8n-vs-make-vs-zapier": {
    title: "n8n vs Make vs Zapier: comparativa honesta de precios 2026",
    description: "Comparativa real n8n vs Make vs Zapier 2026: costes con 1.000 y 10.000 ejecuciones al mes, privacidad GDPR, curva de aprendizaje. Veredicto por tipo de empresa.",
  },
  "que-es-rag": {
    title: "Qué es RAG (Retrieval-Augmented Generation) y para qué sirve",
    description: "Qué es RAG: la arquitectura que une búsqueda vectorial y generación para que un LLM responda con tus propios datos sin alucinar. Guía técnica con casos reales.",
  },
  // Títulos de Contentful fuera de 55-60 caracteres (dic-2026).
  "que-es-n8n": {
    title: "Qué es n8n, cómo funciona y para qué lo usa una empresa",
    description: "Qué es n8n, cómo funciona y para qué lo usa de verdad una tienda online: ejemplos reales de automatización, precio en cloud o servidor propio y cuándo evitarlo.",
  },
  "geo-shopify": {
    title: "GEO para Shopify: que ChatGPT y la IA encuentren tu catálogo",
    description: "GEO en Shopify: cómo preparar el catálogo, atributos, políticas y reseñas para que ChatGPT, Gemini y Copilot recomienden tus productos y cómo medir si funciona.",
  },
  "verifactu-shopify": { title: "Verifactu en Shopify: qué hace la plataforma y qué te toca" },
  "ficha-de-producto-seo": {
    title: "Fichas de producto SEO: que posicionen en Google y en la IA",
    description: "Ficha de producto optimizada para Google y para la IA: plantilla con título, atributos, descripción única y datos estructurados Product y Offer, con un ejemplo.",
  },
  "politica-uso-ia-empresa": { title: "Política de uso de IA en la empresa: ordenarla sin prohibir" },
  "crear-agente-ia": {
    title: "Crear un agente de IA para tu tienda con n8n: paso a paso",
    description: "Crear un agente IA para tu tienda online con n8n, paso a paso: disparador, modelo, prompt de sistema, herramientas, memoria, aprobación humana y cómo probarlo.",
  },
  "ia-para-ecommerce": {
    title: "IA para ecommerce: los usos que ya dan dinero y los que no",
    description: "IA para ecommerce sin humo: qué usos ya ahorran horas y venden hoy, cuáles funcionan solo con condiciones y cuáles siguen verdes en España, y cómo priorizarlos.",
  },
  "verifactu-woocommerce": {
    title: "Verifactu en WooCommerce: fechas y qué hacer antes de enero",
    description: "Verifactu en WooCommerce: el RD-ley 15/2025 retrasa la obligación al 1 de enero de 2027 para sociedades y al 1 de julio de 2027 para autónomos. Qué hacer antes.",
  },
  "n8n-mcp": {
    title: "n8n y MCP: agentes que usan tus herramientas sin conectores",
    description: "n8n MCP explicado para ecommerce: cómo conectar tus agentes de IA a Shopify, Notion o tu CRM sin programar conectores, con permisos mínimos y aprobación humana.",
  },
  "obligaciones-digitales-pymes-2027": {
    title: "Obligaciones digitales 2027 para pymes: IA y facturación",
    description: "Obligaciones de IA y Verifactu para empresas en 2027, en un calendario: qué ya es exigible del AI Act, qué llega en enero y en julio y un checklist trimestral.",
  },
  // Sin title propio: solo la meta description (159-160 caracteres, dic-2026).
  "navegacion-facetada-seo": { description: "Navegación facetada SEO: te cuento qué filtros indexar, cuáles bloquear y cuándo usar noindex, canonical o robots.txt, con un caso real de 180.000 URLs a 9.000." },
  "feed-producto-ia": { description: "El feed de producto es el canal por el que los agentes de IA leen tu catálogo: qué campos necesitan (stock, precio final, envío) y qué atributos puedes añadir." },
  "shopify-vs-woocommerce-seo": { description: "Shopify versus WooCommerce para SEO: comparativa honesta con hallazgos reales de auditorías sobre URL duplicadas, velocidad, blog, feeds y coste, y cuál elegir." },
  "que-es-un-agente-ia": { description: "Qué es un agente IA, en qué se diferencia de un chatbot y de una automatización, qué piezas lo forman y los 5 casos que hoy tienen sentido en una tienda online." },
  "ia-ecommerce-resumen-2026": { description: "IA ecommerce 2026: repaso de AI Mode en España, el checkout y los anuncios de ChatGPT, el cierre de WhatsApp a los chatbots, el AI Act y lo que espero de 2027." },
  "datos-estructurados-ecommerce": { description: "Datos estructurados ecommerce sin humo: qué schema necesita tu tienda, errores típicos de Shopify y WooCommerce y cómo validarlo con una rutina de cinco pasos." },
  "aparecer-ai-mode-tienda": { description: "AI Mode de Google y tu tienda online: qué dice la documentación oficial sobre cómo elige las fuentes, qué contenido cita en búsquedas de compra y qué preparar." },
}
