"use client"

import { useState, useEffect } from "react"
import Link from "@/components/LocaleLink"
import Image from "next/image"
import { motion } from "motion/react"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Accordion from "@mui/material/Accordion"
import AccordionSummary from "@mui/material/AccordionSummary"
import AccordionDetails from "@mui/material/AccordionDetails"
import { siShopify } from "simple-icons"
import { tokens, fonts } from "@/lib/mui/theme"
import BrandCaseCard from "@/components/mui/BrandCaseCard"
import { getCase, casePhoto, caseVertical } from "@/lib/casesEcom"
import { SiteHeader, SiteFooter, DiagnosticoCTA, ServiceHero, StatementBand, Reveal, ArtifactWindow, Crumbs, useReducedMotionSafe } from "@/components/mui/shared"
import { BlockGlyph, EsNoMark, type GlyphName } from "@/components/mui/landingGlyphs"
import { FrenosSection } from "@/components/mui/landingSections"
import { UnnecessaryApps, AuditFindings } from "@/components/mui/artifacts"
import QuickAnswers from "@/components/mui/QuickAnswers"
import { RESPUESTAS } from "@/lib/respuestas"

/* ---------- artefacto: ficha con schema en verde y velocidad ---------- */

function SchemaSpeed() {
  const reduce = useReducedMotionSafe()
  const checks = [["precio", "12,90 €"], ["disponibilidad", "en stock"], ["valoración", "4,8 / 5"]]
  return (
    <ArtifactWindow tag="ficha · schema en verde + velocidad" ratio="16 / 10">
      <Box sx={{ height: { xs: "auto", sm: "100%" }, display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: { xs: "none", sm: 1 }, minHeight: 0, display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "0.9fr 1.1fr" }, gap: 1.5 }}>
          {/* ficha de producto */}
          <Box sx={{ display: { xs: "grid", sm: "flex" }, flexDirection: "column", gridTemplateColumns: "56px minmax(0, 1fr) auto", columnGap: 1.5, rowGap: { xs: 0.25, sm: 0.75 }, alignItems: { xs: "center", sm: "stretch" }, border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, bgcolor: tokens.win, p: 1.25, minWidth: 0 }}>
            <Box sx={{ gridColumn: 1, gridRow: "1 / span 2", aspectRatio: { xs: "1 / 1", sm: "4 / 3" }, borderRadius: 1.5, bgcolor: "#E7EAE6", display: "grid", placeItems: "center" }}>
              <Box component="svg" viewBox="0 0 24 24" sx={{ width: 26, height: 26 }} aria-hidden>
                <path d="M3 17l5-5 4 4 3-3 6 6M4 4h16v16H4z" fill="none" stroke={tokens.muted} strokeWidth="1.4" strokeLinejoin="round" />
              </Box>
            </Box>
            <Typography sx={{ gridColumn: 2, gridRow: 1, fontSize: { xs: 13.5, sm: 12 }, fontWeight: 700, color: tokens.ink }}>Producto</Typography>
            <Typography sx={{ gridColumn: 2, gridRow: 2, fontFamily: fonts.mono, fontSize: { xs: 13, sm: 12 }, fontWeight: 700, color: tokens.teal }}>12,90 €</Typography>
            <Box sx={{ gridColumn: 3, gridRow: "1 / span 2", mt: { xs: 0, sm: 0.25 }, textAlign: "center", borderRadius: 1.25, bgcolor: `#${siShopify.hex}`, py: { xs: 0.75, sm: 0.5 }, px: { xs: 1.75, sm: 0 } }}>
              <Typography sx={{ fontSize: { xs: 12.5, sm: 11 }, fontWeight: 700, color: "#fff" }}>Añadir</Typography>
            </Box>
          </Box>
          {/* schema validado + velocidad */}
          <Stack spacing={1} sx={{ minWidth: 0 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 10 }, color: tokens.muted }}>datos estructurados</Typography>
            {checks.map(([k, v], i) => (
              <Stack key={k} direction="row" component={motion.div}
                initial={reduce ? false : { opacity: 0, x: 6 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                spacing={0.75} sx={{ alignItems: "center", bgcolor: `${tokens.teal}0D`, border: `1px solid ${tokens.teal}22`, borderRadius: 1.25, px: 1, py: 0.5 }}>
                <Box component="svg" viewBox="0 0 24 24" sx={{ width: 13, height: 13, flexShrink: 0 }} aria-hidden>
                  <path d="M5 12.5l4 4L19 7" fill="none" stroke={tokens.teal} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </Box>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 10.5 }, color: tokens.ink, flex: 1 }}>{k}</Typography>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 10.5 }, color: tokens.teal, fontWeight: 700 }}>{v}</Typography>
              </Stack>
            ))}
            <Box sx={{ mt: { xs: 0.5, sm: "auto" }, border: `1px solid ${tokens.lineSoft}`, borderRadius: 1.5, p: 1 }}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 0.5 }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 10 }, color: tokens.muted }}>velocidad móvil</Typography>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 10.5 }, fontWeight: 700, color: tokens.teal }}>rápida</Typography>
              </Stack>
              <Box sx={{ height: 6, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden" }}>
                <Box component={motion.div} initial={reduce ? { width: "88%" } : { width: 0 }} whileInView={{ width: "88%" }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  sx={{ height: "100%", borderRadius: 999, bgcolor: tokens.teal }} />
              </Box>
            </Box>
          </Stack>
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 9.5 }, color: tokens.muted, mt: 1.25 }}>
          esquema ilustrativo · el estado real de tu ficha sale del diagnóstico
        </Typography>
      </Box>
    </ArtifactWindow>
  )
}

