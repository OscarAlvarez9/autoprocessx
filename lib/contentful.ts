import { createClient } from "contentful"
import { CATEGORIES, CATEGORY_ALIASES, CATEGORY_FALLBACK } from "./blogCategories"
import { POST_SEO } from "./postSeo"
import { localPosts, getLocalPost, mergePosts } from "./localPosts"
import type { Document } from "@contentful/rich-text-types"
import {
    blogPosts as seedPosts,
    getPostSeed,
    retiredPostSlugs,
    sortedSeedPosts,
    type BlogPost,
    type CategorySlug,
} from "./blog"

const SPACE_ID = process.env.CONTENTFUL_SPACE_ID
const DELIVERY_TOKEN = process.env.CONTENTFUL_DELIVERY_TOKEN
const PREVIEW_TOKEN = process.env.CONTENTFUL_PREVIEW_TOKEN
const ENVIRONMENT = process.env.CONTENTFUL_ENVIRONMENT ?? "master"
const CONTENT_TYPE = process.env.CONTENTFUL_CONTENT_TYPE ?? "articulo"

const isConfigured = Boolean(SPACE_ID && DELIVERY_TOKEN)

export const contentfulConfigured = isConfigured

const deliveryClient = isConfigured
    ? createClient({
          space: SPACE_ID!,
          accessToken: DELIVERY_TOKEN!,
          environment: ENVIRONMENT,
      })
    : null

const previewClient =
    isConfigured && PREVIEW_TOKEN
        ? createClient({
              space: SPACE_ID!,
              accessToken: PREVIEW_TOKEN,
              environment: ENVIRONMENT,
              host: "preview.contentful.com",
          })
        : null

const getClient = (preview = false) => {
    if (preview && previewClient) return previewClient
    return deliveryClient
}

/**
 * Contentful content type (default ID: `articulo`, override via CONTENTFUL_CONTENT_TYPE env).
 *
 * Field IDs (Spanish):
 *  - titulo          (Short text · required)
 *  - slug            (Short text · required · unique)
 *  - fecha           (Date · required)
 *  - categoria       (Short text · required · valid values: "seo" | "geo" | "automatizaciones" | "agentes-ia" | "ia-empresas")
 *  - imagen          (Media · single asset · optional)
 *  - metadescripcion (Long text · required · used as excerpt and meta description)
 *  - texto           (Rich Text · required · article body)
 *
 * Optional/derived: tags & author default; readingMinutes auto-calculated from `texto`.
 */
interface RawFields {
    titulo?: string
    slug?: string
    metadescripcion?: string
    categoria?: unknown
    fecha?: string
    imagen?: { fields?: { file?: { url?: string } } }
    /** May be Rich Text (Document) or plain Long Text (string) depending on Contentful field type. */
    texto?: Document | string
    /** Common alternative field names — tried as fallback if `texto` is empty */
    cuerpo?: Document | string
    contenido?: Document | string
    body?: Document | string
    content?: Document | string
    descripcion?: Document | string
    /** Optional extras if you ever add them */
    tags?: string[]
    autor?: string
    minutosLectura?: number
    [key: string]: unknown
}

// AutoProcessX es el nombre anterior de SEOscar. Los artículos escritos con
// esa marca se publican con la actual: se cambia en cualquier texto del post
// (cuerpo, título, resumen, firma). Variantes vistas en Contentful:
// "AutoProcessX", "AutoProcess X" y "Auto Process BCN".
const OLD_BRAND = /Auto\s?Process(?:\s?X|\s+BCN)/g

function rebrand<T>(value: T): T {
    if (typeof value === "string") return value.replace(OLD_BRAND, "SEOscar") as T
    if (Array.isArray(value)) return value.map(rebrand) as T
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rebrand(v)])) as T
    }
    return value
}

// Enlaces internos que los artículos traen escritos a mano y que hoy dan 404
// o pasan por una redirección: se reescriben a su destino final. También se
// pasan a ruta relativa los enlaces absolutos a la propia web (o al dominio
// antiguo), para que no salgan de la página en una pestaña nueva.
const INTERNAL_LINKS: Record<string, string> = {
    "/contacto": "/diagnostico",
    "/tecnologia": "/metodo",
    "/que-es-geo": "/blog/que-es-geo",
    "/servicios/ai-chatbot": "/servicios/agente-ventas-ia",
    "/servicios/aplicaciones-ia": "/servicios/a-medida",
    "/servicios/geo-seo-generative-engine-optimization": "/posicionamiento-geo",
    "/servicios/automatizacion": "/servicios/automatizaciones",
    "/servicios/seo-geo": "/servicios/crecimiento-ecommerce",
    "/servicios": "/servicios/crecimiento-ecommerce",
    "/pricing": "/diagnostico",
}
const OWN_HOST = /^https?:\/\/(?:www\.)?(?:seoscar|autoprocessx)\.com(?=\/|$)/i

