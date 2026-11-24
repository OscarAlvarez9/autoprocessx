---
slug: checklist-auditoria-seo-ecommerce
fecha: 2026-11-23
titulo: Checklist de auditoría SEO para tiendas online: cómo hacerla paso a paso
seoTitle: Cómo hacer una auditoría SEO de tu tienda online: checklist
metadescripcion: Cómo hacer una auditoría SEO de una tienda online paso a paso: indexación, categorías, fichas, filtros, schema, velocidad y Search Console.
keyword: cómo hacer una auditoría SEO
secundarias: [auditoría SEO qué es, herramientas auditoría SEO, checklist auditoría SEO, auditoría SEO ecommerce]
imageScene: A dark wooden desk under warm dim light with a printed checklist on paper, several items ticked by hand, a sketched tree diagram of boxes and arrows beside it, a pencil, a magnifying glass and a cup of coffee, no people, no screens, no logos.
---

Para saber cómo hacer una auditoría SEO de una tienda online necesitas revisar nueve bloques en orden: indexación y rastreo, arquitectura de categorías, fichas de producto, filtros, contenido duplicado, datos estructurados, rendimiento, enlazado interno y medición. Con Search Console, un rastreador como Screaming Frog, PageSpeed Insights y la prueba de resultados enriquecidos de Google tienes casi todo lo necesario. Abajo tienes el checklist completo y qué mirar en cada punto.

Es el orden que sigo cuando audito una tienda que ya vende. El error habitual es empezar por el final: cambiar títulos o escribir textos antes de saber si Google indexa las páginas correctas.

En una tienda online cada hallazgo tiene una consecuencia comercial, así que este checklist responde a una pregunta concreta: qué está frenando a las páginas que venden.

## Auditoría SEO: qué es y qué no es en una tienda online

Una auditoría SEO es una revisión sistemática de cómo un buscador rastrea, entiende e indexa tu web, y de qué páginas reciben tráfico con intención de compra. En un ecommerce el foco está en las plantillas (categoría, ficha, filtro, paginación), porque un fallo en una plantilla se repite en cientos o miles de URLs a la vez.

Lo que no es: un informe automático con puntuaciones de colores. Eso detecta síntomas, pero no te dice qué arreglar primero. Una buena auditoría SEO ecommerce termina en una lista corta y priorizada, no en un PDF que nadie abre.

Si quieres el contexto general de cómo funciona el posicionamiento de una tienda antes de auditarla, lo explico en la guía de [SEO para ecommerce](/blog/seo-ecommerce). Aquí voy directamente al cómo.

## Herramientas de auditoría SEO que necesitas

No hace falta una colección de herramientas de pago para hacer una auditoría útil. Con estas cinco cubres casi todo:

- **Google Search Console**: la única fuente que te dice qué ha indexado Google, qué ha excluido y por qué, y con qué consultas apareces.
- **Screaming Frog SEO Spider**: un rastreador que recorre tu tienda como un buscador y devuelve cada URL con su código de respuesta, title, H1, canonical, meta robots y enlaces internos. La versión gratuita tiene un límite de URLs; en un catálogo grande necesitas la licencia.
- **PageSpeed Insights**: mide el rendimiento de una URL con datos de laboratorio y, si hay suficiente tráfico, con datos reales de usuarios (los de Chrome). Úsalo por plantilla: una home, una categoría, una ficha.
- **Prueba de resultados enriquecidos de Google** (Rich Results Test): valida si el marcado Product, Offer o BreadcrumbList de una página es correcto y apto para resultados enriquecidos.
- **GA4 (Google Analytics 4)**: para cruzar el SEO con ingresos. Sin el dato de ventas por página de destino, priorizas a ciegas.

Cada plataforma tiene sus particularidades técnicas; las comparo en [Shopify vs WooCommerce para SEO](/blog/shopify-vs-woocommerce-seo).

