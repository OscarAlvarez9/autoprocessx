"use client"

import { useEffect, useRef, useState } from "react"
import Link from "@/components/LocaleLink"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { siPrestashop, siShopify, siWoocommerce, siWordpress } from "simple-icons"
import { tokens, fonts } from "@/lib/mui/theme"
import { SiteHeader, SiteFooter, Crumbs, useReducedMotionSafe } from "@/components/mui/shared"
import FeaturedCases from "@/components/mui/FeaturedCases"
import { FOUNDER_PHOTO } from "@/components/mui/FounderPhoto"
import { quote } from "@/lib/commerce/pricing/engine"
import { normalizeDomain } from "@/lib/commerce/validation"
import type { QuoteResult } from "@/lib/commerce/types"
import {
  auditoriaSeo,
  CATALOG_TIERS,
  CATALOG_TIER_LABELS,
  MAX_LANGUAGES,
  PLATFORMS,
  PLATFORM_LABELS,
  type AuditConfig,
  type CatalogTier,
  type Platform,
} from "@/lib/commerce/services/auditoria-seo"
import { auditIndex, type IndexChapter } from "@/lib/commerce/services/auditoria-seo-indice"

// Configurador de la auditoría, concepto "índice en directo": mientras el
// cliente responde, a la derecha se escribe el índice real de SU auditoría y
// debajo un ticket con el precio. Ve lo que va a recibir antes de pagar.
//
// Una decisión por pantalla, progreso visible y clicable, volver atrás sin
// perder respuestas (también al recargar: sessionStorage) y precio sin email.
//
// OJO: el precio de aquí es orientativo y sale del mismo motor que usará el
// servidor, que valida y recalcula antes de cobrar. La tarifa sigue en
// borrador y el pago está desactivado (auditoriaSeo.purchase.checkoutEnabled).

const L = "es" as const
const BUTTER = "#FFEFB3"
const STORAGE_KEY = "seoscar-configurador-auditoria-v1"
const RS = auditoriaSeo.ruleSet
const BASE = RS.base.amount ?? 0

const eur = (cents: number) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents % 100 ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(cents / 100)

const STEPS = [
  { nav: "Plataforma", title: "¿En qué plataformas está tu tienda?", sub: "Marca todas las que entren: la tienda y, si lo tienes aparte, el blog o la web corporativa." },
  { nav: "Catálogo", title: "¿Cuántos productos tienes?", sub: "Fichas publicadas, sin contar variantes de talla o color." },
  { nav: "Idiomas", title: "¿En cuántos idiomas vendes?", sub: "Cada idioma o país con su propia versión de la tienda cuenta como uno." },
  { nav: "Precio", title: "", sub: "" },
] as const

// Lo que el motor dice de cada tramo y suplemento, para avisar antes de elegir.
const tierRule = RS.volume.find((v) => v.id === "catalogo")
const tierHint = (t: CatalogTier) => {
  const tier = tierRule?.tiers.find((x) => x.id === t)
  if (!tier) return ""
  if (tier.requiresQuote || tier.amount === null) return "Te lo presupuesto a mano"
  return tier.amount === 0 ? "Entra en el precio base" : `+ ${eur(tier.amount)}`
}
const supplementHint = (id: "plataformas" | "idiomas", one: string, many: string) => {
  const s = RS.supplements.find((x) => x.id === id)
  if (!s) return ""
  if (s.amountPerUnit === null) return `${one} entra en el precio base. ${many}, te lo presupuesto a mano.`
  return `${one} entra en el precio base. Cada una más: ${eur(s.amountPerUnit)}.`
}

interface Saved {
  step: number
  maxStep: number
  platforms: Platform[]
  catalogTier: CatalogTier | null
  languages: number
  domain: string
}

function readSaved(): Saved | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const s = JSON.parse(raw) as Partial<Saved>
    const platforms = Array.isArray(s.platforms) ? s.platforms.filter((p): p is Platform => (PLATFORMS as readonly string[]).includes(p as string)) : []
    const catalogTier = (CATALOG_TIERS as readonly string[]).includes(s.catalogTier as string) ? (s.catalogTier as CatalogTier) : null
    const languages = Number.isInteger(s.languages) ? Math.min(MAX_LANGUAGES, Math.max(1, s.languages as number)) : 1
    // No se puede volver a un paso cuyo requisito ya no se cumple.
    const reachable = platforms.length === 0 ? 0 : catalogTier === null ? 1 : 3
    const maxStep = Math.min(reachable, Number.isInteger(s.maxStep) ? (s.maxStep as number) : 0)
    const step = Math.min(maxStep, Number.isInteger(s.step) ? (s.step as number) : 0)
    return { step, maxStep, platforms, catalogTier, languages, domain: typeof s.domain === "string" ? s.domain.slice(0, 253) : "" }
  } catch {
    return null
  }
}

