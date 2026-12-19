import type { Metadata } from "next";
import { i18nAlternates } from "@/lib/i18n"

// Servicio continuo de crecimiento ecommerce, todo aplicado por SEOscar. El JSON-LD
// (Service + FAQPage) vive en page.tsx junto a las FAQs que lo alimentan.
const TITLE = "Crecimiento ecommerce: SEO y CRO aplicados en tu tienda | SEOscar"
const DESCRIPTION =
  "Servicio mensual para tiendas Shopify y WooCommerce que ya venden: analizo tus datos, aplico yo los cambios de SEO, CRO y catálogo en la tienda y mido el resultado. Diagnóstico gratis."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["crecimiento ecommerce", "SEO ecommerce", "CRO ecommerce", "optimización de ventas ecommerce", "SEO Shopify", "SEO WooCommerce", "automatización de catálogo"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, crecimiento ecommerce para Shopify y WooCommerce" }],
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
