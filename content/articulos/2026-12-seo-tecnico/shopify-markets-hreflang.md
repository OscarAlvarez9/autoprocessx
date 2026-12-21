---
slug: shopify-markets-hreflang
fecha: 2026-12-21
titulo: Shopify Markets y hreflang: cómo montar tu tienda en castellano y catalán sin errores de SEO
seoTitle: Shopify Markets y hreflang: tienda en castellano y catalán
metadescripcion: Shopify Markets y hreflang: cómo publicar tu tienda en castellano y catalán, qué etiquetas genera Shopify, cuándo desactivarlas y cómo hacerlo con WPML.
keyword: shopify markets
secundarias: [shopify hreflang, wpml seo, hreflang castellano y catalán]
imageScene: A dark wooden desk under warm dim light with a folded paper map, two small blank paper flags on toothpicks standing side by side, two cream luggage tags tied with string and a pencil resting on a sheet with two boxes joined by double arrows, no people, no screens, no logos.
---

Shopify Markets es la parte de Shopify que adapta la tienda según quién la visita: país, idioma, moneda, precios y contenido. Para vender en castellano y catalán, publicas el catalán en tu mercado de España: Shopify crea las URLs en una subcarpeta como /ca y genera las etiquetas hreflang él solo. A ti te toca traducir el contenido de verdad, comprobar en el código fuente qué etiquetas salen y no duplicarlas con una app de traducción.

En WooCommerce el trabajo es parecido, pero lo hace un plugin: WPML o Polylang. Los dos generan hreflang automáticamente, y los dos tienen ajustes que conviene revisar antes de publicar.

Si tienes la tienda en Cataluña, la duda de fondo suele ser otra: «¿me penaliza tener la web en dos idiomas?». No, si se monta bien. El encaje de Markets en el resto del SEO de la plataforma está en la guía de [SEO para Shopify](/blog/seo-shopify), y el contexto general en [SEO para ecommerce](/blog/seo-ecommerce).

## Qué es Shopify Markets y qué cambia en el SEO

Markets se gestiona en la página Markets del admin. Ahí defines audiencias (por ubicación, grupo de clientes, tienda física o canal de venta) y para cada una personalizas moneda, idiomas, precios, disponibilidad de productos, contenido del tema, dominios e impuestos.

Para el SEO lo que importa es la estructura de URL. Shopify ofrece tres:

| Estructura | Ejemplo | Lo que dice Shopify |
|---|---|---|
| Subcarpeta | tienda.com/ca/ | Recomendada para la mayoría; configuración más sencilla |
| Subdominio | ca.tienda.com | Requiere configurar DNS por subdominio |
| Dominio propio | tienda.cat | Señal local más fuerte, más esfuerzo |

Shopify añade que las subcarpetas comparten autoridad con el dominio principal. Eso lo dice Shopify, no Google. Aun así, para una tienda española con catalán es lo que yo elegiría casi siempre: un solo dominio, un solo Search Console y menos piezas que mantener.

## Cómo publicar el catalán en Shopify

El catalán está en la lista oficial de idiomas de Shopify, con traducciones ya hechas para el checkout, las cuentas de cliente, el banner de cookies, la política de privacidad y el contenido por defecto de los temas de Shopify. También están el euskera y el gallego.

Los pasos:

1. **Añade el catalán** en Configuración > Idiomas y asígnalo al dominio o subcarpeta del mercado de España. Con la tienda en tienda.com, la versión catalana pasa a tienda.com/ca.
2. **Traduce con Translate & Adapt**, que se instala sola al añadir un idioma. A mano en las fichas y categorías que más venden; con la traducción automática de Shopify para el resto, revisándola. Puedes traducir los slugs (/ca/products/samarreta), pero la palabra products no se traduce.
3. **Personaliza antes el meta título y la meta descripción en castellano.** Si los dejas por defecto, heredados del título y la descripción del producto, no tienen traducción propia. Si los personalizas, sí puedes traducirlos.
4. **Publica el idioma** y comprueba las etiquetas (más abajo te explico cómo).
5. **Envía sitemap.xml** en Search Console. Con subcarpetas, el sitemap del dominio principal enlaza los sitemaps de cada idioma publicado.

Translate & Adapt deja fuera: filtros de colección, formularios de Shopify Forms, imágenes de producto, etiquetas de producto y blog, y el contenido de apps de terceros que no esté guardado como recurso traducible. Revisa esas piezas a mano en la versión catalana, porque son las que dejan frases en castellano a mitad de página.

Dos avisos que conviene conocer antes de empezar. Cambiar el idioma predeterminado borra las traducciones existentes del idioma al que cambias, así que exporta antes. Y despublicar un idioma convierte sus URLs en 404; Shopify recomienda crear redirecciones.

## Shopify hreflang: lo que genera solo

