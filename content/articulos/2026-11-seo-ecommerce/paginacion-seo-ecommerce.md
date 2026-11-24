---
slug: paginacion-seo-ecommerce
fecha: 2026-11-23
titulo: Paginación SEO en ecommerce: scroll infinito y cargar más sin perder posicionamiento
seoTitle: Paginación SEO en ecommerce: scroll infinito y cargar más
metadescripcion: Paginación SEO para tiendas online: URLs propias por página, enlaces reales, canonical a sí misma y scroll infinito o cargar más sin ocultar productos.
keyword: paginación seo
secundarias: [paginación ecommerce seo, scroll infinito seo, cargar más productos seo]
imageScene: A dark wooden desk in warm dim light with a row of numbered paper cards laid out in sequence and connected by hand-drawn arrows on a sheet of paper, a pencil resting across the last card and a small brass paperweight; no people, no screens, no logos.
---

La paginación SEO bien hecha en una tienda online se resume en tres reglas: cada página del listado tiene su propia URL rastreable (por ejemplo, ?page=2), las páginas se enlazan entre sí con enlaces HTML reales, y cada una lleva un canonical hacia sí misma, no hacia la página 1. Si usas scroll infinito o un botón de "cargar más", debajo tiene que existir esa misma paginación con URLs propias, porque Google no hace scroll ni pulsa botones.

En las auditorías de tiendas veo la paginación como uno de esos detalles técnicos que nadie revisa hasta que alguien pregunta por qué una parte del catálogo no aparece en Google. La respuesta suele estar ahí: productos que solo son accesibles desde la página 7 de una categoría, y una página 7 que Google no puede alcanzar o que se ha marcado para que no cuente.

Es un problema silencioso. La tienda funciona, las ventas entran por los productos de arriba, y los del fondo del listado simplemente no existen para el buscador. Cuanto más grande el catálogo, más producto hay en esa zona.

## Por qué la paginación importa en categorías con muchos productos

Una categoría con 600 productos no los puede mostrar todos en una sola página sin hacerla lentísima. Se reparten en varias páginas, y esas páginas son el camino principal por el que Google descubre y vuelve a rastrear las fichas de producto.

Si la paginación funciona bien:

- **Todos los productos reciben al menos un enlace interno** desde una página rastreable de la categoría.
- **Google puede volver a pasar por ellos** con regularidad, lo que importa cuando cambian precio, stock o contenido.
- **La autoridad interna de la categoría llega**, aunque sea diluida, hasta los productos menos destacados.

Si falla, los productos que no aparecen en la primera página dependen de que haya otros enlaces hacia ellos (sitemap, relacionados, búsqueda interna). El sitemap ayuda a descubrirlos, pero un producto que solo está en el sitemap y no recibe enlaces internos tiene pocas probabilidades de posicionar bien.

## Qué recomienda hoy Google sobre paginación SEO

Google tiene una página de documentación específica para ecommerce sobre [paginación y carga incremental](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading). Estos son los puntos que aplico en todas las tiendas.

### rel=next y rel=prev ya no se usan para indexar

Durante años se recomendó marcar la secuencia con las etiquetas rel="next" y rel="prev". En 2019 Google confirmó que ya no las usaba como señal de indexación. No hace falta quitarlas si ya están, porque otros buscadores pueden leerlas, pero tampoco arreglan nada por sí mismas. Lo que cuenta para Google son los enlaces reales.

### Cada página con su URL y enlaces HTML reales

Cada página de la serie necesita una URL única, del tipo /zapatillas-trail?page=3 o /zapatillas-trail/page/3/. Y desde cada página tiene que haber un enlace HTML normal (una etiqueta "a" con su atributo href, que es lo que Google sigue) hacia la siguiente. Botones que cargan contenido con JavaScript sin un href detrás, o URLs con almohadilla del tipo #page=3, no sirven: Google ignora lo que va detrás de la almohadilla.

Además de "siguiente", ayuda enlazar varios números de página y, desde todas, volver a la primera. Así ninguna página queda a demasiados clics de distancia.

### Canonical a sí misma, no a la página 1

Este es el error más frecuente que encuentro. Muchas tiendas ponen en la página 2, 3 y siguientes un canonical hacia la página 1. Parece lógico ("es la misma categoría"), pero no lo es: la página 3 muestra productos distintos de la página 1. Google lo desaconseja expresamente en su documentación. Con ese canonical estás diciendo que la página 3 es un duplicado de la 1 y, a la larga, que sus enlaces a productos cuentan menos.

Lo correcto es que cada página paginada tenga un canonical hacia su propia URL.

### No pongas noindex a la paginación por defecto

Otra práctica heredada es marcar con noindex todas las páginas a partir de la 2. El problema es que, cuando una página lleva mucho tiempo en noindex, Google tiende a rastrearla menos y a dar menos peso a sus enlaces. En una categoría grande eso afecta justo a los productos que más necesitan esos enlaces.

