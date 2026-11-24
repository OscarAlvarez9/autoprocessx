---
slug: google-merchant-center-tienda
fecha: 2026-11-23
titulo: Fichas gratuitas de Google Shopping: cómo preparar el feed de productos de tu tienda
seoTitle: Feed Google Shopping: cómo prepararlo para fichas gratuitas
metadescripcion: Cómo preparar el feed de Google Shopping para las fichas gratuitas: atributos clave, conexión con Shopify o WooCommerce y rechazos típicos.
keyword: feed google shopping
secundarias: [feed de productos, google merchant center shopify, google merchant center woocommerce, woocommerce google shopping, shopify merchant center, fichas gratuitas google shopping]
imageScene: A dark wooden work desk in warm dim light with a hand-drawn paper sketch of a product table flowing through arrows into a box drawn with simple shapes, next to a small cardboard shipping box, a roll of blank barcode stickers and a pencil.
---
Para salir gratis en Google Shopping necesitas tres cosas: una cuenta de Merchant Center con tu web verificada, los envíos y devoluciones configurados y un feed de Google Shopping limpio, es decir, un archivo o conexión que lista cada producto con su identificador, título, precio, disponibilidad, imagen y enlace. Si esos datos coinciden con lo que se ve en la ficha de tu web, tus productos pueden aparecer en las fichas gratuitas sin pagar por clic.

Cuando reviso una tienda que ya vende, Merchant Center suele estar en uno de dos estados: nadie lo ha abierto nunca, o se configuró para una campaña hace tiempo y acumula productos rechazados que nadie mira. En los dos casos hay búsquedas con intención de compra en las que la tienda no aparece, y no hace falta pagar anuncios para empezar a recuperarlas.

Además, el feed de productos no es un trabajo aislado: es la información de tu catálogo contada otra vez para Google. Si el catálogo está ordenado, el feed sale casi solo.

## Fichas gratuitas de Google Shopping frente a anuncios de Shopping

Las fichas gratuitas (free listings) son resultados de producto orgánicos. Google los muestra en la pestaña Shopping y, según la consulta y el país, en otras superficies como Imágenes o la propia búsqueda, sin coste por clic. Los anuncios de Shopping usan el mismo feed, pero se pagan por clic desde Google Ads y ocupan posiciones reservadas.

- **Fichas gratuitas:** no pagas, no controlas la puja y Google decide cuándo mostrarlas según la relevancia y la calidad de tus datos.
- **Anuncios de Shopping o Performance Max:** pagas por clic, controlas presupuesto y segmentación, y necesitas Google Ads vinculado.
- **Lo que comparten:** el feed, las políticas y los rechazos. Un producto rechazado no sale ni gratis ni pagando.

Por eso conviene empezar por las fichas gratuitas aunque luego quieras anuncios.

## Qué necesita Merchant Center antes de subir un solo producto

Muchos problemas del tipo «mi feed no funciona» son en realidad problemas de configuración de la cuenta de Merchant Center.

### Cuenta, datos de empresa y web verificada

- **Datos de la empresa** coherentes con los que aparecen en tu web.
- **Sitio web verificado y reclamado**, con Search Console, una etiqueta HTML, Google Tag Manager o la integración de tu plataforma. La app de Shopify y el plugin oficial de WooCommerce suelen resolverlo por ti.
- **Contacto, condiciones de venta y política de devoluciones visibles en la web.** Google revisa que la tienda parezca un negocio real. Si falta información básica, el riesgo no es un producto rechazado, sino la cuenta suspendida por tergiversación (misrepresentation).

### Envíos y devoluciones

Los envíos se definen en la propia cuenta (tarifa fija, por peso o por importe) o producto a producto con el atributo shipping. Lo primero es más fácil de mantener; lo segundo solo compensa con casos particulares, como productos voluminosos.

Las devoluciones también se configuran en Merchant Center: plazo, coste y método. Tienen que coincidir con tu política publicada. Si en la web dices 30 días y en Merchant Center pones 14, estás dando dos versiones de la misma regla.

## Atributos clave de un feed de Google Shopping

