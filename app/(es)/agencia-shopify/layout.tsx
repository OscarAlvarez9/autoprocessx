import type { Metadata } from "next"
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Agencia Shopify en Barcelona: SEO, CRO y catálogo | SEOscar"
const DESCRIPTION = "Agencia Shopify en Barcelona: SEO técnico, velocidad, CRO y catálogo automatizado sobre tu tienda, sin migrar. Reuniones en persona y en remoto en toda España."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["agencia Shopify Barcelona", "agencia Shopify", "agencia ecommerce Shopify", "SEO Shopify", "CRO Shopify", "experto Shopify Barcelona", "Shopify Plus"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agencia Shopify en Barcelona" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_ES",
    url: "https://www.seoscar.com/agencia-shopify",
  },
  alternates: i18nAlternates("/agencia-shopify", "es"),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
