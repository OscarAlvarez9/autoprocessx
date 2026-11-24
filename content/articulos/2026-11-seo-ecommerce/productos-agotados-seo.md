---
slug: productos-agotados-seo
fecha: 2026-11-23
titulo: Productos agotados y descatalogados: qué hacer para no perder SEO
seoTitle: Productos agotados y SEO: qué hacer con cada ficha y URL
metadescripcion: Productos agotados y SEO: cuándo mantener la URL, cuándo redirigir con 301, cuándo usar 410 y cómo evitar soft 404 en tu tienda online.
keyword: productos agotados seo
secundarias: [producto agotado seo, productos descatalogados seo, redirección producto descatalogado, soft 404 ecommerce]
imageScene: A dark wooden desk under warm dim light with an empty cardboard product box, a few price tags and a hand-drawn decision tree on paper with arrows branching into three boxes, a pencil and a small stack of index cards, no people, no screens, no logos.
---

Con los productos agotados el SEO depende de una pregunta: ¿el producto va a volver? Si vuelve, mantén la URL activa, marca la disponibilidad como agotada y ofrece aviso de reposición. Si no vuelve y hay un sustituto claro, redirige con 301 al producto o a la categoría más cercana; si no hay sustituto ni tráfico ni enlaces, devuelve un 410 o un 404.

Parece una decisión menor, pero en una tienda que ya vende se repite cada semana: entran y salen referencias, los proveedores descatalogan modelos y las tallas se agotan. Sin una regla, cada producto acaba como lo deja la plataforma por defecto.

Cuando audito una tienda, aquí suelo encontrar tráfico perdido sin que nadie lo haya notado: fichas con enlaces borradas y en 404, productos redirigidos a la home o fichas agotadas que Google trata como páginas vacías.

## Las situaciones posibles de un producto agotado y qué hacer en cada una

No hay una respuesta única para un producto agotado SEO. Hay cinco situaciones distintas y cada una tiene su tratamiento. Esta es la tabla que uso como criterio:

| Situación | Qué hacer con la URL | Disponibilidad en el marcado | Detalle clave |
|---|---|---|---|
| Agotado temporalmente, vuelve | Mantener la URL indexable, código 200 | OutOfStock o BackOrder | Aviso de reposición y alternativas visibles |
| Descatalogado con sustituto claro | Redirección 301 al sustituto | No aplica | El sustituto debe resolver la misma necesidad |
| Descatalogado sin sustituto, con tráfico o enlaces | Mantener un tiempo como página informativa o 301 a la categoría | Discontinued si se mantiene | Revisar qué consultas y enlaces recibe |
| Descatalogado sin sustituto, sin tráfico ni enlaces | 410 o 404 | No aplica | Quitarlo del sitemap y de los enlaces internos |
| Producto de temporada | Mantener la URL todo el año | OutOfStock fuera de temporada | Conserva el historial para la próxima temporada |

La lógica: una URL con señales acumuladas (enlaces, posiciones, historial) no se tira sin motivo, y una que no aporta nada no se mantiene por mantenerla.

## Producto agotado temporalmente: mantener la URL y decirlo bien

Si el producto va a volver, la ficha se queda como está: misma URL, código de respuesta 200, indexable y en el sitemap. Borrarla o ponerla en noindex mientras dura la rotura de stock te obliga a reconstruir posiciones cuando vuelva, y eso lleva tiempo.

Lo que sí cambia es cómo comunicas la falta de stock, a la persona y a la máquina:

- **En el marcado Offer**, la propiedad availability debe decir la verdad: OutOfStock si no hay unidades, BackOrder si aceptas pedidos y lo sirves cuando llegue, PreOrder si es un lanzamiento. Si el marcado dice InStock y la página dice agotado, tienes una incoherencia que afecta a los resultados enriquecidos y a tu feed. Lo explico en [datos estructurados para ecommerce](/blog/datos-estructurados-ecommerce).
- **Aviso de reposición**: un botón para dejar el correo y recibir un aviso. Convierte una visita perdida en un contacto.
- **Fecha estimada**, si la conoces. «Próximamente» no dice nada.
- **Alternativas visibles**: productos similares en stock, arriba, no al final de la página.

Y en la categoría, mueve los agotados detrás de los disponibles: la parrilla tiene que enseñar lo que se puede comprar.

## Productos descatalogados y SEO: redirección al sustituto o a la categoría

Cuando un producto no va a volver, la decisión depende de si existe algo que cubra la misma necesidad. La redirección de un producto descatalogado con 301 (permanente) pasa las señales de la URL antigua a la nueva y lleva al usuario a algo útil.

### Cuándo redirigir al producto sustituto

Redirige a otro producto solo cuando sea un sustituto real: el modelo nuevo de la misma gama, la misma referencia con otro código de fabricante o el equivalente directo. Un ejemplo genérico: una tienda de electrodomésticos que deja de vender la versión de un año de un modelo y empieza a vender la siguiente puede redirigir una a la otra sin problema.

