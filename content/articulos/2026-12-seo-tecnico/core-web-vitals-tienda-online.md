---
slug: core-web-vitals-tienda-online
fecha: 2026-12-21
titulo: Core Web Vitals en tu tienda online: cómo acelerar WooCommerce y Shopify sin perseguir el 100
seoTitle: Core Web Vitals en tienda online: WooCommerce y Shopify
metadescripcion: Core Web Vitals en tu tienda online: qué miden LCP, INP y CLS, por qué PageSpeed te asusta y cómo acelerar WooCommerce y Shopify sin perseguir el 100.
keyword: core web vitals
secundarias: [wpo wordpress, woocommerce lento, shopify lento, pagespeed shopify, velocidad wordpress, acelerar woocommerce, optimizar woocommerce, cache woocommerce, optimizar shopify]
imageScene: A dark wooden desk under warm dim light with a vintage brass stopwatch, a paper sheet with a hand-drawn speedometer whose needle points to the green zone, three small index cards lined up beside it and a pencil, no people, no screens, no logos.
---

Las Core Web Vitals son tres métricas que Google mide en visitas reales a tu tienda: LCP (lo que tarda en cargar el contenido principal), INP (lo que tarda la página en responder cuando alguien toca o hace clic) y CLS (cuánto se mueve el diseño mientras carga). Para aprobar, el 75 % de las visitas tiene que quedar por debajo de 2,5 segundos, 200 milisegundos y 0,1, en móvil y en ordenador por separado. En WooCommerce eso depende sobre todo del servidor, la caché y los plugins. En Shopify el servidor ya viene resuelto, y lo que pesa es el tema, las apps y las etiquetas que has ido añadiendo.

Una advertencia que repito en cada auditoría: la velocidad sola no te saca de la página tres. Google usa estas métricas, pero la relevancia va antes. El mapa completo de lo que mueve el posicionamiento de una tienda está en la guía de [SEO para ecommerce](/blog/seo-ecommerce).

## Qué son las Core Web Vitals y qué umbrales tienes que cumplir

Son los mismos umbrales que usa el informe de Search Console:

| Métrica | Qué mide | Buena | Necesita una mejora | Deficiente |
|---|---|---|---|---|
| LCP | Carga del contenido principal | Hasta 2,5 s | Hasta 4 s | Más de 4 s |
| INP | Respuesta a clics, toques y teclado | Hasta 200 ms | Hasta 500 ms | Más de 500 ms |
| CLS | Estabilidad visual | Hasta 0,1 | Hasta 0,25 | Más de 0,25 |

Tres matices que cambian cómo lees esa tabla:

