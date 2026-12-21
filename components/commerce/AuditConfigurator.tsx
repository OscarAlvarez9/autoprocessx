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
import { SiteHeader, SiteFooter, Blueprint, Crumbs } from "@/components/mui/shared"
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
        <Box component="section" sx={{ position: "relative", overflow: "hidden", pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 } }}>
          <Blueprint />
          <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ mx: { xs: -2, sm: -3 } }}>
              <Crumbs items={[{ label: "Auditoría SEO y GEO", href: "/servicios/auditoria-seo-geo" }, { label: "Configurador" }]} />
            </Box>

            <Box role="note" sx={{ mt: 2, mb: 3, px: 2, py: 1.25, borderRadius: 2, border: `1px dashed ${tokens.line}`, bgcolor: tokens.surface }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, lineHeight: 1.5 }}>
                Vista previa interna · tarifa en borrador · el pago online aún no está activo
              </Typography>
            </Box>

            <Paper elevation={2} sx={{ p: { xs: 2.5, sm: 3.5, md: 5 }, borderRadius: 3, border: `1px solid ${tokens.lineSoft}` }}>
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

              <Typography component="h1" sx={{ fontFamily: fonts.serif, fontWeight: 600, color: tokens.ink, fontSize: { xs: 26, md: 34 }, lineHeight: 1.15, mb: 1 }}>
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

                      <Stack direction={{ xs: "column", sm: "row" }} sx={{ gap: 1.5, mt: 3, alignItems: { sm: "center" } }}>
                        <Button variant="contained" color="primary" disabled sx={{ borderRadius: 2, minHeight: 48, width: { xs: "100%", sm: "auto" } }}>
                          Pagar {eur(result.total)} y reservar
                        </Button>
                        <Typography sx={{ fontSize: 13, color: tokens.muted }}>El pago online se activará cuando apruebe la tarifa.</Typography>
                      </Stack>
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
          </Container>
        </Box>
      </Box>
      <SiteFooter />
    </Box>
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
