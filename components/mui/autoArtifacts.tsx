"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import Paper from "@mui/material/Paper"
import { siNodedotjs, siPython, siShopify, siWoocommerce, siGooglesheets, siWhatsapp, siMeta, siGoogle } from "simple-icons"
import { tokens, fonts } from "@/lib/mui/theme"
import { useLocale } from "@/components/LocaleProvider"

/* ---------- helpers ---------- */
function Frame({ tag, right, minH, children }: { tag: string; right?: React.ReactNode; minH?: number; children: React.ReactNode }) {
  return (
    <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.win }}>
      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", px: 2, py: 1.25, borderBottom: `1px solid ${tokens.lineSoft}` }}>
        <Stack direction="row" spacing={0.75}>
          {[0, 1, 2].map((d) => <Box key={d} sx={{ width: 9, height: 9, borderRadius: 999, bgcolor: "#D8DAD6" }} />)}
        </Stack>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{tag}</Typography>
        {right && <Box sx={{ ml: "auto" }}>{right}</Box>}
      </Stack>
      <Box sx={{ minHeight: minH }}>{children}</Box>
    </Paper>
  )
}

function LivePill({ label: labelProp }: { label?: string }) {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  const label = labelProp ?? (ca ? "en directe" : "en vivo")
  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
      <Box component={motion.span} animate={reduce ? {} : { opacity: [1, 0.35, 1] }} transition={{ duration: 1.4, repeat: Infinity }} sx={{ width: 7, height: 7, borderRadius: 999, bgcolor: tokens.teal }} />
      <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.muted }}>{label}</Typography>
    </Stack>
  )
}

/* ============================================================
   FlowRunSimulator · un pedido recorriendo el flujo (hero)
   Mismo lenguaje que el resto de artefactos: filas claras, chips de estado.
   ============================================================ */

const STEPS = [
  { k: "webhook", t: "Pedido #1042 recibido de la tienda" },
  { k: "validar", t: "Reglas de negocio en código propio" },
  { k: "erp", t: "Stock descontado en el ERP" },
  { k: "tienda", t: "Stock sincronizado en la web" },
  { k: "whatsapp", t: "Confirmación enviada al cliente" },
  { k: "informe", t: "Fila añadida al informe semanal" },
]
const STEPS_CA: typeof STEPS = [
  { k: "webhook", t: "Comanda #1042 rebuda de la botiga" },
  { k: "validar", t: "Regles de negoci en codi propi" },
  { k: "erp", t: "Estoc descomptat a l'ERP" },
  { k: "botiga", t: "Estoc sincronitzat a la web" },
  { k: "whatsapp", t: "Confirmació enviada al client" },
  { k: "informe", t: "Fila afegida a l'informe setmanal" },
]

function StateChip({ state, ca }: { state: "ok" | "run" | "wait"; ca: boolean }) {
  const map = {
    ok: { c: tokens.green, bg: `${tokens.green}14`, l: "ok" },
    run: { c: tokens.ink, bg: `${tokens.ink}0D`, l: ca ? "en curs" : "en curso" },
    wait: { c: tokens.muted, bg: "transparent", l: ca ? "en cua" : "en cola" },
  }[state]
  return (
    <Box sx={{ px: 1, py: 0.35, borderRadius: 999, border: `1px solid ${map.c}44`, bgcolor: map.bg, minWidth: 58, textAlign: "center" }}>
      <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, fontWeight: 700, color: map.c, whiteSpace: "nowrap" }}>{map.l}</Typography>
    </Box>
  )
}

