// Preguntas frecuentes de /servicios/automatizaciones. Un solo origen para el
// texto visible (components/mui/AutomatizacionMui.tsx) y para el FAQPage
// JSON-LD (app/(es)/servicios/automatizaciones/page.tsx).

export type Faq = { q: string; a: string }

export const AUTOMATIZACION_FAQS: Faq[] = [
  { q: "¿Automatizas cualquier cosa que te pida?", a: "No. Primero audito tus procesos con business intelligence: veo cómo se mueve la información en tu negocio y qué flujos no funcionan. Con eso diseño la estrategia: qué automatizar, en qué orden y qué no merece la pena. No es automatizar por automatizar." },
  { q: "¿Por qué n8n y no Make o Zapier?", a: "Por tres razones que se notan en la factura y en el control. Una: n8n corre self-hosted en tu servidor, así que tus pedidos y tus clientes no pasan por la nube de un tercero. Dos: no pagas cuota por tarea; con el volumen de un ecommerce, Make y Zapier se vuelven caros justo cuando más vendes. Y tres: cuando el nodo no llega, escribo el código en Node o Python dentro del propio flujo, cosa que en las alternativas cerradas no puedes hacer. Dicho con la misma honestidad: para automatizaciones personales sencillas, Make o Zapier valen; para la operativa de una tienda, no los recomiendo." },
  { q: "¿Puedo contratar solo la automatización, sin el pack?", a: "Sí. La automatización se contrata suelta: empiezo por el proceso que más tiempo te come y crecemos desde ahí. Si además quieres trabajar SEO y conversión, el servicio de Crecimiento ecommerce lo une todo y lo aplico yo." },
  { q: "¿Se rompe si cambio de ERP o de plataforma?", a: "No te ato a un proveedor. La lógica vive en código propio dentro de n8n; si cambias de ERP, adapto los conectores sin rehacer todo. Sin lock-in." },
  { q: "¿Quién lo mantiene?", a: "Yo. Cuando los flujos ya funcionan, puedes seguir con un mantenimiento opcional: los vigilo, ajusto y amplío según evoluciona tu tienda. Y te dejo el código, para que no dependas de nadie." },
  { q: "¿Dónde vive n8n?", a: "Self-hosted en tu infraestructura o en la mía. Sin cuota por ejecución que se dispara al escalar, y sin que tus datos salgan a un SaaS de terceros." },
  { q: "¿Cuánto tarda ponerlo en marcha?", a: "Depende de los procesos. Empiezo por el que más tiempo te come para que el ahorro se note pronto; lo concretamos en el diagnóstico." },
  { q: "¿Y si mi caso no está en la lista?", a: "La lista son ejemplos, no límites. Si es repetitivo, tiene reglas y toca tus sistemas, casi seguro que se automatiza. Lo vemos en el diagnóstico." },
]
