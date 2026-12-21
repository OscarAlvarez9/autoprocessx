"use client"

import Link from "@/components/LocaleLink"
import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Accordion from "@mui/material/Accordion"
import AccordionSummary from "@mui/material/AccordionSummary"
import AccordionDetails from "@mui/material/AccordionDetails"
import { tokens, fonts } from "@/lib/mui/theme"
import { SiteHeader, SiteFooter, DiagnosticoCTA, ServiceHero, StatementBand, Reveal, ArtifactWindow, Crumbs } from "@/components/mui/shared"
import BrandCaseCard from "@/components/mui/BrandCaseCard"
import { EsNoMark } from "@/components/mui/landingGlyphs"
import { N8nFlow } from "@/components/mui/artifacts"
import { RankClimb, FunnelLeakFix } from "@/components/mui/growthArtifacts"
import { getCase, casePhoto, caseVertical } from "@/lib/casesEcom"
import QuickAnswers from "@/components/mui/QuickAnswers"
import { RESPUESTAS } from "@/lib/respuestas"

// Página comercial del servicio continuo (pack Crecimiento ecommerce).
// Servicio de crecimiento ecommerce: no es consultoría de recomendaciones,
// todo lo aplica SEOscar en la tienda. La auditoría es el producto puntual de
// entrada: aquí se vende el trabajo mes a mes, aplicado y medido. Las FAQs llegan por props
// desde page.tsx, que es quien pinta el FAQPage con el mismo texto.

export type CrecimientoFaq = { q: string; a: string }

const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } } as const

/* ---------- datos ---------- */

const CICLO: { palanca: string; tarea: string; estado: string; tono: "ok" | "medir" | "plan" }[] = [
  { palanca: "SEO", tarea: "Categorías con filtros que Google puede indexar", estado: "implementado", tono: "ok" },
  { palanca: "CRO", tarea: "Envío y devoluciones visibles en la ficha", estado: "midiendo", tono: "medir" },
  { palanca: "Catálogo", tarea: "Alta de productos desde la hoja del proveedor", estado: "en el plan", tono: "plan" },
]

const PALANCAS: { n: string; t: string; intro: string; items: string[]; art: React.ReactNode }[] = [
  {
    n: "01",
    t: "SEO ecommerce",
    intro: "Que las búsquedas con intención de compra lleguen a tus categorías y fichas, no a las de tu competencia.",
    items: [
      "Ordeno la arquitectura de categorías y filtros: decido qué se indexa y qué no, y lo dejo configurado.",
      "Reescribo títulos y textos de las fichas y añado datos estructurados de producto y enlazado interno.",
      "Corrijo el SEO técnico de la tienda: indexación, duplicados, canonicals y velocidad.",
      "Preparo la tienda para los buscadores de IA (ChatGPT, Perplexity, AI Overviews) sobre la misma base.",
    ],
    art: <RankClimb />,
  },
  {
    n: "02",
    t: "CRO y optimización de ventas",
    intro: "Que más visitas terminen la compra. Primero dejo bien la medición y después corrijo donde se pierde la venta.",
    items: [
      "Monto una medición fiable: GA4, eventos de compra y un embudo que cuadra con los pedidos reales.",
      "Localizo las fricciones de ficha, carrito y checkout con datos y grabaciones de sesión.",
      "Cambio la tienda para quitar esas fricciones y mido el efecto.",
      "Lanzo tests A/B cuando el tráfico da para medir con rigor; si no da, aplico el cambio y comparo antes y después.",
    ],
    art: <FunnelLeakFix />,
  },
  {
    n: "03",
    t: "Automatización de catálogo y procesos",
    intro: "Solo cuando hace falta: si lo que frena las ventas es el trabajo manual, lo automatizo yo.",
    items: [
      "Monto el alta y la actualización de productos desde la hoja del proveedor.",
      "Sincronizo fotos, stock, atributos y filtros sin copiar y pegar.",
      "Construyo los flujos en n8n con simulación previa y copia del estado anterior antes de escribir.",
      "Dejo informes y avisos que llegan solos en lugar de montarse a mano.",
    ],
    art: (
      <ArtifactWindow tag="n8n · catálogo y procesos" ratio="16 / 10">
        <N8nFlow />
      </ArtifactWindow>
    ),
  },
]

