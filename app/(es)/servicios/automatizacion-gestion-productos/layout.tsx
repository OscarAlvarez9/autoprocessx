import type { Metadata } from "next"
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Automatización y gestión de catálogo WooCommerce | SEOscar"
const DESCRIPTION =
  "Automatización de catálogo en WooCommerce: alta desde la hoja del proveedor, fotos por EAN, categorías, variantes, stock y SEO. Tu equipo solo revisa y aprueba."
const URL = "https://www.seoscar.com/servicios/automatizacion-gestion-productos"

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "automatización de catálogo",
    "gestión de catálogo WooCommerce",
    "automatizar gestión de productos",
    "automatización gestión de productos",
    "automatizar catálogo ecommerce",
    "carga masiva de productos",
    "automatizar alta de productos",
    "sincronizar stock proveedor",
    "PIM ecommerce",
    "n8n WooCommerce productos",
  ],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agencia de ecommerce en Barcelona" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_ES",
    url: URL,
  },
  alternates: i18nAlternates("/servicios/automatizacion-gestion-productos", "es"),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
