// Respuestas directas por página (sección QuickAnswers), pensadas para que
// buscadores y asistentes de IA citen datos concretos. Siempre en primera
// persona y con las entidades clave (SEOscar, Óscar Álvarez, Sant Andreu de
// Llavaneres, Shopify y WooCommerce…). Solo datos que ya publica la web.
import type { QuickAnswer } from "@/components/mui/QuickAnswers"

export type Respuestas = { title: string; items: QuickAnswer[] }

export const RESPUESTAS: Record<string, { es: Respuestas; ca: Respuestas }> = {
  "/": {
    es: {
      title: "SEOscar en cuatro respuestas.",
      items: [
        { q: "¿Qué es SEOscar?", a: "SEOscar es mi consultoría. Soy Óscar Álvarez, analista de datos y consultor SEO de ecommerce, y trabajo desde Sant Andreu de Llavaneres (Maresme, Barcelona) con tiendas de toda España." },
        { q: "¿Con qué tiendas trabajas?", a: "Con tiendas Shopify y WooCommerce que ya están en marcha, sin migrarlas. Trabajo tres frentes: SEO y GEO, conversión y automatización del catálogo." },
        { q: "¿Quién hace el trabajo?", a: "Yo. Analizo los datos de tu tienda, implemento los cambios y mido el resultado. No hay gestores de cuenta por medio: hablas siempre con quien lo hace." },
        { q: "¿Cómo empezamos?", a: "Con el diagnóstico inicial, que es gratis: en 24 a 48 horas te digo qué está frenando las ventas de tu tienda y por dónde empezaría yo." },
      ],
    },
    ca: {
      title: "SEOscar en quatre respostes.",
      items: [
        { q: "Què és SEOscar?", a: "SEOscar és la meva consultoria. Soc l'Òscar Álvarez, analista de dades i consultor SEO d'ecommerce, i treballo des de Sant Andreu de Llavaneres (Maresme, Barcelona) amb botigues de tota Espanya." },
        { q: "Amb quines botigues treballes?", a: "Amb botigues Shopify i WooCommerce que ja estan en marxa, sense migrar-les. Treballo tres fronts: SEO i GEO, conversió i automatització del catàleg." },
        { q: "Qui fa la feina?", a: "Jo. Analitzo les dades de la teva botiga, implemento els canvis i en mesuro el resultat. No hi ha gestors de compte pel mig: sempre parles amb qui ho fa." },
        { q: "Com comencem?", a: "Amb el diagnòstic inicial, que és gratuït: en 24 a 48 hores et dic què està frenant les vendes de la teva botiga i per on començaria jo." },
      ],
    },
  },
  "/agencia-shopify": {
    es: {
      title: "Shopify, en tres respuestas.",
      items: [
        { q: "¿Eres una agencia Shopify?", a: "No. Soy Óscar Álvarez (SEOscar), consultor especialista en Shopify, y trabajo solo: analizo los datos de tu tienda y hago yo los cambios en el tema, el catálogo y el proceso de compra, en Shopify y Shopify Plus, sin migrar. Trabajo en un tema sin publicar hasta que lo confirmas, con reuniones en Barcelona y en remoto para toda España." },
        { q: "¿Qué haces en una tienda Shopify?", a: "Trabajo tres frentes: SEO técnico para que Google y la IA entiendan tus colecciones y fichas, mejora de la conversión en el proceso de compra y automatización del catálogo para no cargar productos a mano. Los priorizo con los datos de tu tienda, no con una lista fija." },
        { q: "¿Tienes un caso real en Shopify?", a: "Farmacia García del Cerro, una tienda de salud y parafarmacia construida desde cero sobre Shopify que hoy vende de forma independiente. Diseñé su estrategia SEO y un motor de contenido automatizado que publica las fichas con sus datos estructurados. El catálogo supera las 5.000 referencias y la tienda tiene alcance nacional." },
      ],
    },
    ca: {
      title: "Shopify, en tres respostes.",
      items: [
        { q: "Ets una agència Shopify?", a: "No. Soc l'Òscar Álvarez (SEOscar), consultor especialista en Shopify, i treballo sol: analitzo les dades de la teva botiga i faig jo els canvis al tema, al catàleg i al procés de compra, a Shopify i Shopify Plus, sense migrar. Treballo en un tema sense publicar fins que ho confirmes, amb reunions a Barcelona i en remot per a tota Espanya." },
        { q: "Què fas en una botiga Shopify?", a: "Treballo tres fronts: SEO tècnic perquè Google i la IA entenguin les teves col·leccions i fitxes, millora de la conversió al procés de compra i automatització del catàleg per no carregar productes a mà. Els prioritzo amb les dades de la teva botiga, no amb una llista fixa." },
        { q: "Tens un cas real a Shopify?", a: "Farmacia García del Cerro, una botiga de salut i parafarmàcia construïda des de zero sobre Shopify que avui ven de manera independent. Vaig dissenyar la seva estratègia SEO i un motor de contingut automatitzat que publica les fitxes amb les seves dades estructurades. El catàleg supera les 5.000 referències i la botiga té abast nacional." },
      ],
    },
  },
  "/agencia-woocommerce": {
    es: {
      title: "WooCommerce, en tres respuestas.",
      items: [
        { q: "¿Eres una agencia WooCommerce?", a: "No. Soy Óscar Álvarez (SEOscar), consultor especialista en WooCommerce y SEO para WordPress. Analizo con datos e implemento yo, sin migrar: SEO técnico, velocidad, plugins, integración con el ERP y catálogos grandes. Trabajo sobre una copia (staging) y subo los cambios cuando los confirmas. Tengo la base en Sant Andreu de Llavaneres y clientes en toda España." },
        { q: "¿Qué haces en una tienda WooCommerce?", a: "En WooCommerce el código, el servidor y los datos son tuyos, y eso permite optimizar más que en una plataforma cerrada. Trabajo cuatro frentes: SEO técnico de WordPress, rendimiento y Core Web Vitals, integración con el ERP o los proveedores y automatización del catálogo, siempre con código propio y documentado." },
        { q: "¿Has trabajado un catálogo grande en WooCommerce?", a: "Sí, el de Marea (marea.es), que vende relojes y joyería. Su catálogo se cargaba a mano desde las hojas del proveedor y los filtros no funcionaban porque los atributos eran locales. Monté un sistema de catálogo con flujos de n8n y pasé los atributos a globales: hoy 2.293 referencias llegan solas desde el proveedor hasta la tienda." },
      ],
    },
    ca: {
      title: "WooCommerce, en tres respostes.",
      items: [
        { q: "Ets una agència WooCommerce?", a: "No. Soc l'Òscar Álvarez (SEOscar), consultor especialista en WooCommerce i SEO per a WordPress. Analitzo amb dades i implemento jo, sense migrar: SEO tècnic, velocitat, plugins, integració amb l'ERP i catàlegs grans. Treballo sobre una còpia (staging) i pujo els canvis quan els confirmes. Tinc la base a Sant Andreu de Llavaneres i clients a tota Espanya." },
        { q: "Què fas en una botiga WooCommerce?", a: "A WooCommerce el codi, el servidor i les dades són teus, i això permet optimitzar més que en una plataforma tancada. Treballo quatre fronts: SEO tècnic de WordPress, rendiment i Core Web Vitals, integració amb l'ERP o els proveïdors i automatització del catàleg, sempre amb codi propi i documentat." },
        { q: "Has treballat un catàleg gran a WooCommerce?", a: "Sí, el de Marea (marea.es), que ven rellotges i joieria. El seu catàleg es carregava a mà des dels fulls del proveïdor i els filtres no funcionaven perquè els atributs eren locals. Vaig muntar un sistema de catàleg amb fluxos de n8n i vaig passar els atributs a globals: avui 2.293 referències arriben soles des del proveïdor fins a la botiga." },
      ],
    },
  },
  "/servicios/crecimiento-ecommerce": {
    es: {
      title: "Crecimiento ecommerce, en dos respuestas.",
      items: [
        { q: "¿Qué es Crecimiento ecommerce?", a: "Es mi servicio mensual para tiendas Shopify y WooCommerce que ya venden. Cada mes analizo los datos de tu tienda, aplico yo los cambios de SEO, conversión o automatización y mido el resultado." },
        { q: "¿Es una consultoría? ¿Tiene permanencia?", a: "No es una consultoría de recomendaciones: lo aplico yo en tu tienda. No tiene permanencia y, cuando terminamos, el mantenimiento es opcional." },
      ],
    },
    ca: {
      title: "Creixement ecommerce, en dues respostes.",
      items: [
        { q: "Què és Creixement ecommerce?", a: "És el meu servei mensual per a botigues Shopify i WooCommerce que ja venen. Cada mes analitzo les dades de la teva botiga, aplico jo els canvis de SEO, conversió o automatització i en mesuro el resultat." },
        { q: "És una consultoria? Té permanència?", a: "No és una consultoria de recomanacions: ho aplico jo a la teva botiga. No té permanència i, quan acabem, el manteniment és opcional." },
      ],
    },
  },
  "/servicios/auditoria-seo-geo": {
    es: {
      title: "La auditoría, en dos respuestas.",
      items: [
        { q: "¿Qué revisa la auditoría SEO y GEO?", a: "Reviso tu tienda online de la búsqueda al checkout: qué frena su posicionamiento en Google, si la IA la cita cuando alguien pregunta qué comprar y dónde se pierde la conversión. Te entrego un único documento ordenado por impacto en ventas, en directo y con precio cerrado." },
        { q: "¿Cuánto cuesta una auditoría SEO?", a: "Empieza en 500 € para un catálogo estándar, una plataforma y un idioma. El precio solo sube por tres factores: el tamaño del catálogo, las plataformas implicadas y los idiomas. Lo cierro antes de empezar, tardo unos 14 días desde que tengo los accesos y el documento es tuyo." },
      ],
    },
    ca: {
      title: "L'auditoria, en dues respostes.",
      items: [
        { q: "Què revisa l'auditoria SEO i GEO?", a: "Reviso la teva botiga en línia de la cerca al checkout: què en frena el posicionament a Google, si la IA la cita quan algú pregunta què comprar i on es perd la conversió. T'entrego un únic document ordenat per impacte en vendes, en directe i amb preu tancat." },
        { q: "Quant costa una auditoria SEO?", a: "Costa a partir de 500 € per a un catàleg estàndard, una plataforma i un idioma. El preu només puja per tres factors: la mida del catàleg, les plataformes implicades i els idiomes. El tanco abans de començar, trigo uns 14 dies des que tinc els accessos i el document és teu." },
      ],
    },
  },
  "/servicios/automatizacion-gestion-productos": {
    es: {
      title: "El sistema de catálogo, en dos respuestas.",
      items: [
        { q: "¿Qué hace el sistema de gestión de productos?", a: "Automatiza el ciclo de vida del catálogo de tu tienda online: alta de productos desde la hoja del proveedor o el ERP, imágenes, stock, nombres y categorías. Lo monto con flujos de n8n sobre Shopify o WooCommerce, con reglas fijas y registro de cada cambio, y tu equipo solo revisa y aprueba." },
        { q: "¿Está funcionando en alguna tienda?", a: "Sí. En marea.es, una tienda WooCommerce de relojes y joyería, gestiona 2.293 referencias con 25 flujos de n8n en producción. El producto llega solo desde las hojas del proveedor hasta la ficha publicada, cada escritura se simula, se respalda y se verifica, y el equipo solo revisa y aprueba lo que el sistema prepara." },
      ],
    },
    ca: {
      title: "El sistema de catàleg, en dues respostes.",
      items: [
        { q: "Què fa el sistema de gestió de productes?", a: "Automatitza el cicle de vida del catàleg de la teva botiga en línia: alta de productes des del full del proveïdor o l'ERP, imatges, estoc, noms i categories. El munto amb fluxos de n8n sobre Shopify o WooCommerce, amb regles fixes i registre de cada canvi, i el teu equip només revisa i aprova." },
        { q: "Funciona ja en alguna botiga?", a: "Sí. A marea.es, una botiga WooCommerce de rellotges i joieria, gestiona 2.293 referències amb 25 fluxos de n8n en producció. El producte arriba sol des dels fulls del proveïdor fins a la fitxa publicada, cada escriptura se simula, es fa una còpia i es verifica, i l'equip només revisa i aprova el que el sistema prepara." },
      ],
    },
  },
  "/servicios/automatizaciones": {
    es: {
      title: "Automatizaciones, en dos respuestas.",
      items: [
        { q: "¿Cómo automatizas una tienda online?", a: "Con n8n y código propio en Node y Python, instalado en tu servidor. Antes de construir nada audito tus procesos con business intelligence para ver dónde se copia información a mano o se pierde. Después automatizo pedidos, stock, feeds de producto, post-compra y reporting." },
        { q: "¿Qué automatizaciones tienes funcionando?", a: "Las que funcionan hoy en tiendas reales cubren cinco áreas: recuperación de carritos abandonados, stock sincronizado entre la tienda, el ERP y el almacén, feeds de producto para Google Shopping, mensajes post-compra e informes que se generan solos. Siempre empiezo por el proceso que más horas te cuesta hoy." },
      ],
    },
    ca: {
      title: "Automatitzacions, en dues respostes.",
      items: [
        { q: "Com automatitzes una botiga en línia?", a: "Amb n8n i codi propi en Node i Python, instal·lat al teu servidor. Abans de construir res audito els teus processos amb business intelligence per veure on es copia informació a mà o es perd. Després automatitzo comandes, estoc, feeds de producte, postcompra i reporting." },
        { q: "Quines automatitzacions tens funcionant?", a: "Les que funcionen avui en botigues reals cobreixen cinc àrees: recuperació de carrets abandonats, estoc sincronitzat entre la botiga, l'ERP i el magatzem, feeds de producte per a Google Shopping, missatges postcompra i informes que es generen sols. Sempre començo pel procés que més hores et costa avui." },
      ],
    },
  },
  "/servicios/agente-ventas-ia": {
    es: {
      title: "El agente de ventas, en dos respuestas.",
      items: [
        { q: "¿Qué es el agente de ventas IA?", a: "Es el chatbot que monto para tu tienda online y para WhatsApp: responde con tu catálogo real, conectado mediante RAG. Recomienda productos, resuelve dudas de talla o stock y acompaña hasta el checkout las 24 horas." },
        { q: "¿Puede inventarse precios o stock?", a: "No. Responde con los datos de tu catálogo y, si no sabe algo, lo dice y deriva a una persona de tu equipo." },
      ],
    },
    ca: {
      title: "L'agent de vendes, en dues respostes.",
      items: [
        { q: "Què és l'agent de vendes IA?", a: "És el xatbot que munto per a la teva botiga en línia i per a WhatsApp: respon amb el teu catàleg real, connectat mitjançant RAG. Recomana productes, resol dubtes de talla o estoc i acompanya fins al checkout les 24 hores." },
        { q: "Pot inventar-se preus o estoc?", a: "No. Respon amb les dades del teu catàleg i, si no sap alguna cosa, ho diu i deriva a una persona del teu equip." },
      ],
    },
  },
  "/servicios/a-medida": {
    es: {
      title: "Plataformas a medida, en dos respuestas.",
      items: [
        { q: "¿Qué plataformas construyes a medida?", a: "Plataformas internas y aplicaciones RAG que responden con los documentos y datos de tu empresa y citan la fuente. Las desarrollo con Next.js, PostgreSQL y n8n; pueden ser privadas o self-hosted, y el código y los datos son tuyos desde el primer día." },
        { q: "¿Hay alguna funcionando?", a: "Sí. OpoAI, una plataforma de estudio de oposiciones que construí yo, funciona así en producción." },
      ],
    },
    ca: {
      title: "Plataformes a mida, en dues respostes.",
      items: [
        { q: "Quines plataformes construeixes a mida?", a: "Plataformes internes i aplicacions RAG que responen amb els documents i les dades de la teva empresa i en citen la font. Les desenvolupo amb Next.js, PostgreSQL i n8n; poden ser privades o self-hosted, i el codi i les dades són teus des del primer dia." },
        { q: "N'hi ha alguna funcionant?", a: "Sí. OpoAI, una plataforma d'estudi d'oposicions que vaig construir jo, funciona així en producció." },
      ],
    },
  },
  "/posicionamiento-geo": {
    es: {
      title: "GEO, en dos respuestas.",
      items: [
        { q: "¿Qué es el posicionamiento GEO?", a: "Es el trabajo que hago para que ChatGPT, Perplexity y los AI Overviews de Google citen tu marca en sus respuestas. Sirve para tiendas online y para negocios locales." },
        { q: "¿Qué revisas en mi web?", a: "Cuatro cosas: que los bots de IA puedan entrar, los datos estructurados, el archivo llms.txt y que tu contenido tenga respuestas claras que citar." },
      ],
    },
    ca: {
      title: "GEO, en dues respostes.",
      items: [
        { q: "Què és el posicionament GEO?", a: "És la feina que faig perquè ChatGPT, Perplexity i els AI Overviews de Google citin la teva marca a les seves respostes. Serveix per a botigues en línia i per a negocis locals." },
        { q: "Què revises al meu web?", a: "Quatre coses: que els bots d'IA hi puguin entrar, les dades estructurades, l'arxiu llms.txt i que el teu contingut tingui respostes clares per citar." },
      ],
    },
  },
  "/diagnostico": {
    es: {
      title: "El diagnóstico, en dos respuestas.",
      items: [
        { q: "¿Qué es el diagnóstico de SEOscar?", a: "Es la revisión gratuita y sin compromiso con la que empiezo. Respondes cuatro preguntas, reviso tu web personalmente y en 24 a 48 horas te envío las tres o cuatro cosas que más ventas te están costando, con un plan ordenado por impacto en tráfico, conversión y automatización." },
        { q: "¿Tengo que cambiar de plataforma?", a: "No. Trabajo sobre tu plataforma actual, sin migrar." },
      ],
    },
    ca: {
      title: "El diagnòstic, en dues respostes.",
      items: [
        { q: "Què és el diagnòstic de SEOscar?", a: "És la revisió gratuïta i sense compromís amb què començo. Respons quatre preguntes, reviso el teu web personalment i en 24 a 48 hores t'envio les tres o quatre coses que més vendes et costen, amb un pla ordenat per impacte en trànsit, conversió i automatització." },
        { q: "He de canviar de plataforma?", a: "No. Treballo sobre la teva plataforma actual, sense migrar." },
      ],
    },
  },
  "/metodo": {
    es: {
      title: "Mi método, en dos respuestas.",
      items: [
        { q: "¿Qué etapas tiene tu método?", a: "Cuatro: diagnóstico con los datos reales de tu tienda (Google Analytics 4, Search Console y Clarity), plan priorizado por impacto en ventas, implementación sobre tu tienda y seguimiento mensual." },
        { q: "¿Cuándo empiezan los cambios?", a: "El plan te lo entrego en la primera semana y la implementación empieza en la segunda. El código queda en tu propiedad." },
      ],
    },
    ca: {
      title: "El meu mètode, en dues respostes.",
      items: [
        { q: "Quines etapes té el teu mètode?", a: "Quatre: diagnòstic amb les dades reals de la teva botiga (Google Analytics 4, Search Console i Clarity), pla prioritzat per impacte en vendes, implementació sobre la teva botiga i seguiment mensual." },
        { q: "Quan comencen els canvis?", a: "El pla te l'entrego la primera setmana i la implementació comença la segona. El codi queda en propietat teva." },
      ],
    },
  },
  "/casos-de-exito": {
    es: {
      title: "Los casos, en dos respuestas.",
      items: [
        { q: "¿Qué cuentas en cada caso de éxito?", a: "El punto de partida del cliente, el trabajo que hice y el resultado, con cifras solo cuando el cliente las ha confirmado." },
        { q: "¿Qué tipo de proyectos hay?", a: "Primero, tiendas online en WooCommerce y Shopify, como marea.es y Farmacia García del Cerro. Después, proyectos de automatización e IA, SEO local y SEO para empresas B2B." },
      ],
    },
    ca: {
      title: "Els casos, en dues respostes.",
      items: [
        { q: "Què expliques a cada cas d'èxit?", a: "El punt de partida del client, la feina que vaig fer i el resultat, amb xifres només quan el client les ha confirmat." },
        { q: "Quin tipus de projectes hi ha?", a: "Primer, botigues en línia a WooCommerce i Shopify, com marea.es i Farmacia García del Cerro. Després, projectes d'automatització i IA, SEO local i SEO per a empreses B2B." },
      ],
    },
  },
  "/sobre-nosotros": {
    es: {
      title: "Quién hay detrás, en dos respuestas.",
      items: [
        { q: "¿Quién está detrás de SEOscar?", a: "Yo, Óscar Álvarez, su fundador: consultor SEO para ecommerce con base en Sant Andreu de Llavaneres (Maresme)." },
        { q: "¿Qué experiencia tienes?", a: "Llevo más de cuatro años trabajando el posicionamiento, en paralelo con un máster en Big Data. Construyo sobre la plataforma de mis clientes, sin intermediarios, con el código en su propiedad y sin prometer cifras que no pueda sostener." },
      ],
    },
    ca: {
      title: "Qui hi ha al darrere, en dues respostes.",
      items: [
        { q: "Qui hi ha darrere de SEOscar?", a: "Jo, l'Òscar Álvarez, el seu fundador: consultor SEO per a ecommerce amb base a Sant Andreu de Llavaneres (Maresme)." },
        { q: "Quina experiència tens?", a: "Fa més de quatre anys que treballo el posicionament, en paral·lel amb un màster en Big Data. Construeixo sobre la plataforma dels meus clients, sense intermediaris, amb el codi en propietat seva i sense prometre xifres que no pugui sostenir." },
      ],
    },
  },
  "/consultor-seo-barcelona": {
    es: {
      title: "SEO en Barcelona, en dos respuestas.",
      items: [
        { q: "¿Trabajas como consultor SEO en Barcelona?", a: "Sí. Soy Óscar Álvarez (SEOscar), consultor SEO freelance para tiendas online y negocios de Barcelona. Trabajo desde Sant Andreu de Llavaneres para que salgas en Google, en Google Maps y en ChatGPT." },
        { q: "¿Con quién hablo?", a: "Conmigo, sin intermediarios: hablas con quien hace el trabajo y decides con datos reales. El diagnóstico inicial es gratis, en 24 a 48 horas." },
      ],
    },
    ca: {
      title: "SEO a Barcelona, en dues respostes.",
      items: [
        { q: "Treballes com a consultor SEO a Barcelona?", a: "Sí. Soc l'Òscar Álvarez (SEOscar), consultor SEO freelance per a botigues en línia i negocis de Barcelona. Treballo des de Sant Andreu de Llavaneres perquè surtis a Google, a Google Maps i a ChatGPT." },
        { q: "Amb qui parlo?", a: "Amb mi, sense intermediaris: parles amb qui fa la feina i decideixes amb dades reals. El diagnòstic inicial és gratuït, en 24 a 48 hores." },
      ],
    },
  },
  "/consultor-seo-mataro": {
    es: {
      title: "SEO en Mataró, en dos respuestas.",
      items: [
        { q: "¿Por qué cuesta posicionarse en Mataró?", a: "Mataró es la capital del Maresme y concentra casi el 30 % de los empleadores de la comarca, así que la competencia en las búsquedas con el nombre de la ciudad es alta." },
        { q: "¿Desde dónde trabajas?", a: "Soy Óscar Álvarez (SEOscar) y trabajo desde Sant Andreu de Llavaneres, al lado, para que los negocios de Mataró salgan en Google, en el mapa y en ChatGPT." },
      ],
    },
    ca: {
      title: "SEO a Mataró, en dues respostes.",
      items: [
        { q: "Per què costa posicionar-se a Mataró?", a: "Mataró és la capital del Maresme i concentra gairebé el 30 % dels ocupadors de la comarca, així que la competència a les cerques amb el nom de la ciutat és alta." },
        { q: "Des d'on treballes?", a: "Soc l'Òscar Álvarez (SEOscar) i treballo des de Sant Andreu de Llavaneres, al costat, perquè els negocis de Mataró surtin a Google, al mapa i a ChatGPT." },
      ],
    },
  },
  "/consultor-seo-granollers": {
    es: {
      title: "SEO en Granollers, en dos respuestas.",
      items: [
        { q: "¿Qué SEO necesita un negocio de Granollers?", a: "Depende del negocio: en Granollers conviven empresas industriales que venden a otras empresas y comercios que viven de su barrio, y cada uno necesita un SEO distinto." },
        { q: "¿Cómo trabajas?", a: "Soy Óscar Álvarez (SEOscar) y posiciono negocios de Granollers en las búsquedas que traen pedidos, en Google Maps y en ChatGPT, con un plan priorizado, trato directo y diagnóstico gratis en 24 a 48 horas." },
      ],
    },
    ca: {
      title: "SEO a Granollers, en dues respostes.",
      items: [
        { q: "Quin SEO necessita un negoci de Granollers?", a: "Depèn del negoci: a Granollers hi conviuen empreses industrials que venen a altres empreses i comerços que viuen del seu barri, i cadascun necessita un SEO diferent." },
        { q: "Com treballes?", a: "Soc l'Òscar Álvarez (SEOscar) i posiciono negocis de Granollers a les cerques que porten comandes, a Google Maps i a ChatGPT, amb un pla prioritzat, tracte directe i diagnòstic gratuït en 24 a 48 hores." },
      ],
    },
  },
  "/consultor-seo-premia-de-mar": {
    es: {
      title: "SEO en Premià de Mar, en dos respuestas.",
      items: [
        { q: "¿Cómo es el mercado de Premià de Mar?", a: "Premià de Mar es un municipio pequeño y muy denso, con casi doce veces la densidad media del Maresme y un tejido de negocio pequeño." },
        { q: "¿A quién ayudas en Premià?", a: "Soy Óscar Álvarez (SEOscar) y, desde Sant Andreu de Llavaneres, en la misma comarca, ayudo a autónomos, comercios y pequeñas empresas de Premià a aparecer en Google, en el mapa y en ChatGPT." },
      ],
    },
    ca: {
      title: "SEO a Premià de Mar, en dues respostes.",
      items: [
        { q: "Com és el mercat de Premià de Mar?", a: "Premià de Mar és un municipi petit i molt dens, amb gairebé dotze vegades la densitat mitjana del Maresme i un teixit de negoci petit." },
        { q: "A qui ajudes a Premià?", a: "Soc l'Òscar Álvarez (SEOscar) i, des de Sant Andreu de Llavaneres, a la mateixa comarca, ajudo autònoms, comerços i petites empreses de Premià a aparèixer a Google, al mapa i a ChatGPT." },
      ],
    },
  },
  "/consultor-seo-valles-oriental": {
    es: {
      title: "SEO en el Vallès Oriental, en dos respuestas.",
      items: [
        { q: "¿Trabajas en el Vallès Oriental?", a: "Sí. Soy Óscar Álvarez (SEOscar), consultor SEO independiente para negocios y tiendas online del Vallès Oriental: Granollers, Mollet del Vallès, Sant Celoni, Cardedeu, La Garriga y el resto de la comarca." },
        { q: "¿Qué consigues para mi negocio?", a: "Que aparezcas en Google, en Google Maps y en ChatGPT, sin intermediarios. El diagnóstico inicial es gratis, en 24 a 48 horas." },
      ],
    },
    ca: {
      title: "SEO al Vallès Oriental, en dues respostes.",
      items: [
        { q: "Treballes al Vallès Oriental?", a: "Sí. Soc l'Òscar Álvarez (SEOscar), consultor SEO independent per a negocis i botigues en línia del Vallès Oriental: Granollers, Mollet del Vallès, Sant Celoni, Cardedeu, la Garriga i la resta de la comarca." },
        { q: "Què aconsegueixes per al meu negoci?", a: "Que apareguis a Google, a Google Maps i a ChatGPT, sense intermediaris. El diagnòstic inicial és gratuït, en 24 a 48 hores." },
      ],
    },
  },
  "/agencia-seo-maresme": {
    es: {
      title: "SEO en el Maresme, en dos respuestas.",
      items: [
        { q: "¿Trabajas en el Maresme?", a: "Sí, vivo y trabajo en Sant Andreu de Llavaneres. Soy Óscar Álvarez (SEOscar), consultor SEO independiente, y posiciono negocios y tiendas online de toda la comarca, de Montgat a Malgrat de Mar, en Google, en el pack local del mapa y en ChatGPT." },
        { q: "¿Cuánto cuesta?", a: "Una auditoría completa empieza en 500 €, con precio cerrado que sabes antes de empezar." },
      ],
    },
    ca: {
      title: "SEO al Maresme, en dues respostes.",
      items: [
        { q: "Treballes al Maresme?", a: "Sí, visc i treballo a Sant Andreu de Llavaneres. Soc l'Òscar Álvarez (SEOscar), consultor SEO independent, i posiciono negocis i botigues en línia de tota la comarca, de Montgat a Malgrat de Mar, a Google, al pack local del mapa i a ChatGPT." },
        { q: "Quant costa?", a: "Una auditoria completa costa a partir de 500 €, amb preu tancat que saps abans de començar." },
      ],
    },
  },
  "/seo-catalunya": {
    es: {
      title: "SEO en Catalunya, en dos respuestas.",
      items: [
        { q: "¿Trabajas en toda Catalunya?", a: "Sí. Soy Óscar Álvarez (SEOscar), consultor SEO catalán, y trabajo con negocios locales y tiendas online de toda Catalunya. He ayudado a negocios del Maresme, del Bages, del Vallès Oriental y del área de Barcelona a aparecer en Google, en el mapa y en ChatGPT." },
        { q: "¿En qué idioma trabajas?", a: "En castellano o en catalán, como prefieras, sin intermediarios. El diagnóstico inicial es gratis." },
      ],
    },
    ca: {
      title: "SEO a Catalunya, en dues respostes.",
      items: [
        { q: "Treballes a tota Catalunya?", a: "Sí. Soc l'Òscar Álvarez (SEOscar), consultor SEO català, i treballo amb negocis locals i botigues en línia de tota Catalunya. He ajudat negocis del Maresme, del Bages, del Vallès Oriental i de l'àrea de Barcelona a aparèixer a Google, al mapa i a ChatGPT." },
        { q: "En quin idioma treballes?", a: "En castellà o en català, com prefereixis, sense intermediaris. El diagnòstic inicial és gratuït." },
      ],
    },
  },
}
