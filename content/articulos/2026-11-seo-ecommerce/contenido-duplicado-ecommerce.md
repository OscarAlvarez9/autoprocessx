---
slug: contenido-duplicado-ecommerce
fecha: 2026-11-23
titulo: Contenido duplicado en ecommerce: descripciones de fabricante y cómo arreglarlo
seoTitle: Contenido duplicado ecommerce: causas y cómo arreglarlo
metadescripcion: Contenido duplicado en ecommerce: variantes, filtros y descripciones del fabricante. Cómo detectarlo, cuándo usar canonical y qué reescribir primero.
keyword: contenido duplicado ecommerce
secundarias: [descripciones duplicadas productos, descripción del fabricante seo, contenido duplicado seo]
imageScene: A dark wooden desk in warm dim light with two nearly identical printed product sheets laid side by side, one marked with hand-drawn circles and arrows pointing to a single box on a sketched diagram, a red pencil and a paper clip; no people, no screens, no logos.
---

El contenido duplicado en ecommerce aparece de dos formas: dentro de tu tienda, cuando la misma página es accesible desde varias URLs (variantes, filtros, parámetros, productos en varias categorías), y fuera de ella, cuando usas la descripción del fabricante que también publican decenas de tiendas. La primera se arregla con decisiones técnicas: canonical, redirecciones y no generar URLs que no necesitas. La segunda se arregla aportando información propia en las fichas que más importan, empezando por las que ya venden o ya reciben impresiones.

Casi todas las tiendas que audito tienen las dos a la vez. Y casi siempre se trata como un único problema, cuando en realidad tienen causas, consecuencias y soluciones distintas. Mezclarlas lleva a errores caros: reescribir descripciones de productos cuyo problema real era que existían en cinco URLs, o meter canonical masivos para tapar textos que son idénticos a los de la competencia.

Conviene también quitarle dramatismo. El contenido duplicado no suele traducirse en una sanción manual. Lo que provoca es que Google tenga que elegir qué versión mostrar, que reparta señales entre varias URLs y que, cuando tu ficha es igual que la de otras veinte tiendas, no tenga ningún motivo para elegirte a ti.

## Contenido duplicado interno: la misma página en varias URLs

El duplicado interno es el que genera tu propia tienda. Ningún redactor lo ha copiado: lo crean la plataforma, el tema o la forma en que está montado el catálogo. Estas son las fuentes que más veo.

### Variantes con URL propia

Una camiseta en cinco colores puede existir como cinco fichas independientes con la misma descripción y solo el color cambiado. Si nadie busca esa camiseta por color, son cinco páginas compitiendo por lo mismo. Si sí se busca por color (pasa en algunos sectores, como calzado o pintura), puede tener sentido mantenerlas separadas, pero cada una necesita algo propio. La decisión entre una ficha con selector de variantes o fichas separadas la explico en la guía de [ficha de producto SEO](/blog/ficha-de-producto-seo).

### Filtros, ordenación y parámetros

Cada combinación de filtro u orden puede generar una URL nueva con prácticamente el mismo listado: "?orden=precio", "?color=negro&talla=42", "?vista=lista". Para Google, muchas de esas URLs son variaciones del mismo contenido. Cómo decidir cuáles merecen indexarse está explicado a fondo en [navegación facetada y SEO](/blog/navegacion-facetada-seo).

### Paginación mal configurada

Las páginas 2, 3 y siguientes de una categoría no son contenido duplicado si muestran productos distintos. El problema aparece cuando todas repiten el mismo texto de cabecera largo o cuando la plataforma genera URLs alternativas para la misma página. Lo trato en detalle en [paginación SEO en ecommerce](/blog/paginacion-seo-ecommerce).

### Versiones del dominio

- **http y https**, si las dos responden sin redirigir.
- **www y sin www**, por la misma razón.
- **Barra final**: "/zapatillas" y "/zapatillas/" devolviendo ambas un 200.
- **Mayúsculas y minúsculas** en URLs que el servidor acepta de las dos formas.

Esto se arregla con redirecciones 301 a una única versión y es de lo primero que compruebo, porque es barato y afecta a todo el sitio.

### Productos en varias categorías

Un producto que está en "Ofertas", "Novedades" y "Zapatillas trail" puede tener tres URLs si la plataforma incluye la ruta de categoría en la URL del producto. Shopify, por ejemplo, puede generar rutas del tipo /collections/nombre/products/producto que apuntan con canonical a /products/producto; lo importante es que tu tema enlace a la URL canónica y no a la larga. En WooCommerce y Magento depende de la configuración de enlaces permanentes y de si la categoría se incluye en la ruta del producto.

## Contenido duplicado externo: la descripción del fabricante

