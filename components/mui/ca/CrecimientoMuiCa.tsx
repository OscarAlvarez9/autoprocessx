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

// Mirall en català de CrecimientoMui. Servei continu de creixement
// ecommerce, tot aplicat per SEOscar. Les FAQs arriben per props des de page.tsx,
// que també pinta el FAQPage amb el mateix text.

export type CrecimientoFaqCa = { q: string; a: string }

const linkSx = { color: tokens.ink, fontWeight: 600, textDecoration: "underline", textDecorationColor: tokens.line, "&:hover": { textDecorationColor: tokens.petrol } } as const

/* ---------- dades ---------- */

const CICLO: { palanca: string; tarea: string; estado: string; tono: "ok" | "medir" | "plan" }[] = [
  { palanca: "SEO", tarea: "Categories amb filtres que Google pot indexar", estado: "implementat", tono: "ok" },
  { palanca: "CRO", tarea: "Enviament i devolucions visibles a la fitxa", estado: "mesurant", tono: "medir" },
  { palanca: "Catàleg", tarea: "Alta de productes des del full del proveïdor", estado: "al pla", tono: "plan" },
]

const PALANCAS: { n: string; t: string; intro: string; items: string[]; art: React.ReactNode }[] = [
  {
    n: "01",
    t: "SEO ecommerce",
    intro: "Que les cerques amb intenció de compra arribin a les teves categories i fitxes, no a les de la competència.",
    items: [
      "Ordeno l'arquitectura de categories i filtres: decideixo què s'indexa i què no, i ho deixo configurat.",
      "Reescric títols i textos de les fitxes i afegeixo dades estructurades de producte i enllaçat intern.",
      "Corregeixo el SEO tècnic de la botiga: indexació, duplicats, canonicals i velocitat.",
      "Preparo la botiga per als cercadors d'IA (ChatGPT, Perplexity, AI Overviews) sobre la mateixa base.",
    ],
    art: <RankClimb />,
  },
  {
    n: "02",
    t: "CRO i optimització de vendes",
    intro: "Que més visites acabin la compra. Primer deixo bé la mesura i després corregeixo on es perd la venda.",
    items: [
      "Munto una mesura fiable: GA4, esdeveniments de compra i un embut que quadra amb les comandes reals.",
      "Localitzo les friccions de la fitxa, la cistella i el checkout amb dades i gravacions de sessió.",
      "Canvio la botiga per treure aquestes friccions i en mesuro l'efecte.",
      "Llanço tests A/B quan el trànsit permet mesurar amb rigor; si no, aplico el canvi i comparo abans i després.",
    ],
    art: <FunnelLeakFix />,
  },
  {
    n: "03",
    t: "Automatització de catàleg i processos",
    intro: "Només quan cal: si el que frena les vendes és la feina manual, l'automatitzo jo.",
    items: [
      "Munto l'alta i l'actualització de productes des del full del proveïdor.",
      "Sincronitzo fotos, estoc, atributs i filtres sense copiar i enganxar.",
      "Construeixo els fluxos a n8n amb simulació prèvia i còpia de l'estat anterior abans d'escriure.",
      "Deixo informes i avisos que arriben sols en lloc de muntar-se a mà.",
    ],
    art: (
      <ArtifactWindow tag="n8n · catàleg i processos" ratio="16 / 10">
        <N8nFlow />
      </ArtifactWindow>
    ),
  },
]

const ENTREGABLES = [
  { n: "01", t: "Pla prioritzat", d: "Una llista curta d'accions ordenada per impacte en vendes i esforç. Saps què aplicaré aquest mes i per què va abans que la resta." },
  { n: "02", t: "Ho aplico jo", d: "Faig jo tots els canvis a la teva botiga: tema, fitxes, categories, configuració, mesura i automatitzacions. Tu només els confirmes abans de publicar. No et deixo un document perquè l'executi un altre." },
  { n: "03", t: "Mesura abans i després", d: "Cada canvi surt amb el punt de partida anotat i es llegeix després a GA4, Search Console i les comandes. El que no millora es revisa o es treu." },
  { n: "04", t: "Informe mensual", d: "Què he fet, què ha passat amb les dades i què toca el mes següent. En llenguatge de negoci, sense captures d'eines per omplir pàgines." },
]

const NO_INCLUYE: [string, string][] = [
  ["Muntar la botiga des de zero o migrar-la de plataforma.", "Aquest servei treballa sobre la botiga que ja tens, a Shopify o a WooCommerce."],
  ["El dia a dia de la botiga.", "Comandes, atenció al client, fotografia de producte i xarxes socials continuen sent cosa teva o del teu equip."],
  ["Resultats garantits en una data.", "Cada mes t'ensenyo què he canviat i què ha passat a les teves dades. No prometo posicions, trànsit ni facturació."],
]

/* ---------- artefacte del hero: un mes tipus ---------- */

