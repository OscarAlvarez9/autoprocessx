"use client"

import { useEffect, useState } from "react"
import { motion, MotionConfig } from "motion/react"
import { useReducedMotionSafe } from "@/components/mui/shared"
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
    <MotionConfig reducedMotion="user">
      <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden", border: `1px solid ${tokens.lineSoft}`, bgcolor: tokens.win }}>
        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", px: 2, py: 1.25, borderBottom: `1px solid ${tokens.lineSoft}` }}>
          <Stack direction="row" spacing={0.75}>
            {[0, 1, 2].map((d) => <Box key={d} sx={{ width: 9, height: 9, borderRadius: 999, bgcolor: "#D8DAD6" }} />)}
          </Stack>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, width: 0, flexGrow: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{tag}</Typography>
          {right && <Box sx={{ ml: "auto", flexShrink: 0 }}>{right}</Box>}
        </Stack>
        <Box sx={{ minHeight: minH }}>{children}</Box>
      </Paper>
    </MotionConfig>
  )
}

function LivePill({ label: labelProp }: { label?: string }) {
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  const label = labelProp ?? (ca ? "en directe" : "en vivo")
  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
      <Box component={motion.span} animate={reduce ? {} : { opacity: [1, 0.35, 1] }} transition={{ duration: 1.4, repeat: Infinity }} sx={{ width: 7, height: 7, borderRadius: 999, bgcolor: tokens.teal }} />
      <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{label}</Typography>
    </Stack>
  )
}

/* ============================================================
   FlowRunSimulator · mapa de conexiones (hero)
   Un pedido entra por la tienda, pasa por n8n + código y llega a cada
   sistema. SVG hecho a mano; con reduced motion se ve el estado final.
   ============================================================ */

type HubIcon = { path: string; hex?: string }
const GLYPH = {
  bag: "M6 7V6a6 6 0 0 1 12 0v1h3l-1.5 14h-15L3 7h3Zm2 0h8V6a4 4 0 0 0-8 0v1Z",
  db: "M12 2c4.97 0 9 1.57 9 3.5v13c0 1.93-4.03 3.5-9 3.5s-9-1.57-9-3.5v-13C3 3.57 7.03 2 12 2Zm7 6.07C17.38 8.98 14.86 9.5 12 9.5S6.62 8.98 5 8.07V12c0 .6 2.65 2 7 2s7-1.4 7-2V8.07Zm0 6c-1.62.91-4.14 1.43-7 1.43s-5.38-.52-7-1.43v4.43c0 .6 2.65 2 7 2s7-1.4 7-2v-4.43ZM12 4C7.65 4 5 5.4 5 5.5S7.65 7.5 12 7.5s7-1.9 7-2S16.35 4 12 4Z",
  box: "M12 2 21 6.5v11L12 22l-9-4.5v-11L12 2Zm0 2.24L6.24 7.1 12 9.96l5.76-2.86L12 4.24ZM5 8.72v7.54l6 3V11.7L5 8.72Zm14 0-6 2.98v7.56l6-3V8.72Z",
}

const HUB_NODES: { k: string; es: string; ca: string; x: number; y: number; icon: HubIcon }[] = [
  { k: "tienda", es: "Tienda", ca: "Botiga", x: 70, y: 62, icon: { path: GLYPH.bag } },
  { k: "erp", es: "ERP", ca: "ERP", x: 200, y: 30, icon: { path: GLYPH.db } },
  { k: "almacen", es: "Almacén", ca: "Magatzem", x: 330, y: 62, icon: { path: GLYPH.box } },
  { k: "whatsapp", es: "WhatsApp", ca: "WhatsApp", x: 330, y: 238, icon: { path: siWhatsapp.path, hex: siWhatsapp.hex } },
  { k: "informe", es: "Informe", ca: "Informe", x: 200, y: 270, icon: { path: siGooglesheets.path, hex: siGooglesheets.hex } },
  { k: "feed", es: "Google Shopping", ca: "Google Shopping", x: 70, y: 238, icon: { path: siGoogle.path, hex: siGoogle.hex } },
]
const HUB = { x: 200, y: 150 }
// orden de llegada del pedido: primero entra desde la tienda, luego sale a cada sistema
const HUB_ORDER = ["erp", "almacen", "whatsapp", "informe", "feed"]