export default function AuditConfigurator() {
  const [step, setStepRaw] = useState(0)
  const [maxStep, setMaxStep] = useState(0)
  const [platforms, setPlatforms] = useState<Platform[]>([])
  const [catalogTier, setCatalogTier] = useState<CatalogTier | null>(null)
  const [languages, setLanguages] = useState(1)
  const [domain, setDomain] = useState("")
  const [domainTouched, setDomainTouched] = useState(false)
  const [payNote, setPayNote] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [restored, setRestored] = useState(false)
  const questionRef = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotionSafe()

  // Recuperar respuestas tras montar (no en el render: evita desajustes de hidratación).
  useEffect(() => {
    const s = readSaved()
    if (s) {
      setStepRaw(s.step)
      setMaxStep(s.maxStep)
      setPlatforms(s.platforms)
      setCatalogTier(s.catalogTier)
      setLanguages(s.languages)
      setDomain(s.domain)
    }
    setRestored(true)
  }, [])

  useEffect(() => {
    if (!restored) return
    try {
      const data: Saved = { step, maxStep, platforms, catalogTier, languages, domain }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      /* modo privado o almacenamiento lleno: el configurador sigue funcionando */
    }
  }, [restored, step, maxStep, platforms, catalogTier, languages, domain])

  const goTo = (n: number) => {
    setStepRaw(n)
    setMaxStep((m) => Math.max(m, n))
    setSheetOpen(false)
    // Llevar el foco a la nueva pregunta (teclado y lector de pantalla).
    // Si la pregunta ha quedado por encima de la pantalla, subir hasta ella.
    requestAnimationFrame(() => {
      const el = questionRef.current
      if (!el) return
      el.focus({ preventScroll: true })
      const top = el.getBoundingClientRect().top
      if (top < 80) window.scrollBy({ top: top - 140, behavior: reduce ? "auto" : "smooth" })
    })
  }

  const togglePlatform = (p: Platform) => {
    setPlatforms((cur) => {
      const next = cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]
      if (next.length === 0) setMaxStep(0)
      return next
    })
  }

  const config: AuditConfig = {
    domain: normalizeDomain(domain) ?? "",
    platforms: [...platforms].sort(),
    catalogTier: catalogTier ?? "estandar",
    languages,
    extras: [],
  }
  // allowDraft: solo para enseñar el precio orientativo en la vista previa.
  const result: QuoteResult | null = platforms.length > 0 ? quote(auditoriaSeo, config, { allowDraft: true }) : null
  const index = auditIndex({ platforms, catalogTier, languages })
  const domainOk = normalizeDomain(domain) !== null
  const final = step === 3

  const quoteFactors: string[] = []
  if (catalogTier && tierHint(catalogTier) === "Te lo presupuesto a mano") quoteFactors.push(`Catálogo: ${CATALOG_TIER_LABELS[catalogTier][L].toLowerCase()}`)
  if (platforms.length > 1) quoteFactors.push(`${platforms.length} plataformas`)
  if (languages > 1) quoteFactors.push(`${languages} idiomas o mercados`)

  const enter = reduce ? { opacity: 0 } : { opacity: 0, x: 28 }
  const leave = reduce ? { opacity: 0 } : { opacity: 0, x: -28 }

  const doc = (
    <AuditDocument
      index={index}
      domain={normalizeDomain(domain)}
      platforms={platforms}
      catalogTier={catalogTier}
      languages={languages}
      result={result}
      final={final}
    />
  )

  return (
    <Box sx={{ bgcolor: tokens.paper, minHeight: "100dvh", display: "flex", flexDirection: "column", pb: { xs: final ? 0 : "76px", md: 0 } }}>
      <SiteHeader />
      <Box component="main" sx={{ flex: 1 }}>
        {/* configurador: pregunta a la izquierda, documento en un campo pino a la derecha */}
        <Box component="section" sx={{ position: "relative", overflow: "hidden", pt: { xs: 3, md: 5 }, pb: { xs: 6, md: 12 } }}>
          <Container sx={{ position: "relative" }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.08fr) minmax(0, 1fr)" }, columnGap: { md: 8 }, alignItems: "stretch" }}>
              {/* columna de la pregunta */}
              <Box sx={{ minWidth: 0, pb: { md: 4 } }}>
                <Box sx={{ mx: { xs: -2, sm: -3 } }}>
                  <Crumbs items={[{ label: "Auditoría SEO y GEO", href: "/servicios/auditoria-seo-geo" }, { label: "Configurador" }]} />
                </Box>
                <Typography component="h1" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 34, sm: 44, md: 56 }, lineHeight: 1.02, letterSpacing: "-0.03em", mt: { xs: 1.5, md: 2.5 }, mb: 1.5, maxWidth: 560 }}>
                  Tu auditoría, con precio al momento.
                </Typography>
                <Typography sx={{ color: tokens.body, fontSize: { xs: 16, md: 18 }, maxWidth: 520, mb: { xs: 3.5, md: 5 } }}>
                  Tres preguntas, sin dejar el email. <Box component="span" sx={{ display: { xs: "none", md: "inline" } }}>A la derecha se escribe lo que vas a recibir y lo que cuesta.</Box><Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>Abajo ves lo que vas a recibir y lo que cuesta.</Box>
                </Typography>

                <ProgressNav step={step} maxStep={maxStep} onGo={goTo} />

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={step} initial={enter} animate={{ opacity: 1, x: 0 }} exit={leave} transition={{ duration: reduce ? 0.12 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
                    {!final && (
                      <>
                        <Typography ref={questionRef} tabIndex={-1} component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 26, md: 34 }, lineHeight: 1.1, letterSpacing: "-0.02em", mb: 1, outline: "none" }}>
                          {STEPS[step].title}
                        </Typography>
                        <Typography sx={{ color: tokens.body, fontSize: { xs: 15, md: 16 }, mb: { xs: 2.5, md: 3.5 }, maxWidth: 520 }}>{STEPS[step].sub}</Typography>
                      </>
                    )}

                    {step === 0 && (
                      <>
                        <Box role="group" aria-label="Plataformas" sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: "repeat(2, minmax(0,1fr))" }, gap: 1.25 }}>
                          {PLATFORMS.map((p) => (
                            <Choice key={p} multi selected={platforms.includes(p)} onClick={() => togglePlatform(p)} glyph={<PlatformLogo p={p} />}>
                              {PLATFORM_LABELS[p][L]}
                            </Choice>
                          ))}
                        </Box>
                        <Hint>{supplementHint("plataformas", "Una plataforma", "Con más de una")}</Hint>
                        <NextButton disabled={platforms.length === 0} onClick={() => goTo(1)}>Siguiente</NextButton>
                      </>
                    )}

                    {step === 1 && (
                      <Box role="radiogroup" aria-label="Tamaño del catálogo" sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", sm: "repeat(2, minmax(0,1fr))" }, gap: 1.25 }}>
                        {CATALOG_TIERS.map((t, i) => (
                          <Choice
                            key={t}
                            selected={catalogTier === t}
                            onClick={() => {
                              setCatalogTier(t)
                              goTo(2)
                            }}
                            glyph={<CatalogGlyph level={i} />}
                            note={tierHint(t)}
                          >
                            {CATALOG_TIER_LABELS[t][L]}
                          </Choice>
                        ))}
                      </Box>
                    )}

                    {step === 2 && (
                      <>
                        <Stack direction="row" sx={{ alignItems: "center", gap: { xs: 2, sm: 3 } }}>
                          <StepperBtn label="Un idioma menos" disabled={languages <= 1} onClick={() => setLanguages((n) => Math.max(1, n - 1))}>−</StepperBtn>
                          <Box sx={{ minWidth: 120, textAlign: "center" }}>
                            <Typography aria-live="polite" sx={{ fontFamily: fonts.serif, fontSize: { xs: 64, md: 80 }, fontWeight: 600, color: tokens.ink, lineHeight: 1, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                              {languages}
                            </Typography>
                            <Typography sx={{ fontSize: 15, color: tokens.body, mt: 0.5 }}>{languages === 1 ? "idioma o mercado" : "idiomas o mercados"}</Typography>
                          </Box>
                          <StepperBtn label="Un idioma más" disabled={languages >= MAX_LANGUAGES} onClick={() => setLanguages((n) => Math.min(MAX_LANGUAGES, n + 1))}>+</StepperBtn>
                        </Stack>
                        <Hint>{supplementHint("idiomas", "Un idioma", "A partir de dos")}</Hint>
                        <NextButton onClick={() => goTo(3)}>Ver mi precio</NextButton>
                      </>
                    )}

                    {final && result && (
                      <Box>
                        <Typography ref={questionRef} tabIndex={-1} component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 26, md: 34 }, lineHeight: 1.1, letterSpacing: "-0.02em", mb: 1.5, outline: "none" }}>
                          {result.kind === "priced" ? "Tu auditoría, lista para reservar." : "Esta auditoría la presupuesto yo."}
                        </Typography>
                        <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1, mb: 3 }}>
                          <Recap onClick={() => goTo(0)}>{platforms.map((p) => PLATFORM_LABELS[p][L]).join(" + ")}</Recap>
                          {catalogTier && <Recap onClick={() => goTo(1)}>{CATALOG_TIER_LABELS[catalogTier][L]}</Recap>}
                          <Recap onClick={() => goTo(2)}>{languages === 1 ? "1 idioma" : `${languages} idiomas`}</Recap>
                        </Stack>

                        {/* en móvil el documento con el precio va aquí, antes de pagar */}
                        <Box sx={{ display: { xs: "block", md: "none" }, mb: 3, mx: { xs: -1 } }}>
                          <Box sx={{ bgcolor: tokens.cobalt, borderRadius: 3, p: 1.25 }}>{doc}</Box>
                        </Box>

                        {result.kind === "priced" && (
                          <>
                            <Typography component="label" htmlFor="cfg-domain" sx={{ display: "block", fontWeight: 700, color: tokens.ink, mb: 0.75, fontSize: 16 }}>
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
                              aria-describedby={domainTouched && !domainOk ? "cfg-domain-err" : undefined}
                              sx={{ width: "100%", height: 56, px: 2, fontSize: 17, fontFamily: "inherit", color: tokens.ink, bgcolor: tokens.win, border: `1.5px solid ${domainTouched && !domainOk ? tokens.red : tokens.line}`, borderRadius: 2, outline: "none", "&:focus": { borderColor: tokens.cobalt } }}
                            />
                            {domainTouched && !domainOk && (
                              <Typography id="cfg-domain-err" sx={{ fontSize: 14, color: tokens.red, mt: 0.75 }}>Escribe el dominio de la tienda, por ejemplo tutienda.com</Typography>
                            )}
                            <Button variant="contained" color="primary" aria-disabled onClick={() => setPayNote(true)} sx={{ mt: 2.5, minHeight: 58, fontSize: 17, width: "100%" }}>
                              Reservar por {eur(result.total)}
                            </Button>
                            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "center", gap: 0.75, mt: 1.25 }}>
                              <LockIcon />
                              <Typography sx={{ fontSize: 14, color: tokens.muted }}>Pago con tarjeta a través de Stripe. No guardo los datos de tu tarjeta.</Typography>
                            </Stack>
                            {payNote && (
                              <Typography role="status" sx={{ mt: 1.5, fontSize: 14, color: tokens.ink, bgcolor: tokens.surface, borderRadius: 2, px: 1.5, py: 1.25, textAlign: "center" }}>
                                Vista previa: el pago online se activará cuando apruebe la tarifa.
                              </Typography>
                            )}
                          </>
                        )}

                        {result.kind === "manual" && (
                          <>
                            <Typography sx={{ color: tokens.body, fontSize: 16, mb: 1.5, maxWidth: 520 }}>
                              Parto de {eur(BASE)} + IVA con catálogo estándar, una plataforma y un idioma. Tu tienda tiene más alcance y prefiero verla antes de darte un precio cerrado:
                            </Typography>
                            <Box component="ul" sx={{ pl: 2.5, m: 0, mb: 3, color: tokens.ink, fontSize: 16, listStyle: "disc", "& li": { mb: 0.5 } }}>
                              {quoteFactors.map((f) => (
                                <li key={f}>{f}</li>
                              ))}
                            </Box>
                            <Button component={Link} href="/diagnostico" variant="contained" color="primary" sx={{ minHeight: 56, fontSize: 16, width: { xs: "100%", sm: "auto" } }}>
                              Reserva tu diagnóstico
                            </Button>
                          </>
                        )}

                        {result.kind === "invalid" && <Typography sx={{ color: tokens.red }}>{result.issues.map((i) => i.message[L]).join(" ")}</Typography>}
                      </Box>
                    )}
                  </motion.div>
                </AnimatePresence>

                <Typography sx={{ mt: 4, fontSize: 13, color: tokens.muted }}>Vista previa interna. Tarifa en borrador.</Typography>
              </Box>

              {/* columna del documento (escritorio): campo pino hasta el borde */}
              <Box
                sx={{
                  display: { xs: "none", md: "block" },
                  position: "relative",
                  minWidth: 0,
                  pl: 5,
                  "&::before": { content: '""', position: "absolute", top: -40, bottom: -96, left: 0, right: "-100vw", bgcolor: tokens.cobalt },
                }}
              >
                <Box sx={{ position: "sticky", top: 82, pt: 1, pb: 2 }}>{doc}</Box>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* barra fija en móvil con el precio y el índice */}
        {!final && (
          <MobileDocBar
            count={index.length}
            result={result}
            open={sheetOpen}
            onToggle={() => setSheetOpen((o) => !o)}
            reduce={reduce}
          >
            {doc}
          </MobileDocBar>
        )}

        <VideoSection />
        <FeaturedCases title="Tiendas en las que ya he trabajado." slugs={["marea-es", "farmacia-garcia-del-cerro", "totfinestra"]} />
      </Box>
      <SiteFooter />
    </Box>
  )
}