const ENTREGABLES = [
  { n: "01", t: "Plan priorizado", d: "Una lista corta de acciones ordenada por impacto en ventas y esfuerzo. Sabes qué voy a aplicar este mes y por qué va antes que lo demás." },
  { n: "02", t: "Lo aplico yo", d: "Hago yo todos los cambios en tu tienda: tema, fichas, categorías, configuración, medición y automatizaciones. Tú solo los confirmas antes de publicar. No te dejo un documento para que lo ejecute otro." },
  { n: "03", t: "Medición antes y después", d: "Cada cambio sale con su punto de partida anotado y se lee después en GA4, Search Console y los pedidos. Lo que no mejora se revisa o se quita." },
  { n: "04", t: "Informe mensual", d: "Qué he hecho, qué ha pasado con los datos y qué toca el mes siguiente. En lenguaje de negocio, sin capturas de herramientas para rellenar." },
]

const NO_INCLUYE: [string, string][] = [
  ["Montar la tienda desde cero o migrarla de plataforma.", "Este servicio trabaja sobre la tienda que ya tienes, en Shopify o en WooCommerce."],
  ["El día a día de la tienda.", "Pedidos, atención al cliente, fotografía de producto y redes sociales siguen siendo cosa tuya o de tu equipo."],
  ["Resultados garantizados en una fecha.", "Te enseño cada mes qué he cambiado y qué ha pasado en tus datos. No prometo posiciones, tráfico ni facturación."],
]

/* ---------- artefacto del hero: un mes tipo ---------- */

function CicloMes() {
  const tono = {
    ok: { c: tokens.green, bg: `${tokens.green}14` },
    medir: { c: tokens.ink, bg: `${tokens.ink}0D` },
    plan: { c: tokens.muted, bg: "transparent" },
  }
  return (
    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.25, py: { xs: 0.5, md: 1.5 } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr) auto", gap: 1.5, px: 1, pb: 0.5 }}>
        {["palanca", "acción del mes", "estado"].map((h) => (
          <Typography key={h} sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 10.5 }, color: tokens.muted }}>{h}</Typography>
        ))}
      </Box>
      {CICLO.map((r) => (
        <Box key={r.palanca} sx={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr) auto", gap: 1.5, alignItems: "center", p: 1.25, borderRadius: 2, border: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.paper }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 11.5 }, fontWeight: 700, color: tokens.petrol }}>{r.palanca}</Typography>
          <Typography sx={{ fontSize: { xs: 12.5, md: 13.5 }, fontWeight: 600, color: tokens.ink, lineHeight: 1.3 }}>{r.tarea}</Typography>
          <Box sx={{ px: 1, py: 0.4, borderRadius: 999, border: `1px solid ${tono[r.tono].c}44`, bgcolor: tono[r.tono].bg }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 10.5 }, fontWeight: 700, color: tono[r.tono].c, whiteSpace: "nowrap" }}>{r.estado}</Typography>
          </Box>
        </Box>
      ))}
      <Box sx={{ mt: 0.5, p: 1.25, borderRadius: 2, border: `1px dashed ${tokens.line}` }}>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 11 }, color: tokens.muted }}>
          informe del mes · qué hice · qué cambió en los datos · qué toca después
        </Typography>
      </Box>
    </Box>
  )
}