## Cómo hacer una auditoría SEO de una tienda: el checklist completo

Esta tabla resume el checklist auditoría SEO que uso. Cada fila es un bloque, con lo que reviso y la herramienta principal. Los apartados siguientes explican qué buscar en cada uno.

| Bloque | Qué reviso | Herramienta principal |
|---|---|---|
| Indexación y rastreo | Páginas excluidas y motivo, robots.txt, sitemaps, códigos 4xx y 5xx, URLs rastreadas por tipo | Search Console, Screaming Frog |
| Arquitectura y categorías | Profundidad de clics, categorías con demanda sin página, categorías vacías | Screaming Frog, Search Console |
| Fichas de producto | Descripciones duplicadas del fabricante, títulos, agotados y descatalogados | Screaming Frog |
| Facetas y filtros | URLs con parámetros indexadas o rastreadas en masa | Search Console, Screaming Frog |
| Contenido duplicado | Canonicals, variantes, rutas duplicadas, paginación | Screaming Frog |
| Datos estructurados | Product, Offer, BreadcrumbList, coherencia precio y stock | Rich Results Test, Search Console |
| Rendimiento | Core Web Vitals por plantilla | PageSpeed Insights, Search Console |
| Enlazado interno | Páginas huérfanas, enlaces a categorías clave, migas de pan | Screaming Frog |
| Medición | Segmentación por tipo de página, ingresos por URL de entrada | Search Console, GA4 |

### Indexación y rastreo

Empieza siempre por aquí. Abre el informe de indexación de páginas en Search Console y mira los motivos de exclusión. En tiendas online los que más pistas dan son «Rastreada: actualmente sin indexar», «Descubierta: actualmente sin indexar», «Duplicada: Google ha elegido una versión canónica diferente a la del usuario» y «Soft 404».

Después rastrea la tienda completa y compara. Me interesan cuatro cosas:

- **Qué devuelve error**: fichas en 404, cadenas de redirecciones y errores 5xx en momentos de carga.
- **Qué bloquea el robots.txt**: que no impida rastrear CSS, JavaScript o categorías por accidente.
- **Qué hay en los sitemaps**: solo URLs que devuelven 200, son canónicas e indexables. Un sitemap lleno de redirecciones o de URLs con noindex confunde.
- **En qué gasta Google el rastreo**: en las estadísticas de rastreo de Search Console ves qué tipo de URLs pide. Si la mayoría son parámetros, el problema está en los filtros.

### Arquitectura y categorías

Las categorías son las páginas que captan búsquedas de volumen medio y alto, así que son las primeras que reviso después de la indexación. Compruebo que ningún producto esté a más de tres o cuatro clics de la home, que no haya categorías vacías o con dos productos indexadas, y sobre todo que las búsquedas con demanda real tengan una categoría propia.

Para lo último exporto las consultas de Search Console y las cruzo con el árbol de categorías. Si la gente busca «zapatillas trail impermeables» y en tu tienda eso solo existe como filtro, hay una página que falta. Cómo diseñar ese árbol lo explico en el artículo sobre [arquitectura web](/blog/arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como-arreglarlo), y cómo optimizar cada página en [SEO de categorías en ecommerce](/blog/categorias-ecommerce-seo).

### Fichas de producto

En las fichas busco patrones, no casos sueltos: títulos y descripciones duplicados, fichas con muy poco texto y descripciones copiadas del fabricante, repetidas en todas las tiendas que venden lo mismo.

Aquí reviso también qué pasa con los productos sin stock: si se borran, si se quedan en 404, si redirigen todos a la home. Es uno de los puntos donde más tráfico se pierde sin que nadie lo vea. Lo trato a fondo en [qué hacer con los productos agotados](/blog/productos-agotados-seo) y en la guía de [ficha de producto SEO](/blog/ficha-de-producto-seo).

### Facetas y filtros