El duplicado externo es el que comparte tu tienda con otras webs. El caso típico es la descripción del fabricante: llega con el feed o el catálogo del proveedor, se importa tal cual y acaba publicada en tu ficha, en la de tus competidores, en marketplaces y en la propia web de la marca.

Desde el punto de vista del SEO, la descripción del fabricante no es un error técnico. Es un problema de diferenciación. Cuando diez páginas dicen exactamente lo mismo sobre un producto, Google tiende a mostrar una o pocas y el resto quedan en segundo plano. Las que suelen ganar son las de mayor autoridad: la marca, el marketplace o la tienda grande. Si tu tienda no es ninguna de esas, competir con el mismo texto es competir en desventaja.

Lo mismo aplica a los motores generativos. Si tu ficha no contiene ningún dato que no esté en otras veinte páginas, no hay ninguna razón para que una respuesta generada te cite a ti.

## Canonical, noindex o consolidar: cuándo usar cada uno

Para el duplicado interno hay tres herramientas principales. La confusión entre ellas es la causa de muchos problemas que veo en auditorías.

| Situación | Qué uso | Por qué |
|---|---|---|
| Varias URLs para la misma página y solo una debe existir (http/https, www, barra final) | Redirección 301 | La URL duplicada no tiene razón de ser; la redirección consolida señales |
| Varias URLs accesibles que tienen que seguir existiendo para el usuario (orden, parámetros, producto dentro de categoría) | rel=canonical a la versión principal | El usuario la necesita, pero Google debe quedarse con una |
| Páginas útiles para navegar que no quieres en el índice y no tienen versión principal clara (búsqueda interna, algunos filtros) | noindex, follow | Sale del índice pero sus enlaces se siguen |
| Varias fichas casi idénticas que nadie busca por separado (variantes sin demanda propia) | Consolidar en una ficha con selector y 301 desde las otras | Una página fuerte en lugar de varias débiles |

Tres matices importantes:

- **El canonical es una indicación, no una orden.** Google lo trata como una señal fuerte, pero puede elegir otra URL si el resto de señales (enlaces internos, sitemap, redirecciones) apunta a otra parte. Coherencia: enlaza internamente y declara en el sitemap la misma URL que pones como canónica.
- **No combines canonical hacia otra URL y noindex en la misma página.** Son señales contradictorias. Google, en su documentación sobre [cómo especificar una URL canónica](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), desaconseja usar noindex para elegir la canónica dentro de un mismo sitio.
- **robots.txt no sirve para canonicalizar.** Si bloqueas una URL, Google no puede leer su canonical ni su noindex, y aun así podría indexarla sin contenido.

## Cómo detectar contenido duplicado en ecommerce

No hace falta intuirlo. Con tres fuentes tienes una foto bastante completa.

### Search Console

En el informe de indexación de páginas, revisa estos estados:

- **"Duplicada: el usuario no ha indicado ninguna versión canónica"**: Google ha encontrado duplicados y ha elegido él la versión buena porque tú no la has indicado.
- **"Duplicada: Google ha elegido una versión canónica diferente a la del usuario"**: has puesto un canonical, pero Google no te hace caso. Suele indicar señales contradictorias.
- **"Página alternativa con etiqueta canónica adecuada"**: normalmente es correcto; son las URLs que apuntan bien a su canónica. Solo preocupa si aparecen páginas que deberían indexarse por sí mismas.

Con la herramienta de inspección de URLs puedes ver, para una URL concreta, qué canónica has declarado tú y cuál ha elegido Google.

### Screaming Frog

Un rastreo completo te muestra títulos, H1 y meta descripciones repetidos, URLs con canonical apuntando a otra parte y, si activas la detección de casi duplicados, páginas con contenido muy parecido. Es la forma más rápida de ver patrones: si 400 fichas comparten título, el problema está en la plantilla, no en 400 productos.

### Búsquedas en Google

Para el duplicado externo, copia una frase concreta de una de tus descripciones y búscala entre comillas. Verás cuántas webs publican el mismo texto. Con el operador "site:tudominio.com" seguido de un nombre de producto puedes ver además si Google tiene indexadas varias URLs tuyas para el mismo artículo.

## Qué descripciones duplicadas de productos reescribir primero

En una tienda con miles de referencias, reescribir todas las descripciones a mano no es realista ni tiene sentido. Muchas fichas nunca van a recibir búsquedas. Priorizo así:

1. **Productos que más venden.** Son los que más te cuesta perder y donde una mejora en visibilidad se nota antes en facturación.
2. **Productos con impresiones y pocos clics en Search Console.** Google ya los considera relevantes; una ficha más completa puede mejorar su posición o su tasa de clics.
3. **Productos con margen alto o estratégicos** para el negocio, aunque hoy vendan poco.
4. **Categorías y subcategorías.** Sus textos también suelen venir copiados o vacíos, y mueven más tráfico que cualquier ficha individual.
5. **El resto del catálogo**, con plantillas y datos, no con redacción manual.