/* ---------- artefacto: URLs duplicadas y autoridad repartida ---------- */

function DuplicateUrlsArt() {
  const reduce = useReducedMotionSafe()
  const [fixed, setFixed] = useState(false)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setFixed((f) => !f), 2800)
    return () => clearInterval(t)
  }, [reduce])
  const rowSx = { display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { xs: "flex-start", md: "center" }, justifyContent: "space-between", gap: { xs: 0.6, md: 1 }, bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}`, borderRadius: 1.5, px: 1, py: { xs: 0.9, md: 0.7 } } as const
  // xs: la ruta parte por cualquier carácter; md+: una línea con elipsis y sin ancho mínimo intrínseco
  const pathSx = { fontFamily: fonts.mono, fontSize: { xs: 12, md: 10.5 }, minWidth: 0, maxWidth: "100%", overflowWrap: "anywhere", whiteSpace: { md: "nowrap" }, overflow: { md: "hidden" }, textOverflow: { md: "ellipsis" }, contain: { md: "inline-size" }, flex: { md: 1 } } as const
  const chipSx = { fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 8.5 }, borderRadius: 999, px: 0.8, py: 0.15, whiteSpace: "nowrap", flexShrink: 0 } as const
  return (
    <ArtifactWindow tag="URLs · autoridad repartida" ratio="16 / 11">
      <Box sx={{ height: { xs: "auto", md: "100%" }, display: "flex", flexDirection: "column" }}>
        <Stack spacing={0.6}>
          <Box sx={rowSx}>
            <Typography sx={{ ...pathSx, color: tokens.muted }}>/collections/relojes/products/automatico-acero</Typography>
            <Typography sx={{ ...chipSx, color: tokens.muted, bgcolor: tokens.surface }}>enlazada desde el tema</Typography>
          </Box>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: "center", pl: 0.5 }}>
            <Box component="svg" viewBox="0 0 24 24" sx={{ width: 13, height: 13 }} fill="none" stroke={tokens.petrol} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4v13M7 12l5 5 5-5" /></Box>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 8.5 }, color: tokens.petrol }}>canonical</Typography>
          </Stack>
          <Box sx={{ ...rowSx, borderColor: `${tokens.petrol}44` }}>
            <Typography sx={{ ...pathSx, color: tokens.petrol, fontWeight: 700 }}>/products/automatico-acero</Typography>
            <Typography sx={{ ...chipSx, color: tokens.petrol, bgcolor: `${tokens.petrol}12` }}>canónica</Typography>
          </Box>
        </Stack>
        <Box sx={{ mt: "auto", pt: { xs: 2.5, md: 1.5 } }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 0.5 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9.5 }, color: tokens.muted }}>autoridad de enlace</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9.5 }, fontWeight: 700, color: fixed ? tokens.teal : tokens.muted }}>{fixed ? "consolidada" : "repartida"}</Typography>
          </Stack>
          <Box sx={{ display: "flex", gap: 0.5, height: 10, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden", p: "1px" }}>
            <Box component={motion.div} animate={{ width: fixed ? "0%" : "52%" }} transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} sx={{ height: "100%", borderRadius: 999, bgcolor: tokens.muted }} />
            <Box component={motion.div} animate={{ width: fixed ? "100%" : "40%" }} transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} sx={{ height: "100%", borderRadius: 999, bgcolor: tokens.petrol }} />
          </Box>
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9 }, color: tokens.muted, mt: 1.25 }}>el canonical apunta bien, la autoridad se reparte igual · se corrige en el tema</Typography>
      </Box>
    </ArtifactWindow>
  )
}

// Reutiliza el artefacto de apps de la Home con sus mismas cifras ilustrativas
// (14 apps, +11, 340€/mes) para que Home y landing cuenten la misma historia.
function AppsArtifact() {
  return (
    <ArtifactWindow tag="apps · coste real" ratio="4 / 3">
      <Box sx={{ height: { xs: "auto", sm: "100%" }, display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: { xs: "none", sm: 1 }, minHeight: 0 }}>
          <UnnecessaryApps bare tag="apps instaladas · 14" more="+ 11 más…" loadTag="carga +2,4s" total="340€/mes" />
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9 }, color: tokens.muted, mt: 1 }}>ejemplo ilustrativo · el coste y la carga reales salen del diagnóstico</Typography>
      </Box>
    </ArtifactWindow>
  )
}

const AUDIT_FINDINGS: { t: string; tag: string; red?: boolean }[] = [
  { t: "Enlazado interno a URL de colección", tag: "alto", red: true },
  { t: "Schema de producto sin offers", tag: "alto", red: true },
  { t: "Apps sin uso cargando JS", tag: "medio" },
  { t: "Colecciones de tag indexadas", tag: "medio" },
]

/* ---------- datos ---------- */

const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } } as const

const FRENOS: readonly (readonly [string, string, GlyphName])[] = [
  ["URLs duplicadas de colección y producto", "Shopify genera dos rutas para el mismo producto: la limpia (/products/) y la que arrastra la colección (/collections/.../products/). El canonical apunta bien, pero el enlazado interno de la mayoría de temas reparte la autoridad entre las dos versiones. Se corrige en el tema, no con una app.", "fork-urls"],
  ["Apps que se acumulan y frenan la tienda", "Cada app inyecta su JavaScript, y muchas dejan código huérfano al desinstalarse. El resultado es una tienda que carga lenta en móvil, justo donde ocurren la mayoría de tus visitas. La solución no es un tema nuevo: es limpiar lo que sobra y medir lo que queda.", "apps-weight"],
  ["Datos estructurados incompletos", "Muchos temas traen un schema de producto básico o roto: sin precio visible para Google, sin disponibilidad, sin valoraciones. Eso te resta resultados enriquecidos en Google y te resta citabilidad cuando una IA busca qué recomendar.", "schema"],
  ["Páginas de tag y colecciones thin", "Las etiquetas de producto generan páginas de colección filtrada con poco contenido que compiten entre sí. Bien gestionadas son long-tail; sin gestionar son ruido que diluye el rastreo.", "thin-pages"],
  ["Un checkout que no puedes tocar, y lo que sí puedes", "En los planes estándar el checkout de Shopify no se personaliza a nivel de código. La conversión se gana antes: ficha de producto, carrito, confianza, velocidad y un Shop Pay bien aprovechado. Ahí es donde el CRO tiene recorrido real.", "checkout-lock"],
]

const TRABAJO: readonly (readonly [string, React.ReactNode, GlyphName])[] = [
  ["SEO técnico sobre tu tema", "Entro en el Liquid de tu tema: enlazado interno hacia las URLs canónicas, jerarquía de colecciones, metafields para enriquecer fichas, robots.txt.liquid afinado, schema de producto completo y velocidad real en móvil. Trabajo sobre tu tema actual y documento cada cambio.", "code-theme"],
  ["Visible también en buscadores con IA", "Shopify sirve el HTML ya renderizado, así que ChatGPT o Perplexity pueden leer tu tienda si nada se lo impide. Compruebo que sus bots entran, y ordeno fichas, colecciones y preguntas frecuentes para que respondan dudas de compra reales y se puedan citar.", "ai-cite"],
  ["CRO donde Shopify sí lo permite", "Primero, una medición de la compra en la que se pueda confiar. Después, el trabajo de conversión donde tienes control total: ficha de producto, carrito, propuesta de valor, señales de confianza y apps de venta cruzada que se miden en lugar de suponerse. Hipótesis sobre tus datos, no rediseños por gusto.", "cro-funnel"],
  ["Catálogo y operativa sin carga manual", <>Altas de producto desde la hoja del proveedor, metafields rellenos, colecciones automáticas por reglas y stock o fotos sincronizados por la API de Shopify, con flujos que quedan en tu propiedad. Es el <Box component={Link} href="/servicios/automatizacion-gestion-productos" sx={linkSx}>sistema de catálogo</Box> aplicado a Shopify.</>, "agent-flow"],
]

const AREA: [string, string][] = [
  ["base", "Sant Andreu de Llavaneres, en el Maresme (Barcelona)"],
  ["en persona", "Barcelona y alrededores, cuando la reunión lo merece"],
  ["en remoto", "el día a día, y cualquier tienda de España"],
  ["acceso", "una cuenta propia en tu Shopify, sin pedirte la contraseña"],
]

const PASOS: [string, string][] = [
  ["Analizar con tus datos", "Search Console, analítica, los informes de Shopify y el propio tema. Busco dónde se pierden visitas, ventas y horas de trabajo."],
  ["Priorizar por impacto", "Ordeno lo que encuentro por impacto y esfuerzo. Te quedas con un plan claro de qué hacer primero, sigamos trabajando juntos o no."],
  ["Implementar en una copia del tema", "Hago yo los cambios en un tema duplicado sin publicar, los reviso en vista previa y, cuando está todo remodelado y lo has confirmado, lo publicamos. Lo que ya vende no se toca a ciegas."],
  ["Medir antes y después", "Compruebo con datos si cada cambio ha funcionado y ajusto lo que no. Te digo qué está medido y qué sigue siendo un objetivo."],
]

const FAQS = [
  { q: "¿Eres una agencia Shopify o trabajas solo?", a: "Trabajo solo. La página se llama agencia Shopify porque así se busca el servicio, pero quien analiza tu tienda, prepara el plan y hace los cambios en el tema soy yo, Óscar. Hablas siempre con quien hace el trabajo." },
  { q: "¿Podemos reunirnos en persona en Barcelona?", a: "Sí. Tengo la base en Sant Andreu de Llavaneres y me desplazo a Barcelona y alrededores para las reuniones que lo merecen: el arranque, la revisión del plan o una decisión importante. El trabajo diario es remoto, y con tiendas del resto de España todo va por videollamada." },
  { q: "¿Tengo que migrar o cambiar de tema?", a: "No. Trabajo sobre tu Shopify y tu tema actuales. Una migración es cara, arriesgada para el SEO y casi nunca es el cuello de botella; lo habitual es que haya más margen en lo que ya tienes." },
  { q: "¿Qué necesitas de mi tienda para empezar?", a: "Para el diagnóstico basta con la URL de tu tienda y unas pocas preguntas. Si seguimos, necesito acceso a Search Console y a la analítica, y una cuenta propia en tu Shopify para implementar los cambios." },
  { q: "¿Necesito Shopify Plus para mejorar la conversión?", a: "Para la mayoría de tiendas, no. Plus desbloquea la personalización del checkout, pero casi todo el margen de conversión está antes del checkout: ficha, carrito, confianza y velocidad. Primero se exprime eso; Plus se plantea cuando los números lo justifican." },
  { q: "¿Las apps están frenando mi tienda?", a: "Probablemente alguna sí. Cada app añade peso y varias dejan restos al desinstalarse. En el diagnóstico mido cuánto pesa cada script y qué aporta cada app a la venta. Lo habitual es poder eliminar varias sin perder ninguna función." },
  { q: "¿Cuánto cuesta?", a: "Cada tienda es distinta, así que no hay tarifas de catálogo. El precio sale del diagnóstico, con un plan priorizado para que sepas qué pagas y por qué." },
]

/* ---------- secciones ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Agencia Shopify en Barcelona: más ventas con la tienda que ya tienes."
      sub="Soy Óscar Álvarez y trabajo solo: analizo los datos de tu tienda Shopify y hago yo los cambios en el tema, el catálogo y el proceso de compra, sin migrar. Desde Sant Andreu de Llavaneres, con reuniones en Barcelona y en remoto para toda España."
      specs={[
        ["plataforma", "Shopify y Shopify Plus"],
        ["frentes", "SEO técnico · CRO · catálogo"],
        ["zona", "Barcelona en persona · España en remoto"],
      ]}
      note="El camino más corto no es migrar: es exprimir lo que ya funciona."
      artifact={<SchemaSpeed />}
    />
  )
}

function Bloques({ title, intro, items, numbered, closing }: { title: string; intro?: string; items: readonly (readonly [string, React.ReactNode, GlyphName])[]; numbered?: boolean; closing?: React.ReactNode }) {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Box sx={{ maxWidth: 620, mb: { xs: 5, md: 7 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: intro ? 2 : 0 }}>{title}</Typography>
            {intro && <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>{intro}</Typography>}
          </Box>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
          {items.map(([t, d, g], i) => (
            <Reveal key={t} delay={(i % 2) * 0.06}>
              <Box sx={{ borderTop: `2px solid ${tokens.line}`, pt: 2.5 }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 1.75 }}>
                  <BlockGlyph name={g} />
                  {numbered && <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol }}>{`0${i + 1}`}</Typography>}
                </Stack>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 21, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1 }}>{t}</Typography>
                <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 480 }}>{d}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
        {closing && (
          <Reveal delay={0.1}>
            <Box sx={{ mt: { xs: 6, md: 9 }, maxWidth: 680, mx: "auto" }}>{closing}</Box>
          </Reveal>
        )}
      </Container>
    </Box>
  )
}

function Relacionados() {
  const items = [
    ["Auditoría SEO/GEO", "/servicios/auditoria-seo-geo"],
    ["CRO y crecimiento", "/servicios/crecimiento-ecommerce"],
    ["Sistema de catálogo", "/servicios/automatizacion-gestion-productos"],
    ["Agente de ventas IA", "/servicios/agente-ventas-ia"],
    ["¿Tu tienda es WooCommerce?", "/agencia-woocommerce"],
  ]
  return (
    <Box component="section" sx={{ py: { xs: 4, md: 5 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Stack direction="row" sx={{ alignItems: "center", flexWrap: "wrap", columnGap: { xs: 2.5, md: 2.5 }, rowGap: { xs: 0, md: 2.5 } }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>Cada frente por separado:</Typography>
          {items.map(([label, href]) => (
            <Box key={href} component={Link} href={href} sx={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5, minHeight: { xs: 44, md: "auto" }, "&:hover .rel-arrow": { transform: "translate(2px,-2px)" } }}>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: tokens.ink }}>{label}</Typography>
              <Box className="rel-arrow" component="span" sx={{ color: tokens.petrol, fontFamily: fonts.mono, fontSize: 13, transition: "transform .2s" }}>↗</Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

// Caso real de Shopify con sus cifras publicadas en lib/casesEcom.ts.
function Resultados() {
  const caso = getCase("farmacia-garcia-del-cerro")
  if (!caso) return null
  const cifras = caso.metrics.filter((m) => m.value)
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 }, maxWidth: 560 }}>
            Un caso real en Shopify.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.85fr 1.15fr" }, gap: { xs: 4, md: 6 }, alignItems: "center" }}>
          <Reveal>
            <BrandCaseCard name={caso.client} vertical={caseVertical(caso)} href={`/casos-de-exito/${caso.slug}`} photo={casePhoto(caso)} ratio="4 / 3" />
          </Reveal>
          <Reveal delay={0.08}>
            <Box>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: { xs: 3.5, md: 4.5 }, maxWidth: 520 }}>
                {caso.summary}
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: `repeat(${Math.min(cifras.length, 2)}, 1fr)` }, gap: { xs: 3, sm: 0 } }}>
                {cifras.map((m, i) => (
                  <Box key={m.label} sx={{ pl: { sm: i === 0 ? 0 : 3 }, borderLeft: { xs: "none", sm: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` } }}>
                    <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 38, md: 48 }, fontWeight: 600, lineHeight: 1, color: tokens.petrol }}>{m.value}</Typography>
                    <Typography sx={{ fontSize: 14.5, fontWeight: 700, color: tokens.ink, mt: 1 }}>{m.label}</Typography>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, mt: 0.4 }}>{m.note}</Typography>
                  </Box>
                ))}
              </Box>
              <Button component={Link} href={`/casos-de-exito/${caso.slug}`} sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, mt: { xs: 3, md: 4 }, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                El detalle está en el caso completo <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
              </Button>
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function ComoTrabajo() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" }, gap: { xs: 5, md: 7 }, alignItems: "center" }}>
          <Box>
            <Reveal>
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>
                Cómo trabajo en tu tienda Shopify.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 520, mb: { xs: 4, md: 5 } }}>
                Un único responsable de principio a fin y sin migrar. El tema, los flujos y los datos son tuyos y quedan documentados: si un día dejamos de trabajar juntos, no pierdes nada.
              </Typography>
            </Reveal>
            <Stack component="ol" spacing={2.5} sx={{ listStyle: "none", m: 0, p: 0, maxWidth: 540 }}>
              {PASOS.map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <Box component="li" sx={{ display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", gap: 1.5, borderTop: `1px solid ${tokens.lineSoft}`, pt: 2 }}>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, pt: 0.4 }}>{`0${i + 1}`}</Typography>
                    <Box>
                      <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 19, fontWeight: 600, lineHeight: 1.3, color: tokens.ink, mb: 0.5 }}>{t}</Typography>
                      <Typography variant="body1" sx={{ color: tokens.body }}>{d}</Typography>
                    </Box>
                  </Box>
                </Reveal>
              ))}
            </Stack>
            <Reveal delay={0.2}>
              <Button component={Link} href="/metodo" sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, mt: 3, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                Ver el método completo <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
              </Button>
            </Reveal>
          </Box>
          <Reveal delay={0.1}>
            <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.line}`, aspectRatio: "16 / 11" }}>
              <Image src="/assets/gen/photo-shopify.png" alt="Optimizando una tienda Shopify sobre su tema actual" fill sizes="(max-width: 900px) 100vw, 44vw" style={{ objectFit: "cover" }} />
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function Barcelona() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 4, md: 8 }, alignItems: "start" }}>
          <Reveal>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>
                Agencia Shopify en Barcelona: cómo trabajo con tiendas de la zona.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 2 }}>
                Tengo la base en Sant Andreu de Llavaneres, en el Maresme. No tengo oficina en Barcelona ni equipo comercial: si tu tienda Shopify está en Barcelona o alrededores, podemos vernos en persona para arrancar, revisar el plan o tomar una decisión importante, y quien viene a la reunión es quien después toca tu tienda.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
                El resto es remoto, también para tiendas de cualquier otro punto de España: videollamada, acceso propio a tu Shopify y cambios que puedes revisar en vista previa antes de publicarlos.
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box>
              <Box component="dl" sx={{ m: 0, borderTop: `1px solid ${tokens.line}` }}>
                {AREA.map(([k, v]) => (
                  <Box key={k} sx={{ display: "grid", gridTemplateColumns: "100px minmax(0, 1fr)", gap: 2, py: 1.5, borderBottom: `1px solid ${tokens.lineSoft}` }}>
                    <Typography component="dt" sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, pt: 0.3 }}>{k}</Typography>
                    <Typography component="dd" sx={{ m: 0, fontSize: 15.5, color: tokens.ink }}>{v}</Typography>
                  </Box>
                ))}
              </Box>
              <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, mt: 2.5 }}>
                ¿Tienes un negocio físico y lo que buscas es aparecer en Google Maps? Eso lo cuento en la página de <Box component={Link} href="/consultor-seo-barcelona" sx={linkSx}>consultor SEO en Barcelona</Box>.
              </Typography>
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function ParaQuien() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 5, md: 7 }, maxWidth: 560 }}>
            Para quién es, y para quién no.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.teal}44`, bgcolor: `${tokens.teal}0A`, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok />
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.teal }}>es para ti si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                Tu tienda Shopify ya vende y notas que el techo no es el producto sino la ejecución: tráfico que no convierte, fichas que no posicionan, apps que nadie controla. También si facturas bien pero cada mejora depende de un freelance distinto y nada queda documentado.
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok={false} />
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.muted }}>no es para ti si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                Solo quieres un cambio de diseño sin medir nada, esperas resultados en dos semanas o lo que necesitas es más tráfico de pago sin tocar la tienda. Para eso hay perfiles mejores que yo, y te lo diré en el diagnóstico sin hacerte perder tiempo.
              </Typography>
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function Faq() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 } }}>
            Preguntas frecuentes antes de contratar.
          </Typography>
        </Reveal>
        {FAQS.map((f, i) => (
          <Accordion key={i} disableGutters elevation={0} sx={{ bgcolor: "transparent", borderBottom: `1px solid ${tokens.lineSoft}`, "&:before": { display: "none" } }}>
            <AccordionSummary sx={{ px: 0 }}>
              <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 17, md: 19 }, fontWeight: 600, color: tokens.ink }}>{f.q}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 3 }}>
              <Typography variant="body1" sx={{ color: tokens.body }}>{f.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  )
}