/* ---------- documento que se escribe en directo ---------- */

function AuditDocument({
  index,
  domain,
  platforms,
  catalogTier,
  languages,
  result,
  final,
}: {
  index: IndexChapter[]
  domain: string | null
  platforms: Platform[]
  catalogTier: CatalogTier | null
  languages: number
  result: QuoteResult | null
  final: boolean
}) {
  const reduce = useReducedMotionSafe()
  const meta = [
    platforms.length ? platforms.map((p) => PLATFORM_LABELS[p][L]).join(" + ") : null,
    catalogTier ? CATALOG_TIER_LABELS[catalogTier][L] : null,
    platforms.length ? (languages === 1 ? "1 idioma" : `${languages} idiomas`) : null,
  ].filter(Boolean)

  return (
    <Box component="article" aria-label="Índice de tu auditoría" sx={{ bgcolor: tokens.win, borderRadius: 2.5, overflow: "hidden", color: tokens.ink }}>
      <Box sx={{ px: { xs: 2.25, md: 3.5 }, pt: { xs: 2.5, md: 3.25 }, pb: 2 }}>
        <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 26 }, fontWeight: 600, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
          Auditoría SEO y GEO
        </Typography>
        <Typography sx={{ fontSize: 16, fontWeight: 600, mt: 0.5, color: domain ? tokens.cobalt : tokens.muted, overflowWrap: "anywhere" }}>{domain ?? "tutienda.com"}</Typography>
        <Typography sx={{ fontSize: 14, color: tokens.body, mt: 0.75, minHeight: 21 }}>{meta.length ? meta.join(" · ") : "Responde y se va escribiendo."}</Typography>
      </Box>

      <Box component="ol" sx={{ listStyle: "none", m: 0, px: { xs: 2.25, md: 3.5 }, pb: 2, display: "grid", gap: { xs: 1.25, md: 1.1 }, counterReset: "cap" }}>
        <AnimatePresence initial={false}>
          {index.map((c) => (
            <motion.li
              key={c.id}
              layout={!reduce}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{ counterIncrement: "cap", display: "grid", gridTemplateColumns: "28px minmax(0, 1fr)", columnGap: 8 }}
            >
              <Box component="span" aria-hidden sx={{ fontFamily: fonts.serif, fontSize: 16, fontWeight: 600, color: tokens.cobalt, lineHeight: 1.35, "&::before": { content: "counter(cap)" } }} />
              <Box sx={{ minWidth: 0 }}>
                <Typography component="span" sx={{ display: "block", fontSize: 15.5, fontWeight: 700, lineHeight: 1.35 }}>
                  {c.title[L]}
                  {c.reason && (
                    <Box component="span" sx={{ ml: 1, px: 0.75, py: "1px", borderRadius: 1, bgcolor: tokens.accentSoft, color: tokens.ink, fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap", verticalAlign: "1px" }}>
                      {c.reason[L]}
                    </Box>
                  )}
                </Typography>
                <Typography component="span" sx={{ display: "block", fontSize: 13.5, lineHeight: 1.45, color: tokens.muted }}>{c.detail[L]}</Typography>
              </Box>
            </motion.li>
          ))}
        </AnimatePresence>
      </Box>

      <Typography sx={{ px: { xs: 2.25, md: 3.5 }, pb: 2.25, fontSize: 14, color: tokens.body }}>
        Todo en un documento y una sesión de entrega en directo conmigo.
      </Typography>

      <PriceTicket result={result} final={final} />
    </Box>
  )
}

