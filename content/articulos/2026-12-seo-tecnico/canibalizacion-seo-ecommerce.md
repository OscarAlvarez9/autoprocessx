---
slug: canibalizacion-seo-ecommerce
fecha: 2026-12-21
titulo: Canibalización SEO en tiendas online: cuando tus páginas compiten entre sí y Google deja otras sin indexar
seoTitle: Canibalización SEO en ecommerce: detectarla y resolverla
metadescripcion: Canibalización SEO en tiendas online: cómo detectarla en Search Console, cuándo no sirve el canonical y qué hacer con las páginas rastreadas sin indexar.
keyword: canibalización seo
secundarias: [shopify canonical, shopify sitemap, shopify robots txt, shopify url, rastreada actualmente sin indexar, descubierta actualmente sin indexar]
imageScene: A dark wooden desk in warm dim light with a paper sheet showing a single hand-drawn empty slot and two index cards pushing into it from opposite sides, a small brass magnifying glass, a paper clip and a pencil, no people, no screens, no logos.
---

La canibalización SEO aparece cuando dos o más URLs de tu propia tienda, con contenido distinto, compiten por la misma búsqueda y ninguna termina de posicionar. En ecommerce casi siempre es una categoría contra una ficha, una categoría contra un artículo del blog o dos categorías que se pisan. No se arregla con un canonical, porque no son páginas duplicadas: se arregla decidiendo qué URL atiende cada intención y haciendo que el resto de la tienda lo confirme.

Tiene un primo cercano que sale en el mismo informe de Search Console: las páginas que Google conoce pero no indexa. «Rastreada: actualmente sin indexar» y «Descubierta: actualmente sin indexar» suelen ser síntomas de lo mismo, una tienda que genera más URLs de las que merecen existir.

Ojo: Google no usa la palabra «canibalización» en su documentación; es jerga de los que trabajamos en SEO. Lo que sí documenta es cómo elige la URL canónica y por qué deja páginas fuera del índice, y con eso basta. El contexto general está en la guía de [SEO para ecommerce](/blog/seo-ecommerce).

## Canibalización SEO y contenido duplicado no son lo mismo

Confundirlas lleva a usar la herramienta que no toca.

- **Contenido duplicado**: la misma página accesible desde varias URLs, o casi igual. Variantes, filtros, parámetros, productos dentro de categorías. Se resuelve con 301, canonical o noindex, y lo explico en detalle en [contenido duplicado en ecommerce](/blog/contenido-duplicado-ecommerce).
- **Canibalización**: páginas distintas, cada una con su contenido, que Google duda en cuál mostrar para una consulta.

La diferencia práctica está en el canonical. La ayuda de Search Console lo dice sin rodeos: si la URL que declaras como canónica no se parece a la página que Google ya ha seleccionado, "Google nunca elegirá esa URL como canónica. Las páginas duplicadas deben ser similares a las canónicas". Poner un canonical de tu post del blog a tu categoría no funciona, porque no son duplicados. Google lo ignorará.

## Las tres canibalizaciones que más veo en tiendas

### Categoría contra ficha de producto

Imagina que vendes café, tienes un molinillo manual estrella y una categoría «Molinillos manuales» con ese y dos más. Las dos URLs hablan de lo mismo y Google puede ir alternando entre ellas. Para una búsqueda genérica de categoría debería ganar la categoría, y para el nombre exacto del modelo, la ficha. Si el title y el H1 de la categoría son casi iguales al de la ficha, no le estás dando a Google ninguna pista. Cómo enfocar una categoría para que sea la respuesta a la búsqueda genérica está en la guía de [categorías ecommerce y SEO](/blog/categorias-ecommerce-seo).

### Categoría contra artículo del blog

Es la más difícil de ver, porque el post suele estar bien escrito y nadie sospecha de él. Alguien escribe «Cómo elegir zapatillas de trail» con un listado de modelos y enlaces, y ese post empieza a salir para «zapatillas trail», que era la búsqueda de la categoría. El post no vende y la categoría baja. La salida suele ser reenfocar el artículo a la duda real (cómo elegir, qué drop, qué suela) y enlazar desde él a la categoría con un texto claro.