export function FlowRunSimulator() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  const steps = ca ? STEPS_CA : STEPS
  const [active, setActive] = useState(reduce ? STEPS.length : 0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    // al terminar se queda un momento en "completado" y vuelve a empezar
    const t = setTimeout(() => setActive((a) => (a >= STEPS.length ? 0 : a + 1)), active >= STEPS.length ? 2600 : 900)
    return () => clearTimeout(t)
  }, [reduce, paused, active])

  const done = active >= STEPS.length

  return (
    <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Frame tag={ca ? "flux · n8n + codi propi" : "flujo · n8n + código propio"} right={<LivePill label={ca ? "executant" : "ejecutando"} />}>
        <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: "76px minmax(0, 1fr) auto", gap: 1.5, px: 1, pb: 0.25 }}>
            {(ca ? ["pas", "què fa", "estat"] : ["paso", "qué hace", "estado"]).map((h) => (
              <Typography key={h} sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.muted }}>{h}</Typography>
            ))}
          </Box>
          {steps.map((st, i) => {
            const state = i < active ? "ok" : i === active ? "run" : "wait"
            return (
              <Box key={st.k} sx={{ display: "grid", gridTemplateColumns: "76px minmax(0, 1fr) auto", gap: 1.5, alignItems: "center", px: 1.25, py: 0.9, borderRadius: 2, border: `1px solid ${state === "run" ? tokens.line : tokens.lineSoft}`, bgcolor: state === "wait" ? "transparent" : tokens.paper, transition: "background-color .3s, border-color .3s" }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: tokens.petrol }}>{st.k}</Typography>
                <Typography sx={{ fontSize: { xs: 12, md: 13 }, fontWeight: 600, color: state === "wait" ? tokens.muted : tokens.ink, lineHeight: 1.3 }}>{st.t}</Typography>
                <StateChip state={state} ca={ca} />
              </Box>
            )
          })}
          <Box sx={{ mt: 0.5, p: 1.25, borderRadius: 2, border: `1px dashed ${tokens.line}`, display: "flex", justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: tokens.muted }}>
              {ca ? "s'executa sol, al teu servidor" : "se ejecuta solo, en tu servidor"}
            </Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: done ? tokens.green : tokens.muted }}>
              {done ? (ca ? "6 de 6 · 0 errors" : "6 de 6 · 0 errores") : `${active} de 6`}
            </Typography>
          </Box>
        </Box>
      </Frame>
    </Box>
  )
}

/* ============================================================
   ManualOpsStrip · las horas que se van (agitación)
   ============================================================ */

const MANUAL = [
  { t: "Copiar pedidos al ERP a mano", h: "a mano" },
  { t: "Cuadrar el stock entre web y almacén", h: "a mano" },
  { t: "Montar el informe semanal en Excel", h: "a mano" },
  { t: "Corregir un descuadre a las 23:00", h: "a mano" },
]

const MANUAL_CA: typeof MANUAL = [
  { t: "Copiar comandes a l'ERP a mà", h: "a mà" },
  { t: "Quadrar l'estoc entre el web i el magatzem", h: "a mà" },
  { t: "Muntar l'informe setmanal en Excel", h: "a mà" },
  { t: "Corregir un desquadrament a les 23:00", h: "a mà" },
]

export function ManualOpsStrip() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  return (
    <Frame tag={ca ? "tasques a mà · cada setmana" : "tareas a mano · cada semana"}>
      <Box sx={{ p: 2 }}>
        <Stack>
          {(ca ? MANUAL_CA : MANUAL).map((r, i) => (
            <Box key={r.t} component={motion.div} initial={reduce ? false : { opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 1.5, borderTop: i === 0 ? "none" : `1px solid ${tokens.lineSoft}` }}>
              <Box sx={{ width: 8, height: 8, borderRadius: 999, bgcolor: tokens.brick, flexShrink: 0 }} />
              <Typography sx={{ fontSize: 13.5, color: tokens.ink, flex: 1 }}>{r.t}</Typography>
              <Box sx={{ border: `1px solid ${tokens.brick}66`, color: tokens.brick, borderRadius: 1.5, px: 1, py: 0.25 }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700 }}>{r.h}</Typography>
              </Box>
            </Box>
          ))}
        </Stack>
        <Box sx={{ mt: 2, pt: 2, borderTop: `1px dashed ${tokens.line}`, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: tokens.muted }}>{ca ? "cada setmana" : "cada semana"}</Typography>
          <Typography sx={{ fontFamily: fonts.serif, fontSize: 22, fontWeight: 600, color: tokens.brick }}>{ca ? "hores que no tornen" : "horas que no vuelven"}</Typography>
        </Box>
      </Box>
    </Frame>
  )
}

/* ============================================================
   CodeNodeReveal · el diferenciador (código dentro del flujo)
   ============================================================ */

const SNIPPET = [
  "// regla: envío gratis solo si el margen > 18%",
  "export function decidirEnvio(pedido) {",
  "  const coste = pedido.items.reduce(",
  "    (s, i) => s + i.coste * i.cantidad, 0)",
  "  const margen = (pedido.total - coste) / pedido.total",
  "  if (margen < 0.18)",
  "    return { envio: 'estandar', gratis: false }",
  "  if (pedido.pais !== 'ES')",
  "    return { envio: 'internacional', gratis: false }",
  "  return { envio: 'express', gratis: true }",
  "}",
]

