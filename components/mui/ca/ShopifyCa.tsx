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
  const checks = [["preu", "12,90 €"], ["disponibilitat", "en estoc"], ["valoració", "4,8 / 5"]]
  return (
    <ArtifactWindow tag="fitxa · schema en verd + velocitat" ratio="16 / 10">
      <Box sx={{ height: { xs: "auto", sm: "100%" }, display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: { xs: "none", sm: 1 }, minHeight: 0, display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "0.9fr 1.1fr" }, gap: 1.5 }}>
          {/* fitxa de producte */}
          <Box sx={{ display: { xs: "grid", sm: "flex" }, flexDirection: "column", gridTemplateColumns: "56px minmax(0, 1fr) auto", columnGap: 1.5, rowGap: { xs: 0.25, sm: 0.75 }, alignItems: { xs: "center", sm: "stretch" }, border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, bgcolor: tokens.win, p: 1.25, minWidth: 0 }}>
            <Box sx={{ gridColumn: 1, gridRow: "1 / span 2", aspectRatio: { xs: "1 / 1", sm: "4 / 3" }, borderRadius: 1.5, bgcolor: "#E7EAE6", display: "grid", placeItems: "center" }}>
              <Box component="svg" viewBox="0 0 24 24" sx={{ width: 26, height: 26 }} aria-hidden>
                <path d="M3 17l5-5 4 4 3-3 6 6M4 4h16v16H4z" fill="none" stroke={tokens.muted} strokeWidth="1.4" strokeLinejoin="round" />
              </Box>
            </Box>
            <Typography sx={{ gridColumn: 2, gridRow: 1, fontSize: { xs: 13.5, sm: 12 }, fontWeight: 700, color: tokens.ink }}>Producte</Typography>
            <Typography sx={{ gridColumn: 2, gridRow: 2, fontFamily: fonts.mono, fontSize: { xs: 13, sm: 12 }, fontWeight: 700, color: tokens.teal }}>12,90 €</Typography>
            <Box sx={{ gridColumn: 3, gridRow: "1 / span 2", mt: { xs: 0, sm: 0.25 }, textAlign: "center", borderRadius: 1.25, bgcolor: `#${siShopify.hex}`, py: { xs: 0.75, sm: 0.5 }, px: { xs: 1.75, sm: 0 } }}>
              <Typography sx={{ fontSize: { xs: 12.5, sm: 11 }, fontWeight: 700, color: "#fff" }}>Afegeix</Typography>
            </Box>
          </Box>
          {/* schema validat + velocitat */}
          <Stack spacing={1} sx={{ minWidth: 0 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 10 }, color: tokens.muted }}>dades estructurades</Typography>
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
                <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 10 }, color: tokens.muted }}>velocitat mòbil</Typography>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 10.5 }, fontWeight: 700, color: tokens.teal }}>ràpida</Typography>
              </Stack>
              <Box sx={{ height: 6, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden" }}>
                <Box component={motion.div} initial={reduce ? { width: "88%" } : { width: 0 }} whileInView={{ width: "88%" }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  sx={{ height: "100%", borderRadius: 999, bgcolor: tokens.teal }} />
              </Box>
            </Box>
          </Stack>
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 9.5 }, color: tokens.muted, mt: 1.25 }}>
          esquema il·lustratiu · l&apos;estat real de la teva fitxa surt del diagnòstic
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
    <ArtifactWindow tag="URL · autoritat repartida" ratio="16 / 11">
      <Box sx={{ height: { xs: "auto", md: "100%" }, display: "flex", flexDirection: "column" }}>
        <Stack spacing={0.6}>
          <Box sx={rowSx}>
            <Typography sx={{ ...pathSx, color: tokens.muted }}>/collections/rellotges/products/automatic-acer</Typography>
            <Typography sx={{ ...chipSx, color: tokens.muted, bgcolor: tokens.surface }}>enllaçada des del tema</Typography>
          </Box>
          <Stack direction="row" spacing={0.6} sx={{ alignItems: "center", pl: 0.5 }}>
            <Box component="svg" viewBox="0 0 24 24" sx={{ width: 13, height: 13 }} fill="none" stroke={tokens.petrol} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4v13M7 12l5 5 5-5" /></Box>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 8.5 }, color: tokens.petrol }}>canonical</Typography>
          </Stack>
          <Box sx={{ ...rowSx, borderColor: `${tokens.petrol}44` }}>
            <Typography sx={{ ...pathSx, color: tokens.petrol, fontWeight: 700 }}>/products/automatic-acer</Typography>
            <Typography sx={{ ...chipSx, color: tokens.petrol, bgcolor: `${tokens.petrol}12` }}>canònica</Typography>
          </Box>
        </Stack>
        <Box sx={{ mt: "auto", pt: { xs: 2.5, md: 1.5 } }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 0.5 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9.5 }, color: tokens.muted }}>autoritat d&apos;enllaç</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9.5 }, fontWeight: 700, color: fixed ? tokens.teal : tokens.muted }}>{fixed ? "consolidada" : "repartida"}</Typography>
          </Stack>
          <Box sx={{ display: "flex", gap: 0.5, height: 10, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden", p: "1px" }}>
            <Box component={motion.div} animate={{ width: fixed ? "0%" : "52%" }} transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} sx={{ height: "100%", borderRadius: 999, bgcolor: tokens.muted }} />
            <Box component={motion.div} animate={{ width: fixed ? "100%" : "40%" }} transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} sx={{ height: "100%", borderRadius: 999, bgcolor: tokens.petrol }} />
          </Box>
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9 }, color: tokens.muted, mt: 1.25 }}>el canonical apunta bé, l&apos;autoritat es reparteix igualment · es corregeix al tema</Typography>
      </Box>
    </ArtifactWindow>
  )
}