function PriceTicket({ result, final }: { result: QuoteResult | null; final: boolean }) {
  return (
    <Box sx={{ bgcolor: tokens.surface, px: { xs: 2.25, md: 3.5 }, py: { xs: 2, md: 2.5 } }} aria-live="polite">
      {!result || result.kind === "invalid" ? (
        <TicketLine label="Desde" value={eur(BASE)} note="+ IVA, con una plataforma, catálogo estándar y un idioma" />
      ) : result.kind === "manual" ? (
        <TicketLine label="Precio" value="A medida" note={`Parto de ${eur(BASE)} + IVA. Con lo que me cuentas, prefiero verla antes de cerrarlo.`} />
      ) : final ? (
        <Box sx={{ display: "grid", gap: 0.75 }}>
          {result.lines.map((l) => (
            <Row key={l.ruleId} label={l.label[L]} value={eur(l.amount)} />
          ))}
          <Row label="IVA (21 %)" value={eur(result.tax)} />
          <Box sx={{ pt: 1, mt: 0.25 }}>
            <Row label="Total" value={eur(result.total)} strong />
          </Box>
          <Typography sx={{ fontSize: 13.5, color: tokens.muted }}>Precio cerrado antes de empezar.</Typography>
        </Box>
      ) : (
        <TicketLine label="Precio cerrado" value={eur(result.subtotal)} note="+ IVA. Se ajusta en directo con cada respuesta." />
      )}
    </Box>
  )
}

