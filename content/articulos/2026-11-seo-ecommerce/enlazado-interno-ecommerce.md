---
slug: enlazado-interno-ecommerce
fecha: 2026-11-23
titulo: Enlazado interno en ecommerce: cómo repartir autoridad entre categorías y productos
seoTitle: Enlazado interno en ecommerce: categorías, fichas y menús
metadescripcion: Enlazado interno ecommerce: cómo usar menú, migas de pan, productos relacionados y guías para que Google rastree y priorice lo que vende.
keyword: enlazado interno ecommerce
secundarias: [enlaces internos seo, breadcrumbs seo, productos relacionados seo]
imageScene: A dark wooden work desk in warm dim light with a hand-drawn paper sketch of a tree of boxes connected by arrows, some boxes linked sideways, beside a ball of red thread, a few pushpins and a pencil.
---
El enlazado interno en ecommerce es la red de enlaces entre las páginas de tu propia tienda: menú, migas de pan, enlaces de categoría a producto, bloques de productos relacionados y enlaces desde el blog. Sirve para que Google encuentre todas las URLs que venden y para indicarle cuáles son las más importantes. Una categoría que recibe muchos enlaces internos con un texto descriptivo tiene más opciones de posicionar que una que solo aparece en el pie de página.

En casi todas las tiendas que audito, el enlazado interno sale como problema aunque nadie me haya pedido revisarlo. No suele ser que falten enlaces, sino que están repartidos al revés: el menú enlaza a doscientas URLs por igual, las categorías que más facturan están a cuatro clics de la home y la mitad del catálogo solo es accesible desde la página 7 de una paginación.

La buena noticia es que es una de las pocas palancas de SEO que controlas por completo: depende de tus plantillas y de tus decisiones, no de que otros te enlacen.

## Por qué el enlazado interno en ecommerce decide qué es importante

Google descubre páginas siguiendo enlaces y usa esos enlaces como pista de importancia relativa. Lo que se enlaza desde la home, el menú y muchas otras páginas se interpreta como central. Lo que solo aparece en el sitemap o está a seis clics se interpreta como secundario y puede rastrearse con poca frecuencia.

En una tienda esto tiene una consecuencia directa: la autoridad que gana tu dominio, por enlaces externos o por búsquedas de marca, entra sobre todo por la home y se reparte hacia dentro a través de los enlaces internos. Si ese reparto no sigue tus prioridades comerciales, estás empujando páginas que no venden.

Conviene separar las tres funciones de un enlace interno:

- **Descubrimiento:** que Google encuentre la URL.
- **Jerarquía:** que entienda qué páginas son principales y cuáles dependen de ellas.
- **Contexto:** que el texto del enlace le diga de qué trata la página de destino.

