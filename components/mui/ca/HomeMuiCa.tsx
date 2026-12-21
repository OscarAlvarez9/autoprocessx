"use client"

import { useState, useRef } from "react"
import Link from "@/components/LocaleLink"
import Image from "next/image"
import { motion, MotionConfig } from "motion/react"
import { siShopify, siWoocommerce } from "simple-icons"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Paper from "@mui/material/Paper"
import Accordion from "@mui/material/Accordion"
import AccordionSummary from "@mui/material/AccordionSummary"
import AccordionDetails from "@mui/material/AccordionDetails"
import { tokens, fonts } from "@/lib/mui/theme"
import { RoasChart, StoreTemplate, Funnel, Gauge, DatosIntuicion, StockDesync, N8nFlow, ConversionChart, UnnecessaryApps, ToolsScatter } from "@/components/mui/artifacts"
import { SiteHeader, SiteFooter, DiagnosticoCTA, Blueprint, StatementBand, Reveal, HeroReveal, PrimaryCTA, ArtifactWindow, useReducedMotionSafe } from "@/components/mui/shared"
import ScrollSteps, { type ScrollStep } from "@/components/mui/ScrollSteps"
import ClientShowcase from "@/components/mui/ClientShowcase"
import FeaturedCases from "@/components/mui/FeaturedCases"
import FounderPhoto from "@/components/mui/FounderPhoto"
import QuickAnswers from "@/components/mui/QuickAnswers"
import { RESPUESTAS } from "@/lib/respuestas"

// Versión catalana de la home: mismas secciones, mismo orden y mismas piezas
// que components/mui/HomeMui.tsx. Si cambia la española, cambiar esta también.

/* ---------- secciones ---------- */

function Hero() {
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden" }}>
      <Blueprint />
      <Container sx={{ position: "relative", zIndex: 1, pt: { xs: 5, sm: 8, md: 12 }, pb: { xs: 5, md: 8 }, textAlign: "center" }}>
        <HeroReveal>
          <Typography variant="h1" sx={{ fontSize: { xs: "clamp(30px, 8.7vw, 40px)", sm: 56, md: 72 }, letterSpacing: "-0.025em", color: tokens.ink, maxWidth: 980, mx: "auto", mb: { xs: 2.5, md: 3 }, textWrap: "balance" }}>
            SEO i optimització per a <Box component="em" sx={{ fontStyle: "italic", color: tokens.petrol }}>botigues en línia</Box>, de les dades a la implementació.
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 620, mx: "auto", mb: { xs: 3.5, md: 4 } }}>
            {"Sóc l'Òscar Álvarez, analista de dades i consultor SEO d'ecommerce. Analitzo on perd oportunitats la teva botiga i treballo el posicionament, la conversió i el catàleg, des del diagnòstic fins a la implementació i sobre la teva plataforma actual."}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ alignItems: "center", justifyContent: "center" }}>
            <PrimaryCTA />
          </Stack>
        </HeroReveal>
      </Container>
    </Box>
  )
}

// Ventana compacta que LLENA la card (sin aspect-ratio fijo, por eso no se
// recorta). Barra con puntos, tag mono y slot derecho opcional.
function MiniWindow({ tag, right, children }: { tag: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Box sx={{ height: "100%", minWidth: 0, display: "flex", flexDirection: "column", bgcolor: tokens.win, borderRadius: 2, border: `1px solid ${tokens.lineSoft}`, overflow: "hidden", boxShadow: "0 18px 40px -30px rgba(27,30,34,.4)" }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", px: 1.5, py: 0.9, borderBottom: `1px solid ${tokens.lineSoft}` }}>
          <Stack direction="row" spacing={0.55}>
            {[0, 1, 2].map((d) => <Box key={d} sx={{ width: 7, height: 7, borderRadius: 999, bgcolor: "#D8DAD6" }} />)}
          </Stack>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 10.5 }, color: tokens.muted, width: 0, flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tag}</Typography>
          {right && <Box sx={{ ml: "auto", flexShrink: 0 }}>{right}</Box>}
        </Stack>
        <Box sx={{ flex: 1, minHeight: 0, p: { xs: 1, md: 1.5 }, display: "flex", flexDirection: "column", justifyContent: "safe center", overflow: "hidden" }}>{children}</Box>
      </Box>
    </MotionConfig>
  )
}


