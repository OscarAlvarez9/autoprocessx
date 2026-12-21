"use client"

import Link from "@/components/LocaleLink"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { tokens, fonts } from "@/lib/mui/theme"
import QuickAnswers from "@/components/mui/QuickAnswers"
import { RESPUESTAS } from "@/lib/respuestas"
import { SiteHeader, SiteFooter, DiagnosticoCTA, Blueprint, Reveal, HeroReveal, PrimaryCTA, Crumbs } from "@/components/mui/shared"
import { MareaMock, ShopifyPhone, TotfinestraMock, StoreTemplate, GeoAnswer, RoasChart, ConversionChart, N8nFlow } from "@/components/mui/artifacts"
import BrandCaseCard from "@/components/mui/BrandCaseCard"
import { useLocale } from "@/components/LocaleProvider"
import { casePhoto, caseVertical, type Caso, type ArtKey } from "@/lib/casesEcom"
import { casosAgrupados, serviciosDe, puntoDePartida, cifrasPublicadas } from "@/lib/casosListado"

// Listado de casos. Cada caso se enseña como prueba comercial, no como logo:
// punto de partida, qué hice, la cifra si está publicada y el servicio al que
// corresponde. Todo sale de lib/casesEcom.ts (vía lib/casosListado.ts); aquí
// no se escribe ninguna cifra. Primero el ecommerce, después el resto.

const T = {
  es: {
    h1: "Casos de éxito ecommerce: punto de partida, trabajo y resultado.",
    lead: "Cada caso cuenta el problema con el que llegó el cliente, lo que hice y la cifra cuando el cliente la ha confirmado. Primero las tiendas online; después la automatización, la IA y el SEO para negocios locales y B2B.",
    nav: "Ir a",
    partida: "Punto de partida",
    hice: "Qué hice",
    resultado: "Resultado",
    servicio: "Servicio",
    verCaso: "Ver el caso",
    verCasoCompleto: "Ver el caso completo",
    introTitle: "¿Tu proyecto podría ser el próximo caso?",
    introBody: "Empiezo siempre por un diagnóstico: dónde se te escapan las ventas o el tiempo, y qué palancas mueven la aguja.",
    crumb: "Casos de éxito",
  },
  ca: {
    h1: "Casos d'èxit ecommerce: punt de partida, feina i resultat.",
    lead: "Cada cas explica el problema amb què va arribar el client, el que vaig fer i la xifra quan el client l'ha confirmada. Primer les botigues en línia; després l'automatització, la IA i el SEO per a negocis locals i B2B.",
    nav: "Anar a",
    partida: "Punt de partida",
    hice: "Què vaig fer",
    resultado: "Resultat",
    servicio: "Servei",
    verCaso: "Veure el cas",
    verCasoCompleto: "Veure el cas complet",
    introTitle: "El teu projecte podria ser el pròxim cas?",
    introBody: "Començo sempre per un diagnòstic: on se t'escapen les vendes o el temps, i quines palanques mouen l'agulla.",
    crumb: "Casos d'èxit",
  },
}

function Artifact({ art }: { art: ArtKey }) {
  if (art === "geo") return <GeoAnswer />
  if (art === "roas") return <RoasChart />
  if (art === "conversion") return <ConversionChart />
  if (art === "n8n") return <N8nFlow />
  if (art === "shopify") return <Box sx={{ display: "grid", placeItems: "center", height: "100%" }}><Box sx={{ transform: "scale(.6)" }}><ShopifyPhone /></Box></Box>
  return <StoreTemplate />
}

export function CaseVisualBox({ caso }: { caso: Caso }) {
  if ("mock" in caso.visual) {
    if (caso.visual.mock === "marea") return <Box sx={{ width: "100%", height: "100%" }}><MareaMock /></Box>
    if (caso.visual.mock === "totfinestra") return <Box sx={{ width: "100%", height: "100%" }}><TotfinestraMock /></Box>
    return (
      <Box sx={{ width: "100%", height: "100%", display: "grid", placeItems: "center" }}>
        <Box sx={{ transform: "scale(.6)" }}><ShopifyPhone /></Box>
      </Box>
    )
  }
  if ("art" in caso.visual) {
    return <Box sx={{ width: "100%", height: "100%" }}><Artifact art={caso.visual.art} /></Box>
  }
  return (
    <Box sx={{ width: "100%", height: "100%", display: "grid", placeItems: "center", p: 3 }}>
      <Box
        component="img"
        src={caso.visual.logo}
        alt={caso.client}
        sx={{ maxWidth: "68%", maxHeight: "68%", objectFit: "contain", filter: "grayscale(0.15)" }}
      />
    </Box>
  )
}

