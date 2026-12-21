import type { Metadata } from "next";
import { i18nAlternates } from "@/lib/i18n"

const TITLE = "Casos de éxito ecommerce: SEO, CRO y catálogo | SEOscar"
const DESCRIPTION =
  "Casos de éxito ecommerce en WooCommerce y Shopify: el problema de partida, lo que hice y el resultado. Además, automatización, IA y SEO de negocio local y B2B."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["casos de éxito ecommerce", "casos ecommerce", "casos de éxito WooCommerce", "casos de éxito Shopify", "SEO ecommerce resultados", "automatización de catálogo caso", "CRO tienda online"],
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, agencia de ecommerce en Barcelona" }],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_ES",
    url: "https://www.seoscar.com/casos-de-exito",
  },
  alternates: i18nAlternates("/casos-de-exito", "es"),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // El ItemList de casos vivía aquí y se heredaba a las 15 fichas. Ahora está
  // solo en app/casos-de-exito/page.tsx, generado a partir de los casos.
  return children;
}