/* ---------- secciones ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Crecimiento ecommerce: cada mes lo analizo, lo aplico en tu tienda y lo mido"
      sub="No es una consultoría que te deja recomendaciones. Cada mes analizo los datos de tu tienda en Shopify o WooCommerce, decido qué mover primero en SEO, conversión y catálogo, lo aplico yo en la tienda y mido el antes y el después. Sobre tu plataforma actual, sin migrar."
      specs={[
        ["para", "tiendas que ya facturan en Shopify o WooCommerce"],
        ["cada mes", "SEO ecommerce · CRO · automatización si hace falta"],
        ["entrego", "plan, cambios aplicados en tu tienda, medición e informe"],
        ["formato", "servicio continuo, sin permanencia"],
      ]}
      note="ejemplo ilustrativo de un mes, sin datos de cliente"
      artifact={
        <ArtifactWindow tag="ejemplo · un mes del pack" ratio="auto">
          <CicloMes />
        </ArtifactWindow>
      }
    />
  )
}

function ParaQuien() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2, maxWidth: 620 }}>
            Para quién es, y cuándo no encaja.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 620, mb: { xs: 5, md: 7 } }}>
            Es un servicio continuo y todo lo aplico yo. Si lo que buscas es una revisión puntual con un plan completo, lo tuyo es la{" "}
            <Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoría SEO y GEO de ecommerce</Box>.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.teal}44`, bgcolor: `${tokens.teal}0A`, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok />
                <Typography component="h3" sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.teal }}>es para ti si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                Tu tienda en Shopify o WooCommerce ya factura, tiene visitas y pedidos que medir, y quieres a alguien que analice los datos, decida qué tocar primero y lo implemente, no solo que te mande recomendaciones. También si cada mejora depende hoy de un proveedor distinto y nadie mide si ha servido.
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok={false} />
                <Typography component="h3" sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.muted }}>no encaja si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                La tienda todavía no vende y no hay datos con los que decidir; solo necesitas una revisión puntual; quieres resultados en dos semanas; o no puedes darme acceso a la tienda y a la analítica, ni hay nadie que apruebe cambios. Si es tu caso, te lo digo en el diagnóstico y no perdemos tiempo.
              </Typography>
            </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  )
}

function Incluye() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2, maxWidth: 640 }}>
            Qué aplico en tu tienda cada mes: tres palancas.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 620, mb: { xs: 6, md: 9 } }}>
            No se activan las tres a la vez por norma. Cada mes trabajo la que más ventas está frenando según tus datos, y el plan dice cuál es y por qué.
          </Typography>
        </Reveal>
        <Stack spacing={{ xs: 8, md: 11 }}>
          {PALANCAS.map((p, idx) => (
            <Box key={p.n}>
              <Reveal>
                <Stack direction="row" spacing={2.5} sx={{ alignItems: "baseline", mb: 2 }}>
                  <Typography aria-hidden sx={{ fontFamily: fonts.serif, fontSize: { xs: 40, md: 52 }, lineHeight: 1, color: `${tokens.petrol}66` }}>{p.n}</Typography>
                  <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 32 }, color: tokens.ink }}>{p.t}</Typography>
                </Stack>
              </Reveal>
              <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: idx % 2 === 0 ? "1.05fr 0.95fr" : "0.95fr 1.05fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
                <Box sx={{ order: { xs: 0, md: idx % 2 === 0 ? 0 : 1 } }}>
                  <Reveal>
                    <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.ink, mb: 2.5, maxWidth: 520 }}>{p.intro}</Typography>
                    <Stack component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
                      {p.items.map((it, i) => (
                        <Box component="li" key={it} sx={{ display: "grid", gridTemplateColumns: "18px minmax(0, 1fr)", gap: 1.25, py: 1.5, borderTop: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` }}>
                          <Box aria-hidden sx={{ width: 7, height: 7, mt: 1, borderRadius: 999, bgcolor: tokens.petrol }} />
                          <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body, maxWidth: 500 }}>{it}</Typography>
                        </Box>
                      ))}
                    </Stack>
                    {p.n === "03" && (
                      <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body, mt: 2, maxWidth: 500 }}>
                        Cuando el problema es el catálogo entero, el sistema completo está en{" "}
                        <Box component={Link} href="/servicios/automatizacion-gestion-productos" sx={linkSx}>automatización de la gestión de productos</Box>.
                      </Typography>
                    )}
                  </Reveal>
                </Box>
                <Reveal delay={0.08}>
                  <Box sx={{ minWidth: 0 }}>{p.art}</Box>
                </Reveal>
              </Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

function Entregables() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2, maxWidth: 600 }}>
            Qué te entrego cada mes.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 600, mb: { xs: 5, md: 8 } }}>
            Cuatro cosas, siempre las mismas, para que puedas comprobar qué se ha hecho con tu dinero.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: { xs: 4, md: 3 } }}>
          {ENTREGABLES.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <Box sx={{ position: "relative", pt: 3, borderTop: `2px solid ${tokens.line}` }}>
                <Box aria-hidden sx={{ position: "absolute", top: "-5px", left: 0, width: 8, height: 8, borderRadius: 999, bgcolor: tokens.petrol }} />
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, mb: 1 }}>{s.n}</Typography>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 20, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1 }}>{s.t}</Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body }}>{s.d}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

function ComoEmpieza() {
  const PASOS: { n: string; t: string; d: React.ReactNode }[] = [
    {
      n: "01",
      t: "Diagnóstico gratis",
      d: <>Me cuentas cómo está tu tienda en el <Box component={Link} href="/diagnostico" sx={linkSx}>diagnóstico</Box>, la miro y te digo dónde se te escapan más ventas. Sin compromiso.</>,
    },
    {
      n: "02",
      t: "Auditoría o directamente el pack",
      d: <>Si hace falta el mapa completo antes de tocar nada, empezamos por la <Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoría</Box>, que es un producto cerrado. Si el diagnóstico ya deja claro por dónde empezar, vamos directos al pack.</>,
    },
    {
      n: "03",
      t: "Primer mes",
      d: "Accesos, punto de partida anotado en GA4, Search Console y pedidos, y las primeras acciones del plan ya implementadas. A partir de ahí, el ciclo mensual.",
    },
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.surface }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 5, md: 8 }, maxWidth: 560 }}>
            Cómo empieza.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: { xs: 3, md: 3 } }}>
          {PASOS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06}>
              <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, height: "100%" }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.petrol, mb: 1 }}>{p.n}</Typography>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 20, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1 }}>{p.t}</Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body }}>{p.d}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

function NoIncluye() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 5 } }}>
            Qué no incluye.
          </Typography>
          <Stack>
            {NO_INCLUYE.map(([t, d], i) => (
              <Box key={t} sx={{ py: 2.5, borderTop: `1px solid ${tokens.lineSoft}`, ...(i === NO_INCLUYE.length - 1 ? { borderBottom: `1px solid ${tokens.lineSoft}` } : {}) }}>
                <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 680 }}>
                  <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>{t}</Box> {d}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Reveal>
      </Container>
    </Box>
  )
}

function Cifra({ value, label }: { value: string; label: string }) {
  return (
    <Box sx={{ pt: 1.5, borderTop: `1px solid ${tokens.line}` }}>
      <Typography sx={{ fontFamily: fonts.serif, fontSize: { xs: 28, md: 34 }, fontWeight: 600, color: tokens.ink, lineHeight: 1.1 }}>{value}</Typography>
      <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 12, sm: 11.5 }, color: tokens.muted, mt: 0.5 }}>{label}</Typography>
    </Box>
  )
}

function Prueba() {
  const marea = getCase("marea-es")
  const farmacia = getCase("farmacia-garcia-del-cerro")
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 5, md: 7 }, maxWidth: 600 }}>
            Trabajo publicado, con sus datos.
          </Typography>
        </Reveal>
        {marea && (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" }, gap: { xs: 4, md: 6 }, alignItems: "center", mb: { xs: 7, md: 9 } }}>
            <Reveal>
              <BrandCaseCard name={marea.client} vertical={caseVertical(marea)} href="/casos-de-exito/marea-es" photo={casePhoto(marea)} ratio="4 / 3" />
            </Reveal>
            <Reveal delay={0.08}>
              <Box>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 26 }, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1.5 }}>
                  marea.es: relojes y joyería en WooCommerce
                </Typography>
                <Typography variant="body1" sx={{ color: tokens.body, mb: 3, maxWidth: 560 }}>
                  El freno era operativo: el catálogo se llevaba a mano desde las hojas del proveedor y los filtros de la tienda no funcionaban. Monté el ciclo de vida del producto en n8n, pasé los atributos a globales para que los filtros funcionaran y saneé los slugs. Cada escritura masiva se simuló antes, con copia del estado anterior, y se verificó después.
                </Typography>
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 2.5, mb: 3 }}>
                  <Cifra value="2.293" label="referencias en el catálogo" />
                  <Cifra value="25" label="automatizaciones en n8n" />
                  <Cifra value="9.500" label="escrituras (aprox.), cero errores" />
                </Box>
                <Button component={Link} href="/casos-de-exito/marea-es" sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                  Ver el caso de marea.es <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
                </Button>
              </Box>
            </Reveal>
          </Box>
        )}
        {farmacia && (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" }, gap: { xs: 4, md: 6 }, alignItems: "center" }}>
            <Box sx={{ order: { xs: 1, md: 0 } }}>
              <Reveal>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 26 }, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1.5 }}>
                  Farmacia García del Cerro: parafarmacia en Shopify
                </Typography>
                <Typography variant="body1" sx={{ color: tokens.body, mb: 3, maxWidth: 560 }}>
                  Una farmacia sin departamento de marketing. Estrategia SEO orientada a intención de compra y un sistema de contenido que investiga, redacta y deja cada pieza lista para que el equipo la revise antes de publicar.
                </Typography>
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2.5, mb: 3, maxWidth: 420 }}>
                  <Cifra value="TOP 20" label="farmacias de España en visibilidad orgánica" />
                  <Cifra value="+5.000" label="referencias en el catálogo" />
                </Box>
                <Button component={Link} href="/casos-de-exito/farmacia-garcia-del-cerro" sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                  Ver el caso de la farmacia <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
                </Button>
              </Reveal>
            </Box>
            <Reveal delay={0.08}>
              <BrandCaseCard name={farmacia.client} vertical={caseVertical(farmacia)} href="/casos-de-exito/farmacia-garcia-del-cerro" photo={casePhoto(farmacia)} ratio="4 / 3" />
            </Reveal>
          </Box>
        )}
      </Container>
    </Box>
  )
}

function Plataformas() {
  const ITEMS: [string, string, string][] = [
    ["Shopify", "/agencia-shopify", "Sobre tu tema y tus apps actuales: fichas, colecciones, velocidad y medición, sin rehacer la tienda."],
    ["WooCommerce", "/agencia-woocommerce", "Sobre tu WordPress actual: catálogo, filtros, velocidad y medición."],
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 10 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 26, md: 34 }, color: tokens.ink, mb: { xs: 4, md: 5 }, maxWidth: 600 }}>
            En tu Shopify o tu WooCommerce, sin migrar.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 2.5, md: 3 } }}>
          {ITEMS.map(([t, href, d], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <Box
                component={Link}
                href={href}
                sx={{ display: "block", textDecoration: "none", p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, height: "100%", transition: "border-color .2s", "&:hover": { borderColor: tokens.petrol } }}
              >
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: 22, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1 }}>
                  {t} <Box component="span" sx={{ color: tokens.petrol, fontSize: 16 }}>↗</Box>
                </Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body }}>{d}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

function Faq({ faqs }: { faqs: CrecimientoFaq[] }) {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 } }}>
            Preguntas antes de contratar.
          </Typography>
        </Reveal>
        {faqs.map((f, i) => (
          <Accordion key={i} disableGutters elevation={0} sx={{ bgcolor: "transparent", borderBottom: `1px solid ${tokens.lineSoft}`, "&:before": { display: "none" } }}>
            <AccordionSummary sx={{ px: 0 }}>
              <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: { xs: 17, md: 19 }, fontWeight: 600, lineHeight: 1.25, color: tokens.ink }}>{f.q}</Typography>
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

export default function CrecimientoMui({ faqs }: { faqs: CrecimientoFaq[] }) {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Crecimiento ecommerce" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/servicios/crecimiento-ecommerce"].es} />
      <ParaQuien />
      <Incluye />
      <Entregables />
      <ComoEmpieza />
      <NoIncluye />
      <StatementBand as="p" title="Una recomendación que nadie implementa no vende nada." photo="/assets/gen/photo-analitica.png" />
      <Prueba />
      <Plataformas />
      <Faq faqs={faqs} />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
