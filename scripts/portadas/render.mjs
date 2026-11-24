#!/usr/bin/env node
// Renderiza una escena definida en JSON (content/portadas/*.json) a SVG.
//
//   node scripts/portadas/render.mjs <escena.json> <salida.svg> [--t=1.5]
//
// Sin --t sale la imagen terminada (portada del blog). Con --t=segundos sale
// el fotograma de ese instante: cada trazo del boceto se dibuja entre su `t`
// y `t + dur`, así que el mismo JSON sirve para portadas y para vídeos.
// El trazo "a mano" es determinista: depende de `seed`, no del azar.
// Formato de la escena: content/portadas/README.md

import fs from "node:fs"

const [src, out] = process.argv.slice(2).filter((a) => !a.startsWith("--"))
const tArg = process.argv.find((a) => a.startsWith("--t="))
const T = tArg ? Number(tArg.split("=")[1]) : Infinity
const scene = JSON.parse(fs.readFileSync(src, "utf8"))
const [W, H] = scene.size ?? [1536, 1024]

/* ---------- paleta (tokens de la marca) ---------- */
const C = {
  desk0: "#081A17", desk1: "#10302B", deskLine: "#1C4640",
  paper: "#F6F1E3", paperEdge: "#E6DEC8",
  ink: "#1F2A27", inkSoft: "#5E6B63", accent: "#0F8A5E", butter: "#F2D477", red: "#C9563F",
  kraft: "#B48A5A", kraftD: "#8E6A42", metal: "#9AA3A0", metalD: "#5F6966", wood: "#D9B27C",
  ...(scene.palette ?? {}),
}

/* ---------- azar determinista ---------- */
let s0 = scene.seed ?? 1
const rnd = () => ((s0 = (s0 * 16807) % 2147483647) / 2147483647)
const jit = (a) => (rnd() - 0.5) * 2 * a

/* ---------- progreso de cada trazo (fotogramas) ---------- */
const prog = (el) => {
  if (!Number.isFinite(T)) return 1
  const t = el.t ?? 0, d = el.dur ?? 0.6
  return Math.max(0, Math.min(1, (T - t) / d))
}
// Trazo con pathLength=1: dasharray recorta el dibujo según el progreso.
const drawAttrs = (p) => (p >= 1 ? "" : ` pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - p).toFixed(4)}"`)

/* ---------- primitivas a mano alzada ---------- */
const R = (n) => Math.round(n * 10) / 10
// Segmento con una ligera curva y sobrepasado en los extremos, como a lápiz.
function handSeg(x1, y1, x2, y2, rough = 1) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1
  const ux = dx / len, uy = dy / len, nx = -uy, ny = ux
  const o = 2.2 * rough
  const ax = x1 - ux * o + jit(o), ay = y1 - uy * o + jit(o)
  const bx = x2 + ux * o + jit(o), by = y2 + uy * o + jit(o)
  const bend = jit(Math.min(6, len * 0.02) * rough)
  const cx = (ax + bx) / 2 + nx * bend, cy = (ay + by) / 2 + ny * bend
  return `M${R(ax)} ${R(ay)} Q${R(cx)} ${R(cy)} ${R(bx)} ${R(by)}`
}
const handPoly = (pts, close = false, rough = 1) => {
  const P = close ? [...pts, pts[0]] : pts
  return P.slice(1).map((p, i) => handSeg(P[i][0], P[i][1], p[0], p[1], rough)).join(" ")
}
// Curva suave por puntos (Catmull-Rom → Bézier), con temblor ligero.
function handCurve(pts, rough = 1) {
  const P = pts.map(([x, y]) => [x + jit(1.2 * rough), y + jit(1.2 * rough)])
  let d = `M${R(P[0][0])} ${R(P[0][1])}`
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] ?? P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] ?? p2
    d += ` C${R(p1[0] + (p2[0] - p0[0]) / 6)} ${R(p1[1] + (p2[1] - p0[1]) / 6)} ${R(p2[0] - (p3[0] - p1[0]) / 6)} ${R(p2[1] - (p3[1] - p1[1]) / 6)} ${R(p2[0])} ${R(p2[1])}`
  }
  return d
}
const handEllipse = (cx, cy, rx, ry, rough = 1) => {
  // Radio con una sola ondulación lenta (no ruido por punto): parece trazado
  // a pulso, sin aristas. Se cierra con un pequeño solape, como a lápiz.
  const n = 64, pts = []
  const start = rnd() * Math.PI * 2, wob = jit(0.035 * rough), ph = rnd() * Math.PI * 2
  for (let i = 0; i <= n + 3; i++) {
    const a = start + (i / n) * Math.PI * 2
    const k = 1 + wob * Math.sin(a * 2 + ph) + (i > n ? 0.03 : 0)
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k])
  }
  return handCurve(pts, 0)
}
const stroke = (d, el, color, width) => {
  const p = prog(el)
  if (p <= 0) return ""
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${el.opacity ?? 0.92}"${drawAttrs(p)}/>`
}
const colorOf = (el, def = C.ink) => (el.color ? C[el.color] ?? el.color : def)