function fixLink(uri: string): string {
    const rel = uri.replace(OWN_HOST, "") || "/"
    if (rel === uri && !uri.startsWith("/")) return uri
    const [path, rest = ""] = rel.split(/(?=[?#])/)
    const clean = path.length > 1 ? path.replace(/\/$/, "") : path
    return (INTERNAL_LINKS[clean] ?? clean) + rest
}

type RtNode = { nodeType: string; data?: { uri?: string }; content?: RtNode[] }

// El cuerpo trae encabezados al nivel que eligió quien lo escribió: H1 que
// duplican el de la página y saltos de H1 a H3. Se renumeran: el nivel más
// alto que use el artículo pasa a H2 y el resto le sigue sin huecos.
function normalizeBody(doc: Document): Document {
    const used = new Set<number>()
    const scan = (n: RtNode) => {
        const m = /^heading-(\d)$/.exec(n.nodeType)
        if (m) used.add(Number(m[1]))
        n.content?.forEach(scan)
    }
    scan(doc as unknown as RtNode)
    const order = [...used].sort()
    const level = (l: number) => Math.min(2 + order.indexOf(l), 6)
    const walk = (n: RtNode): RtNode => {
        const m = /^heading-(\d)$/.exec(n.nodeType)
        const next: RtNode = { ...n }
        if (m) next.nodeType = `heading-${level(Number(m[1]))}`
        if (n.nodeType === "hyperlink" && n.data?.uri) next.data = { ...n.data, uri: fixLink(n.data.uri) }
        if (n.content) next.content = n.content.map(walk)
        return next
    }
    return walk(doc as unknown as RtNode) as unknown as Document
}

const extractBody = (fields: RawFields): Document | string | undefined => {
    const body = rebrand(
        fields.texto ??
        fields.cuerpo ??
        fields.contenido ??
        fields.body ??
        fields.content ??
        fields.descripcion
    )
    return body && typeof body === "object" && Array.isArray(body.content) ? normalizeBody(body) : body
}

interface RawEntry {
    fields: RawFields
}

interface RawCollection {
    items: RawEntry[]
}

const buildCoverUrl = (asset?: RawFields["imagen"]): string | undefined => {
    const url = asset?.fields?.file?.url
    if (!url || typeof url !== "string") return undefined
    return url.startsWith("//") ? `https:${url}` : url
}

/** Walk a Rich Text Document or plain string and return total word count. */
const countWords = (input?: Document | string): number => {
    if (!input) return 0
    if (typeof input === "string") {
        return input.trim().split(/\s+/).filter(Boolean).length
    }
    let count = 0
    const walk = (node: unknown) => {
        if (!node || typeof node !== "object") return
        const n = node as { nodeType?: string; value?: string; content?: unknown[] }
        if (n.nodeType === "text" && typeof n.value === "string") {
            count += n.value.trim().split(/\s+/).filter(Boolean).length
        }
        if (Array.isArray(n.content)) n.content.forEach(walk)
    }
    walk(input)
    return count
}

// Las categorías y sus alias viven en lib/blogCategories.ts, que también usa
// next.config.ts para generar las redirecciones. Una sola lista, sin copias.
const VALID_CATEGORIES: readonly CategorySlug[] = CATEGORIES

/**
 * Normalize any string into a URL-safe slug:
 * lowercases, strips accents/diacritics (á→a, ñ→n), and collapses
 * any run of non-alphanumeric chars into a single hyphen.
 */
const slugify = (raw?: string): string =>
    (raw ?? "")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")

const extractCategoryString = (raw: unknown): string | undefined => {
    if (!raw) return undefined
    if (typeof raw === "string") return raw
    if (Array.isArray(raw)) return extractCategoryString(raw[0])
    if (typeof raw === "object") {
        const o = raw as Record<string, unknown>
        // Reference entry: { fields: { slug, name } }
        const fields = o.fields as Record<string, unknown> | undefined
        if (fields?.slug && typeof fields.slug === "string") return fields.slug
        if (fields?.name && typeof fields.name === "string") return fields.name
        // Tag reference: { sys: { id } }
        const sys = o.sys as Record<string, unknown> | undefined
        if (sys?.id && typeof sys.id === "string") return sys.id
    }
    return undefined
}

const normalizeCategory = (raw: unknown): CategorySlug => {
    const value = extractCategoryString(raw)
    if (!value) return CATEGORY_FALLBACK
    const slug = slugify(value)
    if (VALID_CATEGORIES.includes(slug as CategorySlug)) return slug as CategorySlug
    if (slug in CATEGORY_ALIASES) return CATEGORY_ALIASES[slug]
    return CATEGORY_FALLBACK
}

// Slugs de Contentful que se publican con otro nombre (el de Contentful está
// mal y no se puede editar desde aquí). El viejo redirige al nuevo desde
// lib/blog-retired.json, y la búsqueda del post traduce el nuevo al viejo.
const SLUG_RENAMES: Record<string, string> = {
    "slug-segun-noticia": "chatgpt-shopping-tienda-online",
}
const cleanSlug = (raw?: string) => {
    const s = slugify(raw)
    return SLUG_RENAMES[s] ?? s
}
const contentfulSlugFor = (publicSlug: string) =>
    Object.entries(SLUG_RENAMES).find(([, to]) => to === publicSlug)?.[0] ?? publicSlug

const mapEntry = (entry: RawEntry): BlogPost => {
    const f = entry.fields
    const body = extractBody(f)
    const words = countWords(body)
    const minutes = f.minutosLectura ?? Math.max(1, Math.round(words / 220))
    return {
        slug: cleanSlug(f.slug),
        // " | AutoProcessX" al final del título sobra: la plantilla ya añade la marca.
        // Y sin espacio delante de los signos ("agente de IA : explicado"), que
        // en castellano y en catalán no lleva.
        // El H1 puede corregirse desde lib/postSeo.ts (h1); si no, se limpia el
        // de Contentful: sin " | AutoProcessX", sin espacio delante de los signos
        // y sin las erratas de puntuación vistas (",:" y "2026_ ").
        title: POST_SEO[cleanSlug(f.slug)]?.h1 ?? rebrand((f.titulo ?? "").replace(/\s*\|\s*AutoProcessX\s*$/i, ""))
            .replace(/\s+([:;,.!?])/g, "$1")
            .replace(/,:/g, ":")
            .replace(/(\d)_\s/g, "$1: "),
        excerpt: rebrand(POST_SEO[cleanSlug(f.slug)]?.description ?? f.metadescripcion ?? ""),
        category: normalizeCategory(f.categoria),
        date:
            typeof f.fecha === "string"
                ? f.fecha.slice(0, 10)
                : new Date().toISOString().slice(0, 10),
        readingMinutes: minutes,
        tags: rebrand(f.tags ?? []),
        author: f.autor ? rebrand(f.autor) : "SEOscar",
        cover: buildCoverUrl(f.imagen),
    }
}

export async function fetchAllPosts({ preview = false }: { preview?: boolean } = {}): Promise<BlogPost[]> {
    const client = getClient(preview)
    if (!client) return []
    try {
        const res = (await client.getEntries({
            content_type: CONTENT_TYPE,
            order: ["-fields.fecha"],
            limit: 100,
        } as never)) as unknown as RawCollection
        const posts = res.items.map(mapEntry)
        // DEV diagnostic: see how each post's raw `categoria` field maps to a slug.
        // If an "Automatizaciones" post shows category "ia-empresas" here, the raw value
        // didn't match — copy the raw value printed and add it to CATEGORY_ALIASES.
        if (process.env.NODE_ENV !== "production") {
            console.log(
                "[contentful] category mapping:",
                res.items.map((e, i) => ({
                    slug: posts[i].slug,
                    rawCategoria: e.fields.categoria,
                    normalized: posts[i].category,
                }))
            )
        }
        return posts.filter((p) => !(p.slug in retiredPostSlugs))
    } catch (err) {
        console.error("[contentful] fetchAllPosts failed:", err)
        return []
    }
}

export async function fetchPostsByCategory(
    category: CategorySlug,
    { preview = false }: { preview?: boolean } = {}
): Promise<BlogPost[]> {
    const client = getClient(preview)
    if (!client) return []
    try {
        const res = (await client.getEntries({
            content_type: CONTENT_TYPE,
            "fields.categoria": category,
            order: ["-fields.fecha"],
            limit: 100,
        } as never)) as unknown as RawCollection
        return res.items.map(mapEntry)
    } catch (err) {
        console.error("[contentful] fetchPostsByCategory failed:", err)
        return []
    }
}

export async function fetchPostBySlug(
    slug: string,
    { preview = false }: { preview?: boolean } = {}
): Promise<{ post: BlogPost; body?: Document | string } | null> {
    const client = getClient(preview)
    if (!client) return null
    try {
        const res = (await client.getEntries({
            content_type: CONTENT_TYPE,
            "fields.slug": contentfulSlugFor(slug),
            limit: 1,
        } as never)) as unknown as RawCollection
        let entry = res.items[0]
        // Fallback: the stored slug may contain accents/casing that differ from
        // the normalized URL slug, so an exact field match can miss. Scan all
        // entries and match on the slugified value.
        if (!entry) {
            const all = (await client.getEntries({
                content_type: CONTENT_TYPE,
                limit: 100,
            } as never)) as unknown as RawCollection
            entry = all.items.find((e) => cleanSlug(e.fields.slug) === slug) as RawEntry
        }
        if (!entry) return null
        // DEBUG: log fields received so you can see what Contentful is returning
        if (process.env.NODE_ENV !== "production") {
            const keys = Object.keys(entry.fields)
            const types = Object.fromEntries(
                keys.map((k) => {
                    const v = (entry.fields as Record<string, unknown>)[k]
                    return [k, typeof v === "object" && v !== null ? (Array.isArray(v) ? "array" : (v as { nodeType?: string }).nodeType ?? "object") : typeof v]
                })
            )
            console.log(`[contentful] post "${slug}" fields:`, types)
        }
        return {
            post: mapEntry(entry),
            body: extractBody(entry.fields),
        }
    } catch (err) {
        console.error("[contentful] fetchPostBySlug failed:", err)
        return null
    }
}

export async function fetchAllSlugs(): Promise<string[]> {
    const client = getClient(false)
    if (!client) return []
    try {
        const res = (await client.getEntries({
            content_type: CONTENT_TYPE,
            select: ["fields.slug"],
            limit: 200,
        } as never)) as unknown as RawCollection
        return res.items.map((i) => cleanSlug(i.fields.slug)).filter((s) => s && !(s in retiredPostSlugs))
    } catch (err) {
        console.error("[contentful] fetchAllSlugs failed:", err)
        return []
    }
}

/* ------------------------------------------------------------------ */
/*  Unified getters                                                   */
/*  - Contentful configurado → Contentful + artículos del repo.       */
/*  - Sin Contentful → posts de ejemplo + artículos del repo.         */
/*  Los artículos del repo (lib/localPosts.ts) se suman siempre; si un */
/*  slug existe también en Contentful, gana Contentful.               */
/* ------------------------------------------------------------------ */

const repoPosts = () => localPosts.map((p) => p.post).filter((p) => !(p.slug in retiredPostSlugs))

export async function getAllPosts(): Promise<BlogPost[]> {
    const base = isConfigured ? await fetchAllPosts() : sortedSeedPosts()
    return mergePosts(base, repoPosts())
}

export async function getPostsByCategory(category: CategorySlug): Promise<BlogPost[]> {
    const all = await getAllPosts()
    return all.filter((p) => p.category === category)
}

export async function getPostWithBody(
    slug: string
): Promise<{ post: BlogPost; body?: Document | string } | null> {
    // Los params de App Router llegan percent-encoded y el slug guardado puede
    // traer tildes: se decodifica y se normaliza antes de buscar, de forma que
    // /blog/fr%C3%A1gil, /blog/frágil y /blog/fragil resuelven al mismo post
    // (el canonical ya apunta a la forma limpia).
    let decoded = slug
    try { decoded = decodeURIComponent(slug) } catch { /* slug malformado: se usa tal cual */ }
    const clean = cleanSlug(decoded)
    const fromCms = isConfigured ? await fetchPostBySlug(clean) : (() => { const seed = getPostSeed(clean); return seed ? { post: seed } : null })()
    if (fromCms) return fromCms
    const local = clean in retiredPostSlugs ? undefined : getLocalPost(clean)
    return local ? { post: local.post, body: local.body } : null
}

export async function getAllPostSlugs(): Promise<string[]> {
    const base = isConfigured ? await fetchAllSlugs() : seedPosts.map((p) => p.slug)
    return [...new Set([...base, ...repoPosts().map((p) => p.slug)])]
}

/** Debug helper: returns raw Contentful fields for a slug (dev only). */
export async function debugFetchRaw(slug: string): Promise<Record<string, unknown> | null> {
    const client = getClient(false)
    if (!client) return null
    try {
        const res = (await client.getEntries({
            content_type: CONTENT_TYPE,
            "fields.slug": slug,
            limit: 1,
        } as never)) as unknown as RawCollection
        const entry = res.items[0]
        if (!entry) return null
        const summary: Record<string, unknown> = {}
        for (const [k, v] of Object.entries(entry.fields)) {
            if (v && typeof v === "object") {
                if (Array.isArray((v as { content?: unknown[] }).content) && (v as { nodeType?: string }).nodeType === "document") {
                    summary[k] = `[Rich Text Document · ${(v as { content: unknown[] }).content.length} blocks]`
                } else if ("fields" in (v as object) && "sys" in (v as object)) {
                    summary[k] = `[Asset/Entry reference]`
                } else if (Array.isArray(v)) {
                    summary[k] = `[Array · ${v.length} items]`
                } else {
                    summary[k] = `[Object: ${Object.keys(v).join(", ")}]`
                }
            } else if (typeof v === "string") {
                summary[k] = v.length > 80 ? `${v.slice(0, 80)}… (${v.length} chars)` : v
            } else {
                summary[k] = v
            }
        }
        return summary
    } catch (err) {
        console.error("[contentful] debugFetchRaw failed:", err)
        return null
    }
}
