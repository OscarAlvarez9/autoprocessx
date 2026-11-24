// Markdown con frontmatter → documento Rich Text de Contentful.
// Lo usan scripts/publicar-articulos.mjs (subida a Contentful) y
// scripts/build-local-posts.mjs (artículos servidos desde el repo), para que
// un artículo se vea igual venga de donde venga.

import fs from "node:fs"

/* ---------- Markdown → Contentful rich text ---------- */

export const text = (value, marks = []) => ({ nodeType: "text", value, marks: marks.map((type) => ({ type })), data: {} })

// Inline: **negrita**, *cursiva* y [texto](url). Sin anidar enlaces dentro de negritas.
function inline(src) {
  const out = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g
  let last = 0, m
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(text(src.slice(last, m.index)))
    if (m[1] !== undefined) {
      out.push({ nodeType: "hyperlink", data: { uri: m[2] }, content: inlineMarks(m[1]) })
    } else if (m[3] !== undefined) out.push(text(m[3], ["bold"]))
    else out.push(text(m[4], ["italic"]))
    last = re.lastIndex
  }
  if (last < src.length) out.push(text(src.slice(last)))
  // Contentful exige que un párrafo empiece y acabe en texto, aunque sea vacío.
  if (!out.length || out[0].nodeType !== "text") out.unshift(text(""))
  if (out[out.length - 1].nodeType !== "text") out.push(text(""))
  return out
}
function inlineMarks(src) {
  const m = /^\*\*(.+)\*\*$/.exec(src)
  return [m ? text(m[1], ["bold"]) : text(src)]
}
const para = (s) => ({ nodeType: "paragraph", data: {}, content: inline(s) })

export function toRichText(md) {
  const lines = md.replace(/\r/g, "").split("\n")
  const content = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    const h = /^(#{2,4})\s+(.*)$/.exec(line)
    if (h) {
      content.push({ nodeType: `heading-${h[1].length}`, data: {}, content: inline(h[2].trim()) })
      i++; continue
    }
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+[.)]\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]\s+/.test(line)
      const items = []
      while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+[.)]\s+/.test(lines[i]))) {
        items.push(lines[i].replace(/^\s*(?:[-*]|\d+[.)])\s+/, ""))
        i++
      }
      content.push({
        nodeType: ordered ? "ordered-list" : "unordered-list", data: {},
        content: items.map((it) => ({ nodeType: "list-item", data: {}, content: [para(it)] })),
      })
      continue
    }
    if (/^\s*\|/.test(line)) {
      const rows = []
      while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++ }
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim())
      const body = rows.filter((r) => !/^\s*\|?\s*:?-{3,}/.test(r))
      content.push({
        nodeType: "table", data: {},
        content: body.map((r, ri) => ({
          nodeType: "table-row", data: {},
          content: cells(r).map((c) => ({ nodeType: ri === 0 ? "table-header-cell" : "table-cell", data: {}, content: [para(c)] })),
        })),
      })
      continue
    }
    // Párrafo: une líneas seguidas hasta una línea en blanco o un bloque.
    const buf = [line.trim()]
    i++
    while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|\s*[-*]\s|\s*\d+[.)]\s|\s*\|)/.test(lines[i])) { buf.push(lines[i].trim()); i++ }
    content.push(para(buf.join(" ")))
  }
  return { nodeType: "document", data: {}, content }
}

export function parseFile(file) {
  const raw = fs.readFileSync(file, "utf8")
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw)
  if (!m) throw new Error(`Sin frontmatter: ${file}`)
  const fm = {}
  for (const l of m[1].split("\n")) {
    const kv = /^(\w+):\s*(.*)$/.exec(l)
    if (kv) fm[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, "")
  }
  return { fm, body: m[2] }
}


/** Palabras del cuerpo, igual que countWords de lib/contentful.ts. */
export function countWords(doc) {
  let n = 0
  const walk = (node) => {
    if (node.nodeType === "text") n += node.value.trim().split(/\s+/).filter(Boolean).length
    node.content?.forEach(walk)
  }
  walk(doc)
  return n
}