/* ---------- elementos del boceto (coordenadas del papel) ---------- */
function drawEl(el) {
  const col = colorOf(el), w = el.width ?? 2.6, r = el.rough ?? 1
  switch (el.type) {
    case "box": {
      const { x, y, w: bw, h: bh } = el
      let s = ""
      if (el.fill) {
        const p = prog(el)
        if (p > 0) s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${colorOf({ color: el.fill })}" opacity="${0.22 * p}"/>`
      }
      s += stroke(handPoly([[x, y], [x + bw, y], [x + bw, y + bh], [x, y + bh]], true, r), el, col, w)
      if (el.scribble) s += drawEl({ ...el, type: "scribble", x: x + 14, y: y + 16, w: bw - 28, lines: el.scribble, color: el.scribbleColor ?? "inkSoft", width: 1.8 })
      return s
    }
    case "line": return stroke(handPoly(el.points, false, r), el, col, w)
    case "curve": return stroke(handCurve(el.points, r), el, col, w)
    case "arrow": {
      const pts = el.points, d = el.curve ? handCurve(pts, r) : handPoly(pts, false, r)
      const [ax, ay] = pts[pts.length - 2], [bx, by] = pts[pts.length - 1]
      const ang = Math.atan2(by - ay, bx - ax), L = el.head ?? 16
      const h1 = [bx - Math.cos(ang - 0.45) * L, by - Math.sin(ang - 0.45) * L]
      const h2 = [bx - Math.cos(ang + 0.45) * L, by - Math.sin(ang + 0.45) * L]
      const head = handSeg(h1[0], h1[1], bx, by, 0.5) + " " + handSeg(bx, by, h2[0], h2[1], 0.5)
      const headEl = { ...el, t: (el.t ?? 0) + (el.dur ?? 0.6) * 0.85, dur: 0.15 }
      return stroke(d, el, col, w) + stroke(head, headEl, col, w)
    }
    case "circle": {
      let s = ""
      if (el.fill) { const p = prog(el); if (p > 0) s += `<ellipse cx="${el.x}" cy="${el.y}" rx="${el.r}" ry="${el.ry ?? el.r}" fill="${colorOf({ color: el.fill })}" opacity="${0.25 * p}"/>` }
      return s + stroke(handEllipse(el.x, el.y, el.r, el.ry ?? el.r, r), el, col, w)
    }
    case "check": {
      const { x, y } = el, z = el.size ?? 22
      return stroke(handPoly([[x, y + z * 0.5], [x + z * 0.38, y + z], [x + z, y - z * 0.1]], false, 0.6), el, colorOf(el, C.accent), el.width ?? 3.2)
    }
    case "cross": {
      const { x, y } = el, z = el.size ?? 20
      return stroke(handSeg(x, y, x + z, y + z, 0.5) + " " + handSeg(x + z, y, x, y + z, 0.5), el, colorOf(el, C.red), el.width ?? 3)
    }
    case "scribble": {
      // "Escritura" ilegible: ondas cortas por renglón, de ancho variable.
      const n = el.lines ?? 3, lh = el.lh ?? 16
      let d = ""
      for (let i = 0; i < n; i++) {
        const y = el.y + i * lh, len = el.w * (i === n - 1 ? 0.45 + rnd() * 0.3 : 0.75 + rnd() * 0.25)
        let x = el.x, pts = [[x, y]]
        while (x < el.x + len) { x += 7 + rnd() * 6; pts.push([x, y + jit(3.2)]) }
        d += handCurve(pts, 0.6) + " "
      }
      return stroke(d, el, colorOf(el, C.inkSoft), el.width ?? 1.8)
    }
    case "grid": {
      const { x, y, cols, rows, cw, ch } = el
      const segs = []
      for (let i = 0; i <= cols; i++) segs.push(handSeg(x + i * cw, y, x + i * cw, y + rows * ch, 0.5))
      for (let j = 0; j <= rows; j++) segs.push(handSeg(x, y + j * ch, x + cols * cw, y + j * ch, 0.5))
      return stroke(segs.join(" "), el, col, el.width ?? 1.8)
    }
    case "dot": {
      const p = prog(el)
      return p > 0 ? `<circle cx="${el.x}" cy="${el.y}" r="${(el.r ?? 6) * p}" fill="${colorOf(el, C.accent)}"/>` : ""
    }
    case "pin": {
      const p = prog(el)
      if (p <= 0) return ""
      const rr = (el.r ?? 9) * Math.min(1, p * 1.4)
      return `<circle cx="${el.x + 2}" cy="${el.y + 3}" r="${rr}" fill="#000" opacity=".18"/><circle cx="${el.x}" cy="${el.y}" r="${rr}" fill="${colorOf(el, C.butter)}"/><circle cx="${el.x - rr * 0.3}" cy="${el.y - rr * 0.3}" r="${rr * 0.3}" fill="#fff" opacity=".55"/>`
    }
    default: return ""
  }
}