function Hero() {
  const locale = useLocale()
  const t = T[locale]
  const grupos = casosAgrupados(locale)
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Blueprint />
      <Container sx={{ position: "relative", zIndex: 1, py: { xs: 7, md: 11 } }}>
        <HeroReveal>
          <Typography variant="h1" sx={{ fontSize: { xs: 34, sm: 44, lg: 54 }, color: tokens.ink, mb: 3, maxWidth: 820 }}>
            {t.h1}
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 640 }}>
            {t.lead}
          </Typography>
          <Stack component="nav" aria-label={t.nav} direction="row" sx={{ flexWrap: "wrap", gap: 1, mt: { xs: 4, md: 5 } }}>
            {grupos.map((g) => (
              <Box key={g.key} component="a" href={`#${g.id}`} sx={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.75, minHeight: { xs: 44, md: 0 }, border: `1px solid ${tokens.line}`, borderRadius: 999, px: 1.5, py: 0.6, bgcolor: tokens.win, "&:hover": { borderColor: tokens.petrol } }}>
                <Typography component="span" sx={{ fontSize: 13.5, fontWeight: 600, color: tokens.ink }}>{g.label}</Typography>
                <Typography component="span" sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{g.casos.length}</Typography>
              </Box>
            ))}
          </Stack>
        </HeroReveal>
      </Container>
    </Box>
  )
}

/* ---------- piezas de la tarjeta ---------- */

// Ojo: en sx, width: 1 es 100%, no 1px. Con 1 el h3 oculto medía lo que su
// contenedor y desbordaba la página en móvil.
const visuallyHidden = { position: "absolute", width: "1px", height: "1px", p: 0, m: "-1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 } as const

// Zona de toque de 44px sin agrandar la pieza: el ::after amplía el área
// pulsable en vertical, que es lo que falla con el dedo en el móvil.
const hit44 = { position: "relative", "&::after": { content: '""', position: "absolute", left: 0, right: 0, top: "50%", height: 44, transform: "translateY(-50%)" } } as const

// Enlace de texto suelto ("Ver el caso"): 44px de alto en táctil.
const linkTap = { display: "inline-flex", alignItems: "center", gap: 0.5, minHeight: { xs: 44, md: 0 } } as const

function Etiqueta({ children }: { children: React.ReactNode }) {
  return <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.muted, mb: 0.6 }}>{children}</Typography>
}

function Servicios({ caso }: { caso: Caso }) {
  const locale = useLocale()
  return (
    <Stack direction="row" sx={{ flexWrap: "wrap", columnGap: 0.75, rowGap: 1.25 }}>
      {serviciosDe(caso, locale).map((s) => (
        <Box key={s.label} component={Link} href={s.href} sx={{ ...hit44, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 0.5, border: `1px solid ${tokens.line}`, borderRadius: 999, px: 1.25, py: 0.4, bgcolor: tokens.win, "&:hover": { borderColor: tokens.petrol } }}>
          <Typography component="span" sx={{ fontSize: 13, fontWeight: 600, color: tokens.ink }}>{s.label}</Typography>
          <Box component="span" sx={{ color: tokens.petrol, fontFamily: fonts.mono, fontSize: 12 }}>↗</Box>
        </Box>
      ))}
    </Stack>
  )
}