const SNIPPET_CA = [
  "// regla: enviament gratuït només si el marge > 18%",
  "export function decidirEnviament(comanda) {",
  "  const cost = comanda.items.reduce(",
  "    (s, i) => s + i.cost * i.quantitat, 0)",
  "  const marge = (comanda.total - cost) / comanda.total",
  "  if (marge < 0.18)",
  "    return { enviament: 'estandard', gratuit: false }",
  "  if (comanda.pais !== 'ES')",
  "    return { enviament: 'internacional', gratuit: false }",
  "  return { enviament: 'express', gratuit: true }",
  "}",
]

const RULES = [
  { cond: "margen < 18 %", out: "envío estándar", free: false },
  { cond: "fuera de España", out: "internacional", free: false },
  { cond: "el resto", out: "express gratis", free: true },
]
const RULES_CA: typeof RULES = [
  { cond: "marge < 18 %", out: "enviament estàndard", free: false },
  { cond: "fora d'Espanya", out: "internacional", free: false },
  { cond: "la resta", out: "express gratuït", free: true },
]

export function CodeNodeReveal() {
  const reduce = useReducedMotion()
  const [code, setCode] = useState(true)
  const ca = useLocale() === "ca"
  const rules = ca ? RULES_CA : RULES
  const snippet = ca ? SNIPPET_CA : SNIPPET

  return (
    <Frame
      tag={ca ? "lògica · codi propi al flux" : "lógica · código propio en el flujo"}
      right={
        <Stack direction="row" spacing={0.5} sx={{ bgcolor: tokens.surface, borderRadius: 999, p: 0.4 }}>
          {[[ca ? "només nodes" : "solo nodos", false], [ca ? "nodes + codi" : "nodos + código", true]].map(([lb, v]) => (
            <Button key={String(v)} onClick={() => setCode(v as boolean)} disableRipple aria-pressed={code === v}
              sx={{ minWidth: 0, px: { xs: 1, sm: 1.25 }, py: 0.25, borderRadius: 999, fontFamily: fonts.mono, fontSize: { xs: 9.5, sm: 10.5 }, fontWeight: 600, textTransform: "none", color: code === v ? "#fff" : tokens.muted, bgcolor: code === v ? tokens.petrol : "transparent", "&:hover": { bgcolor: code === v ? tokens.petrol : "transparent" } }}>
              {lb as string}
            </Button>
          ))}
        </Stack>
      }
    >
      <Box sx={{ p: { xs: 2, md: 2.5 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" }, gap: { xs: 2, md: 3 }, alignItems: "start" }}>
        {/* la regla, en idioma de negocio */}
        <Box>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.muted, mb: 1, px: 0.5 }}>
            {ca ? "la regla de la botiga · comanda #1042" : "la regla de la tienda · pedido #1042"}
          </Typography>
          <Stack spacing={1}>
            {rules.map((r) => {
              const c = !code ? tokens.brick : r.free ? tokens.green : tokens.ink
              return (
                <Box key={r.cond} sx={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: 1.5, alignItems: "center", px: 1.25, py: 1, borderRadius: 2, border: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.paper }}>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, color: tokens.ink }}>si {r.cond}</Typography>
                  <Box sx={{ px: 1, py: 0.35, borderRadius: 999, border: `1px solid ${c}44`, bgcolor: !code ? `${tokens.brick}0F` : r.free ? `${tokens.green}14` : `${tokens.ink}0D` }}>
                    <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, fontWeight: 700, color: c, whiteSpace: "nowrap" }}>
                      {code ? r.out : (ca ? "sense resoldre" : "sin resolver")}
                    </Typography>
                  </Box>
                </Box>
              )
            })}
          </Stack>
          <Box sx={{ mt: 1, p: 1.25, borderRadius: 2, border: `1px dashed ${tokens.line}` }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: tokens.muted, lineHeight: 1.6 }}>
              {code
                ? (ca ? "tres condicions, una decisió per comanda · s'escriu, no s'arrossega" : "tres condiciones, una decisión por pedido · se escribe, no se arrastra")
                : (ca ? "cap node estàndard calcula el marge real de la comanda" : "ningún nodo estándar calcula el margen real del pedido")}
            </Typography>
          </Box>
        </Box>

        {/* cómo se resuelve */}
        {code ? (
          <Box key="code" component={motion.div} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            sx={{ bgcolor: tokens.surface, border: `1px solid ${tokens.lineSoft}`, borderRadius: 2, p: { xs: 1.5, md: 2 }, overflow: "auto" }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.muted, mb: 1 }}>{ca ? "node de codi · javascript" : "nodo de código · javascript"}</Typography>
            {snippet.map((ln, i) => (
              <Typography key={i} sx={{ fontFamily: fonts.mono, fontSize: { xs: 10.5, md: 11.5 }, lineHeight: 1.75, whiteSpace: "pre", color: ln.trim().startsWith("//") ? tokens.muted : tokens.ink }}>
                <Box component="span" sx={{ color: tokens.line, mr: 1.5, userSelect: "none" }}>{String(i + 1).padStart(2, "0")}</Box>{ln}
              </Typography>
            ))}
          </Box>
        ) : (
          <Box key="plain" component={motion.div} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }}
            sx={{ borderRadius: 2, p: { xs: 2, md: 2.5 }, border: `1px dashed ${tokens.line}`, alignSelf: "stretch", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: tokens.brick, mb: 1 }}>{ca ? "només amb nodes" : "solo con nodos"}</Typography>
            <Typography variant="body2" sx={{ color: tokens.body }}>
              {ca ? "Arrossegar nodes no resol una regla de negoci real: marges, condicions d'enviament, casos límit. El flux es queda a mitges i algú ho acaba a mà." : "Arrastrar nodos no resuelve una regla de negocio real: márgenes, condiciones de envío, casos límite. El flujo se queda a medias y alguien lo termina a mano."}
            </Typography>
          </Box>
        )}
      </Box>
    </Frame>
  )
}

