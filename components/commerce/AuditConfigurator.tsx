"use client"

import { useState } from "react"
import Link from "@/components/LocaleLink"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Paper from "@mui/material/Paper"
import Button from "@mui/material/Button"
import { tokens, fonts } from "@/lib/mui/theme"
import Image from "next/image"
import { SiteHeader, SiteFooter, Blueprint, Crumbs } from "@/components/mui/shared"
import FeaturedCases from "@/components/mui/FeaturedCases"
import { FOUNDER_PHOTO } from "@/components/mui/FounderPhoto"
import { quote } from "@/lib/commerce/pricing/engine"
import { normalizeDomain } from "@/lib/commerce/validation"
import {
  auditoriaSeo,
  AUDIT_AREAS,
  CATALOG_TIERS,
  CATALOG_TIER_LABELS,
  MAX_LANGUAGES,
  PLATFORMS,
  PLATFORM_LABELS,
  type AuditConfig,
  type CatalogTier,
  type Platform,
} from "@/lib/commerce/services/auditoria-seo"

// Fase 2 de SEOscar Commerce: configurador guiado de la auditoría.
// Una decisión por pantalla, progreso visible, volver atrás sin perder
// respuestas y precio visible sin pedir email.
//
// OJO: el precio que se ve aquí es orientativo y sale del mismo motor que
// usará el servidor. En la fase 3 el servidor valida y recalcula; el
// navegador nunca decide el importe que se cobra. La tarifa sigue en borrador
// y el pago está desactivado (auditoriaSeo.purchase.checkoutEnabled = false).

const L = "es" as const
const TOTAL = 4

const eur = (cents: number) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(cents / 100)

const STEPS = [
  { title: "¿En qué plataformas está tu tienda?", sub: "Marca todas las que entren en la auditoría: la tienda y, si lo tienes aparte, el blog o la web corporativa." },
  { title: "¿Cuántos productos tiene tu catálogo?", sub: "Cuenta las fichas publicadas, sin variantes de talla o color." },
  { title: "¿En cuántos idiomas o mercados vendes?", sub: "Cada idioma o país con su propia versión de la tienda cuenta como uno." },
  { title: "Tu auditoría", sub: "Esto es lo que incluye y lo que cuesta con lo que me has contado." },
]

