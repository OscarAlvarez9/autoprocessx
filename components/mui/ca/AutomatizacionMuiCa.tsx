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
import { AUTOMATIZACION_FAQS_CA } from "@/lib/serviciosFaqsCa"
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
  { title: "Sincronització d'estoc i comandes", desc: "ERP i botiga sempre quadrats, sense sobrevenda ni fitxes desfasades.", el: <StockSyncDiff /> },
  { title: "Recuperació de cistella", desc: "El nudge surt a temps i amb l'estoc real, no quan ja és tard.", el: <CartRecovery /> },
  { title: "Feeds de producte", desc: "Catàleg formatat per a cada destinació (Google, Meta, marketplaces).", el: <FeedBuilder /> },
  { title: "Alta massiva de productes", desc: "Pujo el catàleg sencer de cop, amb descripcions generades i estoc real. Sense carregar fitxa a fitxa a mà.", el: <BulkProductSim />, href: "/servicios/automatizacion-gestion-productos", link: "Veure el sistema de gestió de productes" },
  { title: "Postcompra", desc: "Confirmació, seguiment i ressenya surten sols, en el moment que toca.", el: <PostPurchaseFlow /> },
  { title: "Reporting", desc: "L'informe setmanal de vendes i estoc arriba fet, sense obrir l'Excel.", el: <ReportSnippet /> },
]

const FAQS = AUTOMATIZACION_FAQS_CA

/* ---------- secciones ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Automatització del teu ecommerce: l'operativa funciona sola mentre tu vens"
      sub="Abans d'automatitzar res, audito la teva operativa amb business intelligence i detecto els fluxos que no funcionen. Amb això dissenyo l'estratègia i construeixo els fluxos amb n8n i codi propi: cistella, estoc, feeds, postcompra i reporting."
      specs={[
        ["mètode", "auditoria amb BI · estratègia de fluxos · construcció"],
        ["motor", "n8n + codi propi (Node/Python)"],
        ["cobreix", "comandes · estoc · feeds · reporting"],
        ["desplegament", "self-hosted · sense quota per tasca"],
      ]}
      note={`// primer s'audita, després s'automatitza`}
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
                Les hores que se&apos;n van en tasques que no venen.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 460 }}>
                Copiar comandes entre eines, quadrar l&apos;estoc a mà, muntar l&apos;informe del diumenge, corregir un desquadrament a les 23:00. No és feina que faci créixer la teva botiga: és un peatge operatiu que pagues cada setmana.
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
    { n: "01", t: "Auditoria de processos", d: "Mapejo comandes, estoc, catàleg, atenció i reporting amb les dades reals de les teves eines. Surten a la llum els fluxos que no funcionen i on es perden hores i diners." },
    { n: "02", t: "Estratègia de fluxos", d: "Decideixo què automatitzar, en quin ordre i què no val la pena, segons l'impacte en la teva operativa i l'esforç que costa. Ho veus abans que construeixi res." },
    { n: "03", t: "Construcció i mesura", d: "Construeixo els fluxos amb n8n i codi propi, començant pel que més et fa mal, i mesuro l'abans i el després per saber què ha canviat de debò." },
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Box sx={{ maxWidth: 700, mb: { xs: 5, md: 7 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>Primer audito. Després automatitzo.</Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
              {"Tinc formació en business intelligence aplicada a auditar empreses. Abans de construir un sol flux analitzo com es mou de debò la informació al teu negoci: on es copia a mà, on es perd una dada, quin procés es trenca i què et costa. A partir d'aquí dissenyo l'estratègia de fluxos."}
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
            {"No és automatitzar per automatitzar, com fa molta gent. És automatitzar el que el teu negoci necessita, en l'ordre correcte."}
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
                No només connecto nodes. Escric el codi.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
                La majoria d&apos;agències d&apos;automatització no escriuen ni una línia de codi: arrosseguen caixes i es queden a mig camí tan bon punt hi ha una regla de negoci real. Aquí la lògica viu en Node i Python dins del mateix flux. Mira-ho:
              </Typography>
            </Box>
          </Reveal>
          <Box sx={{ order: { xs: -1, md: 0 }, minWidth: 0 }}>
            <Reveal delay={0.1}>
              <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.line}`, aspectRatio: "16 / 10" }}>
                <Image src="/assets/gen/photo-pizarra.png" alt="Dissenyant el flux d'una automatització a la pissarra" fill sizes="(max-width: 900px) 100vw, 44vw" style={{ objectFit: "cover" }} />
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
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2 }}>Què automatitzo.</Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
              Exemples que ja funcionen en producció. Començo pel que més et cou.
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
                Els fluxos fallen. La diferència és assabentar-te&apos;n a l&apos;instant.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 460 }}>
                Un timeout de l&apos;ERP, una API que no respon. Els fluxos ho tornen a provar sols i, si no es resol, t&apos;avisen a l&apos;instant per Slack o WhatsApp. T&apos;assabentes al moment, no al tancament de mes amb un desquadrament.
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
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 } }}>Objeccions, resoltes.</Typography>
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

export default function AutomatizacionMuiCa() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Automatització" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/servicios/automatizaciones"].ca} tag="resposta directa" />
      <Rail />
      <Horas />
      <Metodo />
      <Diferenciador />
      <QueAutomatizamos />
      <Fiabilidad />
      <StatementBand title="L'operativa funciona sola. Tu tornes a vendre." photo="/assets/gen/photo-codigo.png" />
      <FeaturedCases title="Automatització funcionant en botigues reals." slugs={["pelican-catchy-infraestructura-ia", "marea-es"]} />
      <Faq />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
