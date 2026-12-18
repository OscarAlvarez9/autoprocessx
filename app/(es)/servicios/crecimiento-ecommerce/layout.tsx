import type { Metadata } from "next";
import { i18nAlternates } from "@/lib/i18n"

// Keyword principal: "consultoría ecommerce" (servicio continuo). El JSON-LD
// (Service + FAQPage) vive en page.tsx junto a las FAQs que lo alimentan.
const TITLE = "Consultoría ecommerce mes a mes: SEO y CRO | SEOscar"
const DESCRIPTION =
  "Consultoría ecommerce para tiendas Shopify y WooCommerce que ya venden: SEO, CRO y automatización cada mes. Lo implemento y lo mido. Diagnóstico gratis."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["consultoría ecommerce", "consultoría ecommerce mensual", "CRO ecommerce", "optimización de ventas ecommerce", "SEO ecommerce", "consultoría Shopify", "consultoría WooCommerce", "automatización de catálogo"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, consultoría ecommerce para Shopify y WooCommerce" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_ES",
    url: "https://www.seoscar.com/servicios/crecimiento-ecommerce",
  },
  alternates: i18nAlternates("/servicios/crecimiento-ecommerce", "es"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