Una tienda de material de oficina con 5.000 referencias puede descubrir que unos pocos cientos de productos concentran casi todas las ventas e impresiones. Ese es el primer lote.

## Qué añadir para que una descripción del fabricante deje de ser duplicada

No se trata de reescribir el texto del fabricante con sinónimos. Cambiar palabras no aporta nada nuevo. Se trata de añadir información que solo tienes tú: para quién es y para quién no, preguntas reales de clientes, especificaciones completas en tabla, comparativas con el modelo hermano, condiciones de envío y devolución. La estructura que uso está en la guía de [ficha de producto SEO](/blog/ficha-de-producto-seo), así que aquí no la repito.

La idea de fondo: el texto del fabricante puede seguir como base técnica. El problema no es que exista, es que sea lo único que hay.

## Hacerlo a escala: plantillas, datos del catálogo y revisión humana

Cuando el catálogo es grande, el camino razonable es trabajar con plantillas alimentadas por datos estructurados del propio catálogo. Si tus productos tienen bien rellenos atributos como material, medidas, uso, compatibilidad o garantía, una plantilla puede generar una primera versión de la descripción, el title y la tabla de especificaciones con información concreta para cada referencia.

La automatización ayuda mucho en esa parte: extraer atributos, generar borradores, detectar fichas con campos vacíos y escribir los cambios en la tienda sin hacerlo a mano. Pero los borradores los revisa una persona antes de publicarse, sobre todo en los productos prioritarios. Un texto generado sin revisión puede contener datos incorrectos, y en una ficha de producto un dato incorrecto es un problema comercial, no solo de SEO.

Esto es lo que monto en el [sistema de gestión de catálogo](/servicios/automatizacion-gestion-productos). En el caso de [marea.es](/casos-de-exito/marea-es), una tienda de relojes y joyería en WooCommerce con 2.293 referencias, el sistema funciona con 25 automatizaciones en n8n y lleva cerca de 9.500 escrituras sobre el catálogo con cero errores, porque cada cambio se simula antes, se hace con copia y se verifica después. Ese control es lo que permite trabajar a escala sin miedo a romper fichas.

## Qué haría yo en tu tienda

1. **Separar el problema en dos**: rastreo completo y revisión de Search Console para el duplicado interno, y búsquedas de frases exactas para medir cuánto texto compartes con otras webs.
2. **Arreglar primero lo técnico**: redirecciones de versiones del dominio, canonical coherentes con enlaces internos y sitemap, y control de parámetros y variantes.
3. **Priorizar las fichas** por ventas, impresiones y margen, y definir con qué datos propios se va a enriquecer cada una.
4. **Montar plantillas y automatizaciones** sobre los datos del catálogo para preparar borradores, con revisión antes de publicar.
5. **Medir** en Search Console la evolución de los estados de duplicado y el rendimiento de las fichas trabajadas.

Puedo hacer el análisis y también la implementación en tu plataforma. Si quieres saber dónde está tu tienda, empieza por un [diagnóstico gratuito](/diagnostico). Y si buscas el contexto general, tienes la guía de [SEO para ecommerce](/blog/seo-ecommerce).

## Preguntas frecuentes

### ¿El contenido duplicado penaliza en SEO?

En la mayoría de casos no hay una sanción como tal. Lo que ocurre es que Google elige una versión y deja las demás fuera de los resultados, y reparte señales entre varias URLs en lugar de concentrarlas. Solo cuando el duplicado es manipulador, como copiar sitios enteros para posicionar, entra en terreno de spam.

### ¿Puedo usar la descripción del fabricante en mi tienda online?

Puedes usarla como base, sobre todo para datos técnicos. El problema es que sea el único contenido de la ficha, porque entonces tu página es igual a la de muchas otras tiendas. Añade información propia en los productos que más importan y deja la del fabricante como complemento.

### ¿Cómo encuentro descripciones duplicadas de productos en mi web?

Rastrea la tienda con Screaming Frog activando la detección de casi duplicados, y revisa en Search Console los estados que empiezan por "Duplicada". Para el duplicado con otras webs, busca entre comillas una frase de tu descripción en Google y mira cuántos resultados salen.

### ¿Qué es mejor para el contenido duplicado SEO, canonical o noindex?

Depende del caso. Si existe una versión principal clara, usa canonical hacia ella o una redirección si la URL duplicada no hace falta. El noindex es para páginas útiles para navegar que no quieres indexar y que no tienen versión principal. No los combines en la misma URL.

### ¿Las variantes de color y talla generan contenido duplicado?

Pueden generarlo si cada variante tiene su propia URL con el mismo texto. Si nadie busca la variante por separado, lo habitual es una ficha con selector. Si hay búsquedas reales por color o modelo, se pueden mantener separadas, pero cada una necesita contenido y datos propios.