/* ============================================================
   StockSyncDiff · sync ERP ↔ tienda
   ============================================================ */

const SKUS = [
  { sku: "SKU-1042", erp: 142, web: 142 },
  { sku: "SKU-2087", erp: 8, web: 8 },
  { sku: "SKU-3311", erp: 51, web: 51 },
  { sku: "SKU-4590", erp: 0, web: 0 },
]

export function StockSyncDiff() {
  const reduce = useReducedMotion()
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setTick((v) => v + 1), 2200)
    return () => clearInterval(t)
  }, [reduce])
  const changedRow = tick % SKUS.length
  const newVal = 142 - (tick % 5) - 1
  const ca = useLocale() === "ca"

  return (
    <Frame tag={ca ? "sync · ERP ↔ botiga" : "sync · ERP ↔ tienda"} right={<Box sx={{ bgcolor: `${tokens.teal}25`, borderRadius: 999, px: 1.25, py: 0.35 }}><Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: tokens.teal }}>{ca ? "0 desquadraments" : "0 descuadres"}</Typography></Box>}>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
        {(["ERP", "Tienda"] as const).map((side) => (
          <Box key={side} sx={{ p: 1.5, borderRight: side === "ERP" ? `1px solid ${tokens.lineSoft}` : "none" }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 10, color: tokens.muted, mb: 1 }}>{side === "Tienda" && ca ? "Botiga" : side}</Typography>
            {SKUS.map((r, i) => {
              const hot = !reduce && i === changedRow
              const val = i === changedRow ? newVal : r.erp
              return (
                <Box key={r.sku} component={motion.div} animate={hot ? { backgroundColor: ["rgba(14,122,95,0)", "rgba(14,122,95,0.12)", "rgba(14,122,95,0)"] } : {}} transition={{ duration: 1.6 }}
                  sx={{ display: "flex", alignItems: "center", gap: 1, py: 0.75, px: 0.5, borderRadius: 1 }}>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: tokens.ink, flex: 1 }}>{r.sku}</Typography>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: hot ? tokens.teal : tokens.body }}>{val}</Typography>
                  {side === "Tienda" && hot && <Box component="span" sx={{ color: tokens.teal, fontSize: 11 }}>✓</Box>}
                </Box>
              )
            })}
          </Box>
        ))}
      </Box>
    </Frame>
  )
}

/* ============================================================
   FeedBuilder · feeds de producto
   ============================================================ */

