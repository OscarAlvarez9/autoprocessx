"use client"

import Link from "@/components/LocaleLink"
import Image from "next/image"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Dialog from "@mui/material/Dialog"
import { useState } from "react"
import { tokens, fonts } from "@/lib/mui/theme"
import { SiteHeader, SiteFooter, DiagnosticoCTA, Blueprint, Reveal, HeroReveal, ArtifactWindow, Crumbs } from "@/components/mui/shared"
import { CaseVisualBox } from "@/components/mui/CasosMui"
import StackChips from "@/components/mui/StackChips"
import type { Caso } from "@/lib/casesEcom"
import { getCasoDeep, type CasoDeep } from "@/lib/casesDeep"
import { useLocale } from "@/components/LocaleProvider"

// Textos fijos de la ficha en los dos idiomas.
const T = {
  es: {
    logo: (c: string) => `Logotipo de ${c}`,
    enProduccion: "en producción",
    prueba: "La prueba",
    pruebaIntro: "Capturas directas de los paneles del cliente. Las cifras de arriba salen de aquí.",
    ampliar: "Ampliar",
    ampliarLink: "ampliar",
    cerrar: "Cerrar",
    puntoPartida: "El punto de partida",
    queHice: "Qué hice",
    medibles: "Resultados medibles",
    reto: "// el reto",
    solucion: "// la solución",
    resultados: "Resultados",
    datoReal: "[[ dato real ]]",
    confirma: (c: string) => `// publico la cifra cuando ${c} la confirma, no antes`,
    masCasos: "Ver más casos",
    crumb: "Casos de éxito",
  },
  ca: {
    logo: (c: string) => `Logotip de ${c}`,
    enProduccion: "en producció",
    prueba: "La prova",
    pruebaIntro: "Captures directes dels panells del client. Les xifres de dalt surten d'aquí.",
    ampliar: "Amplia",
    ampliarLink: "amplia",
    cerrar: "Tanca",
    puntoPartida: "El punt de partida",
    queHice: "Què vaig fer",
    medibles: "Resultats mesurables",
    reto: "// el repte",
    solucion: "// la solució",
    resultados: "Resultats",
    datoReal: "[[ dada real ]]",
    confirma: (c: string) => `// publico la xifra quan ${c} la confirma, no abans`,
    masCasos: "Veure més casos",
    crumb: "Casos d'èxit",
  },
}

/* ---------------------------------------------------------------- hero ---- */

