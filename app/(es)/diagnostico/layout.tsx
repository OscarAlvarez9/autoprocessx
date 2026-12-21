import type { Metadata } from "next"
import { i18nAlternates } from "@/lib/i18n"

export const metadata: Metadata = {
  title: { absolute: "Auditoría SEO gratis de tu ecommerce en 24-48 h | SEOscar" },
  description: "Diagnóstico gratuito de tu tienda online: respondes cuatro preguntas, reviso tu web a mano y en 24-48 h te digo dónde se te escapan las ventas. Sin compromiso.",
  keywords: ["auditoría SEO gratis", "auditoría SEO gratis ecommerce", "auditoría tienda online gratis", "diagnóstico ecommerce", "diagnóstico SEO ecommerce", "análisis de conversión ecommerce"],
  openGraph: {
            images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agencia de ecommerce en Barcelona" }],
    title: "Auditoría SEO gratis de tu ecommerce en 24-48 h | SEOscar",
    description: "Diagnóstico gratuito de tu tienda online: respondes cuatro preguntas, reviso tu web a mano y en 24-48 h te digo dónde se te escapan las ventas. Sin compromiso.",
    type: "website",
    locale: "es_ES",
    url: "https://www.seoscar.com/diagnostico",
  },
  alternates: i18nAlternates("/diagnostico", "es"),
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