// Automatización: un flujo que corre solo. Pipeline horizontal con logos
// oficiales, pulso viajando entre nodos y log de ejecución con checks.
function AutoArt() {
  const reduce = useReducedMotionSafe()
  const NODES = [
    { path: siShopify.path, hex: siShopify.hex, label: "Shopify", sub: "comanda" },
    { path: null as string | null, hex: null as string | null, label: "codi", sub: "Node/Python" },
    { path: siWoocommerce.path, hex: siWoocommerce.hex, label: "WooCommerce", sub: "estoc" },
  ]
  const LOG = ["estoc sincronitzat a les dues botigues", "fitxes noves creades en esborrany"]
  return (
    <MiniWindow tag="n8n · operativa" right={
      <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
        <Box component={motion.span} animate={reduce ? {} : { opacity: [1, 0.35, 1] }} transition={{ duration: 1.6, repeat: Infinity }} sx={{ width: 6, height: 6, borderRadius: 999, bgcolor: tokens.teal }} />
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 10.5 }, color: tokens.muted }}>running</Typography>
      </Stack>
    }>
      <Stack spacing={{ xs: 1.25, md: 1 }} sx={{ width: "100%" }}>
        <Stack direction="row" sx={{ alignItems: "center" }}>
          {NODES.map((n, i) => (
            <Stack key={n.label} direction="row" sx={{ alignItems: "center", flex: i === 1 ? "0 0 auto" : 1 }}>
              {i > 0 && (
                <Box sx={{ position: "relative", flex: 1, minWidth: 6, height: 2, bgcolor: tokens.line, borderRadius: 999, mx: { xs: 0.4, md: 0.55 } }}>
                  {!reduce && (
                    <Box component={motion.span} animate={{ left: ["0%", "90%"], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 1.2, delay: (i - 1) * 1.1, ease: "easeInOut" }}
                      sx={{ position: "absolute", top: -2.5, width: 7, height: 7, borderRadius: 999, bgcolor: tokens.teal }} />
                  )}
                </Box>
              )}
              <Stack spacing={0.35} sx={{ alignItems: "center", border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, bgcolor: tokens.win, px: { xs: 0.6, md: 0.85 }, py: 0.85, boxShadow: "0 8px 20px -16px rgba(27,30,34,.4)", "@media (max-width: 359px)": { px: 0, border: "none", boxShadow: "none", bgcolor: "transparent" } }}>
                {n.path ? (
                  <Box component="svg" viewBox="0 0 24 24" sx={{ width: 19, height: 19 }} aria-hidden><path d={n.path} fill={`#${n.hex}`} /></Box>
                ) : (
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 13, fontWeight: 700, color: tokens.petrol, lineHeight: "19px" }}>{`</>`}</Typography>
                )}
                <Typography sx={{ fontSize: { xs: "clamp(10.5px, 3.3vw, 11.5px)", md: 10 }, fontWeight: 700, color: tokens.ink, whiteSpace: "nowrap" }}>{n.label}</Typography>
                <Typography sx={{ display: { xs: "none", md: "block" }, fontFamily: fonts.mono, fontSize: 9, color: tokens.muted, whiteSpace: "nowrap" }}>{n.sub}</Typography>
              </Stack>
            </Stack>
          ))}
        </Stack>
        <Stack spacing={0.5} sx={{ bgcolor: "#FBFBF9", border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, p: 1.1 }}>
          {LOG.map((l) => (
            <Stack key={l} direction="row" spacing={0.6} sx={{ alignItems: "baseline" }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 10.5 }, fontWeight: 700, color: tokens.teal }}>✓</Typography>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 10.5 }, lineHeight: 1.35, color: tokens.ink, minWidth: 0, whiteSpace: { md: "nowrap" }, overflow: { md: "hidden" }, textOverflow: { md: "ellipsis" } }}>{l}</Typography>
            </Stack>
          ))}
        </Stack>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11, md: 9.5 }, color: tokens.muted }}>corre sol, el codi és teu</Typography>
      </Stack>
    </MiniWindow>
  )
}