// Reutiliza el artefacto de apps de la Home con sus mismas cifras ilustrativas
// (14 apps, +11, 340€/mes) para que Home y landing cuenten la misma historia.
function AppsArtifact() {
  return (
    <ArtifactWindow tag="apps · cost real" ratio="4 / 3">
      <Box sx={{ height: { xs: "auto", sm: "100%" }, display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: { xs: "none", sm: 1 }, minHeight: 0 }}>
          <UnnecessaryApps bare tag="apps instal·lades · 14" more="+ 11 més…" loadTag="càrrega +2,4s" total="340€/mes" />
        </Box>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, md: 9 }, color: tokens.muted, mt: 1 }}>exemple il·lustratiu · el cost i la càrrega reals surten del diagnòstic</Typography>
      </Box>
    </ArtifactWindow>
  )
}

const AUDIT_FINDINGS: { t: string; tag: string; red?: boolean }[] = [
  { t: "Enllaçat intern a URL de col·lecció", tag: "alt", red: true },
  { t: "Schema de producte sense offers", tag: "alt", red: true },
  { t: "Apps sense ús carregant JS", tag: "mitjà" },
  { t: "Col·leccions de tag indexades", tag: "mitjà" },
]

/* ---------- dades ---------- */

const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } } as const

const FRENOS: readonly (readonly [string, string, GlyphName])[] = [
  ["URL duplicades de col·lecció i producte", "Shopify genera dues rutes per al mateix producte: la neta (/products/) i la que arrossega la col·lecció (/collections/.../products/). El canonical apunta bé, però l'enllaçat intern de la majoria de temes reparteix l'autoritat entre les dues versions. Es corregeix al tema, no amb una app.", "fork-urls"],
  ["Apps que s'acumulen i frenen la botiga", "Cada app injecta el seu JavaScript, i moltes deixen codi orfe quan es desinstal·len. El resultat és una botiga que carrega lenta al mòbil, just on passen la majoria de les teves visites. La solució no és un tema nou: és netejar el que sobra i mesurar el que queda.", "apps-weight"],
  ["Dades estructurades incompletes", "Molts temes porten un schema de producte bàsic o trencat: sense preu visible per a Google, sense disponibilitat, sense valoracions. Això et resta resultats enriquits a Google i et resta citabilitat quan una IA busca què recomanar.", "schema"],
  ["Pàgines de tag i col·leccions thin", "Les etiquetes de producte generen pàgines de col·lecció filtrada amb poc contingut que competeixen entre si. Ben gestionades són long-tail; sense gestionar són soroll que dilueix el rastreig.", "thin-pages"],
  ["Un checkout que no pots tocar, i el que sí que pots", "Als plans estàndard el checkout de Shopify no es personalitza a nivell de codi. La conversió es guanya abans: fitxa de producte, cistella, confiança, velocitat i un Shop Pay ben aprofitat. Aquí és on el CRO té recorregut real.", "checkout-lock"],
]

