import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import ShopifyCa from "@/components/mui/ca/ShopifyCa"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Agència Shopify a Barcelona: SEO, CRO i catàleg | SEOscar"
const DESCRIPTION = "Agència Shopify a Barcelona: SEO tècnic, velocitat, CRO i catàleg automatitzat sobre la teva botiga, sense migrar. Reunions en persona i en remot a tot Espanya."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["agència Shopify Barcelona", "agència Shopify", "agència ecommerce Shopify", "SEO Shopify", "CRO Shopify", "expert Shopify Barcelona", "Shopify Plus"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agència Shopify a Barcelona" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ca_ES",
    url: `${SITE_URL}/ca/agencia-shopify`,
  },
  alternates: i18nAlternates("/agencia-shopify", "ca"),
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/ca/agencia-shopify/#service`,
  name: "Agència Shopify a Barcelona: SEO, CRO i catàleg per a botigues Shopify",
  description:
    "SEO tècnic sobre el tema, CRO i automatització del catàleg per a botigues Shopify i Shopify Plus, sobre la botiga actual i sense migrar. Reunions en persona a Barcelona i rodalia i feina en remot per a tot Espanya.",
  serviceType: "Optimització de botigues Shopify",
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "City", name: "Barcelona" },
    { "@type": "Country", name: "Espanya" },
  ],
}

// Les mateixes preguntes i respostes que es veuen a la pàgina (FAQS de ShopifyCa).
const FAQS = [
  { q: "Ets una agència Shopify o treballes sol?", a: "Treballo sol. La pàgina es diu agència Shopify perquè així es busca el servei, però qui analitza la teva botiga, prepara el pla i fa els canvis al tema soc jo, l'Óscar. Parles sempre amb qui fa la feina." },
  { q: "Ens podem reunir en persona a Barcelona?", a: "Sí. Tinc la base a Sant Andreu de Llavaneres i em desplaço a Barcelona i rodalia per a les reunions que s'ho valen: l'arrencada, la revisió del pla o una decisió important. La feina diària és en remot, i amb botigues de la resta d'Espanya tot va per videotrucada." },
  { q: "He de migrar o canviar de tema?", a: "No. Treballo sobre la teva Shopify i el teu tema actuals. Una migració és cara, arriscada per al SEO i gairebé mai no és el coll d'ampolla; el més habitual és que hi hagi més marge en el que ja tens." },
  { q: "Què necessites de la meva botiga per començar?", a: "Per al diagnòstic n'hi ha prou amb l'URL de la teva botiga i unes poques preguntes. Si continuem, necessito accés a Search Console i a l'analítica, i un compte propi a la teva Shopify per implementar els canvis." },
  { q: "Necessito Shopify Plus per millorar la conversió?", a: "Per a la majoria de botigues, no. Plus desbloqueja la personalització del checkout, però gairebé tot el marge de conversió és abans del checkout: fitxa, cistella, confiança i velocitat. Primer s'exprimeix això; Plus es planteja quan els números ho justifiquen." },
  { q: "Les apps estan frenant la meva botiga?", a: "Probablement alguna sí. Cada app afegeix pes i unes quantes deixen restes quan es desinstal·len. Al diagnòstic mesuro quant pesa cada script i què aporta cada app a la venda. El més habitual és poder eliminar-ne unes quantes sense perdre cap funció." },
  { q: "Quant costa?", a: "Cada botiga és diferent, així que no hi ha tarifes de catàleg. El preu surt del diagnòstic, amb un pla prioritzat perquè sàpigues què pagues i per què." },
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

export default function AgenciaShopifyPageCa() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <ShopifyCa />
      </ThemeRegistry>
    </>
  )
}
