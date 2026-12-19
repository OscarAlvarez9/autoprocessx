import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import CrecimientoMuiCa, { type CrecimientoFaqCa } from "@/components/mui/ca/CrecimientoMuiCa"
import JsonLd from "@/components/JsonLd"
import { ORG_ID, SITE_URL } from "@/lib/seo"
import { i18nAlternates } from "@/lib/i18n"

// Servei continu de creixement ecommerce, tot aplicat per SEOscar.
const TITLE = "Creixement ecommerce: SEO i CRO aplicats a la teva botiga | SEOscar"
const DESCRIPTION =
  "Servei mensual per a botigues Shopify i WooCommerce que ja venen: analitzo les teves dades, aplico jo els canvis de SEO, CRO i catàleg a la botiga i mesuro el resultat. Diagnòstic gratuït."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["creixement ecommerce", "SEO ecommerce", "CRO ecommerce", "optimització de vendes ecommerce", "SEO Shopify", "SEO WooCommerce", "automatització de catàleg"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, creixement ecommerce per a Shopify i WooCommerce" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "ca_ES",
    url: `${SITE_URL}/ca/servicios/crecimiento-ecommerce`,
  },
  alternates: i18nAlternates("/servicios/crecimiento-ecommerce", "ca"),
}

// Font única de les FAQs: es pinten a la pàgina (per props) i al FAQPage amb
// el mateix text. Sense preus ni terminis garantits.
const FAQS: CrecimientoFaqCa[] = [
  {
    q: "Quant costa el servei de creixement ecommerce?",
    a: "No publico preu perquè depèn de tres coses: la mida del catàleg, quines palanques cal treballar (SEO, conversió, automatització) i quanta implementació cal cada mes. Després del diagnòstic gratuït et dono la xifra per escrit, abans que decideixis res.",
  },
  {
    q: "Hi ha permanència?",
    a: "No. És un servei mes a mes i el pots deixar quan vulguis. El que s'ha implementat es queda a la teva botiga i és teu. Quan acabem, si vols, hi ha un manteniment opcional a part; no és obligatori.",
  },
  {
    q: "Quant triga a notar-se?",
    a: "Depèn de la palanca i del teu volum, i no et prometré una data. Un canvi de conversió es pot llegir quan hi ha prou visites i comandes per comparar; el SEO va més lent perquè Google ha de rastrejar i tornar a avaluar les pàgines. Per això cada canvi surt amb el punt de partida anotat i cada mes veus què ha passat a les teves dades.",
  },
  {
    q: "Què he de donar-te per començar?",
    a: "Accés d'administració a la botiga (col·laborador a Shopify o usuari a WooCommerce), GA4 i Search Console, i el full del proveïdor si hem de tocar el catàleg. Si no tens l'analítica ben muntada, el primer pas és deixar-la fiable. I una persona del teu costat que aprovi els canvis.",
  },
  {
    q: "En quines plataformes treballes?",
    a: "Shopify i WooCommerce, sobre la botiga que ja tens i sense migrar. Si la teva botiga és en una altra plataforma, ho mirem al diagnòstic i et dic amb sinceritat si encaixa.",
  },
  {
    q: "Gestiones també campanyes de pagament?",
    a: "Sí, també porto campanyes de Google Ads i Meta Ads. Si en el teu cas té sentit, ho mirem al diagnòstic: primer m'asseguro que la mesura i els píxels siguin fiables i que la botiga converteixi aquest trànsit, i després treballo les campanyes.",
  },
  {
    q: "En què es diferencia de l'auditoria?",
    a: "L'auditoria és un producte tancat: un document amb tot el que cal aplicar a la teva botiga i en quin ordre, que pots executar amb qui vulguis. El creixement ecommerce és continu i ho aplico tot jo: cada mes decideixo què toca, ho faig a la teva botiga i mesuro el resultat. Pots començar per l'auditoria o anar directament al pack.",
  },
  {
    q: "Ho implementes tu o només recomanes?",
    a: "Ho aplico tot jo, sobre la teva botiga: fitxes, categories, tema, configuració, mesura i automatitzacions. Tu només confirmes els canvis abans de publicar-los i cada mes reps l'informe amb el que s'ha fet i el que s'ha mesurat.",
  },
]

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/ca/servicios/crecimiento-ecommerce/#service`,
  name: "Creixement ecommerce mes a mes",
  description:
    "Servei continu per a botigues en línia que ja facturen a Shopify o WooCommerce: cada mes, anàlisi de dades, pla prioritzat per impacte en vendes, implementació a la botiga de SEO ecommerce, CRO i automatització de catàleg quan cal, mesura abans i després i informe mensual. Sobre la plataforma actual, sense migrar i sense permanència.",
  serviceType: "SEO i CRO ecommerce aplicats a la botiga",
  url: `${SITE_URL}/ca/servicios/crecimiento-ecommerce`,
  provider: { "@id": ORG_ID },
  areaServed: [{ "@type": "Country", name: "Espanya" }],
  inLanguage: "ca",
  audience: { "@type": "BusinessAudience", audienceType: "Botigues en línia que ja facturen a Shopify o WooCommerce" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Què inclou cada mes",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SEO ecommerce",
          description: "Arquitectura de categories i filtres, fitxes de producte amb dades estructurades, SEO tècnic de la botiga i visibilitat als cercadors d'IA.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "CRO i optimització de vendes",
          description: "Mesura fiable amb GA4 i esdeveniments de compra, localització de friccions a la fitxa, la cistella i el checkout, canvis implementats i mesurats, i tests A/B quan el trànsit ho permet.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Automatització de catàleg i processos",
          description: "Quan el coll d'ampolla és operatiu: alta i actualització de productes des del full del proveïdor, fotos, estoc, atributs i filtres amb fluxos a n8n.",
        },
      },
    ],
  },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "ca",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function CrecimientoEcommercePageCa() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ThemeRegistry>
        <CrecimientoMuiCa faqs={FAQS} />
      </ThemeRegistry>
    </>
  )
}
