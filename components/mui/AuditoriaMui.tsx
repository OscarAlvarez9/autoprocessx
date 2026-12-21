"use client"

import Link from "@/components/LocaleLink"
import Image from "next/image"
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
import AuditReportArt from "@/components/mui/AuditReportArt"
import { SiteHeader, SiteFooter, DiagnosticoCTA, ServiceHero, StatementBand, Reveal, ArtifactWindow, Crumbs } from "@/components/mui/shared"
import FeaturedCases from "@/components/mui/FeaturedCases"
import { GeoAnswer, StoreTemplate, DatosIntuicion } from "@/components/mui/artifacts"
import { RankClimb, FunnelLeakFix } from "@/components/mui/growthArtifacts"
import QuickAnswers from "@/components/mui/QuickAnswers"
import { RESPUESTAS } from "@/lib/respuestas"

/* ---------- datos ---------- */

const SEO_GEO = [
  { t: "Landing y categorías", d: "Cómo indexan y rankean tus páginas de aterrizaje y categorías: arquitectura, contenido e intención de búsqueda. Qué páginas sobran, cuáles faltan y cuáles se pisan entre sí." },
  { t: "Fichas de producto", d: "Título, contenido, Schema de producto y señales de compra. Que la ficha rankee y venda, no solo una de las dos cosas." },
  { t: "GEO · AI Search", d: "Si ChatGPT, Perplexity o los AI Overviews citan tu tienda cuando alguien pregunta qué comprar, y qué te falta para que lo hagan: datos de marca estructurados y contenido citable." },
]

const FUNNEL = [
  { n: "01", t: "Ficha de producto", d: "Dudas sin responder, fotos que no venden, botón de compra que no se ve. La venta empieza a perderse aquí." },
  { n: "02", t: "Carrito", d: "Costes sorpresa, pasos de más, distracciones que sacan al comprador del camino." },
  { n: "03", t: "Checkout", d: "Formularios eternos, métodos de pago que faltan, errores que nadie está vigilando." },
]

const TRACKING = [
  { t: "Eventos y conversiones en GA4", d: "Qué se mide, qué se mide dos veces y qué no se mide en absoluto." },
  { t: "Píxeles de campañas", d: "Que cada euro invertido en publicidad se pueda atribuir a algo real." },
  { t: "Embudo medible de punta a punta", d: "De la ficha a la compra, cada paso con su dato. Sin eso, todo lo demás es opinión." },
]

const ENTREGABLES = [
  { n: "01", t: "El documento completo", d: "Todo lo encontrado en las cuatro áreas, explicado en claro y con ejemplos de tu propia tienda. Nada de volcados de herramienta." },
  { n: "02", t: "Plan priorizado por impacto", d: "Cada mejora ordenada por lo que aporta a la venta, no por lo fácil que es. Sabes por dónde empezar y por qué." },
  { n: "03", t: "Revisión de diseño accionable", d: "Recomendaciones concretas de jerarquía, fricción y confianza, listas para pasar a quien toque tu tienda." },
  { n: "04", t: "Sesión de entrega", d: "Te lo explico en directo y resuelvo dudas, para que el documento no se quede en un PDF sin abrir." },
]