Un feed de productos es una tabla (archivo XML, hoja de cálculo, API o integración de tu plataforma): una fila por producto o variante y una columna por atributo. La lista completa está en la [especificación de datos de producto de Google](https://support.google.com/merchants/answer/7052112); estos son los que deciden si un producto se publica y cómo se ve.

| Atributo | Qué es | Error típico que encuentro |
|---|---|---|
| id | Identificador único y estable | Cambiarlo al reimportar el catálogo y perder el historial |
| title | Título del producto | Nombre interno, mayúsculas o reclamos |
| description | Descripción en texto plano | Texto del fabricante sin datos o con HTML sin limpiar |
| link | URL de la ficha | Enlaces que redirigen o que no son la URL canonical |
| image_link | Imagen principal | Marcas de agua, texto promocional, imágenes pequeñas |
| availability | in_stock, out_of_stock, preorder o backorder | No coincide con la ficha |
| price | Precio con moneda, por ejemplo 49.90 EUR | Sin IVA en el feed y con IVA en la web |
| brand | Marca del producto | El nombre de la tienda en todos los productos |
| gtin / mpn | Código de barras (EAN) o referencia del fabricante | Vacío teniendo el EAN en el ERP |
| condition | new, refurbished o used | Omitido en reacondicionados |
| google_product_category / product_type | Categoría de Google y tu ruta de categorías | product_type vacío |
| item_group_id | Agrupa las variantes de un producto | Variantes sin agrupar |

La URL canonical es la versión que declaras como principal cuando varias URLs muestran el mismo contenido. El link del feed debería apuntar siempre a ella.

### Títulos y descripciones

El título es el atributo que más influye en qué búsquedas activan tu producto. Una estructura que funciona: marca, tipo de producto, atributo diferencial y variante. «Marca X sartén antiadherente 28 cm inducción» funciona mejor que «Sartén Gourmet Pro», porque se parece a lo que la gente escribe.

La descripción no necesita ser larga, sino concreta: medidas, materiales, compatibilidades y uso. Es el mismo criterio de la [ficha de producto SEO](/blog/ficha-de-producto-seo).

### Variantes con item_group_id

Una camiseta en cinco tallas y tres colores son quince filas, cada una con su id, precio, stock, imagen y atributos color y size, y todas con el mismo item_group_id. El link de cada variante debería abrir la ficha con esa variante seleccionada; si todas apuntan a la URL genérica, el precio o el stock que lee Google pueden no coincidir.

### GTIN, MPN e identifier_exists

El GTIN es el código de barras internacional (en Europa, el EAN de 13 dígitos). En productos de marca, Google lo usa para identificar el producto exacto. Si lo tienes en el ERP o en los datos del proveedor, envíalo. Si el producto es de fabricación propia y no tiene código, usa identifier_exists con valor no en lugar de inventarlo: un GTIN inválido da más problemas que no enviar ninguno.

## Cómo conectar Shopify y WooCommerce con Google Merchant Center

### Google Merchant Center en Shopify

En Shopify, la vía habitual es la app oficial Google & YouTube. Vincula la tienda con tu cuenta de Google, crea o conecta Merchant Center, ayuda a verificar el dominio y sincroniza los productos y sus cambios de precio y stock sin generar archivos.

Lo que reviso a mano en la conexión entre Shopify y Merchant Center:

- Código de barras en cada variante y marca informada (la app suele tomarla del campo de proveedor).
- Categoría de producto de Shopify asignada, que ayuda a mapear la de Google.
- Que no se sincronicen tarjetas regalo, muestras o productos de prueba.
- Políticas de la tienda publicadas antes de conectar.

Para más control sobre títulos o atributos hay apps de feed de terceros. El resto de ajustes está en la guía de [SEO para Shopify](/blog/seo-shopify).

### Google Merchant Center en WooCommerce

En WooCommerce hay dos caminos: el plugin oficial Google for WooCommerce, que sincroniza los productos con Merchant Center por API, o un plugin de feed de terceros que genera un XML con reglas y filtros que Merchant Center descarga de forma programada.

Para que WooCommerce y Google Shopping funcionen sin sorpresas, revisa:

- **Marca y GTIN:** según tu versión y tus plugins, pueden estar en campos nativos, atributos o campos personalizados. Si no se mapean bien, salen vacíos.
- **Variaciones:** cada una como fila propia con su item_group_id.
- **Impuestos:** precio con IVA si así lo muestras en la web.
- **Frecuencia:** un XML que se regenera una vez al día en una tienda con stock muy vivo es una fuente constante de rechazos.

Si estás comparando plataformas en general, tienes [Shopify vs WooCommerce para SEO](/blog/shopify-vs-woocommerce-seo).

## Rechazos típicos en el feed de productos y cómo arreglarlos

En Merchant Center cada producto aparece como aprobado, limitado o rechazado, con su motivo. Estos son los que más veo en las tiendas que audito.

### Precio o disponibilidad no coinciden con la página

Google rastrea la URL del link y la compara con el feed. Si el feed dice 39,90 € y la página 44,90 €, o en stock frente a agotado, lo marca como discrepancia. Causas habituales: feed menos actualizado que la tienda, promociones que no llegan al feed o precios sin IVA.

El arreglo: más frecuencia de actualización, rebajas con sale_price y datos estructurados Product correctos en la ficha. Las actualizaciones automáticas de artículos de Merchant Center usan ese marcado para corregir pequeñas diferencias, pero solo si es fiable.

### GTIN ausente o inválido

Un producto de marca sin GTIN puede publicarse con visibilidad limitada; uno con GTIN incorrecto suele acabar rechazado. Saca los EAN reales del proveedor o del ERP, valídalos y usa identifier_exists solo donde de verdad no exista código.

### Imágenes

Texto promocional superpuesto («-20 %», «envío gratis»), marcas de agua, imágenes de marcador tipo «foto no disponible» o tamaños demasiado pequeños. La imagen principal debe mostrar el producto limpio; las fotos de ambiente van en additional_image_link, también sin textos promocionales.

### Políticas y página de destino

Categorías restringidas (alcohol, ciertos suplementos, productos sanitarios) o páginas que no cargan o redirigen a la home. No hay atajo: leer el motivo, corregir y solicitar revisión.

## Feed, ficha y datos estructurados: tres versiones de la misma verdad

Lo que más rechazos evita es la coherencia. El mismo producto existe en la ficha, en el marcado Product y Offer y en el feed. Si los tres dicen lo mismo (nombre, precio, moneda, disponibilidad, GTIN y marca), Google puede confiar en tus datos. Si no, tendrás rechazos intermitentes que nadie sabe explicar.

Mi recomendación es que los tres salgan del catálogo de la tienda, nunca de una hoja de cálculo paralela que alguien olvida actualizar en rebajas. En la guía de [datos estructurados para ecommerce](/blog/datos-estructurados-ecommerce) detallo qué propiedades revisar para que el marcado coincida con el feed.

Un feed bien hecho sirve también para asistentes de compra con IA; ese ángulo está en el [feed de producto para la IA](/blog/feed-producto-ia). Y las fichas gratuitas son una pieza más del [SEO para ecommerce](/blog/seo-ecommerce): no sustituyen al posicionamiento de categorías y fichas, pero se apoyan en los mismos datos limpios.

## Automatizar la calidad del feed desde el catálogo

A partir de unos cientos de referencias, o con precios y stock que cambian a diario, revisar Merchant Center a mano no escala. La calidad hay que controlarla en el catálogo, antes de que el dato salga hacia Google.

Lo que suelo automatizar:

- **Validación al crear o editar un producto:** sin marca, sin GTIN válido o sin imagen principal, se queda en revisión.
- **Títulos normalizados** con una plantilla por categoría, revisada antes de aplicarse.
- **Precio y stock sincronizados** al ritmo de tu rotación, no con un feed diario fijo.
- **Avisos de rechazos nuevos**, agrupados por motivo.

Es el mismo enfoque de trabajo sobre el catálogo que apliqué en [el caso de Marea](/casos-de-exito/marea-es), una tienda de relojes y joyería en WooCommerce con 2.293 referencias: 25 automatizaciones en n8n y cerca de 9.500 escrituras sobre el catálogo con cero errores, simuladas antes, con copia y verificadas. Si tu catálogo tiene problemas parecidos, el [sistema de gestión de productos automatizado](/servicios/automatizacion-gestion-productos) está pensado para eso.

## Qué haría yo en tu tienda

1. **Revisar la cuenta:** verificación del sitio, envíos, devoluciones, datos de empresa y fichas gratuitas activadas.
2. **Exportar el diagnóstico de productos** y agrupar los problemas por motivo y volumen. Normalmente unas pocas causas explican la mayoría de rechazos.
3. **Corregir en origen:** marca, GTIN, títulos e imágenes en el catálogo, y comprobar que el marcado Product coincide con el feed.
4. **Ajustar la integración** para que precio y stock lleguen con la frecuencia necesaria.
5. **Automatizar el control** para detectar errores al crear el producto y no semanas después.

Puedo hacer el análisis y también la implementación sobre tu plataforma actual. Si quieres saber en qué estado está tu feed, [pide un diagnóstico gratis](/diagnostico).

## Preguntas frecuentes

### ¿Las fichas gratuitas de Google Shopping son realmente gratis?

Sí. Aparecer en ellas no tiene coste por clic ni por impresión. Necesitas una cuenta de Merchant Center bien configurada y un feed que cumpla las políticas de Google.

### ¿Necesito Google Ads para salir en Google Shopping?

Para las fichas gratuitas, no. Basta con Merchant Center y la publicación en superficies gratuitas activada. Google Ads solo hace falta para anuncios de Shopping o campañas Performance Max.

### ¿Cómo conecto Google Merchant Center con Shopify?

Con la app oficial Google & YouTube, que vincula tu cuenta de Google, ayuda a verificar el dominio y sincroniza los productos automáticamente. Antes, revisa que cada variante tenga código de barras, que la marca esté informada y que las políticas estén publicadas.

### ¿Qué plugin uso para conectar Google Merchant Center con WooCommerce?

El oficial es Google for WooCommerce, que sincroniza por API. Si necesitas reglas más finas sobre títulos, exclusiones o atributos, un plugin de feed de terceros te da un XML personalizable. Elige según el control que necesites.

### ¿Por qué Merchant Center rechaza mis productos si el feed parece correcto?

Casi siempre porque el feed no coincide con la página: precio, disponibilidad o moneda distintos de lo que Google lee al rastrear la ficha. También son habituales los GTIN inválidos y las imágenes con texto promocional. El motivo exacto aparece en el detalle de cada producto.