// Marco de navegador para las capturas reales de la tienda del cliente. Es una
// captura de verdad, no un mockup dibujado: por eso lleva barra de URL.
// Solo se usa en el hero, donde la captura suele ser el LCP: carga inmediata y
// prioridad alta, no lazy.
function BrowserFrame({ src, alt, url, ratio = "16 / 10" }: { src: string; alt: string; url: string; ratio?: string }) {
  return (
    <Box sx={{ border: `1px solid ${tokens.line}`, borderRadius: 3, overflow: "hidden", bgcolor: tokens.win, boxShadow: "0 30px 60px -40px rgba(20,32,29,.45)" }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", px: 1.5, py: 1, borderBottom: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.surface }}>
        <Stack direction="row" spacing={0.6}>
          {[0, 1, 2].map((d) => <Box key={d} sx={{ width: 8, height: 8, borderRadius: 999, bgcolor: "#D8DAD6" }} />)}
        </Stack>
        <Box sx={{ flex: 1, minWidth: 0, bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}`, borderRadius: 999, px: 1.25, py: 0.35 }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{url}</Typography>
        </Box>
      </Stack>
      <Box sx={{ position: "relative", aspectRatio: ratio, bgcolor: tokens.surface }}>
        <Image src={src} alt={alt} fill loading="eager" fetchPriority="high" sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: "cover", objectPosition: "top center" }} />
      </Box>
    </Box>
  )
}

function Hero({ c, deep }: { c: Caso; deep?: CasoDeep }) {
  const t = T[useLocale()]
  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Blueprint />
      <Container sx={{ position: "relative", zIndex: 1, py: { xs: 6, md: 10 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "0.85fr 1.15fr" }, gap: { xs: 5, lg: 8 }, alignItems: "center" }}>
          <Box>
            <HeroReveal>
              {deep?.logo && (
                <Box sx={{ mb: 3, display: "inline-flex", bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, px: 2, py: 1.25 }}>
                  <Image src={deep.logo} alt={t.logo(c.client)} width={150} height={40} style={{ height: 34, width: "auto", objectFit: "contain" }} />
                </Box>
              )}
              <Typography variant="h1" sx={{ fontSize: { xs: 34, sm: 44, lg: 52 }, lineHeight: 1.08, color: tokens.ink, mb: 2.5 }}>{c.client}</Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 520, mb: 3.5 }}>{c.summary}</Typography>
              <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
                {[c.sector.split(" · ")[0].trim(), c.platform].map((t) => (
                  <Box key={t} sx={{ border: `1px solid ${tokens.line}`, borderRadius: 999, px: 1.5, py: 0.45 }}>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.petrol }}>{t}</Typography>
                  </Box>
                ))}
              </Stack>
            </HeroReveal>
          </Box>
          <HeroReveal delay={0.1}>
            {deep?.shot && deep.shotFrame === "plain" ? (
              <Box sx={{ border: `1px solid ${tokens.line}`, borderRadius: 3, overflow: "hidden", bgcolor: tokens.win, boxShadow: "0 30px 60px -40px rgba(20,32,29,.45)" }}>
                {deep.shotTag && (
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", px: 1.75, py: 1.1, borderBottom: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.surface }}>
                    <Box sx={{ width: 7, height: 7, borderRadius: 999, bgcolor: tokens.green, flexShrink: 0 }} />
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>{deep.shotTag}</Typography>
                  </Stack>
                )}
                <Box sx={{ p: { xs: 1, md: 1.5 } }}>
                  <Image src={deep.shot} alt={deep.shotCaption ?? c.client} width={2156} height={570} loading="eager" fetchPriority="high" sizes="(max-width: 900px) 100vw, 55vw" style={{ width: "100%", height: "auto", display: "block" }} />
                </Box>
              </Box>
            ) : deep?.shot ? (
              <BrowserFrame src={deep.shot} alt={deep.shotCaption ?? `${c.client} ${t.enProduccion}`} url={`https://${deep.shotUrl ?? c.client.replace(/^www\./, "")}`} />
            ) : (
              <ArtifactWindow tag={`${c.client} · ${t.enProduccion}`} ratio={{ narrow: "1 / 1", xs: "4 / 3" }}>
                <CaseVisualBox caso={c} />
              </ArtifactWindow>
            )}
          </HeroReveal>
        </Box>
      </Container>
    </Box>
  )
}

/* ----------------------------------------------------------- cifras ------- */

// Primera banda sobre pino: es lo que tiene que entrar por los ojos nada más
// pasar el hero. Las siguientes van sobre crema para no cansar.
function KpiBands({ deep }: { deep: CasoDeep }) {
  return (
    <>
      {deep.kpis.map((band, bi) => {
        const dark = bi === 0
        return (
          <Box
            key={band.title}
            component="section"
            sx={{
              py: { xs: 6, md: 9 },
              bgcolor: dark ? tokens.petrol : "transparent",
              borderBottom: `1px solid ${dark ? "transparent" : tokens.lineSoft}`,
            }}
          >
            <Container>
              <Reveal>
                <Typography
                  component="h2"
                  sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 28 }, fontWeight: 600, color: dark ? tokens.paper : tokens.ink, mb: 0.75 }}
                >
                  {band.title}
                </Typography>
                {band.note && (
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: dark ? tokens.onDarkMuted : tokens.muted, mb: { xs: 4, md: 5 } }}>
                    {band.note}
                  </Typography>
                )}
              </Reveal>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: `repeat(${Math.min(band.items.length, 4)}, 1fr)` }, gap: { xs: 3, md: 0 } }}>
                {band.items.map((k, i) => (
                  <Reveal key={k.label} delay={i * 0.06}>
                    <Box
                      sx={{
                        px: { md: 3 },
                        borderLeft: { xs: "none", md: i === 0 ? "none" : `1px solid ${dark ? "rgba(250,248,240,.18)" : tokens.lineSoft}` },
                      }}
                    >
                      <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 38, md: 54 }, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.02em", color: dark ? tokens.accentSoft : tokens.petrol }}>
                        {k.value}
                      </Typography>
                      <Typography sx={{ fontSize: { xs: 13.5, md: 15 }, fontWeight: 700, color: dark ? tokens.paper : tokens.ink, mt: 1.25 }}>{k.label}</Typography>
                      {k.note && (
                        <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: dark ? tokens.onDarkMuted : tokens.muted, mt: 0.5 }}>{k.note}</Typography>
                      )}
                    </Box>
                  </Reveal>
                ))}
              </Box>
            </Container>
          </Box>
        )
      })}
    </>
  )
}