/* ---------- objetos sobre la mesa (vista cenital, coordenadas del lienzo) ---------- */
const shadow = (inner, dx = 10, dy = 14, blur = "soft") => `<g filter="url(#${blur})" opacity=".55" transform="translate(${dx} ${dy})">${inner}</g>`
function drawProp(pr) {
  const rot = pr.angle ?? 0
  const g = (inner) => `<g transform="translate(${pr.x} ${pr.y}) rotate(${rot}) scale(${pr.scale ?? 1})">${inner}</g>`
  switch (pr.type) {
    case "mug": {
      const r = pr.r ?? 90
      const body = `<circle r="${r}" fill="#22302C"/><path d="M${r - 6} -22 q${r * 0.55} 0 ${r * 0.55} 22 q0 22 -${r * 0.55} 22" fill="none" stroke="#22302C" stroke-width="18" stroke-linecap="round"/>`
      return g(shadow(`<circle r="${r}" fill="#000"/>`, 12, 16) + body + `<circle r="${r * 0.82}" fill="#2B1C12"/><circle r="${r * 0.82}" fill="url(#coffee)"/><ellipse cx="${-r * 0.25}" cy="${-r * 0.3}" rx="${r * 0.28}" ry="${r * 0.12}" fill="#fff" opacity=".08" transform="rotate(-25)"/>`)
    }
    case "pencil": {
      const L = pr.len ?? 420, wd = 16
      return g(shadow(`<rect x="0" y="${-wd / 2}" width="${L}" height="${wd}" rx="3" fill="#000"/>`, 8, 10) +
        `<rect x="0" y="${-wd / 2}" width="${L - 48}" height="${wd}" fill="${C.butter}"/><rect x="0" y="${-wd / 2}" width="${L - 48}" height="${wd / 3}" fill="#fff" opacity=".25"/>` +
        `<rect x="-26" y="${-wd / 2}" width="28" height="${wd}" fill="${C.metal}"/><rect x="-46" y="${-wd / 2}" width="22" height="${wd}" rx="5" fill="#C98A8A"/>` +
        `<path d="M${L - 48} ${-wd / 2} L${L} 0 L${L - 48} ${wd / 2} Z" fill="${C.wood}"/><path d="M${L - 14} -3 L${L} 0 L${L - 14} 3 Z" fill="${C.ink}"/>`)
    }
    case "lens": {
      const r = pr.r ?? 70
      return g(shadow(`<circle r="${r}" fill="#000"/><rect x="${r - 6}" y="-11" width="${r * 1.6}" height="22" rx="10" fill="#000"/>`, 10, 14) +
        `<rect x="${r - 6}" y="-11" width="${r * 1.6}" height="22" rx="10" fill="#3A2A1C"/><circle r="${r}" fill="#fff" opacity=".07"/><circle r="${r}" fill="none" stroke="#B8954F" stroke-width="12"/><path d="M${-r * 0.5} ${-r * 0.35} A${r * 0.62} ${r * 0.62} 0 0 1 ${r * 0.1} ${-r * 0.6}" fill="none" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>`)
    }
    case "clip": {
      const w = pr.w ?? 90
      return g(shadow(`<rect x="${-w / 2}" y="-26" width="${w}" height="40" rx="6" fill="#000"/>`, 6, 8) +
        `<rect x="${-w / 2}" y="-26" width="${w}" height="40" rx="6" fill="#1A1D1C"/><path d="M${-w * 0.32} -26 q0 -40 ${w * 0.32} -40 q${w * 0.32} 0 ${w * 0.32} 40" fill="none" stroke="${C.metal}" stroke-width="5"/>`)
    }
    case "card": {
      const w = pr.w ?? 190, h = pr.h ?? 120
      return g(shadow(`<rect width="${w}" height="${h}" fill="#000"/>`, 6, 9) + `<rect width="${w}" height="${h}" fill="${C.paper}"/><line x1="12" y1="26" x2="${w - 12}" y2="26" stroke="${C.red}" stroke-width="1.5" opacity=".6"/>` +
        [44, 62, 80, 98].filter((y) => y < h - 8).map((y) => `<line x1="12" y1="${y}" x2="${w - 12}" y2="${y}" stroke="#9CB7C9" stroke-width="1" opacity=".55"/>`).join(""))
    }
    case "box": {
      const w = pr.w ?? 200, h = pr.h ?? 150, open = pr.open
      return g(shadow(`<rect width="${w}" height="${h}" fill="#000"/>`, 10, 14) +
        `<rect width="${w}" height="${h}" fill="${C.kraft}"/>` +
        (open
          ? `<rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="${C.kraftD}"/><rect x="14" y="14" width="${w - 28}" height="18" fill="#000" opacity=".25"/>`
          : `<line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="${C.kraftD}" stroke-width="3"/><rect x="${w / 2 - 18}" y="0" width="36" height="${h}" fill="#D8C29A" opacity=".55"/>`))
    }
    case "tag": {
      const w = pr.w ?? 110, h = pr.h ?? 64
      return g(shadow(`<path d="M0 0 H${w - 20} L${w} ${h / 2} L${w - 20} ${h} H0 Z" fill="#000"/>`, 6, 8) +
        `<path d="M0 0 H${w - 20} L${w} ${h / 2} L${w - 20} ${h} H0 Z" fill="${C.paper}"/><circle cx="${w - 24}" cy="${h / 2}" r="6" fill="${C.desk1}"/>` +
        (pr.string ? `<path d="M${w - 24} ${h / 2} q60 -10 ${pr.string} ${30}" fill="none" stroke="${C.paperEdge}" stroke-width="2"/>` : ""))
    }
    case "envelope": {
      const w = pr.w ?? 230, h = pr.h ?? 150
      return g(shadow(`<rect width="${w}" height="${h}" fill="#000"/>`, 8, 10) + `<rect width="${w}" height="${h}" fill="#EDE5D0"/><path d="M0 0 L${w / 2} ${h * 0.55} L${w} 0" fill="none" stroke="#C9BEA2" stroke-width="2.5"/>`)
    }
    case "chain": {
      const n = pr.links ?? 6, lw = 46, lh = 26
      let s = ""
      for (let i = 0; i < n; i++) s += `<ellipse cx="${i * lw * 0.72}" cy="0" rx="${lw / 2}" ry="${(i % 2 ? lh * 0.38 : lh) / 2}" fill="none" stroke="${i % 2 ? C.metalD : C.metal}" stroke-width="7"/>`
      return g(shadow(s, 6, 8) + s)
    }
    case "bag": {
      const w = pr.w ?? 170, h = pr.h ?? 200
      return g(shadow(`<rect width="${w}" height="${h}" fill="#000"/>`, 10, 12) + `<rect width="${w}" height="${h}" fill="${C.kraft}"/><rect width="${w}" height="${h * 0.12}" fill="${C.kraftD}"/><path d="M${w * 0.3} ${h * 0.05} q${w * 0.2} -${h * 0.3} ${w * 0.4} 0" fill="none" stroke="${C.kraftD}" stroke-width="6"/>`)
    }
    case "notebook": {
      const w = pr.w ?? 300, h = pr.h ?? 380
      return g(shadow(`<rect width="${w}" height="${h}" rx="8" fill="#000"/>`) + `<rect width="${w}" height="${h}" rx="8" fill="#1E3B36"/><rect x="${w - 26}" width="10" height="${h}" fill="#000" opacity=".25"/>`)
    }
    case "laptop": {
      const w = pr.w ?? 520, h = pr.h ?? 340
      return g(shadow(`<rect width="${w}" height="${h}" rx="18" fill="#000"/>`) + `<rect width="${w}" height="${h}" rx="18" fill="#2A3331"/><rect width="${w}" height="${h}" rx="18" fill="url(#sheen)"/>`)
    }
    default: return ""
  }
}