### Dos categorías que se solapan

«Bolsos de piel» y «Bolsos de cuero», «Ofertas de verano» y «Rebajas». Las creas para el menú o para una campaña y luego nadie las fusiona. La prevención está en el mapa de keywords: cada consulta importante tiene asignada una sola URL. Ese mapa lo construyo como explico en [keyword research para tiendas online](/blog/keyword-research-tienda-online).

## Cómo detectar la canibalización en Search Console

Para la primera foto basta el [informe de Rendimiento](https://support.google.com/webmasters/answer/7576553?hl=es):

1. Abre el informe de Rendimiento, pon un periodo largo (varios meses) y abre la pestaña Consultas.
2. Haz clic en una consulta comercial que te importe. Search Console te filtra todo el informe por esa consulta.
3. Abre la pestaña Páginas. Si aparecen varias URLs tuyas con impresiones para esa consulta, tienes una candidata.
4. Repite con las consultas que más facturan. Con expresiones regulares revisas familias enteras de consultas de una vez.

Dos matices que evitan conclusiones erróneas:

- **La pestaña Páginas agrupa por URL canónica.** Si alguien hace clic en una URL duplicada, el clic se atribuye a la canónica. Así que dos URLs que ves ahí son dos canónicas distintas para Google: ya no es un problema de duplicado, es de intención.
- **El gráfico cuenta por sitio.** Si salen dos resultados tuyos en la misma búsqueda, el total del gráfico lo cuenta como una impresión, mientras que la tabla por páginas lo reparte. No sumes las filas esperando cuadrar el total.

Después, inspecciona cada URL: verás la canónica que declaras y la que elige Google.

## Cómo resolverla: diferenciar, fusionar o reforzar

| Situación | Qué hago | Por qué |
|---|---|---|
| Las dos páginas tienen sentido pero atacan la misma consulta | Reenfocar una: title, H1, primer párrafo y enlaces | Cada intención con su URL |
| Una sobra y no aporta nada que no tenga la otra | Fusionar el contenido útil y redirigir con 301 | La redirección es la señal más fuerte |
| Las dos están bien enfocadas pero Google duda | Enlazado interno coherente hacia la que debe ganar | Los enlaces internos también son señal |
| Son casi iguales de verdad | Tratarlo como duplicado: canonical o 301 | Aquí sí funciona el canonical |

Sobre la fusión, Google lo ordena así en su guía para [consolidar URLs duplicadas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=es): las redirecciones son "una señal clara" de que el destino debe ser canónico, el canonical también es una señal clara, y la inclusión en el sitemap tiene "poca influencia". Y las señales se acumulan: combinadas funcionan mejor.

Sobre el enlazado, la misma guía pide enlazar siempre a la URL que quieres que gane, no a la otra. En la práctica significa revisar el menú, las migas, los textos de categoría y los artículos del blog. Lo desarrollo en [enlazado interno para ecommerce](/blog/enlazado-interno-ecommerce).

## «Rastreada: actualmente sin indexar» y «Descubierta: actualmente sin indexar»

Son dos estados del informe Indexación de páginas y significan cosas distintas, según la [ayuda de Search Console sobre ese informe](https://support.google.com/webmasters/answer/7440203?hl=es):

- **«Rastreada: actualmente sin indexar»**: Google ha visitado la página y ha decidido no indexarla. La ayuda dice que es habitual en muchos sitios y "no indica necesariamente que haya un problema". Si son fichas que venden, inspecciónalas.
- **«Descubierta: actualmente sin indexar»**: Google conoce la URL pero todavía no la ha rastreado, probablemente porque hacerlo habría sobrecargado el sitio. Por eso no aparece fecha de último rastreo.

Google añade que no indexa páginas duplicadas de otras de tu sitio ni páginas que no tiene sentido indexar, como las variaciones de una misma página con distintos filtros. Antes de alarmarte, exporta la lista y clasifica las URLs por tipo (ficha, categoría, etiqueta, filtro, paginación, blog).

Si la mayoría son filtros, ordenaciones o etiquetas, no tienes un problema de indexación sino de URLs que no deberían generarse; la parte de filtros la tienes en [navegación facetada y SEO](/blog/navegacion-facetada-seo). Si son fichas o categorías que venden, inspecciónalas una a una y compáralas con otras páginas tuyas: a menudo son la versión débil de una pareja canibalizada.

Cuando el estado «Descubierta» afecta a una parte grande del sitio, Google lo relaciona con el presupuesto de rastreo. En su guía, lo que más controlas es esto: consolidar el duplicado, no usar noindex para ahorrar rastreo (Google las pide igualmente), devolver 404 o 410 en lo que has eliminado para siempre, evitar cadenas de redirecciones, mantener el sitemap con lastmod fiable y servir páginas rápidas. La velocidad la trato en [Core Web Vitals para tiendas online](/blog/core-web-vitals-tienda-online). Y si las URLs importantes están a demasiados clics de la home, el problema es de estructura, como cuento en [arquitectura SEO](/blog/arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como-arreglarlo).

Sobre lastmod, Google solo lo usa si es coherente y verificable. Mi propia web tuvo el fallo de manual: el sitemap marcaba como fecha de modificación la hora del último despliegue, en todas las páginas. Lo corregí para que refleje el último cambio real de cada una.

## Shopify: canonical, URL, sitemap y robots.txt

### Shopify canonical y productos dentro de colección

Los temas propios de Shopify añaden la etiqueta canonical solos. En la tienda demo oficial del tema Dawn, revisada en diciembre de 2026, pasa esto:

- Un producto abierto desde su colección (/collections/x/products/y) responde con canonical a /products/y.
- Abierto desde /collections/all, redirige con 301 a /products/y. En Horizon pasa lo mismo.
- Las colecciones ordenadas o con un filtro llevan canonical a la colección limpia.
- La página 2 de una colección lleva canonical a sí misma, que es lo correcto; lo explico en [paginación SEO en ecommerce](/blog/paginacion-seo-ecommerce).
- Las colecciones filtradas por etiqueta (/collections/all/sandal) llevan canonical a sí mismas. Ese es el hueco a vigilar: pueden indexarse como URLs propias y competir con tus colecciones.

En temas de terceros puede cambiar, así que abre el código fuente de una ficha y de una colección con etiqueta y busca «canonical». Comprueba también que la rejilla de colección enlaza a /products/ y no a la ruta larga: la documentación del filtro within de Shopify avisa de sus implicaciones SEO.

### La URL de Shopify que no puedes cambiar

/products y /collections son rutas fijas: no se pueden quitar ni redirigir, y la palabra products no se traduce en otros idiomas. Lo único que cambias es el handle, la parte final. Tampoco se pueden crear redirecciones para URLs de colección por etiqueta. Si una de ellas canibaliza, las salidas que valoro son dejar de enlazarla o añadir un noindex condicional en el tema.

### Shopify sitemap

Shopify genera solo el sitemap.xml en la raíz de cada dominio, que enlaza a sitemap_products_1.xml, sitemap_collections_1.xml, sitemap_pages_1.xml y los del blog. No se edita a mano y se actualiza solo. Se envía en Search Console, en Indexación > Sitemaps, escribiendo sitemap.xml. Si la tienda está en modo privado, Google no puede leerlo.

### Shopify robots txt

Todas las tiendas tienen un robots.txt por defecto que bloquea, entre otras cosas, el admin, el carrito, el checkout, las colecciones con etiquetas combinadas y las ordenaciones. Para modificarlo hay que crear la plantilla robots.txt.liquid, y la [ayuda de Shopify sobre robots.txt](https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt) avisa de que es una personalización sin soporte y de que un uso incorrecto puede hacerte perder todo el tráfico.

Un caso típico: un robots.txt.liquid copiado hace años de un tutorial que sigue bloqueando /search o /policies/, reglas que el archivo por defecto actual ya no tiene. Shopify recomienda borrar esa plantilla para volver al de serie. Y recuerda que robots.txt no saca una página de Google; para eso está el noindex.

## WooCommerce: un solo sitemap y bases de URL claras

WordPress trae sitemap nativo desde la versión 5.5, en /wp-sitemap.xml, con productos y categorías de producto (hasta 2.000 entradas por sitemap). Yoast SEO y Rank Math, al activar el suyo, desactivan el nativo y redirigen con 301 a /sitemap_index.xml. El error típico es tener enviados los dos en Search Console, o dos plugins generando sitemap a la vez. Abre las dos direcciones en el navegador, mira cuál responde y envía solo esa.

En Ajustes > Enlaces permanentes decides la base de producto: /product/nombre, /shop/nombre o /shop/categoria/nombre. Con la opción que mete la categoría en la URL, revisa qué pasa con un producto que está en dos categorías: abre las dos rutas, mira cuál enlaza tu tema y qué canonical declara cada una.

## Qué haría yo en tu tienda

1. **Sacar las consultas que más facturan** y comprobar en Rendimiento cuántas URLs tuyas reciben impresiones para cada una.
2. **Decidir una URL por intención** y reenfocar, fusionar con 301 o reforzar con enlaces internos según el caso.
3. **Clasificar las páginas sin indexar** por tipo de URL y cortar la generación de las que no deberían existir.
4. **Revisar la plataforma**: canonical de etiquetas y rejillas en Shopify, robots.txt.liquid heredado, sitemap único en WooCommerce.
5. **Repetir la revisión cada pocos meses**, porque cada campaña y cada categoría nueva puede crear otra pareja.

Si tu tienda tiene versiones en dos idiomas, la indexación tiene una capa más, que explico en [Shopify Markets y hreflang](/blog/shopify-markets-hreflang). Puedo revisarlo dentro de una [auditoría SEO y GEO](/servicios/auditoria-seo-geo) y aplicar yo los cambios, o puedes empezar por el [diagnóstico gratuito](/diagnostico).

## Preguntas frecuentes

### ¿Qué es la canibalización SEO?

Es cuando varias URLs de tu propio sitio compiten por la misma búsqueda y ninguna se consolida. No es un término de Google. Se detecta en el informe de Rendimiento de Search Console: filtras una consulta y miras en la pestaña Páginas cuántas URLs tuyas tienen impresiones.

### ¿Se arregla la canibalización con un canonical?

Solo si las páginas son casi iguales. Si son distintas, como una categoría y un artículo del blog, Google no aceptará el canonical porque no son duplicadas. En ese caso toca diferenciar la intención, fusionar con 301 o reforzar con enlaces internos la que debe ganar.

### ¿Qué significa «Rastreada: actualmente sin indexar»?

Que Google ha rastreado la página pero no la ha indexado. Según la ayuda de Search Console es habitual y no siempre indica un problema. Cuando son fichas o categorías importantes, usa la inspección de URLs y compáralas con otras páginas de tu tienda.

### ¿Qué significa «Descubierta: actualmente sin indexar»?

Que Google conoce la URL pero aún no la ha rastreado, probablemente para no sobrecargar el sitio. Por eso no aparece fecha del último rastreo. Si afecta a una parte grande de la tienda, revisa cuántas URLs inútiles generas y cómo enlazas las importantes.

### ¿Se puede editar el robots.txt de Shopify?

Sí, creando la plantilla robots.txt.liquid en el tema. Shopify no da soporte a esa personalización y avisa de que un error puede hacerte perder todo el tráfico. Si heredaste una plantilla antigua, compárala con el archivo por defecto actual antes de tocar nada.