export function FeedBuilder() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  return (
    <Frame tag={ca ? "feeds · catàleg → destinacions" : "feeds · catálogo → destinos"}>
      <Box sx={{ p: 2, display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: { xs: 1, sm: 1.5 }, minHeight: 150 }}>
        <Stack spacing={0.75}>
          {(ca ? ["Producte A", "Producte B", "Producte C"] : ["Producto A", "Producto B", "Producto C"]).map((p, i) => (
            <Box key={p} component={motion.div} initial={reduce ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              sx={{ border: `1px solid ${tokens.lineSoft}`, borderRadius: 1, px: 1, py: 0.6 }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.body }}>{p}</Typography>
            </Box>
          ))}
        </Stack>
        <Box sx={{ textAlign: "center" }}>
          <Box sx={{ border: `1.5px solid ${tokens.petrol}`, borderRadius: 1.5, px: 1, py: 0.75 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: tokens.petrol, whiteSpace: "nowrap" }}>transformar</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 8.5, color: tokens.muted }}>{ca ? "codi" : "código"}</Typography>
          </Box>
        </Box>
        <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
          {[siGoogle, siShopify, siWhatsapp].map((ic, i) => (
            <Box key={i} component={motion.div} initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.12 }}
              sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <Box component="svg" viewBox="0 0 24 24" sx={{ width: 15, height: 15 }}><path d={ic.path} fill={tokens.muted} /></Box>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 8.5, sm: 9.5 }, color: tokens.muted }}>{i === 0 ? "Google Shopping" : i === 1 ? "Shopify" : ca ? "Catàleg WA" : "Catálogo WA"}</Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Frame>
  )
}

/* ============================================================
   PostPurchaseFlow · post-compra
   ============================================================ */

const POST = ["Pedido confirmado", "Confirmación por WhatsApp", "Seguimiento del envío", "Reseña a los 7 días"]

const POST_CA = ["Comanda confirmada", "Confirmació per WhatsApp", "Seguiment de l'enviament", "Ressenya als 7 dies"]

export function PostPurchaseFlow() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  return (
    <Frame tag={ca ? "postcompra · seqüència" : "post-compra · secuencia"}>
      <Box sx={{ p: 2, minHeight: 150 }}>
        {(ca ? POST_CA : POST).map((s, i) => (
          <Stack key={s} direction="row" spacing={1.5} component={motion.div} initial={reduce ? false : { opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.25 }}
            sx={{ alignItems: "center", py: 0.9 }}>
            <Box sx={{ width: 20, height: 20, borderRadius: 999, bgcolor: `${tokens.teal}18`, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Box component="span" sx={{ color: tokens.teal, fontSize: 11 }}>✓</Box>
            </Box>
            <Typography sx={{ fontSize: 13, color: tokens.ink }}>{s}</Typography>
          </Stack>
        ))}
      </Box>
    </Frame>
  )
}

/* ============================================================
   ReportSnippet · reporting automático
   ============================================================ */

export function ReportSnippet() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  const pts = [12, 18, 15, 22, 19, 26, 24]
  const d = pts.map((p, i) => `${(i / (pts.length - 1)) * 100},${30 - p}`).join(" ")
  return (
    <Frame tag={ca ? "reporting · arriba sol" : "reporting · llega solo"}>
      <Box sx={{ p: 2, minHeight: 150 }}>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.petrol, mb: 1 }}>{ca ? `// informe setmanal · vendes i estoc` : `// informe semanal · ventas y stock`}</Typography>
        <Stack spacing={0.6} sx={{ mb: 2 }}>
          {/* Qué trae el informe, sin cifras: unos números de ejemplo pasarían por resultados. */}
          {(ca ? ["Comandes processades", "SKUs sense estoc", "Cistelles recuperades"] : ["Pedidos procesados", "SKUs sin stock", "Carritos recuperados"]).map((l) => (
            <Typography key={l} sx={{ fontSize: 12.5, color: tokens.body }}>{l}</Typography>
          ))}
        </Stack>
        <Box component="svg" viewBox="0 0 100 32" preserveAspectRatio="none" sx={{ width: "100%", height: 44 }}>
          <motion.polyline
            points={d} fill="none" stroke={tokens.teal} strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
          />
        </Box>
      </Box>
    </Frame>
  )
}

/* ============================================================
   RunLogConsole · cuando algo falla (fiabilidad)
   ============================================================ */