Mi criterio por defecto: páginas paginadas indexables, con canonical propio y rastreables. Que Google acabe mostrando la página 3 en resultados es raro, porque la página 1 suele ser más relevante, y no supone ningún problema.

## Scroll infinito y botón de cargar más: cómo hacerlo accesible

El scroll infinito y el botón de "cargar más productos" son buenas soluciones para el usuario, sobre todo en móvil. El riesgo SEO no está en usarlos, sino en que sean la única forma de llegar a los productos. Googlebot no hace scroll ni pulsa botones, así que lo que se carga solo por esa interacción puede quedar fuera de su alcance.

### La solución: paginación real por debajo

La implementación que recomiendo es la mejora progresiva:

1. **La categoría existe como paginación clásica**, con URLs ?page=2, ?page=3 y enlaces normales en el HTML.
2. **El JavaScript intercepta esos enlaces** y, en lugar de cambiar de página, añade los productos de la página siguiente al listado actual.
3. **La URL del navegador se actualiza** con la API History (pushState o replaceState) a medida que el usuario avanza. Si está viendo los productos de la página 3, la barra de direcciones muestra ?page=3.
4. **Cada una de esas URLs funciona si se carga directamente**, mostrando sus productos y sus enlaces de paginación.

Así el usuario disfruta del scroll o del botón, puede compartir la URL o volver atrás sin perder su posición, y Google ve una paginación clásica que puede seguir enlace a enlace.

### Scroll infinito o cargar más: cuál elegir

Para el SEO dan igual si la paginación real está debajo. Para el usuario, en tiendas suelo preferir el botón de cargar más: le da control, permite llegar al pie de página (envíos, contacto, enlaces a otras categorías) y hace más fácil medir cuántos productos ve cada visita. El scroll infinito sin fin puede dejar el pie de página inaccesible, y en ecommerce ahí suele haber información que la gente busca.

## Cuántos productos por página y cómo tratar la ordenación

### Productos por página

No hay un número correcto universal. Lo decido con tres criterios:

- **Velocidad de carga.** Cada producto es una imagen y un bloque de HTML. Si la página tarda demasiado, sobre todo en móvil, se resiente la experiencia y las Core Web Vitals (las métricas de experiencia de carga e interacción que mide Google).
- **Profundidad.** Si una categoría necesita veinte páginas para mostrar todo el catálogo, los productos del final quedan muy lejos. Más productos por página reduce la profundidad.
- **Diseño de la rejilla.** Un número que llene filas completas en móvil y en escritorio evita huecos visuales.

Si una categoría tiene tantas páginas que ningún ajuste lo resuelve, el problema no es la paginación, es la arquitectura. Probablemente necesita subcategorías con demanda propia. Lo explico en la guía de [categorías ecommerce y SEO](/blog/categorias-ecommerce-seo).

### Parámetros de ordenación

Ordenar por precio, novedad o valoración genera URLs del tipo ?orden=precio&page=2. Cada combinación de orden y página muestra los mismos productos en otro orden, así que son variaciones que no aportan nada al índice.

- **La paginación que enlazas por defecto va siempre con el orden por defecto.** Los enlaces de página 2, 3, etc. no deben arrastrar el parámetro de orden salvo que el usuario lo haya elegido.
- **Las URLs con orden, fuera del índice.** Según la plataforma, con noindex o con canonical hacia la versión sin parámetro de orden. Google recomienda en su documentación evitar que se indexen variaciones del listado por filtros u ordenaciones alternativas.
- **Orden por defecto estable.** Si el orden por defecto cambia a cada carga (aleatorio, o por "relevancia" que varía mucho), Google ve productos distintos en la página 2 cada vez que pasa, y le cuesta más rastrear el catálogo completo.

Los filtros siguen la misma lógica, con más matices sobre qué combinaciones sí indexar. Lo tienes en la guía de [navegación facetada y SEO](/blog/navegacion-facetada-seo).

## Paginación ecommerce SEO en Shopify, WooCommerce y Magento

Cada plataforma resuelve la paginación a su manera, y en las tres el resultado final depende mucho del tema y de las extensiones instaladas. Estas son las notas generales que reviso.

### Shopify

Shopify pagina las colecciones con el parámetro ?page=n y los temas usan la etiqueta paginate de Liquid para generar los enlaces. El punto delicado suelen ser las apps o temas que añaden scroll infinito: algunas eliminan los enlaces de paginación del HTML. Revisa también qué canonical sale en la página 2 de una colección, porque depende del tema. Más detalle en [SEO en Shopify](/blog/seo-shopify).

### WooCommerce

WooCommerce usa URLs del tipo /categoria/zapatillas/page/2/, heredadas de WordPress. El canonical lo suele gestionar el plugin de SEO (Yoast, Rank Math u otro), y conviene comprobar que en las páginas paginadas apunta a la propia página. Los plugins de "cargar más" o "infinite scroll" son el sitio donde más se rompe: algunos sustituyen los enlaces por botones sin href.