Un detalle técnico que no es menor: Google sigue de forma fiable los enlaces HTML normales, una etiqueta a con su atributo href. Los botones que navegan con JavaScript o los enlaces que solo aparecen tras un clic o un scroll pueden no seguirse nunca. Lo explica en su [guía de enlaces rastreables](https://developers.google.com/search/docs/crawling-indexing/links-crawlable).

## Menú y mega-menú: enlazar lo importante, no todo

El menú aparece en todas las páginas, así que es el enlace interno con más peso de la tienda. Por eso mismo es tentador meterlo todo en él, y es un error: un mega-menú con trescientos enlaces reparte la señal entre trescientas URLs y la diluye.

Los criterios que aplico:

- **Categorías y subcategorías con demanda y facturación**, no cada filtro posible.
- **Texto del enlace igual a como busca la gente:** «Zapatillas de trail», no «Off-road collection».
- **El mismo menú en móvil y en escritorio.** Google indexa principalmente la versión móvil; si en móvil el menú se carga por JavaScript al abrirlo, comprueba que los enlaces están en el HTML.
- **Sin enlaces a combinaciones de filtros** que no quieres indexar.

Una tienda de zapatillas con 3.000 referencias no necesita en el menú cuarenta marcas por seis categorías. Necesita las seis categorías, sus subcategorías principales y un enlace a un índice de marcas.

## Breadcrumbs SEO: la jerarquía en cada página

Las migas de pan (breadcrumbs) muestran la ruta de la página: Inicio > Zapatillas > Trail > modelo concreto. Al usuario le orientan. A Google, cada miga le da un enlace hacia arriba que refuerza las categorías padre desde todas sus fichas hijas.

Para que las breadcrumbs ayuden al SEO:

- Cada nivel es un enlace real, excepto la página actual.
- Una ruta principal por producto, aunque esté en varias categorías. Si sale en «Trail» y en «Ofertas», la miga debe mostrar la categoría principal, no la última por la que entró el usuario.
- Marcado BreadcrumbList en JSON-LD que coincida con la ruta visible. Lo explico en la guía de [datos estructurados para ecommerce](/blog/datos-estructurados-ecommerce).

## Enlazado vertical y horizontal entre categorías y productos

### Vertical: de la home al producto

Home, categoría, subcategoría y producto, y de vuelta hacia arriba por las migas. La regla práctica es que cualquier producto esté a tres o cuatro clics de la home como mucho. Si no lo está, el problema suele ser de árbol, y lo trato en el artículo sobre [arquitectura SEO](/blog/arquitectura-seo-por-que-tu-web-es-un-laberinto-sin-salida-y-como-arreglarlo) y en el de [categorías de ecommerce](/blog/categorias-ecommerce-seo).

Las categorías largas dependen de la paginación para que las fichas del fondo reciban enlaces. Si solo hay scroll infinito sin enlaces reales a la página 2, 3 y siguientes, parte del catálogo queda sin enlazar. Lo detallo en [paginación SEO en ecommerce](/blog/paginacion-seo-ecommerce).

### Horizontal: entre categorías hermanas

Son los enlaces entre categorías del mismo nivel o relacionadas: de «Zapatillas de trail» a «Calcetines de trail» y «Mochilas de hidratación», en un bloque de categorías relacionadas o dentro del texto. Reparten autoridad en lateral, ayudan a Google a entender qué temas agrupa tu tienda y al cliente le sirven para completar la compra.

Ojo con los filtros: si la plantilla enlaza todas las combinaciones de facetas con enlaces rastreables, generas miles de URLs que compiten por el rastreo. Cómo controlarlo está en [navegación facetada y SEO](/blog/navegacion-facetada-seo).

### Páginas huérfanas y profundidad

Una página huérfana es una URL que no recibe ningún enlace interno: existe, puede estar en el sitemap, pero nadie la enlaza. En tiendas aparecen con productos retirados de todas las categorías que siguen publicados, landings de campañas pasadas y categorías sacadas del menú sin redirigir.

La profundidad (crawl depth) es el número de clics desde la home hasta una URL. A más profundidad, menos rastreo y menos autoridad. Se corrige con subcategorías intermedias, paginación con enlaces, relacionados y enlaces desde guías, no metiendo más cosas en el menú.

## Productos relacionados SEO: bloques que Google pueda seguir

Los bloques de «también te puede interesar», «completa el look» o «clientes que compraron esto» son enlaces internos desde cada ficha. En un catálogo grande suman miles de enlaces, así que lo que decidas aquí pesa mucho.

Los problemas que más encuentro:

- El bloque lo pinta por JavaScript una app de recomendaciones externa y los enlaces no están en el HTML inicial. Google renderiza JavaScript, pero si el bloque depende de un clic o de un scroll, puede no verlo.
- Siempre se muestran los mismos productos más vendidos: los que ya tienen enlaces reciben más y los del fondo no reciben ninguno.
- Se enlaza a productos agotados o a URLs de variante con parámetros.

Lo que recomiendo:

- Un bloque de relacionados servido desde la plantilla, en el HTML, con criterio: misma subcategoría, complementarios o misma marca.
- Si quieres recomendaciones personalizadas para conversión, un segundo bloque por JavaScript, sabiendo que trabaja para el usuario, no para el SEO.
- Excluir los agotados sin fecha de reposición, como explico en [productos agotados y SEO](/blog/productos-agotados-seo).
- Un enlace visible a la categoría padre desde la ficha, además de la miga.

## Enlaces desde el blog y las guías hacia las categorías

Las guías de compra («cómo elegir zapatillas de trail») atraen búsquedas informativas y, a veces, enlaces de otras webs. Si no enlazan a las categorías, esa autoridad se queda en el blog.

- Enlace a la categoría principal en el primer tercio del texto, con un anchor descriptivo.
- Enlaces a subcategorías cuando la guía habla de ellas.
- Enlaces a productos concretos solo si son estables, no de temporada.
- Revisión periódica de guías antiguas, que a menudo enlazan a categorías que ya no existen o redirigen.

Qué guías escribir para que alimenten las categorías con demanda lo explico en el [keyword research para tienda online](/blog/keyword-research-tienda-online).

## Anchor text y tipos de enlaces internos

El anchor text es el texto visible del enlace, y le dice a Google de qué trata la página de destino. En enlaces internos puedes ser descriptivo sin miedo, a diferencia de lo que pasa con los enlaces externos. Lo que sí conviene evitar:

- Anchors vacíos de significado: «ver más», «aquí», «clic».
- El mismo anchor apuntando a dos URLs distintas, por ejemplo «zapatillas de trail» hacia la categoría y hacia una guía. Le das a Google dos candidatas para la misma búsqueda.
- Usar siempre la misma frase exacta. Las variaciones naturales («zapatillas para montaña», «calzado de trail») describen mejor la página.

| Tipo de enlace | Dónde está | Para qué sirve | Error típico |
|---|---|---|---|
| Menú principal | Todas las páginas | Marcar las categorías prioritarias | Enlazar cientos de URLs por igual |
| Migas de pan | Categorías y fichas | Reforzar la jerarquía hacia arriba | Ruta distinta según por dónde entra el usuario |
| Categoría a subcategoría | Plantilla de categoría | Bajar autoridad al siguiente nivel | Subcategorías solo como filtro |
| Paginación | Categorías largas | Que las fichas del fondo reciban enlaces | Scroll infinito sin enlaces reales |
| Categorías relacionadas | Categoría | Repartir en horizontal | No existir |
| Productos relacionados | Ficha | Conectar fichas entre sí | Cargado por JavaScript tras un clic |
| Guías del blog | Artículos | Llevar autoridad a categorías | Guías sin enlaces a la tienda |
| Pie de página | Todas las páginas | Páginas legales y de servicio | Usarlo como segundo menú |

## Cómo auditar el enlazado interno

### Con Screaming Frog

Screaming Frog es un rastreador que recorre tu tienda como un buscador. Lo que miro:

- **Crawl Depth:** distribución de URLs por profundidad. Filtro las fichas a cinco o más clics.
- **Inlinks y Unique Inlinks:** ordeno las categorías por enlaces internos únicos recibidos y lo comparo con su facturación en GA4. Si la categoría que más vende recibe menos enlaces que la de outlet, hay que mover algo.
- **Páginas huérfanas:** conectando el sitemap, GA4 y Search Console al rastreo y ejecutando el análisis de rastreo (Crawl Analysis), lista las URLs que existen pero no reciben enlaces.
- **Anchors:** la exportación de todos los enlaces internos me deja revisar qué texto usa cada enlace hacia las categorías clave.

Si la tienda depende de JavaScript, comparo un rastreo con renderizado y otro sin él: la diferencia muestra cuánto enlazado depende de que se ejecuten scripts.

### Con Search Console

El informe Enlaces, en su apartado de enlaces internos, muestra las páginas más enlazadas. No es exhaustivo, pero da una foto rápida. Si arriba aparecen el carrito, el login y la política de privacidad, y tus categorías principales están lejos, el reparto lo deciden las plantillas y no tus prioridades.

Este análisis forma parte de cualquier [checklist de auditoría SEO para ecommerce](/blog/checklist-auditoria-seo-ecommerce), y encaja con el resto de palancas que explico en la guía de [SEO para ecommerce](/blog/seo-ecommerce).

## Qué haría yo en tu tienda

1. **Rastrear la tienda completa y cruzarla con la facturación por categoría** para ver si los enlaces siguen al negocio.
2. **Reducir y ordenar el menú** a las categorías y subcategorías con demanda real.
3. **Arreglar las migas de pan** para que haya una ruta principal por producto, con su BreadcrumbList.
4. **Servir en el HTML los bloques de relacionados y de categorías relacionadas**, con criterio de subcategoría y complementarios.
5. **Enlazar las guías del blog a sus categorías** y recuperar o retirar las páginas huérfanas.

Puedo hacer el análisis y también implementarlo sobre tu plataforma. Si quieres ver cómo está repartido el enlazado de tu tienda, [pide un diagnóstico gratis](/diagnostico) o mira el alcance de la [auditoría SEO y GEO](/servicios/auditoria-seo-geo).

## Preguntas frecuentes

### ¿Qué son los enlaces internos en SEO?

Son los enlaces que van de una página de tu web a otra de la misma web. Sirven para que Google descubra tus URLs, entienda su jerarquía y sepa de qué trata cada una por el texto del enlace.

### ¿Cuántos enlaces internos debe tener una página de mi tienda?

No hay una cifra correcta. Lo que importa es que cada enlace tenga sentido para el usuario y que las páginas prioritarias reciban más enlaces que las secundarias. Un menú con cientos de enlaces diluye la señal tanto como una ficha que no enlaza a nada.

### ¿Las breadcrumbs ayudan al SEO de una tienda online?

Sí. Cada miga es un enlace hacia la categoría padre desde todas sus fichas, lo que refuerza la jerarquía, y el marcado BreadcrumbList la hace explícita. Lo importante es una ruta principal por producto y un marcado que coincida con lo visible.

### ¿Los productos relacionados cuentan como enlaces internos para Google?

Cuentan si son enlaces HTML presentes en la página cuando Google la procesa. Si el bloque se carga por JavaScript tras un clic o un scroll, puede que Google no los vea. Por eso recomiendo servirlos desde la plantilla.

### ¿Qué es una página huérfana y cómo la encuentro?

Es una URL publicada que no recibe ningún enlace interno. Se encuentra cruzando un rastreo de tu web con el sitemap, GA4 y Search Console: las URLs que aparecen en esas fuentes pero no en el rastreo son huérfanas. Después decides si enlazarlas, redirigirlas o retirarlas.

### ¿Debo usar nofollow en enlaces internos para repartir autoridad?

No suele ser buena idea. Google trata el nofollow como una pista y no como una orden, y usarlo para esculpir la autoridad interna no funciona como mucha gente cree. Si no quieres que una página reciba peso, lo correcto es no enlazarla tanto o decidir si debe indexarse.