function TicketLine({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Box>
      <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between", gap: 2 }}>
        <Typography sx={{ fontSize: 15, fontWeight: 600, color: tokens.body }}>{label}</Typography>
        <motion.span key={value} initial={{ opacity: 0.2 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <Typography component="span" sx={{ fontFamily: fonts.serif, fontSize: { xs: 30, md: 36 }, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1, color: tokens.ink, whiteSpace: "nowrap" }}>
            {value}
          </Typography>
        </motion.span>
      </Stack>
      <Typography sx={{ fontSize: 13.5, color: tokens.muted, mt: 0.75 }}>{note}</Typography>
    </Box>
  )
}

/* ---------- barra y hoja del documento en móvil ---------- */

function MobileDocBar({ count, result, open, onToggle, reduce, children }: { count: number; result: QuoteResult | null; open: boolean; onToggle: () => void; reduce: boolean; children: React.ReactNode }) {
  const price = !result || result.kind === "invalid" ? `Desde ${eur(BASE)}` : result.kind === "manual" ? "A medida" : eur(result.subtotal)
  return (
    <Box sx={{ display: { xs: "block", md: "none" } }}>
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            initial={reduce ? { opacity: 0 } : { y: "100%" }}
            animate={reduce ? { opacity: 1 } : { y: 0 }}
            exit={reduce ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1250 }}
          >
            <Box id="cfg-doc-sheet" sx={{ bgcolor: tokens.cobalt, px: 1.25, pt: 1.25, pb: "calc(84px + env(safe-area-inset-bottom))", maxHeight: "86dvh", overflowY: "auto", borderRadius: "16px 16px 0 0" }}>
              {children}
            </Box>
          </motion.div>
        )}
      </AnimatePresence>
      <Box sx={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1260, bgcolor: tokens.cobalt, color: BUTTER, px: 2, pt: 1.25, pb: "calc(10px + env(safe-area-inset-bottom))", display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography sx={{ fontSize: 13, color: tokens.onDarkMuted, lineHeight: 1.2 }}>Tu auditoría · {count} apartados</Typography>
          <Typography sx={{ fontFamily: fonts.serif, fontSize: 22, fontWeight: 600, color: BUTTER, lineHeight: 1.2 }}>
            {price} <Box component="span" sx={{ fontFamily: fonts.sans, fontSize: 13, fontWeight: 500, color: tokens.onDarkMuted }}>+ IVA</Box>
          </Typography>
        </Box>
        <Box
          component="button"
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls="cfg-doc-sheet"
          sx={{ font: "inherit", cursor: "pointer", minHeight: 48, px: 2, borderRadius: 2, border: "none", bgcolor: tokens.accentSoft, color: tokens.ink, fontSize: 15, fontWeight: 700, flexShrink: 0, "&:active": { transform: "scale(.97)" } }}
        >
          {open ? "Cerrar" : "Ver índice"}
        </Box>
      </Box>
    </Box>
  )
}