La navegación facetada (los filtros de talla, color, precio, marca) puede generar miles de combinaciones de URL. En la auditoría compruebo cuántas de esas URLs están indexadas, cuántas rastrea Google y si alguna tiene demanda propia que justifique convertirla en categoría.

Una forma rápida: filtra en Search Console las URLs que contienen «?» y cuenta en el rastreo cuántas URLs con parámetros aparecen. El tratamiento completo (noindex, canonical, robots.txt y cuándo usar cada uno) está en [navegación facetada y SEO](/blog/navegacion-facetada-seo).

### Contenido duplicado

En ecommerce el duplicado casi nunca es plagio: es la plataforma generando varias URLs para la misma página. Los casos que más veo:

- Fichas accesibles desde varias rutas (con y sin la categoría en la URL).
- Variantes de color o talla con URL propia y el mismo texto.
- Parámetros de ordenación y de seguimiento indexados.
- Versiones con y sin barra final, o con mayúsculas y minúsculas.

Para cada grupo reviso hacia dónde apunta el canonical (la etiqueta que indica cuál es la versión principal de una página) y si Google lo respeta. Si en Search Console ves que Google elige otra canónica distinta a la tuya, hay señales contradictorias. Lo desarrollo en [contenido duplicado en ecommerce](/blog/contenido-duplicado-ecommerce), y la paginación de categorías en [paginación SEO](/blog/paginacion-seo-ecommerce).

### Datos estructurados

Paso una muestra de fichas y categorías por la prueba de resultados enriquecidos y reviso el informe de fragmentos de producto en Search Console. Lo mínimo: Product con nombre, imagen, marca e identificador; Offer con precio, moneda y disponibilidad; y BreadcrumbList en todo el árbol.

El fallo más frecuente no es un error de sintaxis: es que el precio o la disponibilidad del marcado no coinciden con lo que se ve en pantalla, normalmente después de un cambio de tema o de plugin. Tienes la lista completa en [datos estructurados para ecommerce](/blog/datos-estructurados-ecommerce).

## Rendimiento y Core Web Vitals: mide por plantilla

Las Core Web Vitals son las tres métricas de experiencia que Google usa como señal: LCP (Largest Contentful Paint, cuánto tarda en pintarse el elemento principal), INP (Interaction to Next Paint, cuánto tarda la página en responder a una interacción) y CLS (Cumulative Layout Shift, cuánto se mueve el contenido mientras carga). Google considera buenos valores un LCP de hasta 2,5 segundos, un INP de hasta 200 milisegundos y un CLS de hasta 0,1.

En una tienda no tiene sentido medir URL por URL. Mido por plantilla: home, categoría, ficha y carrito. El informe de Core Web Vitals de Search Console ya agrupa URLs similares, y PageSpeed Insights te dice qué hay detrás de cada grupo.

En categorías el problema suele ser el peso de las imágenes de la parrilla; en fichas, las galerías y las apps o plugins que cargan scripts en todas las páginas aunque solo se usen en una.

## Enlazado interno: que la autoridad llegue a las páginas que venden

El enlazado interno decide qué páginas considera importantes un buscador dentro de tu tienda. En la auditoría saco del rastreo tres listas:

1. **Páginas huérfanas**: URLs que están en el sitemap o reciben tráfico pero no tienen ningún enlace interno. Típico de fichas que se quitaron del menú y siguen vivas.
2. **Categorías clave con pocos enlaces entrantes**: si tu categoría que más factura solo recibe enlaces desde el menú, le falta apoyo desde categorías hermanas, fichas y contenidos.
3. **Enlaces a URLs que no deberían recibirlos**: enlaces internos hacia redirecciones, 404 o URLs de filtros que tienes en noindex.

Las migas de pan (breadcrumbs) entran aquí también: deben existir en fichas y categorías, ser enlaces reales en el HTML y reflejar la jerarquía. Cómo planificar todo esto lo explico en [enlazado interno para ecommerce](/blog/enlazado-interno-ecommerce).

