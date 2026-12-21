"use client"

import Link from "@/components/LocaleLink"
import Image from "next/image"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Accordion from "@mui/material/Accordion"
import AccordionSummary from "@mui/material/AccordionSummary"
import AccordionDetails from "@mui/material/AccordionDetails"
import { tokens, fonts } from "@/lib/mui/theme"
import { AUTOMATIZACION_FAQS } from "@/lib/automatizacionFaqs"
import { SiteHeader, SiteFooter, DiagnosticoCTA, ServiceHero, StatementBand, Reveal, Crumbs } from "@/components/mui/shared"
import FeaturedCases from "@/components/mui/FeaturedCases"
import { CartRecovery } from "@/components/mui/agentArtifacts"
import {
  FlowRunSimulator, ManualOpsStrip, CodeNodeReveal, StockSyncDiff, FeedBuilder,
  PostPurchaseFlow, ReportSnippet, RunLogConsole, AutomationRail, BulkProductSim,
} from "@/components/mui/autoArtifacts"
import QuickAnswers from "@/components/mui/QuickAnswers"
import { RESPUESTAS } from "@/lib/respuestas"

const USE_CASES = [
  { title: "Sync de stock y pedidos", desc: "ERP y tienda siempre cuadrados, sin sobreventa ni fichas viejas.", el: <StockSyncDiff /> },
  { title: "Recuperación de carrito", desc: "El nudge sale a tiempo y con el stock real, no cuando ya es tarde.", el: <CartRecovery /> },
  { title: "Feeds de producto", desc: "Catálogo formateado para cada destino (Google, Meta, marketplaces).", el: <FeedBuilder /> },
  { title: "Alta de productos en masa", desc: "Subo el catálogo entero de golpe, con descripciones generadas y stock real. Sin cargar ficha a ficha a mano.", el: <BulkProductSim />, href: "/servicios/automatizacion-gestion-productos", link: "Ver el sistema de gestión de productos" },
  { title: "Post-compra", desc: "Confirmación, seguimiento y reseña salen solos, en su momento.", el: <PostPurchaseFlow /> },
  { title: "Reporting", desc: "El informe semanal de ventas y stock llega hecho, sin abrir Excel.", el: <ReportSnippet /> },
]

const FAQS = AUTOMATIZACION_FAQS