// Auditoría: un informe con hallazgos priorizados por impacto. Rojo urgente,
// gris menor. Es la personalidad de "documento con todo lo que mejorar".
function AuditArt() {
  const reduce = useReducedMotionSafe()
  const FINDINGS = [
    { t: "Fitxa de producte sense schema", tag: "alt", sev: tokens.red },
    { t: "Un pas de més al checkout", tag: "fuga", sev: tokens.red },
    { t: "Sense esdeveniments a la cistella", tag: "mitjà", sev: tokens.muted },
    { t: "Landing lenta al mòbil", tag: "mitjà", sev: tokens.muted },
  ]
  return (
    <MiniWindow tag="auditoria · informe" right={<Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 10.5 }, color: tokens.muted }}>prioritzat</Typography>}>
      <Stack spacing={0.6} sx={{ width: "100%" }}>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11, md: 10 }, color: tokens.muted }}>troballes per impacte en vendes</Typography>
        {FINDINGS.map((f, i) => (
          <Box key={f.t} component={motion.div} initial={reduce ? false : { opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.3 }}
            sx={{ display: "flex", alignItems: "center", gap: 1, bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}`, borderRadius: 1.5, px: 1, py: 0.6 }}>
            <Box sx={{ width: 7, height: 7, borderRadius: 999, bgcolor: f.sev, flexShrink: 0 }} />
            <Typography sx={{ fontSize: { xs: 12, md: 11.5 }, color: tokens.ink, flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.t}</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11, md: 10 }, fontWeight: 700, color: f.sev, bgcolor: `${f.sev}18`, borderRadius: 999, px: 0.7, py: 0.15, flexShrink: 0 }}>{f.tag}</Typography>
          </Box>
        ))}
      </Stack>
    </MiniWindow>
  )
}


/* ---------- Tres áreas de trabajo ---------- */
// Las tres necesidades del cliente; cada área enlaza a su página y las
// herramientas (agente, automatización, a medida) se nombran debajo como medios.
type Area = { result: string; badge: string; how: string; chips: string[]; cta: string; href: string; artifact: React.ReactNode; meta?: string }
function FunnelMini() {
  return (
    <MiniWindow tag="conversió · embut" right={<Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 10.5 }, color: tokens.muted }}>mesurat</Typography>}>
      <Box sx={{ width: "100%", height: "100%" }}><Funnel /></Box>
    </MiniWindow>
  )
}
const AREAS: Area[] = [
  { badge: "01", result: "Visibilitat", how: "Que Google entengui i posicioni les teves categories i fitxes: SEO tècnic, arquitectura de la botiga i continguts que responen al que busca el teu client.", chips: ["SEO tècnic", "Arquitectura i categories", "Fitxes i continguts", "Cercadors amb IA"], cta: "Començar per l'auditoria", href: "/servicios/auditoria-seo-geo", artifact: <AuditArt /> },
  { badge: "02", result: "Conversió", how: "Trobar on es perd la venda i corregir-ho: mesurament fiable, detecció de friccions a la fitxa, la cistella i el checkout, i millores de l'experiència de compra.", chips: ["Analítica i esdeveniments", "Friccions", "UX/UI de compra", "Mesurament abans i després"], cta: "Veure creixement ecommerce", href: "/servicios/crecimiento-ecommerce", artifact: <FunnelMini /> },
  { badge: "03", result: "Operativa de catàleg", how: "Dades de producte netes i processos que no depenen de carregar fitxes a mà: altes, fotos, variants, categories i estoc.", chips: ["Qualitat de dades", "Gestió de productes", "Automatitzacions", "Integracions"], cta: "Veure el sistema de catàleg", href: "/servicios/automatizacion-gestion-productos", artifact: <AutoArt /> },
]

// Card de servicio: misma anatomía en todas, tamaño según jerarquía comercial.
function ServiceCard({ s, featured }: { s: Area; featured?: boolean }) {
  return (
    <Paper component={Link} href={s.href} elevation={0}
      sx={{
        display: "block", textDecoration: "none", position: "relative", overflow: "hidden",
        height: "100%", borderRadius: 3,
        border: `1px solid ${featured ? `${tokens.paper}22` : tokens.line}`,
        bgcolor: featured ? tokens.petrol : tokens.win,
        transition: "transform .25s, box-shadow .25s, border-color .25s",
        "&:hover": { transform: "translateY(-4px)", boxShadow: "0 24px 50px -32px rgba(27,30,34,.35)", borderColor: featured ? `${tokens.paper}55` : `${tokens.petrol}66` },
        "&:hover .svc-arrow": { transform: "translateX(3px)" },
        "&:focus-visible": { outline: `2px solid ${featured ? tokens.paper : tokens.petrol}`, outlineOffset: 2 },
        ...(featured ? {} : {
          "&:before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 2, bgcolor: tokens.petrol, transform: "scaleX(0)", transformOrigin: "left", transition: "transform .3s" },
          "&:hover:before": { transform: "scaleX(1)" },
        }),
      }}
    >
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: featured ? "1fr 1.1fr" : "1fr" }, gridTemplateRows: featured ? undefined : { md: "1fr auto" }, height: "100%" }}>
        <Box sx={{ p: { xs: 2.5, md: 3 }, display: "flex", flexDirection: "column" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap", mb: 1 }}>
            <Typography variant="h5" component="h3" sx={{ fontFamily: fonts.serif, fontSize: featured ? { xs: 24, md: 30 } : 22, color: featured ? tokens.paper : tokens.ink }}>{s.result}</Typography>
            <Box component="span" sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", whiteSpace: "nowrap", borderRadius: 999, px: 1, py: 0.35, lineHeight: 1.4,
              ...(featured
                ? { color: tokens.petrol, bgcolor: tokens.accentSoft, border: `1px solid ${tokens.accentSoft}` }
                : { color: tokens.petrol, bgcolor: `${tokens.petrol}0f`, border: `1px solid ${tokens.petrol}33` }) }}>{s.badge}</Box>
          </Box>
          <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: featured ? tokens.onDarkMuted : tokens.body, mb: 2, maxWidth: 420 }}>{s.how}</Typography>
          <Typography sx={{ fontFamily: featured ? fonts.mono : undefined, fontSize: 12.5, color: featured ? tokens.onDarkMuted : tokens.muted, mb: 2.5 }}>{featured ? s.meta : s.chips.join(", ")}</Typography>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: featured ? tokens.paper : tokens.ink, mt: "auto" }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 12.5, fontWeight: 600, color: "inherit" }}>{s.cta}</Typography>
            <Box className="svc-arrow" component="span" sx={{ color: featured ? tokens.paper : tokens.petrol, transition: "transform .2s" }}>→</Box>
          </Stack>
        </Box>
        <Box sx={{ p: featured ? { xs: 2, md: 2.5 } : { xs: "0 12px 12px", md: "0 24px 24px" }, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", alignItems: "end" }}>
          <Box sx={{ minWidth: 0, borderRadius: 2, border: `1px solid ${tokens.lineSoft}`, bgcolor: "#F3F4F1", ...(featured ? { aspectRatio: { md: "16 / 10" } } : { height: { xs: 256, md: 244 } }), overflow: "hidden", p: { xs: 0.75, md: 1.5 }, display: "grid", gridTemplateColumns: "minmax(0, 1fr)", placeItems: "stretch" }}>
            <Box sx={{ width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}>{s.artifact}</Box>
          </Box>
        </Box>
      </Box>
    </Paper>
  )
}

// Piezas sueltas: en móvil, carrusel con scroll-snap nativo; la card
// siguiente asoma para invitar a deslizar, con indicadores de posición en pino.
// Desde sm la misma pista se convierte en rejilla de columnas.
function LooseCarousel({ items }: { items: React.ReactNode[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const onScroll = () => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>("[data-card]")
    const step = card ? card.offsetWidth + 16 : el.clientWidth
    setActive(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / step))))
  }
  return (
    <Box>
      <Box
        ref={trackRef}
        onScroll={onScroll}
        role="group"
        aria-label="Àrees de treball"
        sx={{
          // Móvil: fila deslizable con scroll-snap. Desde sm: rejilla de columnas
          // con las mismas tarjetas (una sola vez en el HTML).
          display: { xs: "flex", sm: "grid" }, gridTemplateColumns: { sm: "1fr 1fr", md: "1fr 1fr 1fr" },
          alignItems: "stretch", gap: { xs: 2, sm: 2.5 }, overflowX: { xs: "auto", sm: "visible" }, overscrollBehaviorX: "contain",
          scrollSnapType: { xs: "x mandatory", sm: "none" }, scrollPaddingInline: "16px",
          // pt compensado con mt: el track recorta en vertical (overflow-x auto
          // implica clip en Y) y el translateY(-4px) del tap cortaba el borde
          // superior de la card. Con 8px de aire la elevación queda dentro.
          mx: { xs: -2, sm: 0 }, px: { xs: 2, sm: 0 }, pb: { xs: 1, sm: 0 }, pt: { xs: 1, sm: 0 }, mt: { xs: -1, sm: 0 },
          WebkitOverflowScrolling: "touch", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {items.map((it, i) => (
          <Box key={i} data-card sx={{ flex: { xs: "0 0 88%" }, minWidth: 0, scrollSnapAlign: "start" }}>{it}</Box>
        ))}
      </Box>
      <Stack direction="row" spacing={0.75} sx={{ display: { xs: "flex", sm: "none" }, justifyContent: "center", mt: 1.5 }} aria-hidden>
        {items.map((_, i) => (
          <Box key={i} sx={{ height: 6, width: i === active ? 18 : 6, borderRadius: 999, bgcolor: i === active ? tokens.petrol : `${tokens.petrol}33`, transition: "width .25s, background-color .25s" }} />
        ))}
      </Stack>
    </Box>
  )
}

function Areas() {
  const [vis, conv, cat] = AREAS
  const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } }
  return (
    <Box component="section" id="areas" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}`, scrollMarginTop: 72 }}>
      <Container>
        <Reveal>
          <Box sx={{ maxWidth: 680, mb: { xs: 5, md: 7 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>
              Tres fronts on una botiga en línia guanya o perd vendes.
            </Typography>
            <Typography variant="body1" sx={{ color: tokens.body }}>
              Treballo els tres amb el mateix mètode i, si cal, alhora. Per on començar ho decideixen les teves dades, no una llista de serveis.
            </Typography>
          </Box>
        </Reveal>
        <Stack spacing={2.5}>
          {/* Carrusel en móvil, columnas desde sm: un solo juego de tarjetas. */}
          <Reveal>
            <LooseCarousel items={[
              <ServiceCard key="vis" s={vis} />,
              <ServiceCard key="conv" s={conv} />,
              <ServiceCard key="cat" s={cat} />,
            ]} />
          </Reveal>
          <Reveal delay={0.1}>
            <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, maxWidth: 760, pt: 1 }}>
              Per implementar, faig servir el que demana el problema:{" "}
              <Box component={Link} href="/servicios/automatizaciones" sx={linkSx}>automatitzacions</Box>, integracions amb l&apos;ERP o el proveïdor, un{" "}
              <Box component={Link} href="/servicios/agente-ventas-ia" sx={linkSx}>agent de vendes connectat al catàleg</Box> o una{" "}
              <Box component={Link} href="/servicios/a-medida" sx={linkSx}>aplicació a mida</Box>. Són eines per resoldre un d&apos;aquests tres fronts, no una finalitat en si mateixes.
            </Typography>
          </Reveal>
        </Stack>
      </Container>
    </Box>
  )
}


/* ---------- Problemas (bento con artefactos reales) ---------- */
function ProblemCard({ title, desc, children }: { title: string; desc: string; children?: React.ReactNode }) {
  return (
    <Reveal>
      <Box sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, border: `1px solid ${tokens.line}`, height: "100%", display: "flex", flexDirection: "column", gap: 2 }}>
        {children}
        <Box>
          <Typography variant="h6" component="h3" sx={{ fontSize: 18, color: tokens.ink, mb: 0.75 }}>{title}</Typography>
          <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted }}>{desc}</Typography>
        </Box>
      </Box>
    </Reveal>
  )
}
// Seis problemas concretos, dos por cada área de trabajo (visibilidad,
// conversión y catálogo), en ese orden.
function Problems() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1.1fr 0.9fr" }, gap: { xs: 4, md: 7 }, alignItems: "center", mb: { xs: 5, md: 7 } }}>
          <Reveal>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, maxWidth: 620, mb: 2 }}>
                On sol perdre vendes una botiga en línia.
              </Typography>
              <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 520 }}>
                {"Gairebé mai és un sol problema. Sol ser una barreja de pàgines que Google no entén, friccions a l'hora de comprar i un catàleg que costa de mantenir."}
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.1}>
            <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.line}`, aspectRatio: "16 / 9" }}>
              <Image src="/assets/gen/photo-dueno.png" alt="Propietari d'una botiga en línia gestionant comandes a última hora" fill sizes="(max-width: 900px) 100vw, 44vw" style={{ objectFit: "cover" }} />
            </Box>
          </Reveal>
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr", md: "1fr 1fr 1fr" }, gap: 2.5 }}>
          <ProblemCard title="Categories i fitxes que no posicionen" desc="Contingut duplicat, filtres que generen URL sense fi o fitxes sense dades estructurades. Google no sap quina pàgina ha d'ensenyar.">
            <ArtifactWindow tag="botiga · fitxes" ratio="4 / 3"><StoreTemplate /></ArtifactWindow>
          </ProblemCard>
          <ProblemCard title="Dependre cada mes dels anuncis" desc="Si gairebé totes les vendes arriben pagant, cada pujada del cost per clic es menja el marge. El trànsit orgànic no es paga per visita.">
            <ArtifactWindow tag="roas · 12 mesos" ratio="4 / 3"><RoasChart /></ArtifactWindow>
          </ProblemCard>
          <ProblemCard title="Una botiga lenta al mòbil" desc="Les pàgines pesades posicionen pitjor i fan que el client se'n vagi abans de veure el producte.">
            <ArtifactWindow tag="core web vitals" ratio="4 / 3"><Gauge /></ArtifactWindow>
          </ProblemCard>
          <ProblemCard title="Canvis fets sense dades" desc="Es toquen textos, colors i botons per intuïció, sense mesurar on s'abandona: a la fitxa, a la cistella o al checkout.">
            <ArtifactWindow tag="canvis · a cegues" ratio="4 / 3"><DatosIntuicion /></ArtifactWindow>
          </ProblemCard>
          <ProblemCard title="Estoc i dades de producte desquadrats" desc="El magatzem diu una cosa i la web una altra. Es venen productes sense existències i cal anul·lar comandes.">
            <ArtifactWindow tag="estoc · magatzem vs botiga" ratio="4 / 3"><StockDesync /></ArtifactWindow>
          </ProblemCard>
          <ProblemCard title="Apps i plugins que es trepitgen" desc="Diverses apps de pagament que fan gairebé el mateix, alenteixen la web i no es parlen entre elles.">
            <ArtifactWindow tag="apps · tercers" ratio="4 / 3"><UnnecessaryApps /></ArtifactWindow>
          </ProblemCard>
        </Box>
      </Container>
    </Box>
  )
}


/* ---------- Método ---------- */
const METHOD_STEPS: ScrollStep[] = [
  { label: "Analitzar", meta: "amb les teves dades", title: "Analitzar", tag: "anàlisi · les teves dades", desc: "Reviso la teva botiga amb les teves dades reals: Search Console, analítica, mapes de calor i el mateix catàleg. Busco on es perden visites, vendes i hores de feina.", artifact: <ToolsScatter /> },
  { label: "Prioritzar", meta: "per impacte", title: "Prioritzar", tag: "pla · per impacte", desc: "Ordeno el que trobo per impacte i esforç. En surts amb un pla clar de què cal fer primer, tant si continuem treballant junts com si no.", artifact: <AuditArt /> },
  { label: "Implementar", meta: "sobre la teva plataforma", title: "Implementar", tag: "implementació · la teva plataforma", desc: "Faig jo els canvis sobre la teva plataforma actual: SEO tècnic, millores de conversió, automatitzacions de catàleg o integracions. El codi queda en mans teves.", artifact: <N8nFlow /> },
  { label: "Mesurar", meta: "i ajustar", title: "Mesurar", tag: "mesurament · abans i després", desc: "Comprovo amb dades si cada canvi ha funcionat i ajusto el que no. Et dic què està mesurat i què continua sent un objectiu.", artifact: <ConversionChart /> },
]
function Methodology() {
  return (
    <ScrollSteps
      id="metodo"
      title="El meu mètode: analitzar, prioritzar, implementar i mesurar."
      subtitle="Un únic responsable de principi a fi. Parles sempre amb qui fa la feina."
      steps={METHOD_STEPS}
    />
  )
}


/* ---------- Plataformas ---------- */
function PlatformsBlock() {
  const cards = [
    { anchor: "Agència Shopify", path: siShopify.path, hex: siShopify.hex, href: "/agencia-shopify" },
    { anchor: "Agència WooCommerce", path: siWoocommerce.path, hex: siWoocommerce.hex, href: "/agencia-woocommerce" },
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, maxWidth: 640, mb: 1.5 }}>
            Treballo sobre la teva plataforma. No et faig migrar.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, mb: { xs: 4, md: 5 }, maxWidth: 580 }}>
            {"M'integro sobre el que ja tens. Estic especialitzat en les dues plataformes que mouen l'ecommerce a Espanya:"}
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr" }, gap: 2.5 }}>
          {cards.map((c, i) => (
            <Reveal key={c.anchor} delay={i * 0.06}>
              <Paper
                component={Link}
                href={c.href}
                elevation={0}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2.5,
                  height: "100%",
                  textDecoration: "none",
                  p: { xs: 3, md: 3.5 },
                  borderRadius: 3,
                  border: `1px solid ${tokens.line}`,
                  bgcolor: tokens.win,
                  transition: "transform .25s, box-shadow .25s, border-color .25s",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: "0 24px 50px -32px rgba(27,30,34,.35)", borderColor: `${tokens.petrol}55` },
                  "&:hover .plat-arrow": { transform: "translateX(3px)" },
                }}
              >
                <Box component="svg" viewBox="0 0 24 24" sx={{ width: 42, height: 42, flexShrink: 0 }} aria-hidden>
                  <path d={c.path} fill={`#${c.hex}`} />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography component="span" sx={{ display: "block", fontFamily: fonts.serif, fontSize: { xs: 21, md: 25 }, fontWeight: 600, color: tokens.ink }}>{c.anchor}</Typography>
                  <Typography component="span" sx={{ display: "block", fontSize: { xs: 15, md: 14 }, color: tokens.body }}>SEO tècnic, GEO i CRO sobre el teu tema actual.</Typography>
                </Box>
                <Box className="plat-arrow" component="span" sx={{ color: tokens.petrol, fontFamily: fonts.mono, fontSize: 17, flexShrink: 0, transition: "transform .2s" }}>→</Box>
              </Paper>
            </Reveal>
          ))}
        </Box>
        <Reveal>
          <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, mt: 2.5, maxWidth: 640 }}>
            Magento o una altra plataforma? {"L'"}
            <Box component={Link} href="/servicios/auditoria-seo-geo" sx={{ color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } }}>auditoria SEO/GEO</Box>{" "}
            {"i l'automatització treballen sobre qualsevol stack."}
          </Typography>
        </Reveal>
      </Container>
    </Box>
  )
}