function hubPath(n: { x: number; y: number }, inbound: boolean) {
  const cx = (n.x + HUB.x) / 2 + (n.y < HUB.y ? 0 : 0)
  const cy = n.y < HUB.y ? n.y + 50 : n.y - 50
  return inbound
    ? `M ${n.x} ${n.y} Q ${cx} ${cy} ${HUB.x} ${HUB.y}`
    : `M ${HUB.x} ${HUB.y} Q ${cx} ${cy} ${n.x} ${n.y}`
}

export function FlowRunSimulator() {
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  const total = HUB_ORDER.length + 1 // entrada + salidas
  const [stepRaw, setStep] = useState(0)
  const step = reduce ? total : stepRaw
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || paused) return
    const t = setTimeout(() => setStep((v) => (v >= total ? 0 : v + 1)), step >= total ? 2800 : 950)
    return () => clearTimeout(t)
  }, [reduce, paused, step, total])

  const reached = (k: string) => (k === "tienda" ? true : step > HUB_ORDER.indexOf(k) + 1)
  const travelling = (k: string) => !reduce && (k === "tienda" ? step === 0 : step === HUB_ORDER.indexOf(k) + 1)
  const synced = Math.max(0, Math.min(step - 1, HUB_ORDER.length))

  return (
    <Box onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Frame tag={ca ? "comanda #1042 · n8n + codi propi" : "pedido #1042 · n8n + código propio"} right={<LivePill label={ca ? "executant" : "ejecutando"} />}>
        <Box sx={{ position: "relative", aspectRatio: "4 / 3", backgroundImage: `radial-gradient(${tokens.line} 1px, transparent 1px)`, backgroundSize: "18px 18px", bgcolor: tokens.paper }}>
          <Box component="svg" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            {HUB_NODES.map((n) => {
              const inbound = n.k === "tienda"
              const on = reached(n.k) && (inbound ? step > 0 || !!reduce : true)
              const d = hubPath(n, inbound)
              return (
                <g key={n.k}>
                  <path d={d} fill="none" stroke={on ? tokens.green : tokens.line} strokeWidth={on ? 1.6 : 1.2} strokeDasharray={on ? "0" : "4 4"} style={{ transition: "stroke .3s" }} />
                  {travelling(n.k) && (
                    <circle key={`${n.k}-${step}`} r={4.5} fill={tokens.petrol}>
                      <animateMotion dur="0.85s" fill="freeze" path={d} />
                    </circle>
                  )}
                </g>
              )
            })}
          </Box>

          {/* hub */}
          <Box sx={{ position: "absolute", left: `${(HUB.x / 400) * 100}%`, top: `${(HUB.y / 300) * 100}%`, transform: "translate(-50%,-50%)", width: { xs: 74, sm: 92 }, height: { xs: 74, sm: 92 }, borderRadius: 999, bgcolor: tokens.win, border: `1.5px solid ${tokens.petrol}`, boxShadow: "0 10px 30px -18px rgba(15,25,34,.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: { xs: 13, sm: 15 }, fontWeight: 700, color: N8N_PINK, lineHeight: 1 }}>n8n</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, mt: 0.5 }}>{ca ? "+ codi" : "+ código"}</Typography>
          </Box>

          {/* sistemas */}
          {HUB_NODES.map((n) => {
            const ok = n.k !== "tienda" && reached(n.k)
            // en móvil los nodos laterales se anclan al borde (centrados se salían
            // del lienzo); el extremo de la línea sigue quedando bajo la píldora
            const side = n.x < HUB.x ? "l" : n.x > HUB.x ? "r" : "c"
            const pct = `${(n.x / 400) * 100}%`
            return (
              <Box key={n.k} sx={{ position: "absolute", top: `${(n.y / 300) * 100}%`,
                left: { xs: side === "l" ? "6px" : side === "r" ? "auto" : pct, sm: pct },
                right: { xs: side === "r" ? "6px" : "auto", sm: "auto" },
                transform: { xs: side === "c" ? "translate(-50%,-50%)" : "translateY(-50%)", sm: "translate(-50%,-50%)" } }}>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", pl: 0.9, pr: 1.1, py: 0.6, borderRadius: 999, bgcolor: tokens.win, border: `1px solid ${ok ? `${tokens.green}66` : tokens.line}`, boxShadow: "0 6px 18px -14px rgba(15,25,34,.5)", whiteSpace: "nowrap", transition: "border-color .3s" }}>
                  <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={{ width: { xs: 13, sm: 15 }, height: { xs: 13, sm: 15 }, flexShrink: 0 }}>
                    <path d={n.icon.path} fill={n.icon.hex ? `#${n.icon.hex}` : tokens.petrol} fillRule="evenodd" />
                  </Box>
                  <Typography sx={{ fontSize: { xs: 11.5, sm: 12 }, fontWeight: 700, color: tokens.ink }}>{ca ? n.ca : n.es}</Typography>
                  {ok && (
                    <Box sx={{ width: 15, height: 15, borderRadius: 999, bgcolor: tokens.green, display: "grid", placeItems: "center" }}>
                      <Box component="svg" viewBox="0 0 12 12" aria-hidden sx={{ width: 9, height: 9 }}><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></Box>
                    </Box>
                  )}
                </Stack>
              </Box>
            )
          })}
        </Box>
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 1, px: 2, py: 1.1, borderTop: `1px solid ${tokens.lineSoft}`, flexWrap: "wrap" }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{ca ? "s'executa sol, al teu servidor" : "se ejecuta solo, en tu servidor"}</Typography>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: synced === HUB_ORDER.length ? tokens.green : tokens.ink }}>
            {synced} {ca ? "de" : "de"} {HUB_ORDER.length} {ca ? "sistemes al dia" : "sistemas al día"}
          </Typography>
        </Stack>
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
  const reduce = useReducedMotionSafe()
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
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{ca ? "cada setmana" : "cada semana"}</Typography>
          <Typography sx={{ fontFamily: fonts.serif, fontSize: 22, fontWeight: 600, color: tokens.brick }}>{ca ? "hores que no tornen" : "horas que no vuelven"}</Typography>
        </Box>
      </Box>
    </Frame>
  )
}