### Magento

Magento pagina con el parámetro ?p=n. Tiene opciones de canonical para categorías en la configuración de SEO del catálogo, y según versión, configuración y extensiones el canonical de la página 2 puede acabar apuntando a la primera. No asumas nada: abre el código fuente de una página 2 y mira qué dice.

Si dudas entre plataformas por cómo gestionan estos temas, tienes la comparativa de [Shopify vs WooCommerce para SEO](/blog/shopify-vs-woocommerce-seo).

## Cómo comprobar que tu paginación funciona

### Rastreo con Screaming Frog

Rastrea la tienda y revisa:

- **Que las páginas paginadas aparecen en el rastreo.** Si el rastreador no encuentra ?page=2, Google probablemente tampoco.
- **Su canonical.** Filtra las URLs con parámetro de página y comprueba que cada una apunta a sí misma.
- **Profundidad de las fichas de producto.** Si hay productos a ocho o diez clics de la home, o que no aparecen en el rastreo, algo falla en la paginación o en la arquitectura.
- **Prueba con el JavaScript desactivado.** Rastrea sin renderizado: si los enlaces de paginación desaparecen, dependen del JavaScript.

### Inspección de URLs en Search Console

Inspecciona una URL de página 3 o 4 de una categoría grande. Verás si Google la conoce, si está indexada, qué canonical has declarado y cuál ha elegido Google. En la prueba de URL publicada puedes ver el HTML renderizado y confirmar que contiene los productos y los enlaces de paginación.

### Una prueba manual rápida

Abre directamente en el navegador /tu-categoria?page=5. Si carga los productos correctos, con su propio canonical y enlaces a las páginas vecinas, vas bien. Si redirige a la página 1, carga vacía o muestra los mismos productos que la primera, tienes un problema.

## Qué haría yo en tu tienda

1. **Rastrear las categorías más grandes** con y sin JavaScript para ver si la paginación existe en el HTML y qué productos quedan inalcanzables.
2. **Revisar canonical y meta robots** de las páginas paginadas y corregir los que apuntan a la página 1 o llevan noindex sin motivo.
3. **Si hay scroll infinito o cargar más**, comprobar que hay URLs paginadas debajo y que la URL se actualiza al avanzar; si no, implementarlo.
4. **Limpiar la ordenación**: enlaces de paginación sin parámetro de orden y URLs ordenadas fuera del índice.
5. **Validar en Search Console** con la inspección de URLs y seguir la indexación de los productos del fondo del catálogo las semanas siguientes.

Esto lo analizo y lo implemento en tu plataforma, sin cambiar de tema si no hace falta. Si quieres saber cómo está tu tienda, empieza por un [diagnóstico gratuito](/diagnostico), o revisa la [auditoría SEO y GEO](/servicios/auditoria-seo-geo) si buscas una revisión completa. Para ver cómo encaja esto en el resto del trabajo, la guía de [SEO para ecommerce](/blog/seo-ecommerce) es el punto de partida.

## Preguntas frecuentes

### ¿Las páginas de paginación deben tener canonical a la página 1?

No. Cada página paginada debe tener un canonical hacia su propia URL, porque muestra productos distintos. Google desaconseja usar la primera página como canonical de toda la serie. Hacerlo puede reducir el valor de los enlaces hacia los productos de las páginas siguientes.

### ¿El scroll infinito es malo para el SEO?

No si está bien implementado. El problema aparece cuando los productos solo se cargan al hacer scroll, sin URLs paginadas ni enlaces reales detrás. Con paginación clásica por debajo y la URL actualizándose al avanzar, Google puede rastrear todo el listado.

### ¿Cómo hacer un botón de cargar más productos que sea SEO friendly?

El botón debe ser, en el HTML, un enlace a la siguiente página paginada (por ejemplo, ?page=2) que el JavaScript intercepta para añadir los productos sin recargar. Si el JavaScript falla o no se ejecuta, el enlace sigue funcionando. Actualiza también la URL del navegador con la API History.

### ¿Sigue siendo necesario usar rel=next y rel=prev?

Google dejó de usarlos como señal de indexación en 2019, así que no son necesarios para Google. Otros buscadores pueden seguir leyéndolos, por lo que no hace falta quitarlos si ya están. Lo que de verdad importa son las URLs propias y los enlaces reales entre páginas.

### ¿Debo poner noindex a la página 2 en adelante?

Por defecto no. Las páginas paginadas son el camino por el que Google llega a muchos productos, y mantenerlas en noindex durante mucho tiempo puede reducir el rastreo y el valor de sus enlaces. Déjalas indexables, con canonical propio, y reserva el noindex para las variaciones de ordenación y filtros sin demanda.