// Dónde trabajo: las páginas locales, enlazadas desde la home. Seis enlaces y
// no treinta pueblos: un bloque con decenas de enlaces a páginas finas es lo
// que Google describe como doorway. El resto de municipios vive dentro de
// sus hubs (Maresme y Vallès Oriental). En catalán la preposición cambia
// ("a Barcelona", "al Maresme"), por eso el título va entero en cada zona.
const ZONAS = [
  { t: "SEO a Barcelona", d: "SEO local, Google Maps i botigues en línia a la ciutat.", href: "/consultor-seo-barcelona" },
  { t: "SEO al Maresme", d: "Tota la comarca, de Montgat a Malgrat de Mar.", href: "/agencia-seo-maresme" },
  { t: "SEO al Vallès Oriental", d: "Granollers, Mollet, Cardedeu i la resta de la comarca.", href: "/consultor-seo-valles-oriental" },
  { t: "SEO a Mataró", d: "Capital del Maresme: a Google, al mapa i a ChatGPT.", href: "/consultor-seo-mataro" },
  { t: "SEO a Premià de Mar", d: "Al Maresme, a prop de la meva base.", href: "/consultor-seo-premia-de-mar" },
  { t: "SEO a Granollers", d: "Comerç, serveis i indústria del Vallès.", href: "/consultor-seo-granollers" },
]