/* ============================================================
   CodeNodeReveal · el diferenciador (código dentro del flujo)
   ============================================================ */



const TREE_ORDERS = [
  { id: "1042", es: "margen 12 %", ca: "marge 12 %", leaf: "std" as const, line: "if (margen < 0.18) return 'estandar'" },
  { id: "1043", es: "margen 31 % · Francia", ca: "marge 31 % · França", leaf: "intl" as const, line: "if (pedido.pais !== 'ES') return 'internacional'" },
  { id: "1044", es: "margen 31 % · España", ca: "marge 31 % · Espanya", leaf: "free" as const, line: "return 'express' // gratis" },
]

const treePos = (pt: readonly number[]) => ({ left: `${(pt[0] / 540) * 100}%`, top: `${(pt[1] / 250) * 100}%` })

function TreePill({ pt, label, kind, on, free }: { pt: readonly number[]; label: string; kind: "start" | "cond" | "leaf"; on: boolean; free?: boolean }) {
  return (
    <Box sx={{ position: "absolute", ...treePos(pt), transform: "translate(-50%,-50%)", px: 1.1, py: 0.55, borderRadius: kind === "cond" ? 1.5 : 999, whiteSpace: "nowrap",
      bgcolor: kind === "leaf" && on ? (free ? tokens.green : tokens.petrol) : tokens.win,
      border: `1.5px ${kind === "cond" ? "dashed" : "solid"} ${on ? (kind === "leaf" ? "transparent" : tokens.petrol) : tokens.line}`,
      boxShadow: on ? "0 8px 22px -16px rgba(15,25,34,.55)" : "none", transition: "all .3s" }}>
      <Typography sx={{ fontFamily: kind === "cond" ? fonts.mono : undefined, fontSize: { xs: 11, sm: kind === "cond" ? 11 : 12 }, fontWeight: 700, color: kind === "leaf" && on ? "#fff" : on ? tokens.ink : tokens.muted }}>{label}</Typography>
    </Box>
  )
}

