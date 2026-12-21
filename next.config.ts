import type { NextConfig } from "next";
import retired from "./lib/blog-retired.json";
import { CATEGORY_ALIASES } from "./lib/blogCategories";

const nextConfig: NextConfig = {
  experimental: {
    // Dos layouts raíz (castellano y catalán): el 404 de URLs que no existen
    // sale de app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: {
    // Estaba en unoptimized: true, y eso anulaba next/image por completo: se
    // servía el PNG original (hasta 3 MB) para pintarlo a 660 px. La home
    // llegaba a 19 MB solo de imágenes. Con la optimización activa, Next
    // sirve AVIF o WebP al tamaño que toca según el viewport.
    // Las portadas del blog viven en Contentful. Con la optimización activa,
    // Next rechaza (400) cualquier dominio externo que no esté autorizado
    // aquí, así que sin esto las portadas desaparecen.
    remotePatterns: [
      { protocol: "https", hostname: "images.ctfassets.net" },
      { protocol: "https", hostname: "assets.ctfassets.net" },
      { protocol: "https", hostname: "videos.ctfassets.net" },
      { protocol: "https", hostname: "downloads.ctfassets.net" },
    ],
    formats: ["image/avif", "image/webp"],
    // Las fotos de marca se pintan a 530 px y las de sección a 662 px; el
    // resto son artefactos pequeños. No hace falta generar tamaños enormes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 540, 720],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
  async headers() {
    return [
      {
        // Frames de animación — nunca cambian, cache 1 año immutable.
        // Visita 2+ = 0 requests de red (servido desde caché del navegador).
        source: "/assets/:dir(robot_frames|robot_frames_sm|automation_frames|automation_frames_sm|chatbot_frames|chatbot_frames_sm|aplicaciones_frames|aplicaciones_frames_sm)/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Otros assets estáticos — cache 30 días con revalidate
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    // Host del dominio de marca antiguo (AutoProcessX). Se resuelve a 301 solo
    // cuando autoprocessx.com esté adjunto al proyecto Vercel nuevo.
    const apxHost = [{ type: "host" as const, value: "(www\\.)?autoprocessx\\.com" }];
    return [
      // 1) Canónico: apex seoscar.com → www (Vercel también lo gestiona).
      {
        source: "/:path*",
        has: [{ type: "host", value: "seoscar.com" }],
        destination: "https://www.seoscar.com/:path*",
        permanent: true,
      },

      // 2) autoprocessx.com → seoscar.com. ESPECÍFICAS PRIMERO, catch-all al
      //    final (el orden importa: la primera regla que casa gana).
      //    Posts migrados: deben existir en Contentful ANTES del corte, o el
      //    301 aterriza en 404. Ver /docs/migracion/README.md.
      { source: "/blog/que-es-geo", has: apxHost, destination: "https://www.seoscar.com/blog/que-es-geo", permanent: true },
      { source: "/blog/que-es-rag", has: apxHost, destination: "https://www.seoscar.com/blog/que-es-rag", permanent: true },
      // TODO (del export de GSC de autoprocessx.com, aún pendiente): añadir aquí
      //   páginas de chatbot/agente     → https://www.seoscar.com/servicios/agente-ventas-ia
      //   páginas de automatización/n8n → https://www.seoscar.com/servicios/automatizaciones
      //   páginas de rag/plataformas    → https://www.seoscar.com/servicios/a-medida
      //   resto de blog sin equivalente → https://www.seoscar.com/blog (lista explícita)
      //   páginas compartidas que existan en APX (/contacto, /sobre-nosotros…) a su ruta.
      //   Todas ANTES del catch-all siguiente.
      { source: "/:path*", has: apxHost, destination: "https://www.seoscar.com/", permanent: true },

      // 3) seoscar.com viejo (agencia SEO) → nuevo (ecommerce), mismo dominio,
      //    sin condición de host. Evita 404 de lo ya indexado.
      // El caso se renombró de Business Suite IA a SEOscar OS. La URL vieja
      // estaba indexada, así que va con 301 en vez de romperse.
      { source: "/casos-de-exito/business-suite-ia-plataforma-corporativa", destination: "/casos-de-exito/seoscar-os-plataforma-propia", permanent: true },
      { source: "/servicios/ai-chatbot", destination: "/servicios/agente-ventas-ia", permanent: true },
      { source: "/servicios/seo-geo", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/servicios/aplicaciones-ia", destination: "/servicios/a-medida", permanent: true },
      { source: "/servicios", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      // Magento deja de ser un servicio propio (dic-2026): la auditoría sirve para cualquier plataforma.
      { source: "/agencia-magento", destination: "/servicios/auditoria-seo-geo", permanent: true },
      { source: "/ca/agencia-magento", destination: "/ca/servicios/auditoria-seo-geo", permanent: true },
      { source: "/servicios/seo", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/servicios/seo-local", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/servicios/posicionamiento-ia", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/servicios/linkbuilding", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/servicios/automatizacion", destination: "/servicios/automatizaciones", permanent: true },
      { source: "/proyectos", destination: "/casos-de-exito", permanent: true },
      { source: "/proyectos/bebubbleibiza", destination: "/casos-de-exito", permanent: true },
      { source: "/pricing", destination: "/diagnostico", permanent: true },
      { source: "/terminos", destination: "/aviso-legal", permanent: true },
      // Producto/plataforma del seoscar viejo: sin equivalente directo, la página
      // de tecnología es lo más afín.
      { source: "/plataforma", destination: "/metodo", permanent: true },
      { source: "/roadmap", destination: "/metodo", permanent: true },
      // /tecnologia y /contacto eran páginas de AutoProcessX con el diseño y el
      // menú antiguos. Sin tráfico en GSC (90 días hasta el 14-oct-2026: 1
      // impresión y 0 clics entre las dos), así que se borraron y redirigen a
      // su equivalente en la web nueva.
      // El cliente es Dimonte Homelift (dimontehomelift.com); el caso salió
      // publicado como "Diomento".
      { source: "/casos-de-exito/diomento-homelift", destination: "/casos-de-exito/dimonte-homelift", permanent: true },
      { source: "/tecnologia", destination: "/metodo", permanent: true },
      { source: "/contacto", destination: "/diagnostico", permanent: true },

      // Web antigua de seoscar.com (Framer). URLs con clics o impresiones en GSC
      // (ago-2025 a dic-2026) que daban 404. Solo se redirige lo que tiene un
      // equivalente real; lo que no lo tiene sigue en 404 a propósito (ver lista
      // al final del bloque). Las rutas con acento van codificadas (%XX).
      { source: "/contacta", destination: "/diagnostico", permanent: true },
      { source: "/sobre-m%C3%AD", destination: "/sobre-nosotros", permanent: true },
      { source: "/sobre-mi", destination: "/sobre-nosotros", permanent: true },
      { source: "/all-post", destination: "/blog", permanent: true },
      { source: "/category", destination: "/blog", permanent: true },
      { source: "/estrategias-seo", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/servicios/cro", destination: "/servicios/crecimiento-ecommerce", permanent: true },
      { source: "/blog/que-es-seoscar", destination: "/sobre-nosotros", permanent: true },
      { source: "/blog/c%C3%B3mo-implementar-datos-estructurados-\\(schema-markup\\)-en-tu-web", destination: "/blog/datos-estructurados-ecommerce", permanent: true },
      { source: "/blog/geo-2026-por-que-el-seo-de-siempre-se-te-va-a-quedar-corto-y-que-hacer-a", destination: "/blog/que-es-geo", permanent: true },
      { source: "/blog/como-crear-un-agente-ia-que-realmente-trabaje-en-2026", destination: "/blog/crear-agente-ia", permanent: true },
      // Sin equivalente, se quedan en 404: /servicios/webs-express, y los posts
      // antiguos sobre penalizaciones, tendencias SEO 2025, Google Analytics,
      // SEO móvil, empezar un blog, SEO en WordPress y "seo-2026-guia-...".

      // Posts retirados y categorías antiguas del blog: la lista vive en lib/blog-retired.json
      // (el blog y el sitemap usan la misma para excluirlos).
      ...Object.entries(retired.posts).map(([from, to]) => (
        { source: `/blog/${from}`, destination: `/blog/${to}`, permanent: true }
      )),
      ...Object.entries(retired.pages).map(([from, to]) => (
        { source: `/blog/${from}`, destination: to, permanent: true }
      )),
      // Se generan desde lib/blogCategories.ts: cada alias que el código sabe
      // resolver tiene aquí su 301, sin listas paralelas que desincronizar.
      ...Object.entries(CATEGORY_ALIASES).map(([from, to]) => (
        { source: `/blog/categoria/${from}`, destination: `/blog/categoria/${to}`, permanent: true }
      )),

      // Blog antiguo de Framer: LISTA EXPLÍCITA al listado. NUNCA un catch-all
      // /blog/:slug* (mataría los /blog/<slug> nuevos de Contentful). Next casa
      // el pathname CODIFICADO: los acentos van en %XX (verificado con curl; la
      // forma unicode no casa). Lista parcial; completar con el export de GSC.
      { source: "/blog/3MJucQsILqVS74NhRwmaBE", destination: "/blog", permanent: true },
      { source: "/blog/chatgpt-claude-gemini-o-perplexity-cual-elegir-segun-lo-que-necesites", destination: "/blog", permanent: true },
      { source: "/blog/como-implementar-mcp-con-claude-code-para-automatizacion-de-auditorias-en", destination: "/blog", permanent: true },
      // Artículo genérico "qué es el SEO" (3.471 impresiones, posición 55-90, 0
      // clics): se manda a la guía de SEO real en vez de al listado, que Google
      // trata como un 404.
      { source: "/blog/que-es-es-seo-y-como-funciona", destination: "/blog/seo-ecommerce", permanent: true },
      { source: "/blog/c%C3%B3mo-optimizar-tu-sitio-para-google-discover", destination: "/blog", permanent: true },
      { source: "/blog/t%C3%A9cnicas-avanzadas-de-seo-sem%C3%A1ntico-y-topic-clustering", destination: "/blog", permanent: true },
      { source: "/blog/seo-internacional-avanzado-hreflang-y-geolocalizaci%C3%B3n", destination: "/blog", permanent: true },
      // Verificados en GSC el 2026-07-17 (impresiones últimos 90 días, daban 404).
      // REGLA: antes de añadir aquí un redirect sacado de GSC, comprobar que el
      // slug no existe ni va a existir como post real — si se republica contenido
      // con el mismo slug, la URL resolviendo 200 vale más que cualquier redirect,
      // y este redirect taparía la página (quitar la línea al publicar). Candidatos
      // a republicar: claude-seo-... y arquitectura-seo-... (ver plan 17-jul).
      { source: "/blog/3modzTbvbJX01DNniPS16p", destination: "/blog", permanent: true },
      // OJO: /blog/claude-seo-es-tan-bueno... NO se redirige: el post se republicó
      // en Contentful con el MISMO slug y un redirect aquí lo secuestraría (308 al
      // listado). Regla general: antes de añadir un redirect de blog, comprobar que
      // el slug no existe (ni va a existir) como post real.
      { source: "/blog/arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como", destination: "/blog/arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como-arreglarlo", permanent: true },
      { source: "/blog/google-maps-no-es-un-desierto-por-que-tu-web-es-el-mando-a-distancia-de-tu", destination: "/blog", permanent: true },
      { source: "/blog/yoast-seo-por-que-obsesionarte-con-el-semaforo-verde-te-esta-haciendo-perder-dinero", destination: "/blog", permanent: true },
      // Post antiguo sobre Make: el n8n-vs-make-vs-zapier publicado es su equivalente
      // directo (antes apuntaba a un slug que no existía y acababa en 404).
      { source: "/blog/automatiza-o-muere-como-conectar-tus-formularios-a-make-para-no-perder-ni-un", destination: "/blog/n8n-vs-make-vs-zapier", permanent: true },
    ];
  },
};

export default nextConfig;