/* --------------------------------------------------------- evidencia ------ */

// Las capturas se amplían en un visor dentro de la página. Antes eran enlaces
// al PNG suelto en otra pestaña: el visitante salía de la web y acababa en un
// fichero sin contexto ni forma de volver.
type Zoom = { src: string; alt: string; w: number; h: number }

const zoomBtn = {
  display: "block",
  width: "100%",
  textAlign: "left" as const,
  font: "inherit",
  cursor: "zoom-in",
  appearance: "none" as const,
}

function Evidencia({ deep }: { deep: CasoDeep }) {
  const t = T[useLocale()]
  const [zoom, setZoom] = useState<Zoom | null>(null)
  if (!deep.evidencia?.length) return null
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: 1.5 }}>{deep.evidenciaTitulo ?? t.prueba}</Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 640, mb: { xs: 4, md: 6 } }}>
            {deep.evidenciaIntro ?? t.pruebaIntro}
          </Typography>
        </Reveal>
        <Stack spacing={{ xs: 4, md: 6 }}>
          {deep.evidencia.map((e, i) => (
            <Reveal key={e.src} delay={i * 0.06}>
              <Box>
                <Box
                  component="button"
                  type="button"
                  aria-label={`${t.ampliar}: ${e.alt}`}
                  onClick={() => setZoom(e)}
                  sx={{
                    ...zoomBtn,
                    // Capturas altas (lista entera de resultados): ancho de lectura, no de pantalla.
                    maxWidth: e.h / e.w > 0.7 ? 760 : "none",
                    border: `1px solid ${tokens.line}`,
                    borderRadius: 3,
                    overflow: "hidden",
                    bgcolor: tokens.win,
                    p: { xs: 1, md: 1.5 },
                    transition: "border-color .2s",
                    "&:hover": { borderColor: tokens.petrol },
                  }}
                >
                  <Image
                    src={e.src}
                    alt={e.alt}
                    width={e.w}
                    height={e.h}
                    sizes="(max-width: 900px) 100vw, 1100px"
                    style={{ width: "100%", height: "auto", display: "block", borderRadius: 6 }}
                  />
                </Box>
                <Stack direction="row" sx={{ mt: 1.5, alignItems: "baseline", flexWrap: "wrap", columnGap: 1.5, rowGap: 0.25 }}>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12.5, md: 12 }, lineHeight: 1.6, color: tokens.muted, maxWidth: 760 }}>{e.caption}</Typography>
                  <Typography
                    component="button"
                    type="button"
                    onClick={() => setZoom(e)}
                    sx={{ position: "relative", fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, bgcolor: "transparent", border: 0, p: 0, cursor: "zoom-in", "&::after": { content: '""', position: "absolute", left: 0, right: 0, top: -12, bottom: -12 }, whiteSpace: "nowrap", "&:hover": { textDecoration: "underline" } }}
                  >
                    {t.ampliarLink}
                  </Typography>
                </Stack>
              </Box>
            </Reveal>
          ))}
        </Stack>

        {deep.galeria && deep.galeria.length > 0 && (
          <Box sx={{ mt: { xs: 6, md: 9 } }}>
            <Reveal>
              {deep.galeriaIntro && (
                <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 640, mb: { xs: 3, md: 4 } }}>
                  {deep.galeriaIntro}
                </Typography>
              )}
            </Reveal>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
              {deep.galeria.map((g, i) => (
                <Reveal key={g.src} delay={(i % 2) * 0.05}>
                  <Box>
                    <Box
                      component="button"
                      type="button"
                      aria-label={`${t.ampliar}: ${g.alt}`}
                      onClick={() => setZoom(g)}
                      sx={{
                        ...zoomBtn,
                        border: `1px solid ${tokens.line}`,
                        borderRadius: 2.5,
                        overflow: "hidden",
                        bgcolor: tokens.win,
                        p: 0.75,
                        transition: "border-color .2s",
                        "&:hover": { borderColor: tokens.petrol },
                      }}
                    >
                      <Image
                        src={g.src}
                        alt={g.alt}
                        width={g.w}
                        height={g.h}
                        sizes="(max-width: 600px) 100vw, 540px"
                        style={{ width: "100%", height: "auto", display: "block", borderRadius: 4 }}
                      />
                    </Box>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12.5, md: 12 }, lineHeight: 1.6, color: tokens.muted, mt: 1.25 }}>{g.caption}</Typography>
                  </Box>
                </Reveal>
              ))}
            </Box>
          </Box>
        )}
      </Container>
      <Dialog
        open={zoom !== null}
        onClose={() => setZoom(null)}
        maxWidth={false}
        aria-label={zoom?.alt}
        slotProps={{ paper: { sx: { bgcolor: tokens.win, borderRadius: 3, m: { xs: 1.5, md: 4 }, maxWidth: "min(1600px, calc(100vw - 32px))" } } }}
      >
        {zoom && (
          <Box onClick={() => setZoom(null)} sx={{ position: "relative", cursor: "zoom-out", p: { xs: 1, md: 1.5 } }}>
            <Image src={zoom.src} alt={zoom.alt} width={zoom.w} height={zoom.h} sizes="100vw" style={{ width: "100%", height: "auto", maxHeight: "calc(100vh - 96px)", objectFit: "contain", display: "block", borderRadius: 6 }} />
            <Box
              component="button"
              type="button"
              aria-label={t.cerrar}
              onClick={() => setZoom(null)}
              sx={{ position: "absolute", top: 12, right: 12, width: 44, height: 44, borderRadius: 999, border: `1px solid ${tokens.line}`, bgcolor: tokens.paper, color: tokens.ink, fontSize: 18, lineHeight: 1, cursor: "pointer" }}
            >
              ×
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  )
}

