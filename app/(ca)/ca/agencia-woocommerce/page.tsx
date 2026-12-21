import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import WooCa from "@/components/mui/ca/WooCa"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Agència WooCommerce: SEO, rendiment i catàleg | SEOscar"
const DESCRIPTION = "Consultor WooCommerce que implementa: SEO tècnic, rendiment, integració amb ERP i catàleg automatitzat sobre el teu WordPress. Barcelona i tot Espanya."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["agència WooCommerce", "consultor WooCommerce", "expert WooCommerce Barcelona", "WooCommerce WordPress Barcelona", "SEO WooCommerce", "WPO WooCommerce", "integració WooCommerce ERP"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agència i consultor WooCommerce" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ca_ES",
    url: `${SITE_URL}/ca/agencia-woocommerce`,
  },
  alternates: i18nAlternates("/agencia-woocommerce", "ca"),
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/ca/agencia-woocommerce/#service`,
  name: "Agència i consultor WooCommerce: SEO, rendiment i catàleg",
  description:
    "Consultoria i implementació per a botigues WooCommerce sobre WordPress: SEO tècnic, rendiment (WPO), CRO, integració amb ERP i automatització del catàleg, sobre la instal·lació actual i sense migrar.",
  serviceType: "Consultoria i implementació WooCommerce",
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "City", name: "Barcelona" },
    { "@type": "Country", name: "Espanya" },
  ],
}

// Les mateixes preguntes i respostes que es veuen a la pàgina (FAQS de WooCa).
const FAQS = [
  { q: "Agència WooCommerce o consultor?", a: "Consultor: treballo sol. Analitzo la teva botiga, preparo el pla i implemento jo els canvis al teu WordPress, així que parles sempre amb qui toca el codi. Si tens un desenvolupador de confiança, treballo amb ell i li deixo cada canvi documentat." },
  { q: "Pots integrar WooCommerce amb el meu ERP o amb el meu proveïdor?", a: "Sí, sempre que l'ERP o el proveïdor donin les dades per API, per exportació programada o en un full de càlcul. Els fluxos llegeixen aquesta font i escriuen a WooCommerce per la seva API, amb simulació prèvia i còpia de l'estat anterior. A marea.es la font eren els fulls del proveïdor: 2.293 referències que ara arriben soles a la botiga." },
  { q: "Implementes tu o només dones recomanacions?", a: "Implemento. Treballo sobre una còpia de la botiga (staging) i, quan tot està revisat i ho has confirmat, ho pugem a la botiga real. Les recomanacions sense executar es queden en un PDF; el que ven és el que arriba a producció." },
  { q: "Per què la meva botiga WooCommerce va lenta?", a: "Gairebé sempre per una combinació de hosting just, plugins acumulats, un tema o maquetador pesat i una base de dades sense manteniment. Al diagnòstic mesuro cada capa per separat i et dic quina pesa més en el teu cas concret, amb números." },
  { q: "Faig servir Cloudflare. Pot estar bloquejant ChatGPT?", a: "Pot ser, i passa sovint: les proteccions anti-bot bloquegen per defecte els rastrejadors d'IA. Ho verifico contra el teu domini real i, si estan bloquejats, es deixa passar els bots legítims d'IA sense abaixar la guàrdia davant l'scraping maliciós." },
  { q: "Treballes amb botigues WooCommerce de Barcelona?", a: "Sí. Visc a Sant Andreu de Llavaneres, al Maresme, així que amb botigues de Barcelona i rodalia les reunions clau poden ser en persona. La part tècnica és en remot, i per a la resta d'Espanya funciona igual per videotrucada." },
  { q: "He de migrar de WooCommerce per créixer?", a: "No. Si la teva botiga ja factura amb WooCommerce, migrar és el camí llarg i car. El curt és afinar el que tens: velocitat, rastreig, conversió i catàleg sobre la teva instal·lació actual." },
  { q: "Quant costa?", a: "No hi ha tarifa pública perquè cada instal·lació és diferent: no és el mateix netejar plugins que connectar un ERP. Treballo amb preu tancat després del diagnòstic, així saps què pagues abans de començar." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function AgenciaWooCommercePageCa() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <WooCa />
      </ThemeRegistry>
    </>
  )
}