function CicloMes() {
  const tono = {
    ok: { c: tokens.green, bg: `${tokens.green}14` },
    medir: { c: tokens.ink, bg: `${tokens.ink}0D` },
    plan: { c: tokens.muted, bg: "transparent" },
  }
  return (
    <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.25, py: { xs: 0.5, md: 1.5 } }}>
      <Box sx={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr) auto", gap: 1.5, px: 1, pb: 0.5 }}>
        {["palanca", "acció del mes", "estat"].map((h) => (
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
          informe del mes · què vaig fer · què va canviar a les dades · què toca després
        </Typography>
      </Box>
    </Box>
  )
}

/* ---------- seccions ---------- */

function Hero() {
  return (
    <ServiceHero
      title="Creixement ecommerce: cada mes ho analitzo, ho aplico a la teva botiga i ho mesuro"
      sub="No és una consultoria que et deixa recomanacions. Cada mes analitzo les dades de la teva botiga a Shopify o WooCommerce, decideixo què moure primer en SEO, conversió i catàleg, ho aplico jo a la botiga i mesuro l'abans i el després. Sobre la teva plataforma actual, sense migrar."
      specs={[
        ["per a", "botigues que ja facturen a Shopify o WooCommerce"],
        ["cada mes", "SEO ecommerce · CRO · automatització si cal"],
        ["lliuro", "pla, canvis aplicats a la teva botiga, mesura i informe"],
        ["format", "servei continu, sense permanència"],
      ]}
      note="exemple il·lustratiu d'un mes, sense dades de client"
      artifact={
        <ArtifactWindow tag="exemple · un mes del pack" ratio="auto">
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
            Per a qui és, i quan no encaixa.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 620, mb: { xs: 5, md: 7 } }}>
            És un servei continu i tot ho aplico jo. Si el que busques és una revisió puntual amb un pla complet, el que necessites és l&apos;<Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoria SEO i GEO d&apos;ecommerce</Box>.
          </Typography>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: { xs: 3, md: 4 } }}>
          <Reveal>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.teal}44`, bgcolor: `${tokens.teal}0A`, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok />
                <Typography component="h3" sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.teal }}>és per a tu si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                La teva botiga a Shopify o WooCommerce ja factura, té visites i comandes per mesurar, i vols algú que analitzi les dades, decideixi què tocar primer i ho implementi, no només que t&apos;enviï recomanacions. També si avui cada millora depèn d&apos;un proveïdor diferent i ningú mesura si ha servit.
              </Typography>
            </Box>
          </Reveal>
          <Reveal delay={0.08}>
            <Box sx={{ p: { xs: 3, md: 3.5 }, borderRadius: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.win, height: "100%" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                <EsNoMark ok={false} />
                <Typography component="h3" sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: tokens.muted }}>no encaixa si</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: tokens.body }}>
                La botiga encara no ven i no hi ha dades amb què decidir; només necessites una revisió puntual; vols resultats en dues setmanes; o no em pots donar accés a la botiga i a l&apos;analítica, ni hi ha ningú que aprovi canvis. Si és el teu cas, t&apos;ho dic al diagnòstic i no perdem el temps.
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
            Què aplico a la teva botiga cada mes: tres palanques.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 620, mb: { xs: 6, md: 9 } }}>
            No s&apos;activen les tres alhora per norma. Cada mes treballo la que més vendes està frenant segons les teves dades, i el pla diu quina és i per què.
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
                        Quan el problema és el catàleg sencer, el sistema complet és a{" "}
                        <Box component={Link} href="/servicios/automatizacion-gestion-productos" sx={linkSx}>automatització de la gestió de productes</Box>.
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
            Què et lliuro cada mes.
          </Typography>
          <Typography variant="body1" sx={{ color: tokens.body, maxWidth: 600, mb: { xs: 5, md: 8 } }}>
            Quatre coses, sempre les mateixes, perquè puguis comprovar què s&apos;ha fet amb els teus diners.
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
      t: "Diagnòstic gratuït",
      d: <>M&apos;expliques com està la teva botiga al <Box component={Link} href="/diagnostico" sx={linkSx}>diagnòstic</Box>, la miro i et dic on se t&apos;escapen més vendes. Sense compromís.</>,
    },
    {
      n: "02",
      t: "Auditoria o directament el pack",
      d: <>Si cal el mapa complet abans de tocar res, comencem per l&apos;<Box component={Link} href="/servicios/auditoria-seo-geo" sx={linkSx}>auditoria</Box>, que és un producte tancat. Si el diagnòstic ja deixa clar per on començar, anem directes al pack.</>,
    },
    {
      n: "03",
      t: "Primer mes",
      d: "Accessos, punt de partida anotat a GA4, Search Console i comandes, i les primeres accions del pla ja implementades. A partir d'aquí, el cicle mensual.",
    },
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.surface }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 5, md: 8 }, maxWidth: 560 }}>
            Com comença.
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
            Què no inclou.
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
  const marea = getCase("marea-es", "ca")
  const farmacia = getCase("farmacia-garcia-del-cerro", "ca")
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 5, md: 7 }, maxWidth: 600 }}>
            Feina publicada, amb les seves dades.
          </Typography>
        </Reveal>
        {marea && (
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" }, gap: { xs: 4, md: 6 }, alignItems: "center", mb: { xs: 7, md: 9 } }}>
            <Reveal>
              <BrandCaseCard name={marea.client} vertical={caseVertical(marea, "ca")} href="/casos-de-exito/marea-es" photo={casePhoto(marea)} ratio="4 / 3" />
            </Reveal>
            <Reveal delay={0.08}>
              <Box>
                <Typography component="h3" sx={{ fontFamily: fonts.serif, fontSize: { xs: 22, md: 26 }, fontWeight: 600, lineHeight: 1.25, color: tokens.ink, mb: 1.5 }}>
                  marea.es: rellotges i joieria a WooCommerce
                </Typography>
                <Typography variant="body1" sx={{ color: tokens.body, mb: 3, maxWidth: 560 }}>
                  El fre era operatiu: el catàleg es portava a mà des dels fulls del proveïdor i els filtres de la botiga no funcionaven. Vaig muntar el cicle de vida del producte a n8n, vaig passar els atributs a globals perquè els filtres funcionessin i vaig sanejar els slugs. Cada escriptura massiva es va simular abans, amb còpia de l&apos;estat anterior, i es va verificar després.
                </Typography>
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, 1fr)" }, gap: 2.5, mb: 3 }}>
                  <Cifra value="2.293" label="referències al catàleg" />
                  <Cifra value="25" label="automatitzacions a n8n" />
                  <Cifra value="9.500" label="escriptures (aprox.), zero errors" />
                </Box>
                <Button component={Link} href="/casos-de-exito/marea-es" sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                  Veure el cas de marea.es <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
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
                  Farmacia García del Cerro: parafarmàcia a Shopify
                </Typography>
                <Typography variant="body1" sx={{ color: tokens.body, mb: 3, maxWidth: 560 }}>
                  Una farmàcia sense departament de màrqueting. Estratègia SEO orientada a la intenció de compra i un sistema de contingut que investiga, redacta i deixa cada peça a punt perquè l&apos;equip la revisi abans de publicar.
                </Typography>
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2.5, mb: 3, maxWidth: 420 }}>
                  <Cifra value="TOP 20" label="farmàcies d'Espanya en visibilitat orgànica" />
                  <Cifra value="+5.000" label="referències al catàleg" />
                </Box>
                <Button component={Link} href="/casos-de-exito/farmacia-garcia-del-cerro" sx={{ color: tokens.ink, fontWeight: 700, px: 0, minHeight: 44, "&:hover": { bgcolor: "transparent", color: tokens.petrol } }}>
                  Veure el cas de la farmàcia <Box component="span" sx={{ color: tokens.petrol, ml: 0.5 }}>↗</Box>
                </Button>
              </Reveal>
            </Box>
            <Reveal delay={0.08}>
              <BrandCaseCard name={farmacia.client} vertical={caseVertical(farmacia, "ca")} href="/casos-de-exito/farmacia-garcia-del-cerro" photo={casePhoto(farmacia)} ratio="4 / 3" />
            </Reveal>
          </Box>
        )}
      </Container>
    </Box>
  )
}

function Plataformas() {
  const ITEMS: [string, string, string][] = [
    ["Shopify", "/agencia-shopify", "Sobre el teu tema i les teves apps actuals: fitxes, col·leccions, velocitat i mesura, sense refer la botiga."],
    ["WooCommerce", "/agencia-woocommerce", "Sobre el teu WordPress actual: catàleg, filtres, velocitat i mesura."],
  ]
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 10 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 26, md: 34 }, color: tokens.ink, mb: { xs: 4, md: 5 }, maxWidth: 600 }}>
            Al teu Shopify o al teu WooCommerce, sense migrar.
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

function Faq({ faqs }: { faqs: CrecimientoFaqCa[] }) {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container sx={{ maxWidth: 760 }}>
        <Reveal>
          <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 40 }, color: tokens.ink, mb: { xs: 4, md: 6 } }}>
            Preguntes abans de contractar.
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

export default function CrecimientoMuiCa({ faqs }: { faqs: CrecimientoFaqCa[] }) {
  return (
    <Box sx={{ bgcolor: tokens.paper, color: tokens.body, fontFamily: fonts.sans }}>
      <SiteHeader />
      <Crumbs items={[{ label: "Creixement ecommerce" }]} />
      <Hero />
      <QuickAnswers {...RESPUESTAS["/servicios/crecimiento-ecommerce"].ca} tag="resposta directa" />
      <ParaQuien />
      <Incluye />
      <Entregables />
      <ComoEmpieza />
      <NoIncluye />
      <StatementBand as="p" title="Una recomanació que ningú implementa no ven res." photo="/assets/gen/photo-analitica.png" />
      <Prueba />
      <Plataformas />
      <Faq faqs={faqs} />
      <DiagnosticoCTA />
      <SiteFooter />
    </Box>
  )
}