/* ------------------------------------------------------------ relato ------ */

function Contexto({ deep }: { deep: CasoDeep }) {
  const t = T[useLocale()]
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ maxWidth: 820 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: { xs: 3, md: 4 } }}>{t.puntoPartida}</Typography>
          {deep.contexto.map((p, i) => (
            <Typography
              key={p.slice(0, 24)}
              component="p"
              sx={
                i === 0
                  ? { fontFamily: fonts.serif, fontSize: { xs: 20, md: 26 }, lineHeight: 1.45, color: tokens.ink, mb: 2.5, letterSpacing: "-0.01em" }
                  : { fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 2 }
              }
            >
              {p}
            </Typography>
          ))}
        </Reveal>
      </Container>
    </Box>
  )
}

// Sección protagonista de la ficha: es lo que de verdad se vende. Por eso va
// a ancho completo, con numeración grande y una fila por bloque, en vez de
// apretada en un grid de dos columnas.
function QueHice({ deep }: { deep: CasoDeep }) {
  const t = T[useLocale()]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 14 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 32, md: 52 }, lineHeight: 1.05, color: tokens.ink, mb: 2.5, maxWidth: 760 }}>
            {t.queHice}
          </Typography>
          {deep.queHiceIntro && (
            <Typography variant="body1" sx={{ fontSize: { xs: 17, md: 20 }, color: tokens.body, maxWidth: 720, mb: { xs: 5, md: 8 } }}>
              {deep.queHiceIntro}
            </Typography>
          )}
        </Reveal>
        {/* El filete final va en el contenedor: con Reveal cada fila queda sola
            en su envoltorio y "&:last-of-type" se cumplía en todas (filete doble). */}
        <Box sx={{ borderBottom: `1px solid ${tokens.line}` }}>
          {deep.capitulos.map((cap, i) => (
            <Reveal key={cap.n} delay={Math.min(i, 3) * 0.05}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "84px 0.9fr 1.3fr" },
                  gap: { xs: 1.5, md: 4 },
                  alignItems: "start",
                  py: { xs: 4, md: 5 },
                  borderTop: `1px solid ${tokens.line}`,
                }}
              >
                <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 26, md: 40 }, fontWeight: 600, color: tokens.petrol, lineHeight: 1 }}>{cap.n}</Typography>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 27 }, fontWeight: 600, color: tokens.ink, lineHeight: 1.2 }}>{cap.title}</Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 17.5 }, color: tokens.body }}>{cap.body}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

