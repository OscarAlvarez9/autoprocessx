import type { Metadata } from "next"
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Agencia WooCommerce: SEO, rendimiento y catálogo | SEOscar"
const DESCRIPTION = "Consultor WooCommerce y SEO WordPress que implementa: SEO técnico, velocidad, integración con ERP y catálogo sobre tu propio WordPress. Barcelona y toda España."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["agencia WooCommerce", "consultor WooCommerce", "experto WooCommerce Barcelona", "WooCommerce WordPress Barcelona", "SEO WooCommerce", "consultor SEO WordPress", "SEO para WordPress", "WPO WooCommerce", "integración WooCommerce ERP"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agencia y consultor WooCommerce" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_ES",
    url: "https://www.seoscar.com/agencia-woocommerce",
  },
  alternates: i18nAlternates("/agencia-woocommerce", "es"),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