Si el sustituto es solo «parecido», mejor no: quien aterriza en algo de distinta marca y uso no ha encontrado lo que buscaba, y Google puede tratar esa redirección como si la página hubiera desaparecido.

### Cuándo redirigir a la categoría

Si no hay sustituto directo pero el producto pertenecía a una categoría con surtido equivalente, la redirección 301 a esa categoría (la más específica posible) es una buena salida. «Botas de montaña impermeables» es mejor destino que «Calzado», y «Calzado» es mejor que la home.

Lo que no recomiendo es redirigir en masa todos los descatalogados a la home. Para el usuario es confuso y Google puede interpretarlo como un soft 404, con lo que pierdes lo que querías conservar.

### Cuándo mantener la ficha aunque no vuelva

Hay un caso intermedio: descatalogados que la gente sigue buscando, como recambios o modelos que se comparan. A veces conviene mantener la ficha como página informativa, con disponibilidad Discontinued, un aviso claro y enlaces al modelo actual o a la categoría. Se decide caso a caso, según el tráfico y las consultas de la URL.

## Sin sustituto, sin tráfico y sin enlaces: 410 o 404

Si un producto no vuelve, no tiene sustituto, no recibe tráfico orgánico y no tiene enlaces externos, no hay nada que conservar. En ese caso la URL puede devolver un 410 (eliminado de forma permanente) o un 404 (no encontrado).

Las dos funcionan. El 410 comunica de forma más explícita que la eliminación es intencionada y definitiva, y por eso lo prefiero cuando la plataforma lo permite. A largo plazo, Google acaba retirando del índice ambas.

Lo importante es lo que va alrededor:

- Quitar la URL del sitemap.
- Eliminar los enlaces internos que apuntan a ella (desde categorías, fichas relacionadas, contenidos del blog).
- Que la página de error sea útil: buscador, categorías principales y productos destacados, para que quien llegue no se vaya.

Lo que nunca hago es eliminar fichas en masa sin revisar antes el tráfico y los enlaces de cada una.

## Productos de temporada y variantes agotadas

### Productos de temporada

Un producto que solo se vende en una época (bañadores, decoración de Navidad, material escolar) no está descatalogado: está fuera de temporada. Mantén la URL todo el año, con la disponibilidad como OutOfStock o PreOrder cuando corresponda y un mensaje que explique cuándo vuelve.

Lo mismo con las categorías de temporada: una URL fija de «Black Friday» reutilizada cada año acumula historial; una nueva cada año empieza de cero.

### Variantes agotadas

Si una talla o un color concreto se agota, la ficha principal sigue viva mientras haya otras variantes disponibles. La variante agotada se muestra deshabilitada en el selector (con opción de aviso de reposición si la vas a reponer), y el marcado de cada variante refleja su propia disponibilidad.

Si las variantes tienen URL propia e indexable, aplica la tabla de arriba a cada una, aunque en la mayoría de tiendas lo razonable es que las variantes canonicalicen hacia el producto principal. Cómo decidir si una variante merece URL propia lo trato en la guía de [ficha de producto SEO](/blog/ficha-de-producto-seo).

## Soft 404 en ecommerce: qué es y cómo evitarlo

Un soft 404 es una página que devuelve un código 200 (todo correcto) pero que Google interpreta como si no existiera: vacía, sin contenido útil o con un mensaje del tipo «producto no disponible» y poco más. Google la trata como un error y no la indexa, aunque tu servidor diga que está bien.

En ecommerce los soft 404 aparecen sobre todo en tres casos:

- **Fichas agotadas casi vacías**: la plantilla oculta precio, descripción y galería cuando no hay stock y solo queda un «agotado».
- **Categorías sin productos**: una categoría que se queda a cero y muestra «no hay productos que coincidan».
- **Redirecciones masivas a la home o a páginas genéricas** que no tienen relación con la URL original.

La solución: la ficha agotada mantiene su contenido completo con aviso y alternativas, la categoría vacía de forma permanente sale del índice y cada redirección lleva a algo equivalente. Si el producto ya no existe, mejor un 404 o 410 honesto que una página vacía con código 200.

## Cómo detectar productos agotados con problemas de SEO a escala

En una tienda con miles de referencias no puedes revisar ficha por ficha. Estas son las fuentes que cruzo:

- **Search Console, informe de indexación de páginas**: los motivos «Soft 404», «No encontrada (404)» y «Página con redirección» filtrados por la carpeta de productos. Si crecen de golpe, alguien ha dado de baja productos sin regla.
- **Search Console, informe de rendimiento**: exporta las URLs de producto con clics o impresiones en los últimos meses. Si alguna de esas URLs está agotada o eliminada, es prioritaria.
- **Rastreo con Screaming Frog**: rastrea la tienda y extrae el texto de disponibilidad de cada ficha con una extracción personalizada. Así obtienes la lista de fichas agotadas, sus códigos de respuesta y cuántos enlaces internos reciben.
- **Exportación del catálogo**: cruza el stock y el estado de cada referencia con lo anterior. Con esa tabla ves qué productos agotados tienen tráfico, cuáles llevan meses sin stock y cuáles ya deberían tener una decisión tomada.