const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } } as const

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Es lo mismo que el diagnóstico gratuito?",
    a: "No. El diagnóstico es gratis y te dice dónde mirar: las tres o cuatro cosas que más ventas te están costando. La auditoría es el documento completo: todo lo que aplicar en tu tienda, en qué orden y por qué, con SEO y GEO de fichas y landing, fugas de conversión, diseño CRO y medición. El diagnóstico te orienta; la auditoría te da el plan entero.",
  },
  {
    q: "¿Necesito contratar el pack Crecimiento después?",
    a: "No. El documento es tuyo y puedes ejecutarlo con tu equipo o con quien quieras. Si después decides contratar el pack, el plan ya está hecho y empiezas con ventaja.",
  },
  {
    q: "¿Sobre qué plataformas trabajas?",
    a: "Shopify, WooCommerce, PrestaShop y webs a medida. La auditoría se hace sobre tu tienda tal y como está, sin migrar nada.",
  },
  {
    q: "¿Cuánto cuesta la auditoría?",
    a: "Empieza en 500€ y sube según el tamaño del catálogo, las plataformas implicadas y los idiomas. Es un precio cerrado que sabes antes de empezar, y el documento es tuyo lo apliques conmigo o por tu cuenta. Lo tienes desglosado más arriba.",
  },
  {
    q: "¿Cuánto tarda una auditoría SEO?",
    a: "Unas dos semanas, 14 días, desde que tengo los accesos. El rastreo y el análisis de datos son la parte rápida; lo que lleva tiempo es revisar tu tienda como comprador y cruzar lo que veo con lo que dicen GA4 y Search Console. La sesión de entrega la agendamos al cerrar el documento.",
  },
  {
    q: "¿Qué diferencia hay entre auditoría SEO y auditoría técnica?",
    a: (
      <>
        La auditoría técnica es una parte de la auditoría SEO, no un sinónimo. Lo técnico cubre rastreo, indexación, velocidad, schema y errores de servidor: que Google pueda leer tu tienda. La auditoría completa añade lo que decide si vendes: intención de búsqueda de tus categorías, calidad de las fichas, visibilidad en los buscadores de IA, las fugas de conversión del funnel y la{" "}
        <Box component={Link} href="#medicion" sx={linkSx}>medición y tracking</Box>. Una tienda puede estar técnicamente perfecta y no vender nada.
      </>
    ),
  },
]

/* ---------- secciones ---------- */

function Hero() {
  return (
    <ServiceHero
      title={
        <>
          Auditoría SEO y GEO de tu ecommerce, más las <Box component="em" sx={{ fontStyle: "italic", color: tokens.petrol }}>fugas</Box> de conversión
        </>
      }
      sub="Una auditoría SEO completa de tu tienda, de la búsqueda al checkout: qué frena tu posicionamiento en Google, si la IA te cita cuando alguien pregunta qué comprar y dónde se te escapa la conversión. Todo en un documento, ordenado por impacto en ventas."
      specs={[
        ["alcance", "SEO/GEO + CRO + diseño + medición"],
        ["entregable", "un documento con todo lo que aplicar y mejorar"],
        ["formato", "producto cerrado, sin pack ni permanencia"],
      ]}
      note="Si después contratas el pack Crecimiento, el plan ya está hecho."
      artifact={
        <AuditReportArt />
      }
    />
  )
}

// El concepto central: un único documento accionable, no una lista de errores.
function Documento() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Paper elevation={0} sx={{ bgcolor: tokens.surface, border: `1px solid ${tokens.line}`, borderRadius: 4, overflow: "hidden" }}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.85fr" }, alignItems: "stretch" }}>
              <Box sx={{ p: { xs: 4, md: 7 } }}>
                <Typography variant="h2" sx={{ fontSize: { xs: 26, md: 36 }, color: tokens.ink, mb: 3, maxWidth: 620 }}>
                  Todo en un documento. Nada en el aire.
                </Typography>
                <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, maxWidth: 640 }}>
                  El resultado no es una lista de errores ni un volcado de herramienta. Es <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>un único documento con todo lo que hay que aplicar y mejorar en tu ecommerce</Box>, explicado en claro y ordenado por impacto en ventas: qué corregir primero, por qué y cómo. Lo ejecutas conmigo, con tu equipo o con quien quieras.
                </Typography>
              </Box>
              <Box sx={{ position: "relative", minHeight: { xs: 220, md: "auto" }, borderLeft: { md: `1px solid ${tokens.line}` }, borderTop: { xs: `1px solid ${tokens.line}`, md: "none" } }}>
                <Image src="/assets/gen/photo-pizarra.png" alt="Plan de trabajo de una tienda online esquematizado en una pizarra" fill sizes="(max-width: 900px) 100vw, 38vw" style={{ objectFit: "cover" }} />
              </Box>
            </Box>
          </Paper>
        </Reveal>
      </Container>
    </Box>
  )
}

function BlockHead({ num, title }: { num: string; title: string }) {
  return (
    <Reveal>
      <Stack direction="row" spacing={2.5} sx={{ alignItems: "baseline", mb: 4 }}>
        <Typography aria-hidden sx={{ fontFamily: fonts.serif, fontSize: { xs: 40, md: 52 }, lineHeight: 1, color: `${tokens.petrol}66` }}>{num}</Typography>
        <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 32 }, color: tokens.ink }}>{title}</Typography>
      </Stack>
    </Reveal>
  )
}