export default function ShopifyMui() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Agencia Shopify" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/agencia-shopify"].es} />
      <FrenosSection
        title="Lo que suele frenar las ventas en Shopify."
        intro="Después de auditar tiendas Shopify se repiten los mismos patrones. Te los cuento sin humo, porque casi ninguno se resuelve instalando otra app."
        rows={[
          { t: FRENOS[0][0], d: FRENOS[0][1], artifact: <DuplicateUrlsArt /> },
          { t: FRENOS[1][0], d: FRENOS[1][1], artifact: <AppsArtifact /> },
        ]}
        pair={[
          { t: FRENOS[2][0], d: FRENOS[2][1], g: FRENOS[2][2] },
          { t: FRENOS[3][0], d: FRENOS[3][1], g: FRENOS[3][2] },
        ]}
        closing={{ t: FRENOS[4][0], d: FRENOS[4][1] }}
      />
      <Bloques title="Qué hago en una tienda Shopify." intro="Tres frentes: que te encuentren, que compren y que el catálogo no se lleve a mano. En Shopify cada uno tiene sus propias reglas." items={TRABAJO} numbered
        closing={
          <Box>
            <AuditFindings tag="auditoría Shopify · ejemplo" findings={AUDIT_FINDINGS} foot="hallazgos de ejemplo · los tuyos salen del diagnóstico" />
            <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, mt: 2.5, textAlign: "center" }}>
              El mapa completo de tu tienda sale de una <Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoría SEO y GEO</Box>. Si antes quieres ver qué tienes que arreglar tú en Shopify, lo explico en el blog: <Box component={Link} href="/blog/seo-shopify" sx={linkSx}>SEO en Shopify</Box> y <Box component={Link} href="/blog/contenido-duplicado-ecommerce" sx={linkSx}>contenido duplicado en ecommerce</Box>.
            </Typography>
          </Box>
        } />
      <Relacionados />
      <Resultados />
      <ComoTrabajo />
      <Barcelona />
      <ParaQuien />
      <StatementBand title="La limitación real casi nunca es Shopify. Es el tema, las apps y que nadie lo trabaja." photo="/assets/gen/photo-shopify.png" />
      <Faq />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