const RUNLOG = [
  { t: "09:41:02", m: "webhook · pedido #1042", st: "ok" },
  { t: "09:41:03", m: "ERP · sincronizando stock", st: "ok" },
  { t: "09:41:05", m: "El ERP no responde (timeout)", st: "err" },
  { t: "09:41:05", m: "Reintento automático 1 de 3", st: "warn" },
  { t: "09:41:07", m: "ERP · stock sincronizado", st: "ok" },
  { t: "09:41:07", m: "alerta enviada al equipo", st: "info" },
]

const RUNLOG_CA: typeof RUNLOG = [
  { t: "09:41:02", m: "webhook · comanda #1042", st: "ok" },
  { t: "09:41:03", m: "ERP · sincronitzant estoc", st: "ok" },
  { t: "09:41:05", m: "L'ERP no respon (timeout)", st: "err" },
  { t: "09:41:05", m: "Reintent automàtic 1 de 3", st: "warn" },
  { t: "09:41:07", m: "ERP · estoc sincronitzat", st: "ok" },
  { t: "09:41:07", m: "alerta enviada a l'equip", st: "info" },
]

export function RunLogConsole() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  const rows = ca ? RUNLOG_CA : RUNLOG
  const [n, setN] = useState(reduce ? RUNLOG.length : 0)
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setN((v) => (v >= RUNLOG.length ? 0 : v + 1)), n >= RUNLOG.length ? 2600 : 850)
    return () => clearTimeout(t)
  }, [reduce, n])
  const chip = (st: string) => {
    if (st === "ok") return { c: tokens.green, bg: `${tokens.green}14`, l: "ok" }
    if (st === "err") return { c: tokens.brick, bg: `${tokens.brick}0F`, l: "error" }
    if (st === "warn") return { c: tokens.ink, bg: `${tokens.ink}0D`, l: ca ? "reintent" : "reintento" }
    return { c: tokens.petrol, bg: `${tokens.petrol}0F`, l: ca ? "avís" : "aviso" }
  }
  return (
    <Frame tag={ca ? "execució · monitoratge" : "ejecución · monitorización"} right={<LivePill label={ca ? "reintents + alertes" : "reintentos + alertas"} />}>
      <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 0.85 }}>
        {rows.map((l, i) => {
          const k = chip(l.st)
          const shown = i < n
          return (
            <Box key={i} sx={{ display: "grid", gridTemplateColumns: "64px minmax(0, 1fr) auto", gap: 1.5, alignItems: "center", px: 1.25, py: 0.75, borderRadius: 2, border: `1px solid ${l.st === "err" && shown ? `${tokens.brick}44` : tokens.lineSoft}`, bgcolor: shown ? tokens.paper : "transparent", opacity: shown ? 1 : 0.35, transition: "opacity .3s, background-color .3s" }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: tokens.muted }}>{l.t}</Typography>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: tokens.ink, lineHeight: 1.3 }}>{l.m}</Typography>
              <Box sx={{ px: 1, py: 0.3, borderRadius: 999, border: `1px solid ${k.c}44`, bgcolor: k.bg, minWidth: 58, textAlign: "center" }}>
                <Typography sx={{ fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, color: k.c, whiteSpace: "nowrap" }}>{k.l}</Typography>
              </Box>
            </Box>
          )
        })}
      </Box>
    </Frame>
  )
}

/* ============================================================
   BulkProductSim · inyección de stock + descripciones en masa
   ============================================================ */

const BULK = [
  { n: "Automático Acero", stock: "3 uds" },
  { n: "Cronógrafo Piel", stock: "7 uds" },
  { n: "Diver 200m", stock: "2 uds" },
  { n: "Minimal 38mm", stock: "12 uds" },
  { n: "Clásico Oro 40mm", stock: "5 uds" },
  { n: "Deportivo GMT", stock: "9 uds" },
]

const BULK_CA: typeof BULK = [
  { n: "Automàtic Acer", stock: "3 u." },
  { n: "Cronògraf Pell", stock: "7 u." },
  { n: "Diver 200m", stock: "2 u." },
  { n: "Minimal 38mm", stock: "12 u." },
  { n: "Clàssic Or 40mm", stock: "5 u." },
  { n: "Esportiu GMT", stock: "9 u." },
]