// Versión apilada para móvil: el árbol horizontal no cabe por debajo de 600px
// (las hojas se salían por la derecha). Mismo recorrido, de arriba abajo.
function TreeChip({ label, kind, on, free }: { label: string; kind: "start" | "cond" | "leaf"; on: boolean; free?: boolean }) {
  return (
    <Box sx={{ px: 1.1, py: 0.55, borderRadius: kind === "cond" ? 1.5 : 999, minWidth: 0, flexShrink: kind === "leaf" ? 1 : 0,
      bgcolor: kind === "leaf" && on ? (free ? tokens.green : tokens.petrol) : tokens.win,
      border: `1.5px ${kind === "cond" ? "dashed" : "solid"} ${on ? (kind === "leaf" ? "transparent" : tokens.petrol) : tokens.line}`,
      boxShadow: on ? "0 8px 22px -16px rgba(15,25,34,.55)" : "none", transition: "all .3s", "@media (prefers-reduced-motion: reduce)": { transition: "none" } }}>
      <Typography sx={{ fontFamily: kind === "cond" ? fonts.mono : undefined, fontSize: kind === "cond" ? 11.5 : 12.5, fontWeight: 700, lineHeight: 1.3, color: kind === "leaf" && on ? "#fff" : on ? tokens.ink : tokens.muted }}>{label}</Typography>
    </Box>
  )
}

function TreeLink({ label, on, down }: { label?: string; on: boolean; down?: boolean }) {
  return (
    <Typography component="span" aria-hidden sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: on ? tokens.petrol : tokens.muted, whiteSpace: "nowrap", ...(down ? { pl: 2 } : null) }}>
      {down ? `${label ? `${label} ` : ""}↓` : `${label} →`}
    </Typography>
  )
}

