import type { MetadataRoute } from 'next'
import { allCaseSlugs } from '@/lib/casesEcom'
import { blogCategories } from '@/lib/blog'
import { getAllPosts } from '@/lib/contentful'
import { hasCatalan, localizePath } from '@/lib/i18n'
import LASTMOD from '@/lib/lastmod.generated.json'

// Sin esto el sitemap se genera solo en build y los posts nuevos de Contentful
// no entran hasta el siguiente deploy. Con revalidate se refresca como el blog.
export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getAllPosts()
  const baseUrl = 'https://www.seoscar.com'
  // Fecha real del último cambio de cada página (scripts/build-lastmod.mjs),
  // no la hora del despliegue: si todas cambian a cada deploy, Google deja de
  // fiarse del lastmod. Sin fecha conocida, la URL va sin lastmod.
  const dates = LASTMOD as Record<string, string>
  const newest = (...ds: (string | Date | undefined)[]) => {
    const t = ds.filter(Boolean).map((d) => new Date(d as string).getTime()).filter((n) => !Number.isNaN(n))
    return t.length ? new Date(Math.max(...t)) : undefined
  }
  const latestPost = newest(...blogPosts.map((p) => p.date))
  const at = (path: string) => (path === '/blog' ? newest(dates[path], latestPost) : newest(dates[path]))

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: at('/'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/diagnostico`, lastModified: at('/diagnostico'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/servicios/automatizaciones`, lastModified: at('/servicios/automatizaciones'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/servicios/automatizacion-gestion-productos`, lastModified: at('/servicios/automatizacion-gestion-productos'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/servicios/a-medida`, lastModified: at('/servicios/a-medida'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/servicios/crecimiento-ecommerce`, lastModified: at('/servicios/crecimiento-ecommerce'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/servicios/agente-ventas-ia`, lastModified: at('/servicios/agente-ventas-ia'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/servicios/auditoria-seo-geo`, lastModified: at('/servicios/auditoria-seo-geo'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/posicionamiento-geo`, lastModified: at('/posicionamiento-geo'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/agencia-magento`, lastModified: at('/agencia-magento'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/agencia-shopify`, lastModified: at('/agencia-shopify'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/agencia-woocommerce`, lastModified: at('/agencia-woocommerce'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/casos-de-exito`, lastModified: at('/casos-de-exito'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/metodo`, lastModified: at('/metodo'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/sobre-nosotros`, lastModified: at('/sobre-nosotros'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/seo-catalunya`, lastModified: at('/seo-catalunya'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/agencia-seo-maresme`, lastModified: at('/agencia-seo-maresme'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/consultor-seo-barcelona`, lastModified: at('/consultor-seo-barcelona'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/consultor-seo-mataro`, lastModified: at('/consultor-seo-mataro'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/consultor-seo-premia-de-mar`, lastModified: at('/consultor-seo-premia-de-mar'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/consultor-seo-valles-oriental`, lastModified: at('/consultor-seo-valles-oriental'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/consultor-seo-granollers`, lastModified: at('/consultor-seo-granollers'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: at('/blog'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/aviso-legal`, lastModified: at('/aviso-legal'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/privacidad`, lastModified: at('/privacidad'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/cookies`, lastModified: at('/cookies'), changeFrequency: 'yearly', priority: 0.3 },
  ]

  const caseRoutes: MetadataRoute.Sitemap = allCaseSlugs().map((slug) => ({
    url: `${baseUrl}/casos-de-exito/${slug}`,
    lastModified: at('/casos-de-exito/[slug]'),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const blogCategoryRoutes: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: `${baseUrl}/blog/categoria/${c.slug}`,
    lastModified: newest(...blogPosts.filter((p) => p.category === c.slug).map((p) => p.date)),
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  const blogPostRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  // Versión en catalán: cada página con traducción sale dos veces (es y ca) y
  // las dos llevan la referencia cruzada de idiomas, igual que el hreflang
  // de su <head>. El blog solo existe en castellano.
  const withCatalan = (routes: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
    routes.flatMap((r) => {
      const path = r.url.replace(baseUrl, '') || '/'
      if (!hasCatalan(path)) return [r]
      const es = `${baseUrl}${path === '/' ? '' : path}`
      const ca = `${baseUrl}${localizePath(path, 'ca')}`
      const alternates = { languages: { es, ca, 'x-default': es } }
      return [
        { ...r, url: es, alternates },
        { ...r, url: ca, alternates },
      ]
    })

  return [...withCatalan(staticRoutes), ...withCatalan(caseRoutes), ...blogCategoryRoutes, ...blogPostRoutes]
}