// Bloque 1: artefactos apilados a la izquierda, lista entre hairlines a la derecha.
function BlockSeoGeo() {
  return (
    <Box sx={{ mb: { xs: 8, md: 12 } }}>
      <BlockHead num="01" title="SEO/GEO de landing y fichas de producto" />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.92fr 1.08fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Reveal>
          <Stack spacing={3}>
            <RankClimb />
            <ArtifactWindow tag="geo · te citan las IAs" ratio="16 / 9">
              {/* xs: alto por contenido (la ventana 16/9 se queda corta y recorta las fuentes) */}
              <Box sx={{ height: { xs: "auto", sm: "100%" } }}>
                <GeoAnswer />
              </Box>
            </ArtifactWindow>
          </Stack>
        </Reveal>
        <Reveal delay={0.08}>
          <Stack>
            {SEO_GEO.map((s, i) => (
              <Box key={s.t} sx={{ py: 2.5, borderTop: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` }}>
                <Typography component="h4" sx={{ fontFamily: fonts.serif, fontSize: 19, fontWeight: 600, lineHeight: 1.3, color: tokens.ink, mb: 0.75 }}>{s.t}</Typography>
                <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body, maxWidth: 460 }}>{s.d}</Typography>
              </Box>
            ))}
            <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.muted, pt: 2.5, borderTop: `1px solid ${tokens.lineSoft}`, maxWidth: 460 }}>
              ¿Tu tienda es de una plataforma concreta? El detalle está en el <Box component={Link} href="/agencia-shopify" sx={linkSx}>SEO para Shopify</Box> y el <Box component={Link} href="/agencia-woocommerce" sx={linkSx}>SEO para WooCommerce</Box>.
            </Typography>
          </Stack>
        </Reveal>
      </Box>
    </Box>
  )
}

// Bloque 2: timeline del recorrido de compra + funnel animado que sella la fuga.
function BlockFugas() {
  return (
    <Box sx={{ mb: { xs: 8, md: 12 } }}>
      <BlockHead num="02" title="Fugas de conversión en el funnel" />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Box>
          <Reveal>
            <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 520, mb: 4 }}>
              Seguimos el recorrido completo de una compra en tu tienda y anotamos dónde se cae la gente. Cada fuga entra en el documento con su causa y su corrección.
            </Typography>
          </Reveal>
          {FUNNEL.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.05}>
              <Stack direction="row" spacing={{ xs: 2, md: 3 }} sx={{ pb: i === FUNNEL.length - 1 ? 0 : 4 }}>
                <Stack sx={{ alignItems: "center" }}>
                  <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: 999, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, display: "grid", placeItems: "center" }}>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 13, fontWeight: 600, color: tokens.petrol }}>{p.n}</Typography>
                  </Box>
                  {i !== FUNNEL.length - 1 && <Box sx={{ flex: 1, width: "1px", bgcolor: tokens.lineSoft, mt: 1 }} />}
                </Stack>
                <Box sx={{ pt: 0.5 }}>
                  <Typography component="h4" sx={{ fontFamily: fonts.serif, fontSize: 19, fontWeight: 600, lineHeight: 1.3, color: tokens.ink, mb: 0.5 }}>{p.t}</Typography>
                  <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body }}>{p.d}</Typography>
                </Box>
              </Stack>
            </Reveal>
          ))}
        </Box>
        <Reveal delay={0.1}>
          <FunnelLeakFix />
        </Reveal>
      </Box>
    </Box>
  )
}

// Bloque 3: panel entintado a todo ancho, mock de tienda + texto.
function BlockDiseno() {
  return (
    <Box sx={{ mb: { xs: 8, md: 12 } }}>
      <BlockHead num="03" title="Landing y diseño orientado a CRO" />
      <Reveal>
        <Paper elevation={0} sx={{ bgcolor: `${tokens.petrol}0D`, border: `1px solid ${tokens.petrol}33`, borderRadius: 4, p: { xs: 3, md: 5 } }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.95fr 1.05fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
            <ArtifactWindow tag="ux · revisión de la tienda" ratio="4 / 3">
              <StoreTemplate />
            </ArtifactWindow>
            <Box>
              <Typography variant="body1" sx={{ color: tokens.body, mb: 2.5, maxWidth: 520 }}>
                Revisión UX/UI de la tienda con ojos de comprador: <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>jerarquía</Box> (qué se ve primero y si es lo que vende), <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>fricción</Box> (qué pasos y clics sobran) y <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>confianza</Box> (las señales que hacen que alguien deje su tarjeta).
              </Typography>
              <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 520 }}>
                Cada hallazgo va al documento como una recomendación concreta de diseño, no como una opinión. Lista para pasar a quien toque tu tienda.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Reveal>
    </Box>
  )
}

// Bloque 4: texto a la izquierda, artefacto datos vs intuición a la derecha.
function BlockMedicion() {
  return (
    <Box id="medicion" sx={{ scrollMarginTop: 90 }}>
      <BlockHead num="04" title="Medición y tracking" />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" }, gap: { xs: 4, md: 7 }, alignItems: "center" }}>
        <Reveal>
          <Box>
            <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 520, mb: 3 }}>
              No puedes optimizar lo que mides mal. Audito tu analítica para que las decisiones que tomes después, conmigo o sin mí, salgan de datos y no de intuición.
            </Typography>
            <Stack>
              {TRACKING.map((s, i) => (
                <Box key={s.t} sx={{ py: 2, borderTop: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` }}>
                  <Typography component="h4" sx={{ fontFamily: fonts.serif, fontSize: 18, fontWeight: 600, lineHeight: 1.3, color: tokens.ink, mb: 0.5 }}>{s.t}</Typography>
                  <Typography variant="body2" sx={{ fontSize: { xs: 15, md: 14 }, color: tokens.body, maxWidth: 460 }}>{s.d}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Reveal>
        <Reveal delay={0.1}>
          <ArtifactWindow tag="analítica · datos, no intuición" ratio="16 / 10">
            <DatosIntuicion />
          </ArtifactWindow>
        </Reveal>
      </Box>
    </Box>
  )
}

function QueAuditamos() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 2, maxWidth: 640 }}>
            Qué audito.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 600, mb: { xs: 6, md: 9 } }}>
            Cuatro áreas, un mismo objetivo: encontrar todo lo que te está costando ventas y consolidarlo en el documento, ordenado por impacto.
          </Typography>
        </Reveal>
        <BlockSeoGeo />
        <BlockFugas />
        <BlockDiseno />
        <BlockMedicion />
      </Container>
    </Box>
  )
}