const TRABAJO: readonly (readonly [string, React.ReactNode, GlyphName])[] = [
  ["SEO tècnic sobre el teu tema", "Entro al Liquid del teu tema: enllaçat intern cap a les URL canòniques, jerarquia de col·leccions, metafields per enriquir fitxes, robots.txt.liquid afinat, schema de producte complet i velocitat real al mòbil. Treballo sobre el teu tema actual i documento cada canvi.", "code-theme"],
  ["Visible també als cercadors amb IA", "Shopify serveix l'HTML ja renderitzat, així que ChatGPT o Perplexity poden llegir la teva botiga si res no els ho impedeix. Comprovo que els seus bots hi entren, i ordeno fitxes, col·leccions i preguntes freqüents perquè responguin dubtes de compra reals i es puguin citar.", "ai-cite"],
  ["CRO on Shopify sí que ho permet", "Primer, una mesura de la compra en què es pugui confiar. Després, la feina de conversió on tens control total: fitxa de producte, cistella, proposta de valor, senyals de confiança i apps de venda creuada que es mesuren en lloc de suposar-se. Hipòtesis sobre les teves dades, no redissenys per gust.", "cro-funnel"],
  ["Catàleg i operativa sense càrrega manual", <>Altes de producte des del full del proveïdor, metafields omplerts, col·leccions automàtiques per regles i estoc o fotos sincronitzats per l&apos;API de Shopify, amb fluxos que queden en la teva propietat. És el <Box component={Link} href="/servicios/automatizacion-gestion-productos" sx={linkSx}>sistema de catàleg</Box> aplicat a Shopify.</>, "agent-flow"],
]

const AREA: [string, string][] = [
  ["base", "Sant Andreu de Llavaneres, al Maresme (Barcelona)"],
  ["en persona", "Barcelona i rodalia, quan la reunió s'ho val"],
  ["en remot", "el dia a dia, i qualsevol botiga d'Espanya"],
  ["accés", "un compte propi a la teva Shopify, sense demanar-te la contrasenya"],
]

const PASOS: [string, string][] = [
  ["Analitzar amb les teves dades", "Search Console, analítica, els informes de Shopify i el mateix tema. Busco on es perden visites, vendes i hores de feina."],
  ["Prioritzar per impacte", "Ordeno el que trobo per impacte i esforç. Et quedes amb un pla clar del que cal fer primer, tant si continuem treballant junts com si no."],
  ["Implementar en una còpia del tema", "Faig jo els canvis en un tema duplicat sense publicar, els reviso en previsualització i, quan tot està remodelat i ho has confirmat, ho publiquem. El que ja ven no es toca a cegues."],
  ["Mesurar abans i després", "Comprovo amb dades si cada canvi ha funcionat i ajusto el que no. Et dic què està mesurat i què continua sent un objectiu."],
]

