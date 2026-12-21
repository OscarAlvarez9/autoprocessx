"use client"

import { useEffect, useState } from "react"
import Link from "@/components/LocaleLink"
import Image from "next/image"
import { motion, useReducedMotion } from "motion/react"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Accordion from "@mui/material/Accordion"
import AccordionSummary from "@mui/material/AccordionSummary"
import AccordionDetails from "@mui/material/AccordionDetails"
import { tokens, fonts } from "@/lib/mui/theme"
import BrandCaseCard from "@/components/mui/BrandCaseCard"
import { getCase, casePhoto, caseVertical } from "@/lib/casesEcom"
import { SiteHeader, SiteFooter, DiagnosticoCTA, ServiceHero, StatementBand, Reveal, ArtifactWindow, Crumbs } from "@/components/mui/shared"
import { BlockGlyph, EsNoMark, type GlyphName } from "@/components/mui/landingGlyphs"
import { FrenosSection } from "@/components/mui/landingSections"
import { UnnecessaryApps, AuditFindings } from "@/components/mui/artifacts"

/* ---------- artefacto: peso de plugins antes/después + velocidad ---------- */

function PluginWeight() {
  const reduce = useReducedMotion()
  const [after, setAfter] = useState(reduce)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setAfter((a) => !a), 2600)
    return () => clearInterval(t)
  }, [reduce])
  const pesoW = after ? 42 : 100
  const velW = after ? 90 : 34
  return (
    <ArtifactWindow tag="plugins · antes ↔ después" ratio="16 / 10">
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 2 }}>
        <Box sx={{ alignSelf: "flex-start", borderRadius: 999, px: 1.25, py: 0.35, bgcolor: after ? `${tokens.teal}22` : `${tokens.red}22` }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: after ? tokens.teal : tokens.red }}>{after ? "después · lo que suma" : "antes · todo acumulado"}</Typography>
        </Box>
        <Box>
          <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.5 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 600, color: tokens.ink }}>Peso de plugins</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: tokens.muted }}>{after ? "solo los que venden" : "años acumulados"}</Typography>
          </Stack>
          <Box sx={{ height: 12, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden" }}>
            <Box component={motion.div} animate={{ width: `${pesoW}%` }} transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              sx={{ height: "100%", borderRadius: 999, bgcolor: after ? tokens.teal : `${tokens.red}99` }} />
          </Box>
        </Box>
        <Box>
          <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.5 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 600, color: tokens.ink }}>Velocidad móvil</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: after ? tokens.teal : tokens.muted }}>{after ? "rápida" : "lenta"}</Typography>
          </Stack>
          <Box sx={{ height: 12, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden" }}>
            <Box component={motion.div} animate={{ width: `${velW}%` }} transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              sx={{ height: "100%", borderRadius: 999, bgcolor: after ? tokens.teal : tokens.line }} />
          </Box>
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 9.5, color: tokens.muted }}>
          esquema ilustrativo · inventario, staging y medición antes y después
        </Typography>
      </Box>
    </ArtifactWindow>
  )
}

/* ---------- artefacto: acceso de los bots de IA a través del WAF ---------- */

// Conector que cambia de color/estilo según el estado (neutro, bloqueado, ok).
// Horizontal en desktop, vertical al apilar en móvil.
function BotConn({ state }: { state: "neutral" | "blocked" | "open" }) {
  const col = state === "blocked" ? tokens.red : state === "open" ? tokens.teal : tokens.line
  const style = state === "blocked" ? "dashed" : "solid"
  return (
    <>
      <Box sx={{ display: { xs: "none", sm: "block" }, flex: 1, minWidth: 12, height: 0, borderTop: `2px ${style} ${col}`, alignSelf: "center" }} />
      <Box sx={{ display: { xs: "block", sm: "none" }, width: 0, height: 12, borderLeft: `2px ${style} ${col}`, mx: "auto" }} />
    </>
  )
}

