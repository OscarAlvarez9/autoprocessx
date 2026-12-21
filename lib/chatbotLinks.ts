// Artículos de chatbots: traen casi todas las impresiones del blog, pero de
// gente que no busca SEO. No se borran ni se escriben más de este tema; se
// enlazan al agente de ventas IA desde dentro del texto, justo después del
// primer párrafo, con una frase adaptada a cada artículo. El cuerpo viene de
// Contentful, así que la frase se inserta aquí al pintar la página.

const AGENT = "/servicios/agente-ventas-ia"

type Line = { before: string; anchor: string; after: string }

export const CHATBOT_AGENT_LINKS: Record<string, Line> = {
  "cuanto-cuesta-chatbot-empresa": {
    before: "Si tienes una tienda online y quieres que el chatbot venda, no solo que conteste, lo que monto es un ",
    anchor: "agente de ventas IA conectado a tu catálogo",
    after: ": el precio sale del alcance, y te lo digo antes de empezar.",
  },
  "que-es-un-chatbot": {
    before: "En una tienda online, la versión de chatbot que vende es un ",
    anchor: "agente de ventas IA conectado al catálogo",
    after: ": recomienda productos con stock real, resuelve dudas de envío y talla, y lleva al carrito.",
  },
  "chatbot-whatsapp-gratis": {
    before: "Si lo que necesitas es que WhatsApp venda por ti con tu catálogo real, mira el ",
    anchor: "agente de ventas IA para tiendas online",
    after: " que monto sobre Shopify y WooCommerce.",
  },
  "ai-act-chatbot-tienda-online": {
    before: "Si quieres un asistente que cumpla estas obligaciones desde el primer día y además venda, lo monto como ",
    anchor: "agente de ventas IA para tu tienda",
    after: ", con el aviso de IA y el paso a una persona incluidos.",
  },
  "chatbot-web-tienda": {
    before: "Si buscas un chatbot para tu tienda que recomiende productos y cierre ventas, así funciona el ",
    anchor: "agente de ventas IA",
    after: " que conecto a tu catálogo, stock y pedidos.",
  },
  "chatbot-whatsapp-empresa": {
    before: "Si tu empresa es una tienda online, el siguiente paso es un ",
    anchor: "agente de ventas IA en WhatsApp y en la web",
    after: ", conectado al catálogo para que responda con precios y stock reales.",
  },
  "ai-chatbot-empresa": {
    before: "Para una tienda online, lo que más rinde es un ",
    anchor: "agente de ventas IA conectado al catálogo",
    after: ", que atiende, recomienda y vende con tus datos reales.",
  },
}

type Node = { nodeType: string; data?: Record<string, unknown>; content?: Node[]; value?: string; marks?: unknown[] }

/** Devuelve el documento con la frase de enlace tras el primer párrafo. */
export function withAgentLink<T>(slug: string, body: T): T {
  const line = CHATBOT_AGENT_LINKS[slug]
  const doc = body as unknown as Node
  if (!line || !doc || typeof doc !== "object" || !Array.isArray(doc.content)) return body
  const text = (value: string): Node => ({ nodeType: "text", value, marks: [], data: {} })
  const paragraph: Node = {
    nodeType: "paragraph",
    data: {},
    content: [
      text(line.before),
      { nodeType: "hyperlink", data: { uri: AGENT }, content: [text(line.anchor)] },
      text(line.after),
    ],
  }
  const i = doc.content.findIndex((n) => n.nodeType === "paragraph")
  const at = i === -1 ? 0 : i + 1
  return { ...doc, content: [...doc.content.slice(0, at), paragraph, ...doc.content.slice(at)] } as unknown as T
}