Según la [ayuda de Shopify sobre SEO en Markets](https://help.shopify.com/en/manual/markets/seo.md), las etiquetas hreflang se generan automáticamente a partir de tu configuración de mercados e idiomas, en cuanto asignas un dominio, subdominio o subcarpeta a un mercado con un idioma. Funcionan así:

- Cada etiqueta lleva un código de idioma y, si el mercado es de un país, un código de región (fr-ca, en-us).
- Cada idioma publicado tiene además una etiqueta solo de idioma.
- Hay una etiqueta x-default que apunta al mercado que contiene la región de respaldo, en su idioma predeterminado.
- Cada versión tiene canonical a sí misma. El ejemplo de Shopify: tienda.com/products/camisa apunta a sí misma y tienda.com/fr/products/camisa también, y los hreflang las conectan.
- Los sitemaps de Shopify no incluyen hreflang. Van en el código de cada página.
- La redirección automática por ubicación se aplica a clientes, pero los rastreadores conocidos de buscadores quedan fuera y reciben la URL que piden.

Un ejemplo real del formato: en la tienda demo oficial del tema Dawn, que tiene un mercado en inglés para Francia en /en-fr, una ficha lleva tres etiquetas: x-default y «en» apuntan a la ficha sin subcarpeta, y «en-FR» apunta a la versión /en-fr. Es la lógica descrita arriba: respaldo, idioma e idioma con región.

### Cómo comprobar qué etiquetas salen en tu tienda

Para una tienda con castellano y catalán en un único mercado no te puedo garantizar el formato exacto que va a generar Shopify (si saldrá «es» y «ca», «es-ES» y «ca-ES», o las dos cosas). Depende de tu configuración, así que compruébalo tú:

1. Abre una ficha de producto en castellano y una categoría, clic derecho, «Ver código fuente de la página», y busca «hreflang».
2. Anota qué códigos salen y a qué URL apunta cada uno.
3. Haz lo mismo en la versión /ca de esas dos páginas.
4. Verifica que las dos versiones se apuntan entre sí, que cada una se incluye a sí misma y que el canonical de la versión catalana apunta a la URL catalana, no a la castellana.
5. Busca también «canonical» y confirma que solo hay uno por página.

## El ajuste «Automatic hreflang tags»: ya se puede desactivar

Durante años la respuesta habitual a «¿puedo tocar el hreflang de Shopify?» era que no. Ya no es así. En Tienda online > Preferencias, dentro de la sección que la documentación de Shopify llama «Social sharing image and SEO», hay un ajuste, «Automatic hreflang tags», activado por defecto.

Sirve para un caso concreto: tu tema o una app de traducción ya añade sus propias etiquetas y no quieres duplicadas. Si las tienes repetidas, desactiva una de las dos fuentes. Shopify avisa de que desactivarlo sin una alternativa puede perjudicar el SEO, y la [documentación para desarrolladores](https://shopify.dev/docs/storefronts/themes/seo/hreflang) pide que, si las construyes tú, uses el objeto localization sin escribir dominios ni handles a mano, y que cada URL localizada sea su propia canónica.

Hay algo que sigue sin poderse hacer: generar hreflang si todos los mercados comparten la misma URL, sin subcarpeta, subdominio ni dominio propio. No hay URL alternativa a la que apuntar.

## Hreflang en castellano y catalán: lo que pide Google

Las reglas de la [guía de Google sobre versiones localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=es) aplican igual en Shopify que en WooCommerce:

- **Reciprocidad y autorreferencia.** Cada versión incluye a todas las demás y a sí misma. Si dos páginas no se apuntan entre sí, Google ignora las etiquetas.
- **Códigos válidos.** Idioma en ISO 639-1 y región opcional en ISO 3166-1. Para el catalán, «ca» (sin región) y «ca-ES» (catalán para España) son válidos. No vale poner solo el país, ni códigos como es-419 o «cat».
- **Cuidado con «ca».** En primera posición es catalán. Canadá como región va en segunda posición, como en fr-CA.
- **x-default** es para cuando el idioma del navegador no coincide con ninguno de los tuyos, y Google dice que funciona mejor en páginas de selector de idioma.
- **Hreflang no decide el idioma.** Google lo detecta por el contenido visible: navegación y texto, en un solo idioma.
- **Una URL por idioma**, sin depender de cookies ni redirigir por el idioma del navegador. Googlebot suele rastrear desde Estados Unidos y sin cabecera de idioma, y podría no ver tus variantes.

Sobre el miedo a la penalización por duplicado: Google dice que las versiones localizadas solo se consideran duplicadas si el contenido principal no está traducido. Si traduces la descripción y no solo los menús, no hay duplicado. Cuándo sí lo hay y qué hacer lo explico en [contenido duplicado en ecommerce](/blog/contenido-duplicado-ecommerce).

## WPML SEO y Polylang: castellano y catalán en WooCommerce

### WPML

WPML inserta los hreflang automáticamente y los actualiza al traducir. Por defecto sus idiomas no van ligados a un país; si quieres «ca-ES», lo escribes en WPML > Ajustes > Idiomas > Editar, en el campo hreflang del idioma. WPML no te avisa si el valor es inválido. Escríbelo con cuidado.

La parte de WPML SEO que más errores provoca es dónde acaban las etiquetas. Según la [documentación de WPML sobre SEO multilingüe](https://wpml.org/documentation/translating-your-contents/multilingual-seo/), si tienes activo el sitemap de Yoast o Rank Math, WPML SEO pone los hreflang dentro del sitemap y los quita del head. Si el sitemap está desactivado, los pone en el head. Y si activas el sitemap después, tienes que desactivar a mano la opción «Display alternative languages in the HEAD section». WPML recomienda subcarpetas o subdominios y evitar el formato ?lang=.

### Polylang

Polylang genera los hreflang a partir del idioma de WordPress, pero solo añade el código de país cuando dos idiomas activos comparten idioma base. Con castellano y catalán la salida es «es» y «ca», que es válida. Añade x-default solo en la portada, y solo si no ocultas el código del idioma predeterminado en la URL. Si necesitas otro formato, se cambia con el filtro pll_rel_hreflang_attributes.

En las dos herramientas, la comprobación final es la misma que en Shopify: código fuente de una ficha y una categoría, reciprocidad, autorreferencia y canonical propio. Si prefieres que lo configure yo en tu tienda, es parte del trabajo de [consultoría WooCommerce](/agencia-woocommerce).

## Errores que veo en tiendas bilingües

- **Hreflang duplicados**: el automático de Shopify más el de una app de traducción.
- **Canonical de la versión catalana apuntando a la castellana**, que le dice a Google que la catalana no es la buena.
- **Traducir solo menús y plantilla** y dejar la descripción del producto en castellano.
- **Redirigir por idioma del navegador o por IP**, lo que esconde versiones a Google.
- **Códigos inventados o solo de país**: «cat», «ES», «es-419».
- **Cambiar el idioma predeterminado en Shopify sin exportar** las traducciones.
- **Despublicar un idioma sin redirecciones**, dejando un rastro de 404.

## Qué haría yo en tu tienda

1. **Elegir la estructura**: subcarpeta /ca en el mismo dominio, salvo que haya un motivo claro para otra cosa.
2. **Traducir primero lo que vende**: fichas y categorías con tráfico, con revisión humana del catalán.
3. **Comprobar las etiquetas en el código fuente** de una ficha y una categoría en los dos idiomas, y anotar el formato real que genera tu tienda.
4. **Eliminar duplicados de hreflang** entre plataforma, tema y apps.
5. **Vigilar la indexación de la versión catalana** en Search Console las semanas siguientes. Si aparecen muchas URLs en «Rastreada: actualmente sin indexar», revisa lo que cuento en [canibalización SEO e indexación](/blog/canibalizacion-seo-ecommerce).

Shopify sirve las traducciones de forma dinámica y asegura que añadir idiomas no afecta al rendimiento; si aun así tu tienda va lenta, mira la guía de [Core Web Vitals](/blog/core-web-vitals-tienda-online). Si quieres que monte yo los idiomas en tu tienda, lo hago dentro de la [consultoría Shopify](/agencia-shopify). Y si antes prefieres saber cómo está tu tienda, empieza por el [diagnóstico gratuito](/diagnostico).

## Preguntas frecuentes

### ¿Qué es Shopify Markets?

Es la herramienta de Shopify para adaptar la tienda por país, grupo de clientes, tienda física o canal de venta. Desde ahí controlas moneda, idiomas, precios, disponibilidad de productos, contenido del tema, dominios e impuestos.

### ¿Shopify genera las etiquetas hreflang automáticamente?

Sí. Las genera según tu configuración de mercados e idiomas, con x-default incluido, en cuanto asignas una subcarpeta, subdominio o dominio a un mercado con un idioma. Desde hace poco puedes desactivarlas en Tienda online > Preferencias si otra herramienta ya las añade.

### ¿Se puede tener una tienda Shopify en catalán?

Sí. El catalán está en la lista oficial de idiomas de Shopify, con el checkout y el contenido por defecto de los temas de Shopify ya traducidos. Se publica como subcarpeta, por ejemplo tienda.com/ca, y el resto del contenido se traduce con Translate & Adapt o con una app compatible.

### ¿Qué código hreflang uso para el catalán, «ca» o «ca-ES»?

Los dos son válidos para Google. «ca» indica catalán sin región y «ca-ES», catalán para usuarios en España. Lo que no vale es poner solo la región o inventar códigos como «cat». Comprueba en el código fuente cuál genera tu tienda.

### ¿WPML pone el hreflang solo o hay que configurarlo?

Lo pone solo. Con WPML SEO y el sitemap de Yoast o Rank Math activo, lo mueve al sitemap y lo quita del head. Si activas el sitemap más tarde, desactiva a mano la opción del head para no tenerlo en los dos sitios.