export default function AuditConfigurator() {
  const [step, setStep] = useState(0)
  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [catalogTier, setCatalogTier] = useState<CatalogTier | null>(null)
  const [languages, setLanguages] = useState(1)
  const [domain, setDomain] = useState("")
  const [domainTouched, setDomainTouched] = useState(false)
  const [payNote, setPayNote] = useState(false)

  const togglePlatform = (p: Platform) =>
    setPlatforms((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]))

  const canNext = step === 0 ? platforms.length > 0 : step === 1 ? catalogTier !== null : true

  const config: AuditConfig = {
    domain: normalizeDomain(domain) ?? "",
    platforms: [...platforms].sort(),
    catalogTier: catalogTier ?? "estandar",
    languages,
    extras: [],
  }
  // allowDraft: solo para enseñar el precio orientativo en la vista previa.
  const result = step === 3 ? quote(auditoriaSeo, config, { allowDraft: true }) : null
  const domainOk = normalizeDomain(domain) !== null

  // Qué hace que esta configuración necesite presupuesto a medida.
  const quoteFactors: string[] = []
  if (catalogTier && catalogTier !== "estandar") quoteFactors.push(`Catálogo: ${CATALOG_TIER_LABELS[catalogTier][L].toLowerCase()}`)
  if (platforms.length > 1) quoteFactors.push(`${platforms.length} plataformas`)
  if (languages > 1) quoteFactors.push(`${languages} idiomas o mercados`)

  return (
    <Box sx={{ bgcolor: tokens.paper, minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <SiteHeader />
      <Box component="main" sx={{ flex: 1 }}>
        <Box component="section" sx={{ position: "relative", overflow: "hidden", pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
          <Blueprint />
          <Container sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ mx: { xs: -2, sm: -3 } }}>
              <Crumbs items={[{ label: "Auditoría SEO y GEO", href: "/servicios/auditoria-seo-geo" }, { label: "Configurador" }]} />
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.2fr) minmax(0, 1fr)" }, gap: { xs: 4, md: 6 }, alignItems: "start", mt: { xs: 2, md: 3 } }}>
            {/* columna principal: titular + configurador */}
            <Box sx={{ minWidth: 0 }}>
              <Typography component="h1" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 32, md: 46 }, lineHeight: 1.08, letterSpacing: "-0.01em", mb: 1.5 }}>
                Configura tu auditoría y ve el precio al momento.
              </Typography>
              <Typography sx={{ color: tokens.body, fontSize: { xs: 16, md: 18 }, mb: { xs: 3, md: 4 }, maxWidth: 560 }}>
                Tres preguntas y sin dejar el email. Si tu tienda encaja en la tarifa estándar, la reservas aquí mismo; si no, te la presupuesto a mano.
              </Typography>

              {/* en móvil el vídeo va antes del configurador; en escritorio, en la columna derecha */}
              <Box sx={{ display: { xs: "block", md: "none" }, mb: 3 }}>
                <VideoSlot />
              </Box>

            <Paper elevation={2} sx={{ p: { xs: 2.5, sm: 3.5, md: 4.5 }, borderRadius: 3, border: `1px solid ${tokens.lineSoft}` }}>
              {/* progreso */}
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 1.25 }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>
                  Paso {step + 1} de {TOTAL}
                </Typography>
                {step > 0 && (
                  <Box
                    component="button"
                    type="button"
                    onClick={() => setStep(step - 1)}
                    sx={{ font: "inherit", cursor: "pointer", bgcolor: "transparent", border: "none", px: 1, py: 1.25, my: -1.25, mr: -1, fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, "&:hover": { color: tokens.ink } }}
                  >
                    ← Volver
                  </Box>
                )}
              </Stack>
              <Box aria-hidden sx={{ height: 4, borderRadius: 2, bgcolor: tokens.lineSoft, mb: { xs: 3, md: 4 }, overflow: "hidden" }}>
                <Box sx={{ height: "100%", width: `${((step + 1) / TOTAL) * 100}%`, bgcolor: tokens.cobalt, transition: "width .3s ease", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }} />
              </Box>

              <Typography component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 24, md: 30 }, lineHeight: 1.15, mb: 1 }}>
                {STEPS[step].title}
              </Typography>
              <Typography sx={{ color: tokens.body, fontSize: { xs: 15, md: 16 }, mb: { xs: 3, md: 4 } }}>{STEPS[step].sub}</Typography>

              {step === 0 && (
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                  {PLATFORMS.map((p) => (
                    <Choice key={p} selected={platforms.includes(p)} onClick={() => togglePlatform(p)} multi>
                      {PLATFORM_LABELS[p][L]}
                    </Choice>
                  ))}
                </Box>
              )}

              {step === 1 && (
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25 }}>
                  {CATALOG_TIERS.map((t) => (
                    <Choice
                      key={t}
                      selected={catalogTier === t}
                      onClick={() => {
                        setCatalogTier(t)
                        setStep(2)
                      }}
                    >
                      {CATALOG_TIER_LABELS[t][L]}
                    </Choice>
                  ))}
                </Box>
              )}

              {step === 2 && (
                <Stack direction="row" sx={{ alignItems: "center", gap: 2 }}>
                  <StepperBtn label="Un idioma menos" disabled={languages <= 1} onClick={() => setLanguages((n) => Math.max(1, n - 1))}>−</StepperBtn>
                  <Box sx={{ minWidth: 120, textAlign: "center" }}>
                    <Typography sx={{ fontFamily: fonts.serif, fontSize: 44, fontWeight: 600, color: tokens.ink, lineHeight: 1 }} aria-live="polite">
                      {languages}
                    </Typography>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, mt: 0.5 }}>
                      {languages === 1 ? "idioma o mercado" : "idiomas o mercados"}
                    </Typography>
                  </Box>
                  <StepperBtn label="Un idioma más" disabled={languages >= MAX_LANGUAGES} onClick={() => setLanguages((n) => Math.min(MAX_LANGUAGES, n + 1))}>+</StepperBtn>
                </Stack>
              )}

              {step === 3 && result && (
                <Box>
                  {/* lo que has elegido, clicable para cambiarlo */}
                  <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}>
                    <Recap onClick={() => setStep(0)}>{platforms.map((p) => PLATFORM_LABELS[p][L]).join(" + ")}</Recap>
                    {catalogTier && <Recap onClick={() => setStep(1)}>{CATALOG_TIER_LABELS[catalogTier][L]}</Recap>}
                    <Recap onClick={() => setStep(2)}>{languages === 1 ? "1 idioma" : `${languages} idiomas`}</Recap>
                  </Stack>

                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, mb: 1 }}>Incluye siempre</Typography>
                  <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mb: 3, display: "grid", gap: 0.75 }}>
                    {AUDIT_AREAS.map((a) => (
                      <Box component="li" key={a.id} sx={{ display: "flex", gap: 1.25, color: tokens.body, fontSize: 15 }}>
                        <Box component="span" aria-hidden sx={{ color: tokens.green, fontWeight: 700 }}>✓</Box>
                        {a.label[L]}
                      </Box>
                    ))}
                  </Box>

                  {result.kind === "priced" && (
                    <>
                      <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2, display: "grid", gap: 1 }}>
                        {result.lines.map((l) => (
                          <Row key={l.ruleId} label={l.label[L]} value={eur(l.amount)} />
                        ))}
                        <Row label="IVA (21 %)" value={eur(result.tax)} muted />
                        <Box sx={{ borderTop: `1px solid ${tokens.lineSoft}`, pt: 1.5, mt: 0.5 }}>
                          <Row label="Total" value={eur(result.total)} strong />
                        </Box>
                        <Typography sx={{ fontSize: 13, color: tokens.muted }}>
                          {eur(result.subtotal)} + IVA. Precio cerrado antes de empezar.
                        </Typography>
                      </Box>

                      <Box sx={{ mt: 3 }}>
                        <Typography component="label" htmlFor="cfg-domain" sx={{ display: "block", fontWeight: 600, color: tokens.ink, mb: 0.75 }}>
                          ¿Qué web audito?
                        </Typography>
                        <Box
                          component="input"
                          id="cfg-domain"
                          inputMode="url"
                          autoComplete="url"
                          placeholder="tutienda.com"
                          value={domain}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDomain(e.target.value)}
                          onBlur={() => setDomainTouched(true)}
                          aria-invalid={domainTouched && !domainOk}
                          sx={{ width: "100%", height: 48, px: 1.75, fontSize: 16, fontFamily: "inherit", color: tokens.ink, bgcolor: tokens.win, border: `1px solid ${domainTouched && !domainOk ? tokens.red : tokens.line}`, borderRadius: 2, outline: "none", "&:focus": { borderColor: tokens.cobalt } }}
                        />
                        {domainTouched && !domainOk && (
                          <Typography sx={{ fontSize: 13, color: tokens.red, mt: 0.75 }}>Escribe el dominio de la tienda, por ejemplo tutienda.com</Typography>
                        )}
                      </Box>

                      <Button
                        variant="contained"
                        color="primary"
                        aria-disabled
                        onClick={() => setPayNote(true)}
                        sx={{ mt: 3, borderRadius: 2, minHeight: 52, fontSize: 16, width: "100%" }}
                      >
                        Pagar {eur(result.total)} y reservar
                      </Button>
                      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "center", gap: 0.75, mt: 1.25 }}>
                        <LockIcon />
                        <Typography sx={{ fontSize: 13, color: tokens.muted }}>Pago con tarjeta a través de Stripe. No guardo los datos de tu tarjeta.</Typography>
                      </Stack>
                      {payNote && (
                        <Typography role="status" sx={{ mt: 1.5, fontSize: 13, color: tokens.ink, bgcolor: tokens.surface, borderRadius: 2, px: 1.5, py: 1, textAlign: "center" }}>
                          Vista previa: el pago online se activará cuando apruebe la tarifa.
                        </Typography>
                      )}
                    </>
                  )}

                  {result.kind === "manual" && (
                    <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2 }}>
                      <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 26 }, fontWeight: 600, color: tokens.ink, mb: 1 }}>
                        Esta auditoría la presupuesto a mano
                      </Typography>
                      <Typography sx={{ color: tokens.body, mb: 1.5 }}>
                        Parto de {eur(auditoriaSeo.ruleSet.base.amount ?? 0)} + IVA para catálogo estándar, una plataforma y un idioma. Tu tienda tiene más alcance y prefiero mirarla antes de darte un precio cerrado:
                      </Typography>
                      <Box component="ul" sx={{ pl: 2.5, m: 0, mb: 3, color: tokens.body, listStyle: "disc", "& li": { mb: 0.5 } }}>
                        {quoteFactors.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </Box>
                      <Button component={Link} href="/diagnostico" variant="contained" color="primary" sx={{ borderRadius: 2, minHeight: 48, width: { xs: "100%", sm: "auto" } }}>
                        Reserva tu diagnóstico <Box component="span" sx={{ ml: 0.75 }}>↗</Box>
                      </Button>
                    </Box>
                  )}

                  {result.kind === "invalid" && (
                    <Typography sx={{ color: tokens.red }}>{result.issues.map((i) => i.message[L]).join(" ")}</Typography>
                  )}
                </Box>
              )}

              {(step === 0 || step === 2) && (
                <Button
                  variant="contained"
                  color="primary"
                  disabled={!canNext}
                  onClick={() => setStep(step + 1)}
                  sx={{ mt: { xs: 3, md: 4 }, borderRadius: 2, minHeight: 48, width: { xs: "100%", sm: "auto" } }}
                >
                  {step === 2 ? "Ver mi precio" : "Siguiente"}
                </Button>
              )}
            </Paper>
              <Typography sx={{ mt: 1.5, fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>
                Vista previa interna · tarifa en borrador
              </Typography>
            </Box>

            {/* columna de confianza */}
            <Box component="aside" sx={{ minWidth: 0, display: "grid", gap: 2.5, position: { md: "sticky" }, top: { md: 96 } }}>
              <Box sx={{ display: { xs: "none", md: "block" } }}>
                <VideoSlot />
              </Box>
              <FounderCard />
              <Guarantees />
            </Box>
            </Box>
          </Container>
        </Box>

        {/* qué recibes: los cuatro entregables que ya publica la página de la auditoría */}
        <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
          <Container>
            <Typography component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 28, md: 40 }, lineHeight: 1.1, mb: { xs: 4, md: 5 }, maxWidth: 640 }}>
              Qué te llevas con la auditoría.
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" }, gap: 2 }}>
              {ENTREGABLES.map((e) => (
                <Box key={e.n} sx={{ p: 2.5, borderRadius: 3, bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}` }}>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.cobalt, mb: 1.5 }}>{e.n}</Typography>
                  <Typography component="h3" sx={{ fontWeight: 700, color: tokens.ink, fontSize: 17, mb: 0.75 }}>{e.t}</Typography>
                  <Typography sx={{ color: tokens.body, fontSize: 15, lineHeight: 1.55 }}>{e.d}</Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <FeaturedCases title="Tiendas en las que ya he trabajado." slugs={["marea-es", "farmacia-garcia-del-cerro", "totfinestra"]} />
      </Box>
      <SiteFooter />
    </Box>
  )
}

// Vídeo de presentación. Cuando esté grabado: pon la ruta en src (y un póster)
// y se pinta un <video> con controles, sin autoplay ni sonido automático y
// con preload="none" para no pesar en la carga. Mientras src sea null se ve
// el hueco reservado con la misma proporción, así el diseño no salta.
const VIDEO: { src: string | null; poster: string | null } = { src: null, poster: null }

function VideoSlot() {
  if (VIDEO.src) {
    return (
      <Box sx={{ borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.lineSoft}`, aspectRatio: "16 / 9", bgcolor: tokens.ink }}>
        <video src={VIDEO.src} poster={VIDEO.poster ?? undefined} controls preload="none" playsInline style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }} />
      </Box>
    )
  }
  return (
    <Box
      role="img"
      aria-label="Espacio reservado para el vídeo de presentación de la auditoría"
      sx={{
        position: "relative",
        aspectRatio: "16 / 9",
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: tokens.cobalt,
        backgroundImage: `linear-gradient(rgba(255,239,179,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,239,179,.06) 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.5,
        color: "#FFEFB3",
        textAlign: "center",
        px: 3,
      }}
    >
      <Box sx={{ width: 64, height: 64, borderRadius: "50%", bgcolor: tokens.accentSoft, display: "grid", placeItems: "center", boxShadow: "0 8px 24px rgba(0,0,0,.25)" }}>
        <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden><path d="M2 2.5v19a1 1 0 0 0 1.5.86l16-9.5a1 1 0 0 0 0-1.72l-16-9.5A1 1 0 0 0 2 2.5Z" fill="#013E37" /></svg>
      </Box>
      <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 18, md: 20 }, fontWeight: 600, color: "#FFEFB3", lineHeight: 1.2 }}>
        Te enseño cómo es una auditoría por dentro
      </Typography>
      <Typography sx={{ position: "absolute", left: 14, bottom: 10, fontFamily: fonts.mono, fontSize: 11, color: tokens.onDarkMuted }}>
        hueco del vídeo · 16:9
      </Typography>
    </Box>
  )
}

function FounderCard() {
  return (
    <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: tokens.win, border: `1px solid ${tokens.lineSoft}` }}>
      <Stack direction="row" sx={{ gap: 1.75, alignItems: "center", mb: 1.5 }}>
        <Box sx={{ position: "relative", width: 56, height: 56, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: `1px solid ${tokens.line}` }}>
          <Image src={FOUNDER_PHOTO} alt="Óscar Álvarez" fill sizes="56px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 700, color: tokens.ink, fontSize: 16 }}>Óscar Álvarez</Typography>
          <Typography sx={{ fontSize: 13, color: tokens.muted }}>Consultor SEO de ecommerce</Typography>
        </Box>
      </Stack>
      <Typography sx={{ color: tokens.body, fontSize: 15, lineHeight: 1.6 }}>
        La auditoría la hago yo de principio a fin y te la explico en directo. Trabajo solo: hablas siempre conmigo.
      </Typography>
      <Box component={Link} href="/sobre-nosotros" sx={{ display: "inline-flex", alignItems: "center", minHeight: 44, mb: -1, fontSize: 14, fontWeight: 600, color: tokens.ink, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.cobalt } }}>
        Quién hay detrás ↗
      </Box>
    </Box>
  )
}

const GARANTIAS = [
  "Precio cerrado que sabes antes de empezar",
  "Sin bolsa de horas ni ampliaciones a mitad",
  "Sin permanencia: el documento es tuyo, lo apliques conmigo o por tu cuenta",
  "Sesión de entrega en directo para resolver dudas",
]

function Guarantees() {
  return (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 2.5, borderRadius: 3, border: `1px solid ${tokens.lineSoft}`, display: "grid", gap: 1.25 }}>
      {GARANTIAS.map((g) => (
        <Box component="li" key={g} sx={{ display: "flex", gap: 1.25, fontSize: 15, color: tokens.body, lineHeight: 1.5 }}>
          <Box component="span" aria-hidden sx={{ flexShrink: 0, mt: "2px", width: 20, height: 20, borderRadius: "50%", bgcolor: "rgba(15,138,94,.12)", color: tokens.green, fontSize: 12, fontWeight: 800, display: "grid", placeItems: "center" }}>✓</Box>
          {g}
        </Box>
      ))}
    </Box>
  )
}

const ENTREGABLES = [
  { n: "01", t: "El documento completo", d: "Todo lo encontrado en las cuatro áreas, explicado en claro y con ejemplos de tu propia tienda. Nada de volcados de herramienta." },
  { n: "02", t: "Plan priorizado por impacto", d: "Cada mejora ordenada por lo que aporta a la venta, no por lo fácil que es. Sabes por dónde empezar y por qué." },
  { n: "03", t: "Revisión de diseño accionable", d: "Recomendaciones concretas de jerarquía, fricción y confianza, listas para pasar a quien toque tu tienda." },
  { n: "04", t: "Sesión de entrega", d: "Te lo explico en directo y resuelvo dudas, para que el documento no se quede en un PDF sin abrir." },
]

function LockIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
      <rect x="1" y="6" width="10" height="7.5" rx="1.5" fill="none" stroke={tokens.muted} strokeWidth="1.4" />
      <path d="M3.5 6V4.2a2.5 2.5 0 0 1 5 0V6" fill="none" stroke={tokens.muted} strokeWidth="1.4" />
    </svg>
  )
}

function Choice({ selected, onClick, multi, children }: { selected: boolean; onClick: () => void; multi?: boolean; children: React.ReactNode }) {
  return (
    <Box
      component="button"
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      sx={{
        font: "inherit",
        cursor: "pointer",
        textAlign: "left",
        minHeight: 56,
        px: 2,
        py: 1.5,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        fontSize: 16,
        fontWeight: 600,
        color: tokens.ink,
        bgcolor: selected ? "rgba(1,62,55,.06)" : tokens.win,
        border: `1.5px solid ${selected ? tokens.cobalt : tokens.line}`,
        transition: "border-color .15s, background-color .15s",
        "&:hover": { borderColor: tokens.cobalt },
        "&:focus-visible": { outline: `2px solid ${tokens.cobalt}`, outlineOffset: 2 },
      }}
    >
      <Box
        component="span"
        aria-hidden
        sx={{
          flexShrink: 0,
          width: 20,
          height: 20,
          borderRadius: multi ? 1 : "50%",
          border: `1.5px solid ${selected ? tokens.cobalt : tokens.line}`,
          bgcolor: selected ? tokens.cobalt : "transparent",
          color: "#FFEFB3",
          fontSize: 13,
          lineHeight: "17px",
          textAlign: "center",
        }}
      >
        {selected ? "✓" : ""}
      </Box>
      {children}
    </Box>
  )
}

function StepperBtn({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      sx={{ font: "inherit", cursor: disabled ? "default" : "pointer", width: 52, height: 52, borderRadius: "50%", fontSize: 24, color: tokens.ink, bgcolor: tokens.win, border: `1.5px solid ${tokens.line}`, opacity: disabled ? 0.4 : 1, "&:hover:not(:disabled)": { borderColor: tokens.cobalt } }}
    >
      {children}
    </Box>
  )
}

function Recap({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{ font: "inherit", cursor: "pointer", minHeight: 36, px: 1.5, borderRadius: 99, fontSize: 13, color: tokens.ink, bgcolor: tokens.surface, border: `1px solid ${tokens.lineSoft}`, "&:hover": { borderColor: tokens.cobalt } }}
    >
      {children} <Box component="span" sx={{ color: tokens.muted, ml: 0.5 }}>cambiar</Box>
    </Box>
  )
}

function Row({ label, value, muted, strong }: { label: string; value: string; muted?: boolean; strong?: boolean }) {
  return (
    <Stack direction="row" sx={{ justifyContent: "space-between", gap: 2, alignItems: "baseline" }}>
      <Typography sx={{ color: muted ? tokens.muted : tokens.body, fontSize: strong ? 17 : 15, fontWeight: strong ? 700 : 400 }}>{label}</Typography>
      <Typography sx={{ color: tokens.ink, fontSize: strong ? 22 : 15, fontWeight: strong ? 700 : 600, fontFamily: strong ? fonts.serif : undefined, whiteSpace: "nowrap" }}>{value}</Typography>
    </Stack>
  )
}
