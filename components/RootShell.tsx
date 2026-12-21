// Lo común a los dos layouts raíz (castellano en app/(es), catalán en
// app/(ca)): fuentes, schema global, proveedores y <html lang>. Hay dos
// layouts raíz para que cada página salga del servidor con su lang correcto
// sin volver dinámica la web.
import { Geist, Geist_Mono, Fraunces, IBM_Plex_Mono, Inter } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import "@/app/globals.css";
import { ContactDrawerProvider } from "@/context/ContactDrawerContext";
import ContactDrawer from "@/components/ContactDrawer";
// import ChatWidget from "@/components/ChatWidget"; // desactivado temporalmente
import CookieConsent from "@/components/CookieConsent";
import { FOUNDER_ID, ORG_PROFILES, founderSchema } from "@/lib/seo";
import LocaleProvider from "@/components/LocaleProvider";
import type { Locale } from "@/lib/i18n";

// Geist solo la usan el formulario de contacto (cerrado al cargar) y las
// páginas antiguas en Tailwind. Sin precarga, para que no compita con las
// fuentes del titular en el primer pintado; se descarga cuando se usa.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

// Sistema tipográfico (paleta v3): serif editorial (Fraunces) + mono (IBM Plex) + Inter.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const plexMono = IBM_Plex_Mono({ variable: "--font-mono-plex", weight: ["400", "500", "600"], subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-sans-body", subsets: ["latin"], display: "swap" });

const SITE_URL = "https://www.seoscar.com"
const ORG_ID = `${SITE_URL}/#organization`

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "SEOscar",
  alternateName: "SEOscar · Óscar Álvarez, consultor SEO para ecommerce",
  // Existe otra "SEOscar" (un SaaS en inglés, registrado once meses después).
  // disambiguatingDescription es la propiedad de schema.org pensada justo para
  // esto: decirle al buscador qué entidad es esta sin nombrar a la otra.
  disambiguatingDescription: "Consultoría SEO para tiendas online en España, de Óscar Álvarez. No está relacionada con ninguna plataforma de software del mismo nombre.",
  foundingDate: "2025",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo-square.png`,
    width: 512,
    height: 512,
  },
  // Misma definición que el bloque visible de la home (EntityDefinition).
  description: "SEOscar es la consultoría de Óscar Álvarez, analista de datos y consultor SEO de ecommerce con base en Sant Andreu de Llavaneres (Maresme, Barcelona). Trabaja sobre tiendas Shopify y WooCommerce ya en marcha, sin migrarlas: SEO y GEO, conversión y automatización del catálogo. Él mismo analiza, implementa y mide.",
  slogan: "Más tráfico que compra. Más visitas que convierten.",
  // Antes era un array vacío, que afirma "no tengo perfiles". Ahora van los
  // dos perfiles del negocio: LinkedIn de empresa y ficha de Google.
  sameAs: ORG_PROFILES,
  // Enlaza la marca con la persona. "SEOscar" lo puede registrar cualquiera;
  // "Óscar Álvarez" no, así que es la entidad que conviene consolidar.
  founder: { "@id": FOUNDER_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sant Andreu de Llavaneres",
    addressRegion: "Barcelona, Cataluña",
    addressCountry: "ES",
  },
  email: "contacta@seoscar.com",
  areaServed: [
    { "@type": "Country", name: "España" },
    { "@type": "AdministrativeArea", name: "Unión Europea" },
  ],
  knowsLanguage: ["es", "en", "ca"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    areaServed: ["ES", "EU"],
    availableLanguage: ["Spanish", "Catalan", "English"],
  },
  knowsAbout: [
    "SEO para ecommerce",
    "GEO / AI Search",
    "CRO / optimización de conversión",
    "agente de ventas IA",
    "Shopify",
    "WooCommerce",
    "automatización de procesos con n8n",
    "arquitectura RAG",
    "crecimiento de tiendas online",
    "tráfico orgánico que compra",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de SEOscar",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Crecimiento ecommerce (SEO, GEO y CRO)",
          url: `${SITE_URL}/servicios/crecimiento-ecommerce`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Agente de ventas IA",
          url: `${SITE_URL}/servicios/agente-ventas-ia`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Automatización de procesos con n8n",
          url: `${SITE_URL}/servicios/automatizaciones`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Auditoría SEO, GEO y CRO",
          url: `${SITE_URL}/servicios/auditoria-seo-geo`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Plataformas internas a medida con IA",
          url: `${SITE_URL}/servicios/a-medida`,
        },
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "SEOscar",
  url: SITE_URL,
  description: "Consultoría SEO de ecommerce de Óscar Álvarez, desde Sant Andreu de Llavaneres (Maresme): SEO y GEO, conversión y automatización del catálogo para Shopify y WooCommerce.",
  inLanguage: ["es-ES", "ca-ES"],
  publisher: { "@id": ORG_ID },
};


export default function RootShell({
  lang,
  children,
}: Readonly<{
  lang: Locale;
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${plexMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head suppressHydrationWarning>
        {/* Analytics (GTM + GA) are loaded by <CookieConsent /> only after the
            user grants consent, see components/CookieConsent.tsx (RGPD). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          suppressHydrationWarning
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          suppressHydrationWarning
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
          suppressHydrationWarning
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col relative bg-background">
        {/* Single root wrapper, protects React reconciliation against third-party DOM mutations
            (browser extensions, GTM-injected scripts, Calendly widget, etc.) */}
        <div suppressHydrationWarning className="contents">
          <AppRouterCacheProvider options={{ key: "mui" }}>
            <ContactDrawerProvider>
              <LocaleProvider locale={lang}>
                <div className="relative z-10 flex flex-col min-h-full">
                    {children}
                </div>
              </LocaleProvider>

              <ContactDrawer />
            </ContactDrawerProvider>
            {/* Chatbot desactivado temporalmente hasta actualizar su contenido. */}
            {/* <ChatWidget /> */}
            <CookieConsent />
          </AppRouterCacheProvider>
        </div>
      </body>
    </html>
  );
}