// Stack con los logos oficiales de cada herramienta, a ancho completo.
function StackSection({ items }: { items: string[] }) {
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 10 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: { xs: 3, md: 4 } }}>Stack</Typography>
          <StackChips items={items} />
        </Reveal>
      </Container>
    </Box>
  )
}

function Verificado({ deep }: { deep: CasoDeep }) {
  const t = T[useLocale()]
  if (!deep.verificado) return null
  const { intro, filas, cierre } = deep.verificado
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: 1.5 }}>{t.medibles}</Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 680, mb: { xs: 4, md: 5 } }}>{intro}</Typography>
        </Reveal>
        <Box sx={{ borderBottom: `1px solid ${tokens.lineSoft}` }}>
          {filas.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.05}>
              <Box
                sx={{
                  display: "grid",
                  // Ancho mínimo común para la cifra: con "auto" cada fila medía
                  // distinto y las etiquetas quedaban en zigzag en el móvil.
                  gridTemplateColumns: { xs: "minmax(84px, max-content) 1fr", md: "160px 1fr auto" },
                  gap: { xs: 2, md: 3 },
                  alignItems: "baseline",
                  py: { xs: 2.5, md: 3 },
                  borderTop: `1px solid ${tokens.lineSoft}`,
                }}
              >
                <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 30, md: 40 }, fontWeight: 600, color: tokens.petrol, lineHeight: 1 }}>{f.value}</Typography>
                <Typography sx={{ fontSize: { xs: 15, md: 17 }, fontWeight: 600, color: tokens.ink }}>{f.label}</Typography>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, gridColumn: { xs: "2", md: "auto" } }}>{f.note}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
        {cierre && (
          <Reveal>
            <Stack direction="row" spacing={1.25} sx={{ mt: 4, alignItems: "center" }}>
              <Box sx={{ width: 8, height: 8, borderRadius: 999, bgcolor: tokens.green, flexShrink: 0 }} />
              <Typography sx={{ fontSize: { xs: 16, md: 18 }, fontWeight: 700, color: tokens.ink }}>{cierre}</Typography>
            </Stack>
          </Reveal>
        )}
      </Container>
    </Box>
  )
}