export function CodeNodeReveal() {
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  const [sel, setSel] = useState(2)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto || reduce) return
    const t = setTimeout(() => setSel((v) => (v + 1) % TREE_ORDERS.length), 2600)
    return () => clearTimeout(t)
  }, [auto, reduce, sel])

  const o = TREE_ORDERS[sel]
  // tramos del camino: start→d1, d1→std, d1→d2, d2→intl, d2→free
  const lit = {
    s: true,
    std: o.leaf === "std",
    d2: o.leaf !== "std",
    intl: o.leaf === "intl",
    free: o.leaf === "free",
  }
  const P = { start: [60, 120], d1: [200, 120], std: [470, 40], d2: [330, 170], intl: [470, 128], free: [470, 212] } as const
  const edge = (from: readonly number[], to: readonly number[]) => `M ${from[0]} ${from[1]} C ${(from[0] + to[0]) / 2} ${from[1]}, ${(from[0] + to[0]) / 2} ${to[1]}, ${to[0]} ${to[1]}`
  type Edge = { k: keyof typeof lit; d: string; lb?: string; pt?: readonly number[] }
  const E: Edge[] = [
    { k: "s", d: edge(P.start, P.d1) },
    { k: "std", d: edge(P.d1, P.std), lb: "no", pt: [300, 62] },
    { k: "d2", d: edge(P.d1, P.d2), lb: "sí", pt: [262, 158] },
    { k: "intl", d: edge(P.d2, P.intl), lb: "no", pt: [404, 136] },
    { k: "free", d: edge(P.d2, P.free), lb: "sí", pt: [404, 204] },
  ]
  return (
    <Frame tag={ca ? "regla d'enviament · codi propi dins del flux" : "regla de envío · código propio dentro del flujo"}>
      <Box sx={{ p: { xs: 2, md: 2.5 } }}>
        <Stack direction="row" sx={{ gap: 1, flexWrap: "wrap", mb: 2 }}>
          {TREE_ORDERS.map((t, i) => (
            <Button key={t.id} disableRipple aria-pressed={sel === i} onClick={() => { setSel(i); setAuto(false) }}
              sx={{ textTransform: "none", borderRadius: 999, px: 1.5, py: 0.5, minHeight: { xs: 44, md: 36 }, border: `1px solid ${sel === i ? tokens.petrol : tokens.line}`, bgcolor: sel === i ? `${tokens.petrol}0F` : "transparent", "&:hover": { bgcolor: `${tokens.petrol}0F` } }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: tokens.petrol, mr: 0.75 }}>#{t.id}</Typography>
              <Typography sx={{ fontSize: 12, fontWeight: 600, color: tokens.ink }}>{ca ? t.ca : t.es}</Typography>
            </Button>
          ))}
        </Stack>

        <Stack spacing={0.75} sx={{ display: { xs: "flex", sm: "none" }, alignItems: "flex-start" }}>
          <TreeChip label={`${ca ? "Comanda" : "Pedido"} #${o.id}`} kind="start" on />
          <TreeLink on down />
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", maxWidth: "100%" }}>
            <TreeChip label={ca ? "marge ≥ 18 %?" : "¿margen ≥ 18 %?"} kind="cond" on />
            <TreeLink label="no" on={lit.std} />
            <TreeChip label={ca ? "Enviament estàndard" : "Envío estándar"} kind="leaf" on={lit.std} />
          </Stack>
          <TreeLink label="sí" on={lit.d2} down />
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", maxWidth: "100%" }}>
            <TreeChip label={ca ? "Espanya?" : "¿España?"} kind="cond" on={lit.d2} />
            <TreeLink label="no" on={lit.intl} />
            <TreeChip label="Internacional" kind="leaf" on={lit.intl} />
          </Stack>
          <TreeLink label="sí" on={lit.free} down />
          <TreeChip label={ca ? "Express gratuït" : "Express gratis"} kind="leaf" on={lit.free} free />
        </Stack>

        <Box sx={{ display: { xs: "none", sm: "block" }, position: "relative", aspectRatio: "540 / 250", minHeight: 200, maxWidth: 680, mx: "auto" }}>
          <Box component="svg" viewBox="0 0 540 250" preserveAspectRatio="none" aria-hidden sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            {E.map(({ k, d }) => (
              <path key={k} d={d} fill="none" stroke={lit[k] ? tokens.petrol : tokens.line} strokeWidth={lit[k] ? 2 : 1.2} strokeDasharray={lit[k] ? "0" : "4 4"} style={{ transition: "stroke .3s" }} />
            ))}
          </Box>
          {E.filter((e) => e.lb && e.pt).map(({ k, lb, pt }) => (
            <Typography key={`l-${k}`} sx={{ position: "absolute", ...treePos(pt!), transform: "translate(-50%,-50%)", fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: lit[k] ? tokens.petrol : tokens.muted, bgcolor: tokens.win, px: 0.5 }}>{lb}</Typography>
          ))}
          <TreePill pt={P.start} label={`${ca ? "Comanda" : "Pedido"} #${o.id}`} kind="start" on />
          <TreePill pt={P.d1} label={ca ? "marge ≥ 18 %?" : "¿margen ≥ 18 %?"} kind="cond" on />
          <TreePill pt={P.d2} label={ca ? "Espanya?" : "¿España?"} kind="cond" on={lit.d2} />
          <TreePill pt={P.std} label={ca ? "Enviament estàndard" : "Envío estándar"} kind="leaf" on={lit.std} />
          <TreePill pt={P.intl} label="Internacional" kind="leaf" on={lit.intl} />
          <TreePill pt={P.free} label={ca ? "Express gratuït" : "Express gratis"} kind="leaf" on={lit.free} free />
        </Box>

        <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", mt: 1.5, px: 1.5, py: 1, borderRadius: 2, bgcolor: tokens.surface, overflowX: "auto" }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, whiteSpace: "nowrap" }}>{ca ? "decideix" : "decide"}</Typography>
          <Typography key={o.id} component={motion.span} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} sx={{ fontFamily: fonts.mono, fontSize: { xs: 11.5, sm: 11.5 }, color: tokens.ink, whiteSpace: "nowrap" }}>{o.line}</Typography>
        </Stack>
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
  const reduce = useReducedMotionSafe()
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
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, mb: 1 }}>{side === "Tienda" && ca ? "Botiga" : side}</Typography>
            {SKUS.map((r, i) => {
              const hot = !reduce && i === changedRow
              const val = i === changedRow ? newVal : r.erp
              return (
                <Box key={r.sku} component={motion.div} animate={hot ? { backgroundColor: ["rgba(14,122,95,0)", "rgba(14,122,95,0.12)", "rgba(14,122,95,0)"] } : {}} transition={{ duration: 1.6 }}
                  sx={{ display: "flex", alignItems: "center", gap: 1, py: 0.75, px: 0.5, borderRadius: 1 }}>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.ink, flex: 1 }}>{r.sku}</Typography>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: hot ? tokens.teal : tokens.body }}>{val}</Typography>
                  {side === "Tienda" && hot && <Box component="span" sx={{ color: tokens.teal, fontSize: 11.5 }}>✓</Box>}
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
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  return (
    <Frame tag={ca ? "feeds · catàleg → destinacions" : "feeds · catálogo → destinos"}>
      <Box sx={{ p: 2, display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)", alignItems: "center", gap: { xs: 1, sm: 1.5 }, minHeight: 150 }}>
        <Stack spacing={0.75}>
          {(ca ? ["Producte A", "Producte B", "Producte C"] : ["Producto A", "Producto B", "Producto C"]).map((p, i) => (
            <Box key={p} component={motion.div} initial={reduce ? false : { opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              sx={{ border: `1px solid ${tokens.lineSoft}`, borderRadius: 1, px: 1, py: 0.6 }}>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.body }}>{p}</Typography>
            </Box>
          ))}
        </Stack>
        <Box sx={{ textAlign: "center" }}>
          <Box sx={{ border: `1.5px solid ${tokens.petrol}`, borderRadius: 1.5, px: 1, py: 0.75 }}>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: tokens.petrol, whiteSpace: "nowrap" }}>transformar</Typography>
            <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{ca ? "codi" : "código"}</Typography>
          </Box>
        </Box>
        <Stack spacing={1} sx={{ alignItems: "flex-start" }}>
          {[siGoogle, siShopify, siWhatsapp].map((ic, i) => (
            <Box key={i} component={motion.div} initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.12 }}
              sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              <Box component="svg" viewBox="0 0 24 24" sx={{ width: 15, height: 15 }}><path d={ic.path} fill={tokens.muted} /></Box>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, lineHeight: 1.3, color: tokens.muted }}>{i === 0 ? "Google Shopping" : i === 1 ? "Shopify" : ca ? "Catàleg WA" : "Catálogo WA"}</Typography>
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
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  return (
    <Frame tag={ca ? "postcompra · seqüència" : "post-compra · secuencia"}>
      <Box sx={{ p: 2, minHeight: 150 }}>
        {(ca ? POST_CA : POST).map((s, i) => (
          <Stack key={s} direction="row" spacing={1.5} component={motion.div} initial={reduce ? false : { opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.25 }}
            sx={{ alignItems: "center", py: 0.9 }}>
            <Box sx={{ width: 20, height: 20, borderRadius: 999, bgcolor: `${tokens.teal}18`, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Box component="span" sx={{ color: tokens.teal, fontSize: 11.5 }}>✓</Box>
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
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  const pts = [12, 18, 15, 22, 19, 26, 24]
  const d = pts.map((p, i) => `${(i / (pts.length - 1)) * 100},${30 - p}`).join(" ")
  return (
    <Frame tag={ca ? "reporting · arriba sol" : "reporting · llega solo"}>
      <Box sx={{ p: 2, minHeight: 150 }}>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.petrol, mb: 1 }}>{ca ? `// informe setmanal · vendes i estoc` : `// informe semanal · ventas y stock`}</Typography>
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



export function RunLogConsole() {
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  const EV = [
    { x: 50, t: "09:41:02", es: "pedido", ca: "comanda", k: "ok" },
    { x: 150, t: "09:41:03", es: "ERP", ca: "ERP", k: "ok" },
    { x: 250, t: "09:41:05", es: "timeout ERP", ca: "timeout ERP", k: "err" },
    { x: 350, t: "09:41:07", es: "stock al día", ca: "estoc al dia", k: "ok" },
    { x: 460, t: "09:41:07", es: "aviso: resuelto", ca: "avís: resolt", k: "info" },
  ] as const
  const [nRaw, setN] = useState(0)
  const n = reduce ? EV.length + 1 : nRaw
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setN((v) => (v > EV.length ? 0 : v + 1)), n > EV.length ? 2600 : 850)
    return () => clearTimeout(t)
  }, [reduce, n, EV.length])
  const color = (k: string) => (k === "ok" ? tokens.green : k === "err" ? tokens.brick : tokens.petrol)
  const progressX = n === 0 ? 30 : EV[Math.min(n, EV.length) - 1].x
  const retryOn = n >= 4

  return (
    <Frame tag={ca ? "monitoratge · una fallada real" : "monitorización · un fallo real"} right={<LivePill label={ca ? "reintents + alertes" : "reintentos + alertas"} />}>
      <Box sx={{ p: { xs: 2, md: 2.5 } }}>
        <Box sx={{ position: "relative", aspectRatio: "520 / 190", mb: { xs: 5, sm: 0 } }}>
          <Box component="svg" viewBox="0 0 520 190" preserveAspectRatio="none" aria-hidden sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <line x1={30} y1={110} x2={490} y2={110} stroke={tokens.line} strokeWidth={1.2} strokeDasharray="4 4" />
            <line x1={30} y1={110} x2={progressX} y2={110} stroke={tokens.green} strokeWidth={2} style={{ transition: "all .5s" }} />
            {/* bucle de reintento: vuelve atrás por encima de la línea */}
            <path d="M 250 98 C 270 30, 330 30, 350 98" fill="none" stroke={retryOn ? tokens.ink : tokens.line} strokeWidth={1.4} strokeDasharray="5 4" style={{ transition: "stroke .3s" }} />
            <path d="M 344 90 L 350 98 L 356 89" fill="none" stroke={retryOn ? tokens.ink : tokens.line} strokeWidth={1.4} />
          </Box>
          <Typography sx={{ position: "absolute", left: `${(300 / 520) * 100}%`, top: `${(26 / 190) * 100}%`, transform: "translate(-50%,-50%)", fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: retryOn ? tokens.ink : tokens.muted, bgcolor: tokens.win, px: 0.75, whiteSpace: "nowrap" }}>
            {ca ? "reintent automàtic 1/3" : "reintento automático 1/3"}
          </Typography>
          {EV.map((e, i) => {
            const on = i < n
            const c = color(e.k)
            return (
              <Box key={e.t + e.k} sx={{ position: "absolute", left: `${(e.x / 520) * 100}%`, top: `${(110 / 190) * 100}%`, transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Box sx={{ width: { xs: 22, sm: 26 }, height: { xs: 22, sm: 26 }, borderRadius: 999, bgcolor: on ? c : tokens.win, border: `1.5px solid ${on ? c : tokens.line}`, display: "grid", placeItems: "center", transition: "all .3s" }}>
                  <Box component="svg" viewBox="0 0 12 12" aria-hidden sx={{ width: 10, height: 10 }}>
                    {e.k === "err"
                      ? <path d="M3 3l6 6M9 3l-6 6" stroke={on ? "#fff" : tokens.line} strokeWidth={1.8} strokeLinecap="round" />
                      : e.k === "info"
                        ? <path d="M6 1.8a3 3 0 0 1 3 3v2.4l1 1.6H2l1-1.6V4.8a3 3 0 0 1 3-3Zm-1.2 8.4h2.4" fill="none" stroke={on ? "#fff" : tokens.line} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
                        : <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke={on ? "#fff" : tokens.line} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />}
                  </Box>
                </Box>
              </Box>
            )
          })}
          {EV.map((e, i) => (
            // en móvil las etiquetas van en dos filas alternas (no caben en una) y
            // la última se alinea a la derecha para no salirse del lienzo
            <Box key={`lb-${e.t}-${e.k}`} sx={{ position: "absolute", top: { xs: `calc(${(150 / 190) * 100}% + ${i % 2 ? 32 : 0}px)`, sm: `${(150 / 190) * 100}%` },
              left: { xs: i === EV.length - 1 ? "auto" : `${(e.x / 520) * 100}%`, sm: `${(e.x / 520) * 100}%` }, right: { xs: i === EV.length - 1 ? 0 : "auto", sm: "auto" },
              transform: { xs: i === EV.length - 1 ? "none" : "translateX(-50%)", sm: "translateX(-50%)" }, textAlign: { xs: i === EV.length - 1 ? "right" : "center", sm: "center" }, opacity: i < n ? 1 : 0.4, transition: "opacity .3s" }}>
              <Typography sx={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.35, color: e.k === "err" && i < n ? tokens.brick : tokens.ink, whiteSpace: "nowrap" }}>{ca ? e.ca : e.es}</Typography>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, lineHeight: 1.35, color: tokens.muted }}>{e.t}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ mt: 1.5, pt: 1.25, borderTop: `1px solid ${tokens.lineSoft}`, display: "flex", justifyContent: "space-between", gap: 1, flexWrap: "wrap" }}>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{ca ? "es recupera sol · si no, t'avisa per WhatsApp" : "se recupera solo · si no, te avisa por WhatsApp"}</Typography>
          <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700, color: n > EV.length - 1 ? tokens.green : tokens.muted }}>{ca ? "0 comandes perdudes" : "0 pedidos perdidos"}</Typography>
        </Box>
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
  const reduce = useReducedMotionSafe()
  const ca = useLocale() === "ca"
  const [iRaw, setI] = useState(0)
  const i = reduce ? BULK.length : iRaw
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
          {(ca ? ["producte", "estoc", "descripció"] : ["producto", "stock", "descripción"]).map((h) => <Typography key={h} sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{h}</Typography>)}
        </Box>
        {(ca ? BULK_CA : BULK).map((r, k) => {
          const done = k < i
          const now = k === i
          return (
            <Box key={r.n} sx={{ display: "grid", gridTemplateColumns: "1.5fr 0.7fr 1fr", alignItems: "center", px: 1, py: 0.9, borderBottom: `1px solid ${tokens.lineSoft}` }}>
              <Typography sx={{ fontSize: 12.5, color: done ? tokens.ink : tokens.muted }}>{r.n}</Typography>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: done ? tokens.teal : tokens.muted }}>{done ? r.stock : "·"}</Typography>
              <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: done ? tokens.teal : now ? tokens.bronze : tokens.muted }}>{done ? "✓ generada" : now ? (ca ? "generant…" : "generando…") : (ca ? "a la cua" : "en cola")}</Typography>
            </Box>
          )
        })}
      </Box>
      <Box sx={{ borderTop: `1px solid ${tokens.lineSoft}`, px: 2, py: 1 }}>
        <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted }}>{ca ? `// injecció d'estoc + descripcions IA, tot el catàleg en lot` : `// inyección de stock + descripciones IA, todo el catálogo en lote`}</Typography>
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
