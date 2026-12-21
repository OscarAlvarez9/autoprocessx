import type { Metadata } from "next"
import { baseMetadata } from "@/lib/siteMetadata"
import { i18nAlternates } from "@/lib/i18n"
import Link from "next/link"
import LegalShell from "@/components/LegalShell"
import CookiePreferencesButton from "@/components/CookiePreferencesButton"

export const metadata: Metadata = {
    title: { absolute: "Política de cookies: qué uso y cómo gestionarlas | SEOscar" },
    description: "Qué cookies técnicas y analíticas utiliza la web de SEOscar, con qué finalidad y cómo puedes aceptarlas, rechazarlas o retirar tu consentimiento cuando quieras.",
    openGraph: { ...baseMetadata.openGraph, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SEOscar, consultor SEO para ecommerce en Barcelona" }], url: "https://www.seoscar.com/cookies", title: "Política de cookies: qué uso y cómo gestionarlas | SEOscar", description: "Qué cookies técnicas y analíticas utiliza la web de SEOscar, con qué finalidad y cómo puedes aceptarlas, rechazarlas o retirar tu consentimiento cuando quieras." },
    twitter: { ...baseMetadata.twitter, title: "Política de cookies: qué uso y cómo gestionarlas | SEOscar", description: "Qué cookies técnicas y analíticas utiliza la web de SEOscar, con qué finalidad y cómo puedes aceptarlas, rechazarlas o retirar tu consentimiento cuando quieras." },
    alternates: i18nAlternates("/cookies", "es"),
    robots: { index: true, follow: true },
}

// TODO (datos reales): confirmar el listado de cookies/proveedores reales y sus
// plazos de caducidad cuando se cierre el stack de analítica/marketing.

export default function CookiesPage() {
    return (
        <LegalShell
            title="Política de cookies"
            intro="Qué cookies usamos, para qué, y cómo puedes aceptarlas o rechazarlas."
            updatedAt="14 de octubre de 2026"
        >
            <section>
                <h2>1. Qué son las cookies</h2>
                <p>
                    Las cookies son pequeños archivos que se almacenan en tu dispositivo al
                    visitar un sitio web. Sirven para recordar tu actividad y preferencias.
                </p>
            </section>

            <section>
                <h2>2. Cookies que utilizamos</h2>
                <ul>
                    <li><strong>Técnicas (necesarias):</strong> imprescindibles para el funcionamiento del sitio y para recordar tu elección sobre cookies. No requieren consentimiento.</li>
                    <li><strong>Analíticas y de marketing:</strong> Google Tag Manager y Google Analytics (Google Ireland Ltd.), que miden el uso del sitio. <strong>Solo se activan si las aceptas.</strong></li>
                </ul>
            </section>

            <section>
                <h2>3. Consentimiento</h2>
                <p>
                    Al entrar por primera vez te mostramos un aviso para aceptar o rechazar las
                    cookies no necesarias. Mientras no aceptes, <strong>no se carga ningún script
                    de analítica ni marketing</strong>. Puedes cambiar tu decisión en cualquier momento:
                </p>
                <div className="mt-5">
                    <CookiePreferencesButton />
                </div>
            </section>

            <section>
                <h2>4. Cómo gestionarlas en tu navegador</h2>
                <p>
                    Además, puedes bloquear o eliminar las cookies desde la configuración de tu
                    navegador (Chrome, Firefox, Safari, Edge). Ten en cuenta que algunas funciones
                    podrían verse afectadas.
                </p>
            </section>

            <section>
                <h2>5. Más información</h2>
                <p>
                    Consulta también nuestra <Link href="/privacidad">política de privacidad</Link>.
                </p>
            </section>
        </LegalShell>
    )
}