function Tecnico({ deep }: { deep: CasoDeep }) {
  if (!deep.tecnico) return null
  const { title, body, tabla } = deep.tecnico
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1fr 1fr" }, gap: { xs: 5, md: 8 }, alignItems: "start" }}>
          <Reveal>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: 2.5 }}>{title}</Typography>
              {body.map((p) => (
                <Typography key={p.slice(0, 24)} variant="body1" sx={{ color: tokens.body, mb: 2 }}>{p}</Typography>
              ))}
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box sx={{ bgcolor: tokens.win, border: `1px solid ${tokens.line}`, borderRadius: 3, p: { xs: 2.5, md: 3.5 } }}>
              {tabla.map((t, i) => (
                <Box key={t.label} sx={{ py: 2, borderTop: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 700, color: tokens.ink, mb: 1 }}>{t.label}</Typography>
                  <Stack direction="row" sx={{ columnGap: 1.5, alignItems: "center", flexWrap: "wrap", rowGap: 0.75 }}>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 12.5, color: tokens.red }}>{t.antes}</Typography>
                    <Box component="span" sx={{ color: tokens.muted, fontSize: 13 }}>→</Box>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 12.5, fontWeight: 600, color: tokens.green }}>{t.despues}</Typography>
                  </Stack>
                </Box>
              ))}
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function Hallazgos({ deep }: { deep: CasoDeep }) {
  if (!deep.hallazgos) return null
  const { title, intro, items } = deep.hallazgos
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, borderBottom: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.surface }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: 1.5 }}>{title}</Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 620, mb: { xs: 4, md: 6 } }}>{intro}</Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
          {items.map((h, i) => (
            <Reveal key={h.title} delay={(i % 2) * 0.06}>
              <Box sx={{ bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}`, borderRadius: 3, p: { xs: 2.5, md: 3 }, height: "100%" }}>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "baseline", mb: 1.25 }}>
                  <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 28, md: 34 }, fontWeight: 600, color: tokens.petrol, lineHeight: 1 }}>{h.value}</Typography>
                  <Typography component="h3" sx={{ fontSize: { xs: 15, md: 16 }, fontWeight: 700, color: tokens.ink }}>{h.title}</Typography>
                </Stack>
                <Typography variant="body2" sx={{ color: tokens.body, fontSize: 14.5 }}>{h.body}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

// Puente a otro caso del mismo cliente (la web y su automatización, por
// ejemplo). Corto a propósito: es una puerta, no otra sección de contenido.
// La imagen va debajo a ancho completo: las capturas de un lienzo de n8n son
// muy panorámicas y en media columna no se leen.
function Relacionado({ deep }: { deep: CasoDeep }) {
  if (!deep.relacionado) return null
  const { title, body, label, href, image } = deep.relacionado
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 9 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: { xs: 3, md: 6 },
              alignItems: "center",
              bgcolor: tokens.surface,
              border: `1px solid ${tokens.line}`,
              borderRadius: 3,
              p: { xs: 3, md: 5 },
            }}
          >
            <Box sx={{ maxWidth: 620 }}>
              <Typography variant="h2" sx={{ fontSize: { xs: 22, md: 28 }, color: tokens.ink, mb: 1.5 }}>{title}</Typography>
              <Typography variant="body1" sx={{ color: tokens.body, mb: 3 }}>{body}</Typography>
              <Button component={Link} href={href} variant="outlined" sx={{ borderRadius: 2, borderColor: tokens.line, color: tokens.ink, fontWeight: 700, "&:hover": { borderColor: tokens.petrol, bgcolor: "transparent" } }}>
                {label} <Box component="span" sx={{ color: tokens.petrol, ml: 0.75 }}>→</Box>
              </Button>
            </Box>
            {image && (
              <Box component={Link} href={href} sx={{ display: "block", border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, overflow: "hidden", bgcolor: tokens.win }}>
                <Image src={image.src} alt={image.alt} width={image.w} height={image.h} sizes="(max-width: 1200px) 100vw, 1200px" style={{ width: "100%", height: "auto", display: "block" }} />
              </Box>
            )}
          </Box>
        </Reveal>
      </Container>
    </Box>
  )
}

function Metodo({ deep }: { deep: CasoDeep }) {
  if (!deep.metodo) return null
  const { title, intro, reglas } = deep.metodo
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 34 }, color: tokens.ink, mb: 1.5 }}>{title}</Typography>
          {intro && <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 620, mb: { xs: 4, md: 6 } }}>{intro}</Typography>}
        </Reveal>
        {/* Todas las reglas en una sola fila en escritorio: con 4, la de 3 columnas dejaba una huérfana debajo. */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "1fr 1fr", md: `repeat(${Math.min(reglas.length, 4)}, 1fr)` }, gap: { xs: 3.5, md: 4 } }}>
          {reglas.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <Box sx={{ borderTop: `2px solid ${tokens.petrol}`, pt: 2.5 }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, mb: 1 }}>{`0${i + 1}`}</Typography>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 20, fontWeight: 600, color: tokens.ink, mb: 1 }}>{r.title}</Typography>
                <Typography variant="body1" sx={{ color: tokens.body }}>{r.body}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

/* ------------------------------------------- versión corta (resto casos) --- */

function RetoSolucion({ c }: { c: Caso }) {
  const t = T[useLocale()]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1fr 1fr" }, gap: { xs: 5, md: 8 } }}>
          <Reveal>
            <Box>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, mb: 1.5 }}>{t.reto}</Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.ink }}>{c.reto}</Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, mb: 1.5 }}>{t.solucion}</Typography>
              <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.ink }}>{c.solucion}</Typography>
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function Detalle({ c }: { c: Caso }) {
  const t = T[useLocale()]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 13 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 30, md: 46 }, lineHeight: 1.06, color: tokens.ink, mb: { xs: 4, md: 7 }, maxWidth: 700 }}>
            {t.queHice}
          </Typography>
        </Reveal>
        <Box sx={{ mb: { xs: 6, md: 9 }, borderBottom: `1px solid ${tokens.line}` }}>
          {(c.didDetail ?? c.did.map((d) => ({ title: d, text: "" }))).map((d, i) => (
            <Reveal key={d.title} delay={Math.min(i, 3) * 0.05}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "44px 1fr", md: d.text ? "84px 0.9fr 1.3fr" : "84px 1fr" },
                  gap: { xs: 1.5, md: 4 },
                  alignItems: "start",
                  py: { xs: 3, md: 4.5 },
                  borderTop: `1px solid ${tokens.line}`,
                }}
              >
                <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 24, md: 38 }, fontWeight: 600, color: tokens.petrol, lineHeight: 1 }}>{`0${i + 1}`}</Typography>
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: d.text ? fonts.serif : fonts.sans,
                    fontSize: { xs: d.text ? 21 : 16.5, md: d.text ? 26 : 19 },
                    fontWeight: d.text ? 600 : 400,
                    color: tokens.ink,
                    lineHeight: 1.22,
                    gridColumn: { xs: "2", md: "auto" },
                  }}
                >
                  {d.title}
                </Typography>
                {d.text && (
                  <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 17.5 }, color: tokens.body, gridColumn: { xs: "2", md: "auto" } }}>{d.text}</Typography>
                )}
              </Box>
            </Reveal>
          ))}
        </Box>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 22, md: 28 }, color: tokens.ink, mb: 3 }}>{t.resultados}</Typography>
          <Stack spacing={2.5} sx={{ mb: { xs: 5, md: 7 } }}>
            {c.metrics.map((m) => (
              <Box key={m.label}>
                <Typography sx={{ fontFamily: fonts.serif, fontSize: 38, fontWeight: 600, color: tokens.petrol, lineHeight: 1 }}>{m.value ?? t.datoReal}</Typography>
                <Typography variant="body2" sx={{ color: tokens.ink, fontWeight: 600, mt: 0.5 }}>{m.label}</Typography>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>{m.note}</Typography>
              </Box>
            ))}
          </Stack>
          {c.metrics.some((m) => !m.value) && (
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>
              {t.confirma(c.client)}
            </Typography>
          )}
        </Reveal>
      </Container>
    </Box>
  )
}

// Cierre del caso. Cada proyecto enlaza al servicio que de verdad demuestra:
// un caso de automatización no puede terminar vendiendo el pack de ecommerce.
// Prioridad: CTA propio del caso, y si no, el servicio de su categoría.
type Cta = { title: string; body: string; label: string; href: string }
const CTA_POR_SERVICIO: Record<Caso["service"], Cta> = {
  crecimiento: {
    title: "Esto es el pack Crecimiento en acción.",
    body: "Más tráfico que compra y más visitas que convierten, sobre tu propia plataforma.",
    label: "Ver el pack Crecimiento",
    href: "/servicios/crecimiento-ecommerce",
  },
  // Los casos de SEO no son tiendas (peritaje, estudios, climatización...), así
  // que no pueden cerrar vendiendo el pack de ecommerce.
  seo: {
    title: "Esto es posicionamiento que trae clientes.",
    body: "Visibilidad en Google y en los buscadores de IA para la gente que ya está buscando lo que haces.",
    label: "Ver la auditoría SEO y GEO",
    href: "/servicios/auditoria-seo-geo",
  },
  automatizacion: {
    title: "Tu operativa, en sistemas que se ejecutan solos.",
    body: "n8n orquestando el trabajo repetitivo que hoy le come el día a tu equipo.",
    label: "Ver automatizaciones",
    href: "/servicios/automatizaciones",
  },
  amedida: {
    title: "Cuando el stack estándar no llega.",
    body: "Plataformas propias construidas de cero, de la idea a producción.",
    label: "Ver aplicaciones a medida",
    href: "/servicios/a-medida",
  },
}

const CTA_POR_SERVICIO_CA: Record<Caso["service"], Cta> = {
  crecimiento: {
    title: "Això és el pack Creixement en acció.",
    body: "Més trànsit que compra i més visites que converteixen, sobre la teva pròpia plataforma.",
    label: "Veure el pack Creixement",
    href: "/servicios/crecimiento-ecommerce",
  },
  seo: {
    title: "Això és posicionament que porta clients.",
    body: "Visibilitat a Google i als cercadors d'IA per a la gent que ja busca el que fas.",
    label: "Veure l'auditoria SEO i GEO",
    href: "/servicios/auditoria-seo-geo",
  },
  automatizacion: {
    title: "La teva operativa, en sistemes que s'executen sols.",
    body: "n8n orquestrant la feina repetitiva que avui es menja el dia del teu equip.",
    label: "Veure automatitzacions",
    href: "/servicios/automatizaciones",
  },
  amedida: {
    title: "Quan l'stack estàndard no arriba.",
    body: "Plataformes pròpies construïdes des de zero, de la idea a producció.",
    label: "Veure aplicacions a mida",
    href: "/servicios/a-medida",
  },
}

function CrossLinks({ c, deep }: { c: Caso; deep?: CasoDeep }) {
  const locale = useLocale()
  const base = (locale === "ca" ? CTA_POR_SERVICIO_CA : CTA_POR_SERVICIO)[c.service]
  const href = deep?.cta?.href ?? base.href
  const title = deep?.cta?.title ?? base.title
  const body = deep?.cta?.body ?? base.body
  const label = deep?.cta?.label ?? base.label
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container sx={{ textAlign: "center", maxWidth: 700 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 }, color: tokens.ink, mb: 2 }}>
            {title}
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, mb: 4 }}>
            {body}
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "center" }}>
            <Button component={Link} href={href} variant="outlined" sx={{ borderRadius: 2, borderColor: tokens.line, color: tokens.ink, fontWeight: 700, "&:hover": { borderColor: tokens.petrol, bgcolor: "transparent" } }}>
              {label} <Box component="span" sx={{ color: tokens.petrol, ml: 0.75 }}>↗</Box>
            </Button>
            <Button component={Link} href="/casos-de-exito" sx={{ color: tokens.ink, fontWeight: 700, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
              {T[locale].masCasos}
            </Button>
          </Stack>
        </Reveal>
      </Container>
    </Box>
  )
}

export default function CasoDetalleMui({ caso }: { caso: Caso }) {
  const locale = useLocale()
  const deep = getCasoDeep(caso.slug, locale)
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: T[locale].crumb, href: "/casos-de-exito" }, { label: caso.client }]} />
      <Hero c={caso} deep={deep} />
      {deep ? (
        <>
          <KpiBands deep={deep} />
          <Evidencia deep={deep} />
          <Contexto deep={deep} />
          <QueHice deep={deep} />
          <Relacionado deep={deep} />
          <Verificado deep={deep} />
          <Tecnico deep={deep} />
          <Hallazgos deep={deep} />
          <Metodo deep={deep} />
          <StackSection items={caso.stack} />
        </>
      ) : (
        <>
          <RetoSolucion c={caso} />
          <Detalle c={caso} />
          <StackSection items={caso.stack} />
        </>
      )}
      <CrossLinks c={caso} deep={deep} />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