function Cifras({ caso, big }: { caso: Caso; big?: boolean }) {
  const cifras = cifrasPublicadas(caso)
  if (!cifras.length) return null
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: `repeat(${cifras.length}, minmax(0, 1fr))`, gap: big ? 3 : 2 }}>
      {cifras.map((m, i) => (
        <Box key={m.label} sx={{ pl: i === 0 ? 0 : big ? 3 : 2, borderLeft: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` }}>
          <Typography sx={{ fontFamily: fonts.serif, fontSize: big ? { xs: 30, md: 36 } : 24, fontWeight: 600, lineHeight: 1.05, color: tokens.petrol }}>{m.value}</Typography>
          <Typography sx={{ fontSize: big ? 14.5 : 13, fontWeight: 700, color: tokens.ink, mt: 0.75, lineHeight: 1.35 }}>{m.label}</Typography>
          {big && m.note && <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, mt: 0.4 }}>{m.note}</Typography>}
        </Box>
      ))}
    </Box>
  )
}

/* ---------- ecommerce: fila ancha por caso ---------- */

function CasoDestacado({ caso, flip }: { caso: Caso; flip: boolean }) {
  const locale = useLocale()
  const t = T[locale]
  const cifras = cifrasPublicadas(caso)
  return (
    <Box component="article" sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: flip ? "1.25fr 0.75fr" : "0.75fr 1.25fr" }, gap: { xs: 3, md: 7 }, alignItems: "start", py: { xs: 5, md: 7 }, borderTop: `1px solid ${tokens.lineSoft}` }}>
      <Box sx={{ order: { md: flip ? 2 : 1 }, maxWidth: { xs: 420, md: "none" } }}>
        <Reveal>
          <BrandCaseCard name={caso.client} vertical={caseVertical(caso, locale)} href={`/casos-de-exito/${caso.slug}`} photo={casePhoto(caso)} ratio="1 / 1" footer={false} />
        </Reveal>
      </Box>
      <Box sx={{ order: { md: flip ? 1 : 2 } }}>
        <Reveal delay={0.06}>
          <Typography variant="h3" sx={{ fontFamily: fonts.serif, fontSize: { xs: 26, md: 32 }, fontWeight: 600, color: tokens.ink, mb: 0.5 }}>
            <Box component={Link} href={`/casos-de-exito/${caso.slug}`} sx={{ color: "inherit", textDecoration: "none", "&:hover": { color: tokens.petrol } }}>{caso.client}</Box>
          </Typography>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, mb: { xs: 3, md: 3.5 } }}>{caseVertical(caso, locale)}</Typography>
          <Box sx={{ mb: 3 }}>
            <Etiqueta>{t.partida}</Etiqueta>
            <Typography variant="body1" sx={{ color: tokens.body, fontSize: { xs: 16, md: 17 } }}>{puntoDePartida(caso)}</Typography>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Etiqueta>{t.hice}</Etiqueta>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
              {caso.did.slice(0, 3).map((d) => (
                <Stack component="li" key={d} direction="row" spacing={1.25} sx={{ alignItems: "baseline", py: 0.6 }}>
                  <Box component="span" sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.teal, flexShrink: 0 }}>✓</Box>
                  <Typography variant="body1" sx={{ color: tokens.body, fontSize: 15.5 }}>{d}</Typography>
                </Stack>
              ))}
            </Box>
          </Box>
          {cifras.length > 0 && (
            <Box sx={{ mb: 3.5, pt: 2.5, borderTop: `1px dashed ${tokens.line}` }}>
              <Etiqueta>{t.resultado}</Etiqueta>
              <Box sx={{ mt: 1 }}><Cifras caso={caso} big /></Box>
            </Box>
          )}
          <Stack direction={{ xs: "column", sm: "row" }} sx={{ alignItems: { sm: "center" }, justifyContent: "space-between", gap: 2 }}>
            <Box>
              <Etiqueta>{t.servicio}</Etiqueta>
              <Servicios caso={caso} />
            </Box>
            <Typography component={Link} href={`/casos-de-exito/${caso.slug}`} sx={{ ...linkTap, fontWeight: 700, fontSize: 15, color: tokens.ink, textDecoration: "none", whiteSpace: "nowrap", "&:hover": { color: tokens.petrol } }}>
              {t.verCasoCompleto} <Box component="span" sx={{ color: tokens.petrol }}>↗</Box>
            </Typography>
          </Stack>
        </Reveal>
      </Box>
    </Box>
  )
}

/* ---------- resto: tarjeta compacta ---------- */

function CasoTarjeta({ caso }: { caso: Caso }) {
  const locale = useLocale()
  const t = T[locale]
  // Los pasos escritos a mano son frases largas: basta el primero. Los que
  // vienen de lib/projects son títulos cortos y caben juntos en una línea.
  const largos = caso.did.some((d) => d.length > 60)
  const hice = largos ? caso.did[0] : caso.did.slice(0, 3).join(" · ")
  return (
    <Box component="article" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <BrandCaseCard name={caso.client} vertical={caseVertical(caso, locale)} href={`/casos-de-exito/${caso.slug}`} photo={casePhoto(caso)} ratio="16 / 10" />
      {/* el nombre ya va en la foto; el h3 queda para la estructura de la página */}
      <Typography variant="h3" sx={visuallyHidden}>{caso.client}</Typography>
      <Box sx={{ pt: { xs: 2.5, md: 3 }, px: 0.5, display: "flex", flexDirection: "column", flex: 1 }}>
        <Box sx={{ mb: 2 }}>
          <Etiqueta>{t.partida}</Etiqueta>
          <Typography variant="body2" sx={{ color: tokens.body, fontSize: 15 }}>{puntoDePartida(caso)}</Typography>
        </Box>
        {hice && (
          <Box sx={{ mb: 2 }}>
            <Etiqueta>{t.hice}</Etiqueta>
            <Typography variant="body2" sx={{ color: tokens.body, fontSize: 15 }}>{hice}</Typography>
          </Box>
        )}
        {cifrasPublicadas(caso).length > 0 && (
          <Box sx={{ mb: 2.5, pt: 2, borderTop: `1px dashed ${tokens.line}` }}>
            <Etiqueta>{t.resultado}</Etiqueta>
            <Box sx={{ mt: 0.75 }}><Cifras caso={caso} /></Box>
          </Box>
        )}
        <Box sx={{ mt: "auto", pt: 2, borderTop: `1px solid ${tokens.lineSoft}`, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
          <Servicios caso={caso} />
          <Typography component={Link} href={`/casos-de-exito/${caso.slug}`} sx={{ ...linkTap, fontFamily: fonts.mono, fontSize: 13, fontWeight: 600, color: tokens.ink, textDecoration: "none", whiteSpace: "nowrap", "&:hover": { color: tokens.petrol } }}>
            {t.verCaso} <Box component="span" sx={{ color: tokens.petrol }}>↗</Box>
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}

/* ---------- grupos ---------- */

function Grupo({ grupo }: { grupo: ReturnType<typeof casosAgrupados>[number] }) {
  const destacado = grupo.key === "ecommerce"
  // 4 casos se leen mejor en 2x2 que en 3 + 1 suelto
  const cols = grupo.casos.length % 2 === 0 && grupo.casos.length % 3 !== 0 ? 2 : 3
  return (
    <Box component="section" id={grupo.id} aria-labelledby={`${grupo.id}-titulo`} sx={{ py: { xs: 7, md: 10 }, borderBottom: `1px solid ${tokens.lineSoft}`, scrollMarginTop: 72 }}>
      <Container>
        <Reveal>
          <Box sx={{ mb: { xs: 3, md: 4 }, maxWidth: 640 }}>
            <Typography id={`${grupo.id}-titulo`} variant="h2" sx={{ fontSize: { xs: 26, md: 36 }, color: tokens.ink }}>{grupo.label}</Typography>
            <Typography variant="body1" sx={{ color: tokens.muted, mt: 1 }}>{grupo.blurb}</Typography>
          </Box>
        </Reveal>
        {destacado ? (
          grupo.casos.map((c, i) => <CasoDestacado key={c.slug} caso={c} flip={i % 2 === 1} />)
        ) : (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr", md: `repeat(${cols}, 1fr)` }, columnGap: { xs: 2.5, md: 4 }, rowGap: { xs: 5, md: 6 }, mt: { xs: 1, md: 2 } }}>
            {grupo.casos.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.06}>
                <CasoTarjeta caso={c} />
              </Reveal>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  )
}

function Intro() {
  const t = T[useLocale()]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container sx={{ textAlign: "center", maxWidth: 680 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 }, color: tokens.ink, mb: 2 }}>
            {t.introTitle}
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, mb: 4 }}>
            {t.introBody}
          </Typography>
          <PrimaryCTA />
        </Reveal>
      </Container>
    </Box>
  )
}

export default function CasosMui() {
  const locale = useLocale()
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: T[locale].crumb }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/casos-de-exito"][locale === "ca" ? "ca" : "es"]} tag={locale === "ca" ? "resposta directa" : "respuesta directa"} />
      {casosAgrupados(locale).map((g) => <Grupo key={g.key} grupo={g} />)}
      <Intro />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