function BotAccessArt() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setOpen((o) => !o), 3000)
    return () => clearInterval(t)
  }, [reduce])
  const blocked = !open
  return (
    <ArtifactWindow tag="acceso IA · WAF" ratio="16 / 11">
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.75 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0.5, sm: 1 }} sx={{ alignItems: "center" }}>
          <Stack sx={{ alignItems: "center", flexShrink: 0 }}>
            <Box sx={{ bgcolor: `${tokens.petrol}10`, border: `1px solid ${tokens.petrol}33`, borderRadius: 1.5, px: 1.1, py: 0.5 }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: tokens.petrol }}>GPTBot</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 8, color: tokens.muted, mt: 0.4 }}>ClaudeBot · PerplexityBot</Typography>
          </Stack>
          <BotConn state="neutral" />
          <Box sx={{ flexShrink: 0, textAlign: "center", bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}`, borderRadius: 1.5, px: 1.2, py: 0.6 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 8, color: tokens.muted }}>CDN</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, fontWeight: 700, color: tokens.ink }}>firewall</Typography>
          </Box>
          <BotConn state={blocked ? "blocked" : "open"} />
          <Box component={motion.div} animate={{ opacity: blocked ? 0.34 : 1 }} transition={{ duration: reduce ? 0 : 0.5 }} sx={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 0.3 }}>
            <Box sx={{ width: 30, height: 30, borderRadius: 1.5, border: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.win, display: "grid", placeItems: "center" }}>
              <Box component="svg" viewBox="0 0 24 24" sx={{ width: 17, height: 17 }} fill="none" stroke={blocked ? tokens.muted : tokens.teal} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 8l1-3h14l1 3M4 8h16l-1 3H5zM5 11v8h14v-8" /></Box>
            </Box>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 8, color: tokens.muted }}>tu tienda</Typography>
          </Box>
        </Stack>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box component={motion.div} key={blocked ? "b" : "o"} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
            sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, borderRadius: 999, px: 1.1, py: 0.35, bgcolor: blocked ? `${tokens.red}14` : `${tokens.teal}16`, border: `1px solid ${blocked ? `${tokens.red}44` : `${tokens.teal}44`}` }}>
            <Box sx={{ width: 6, height: 6, borderRadius: 999, bgcolor: blocked ? tokens.red : tokens.teal }} />
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: blocked ? tokens.red : tokens.teal }}>{blocked ? "403 bloqueado" : "200 OK"}</Typography>
          </Box>
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 9, color: tokens.muted, textAlign: "center" }}>verificado contra tu dominio real en el diagnóstico</Typography>
      </Box>
    </ArtifactWindow>
  )
}

// Reutiliza el artefacto de apps de la Home, en versión plugins de Woo.
function PluginsArtifact() {
  return (
    <ArtifactWindow tag="plugins · peso real" ratio="4 / 3">
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <UnnecessaryApps bare
            tag="plugins activos · 38"
            items={[
              { n: "Maquetador visual", meta: "+1,2s", c: "#C77D48" },
              { n: "Slider Revolution", meta: "+0,8s", c: "#4C7FBF" },
              { n: "Reviews y base de datos", meta: "32 consultas", c: "#2A9D8F" },
            ]}
            more="+ 35 más…"
            loadTag="carga lenta"
            total="+3,4s"
          />
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 9, color: tokens.muted, mt: 1 }}>ejemplo ilustrativo · el peso real de cada plugin sale del diagnóstico</Typography>
      </Box>
    </ArtifactWindow>
  )
}

const AUDIT_FINDINGS: { t: string; tag: string; red?: boolean }[] = [
  { t: "GPTBot bloqueado por el WAF", tag: "alto", red: true },
  { t: "TTFB 1,8s en móvil", tag: "alto", red: true },
  { t: "Facetas indexables sin control", tag: "medio" },
  { t: "Autoload de base de datos", tag: "medio" },
]

/* ---------- datos ---------- */

const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } } as const

const FRENOS: readonly (readonly [string, string, GlyphName])[] = [
  ["Plugins acumulados que nadie revisa", "Cada función resuelta con un plugin suma consultas a base de datos, scripts y riesgo de conflicto. Con los años se acumulan veinte, treinta, cuarenta. La tienda no necesita la mitad, pero nadie se atreve a tocarlos. Yo sí, con inventario, staging y medición antes y después.", "apps-weight"],
  ["Un CDN que te esconde de la IA", "Cada vez veo más tiendas con Cloudflare u otro firewall bloqueando por defecto a los bots de ChatGPT, Claude o Perplexity. La tienda existe para Google y es invisible para la IA. Se comprueba en minutos y se corrige sin bajar la guardia frente al scraping malicioso.", "bot-block"],
  ["Atributos locales y filtros que no filtran", "Los filtros de WooCommerce trabajan con atributos globales. Si el catálogo se dio de alta con atributos locales, producto a producto, la barra lateral no filtra y cada ficha usa su propio vocabulario. Se arregla pasando a atributos globales y normalizando valores, algo que en un catálogo grande solo es viable automatizado.", "facets"],
  ["Navegación por filtros que multiplica URLs", "Los filtros por atributo generan combinaciones de URLs con parámetros que Google rastrea y a veces indexa. Sin una estrategia de facetas (qué se indexa, qué se canonicaliza, qué se bloquea), el rastreo se va a la basura y las categorías importantes pierden fuerza.", "fork-urls"],
  ["Un hosting y un maquetador que pesan más de lo que venden", "En WooCommerce el servidor es parte del producto. Un TTFB alto hunde a la vez tu SEO y tu conversión, y ningún plugin de caché lo arregla del todo. Reviso hosting, caché, base de datos (opciones autocargadas incluidas) y lo que cuesta en móvil cada sección del maquetador, porque ahí suele estar el segundo que sobra.", "server-ttfb"],
]

const TRABAJO: readonly (readonly [string, React.ReactNode, GlyphName])[] = [
  ["SEO técnico en el código, no en otro plugin", "Arquitectura de categorías y estrategia de facetas, enlazado interno, schema de producto completo y validado, slugs saneados y control del rastreo, incluido el acceso de los bots de IA. Cada cambio va al child theme o a código propio documentado, no a un plugin más.", "code-theme"],
  ["Rendimiento (WPO) medido, no supuesto", "Inventario de plugins con su coste real, hosting, caché, base de datos y Core Web Vitals. Todo se prueba antes en staging y se mide antes y después, para quitar lo que pesa sin romper lo que vende.", "builder-mobile"],
  ["CRO con el embudo entero abierto", "En WooCommerce no hay checkout intocable: se puede optimizar del listado al pago. Fricción de formularios, pasarelas, confianza, ficha de producto y carrito. Hipótesis medibles sobre tus datos de analítica, cambios en tu propiedad.", "cro-funnel"],
  ["Catálogo e integración con tu ERP", <>Altas, fotos, variantes, atributos, stock y precios que llegan solos desde el ERP, el proveedor o una hoja de cálculo, a través de la API de WooCommerce y flujos en n8n que quedan en tu propiedad. Es el <Box component={Link} href="/servicios/automatizacion-gestion-productos" sx={linkSx}>sistema de catálogo</Box> aplicado a WooCommerce.</>, "agent-flow"],
]

// Cifras verificadas del caso marea.es (ver /casos-de-exito/marea-es).
const MAREA_CIFRAS: [string, string, string][] = [
  ["2.293", "referencias en catálogo", "relojes y joyería en WooCommerce"],
  ["25", "automatizaciones en n8n", "del proveedor a la tienda"],
  ["9.500", "escrituras con cero errores", "cerca de 9.500 · simuladas, con copia y verificadas"],
]

const PASOS: [string, string][] = [
  ["Analizar cada capa", "Search Console, analítica, servidor, plugins y base de datos. En WooCommerce el problema puede estar en cualquier capa, así que mido cada una por separado."],
  ["Priorizar por impacto", "Un plan ordenado por impacto y esfuerzo: qué toca primero en SEO, rendimiento, conversión o catálogo. Te lo quedas, sigamos trabajando juntos o no."],
  ["Implementar en una copia", "Copia de seguridad y cambios en una copia de la tienda (staging), sin tocar la que vende. Cuando está todo revisado y lo has confirmado, lo subimos a la tienda real."],
  ["Medir antes y después", "Con los mismos datos antes y después de cada cambio. Te digo qué está medido y qué sigue siendo un objetivo."],
]

const FAQS = [
  { q: "¿Agencia WooCommerce o consultor?", a: "Consultor: trabajo solo. Analizo tu tienda, preparo el plan e implemento yo los cambios en tu WordPress, así que hablas siempre con quien toca el código. Si tienes un desarrollador de confianza, trabajo con él y le dejo cada cambio documentado." },
  { q: "¿Puedes integrar WooCommerce con mi ERP o con mi proveedor?", a: "Sí, siempre que el ERP o el proveedor den los datos por API, por exportación programada o en una hoja de cálculo. Los flujos leen esa fuente y escriben en WooCommerce por su API, con simulación previa y copia del estado anterior. En marea.es la fuente eran las hojas del proveedor: 2.293 referencias que ahora llegan solas a la tienda." },
  { q: "¿Implementas tú o solo das recomendaciones?", a: "Implemento. Trabajo sobre una copia de la tienda (staging) y, cuando está todo revisado y lo has confirmado, lo subimos a la tienda real. Las recomendaciones sin ejecutar se quedan en un PDF; lo que vende es lo que llega a producción." },
  { q: "¿Por qué mi tienda WooCommerce va lenta?", a: "Casi siempre por una combinación de hosting justo, plugins acumulados, un tema o maquetador pesado y una base de datos sin mantenimiento. En el diagnóstico mido cada capa por separado y te digo cuál pesa más en tu caso concreto, con números." },
  { q: "Uso Cloudflare. ¿Puede estar bloqueando a ChatGPT?", a: "Puede, y pasa a menudo: las protecciones anti-bot bloquean por defecto a los rastreadores de IA. Lo verifico contra tu dominio real y, si están bloqueados, se permite el paso a los bots legítimos de IA sin bajar la guardia frente al scraping malicioso." },
  { q: "¿Trabajas con tiendas WooCommerce de Barcelona?", a: "Sí. Vivo en Sant Andreu de Llavaneres, en el Maresme, así que con tiendas de Barcelona y alrededores las reuniones clave pueden ser en persona. La parte técnica es remota, y para el resto de España funciona igual por videollamada." },
  { q: "¿Tengo que migrar de WooCommerce para crecer?", a: "No. Si tu tienda ya factura en WooCommerce, migrar es el camino largo y caro. El corto es afinar lo que tienes: velocidad, rastreo, conversión y catálogo sobre tu instalación actual." },
  { q: "¿Cuánto cuesta?", a: "No hay tarifa pública porque cada instalación es distinta: no es lo mismo limpiar plugins que conectar un ERP. Trabajo con precio cerrado tras el diagnóstico, así sabes lo que pagas antes de empezar." },
]

/* ---------- secciones ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Agencia WooCommerce: un consultor que analiza e implementa en tu WordPress."
      sub="Soy Óscar Álvarez y trabajo solo. En WooCommerce el código, el servidor y los datos son tuyos, y eso permite llegar donde otras plataformas no dejan: plugins, rendimiento, integración con tu ERP y catálogos grandes. Lo analizo con datos y lo implemento yo, sin migrar."
      specs={[
        ["plataforma", "WooCommerce sobre tu WordPress"],
        ["frentes", "SEO técnico · rendimiento · catálogo"],
        ["zona", "Sant Andreu de Llavaneres (Barcelona) · toda España"],
      ]}
      note="La plataforma más flexible, y también la más fácil de estropear."
      artifact={<PluginWeight />}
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
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 21, fontWeight: 600, color: tokens.ink, mb: 1 }}>{t}</Typography>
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
    ["Automatizaciones", "/servicios/automatizaciones"],
    ["¿Tu tienda es Shopify?", "/agencia-shopify"],
  ]
  return (
    <Box component="section" sx={{ py: { xs: 4, md: 5 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Stack direction="row" sx={{ alignItems: "center", flexWrap: "wrap", gap: { xs: 1.5, md: 2.5 } }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>Cada frente por separado:</Typography>
          {items.map(([label, href]) => (
            <Box key={href} component={Link} href={href} sx={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5, "&:hover .rel-arrow": { transform: "translate(2px,-2px)" } }}>
              <Typography sx={{ fontSize: 14, fontWeight: 600, color: tokens.ink }}>{label}</Typography>
              <Box className="rel-arrow" component="span" sx={{ color: tokens.petrol, fontFamily: fonts.mono, fontSize: 13, transition: "transform .2s" }}>↗</Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

// Caso fuerte de WooCommerce: marea.es, con las cifras verificadas del sistema
// de catálogo (no las de lib/casesEcom.ts, que son de SEO).
function CasoMarea() {
  const caso = getCase("marea-es")
  if (!caso) return null
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.85fr 1.15fr" }, gap: { xs: 4, md: 6 }, alignItems: "center" }}>
          <Reveal>
            <BrandCaseCard name={caso.client} vertical={caseVertical(caso)} href={`/casos-de-exito/${caso.slug}`} photo={casePhoto(caso)} ratio="4 / 3" />
          </Reveal>
          <Reveal delay={0.08}>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>
                Un catálogo grande en WooCommerce: marea.es.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: { xs: 3.5, md: 4.5 }, maxWidth: 540 }}>
                marea.es vende relojes y joyería en WooCommerce. El catálogo se llevaba a mano desde las hojas del proveedor y los filtros no funcionaban porque los atributos eran locales. Monté el sistema de catálogo: automatizaciones que llevan cada producto del proveedor a la tienda y la migración a atributos globales que dejó los filtros operativos.
              </Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: { xs: 3, sm: 0 } }}>
                {MAREA_CIFRAS.map(([v, l, n], i) => (
                  <Box key={l} sx={{ pl: { sm: i === 0 ? 0 : 2.5 }, pr: { sm: 1 }, borderLeft: { xs: "none", sm: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` } }}>
                    <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 38, md: 44 }, fontWeight: 600, lineHeight: 1, color: tokens.petrol }}>{v}</Typography>
                    <Typography sx={{ fontSize: 14.5, fontWeight: 700, color: tokens.ink, mt: 1 }}>{l}</Typography>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: tokens.muted, mt: 0.4 }}>{n}</Typography>
                  </Box>
                ))}
              </Box>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 0.5, sm: 3 }} sx={{ mt: { xs: 3, md: 4 } }}>
                <Button component={Link} href={`/casos-de-exito/${caso.slug}`} sx={{ color: tokens.ink, fontWeight: 700, px: 0, justifyContent: "flex-start", "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                  Ver el caso completo <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
                </Button>
                <Button component={Link} href="/servicios/automatizacion-gestion-productos" sx={{ color: tokens.ink, fontWeight: 700, px: 0, justifyContent: "flex-start", "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                  Cómo funciona el sistema de catálogo <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
                </Button>
              </Stack>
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
                Cómo trabajo en tu WooCommerce.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 520, mb: { xs: 4, md: 5 } }}>
                WooCommerce ya te da la propiedad del código y mi trabajo la respeta. Todo se versiona y se documenta, y no dependes de mí para nada de lo que construyo: si un día quieres seguir por tu cuenta, te lo llevas todo.
              </Typography>
            </Reveal>
            <Stack component="ol" spacing={2.5} sx={{ listStyle: "none", m: 0, p: 0, maxWidth: 540 }}>
              {PASOS.map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.05}>
                  <Box component="li" sx={{ display: "grid", gridTemplateColumns: "36px minmax(0, 1fr)", gap: 1.5, borderTop: `1px solid ${tokens.lineSoft}`, pt: 2 }}>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, pt: 0.4 }}>{`0${i + 1}`}</Typography>
                    <Box>
                      <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 19, fontWeight: 600, color: tokens.ink, mb: 0.5 }}>{t}</Typography>
                      <Typography variant="body1" sx={{ color: tokens.body }}>{d}</Typography>
                    </Box>
                  </Box>
                </Reveal>
              ))}
            </Stack>
            <Reveal delay={0.2}>
              <Button component={Link} href="/metodo" sx={{ color: tokens.ink, fontWeight: 700, px: 0, mt: 3, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                Ver el método completo <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
              </Button>
            </Reveal>
          </Box>
          <Reveal delay={0.1}>
            <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.line}`, aspectRatio: "16 / 11" }}>
              <Image src="/assets/gen/photo-codigo.png" alt="Trabajando el código de una tienda WooCommerce sobre su propio WordPress" fill sizes="(max-width: 900px) 100vw, 44vw" style={{ objectFit: "cover" }} />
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
                Tu WooCommerce ya factura pero la tienda va lenta, el WordPress acumula años de parches o el catálogo se ha hecho demasiado grande para llevarlo a mano. También si tu desarrollador de confianza mantiene la web pero el SEO, la conversión y la integración con el ERP se le escapan.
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
                La tienda está por montar, buscas el plugin mágico que lo arregle todo o no estás dispuesto a tocar hosting y plugins cuando los datos digan que ahí está el problema. Prefiero decírtelo aquí que en la tercera reunión.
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
            Preguntas frecuentes sobre trabajar en tu WooCommerce.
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

export default function WooMui() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Agencia WooCommerce" }]} />
      <Hero />
      <FrenosSection
        title="Lo que suele frenar las ventas en WooCommerce."
        intro="WooCommerce no es lento ni malo para el SEO. Lo que hay encima de muchas instalaciones, sí. Estos son los patrones que más se repiten."
        rows={[
          { t: FRENOS[0][0], d: FRENOS[0][1], artifact: <PluginsArtifact /> },
          { t: FRENOS[1][0], d: FRENOS[1][1], artifact: <BotAccessArt /> },
        ]}
        pair={[
          { t: FRENOS[2][0], d: FRENOS[2][1], g: FRENOS[2][2] },
          { t: FRENOS[3][0], d: FRENOS[3][1], g: FRENOS[3][2] },
        ]}
        closing={{ t: FRENOS[4][0], d: FRENOS[4][1] }}
      />
      <Bloques title="Qué hago en una tienda WooCommerce." intro="WooCommerce es WordPress: todo es editable, para bien y para mal. Lo aprovecho en cuatro frentes, siempre con código propio y documentado." items={TRABAJO} numbered
        closing={
          <Box>
            <AuditFindings tag="auditoría WooCommerce · ejemplo" findings={AUDIT_FINDINGS} foot="hallazgos de ejemplo · TTFB ilustrativo · los tuyos salen del diagnóstico" />
            <Typography variant="body2" sx={{ color: tokens.muted, mt: 2.5, textAlign: "center" }}>
              El mapa completo de tu tienda sale de una <Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoría SEO y GEO</Box>.
            </Typography>
          </Box>
        } />
      <Relacionados />
      <CasoMarea />
      <ComoTrabajo />
      <ParaQuien />
      <StatementBand title="WooCommerce no es peor para el SEO. Da un control enorme, si se ejerce con criterio." photo="/assets/gen/photo-pizarra.png" />
      <Faq />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