- **Se evalúa el percentil 75.** No vale con que cargue rápido en tu ordenador con fibra: tiene que cumplir para tres de cada cuatro visitas, móviles modestos incluidos.
- **INP sustituyó a FID el 12 de marzo de 2024.** Si un informe o un plugin todavía te habla de FID, está desactualizado.
- **INP mide toda la visita**, no solo la carga. Según la [ayuda de Search Console sobre el informe Core Web Vitals](https://support.google.com/webmasters/answer/9205520?hl=es), cuenta la interacción más larga, sin valores atípicos. Un filtro de categoría que tarda en reaccionar cuenta.

## Lo que Google dice de verdad sobre velocidad y posicionamiento

En su documentación sobre [experiencia en la página](https://developers.google.com/search/docs/appearance/page-experience?hl=es), Google confirma que sus sistemas de posicionamiento usan las Core Web Vitals. También avisa de que una buena nota "no garantiza que tus páginas vayan a aparecer al principio de los resultados", y de que perseguir la puntuación perfecta solo por SEO puede no compensar. Donde ayuda es cuando mucho contenido útil compite por la misma consulta. Veinte tiendas peleando por «zapatillas trail mujer», por ejemplo.

Hay un segundo motivo: si Google puede cargar y renderizar tus páginas rápido, es posible que lea más contenido de tu sitio. En catálogos grandes la velocidad también es rastreo, como cuento en el artículo sobre [canibalización SEO e indexación](/blog/canibalizacion-seo-ecommerce).

## Datos de campo y datos de laboratorio: por qué PageSpeed te asusta

PageSpeed Insights enseña dos cosas distintas en la misma pantalla:

- **Arriba, los datos de campo.** Vienen del informe CrUX de Chrome: visitas reales de los últimos 28 días, evaluadas en el percentil 75. Esto es lo que se compara con los umbrales de la tabla.
- **Abajo, el diagnóstico de laboratorio.** Es una carga simulada con Lighthouse, en condiciones de red y dispositivo predefinidas. De ahí sale la nota de 0 a 100: 90 o más es buena, de 50 a 89 necesita mejoras y por debajo de 50 es baja.

La nota de 0 a 100 no es una Core Web Vital. Es una herramienta para encontrar qué frena una plantilla concreta, y no te dice si apruebas o suspendes ante Google.

Con INP es peor. Una carga de laboratorio no hace clic en nada. Muchas herramientas usan el Tiempo de bloqueo total (TBT) como aproximación, pero web.dev avisa de que puedes tener mal INP con un TBT muy bueno. Para INP, fíate de los datos de campo.

En Search Console, el informe "Core Web Vitals" agrupa URLs parecidas, separa móvil y ordenador y marca cada grupo con su peor métrica. Las URLs sin datos suficientes no aparecen. Por eso mido siempre por plantilla (home, categoría, ficha y carrito), como explico en el [checklist de auditoría SEO para ecommerce](/blog/checklist-auditoria-seo-ecommerce).

## Shopify lento: qué controlas tú y qué ya hace Shopify

Cuando alguien me dice que su Shopify es lento, lo primero es separar lo que se puede tocar. Según la [guía de Shopify para mejorar el rendimiento](https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance.md), la plataforma ya se encarga de:

- Alojamiento en servidores globales y CDN gestionada por Cloudflare.
- CDN de imágenes que sirve el formato adecuado, redimensionado y comprimido, a menudo en WebP.
- Caché de navegador de un año para los recursos que se pueden cachear.
- Compresión gzip y minificación automática de CSS y JavaScript.

Si un informe automático te pide caché de servidor o CDN en Shopify, ignóralo. Ya lo cubre su infraestructura. Lo que depende de ti es el tema, las apps y el código de terceros que has añadido a mano, gestores de etiquetas incluidos.

### Dónde mirar los datos en Shopify

El antiguo speed score, una nota única basada en Lighthouse, desapareció a principios de 2024. Ahora tienes un resumen en Tienda online > Temas con LCP, INP y CLS en el percentil 75, y los informes completos en Analytics > Informes. Los datos llegan con hasta 36 horas de retraso, solo cubren 90 días y no funcionan si la tienda está en modo privado.

Lo más útil son las anotaciones, que marcan en el gráfico cuándo instalaste una app, actualizaste el tema o metiste código nuevo, de modo que si el LCP empeoró la semana en que pusiste el pop-up de descuentos lo ves de un vistazo.

¿Por qué PageSpeed y Shopify no coinciden? Miden públicos distintos. Shopify recoge datos de navegadores Chromium (Chrome, Edge, Opera, Samsung Internet) y de Firefox, en horario UTC. PageSpeed usa CrUX, que solo incluye usuarios de Chrome que han dado permiso. Que no cuadren es normal.

Un apunte honesto de la propia Shopify: con menos de 100 usuarios al día, recomienda ganar tráfico antes que obsesionarse con el rendimiento. Estoy de acuerdo.

### Cómo optimizar Shopify paso a paso

1. **Revisa los datos de campo** en el panel de Shopify y cruza las anotaciones con los empeoramientos.
2. **Haz inventario de apps.** Quita las que no venden y busca sus restos en el tema, porque, como dice Shopify, "desinstalar una app no elimina automáticamente su código de tu tema".
3. **Limpia el gestor de etiquetas**: píxeles de campañas acabadas, herramientas que nadie mira.
4. **Revisa el tema.** Si es antiguo o pesado, valora uno de la familia Horizon o un Online Store 2.0 actualizado, con pocas secciones y animaciones medidas.
5. **Ajusta las imágenes**: tamaño real, filtros image_url e image_tag con srcset y carga diferida solo bajo la primera pantalla. La imagen principal de la ficha, nunca en diferido; cómo prepararla está en la guía de [ficha de producto SEO](/blog/ficha-de-producto-seo).
6. **Aplaza scripts no críticos** con defer, usa preload solo para uno o dos recursos y sube las fuentes a la CDN de Shopify en lugar de cargarlas desde Google Fonts.
7. **Activa la paginación** en colecciones con muchos productos.

Si te preocupa el pagespeed de Shopify, ese es mi orden. El resto del SEO de la plataforma está en [SEO para Shopify](/blog/seo-shopify), y si prefieres que lo haga yo en tu tienda, es parte de la [consultoría Shopify](/agencia-shopify).

## WooCommerce lento: servidor, caché y plugins

En WooCommerce es al revés. Lo controlas todo, y todo puede fallar. Comparo las dos plataformas en [Shopify vs WooCommerce para SEO](/blog/shopify-vs-woocommerce-seo). Lo que se vende como WPO WordPress empieza por algo poco vistoso: el servidor.

WooCommerce pide hoy PHP 8.3 o superior, MySQL 8.0 o MariaDB 10.6, HTTPS y 256 MB de memoria para WordPress. Funciona con PHP 7.4, pero advierte de que esas versiones ya no reciben parches de seguridad y pueden rendir mal. La documentación de WordPress suma la caché de opcode (OPcache). Antes de instalar ningún plugin de velocidad WordPress, mira qué PHP tienes en el hosting. Es lo primero que reviso.

### Cache WooCommerce sin romper el carrito

La caché de página es lo primero que configuro en WooCommerce, y lo que más problemas da si se hace a ciegas. La documentación de WooCommerce sobre [plugins de caché](https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins) es clara:

- **Excluye de la caché Carrito, Mi cuenta y Finalizar compra**, porque muestran datos de cada cliente.
- **Excluye las cookies de sesión** que usa WooCommerce: woocommerce_cart_hash, woocommerce_items_in_cart, wp_woocommerce_session_ y woocommerce_recently_viewed.
- **WP Super Cache** ya deja fuera esas tres páginas por defecto. Con **WP Rocket** tienes que comprobarlo tú, y WooCommerce recomienda evitar la minificación de JavaScript.

El síntoma típico de haber cacheado Mi cuenta: el restablecimiento de contraseña entra en bucle.

Aparte está la caché de objetos persistente (Redis o Memcached), que guarda datos caros de recuperar entre peticiones. Si tu hosting la ofrece, actívala.

### El minicarrito y wc-cart-fragments

Durante años WooCommerce cargaba en todas las páginas wc-cart-fragments, un script que pide al servidor por AJAX el estado del minicarrito, lo hubiera o no. Desde la versión 7.8 (junio de 2023) solo se carga si hay widget de carrito, si otro script lo pide o si se encola en código.

Pero algunos temas, como Storefront, llevan el widget incrustado. Abre la pestaña Red del navegador en una categoría y busca peticiones a ?wc-ajax=get_refreshed_fragments. Si salen en todas las páginas, la alternativa que proponía WooCommerce en su guía de 2023 es el bloque Mini-Cart en lugar del widget. Después, repite la comprobación para confirmar que la petición desaparece.

### Plugins que cargan en todas las páginas

WooCommerce pide a los desarrolladores de extensiones que carguen scripts y estilos solo donde se necesitan. En las tiendas que audito casi siempre hay alguno que no lo hace: el formulario de contacto en la ficha, el slider de la home en el checkout. Cada uno suma poco; juntos ocupan el navegador justo cuando el cliente intenta tocar algo.

### Cómo acelerar WooCommerce paso a paso

1. **Mide por plantilla** con Search Console y PageSpeed: home, categoría, ficha y carrito.
2. **Pon el servidor al día**: PHP 8.3, base de datos soportada, 256 MB de memoria y OPcache.
3. **Configura la caché de página** con las exclusiones de arriba y prueba un pedido completo.
4. **Activa la caché de objetos** si el hosting lo permite.
5. **Revisa wc-cart-fragments** en la pestaña Red.
6. **Audita los plugins** que cargan recursos en todas las páginas y desactiva los que no usas.
7. **Activa HPOS** si la tienda es antigua y tiene muchos pedidos: los mueve a tablas propias. Mejora la base de datos de pedidos, no el LCP de tus categorías.

Optimizar WooCommerce es sobre todo esto, y es lo que hago en la [consultoría WooCommerce](/agencia-woocommerce), tocando yo servidor, caché y plugins.

## Qué haría yo en tu tienda

1. **Separar campo y laboratorio**: mirar Search Console y el panel de la plataforma para saber qué plantillas suspenden de verdad y en qué métrica.
2. **Buscar el culpable por fechas**: cruzar los empeoramientos con apps, cambios de tema o plugins instalados.
3. **Quitar antes que añadir**: apps, etiquetas y plugins que no venden. Es lo más barato.
4. **Ajustar la plataforma**: en WooCommerce, servidor y caché con exclusiones; en Shopify, imágenes, scripts y tema.
5. **Medir unas semanas después**, porque el dato de campo de Google es una ventana de 28 días y no cambia de un día para otro.

Si vendes en dos idiomas con Shopify, según la plataforma añadir idiomas no afecta al rendimiento; lo explico en [Shopify Markets y hreflang](/blog/shopify-markets-hreflang).

Puedo hacer el análisis y aplicar yo los cambios en tu tienda. Si quieres saber primero qué plantillas te están frenando, empieza por el [diagnóstico gratuito](/diagnostico).

## Preguntas frecuentes

### ¿Qué son las Core Web Vitals?

Son tres métricas de experiencia medidas en usuarios reales: LCP (carga del contenido principal, buena hasta 2,5 segundos), INP (respuesta a las interacciones, buena hasta 200 milisegundos) y CLS (estabilidad visual, buena hasta 0,1). Se evalúan en el percentil 75 de las visitas, separando móvil y ordenador.

### ¿Las Core Web Vitals influyen en el posicionamiento?

Sí, Google confirma que sus sistemas de posicionamiento las usan. Pero aprobarlas no garantiza aparecer arriba y la relevancia pesa más. Ayudan sobre todo cuando muchas páginas útiles compiten por la misma búsqueda.

### ¿Por qué mi Shopify sale lento en PageSpeed si el panel de Shopify dice que va bien?

Porque miden cosas distintas. PageSpeed mezcla una prueba de laboratorio con datos de usuarios de Chrome que han dado permiso. Shopify usa datos reales de navegadores Chromium y Firefox, en horario UTC. Para saber si apruebas, mira los datos de campo, no la nota de 0 a 100.

### ¿Qué páginas de WooCommerce no se deben cachear?

Carrito, Mi cuenta y Finalizar compra, porque muestran información de cada cliente. También conviene excluir las cookies de sesión de WooCommerce. Si cacheas Mi cuenta, uno de los síntomas es que el restablecimiento de contraseña entra en bucle.

### ¿Qué es wc-cart-fragments y debo desactivarlo?

Es el script que actualiza el minicarrito por AJAX. Desde WooCommerce 7.8 solo se carga donde hay un widget de carrito. Si tu tema lo incrusta en todas las páginas, la alternativa que propone WooCommerce es el bloque Mini-Cart. Desactivarlo sin más puede dejar el minicarrito sin actualizar.