const FAQS = [
  { q: "Ets una agència Shopify o treballes sol?", a: "Treballo sol. La pàgina es diu agència Shopify perquè així es busca el servei, però qui analitza la teva botiga, prepara el pla i fa els canvis al tema soc jo, l'Óscar. Parles sempre amb qui fa la feina." },
  { q: "Ens podem reunir en persona a Barcelona?", a: "Sí. Tinc la base a Sant Andreu de Llavaneres i em desplaço a Barcelona i rodalia per a les reunions que s'ho valen: l'arrencada, la revisió del pla o una decisió important. La feina diària és en remot, i amb botigues de la resta d'Espanya tot va per videotrucada." },
  { q: "He de migrar o canviar de tema?", a: "No. Treballo sobre la teva Shopify i el teu tema actuals. Una migració és cara, arriscada per al SEO i gairebé mai no és el coll d'ampolla; el més habitual és que hi hagi més marge en el que ja tens." },
  { q: "Què necessites de la meva botiga per començar?", a: "Per al diagnòstic n'hi ha prou amb l'URL de la teva botiga i unes poques preguntes. Si continuem, necessito accés a Search Console i a l'analítica, i un compte propi a la teva Shopify per implementar els canvis." },
  { q: "Necessito Shopify Plus per millorar la conversió?", a: "Per a la majoria de botigues, no. Plus desbloqueja la personalització del checkout, però gairebé tot el marge de conversió és abans del checkout: fitxa, cistella, confiança i velocitat. Primer s'exprimeix això; Plus es planteja quan els números ho justifiquen." },
  { q: "Les apps estan frenant la meva botiga?", a: "Probablement alguna sí. Cada app afegeix pes i unes quantes deixen restes quan es desinstal·len. Al diagnòstic mesuro quant pesa cada script i què aporta cada app a la venda. El més habitual és poder eliminar-ne unes quantes sense perdre cap funció." },
  { q: "Quant costa?", a: "Cada botiga és diferent, així que no hi ha tarifes de catàleg. El preu surt del diagnòstic, amb un pla prioritzat perquè sàpigues què pagues i per què." },
]