export function BulkProductSim() {
  const reduce = useReducedMotion()
  const ca = useLocale() === "ca"
  const [i, setI] = useState(reduce ? BULK.length : 0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v >= BULK.length ? 0 : v + 1)), 720)
    return () => clearInterval(t)
  }, [reduce])
  const pct = Math.round((i / BULK.length) * 100)
  return (
    <Frame tag={ca ? "marea.es · enriquiment massiu" : "marea.es · enriquecido masivo"} right={<LivePill label={`${i}/${BULK.length}`} />}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ height: 8, borderRadius: 999, bgcolor: tokens.surface, overflow: "hidden", mb: 2 }}>
          <Box component={motion.div} animate={{ width: `${pct}%` }} transition={{ duration: 0.5 }} sx={{ height: "100%", bgcolor: tokens.teal }} />
        </Box>
        <Box sx={{ display: "grid", gridTemplateColumns: "1.5fr 0.7fr 1fr", px: 1, pb: 0.75, borderBottom: `1px solid ${tokens.lineSoft}` }}>
          {(ca ? ["producte", "estoc", "descripció"] : ["producto", "stock", "descripción"]).map((h) => <Typography key={h} sx={{ fontFamily: fonts.mono, fontSize: 10, color: tokens.muted }}>{h}</Typography>)}
        </Box>
        {(ca ? BULK_CA : BULK).map((r, k) => {
          const done = k < i
          const now = k === i
          return (
            <Box key={r.n} sx={{ display: "grid", gridTemplateColumns: "1.5fr 0.7fr 1fr", alignItems: "center", px: 1, py: 0.9, borderBottom: `1px solid ${tokens.lineSoft}` }}>
              <Typography sx={{ fontSize: 12.5, color: done ? tokens.ink : tokens.muted }}>{r.n}</Typography>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11, color: done ? tokens.teal : tokens.muted }}>{done ? r.stock : "·"}</Typography>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 10.5, color: done ? tokens.teal : now ? tokens.bronze : tokens.muted }}>{done ? "✓ generada" : now ? (ca ? "generant…" : "generando…") : (ca ? "a la cua" : "en cola")}</Typography>
            </Box>
          )
        })}
      </Box>
      <Box sx={{ borderTop: `1px solid ${tokens.lineSoft}`, px: 2, py: 1 }}>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 10, color: tokens.muted }}>{ca ? `// injecció d'estoc + descripcions IA, tot el catàleg en lot` : `// inyección de stock + descripciones IA, todo el catálogo en lote`}</Typography>
      </Box>
    </Frame>
  )
}

/* ============================================================
   AutomationRail · stack (Simple Icons, gris) + n8n
   ============================================================ */

const RAIL = [
  { icon: siNodedotjs, label: "Node.js" },
  { icon: siPython, label: "Python" },
  { icon: siShopify, label: "Shopify" },
  { icon: siWoocommerce, label: "WooCommerce" },
  { icon: siGooglesheets, label: "Sheets" },
  { icon: siGoogle, label: "Google Shopping" },
  { icon: siWhatsapp, label: "WhatsApp" },
  { icon: siMeta, label: "Meta" },
]

const N8N_PINK = "#EA4B71" // color oficial de n8n

export function AutomationRail() {
  const ca = useLocale() === "ca"
  return (
    <Stack direction="row" spacing={{ xs: 2.5, md: 3.5 }} sx={{ alignItems: "center", justifyContent: { xs: "flex-start", md: "center" }, flexWrap: "wrap", rowGap: 2 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Box sx={{ px: 0.75, py: 0.15, borderRadius: 1, border: `1px solid ${N8N_PINK}55` }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: N8N_PINK }}>n8n</Typography>
        </Box>
        <Typography sx={{ fontSize: 13, fontWeight: 600, color: tokens.ink }}>{ca ? "orquestració" : "orquestación"}</Typography>
      </Stack>
      {RAIL.map((b) => (
        <Stack key={b.label} direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box component="svg" role="img" aria-label={b.label} viewBox="0 0 24 24" sx={{ width: 20, height: 20 }}>
            <path d={b.icon.path} fill={`#${b.icon.hex}`} />
          </Box>
          <Typography sx={{ fontSize: 13, fontWeight: 600, color: tokens.ink }}>{b.label}</Typography>
        </Stack>
      ))}
    </Stack>
  )
}
