import type { Document } from "@contentful/rich-text-types"
import type { BlogPost } from "./blog"
import generated from "./localPosts.generated.json"

// Artículos escritos en el repo (content/articulos/*/*.md), convertidos al
// mismo Rich Text que Contentful por scripts/build-local-posts.mjs. Conviven
// con los de Contentful: si un slug existe en los dos sitios, gana Contentful.
// Para añadir o cambiar uno: editar el .md y volver a lanzar el script.

type LocalPost = { post: BlogPost; body: Document }

export const localPosts: LocalPost[] = generated as unknown as LocalPost[]

export const getLocalPost = (slug: string): LocalPost | undefined =>
    localPosts.find((p) => p.post.slug === slug)

/** Une listas de posts sin repetir slug (la primera aparición gana) y ordena por fecha. */
export function mergePosts(primary: BlogPost[], extra: BlogPost[]): BlogPost[] {
    const seen = new Set(primary.map((p) => p.slug))
    return [...primary, ...extra.filter((p) => !seen.has(p.slug))].sort((a, b) => b.date.localeCompare(a.date))
}
