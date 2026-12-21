import type { Metadata } from "next"
import ThemeRegistry from "@/components/mui/ThemeRegistry"
import AuditConfigurator from "@/components/commerce/AuditConfigurator"

// Pantalla interna del configurador: fuera del índice y del sitemap.
export const metadata: Metadata = {
  title: { absolute: "Configura tu auditoría SEO y GEO | SEOscar" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
}

export default function ConfiguradorAuditoriaPage() {
  return (
    <ThemeRegistry>
      <AuditConfigurator />
    </ThemeRegistry>
  )
}