function QueTeLlevas() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 5, md: 8 }, maxWidth: 560 }}>
            Qué te llevas.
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
        <Reveal delay={0.2}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, color: tokens.muted, mt: { xs: 4, md: 6 } }}>
            El documento es tuyo. Lo ejecutas conmigo, con tu equipo o con quien quieras.
          </Typography>
        </Reveal>
      </Container>
    </Box>
  )
}

// Bloque de precio: captura el clúster "auditoría seo precio". El [[precio desde]]
// lo rellena Óscar con una cifra real antes de publicar; sin número, la sección
// no compite por esas keywords.
function Precio() {
  const FACTORES: [string, string][] = [
    ["El tamaño del catálogo.", "Auditar 300 fichas de producto y auditar 30.000 no es el mismo trabajo. La estructura de categorías, los filtros y las variantes son donde más se rompe el SEO de un ecommerce, y eso escala con el catálogo."],
    ["Cuántas plataformas hay que tocar.", "Una tienda Shopify es un trabajo. Una tienda Shopify más un WordPress corporativo más un blog en otro dominio son tres."],
    ["Cuántos idiomas o mercados.", "Cada versión de idioma añade hreflang, canonicals cruzados y su propia estrategia de contenido."],
  ]
  return (
    <Box component="section" id="precio" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}`, scrollMarginTop: 90 }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 3 }}>
            Cuánto cuesta una auditoría SEO
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 2.5, maxWidth: 680 }}>
            Te lo digo directo, porque buscar el precio de una auditoría SEO y encontrar &laquo;depende, contacta&raquo; es perder el tiempo de todos.
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 4, maxWidth: 680 }}>
            Una auditoría SEO y GEO de ecommerce conmigo empieza en <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>500€</Box>. Ese es el suelo: catálogo estándar, una plataforma, un idioma. A partir de ahí sube según tres cosas concretas, y solo esas tres:
          </Typography>
          <Stack sx={{ mb: 4 }}>
            {FACTORES.map(([t, d], i) => (
              <Box key={t} sx={{ py: 2.5, borderTop: `1px solid ${tokens.lineSoft}`, ...(i === FACTORES.length - 1 ? { borderBottom: `1px solid ${tokens.lineSoft}` } : {}) }}>
                <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 640 }}>
                  <Box component="span" sx={{ color: tokens.ink, fontWeight: 700 }}>{t}</Box> {d}
                </Typography>
              </Box>
            ))}
          </Stack>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 680 }}>
            Lo que no cambia el precio: el sector, la urgencia o lo bien que vaya el negocio. El precio es cerrado y lo sabes antes de empezar. Sin bolsa de horas, sin ampliaciones a mitad, sin permanencia. Y si luego trabajas{" "}
            <Box component={Link} href="/servicios/crecimiento-ecommerce" sx={linkSx}>el pack Crecimiento</Box>, este plan ya está hecho.
          </Typography>
        </Reveal>
      </Container>
    </Box>
  )
}

// Bloque "auditoría gratis": encauza esa búsqueda al diagnóstico, que es el
// activo real de captación. Sin inventar nada.
function Gratis() {
  return (
    <Box component="section" id="gratis" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}`, scrollMarginTop: 90 }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: 3 }}>
            ¿Y la auditoría SEO gratis?
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 2.5, maxWidth: 680 }}>
            Existe, y es{" "}
            <Box component={Link} href="/diagnostico" sx={linkSx}>el diagnóstico gratis de tu tienda</Box>. Respondes cuatro preguntas, yo miro tu tienda y en 24 a 48 horas te digo las tres o cuatro cosas que más ventas te están costando ahora mismo. Gratis y sin compromiso.
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 2.5, maxWidth: 680 }}>
            Lo que no es: un informe automático de 40 páginas generado por una herramienta. Esos los puedes sacar tú en Ahrefs o en SEOptimer en dos minutos y te dirán que tienes 1.400 errores, la mayoría irrelevantes. Un PDF de colores no es una auditoría, es un volcado.
          </Typography>
          <Typography variant="body1" sx={{ fontSize: { xs: 16, md: 18 }, color: tokens.body, mb: 4, maxWidth: 680 }}>
            La diferencia entre el diagnóstico gratis y la auditoría completa es de alcance, no de calidad: el gratis te orienta, la auditoría te da el plan entero con las cuatro áreas cubiertas y el orden de ejecución.
          </Typography>
          <Button component={Link} href="/diagnostico" variant="contained" color="primary" sx={{ borderRadius: 2 }}>
            Reserva tu diagnóstico gratis <Box component="span" sx={{ ml: 0.75 }}>→</Box>
          </Button>
        </Reveal>
      </Container>
    </Box>
  )
}

function MetodoLink() {
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 10 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ textAlign: "center", maxWidth: 680 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 24, md: 32 }, color: tokens.ink, mb: 2 }}>
            Mismo método, mismo responsable.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, mb: 3 }}>
            La auditoría sigue el mismo método que todo lo demás: datos reales de tu tienda, alcance cerrado antes de empezar y entregables que se entienden.
          </Typography>
          <Button component={Link} href="/metodo" sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
            Ver el método completo <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
          </Button>
        </Reveal>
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
            Preguntas frecuentes.
          </Typography>
        </Reveal>
        {FAQS.map((f, i) => (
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

export default function AuditoriaMui() {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Auditoría SEO/GEO" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/servicios/auditoria-seo-geo"].es} />
      <Documento />
      <QueAuditamos />
      <StatementBand as="p" title="No puedes arreglar lo que no has medido." photo="/assets/gen/photo-analitica.png" />
      <QueTeLlevas />
      <Precio />
      <Gratis />
      <MetodoLink />
      <FeaturedCases
        title="Tiendas que ya han pasado por aquí."
        sub="Cada caso enlaza a su ficha con lo que hice y su resultado."
        slugs={["marea-es", "totfinestra", "farmacia-garcia-del-cerro"]}
      />
      <Faq />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