## Medición en Search Console y GA4: el bloque que cierra la auditoría

Una auditoría sin datos de negocio se queda en lista técnica. Este bloque te da el punto de partida para medir después.

En Search Console separo el rendimiento por tipo de página (categorías, fichas, blog) usando filtros de URL, y separo también las consultas de marca de las genéricas. En GA4 miro ingresos por página de destino del canal orgánico. Con esas dos vistas puedo responder qué páginas traen tráfico que compra y cuáles traen visitas que no convierten.

Con eso priorizo. Cada hallazgo de los bloques anteriores recibe dos notas: impacto estimado sobre páginas que facturan y esfuerzo de implementación. Mucho impacto y poco esfuerzo va primero; lo que no toca páginas con tráfico o ventas puede esperar.

## Qué haría yo en tu tienda

Si mañana tuviera que auditar tu tienda, este sería el orden:

1. **Indexación primero**: cruzar el informe de indexación de Search Console con un rastreo completo para ver qué está indexado que no debería y qué falta que sí debería estar.
2. **Categorías y filtros**: cruzar las consultas reales con el árbol de categorías y medir cuántas URLs de filtros está rastreando Google.
3. **Plantillas de ficha y categoría**: revisar duplicados, datos estructurados y rendimiento por plantilla, no por URL.
4. **Priorización con ingresos**: ordenar los hallazgos según su impacto en las páginas que ya facturan, con GA4 delante.
5. **Implementación y seguimiento**: aplicar los cambios en tu plataforma y medir el antes y el después en Search Console.

Puedes hacerlo tú con este checklist. Si prefieres que lo haga yo, en la [auditoría SEO y GEO](/servicios/auditoria-seo-geo) analizo la tienda con tus datos y además implemento los cambios. Y si quieres empezar por una primera lectura, el [diagnóstico gratuito](/diagnostico) te da en 24 a 48 horas los puntos más urgentes.

## Preguntas frecuentes

### ¿Qué es una auditoría SEO y qué incluye en un ecommerce?

Una auditoría SEO es una revisión de cómo los buscadores rastrean, entienden e indexan tu web y de qué páginas generan tráfico útil. En un ecommerce incluye indexación, arquitectura de categorías, fichas, filtros, contenido duplicado, datos estructurados, rendimiento, enlazado interno y medición. El resultado debería ser una lista priorizada de acciones, no solo un informe de errores.

### ¿Qué herramientas de auditoría SEO necesito como mínimo?

Con Google Search Console, un rastreador como Screaming Frog, PageSpeed Insights y la prueba de resultados enriquecidos de Google cubres la mayor parte del trabajo técnico. Añade GA4 para saber qué páginas generan ingresos. Las herramientas de pago con puntuaciones automáticas ayudan a detectar síntomas, pero no sustituyen el análisis.

### ¿Cada cuánto debo hacer una auditoría SEO de mi tienda?

Una auditoría completa tiene sentido como punto de partida y después de cambios grandes: migración, cambio de tema o rediseño del menú. Entre medias basta con revisar cada mes la indexación, el rendimiento por tipo de página y los errores de datos estructurados.

### ¿Puedo hacer una auditoría SEO ecommerce yo mismo?

Sí, y este checklist está pensado para eso. La parte que más cuesta no es encontrar los problemas, sino decidir cuáles importan y cómo arreglarlos sin romper nada en la plataforma. Si te atascas en la priorización o en la implementación, es cuando tiene sentido pedir ayuda.

### ¿Por qué tengo muchas páginas en «Rastreada: actualmente sin indexar»?

En tiendas online suele deberse a URLs de filtros, fichas con contenido casi idéntico o páginas con poco valor propio. Google las ha visitado y ha decidido no indexarlas. Revisa qué tipo de URLs aparecen en ese listado: si son filtros, el problema está en la navegación facetada; si son fichas, en el contenido duplicado.