/* ---------- vídeo y confianza ---------- */

// Vídeo de presentación. Cuando esté grabado: pon la ruta en src (y un póster)
// y se pinta un <video> con controles, sin autoplay ni sonido automático y
// con preload="none" para no pesar en la carga. Mientras src sea null se ve
// el hueco reservado con la misma proporción, así el diseño no salta.
const VIDEO: { src: string | null; poster: string | null } = { src: null, poster: null }

const GARANTIAS = [
  "Precio cerrado que sabes antes de empezar.",
  "Sin bolsa de horas ni ampliaciones a mitad.",
  "Sin permanencia: el documento es tuyo, lo apliques conmigo o por tu cuenta.",
  "Sesión de entrega en directo para resolver dudas.",
]

function VideoSection() {
  return (
    <Box component="section" sx={{ bgcolor: tokens.surface, py: { xs: 8, md: 14 } }}>
      <Container>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "minmax(0,1.35fr) minmax(0,1fr)" }, gap: { xs: 4, md: 8 }, alignItems: "center" }}>
          <VideoSlot />
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 30, md: 42 }, lineHeight: 1.05, letterSpacing: "-0.02em", mb: 2.5 }}>
              La hago yo, de principio a fin.
            </Typography>
            <Stack direction="row" sx={{ gap: 1.75, alignItems: "center", mb: 2.5 }}>
              <Box sx={{ position: "relative", width: 72, height: 72, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                <Image src={FOUNDER_PHOTO} alt="Óscar Álvarez" fill sizes="72px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, color: tokens.ink, fontSize: 17 }}>Óscar Álvarez</Typography>
                <Typography sx={{ fontSize: 15, color: tokens.body }}>Consultor SEO de ecommerce</Typography>
              </Box>
            </Stack>
            <Typography sx={{ color: tokens.ink, fontSize: 17, lineHeight: 1.6, mb: 2.5 }}>
              Trabajo solo: hablas siempre conmigo, y la auditoría te la explico en directo.
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.25, mb: 2 }}>
              {GARANTIAS.map((g) => (
                <Box component="li" key={g} sx={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr)", gap: 1.5, fontSize: 16, color: tokens.ink, lineHeight: 1.5 }}>
                  <Box component="span" aria-hidden sx={{ width: 8, height: 8, mt: "8px", borderRadius: "50%", bgcolor: tokens.cobalt }} />
                  {g}
                </Box>
              ))}
            </Box>
            <Box component={Link} href="/sobre-nosotros" sx={{ display: "inline-flex", alignItems: "center", minHeight: 44, fontSize: 16, fontWeight: 700, color: tokens.cobalt, textDecoration: "underline", textUnderlineOffset: 4 }}>
              Quién hay detrás
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