function DondeTrabajo() {
  const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } }
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, maxWidth: 680, mb: 1.5 }}>
            Consultor SEO a Barcelona, el Maresme i el Vallès.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, mb: { xs: 4, md: 5 }, maxWidth: 600 }}>
            Treballo des de Sant Andreu de Llavaneres per a botigues en línia i negocis locals. Que et trobin a Google, al mapa i a ChatGPT quan busquen el que fas a prop seu.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
          {ZONAS.map((z, i) => (
            <Reveal key={z.href} delay={(i % 3) * 0.05}>
              <Paper
                component={Link}
                href={z.href}
                elevation={0}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  height: "100%",
                  textDecoration: "none",
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 3,
                  border: `1px solid ${tokens.line}`,
                  bgcolor: tokens.win,
                  transition: "transform .25s, box-shadow .25s, border-color .25s",
                  "&:hover": { transform: "translateY(-3px)", boxShadow: "0 24px 50px -32px rgba(27,30,34,.35)", borderColor: `${tokens.petrol}55` },
                  "&:hover .zona-arrow": { transform: "translateX(3px)" },
                  "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
                }}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography component="span" sx={{ display: "block", fontFamily: fonts.serif, fontSize: { xs: 20, md: 22 }, fontWeight: 600, color: tokens.ink }}>
                    {z.t}
                  </Typography>
                  <Typography component="span" sx={{ display: "block", fontSize: { xs: 15, md: 14 }, color: tokens.body }}>{z.d}</Typography>
                </Box>
                <Box className="zona-arrow" component="span" sx={{ color: tokens.petrol, fontFamily: fonts.mono, fontSize: 17, flexShrink: 0, transition: "transform .2s" }}>→</Box>
              </Paper>
            </Reveal>
          ))}
        </Box>
        <Reveal>
          <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, mt: 2.5, maxWidth: 680 }}>
            I a{" "}
            <Box component={Link} href="/seo-catalunya" sx={linkSx}>tota Catalunya</Box>. Si el que vols és que ChatGPT i Google AI citin la teva marca, mira el{" "}
            <Box component={Link} href="/posicionamiento-geo" sx={linkSx}>posicionament GEO</Box>.
          </Typography>
        </Reveal>
      </Container>
    </Box>
  )
}