/* ---------- secciones ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Automatización de tu ecommerce: la operación corre sola mientras tú vendes"
      sub="Antes de automatizar nada, audito tu operativa con business intelligence y detecto los flujos que no funcionan. Con eso diseño la estrategia y construyo los flujos con n8n y código propio: carrito, stock, feeds, post-compra y reporting."
      specs={[
        ["método", "auditoría con BI · estrategia de flujos · construcción"],
        ["motor", "n8n + código propio (Node/Python)"],
        ["cubre", "pedidos · stock · feeds · reporting"],
        ["despliegue", "self-hosted · sin cuota por tarea"],
      ]}
      note={`// primero se audita, después se automatiza`}
      artifact={<FlowRunSimulator />}
    />
  )
}

function Rail() {
  return (
    <Box component="section" sx={{ py: { xs: 5, md: 6 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <AutomationRail />
        </Reveal>
      </Container>
    </Box>
  )
}

function Horas() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
          <Reveal>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: 26, md: 38 }, color: tokens.ink, mb: 2, maxWidth: 460 }}>
                Las horas que se van en tareas que no venden.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 460 }}>
                Copiar pedidos entre herramientas, cuadrar el stock a mano, montar el informe del domingo, corregir un descuadre a las 23:00. No es trabajo que crezca tu tienda: es peaje operativo que pagas cada semana.
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.1}>
            <ManualOpsStrip />
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function Metodo() {
  const PASOS = [
    { n: "01", t: "Auditoría de procesos", d: "Mapeo pedidos, stock, catálogo, atención y reporting con los datos reales de tus herramientas. Salen a la luz los flujos que no funcionan y dónde se pierden horas y dinero." },
    { n: "02", t: "Estrategia de flujos", d: "Decido qué automatizar, en qué orden y qué no merece la pena, según el impacto en tu operativa y el esfuerzo que cuesta. Lo ves antes de que construya nada." },
    { n: "03", t: "Construcción y medición", d: "Construyo los flujos con n8n y código propio, empezando por el que más te duele, y mido el antes y el después para saber qué ha cambiado de verdad." },
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Box sx={{ maxWidth: 700, mb: { xs: 5, md: 7 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>Primero audito. Después automatizo.</Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
              Tengo formación en business intelligence aplicada a auditar empresas. Antes de construir un solo flujo analizo cómo se mueve de verdad la información en tu negocio: dónde se copia a mano, dónde se pierde un dato, qué proceso se rompe y qué te cuesta. A partir de ahí diseño la estrategia de flujos.
            </Typography>
          </Box>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: { xs: 2.5, md: 3 } }}>
          {PASOS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06}>
              <Box sx={{ height: "100%", p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.petrol, mb: 1.5 }}>{p.n}</Typography>
                <Typography variant="h3" sx={{ fontSize: { xs: 20, md: 22 }, color: tokens.ink, mb: 1 }}>{p.t}</Typography>
                <Typography variant="body2" sx={{ color: tokens.body, fontSize: 15, lineHeight: 1.6 }}>{p.d}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
        <Reveal delay={0.1}>
          <Typography sx={{ mt: { xs: 4, md: 5 }, fontFamily: fonts.serif, fontSize: { xs: 20, md: 24 }, fontWeight: 600, lineHeight: 1.35, color: tokens.ink, maxWidth: 760 }}>
            No es automatizar por automatizar, como hace mucha gente. Es automatizar lo que tu negocio necesita, en el orden correcto.
          </Typography>
        </Reveal>
      </Container>
    </Box>
  )
}

function Diferenciador() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" }, gap: { xs: 4, md: 7 }, alignItems: "center", mb: { xs: 4, md: 6 } }}>
          <Reveal>
            <Box sx={{ maxWidth: 640 }}>
              <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>
                No solo conecto nodos. Escribo el código.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
                La mayoría de agencias de automatización no escriben una línea de código: arrastran cajas y se quedan a medias en cuanto hay una regla de negocio real. Aquí la lógica vive en Node y Python dentro del propio flujo. Míralo:
              </Typography>
            </Box>
          </Reveal>
          <Box sx={{ order: { xs: -1, md: 0 }, minWidth: 0 }}>
            <Reveal delay={0.1}>
              <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.line}`, aspectRatio: "16 / 10" }}>
                <Image src="/assets/gen/photo-pizarra.png" alt="Diseñando el flujo de una automatización en la pizarra" fill sizes="(max-width: 900px) 100vw, 44vw" style={{ objectFit: "cover" }} />
              </Box>
            </Reveal>
          </Box>
        </Box>
        <Reveal delay={0.1}>
          <CodeNodeReveal />
        </Reveal>
      </Container>
    </Box>
  )
}

function QueAutomatizamos() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Box sx={{ maxWidth: 620, mb: { xs: 5, md: 7 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>Qué automatizo.</Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
              Ejemplos que ya corren en producción. Empiezo por el que más te duele.
            </Typography>
          </Box>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 2.5, md: 3 }, alignItems: "stretch" }}>
          {USE_CASES.map((u, i) => (
            <Reveal key={u.title} delay={(i % 2) * 0.06}>
              <Box sx={{ height: "100%", display: "flex", flexDirection: "column", borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, overflow: "hidden" }}>
                <Box sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography sx={{ fontFamily: fonts.serif, fontSize: 20, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 0.5 }}>{u.title}</Typography>
                  <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body, maxWidth: 420 }}>{u.desc}</Typography>
                  {u.href && (
                    <Box component={Link} href={u.href} sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, minHeight: 44, mt: 0.5, fontSize: 14, fontWeight: 700, color: tokens.ink, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } }}>
                      {u.link} <Box component="span" sx={{ color: tokens.petrol }}>↗</Box>
                    </Box>
                  )}
                </Box>
                <Box sx={{ mt: "auto", p: { xs: 1.25, md: 2.5 }, pt: 0, minWidth: 0 }}>
                  <Box sx={{ minWidth: 0, "& > *": { width: "100%" } }}>{u.el}</Box>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

function Fiabilidad() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
          <Box sx={{ order: { xs: 2, md: 0 }, minWidth: 0 }}>
            <Reveal delay={0.1}>
              <RunLogConsole />
            </Reveal>
          </Box>
          <Reveal>
            <Box>
              <Typography variant="h2" component="p" sx={{ fontSize: { xs: 26, md: 38 }, color: tokens.ink, mb: 2, maxWidth: 440 }}>
                Los flujos fallan. La diferencia es enterarte al segundo.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 460 }}>
                Un timeout del ERP, una API que no responde. Los flujos reintentan solos y, si no se resuelve, te avisan al momento por Slack o WhatsApp. Te enteras al segundo, no al cierre de mes con un descuadre.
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
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 } }}>Objeciones, resueltas.</Typography>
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

export default function AutomatizacionMui() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Automatización" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/servicios/automatizaciones"].es} />
      <Rail />
      <Horas />
      <Metodo />
      <Diferenciador />
      <QueAutomatizamos />
      <Fiabilidad />
      <StatementBand title="La operativa corre sola. Tú vuelves a vender." photo="/assets/gen/photo-codigo.png" />
      <FeaturedCases title="Automatización funcionando en tiendas reales." slugs={["pelican-catchy-infraestructura-ia", "marea-es"]} />
      <Faq />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