function VideoSlot() {
  if (VIDEO.src) {
    return (
      <Box sx={{ borderRadius: 3, overflow: "hidden", aspectRatio: "16 / 9", bgcolor: tokens.ink }}>
        <video src={VIDEO.src} poster={VIDEO.poster ?? undefined} controls preload="none" playsInline style={{ width: "100%", height: "100%", display: "block", objectFit: "cover" }} />
      </Box>
    )
  }
  return (
    <Box
      role="img"
      aria-label="Espacio reservado para el vídeo de presentación de la auditoría"
      sx={{ position: "relative", aspectRatio: "16 / 9", borderRadius: 3, overflow: "hidden", bgcolor: tokens.cobalt, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, color: BUTTER, textAlign: "center", px: 3 }}
    >
      <Box sx={{ width: { xs: 64, md: 84 }, height: { xs: 64, md: 84 }, borderRadius: "50%", bgcolor: tokens.accentSoft, display: "grid", placeItems: "center" }}>
        <svg width="26" height="28" viewBox="0 0 22 24" aria-hidden>
          <path d="M2 2.5v19a1 1 0 0 0 1.5.86l16-9.5a1 1 0 0 0 0-1.72l-16-9.5A1 1 0 0 0 2 2.5Z" fill={tokens.cobalt} />
        </svg>
      </Box>
      <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 19, md: 24 }, fontWeight: 600, color: BUTTER, lineHeight: 1.2, maxWidth: 420 }}>
        Te enseño cómo es una auditoría por dentro
      </Typography>
      <Typography sx={{ fontSize: 14, color: tokens.onDarkMuted }}>Aquí irá el vídeo de presentación</Typography>
    </Box>
  )
}

/* ---------- piezas pequeñas ---------- */

function ProgressNav({ step, maxStep, onGo }: { step: number; maxStep: number; onGo: (n: number) => void }) {
  return (
    <Box component="nav" aria-label="Progreso del configurador" sx={{ mb: { xs: 3, md: 4 } }}>
      <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: 0.75 }}>
        {STEPS.map((s, i) => {
          const reachable = i <= maxStep && i !== step
          const done = i < step || (i <= maxStep && i !== step)
          return (
            <Box component="li" key={s.nav} sx={{ minWidth: 0 }}>
              <Box
                component="button"
                type="button"
                disabled={!reachable}
                aria-current={i === step ? "step" : undefined}
                onClick={() => onGo(i)}
                sx={{ font: "inherit", width: "100%", textAlign: "left", bgcolor: "transparent", border: "none", p: 0, pt: 0.5, pb: 1, cursor: reachable ? "pointer" : "default", color: i === step ? tokens.ink : done ? tokens.body : tokens.muted, minHeight: 44 }}
              >
                <Box aria-hidden sx={{ height: 5, borderRadius: 3, mb: 1, bgcolor: i === step ? tokens.cobalt : done ? "rgba(1,62,55,.45)" : tokens.lineSoft, transition: "background-color .25s" }} />
                <Box component="span" sx={{ display: "block", fontSize: { xs: 13, sm: 14 }, fontWeight: i === step ? 700 : 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...(reachable ? { textDecoration: "underline", textDecorationColor: tokens.line, textUnderlineOffset: 3 } : {}) }}>
                  {s.nav}
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}

function Choice({ selected, onClick, multi, glyph, note, children }: { selected: boolean; onClick: () => void; multi?: boolean; glyph?: React.ReactNode; note?: string; children: React.ReactNode }) {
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
        minHeight: 68,
        px: 2,
        py: 1.5,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        gap: 1.75,
        color: selected ? BUTTER : tokens.ink,
        bgcolor: selected ? tokens.cobalt : tokens.win,
        border: "none",
        transition: "background-color .18s, color .18s, transform .12s",
        "&:hover": { bgcolor: selected ? tokens.cobaltD : tokens.surface },
        "&:active": { transform: "scale(.985)" },
        "&:focus-visible": { outline: `2px solid ${tokens.cobalt}`, outlineOffset: 2 },
        "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:active": { transform: "none" } },
      }}
    >
      {glyph && (
        <Box component="span" aria-hidden sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: 1.5, bgcolor: selected ? tokens.win : tokens.paper, display: "grid", placeItems: "center" }}>
          {glyph}
        </Box>
      )}
      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
        <Box component="span" sx={{ display: "block", fontSize: 17, fontWeight: 700, lineHeight: 1.25 }}>{children}</Box>
        {note && <Box component="span" sx={{ display: "block", fontSize: 14, mt: 0.25, color: selected ? tokens.onDarkMuted : tokens.muted }}>{note}</Box>}
      </Box>
      <Box component="span" aria-hidden sx={{ flexShrink: 0, width: 22, height: 22, borderRadius: multi ? 1 : "50%", bgcolor: selected ? tokens.accentSoft : "transparent", border: selected ? "none" : `1.5px solid ${tokens.line}`, color: tokens.ink, fontSize: 14, fontWeight: 800, display: "grid", placeItems: "center" }}>
        {selected ? "✓" : ""}
      </Box>
    </Box>
  )
}

