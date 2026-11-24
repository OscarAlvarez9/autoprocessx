#!/usr/bin/env node
// Genera lib/localPosts.generated.json con los artículos escritos en el repo
// (content/articulos/<lote>/<slug>.md). Cada uno se convierte al mismo Rich
// Text que usa Contentful, y su portada se copia a public/blog/<slug>.jpg.
// El JSON se importa en el código: en producción no se lee ningún archivo.
//
//   node scripts/build-local-posts.mjs
//
// Frontmatter que se usa: slug, titulo, metadescripcion, fecha (YYYY-MM-DD) y
// categoria (por defecto "seo"). El title SEO vive en lib/postSeo.ts.

import fs from "node:fs"
import path from "node:path"
import { parseFile, toRichText, countWords } from "./lib/markdown.mjs"

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const SRC = path.join(ROOT, "content/articulos")
const OUT = path.join(ROOT, "lib/localPosts.generated.json")
const PUBLIC = path.join(ROOT, "public/blog")
fs.mkdirSync(PUBLIC, { recursive: true })

const posts = []
for (const lote of fs.readdirSync(SRC).sort()) {
  const dir = path.join(SRC, lote)
  if (!fs.statSync(dir).isDirectory()) continue
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md")).sort()) {
    const { fm, body } = parseFile(path.join(dir, f))
    if (!fm.slug || !fm.titulo || !fm.metadescripcion || !fm.fecha) throw new Error(`${lote}/${f}: falta slug, titulo, metadescripcion o fecha`)
    const doc = toRichText(body)
    const coverSrc = [".jpg", ".png"].map((e) => path.join(dir, "portadas", fm.slug + e)).find((p) => fs.existsSync(p))
    let cover
    if (coverSrc) {
      const name = fm.slug + path.extname(coverSrc)
      fs.copyFileSync(coverSrc, path.join(PUBLIC, name))
      cover = `/blog/${name}`
    }
    posts.push({
      post: {
        slug: fm.slug,
        title: fm.titulo,
        excerpt: fm.metadescripcion,
        category: fm.categoria || "seo",
        date: fm.fecha,
        readingMinutes: Math.max(1, Math.round(countWords(doc) / 220)),
        ...(cover && { cover }),
        tags: [],
        author: "SEOscar",
      },
      body: doc,
    })
  }
}
posts.sort((a, b) => b.post.date.localeCompare(a.post.date) || a.post.slug.localeCompare(b.post.slug))
fs.writeFileSync(OUT, JSON.stringify(posts) + "\n")
console.log(`${posts.length} artículos → ${path.relative(ROOT, OUT)}`)