/* ---------- Sobre l'Òscar ---------- */
// Mateixos fets que la versió en castellà (màster, base al Maresme). Sense anys ni
// xifres noves.
function SobreMi() {
  const files: [string, string][] = [
    ["formació", "Analista de dades, amb un màster en Big Data."],
    ["feina", "SEO, analítica, CRO i desenvolupament d'automatitzacions i integracions."],
    ["com", "Sol, sense gestors de compte: parles amb qui implementa."],
    ["on", "Des de Sant Andreu de Llavaneres, per a botigues de tot Espanya."],
  ]
  return (
    <Box component="section" id="sobre-mi" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}`, scrollMarginTop: 72 }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "320px 1fr" }, gap: { xs: 4, md: 8 }, alignItems: "start" }}>
          <Reveal>
            <FounderPhoto alt="Òscar Álvarez, analista de dades i consultor SEO d'ecommerce, darrere de SEOscar" caption="Òscar Álvarez · Sant Andreu de Llavaneres" maxWidth={320} />
          </Reveal>
          <Reveal delay={0.08}>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2.5 }}>
                Dades, SEO i la capacitat d&apos;implementar-ho.
              </Typography>
              <Typography variant="body1" sx={{ color: tokens.body, mb: 2, maxWidth: 560 }}>
                Sóc analista de dades i consultor especialitzat en ecommerce. Combino SEO, analítica i desenvolupament per detectar problemes i implementar solucions.
              </Typography>
              <Typography variant="body1" sx={{ color: tokens.body, mb: 3.5, maxWidth: 560 }}>
                {"No em quedo en l'auditoria ni en una llista de recomanacions. Si el problema és tècnic, de conversió o de catàleg, puc desenvolupar i implantar la millora o el sistema que cal, i mesurar després si ha funcionat."}
              </Typography>
              <Button component={Link} href="/portfolio-oscar-alvarez" sx={{ color: tokens.ink, fontWeight: 700, px: 0, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                Veure el meu portfolio <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
              </Button>
              <Box component="dl" sx={{ m: 0, mt: 4, borderTop: `1px solid ${tokens.line}` }}>
                {files.map(([k, v]) => (
                  <Box key={k} sx={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 2, py: 2, borderBottom: `1px solid ${tokens.line}` }}>
                    <Typography component="dt" sx={{ fontFamily: fonts.mono, fontSize: 12.5, color: tokens.muted, pt: 0.3 }}>{k}</Typography>
                    <Typography component="dd" sx={{ m: 0, color: tokens.ink, fontWeight: 600 }}>{v}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}


/* ---------- FAQ ---------- */
const FAQS = [
  { q: "Només fas auditories o també ho implementes?", a: "Les dues coses. El diagnòstic et diu què falla i en quin ordre cal atacar-ho. Si vols, després ho implemento jo: canvis tècnics de SEO, millores de conversió o automatitzacions del catàleg." },
  { q: "He de migrar la meva botiga?", a: "No. Treballo sobre la teva plataforma actual, sigui Shopify o WooCommerce. Si estàs en una altra, el diagnòstic et diu igualment on estàs deixant vendes." },
  { q: "Em garanteixes posicions o vendes?", a: "No. Les posicions i les vendes depenen del teu mercat, de la teva competència i del teu punt de partida. El que sí que faig és mesurar abans i després de cada canvi i ensenyar-te què ha funcionat i què no." },
  { q: "Treballes sol? Podràs amb el meu projecte?", a: "Sí. Treballo sol i expressament: parles sempre amb qui implementa, sense gestors de compte pel mig. Si un projecte necessita més mans de les que tinc, t'ho dic abans de començar." },
  { q: "Quant costa?", a: "Cada botiga és diferent, així que no hi ha tarifes de catàleg: el preu surt del diagnòstic, amb un pla prioritzat perquè sàpigues què pagues i per què." },
  { q: "Què inclou el diagnòstic?", a: "Quatre respostes ràpides per part teva i una anàlisi de la teva botiga per part meva: on se t'escapen visites i vendes, i què faria primer en visibilitat, conversió i catàleg. En 24 a 48 hores i sense compromís." },
]

function Faq() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 5 }}>El que sempre em pregunten.</Typography>
        </Reveal>
        {FAQS.map((f, i) => (
          <Accordion key={i} disableGutters elevation={0} square sx={{ bgcolor: "transparent", borderBottom: `1px solid ${tokens.line}`, "&:before": { display: "none" } }}>
            <AccordionSummary sx={{ px: 0, "& .MuiAccordionSummary-content": { my: 2 } }} expandIcon={<Box sx={{ color: tokens.bronze, fontSize: 22, fontWeight: 300 }}>+</Box>}>
              <Typography sx={{ fontWeight: 700, fontSize: 17, color: tokens.ink }}>{f.q}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 2 }}>
              <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body }}>{f.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  )
}

export default function HomeMuiCa() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Hero />
      <ClientShowcase />
      <QuickAnswers {...RESPUESTAS["/"].ca} tag="resposta directa" />
      <Problems />
      <Areas />
      <PlatformsBlock />
      <Methodology />
      <FeaturedCases id="casos" title="Projectes reals, amb el que es va fer i el que es va mesurar." slugs={["marea-es", "farmacia-garcia-del-cerro", "totfinestra"]} />
      <SobreMi />
      <Faq />
      <DondeTrabajo />
      <StatementBand title="De les dades a la implementació, amb un únic responsable." photo="/assets/gen/photo-estudio.png" />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