function PlatformLogo({ p }: { p: Platform }) {
  const icon = p === "shopify" ? siShopify : p === "woocommerce" ? siWoocommerce : p === "prestashop" ? siPrestashop : p === "wordpress" ? siWordpress : null
  if (!icon) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" fill="none" stroke={tokens.cobalt} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
      <path d={icon.path} fill={`#${icon.hex}`} />
    </svg>
  )
}

// Tamaño del catálogo dibujado: más fichas cuanto más grande.
function CatalogGlyph({ level }: { level: number }) {
  const n = [1, 2, 3, 5][level] ?? 1
  const size = 24
  const gap = n > 3 ? 1.5 : 2
  const cell = (size - gap * (n - 1)) / n
  const cells = []
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) cells.push(<rect key={`${r}-${c}`} x={c * (cell + gap)} y={r * (cell + gap)} width={cell} height={cell} rx={Math.min(2, cell / 4)} fill={tokens.cobalt} />)
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      {cells}
    </svg>
  )
}

function Hint({ children }: { children: React.ReactNode }) {
  if (!children) return null
  return <Typography sx={{ fontSize: 14.5, color: tokens.body, mt: 2 }}>{children}</Typography>
}

function NextButton({ disabled, onClick, children }: { disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Button variant="contained" color="primary" disabled={disabled} onClick={onClick} sx={{ mt: { xs: 3, md: 3.5 }, minHeight: 54, fontSize: 16, px: 4, width: { xs: "100%", sm: "auto" } }}>
      {children}
    </Button>
  )
}

function LockIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
      <rect x="1" y="6" width="10" height="7.5" rx="1.5" fill="none" stroke={tokens.muted} strokeWidth="1.4" />
      <path d="M3.5 6V4.2a2.5 2.5 0 0 1 5 0V6" fill="none" stroke={tokens.muted} strokeWidth="1.4" />
    </svg>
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
      sx={{ font: "inherit", cursor: disabled ? "default" : "pointer", width: 60, height: 60, borderRadius: "50%", fontSize: 28, fontWeight: 500, color: disabled ? tokens.muted : BUTTER, bgcolor: disabled ? tokens.surface : tokens.cobalt, border: "none", transition: "transform .12s", "&:active:not(:disabled)": { transform: "scale(.94)" }, "&:focus-visible": { outline: `2px solid ${tokens.cobalt}`, outlineOffset: 3 } }}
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
      sx={{ font: "inherit", cursor: "pointer", minHeight: 44, px: 1.75, borderRadius: 99, fontSize: 14.5, fontWeight: 600, color: tokens.ink, bgcolor: tokens.surface, border: "none", "&:hover": { bgcolor: tokens.lineSoft } }}
    >
      {children} <Box component="span" sx={{ color: tokens.cobalt, ml: 0.5, textDecoration: "underline", textUnderlineOffset: 3 }}>cambiar</Box>
    </Box>
  )
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <Stack direction="row" sx={{ justifyContent: "space-between", gap: 2, alignItems: "baseline" }}>
      <Typography sx={{ color: strong ? tokens.ink : tokens.body, fontSize: strong ? 16 : 14.5, fontWeight: strong ? 700 : 400, minWidth: 0 }}>{label}</Typography>
      <Typography sx={{ color: tokens.ink, fontSize: strong ? 30 : 15, fontWeight: strong ? 600 : 600, fontFamily: strong ? fonts.serif : undefined, letterSpacing: strong ? "-0.02em" : 0, whiteSpace: "nowrap" }}>{value}</Typography>
    </Stack>
  )
}