/* ---------- seccions ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Agència Shopify a Barcelona: més vendes amb la botiga que ja tens."
      sub="Soc l'Óscar Álvarez i treballo sol: analitzo les dades de la teva botiga Shopify i faig jo els canvis al tema, al catàleg i al procés de compra, sense migrar. Des de Sant Andreu de Llavaneres, amb reunions a Barcelona i en remot per a tot Espanya."
      specs={[
        ["plataforma", "Shopify i Shopify Plus"],
        ["fronts", "SEO tècnic · CRO · catàleg"],
        ["zona", "Barcelona en persona · Espanya en remot"],
      ]}
      note="El camí més curt no és migrar: és exprimir el que ja funciona."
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
    ["Auditoria SEO/GEO", "/servicios/auditoria-seo-geo"],
    ["CRO i creixement", "/servicios/crecimiento-ecommerce"],
    ["Sistema de catàleg", "/servicios/automatizacion-gestion-productos"],
    ["Agent de vendes IA", "/servicios/agente-ventas-ia"],
    ["La teva botiga és WooCommerce?", "/agencia-woocommerce"],
  ]
  return (
    <Box component="section" sx={{ py: { xs: 4, md: 5 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Stack direction="row" sx={{ alignItems: "center", flexWrap: "wrap", columnGap: { xs: 2.5, md: 2.5 }, rowGap: { xs: 0, md: 2.5 } }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>Cada front per separat:</Typography>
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

// Cas real de Shopify amb les xifres publicades a lib/casesEcom.ts.
function Resultados() {
  const caso = getCase("farmacia-garcia-del-cerro", "ca")
  if (!caso) return null
  const cifras = caso.metrics.filter((m) => m.value)
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 }, maxWidth: 560 }}>
            Un cas real a Shopify.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.85fr 1.15fr" }, gap: { xs: 4, md: 6 }, alignItems: "center" }}>
          <Reveal>
            <BrandCaseCard name={caso.client} vertical={caseVertical(caso, "ca")} href={`/casos-de-exito/${caso.slug}`} photo={casePhoto(caso)} ratio="4 / 3" />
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
                El detall és al cas complet <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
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
                Com treballo a la teva botiga Shopify.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 520, mb: { xs: 4, md: 5 } }}>
                Un únic responsable de principi a fi i sense migrar. El tema, els fluxos i les dades són teus i queden documentats: si un dia deixem de treballar junts, no perds res.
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
                Veure el mètode complet <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
              </Button>
            </Reveal>
          </Box>
          <Reveal delay={0.1}>
            <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.line}`, aspectRatio: "16 / 11" }}>
              <Image src="/assets/gen/photo-shopify.png" alt="Optimitzant una botiga Shopify sobre el seu tema actual" fill sizes="(max-width: 900px) 100vw, 44vw" style={{ objectFit: "cover" }} />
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
                Agència Shopify a Barcelona: com treballo amb botigues de la zona.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 2 }}>
                Tinc la base a Sant Andreu de Llavaneres, al Maresme. No tinc oficina a Barcelona ni equip comercial: si la teva botiga Shopify és a Barcelona o rodalia, ens podem veure en persona per arrencar, revisar el pla o prendre una decisió important, i qui ve a la reunió és qui després toca la teva botiga.
              </Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body }}>
                La resta és en remot, també per a botigues de qualsevol altre punt d&apos;Espanya: videotrucada, accés propi a la teva Shopify i canvis que pots revisar en previsualització abans de publicar-los.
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
                Tens un negoci físic i el que busques és sortir a Google Maps? Això ho explico a la pàgina de <Box component={Link} href="/consultor-seo-barcelona" sx={linkSx}>consultor SEO a Barcelona</Box>.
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
            Per a qui és, i per a qui no.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.teal}44`, bgcolor: `${tokens.teal}0A`, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok />
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.teal }}>és per a tu si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                La teva botiga Shopify ja ven i notes que el sostre no és el producte sinó l&apos;execució: trànsit que no converteix, fitxes que no posicionen, apps que ningú no controla. També si factures bé però cada millora depèn d&apos;un freelance diferent i res no queda documentat.
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok={false} />
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.muted }}>no és per a tu si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                Només vols un canvi de disseny sense mesurar res, esperes resultats en dues setmanes o el que necessites és més trànsit de pagament sense tocar la botiga. Per a això hi ha perfils millors que jo, i t&apos;ho diré al diagnòstic sense fer-te perdre el temps.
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
            Preguntes freqüents abans de contractar.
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

export default function ShopifyCa() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Agència Shopify" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/agencia-shopify"].ca} tag="resposta directa" />
      <FrenosSection
        title="El que sol frenar les vendes a Shopify."
        intro="Després d'auditar botigues Shopify es repeteixen els mateixos patrons. T'ho explico sense fum, perquè gairebé cap no es resol instal·lant una altra app."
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
      <Bloques title="Què faig en una botiga Shopify." intro="Tres fronts: que et trobin, que comprin i que el catàleg no es porti a mà. A Shopify cadascun té les seves pròpies regles." items={TRABAJO} numbered
        closing={
          <Box>
            <AuditFindings tag="auditoria Shopify · exemple" findings={AUDIT_FINDINGS} foot="troballes d'exemple · les teves surten del diagnòstic" />
            <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, mt: 2.5, textAlign: "center" }}>
              El mapa complet de la teva botiga surt d&apos;una <Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoria SEO i GEO</Box>. Si abans vols veure què has d&apos;arreglar tu a Shopify, ho explico al blog (en castellà): <Box component={Link} href="/blog/seo-shopify" sx={linkSx}>SEO a Shopify</Box> i <Box component={Link} href="/blog/contenido-duplicado-ecommerce" sx={linkSx}>contingut duplicat en ecommerce</Box>.
            </Typography>
          </Box>
        } />
      <Relacionados />
      <Resultados />
      <ComoTrabajo />
      <Barcelona />
      <ParaQuien />
      <StatementBand title="La limitació real gairebé mai no és Shopify. És el tema, les apps i que ningú no ho treballa." photo="/assets/gen/photo-shopify.png" />
      <Faq />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