/* ---------- papel ---------- */
function drawPaper(p) {
  const { x, y, w, h } = p, rot = p.rotate ?? 0
  let base = `<rect width="${w}" height="${h}" rx="3" fill="${C.paper}"/><rect width="${w}" height="${h}" rx="3" fill="url(#paperShade)"/><rect width="${w}" height="${h}" rx="3" filter="url(#grain)" opacity=".5"/>`
  if (p.kind === "notebook") base += [...Array(Math.floor(h / 34))].map((_, i) => `<line x1="0" y1="${60 + i * 34}" x2="${w}" y2="${60 + i * 34}" stroke="#9CB7C9" stroke-width="1" opacity=".35"/>`).join("") + `<line x1="70" y1="0" x2="70" y2="${h}" stroke="${C.red}" stroke-width="1.5" opacity=".35"/>`
  if (p.kind === "grid") base += [...Array(Math.floor(w / 32))].map((_, i) => `<line x1="${i * 32}" y1="0" x2="${i * 32}" y2="${h}" stroke="#9CB7C9" stroke-width=".8" opacity=".3"/>`).join("") + [...Array(Math.floor(h / 32))].map((_, i) => `<line x1="0" y1="${i * 32}" x2="${w}" y2="${i * 32}" stroke="#9CB7C9" stroke-width=".8" opacity=".3"/>`).join("")
  const board = p.kind === "clipboard" ? `<rect x="-34" y="-60" width="${w + 68}" height="${h + 94}" rx="16" fill="#6B4A2E"/><rect x="-34" y="-60" width="${w + 68}" height="${h + 94}" rx="16" fill="url(#sheen)"/>` : ""
  const clamp = p.kind === "clipboard" ? `<rect x="${w / 2 - 90}" y="-74" width="180" height="56" rx="10" fill="${C.metal}"/><rect x="${w / 2 - 90}" y="-74" width="180" height="18" rx="9" fill="#fff" opacity=".25"/>` : ""
  const sh = shadow(`<rect x="${p.kind === "clipboard" ? -34 : 0}" y="${p.kind === "clipboard" ? -60 : 0}" width="${p.kind === "clipboard" ? w + 68 : w}" height="${p.kind === "clipboard" ? h + 94 : h}" rx="6" fill="#000"/>`, 18, 26, "wide")
  const drawing = (scene.drawing ?? []).map(drawEl).join("")
  return `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})">${sh}${board}${base}${clamp}${drawing}</g>`
}