El resultado es una acción por URL: mantener, redirigir o eliminar. Este cruce forma parte del [checklist de auditoría SEO](/blog/checklist-auditoria-seo-ecommerce).

## Cómo automatizar la regla en el catálogo

Lo que de verdad evita perder tráfico es que la decisión se aplique sola cada vez que un producto cambia de estado. Se puede automatizar porque depende de datos que ya tienes: stock, fecha de reposición, estado en el proveedor, tráfico de la URL y existencia de sustituto.

Un flujo típico funciona así:

1. Cuando el stock de un producto llega a cero, se comprueba si hay fecha de reposición. Si la hay, se mantiene la ficha, se actualiza la disponibilidad en el marcado y se activa el aviso de reposición.
2. Si el proveedor lo marca como descatalogado, se busca un sustituto por atributos (misma categoría, marca, gama de precio) y se propone la redirección para revisión.
3. Si no hay sustituto, se consulta el tráfico de la URL en Search Console. Sin tráfico ni enlaces, se marca para 410 y se quita del sitemap; con tráfico, se deja como página informativa o se redirige a la categoría.
4. Cada cambio queda registrado para poder revertirlo.

Es el tipo de trabajo que monto en el [sistema de automatización y gestión de productos](/servicios/automatizacion-gestion-productos). En el caso de [Marea](/casos-de-exito/marea-es), una tienda de relojes y joyería en WooCommerce con 2.293 referencias, el sistema tiene 25 automatizaciones en n8n y ha hecho cerca de 9.500 escrituras sobre el catálogo con cero errores, siempre simuladas antes, con copia y verificadas.

## Qué haría yo en tu tienda

1. **Inventario de la situación actual**: cruzar el catálogo con Search Console para saber cuántas fichas agotadas, descatalogadas, en 404 o con soft 404 tienes, y cuáles reciben tráfico o enlaces.
2. **Rescatar lo que tiene valor**: recuperar o redirigir las URLs eliminadas que tenían tráfico o enlaces externos, empezando por las que más facturaban.
3. **Corregir la plantilla de agotado**: que la ficha sin stock mantenga su contenido, marque bien la disponibilidad y muestre alternativas en el primer scroll.
4. **Escribir la regla y automatizarla**: convertir la tabla de decisión en un flujo que se ejecute solo cada vez que cambia el stock o el estado de un producto.
5. **Vigilar cada mes** los motivos de exclusión en Search Console filtrados por fichas.

Puedo analizarlo con tus datos e implementarlo en tu plataforma. Si quieres saber primero cuánto tráfico se escapa por aquí, empieza por el [diagnóstico gratuito](/diagnostico) o por una [auditoría SEO y GEO](/servicios/auditoria-seo-geo) completa. El contexto general está en la guía de [SEO para ecommerce](/blog/seo-ecommerce).

## Preguntas frecuentes

### ¿Es malo para el SEO tener productos agotados?

No, si los gestionas bien. Un producto agotado temporalmente puede mantener su URL y sus posiciones siempre que la ficha conserve su contenido, marque la disponibilidad correcta y ofrezca alternativas. El problema aparece cuando se borran, se dejan vacías o se redirigen todas a la home.

### ¿Debo poner noindex a un producto agotado?

Si va a volver, no. Ponerle noindex hace que pierda su presencia en el índice y tendrás que recuperarla cuando haya stock otra vez. El noindex solo tiene sentido en casos muy concretos, como fichas duplicadas o sin ningún valor propio.

### ¿Qué redirección uso para un producto descatalogado?

Una redirección 301, porque el cambio es permanente. El destino debe ser el sustituto directo si existe o, si no, la categoría más específica que tenga surtido equivalente. Evita redirigir a la home y evita cadenas de varias redirecciones.

### ¿Qué es un soft 404 en ecommerce?

Es una página que responde con código 200 pero que Google considera vacía o inexistente, por ejemplo una ficha agotada que solo muestra «no disponible» o una categoría sin productos. Google no la indexa y la reporta en Search Console como Soft 404. Se evita manteniendo el contenido útil o devolviendo un 404 o 410 real cuando la página ya no existe.

### ¿Es mejor un 404 o un 410 para productos que ya no vendo?

Ambos sirven para que Google retire la URL del índice. El 410 indica de forma explícita que la eliminación es definitiva, por eso lo prefiero cuando la plataforma lo permite.

### ¿Cómo encuentro todos los productos descatalogados que tienen tráfico?

Exporta desde Search Console las URLs de producto con clics e impresiones y crúzalas con el stock de tu catálogo. Las que tienen tráfico y están agotadas o eliminadas son tu prioridad.