/* ---------- escena ---------- */
const light = scene.light ?? { x: 0.22, y: 0.18 }
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <radialGradient id="desk" cx="${light.x}" cy="${light.y}" r="1.05"><stop offset="0" stop-color="${C.desk1}"/><stop offset=".55" stop-color="#0E2723"/><stop offset="1" stop-color="${C.desk0}"/></radialGradient>
  <radialGradient id="warm" cx="${light.x}" cy="${light.y}" r=".75"><stop offset="0" stop-color="${C.butter}" stop-opacity=".22"/><stop offset="1" stop-color="${C.butter}" stop-opacity="0"/></radialGradient>
  <radialGradient id="vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <linearGradient id="paperShade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#7A6A45" stop-opacity=".18"/></linearGradient>
  <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="coffee" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#5A3A22"/><stop offset="1" stop-color="#1E120A"/></radialGradient>
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="wide" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${scene.seed ?? 1}"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .40  0 0 0 0 .30  0 0 0 .22 0"/></filter>
  <filter id="woodgrain"><feTurbulence type="fractalNoise" baseFrequency=".0025 .035" numOctaves="2" seed="${(scene.seed ?? 1) + 3}"/><feColorMatrix values="0 0 0 0 .06  0 0 0 0 .2  0 0 0 0 .18  0 0 0 .22 0"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#desk)"/>
<rect width="${W}" height="${H}" filter="url(#woodgrain)"/>
${(scene.propsUnder ?? []).map(drawProp).join("")}
${scene.paper ? drawPaper(scene.paper) : ""}
${(scene.props ?? []).map(drawProp).join("")}
<rect width="${W}" height="${H}" fill="url(#warm)"/>
<rect width="${W}" height="${H}" fill="url(#vignette)"/>
</svg>`
fs.writeFileSync(out, svg)
