import { z } from "zod"
import type { I18n, Issue } from "@/lib/commerce/types"
import { CATALOG_TIERS, MAX_LANGUAGES, MAX_PLATFORMS, PLATFORMS, type AuditConfig } from "@/lib/commerce/services/auditoria-seo"

// Validación de la configuración que llega del navegador. Se ejecuta en el
// servidor siempre (y en el cliente solo para dar feedback inmediato). Todo lo
// que no pase por aquí no llega al motor de precios.

const RESERVED_TLDS = new Set(["localhost", "local", "internal", "test", "example", "invalid", "lan", "home"])
const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/

/**
 * Normaliza lo que escribe el usuario ("https://www.MiTienda.com/ruta?x=1")
 * a un dominio limpio ("mitienda.com"). Devuelve null si no es un dominio
 * público válido (IPs, localhost, dominios reservados, basura).
 */
export function normalizeDomain(input: string): string | null {
  let s = input.trim().toLowerCase()
  if (!s || s.length > 2048) return null
  if (!/^[a-z][a-z0-9+.-]*:\/\//.test(s)) s = `https://${s}`
  let url: URL
  try {
    url = new URL(s)
  } catch {
    return null
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null
  if (url.username || url.password) return null
  // new URL ya convierte dominios con acentos a punycode (xn--).
  const host = url.hostname.replace(/\.$/, "").replace(/^www\./, "")
  if (host.length > 253) return null
  const labels = host.split(".")
  if (labels.length < 2 || !labels.every((l) => LABEL.test(l))) return null
  const tld = labels[labels.length - 1]
  if (/^\d+$/.test(tld)) return null // IPv4
  if (!/^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/.test(tld)) return null
  if (RESERVED_TLDS.has(tld)) return null
  return host
}

const auditInput = z
  .object({
    domain: z.string().max(2048),
    platforms: z.array(z.enum(PLATFORMS)).min(1).max(MAX_PLATFORMS),
    catalogTier: z.enum(CATALOG_TIERS),
    languages: z.number().int().min(1).max(MAX_LANGUAGES),
    extras: z.array(z.string().max(64)).max(20).default([]),
  })
  .strict()

const FIELD_MESSAGES: Record<string, I18n> = {
  domain: { es: "Escribe el dominio de tu tienda, por ejemplo mitienda.com.", ca: "Escriu el domini de la teva botiga, per exemple labotiga.cat." },
  platforms: { es: "Elige al menos una plataforma.", ca: "Tria almenys una plataforma." },
  catalogTier: { es: "Elige el tamaño aproximado de tu catálogo.", ca: "Tria la mida aproximada del teu catàleg." },
  languages: { es: `Indica entre 1 y ${MAX_LANGUAGES} idiomas o mercados.`, ca: `Indica entre 1 i ${MAX_LANGUAGES} idiomes o mercats.` },
  extras: { es: "Hay opciones que no reconozco.", ca: "Hi ha opcions que no reconec." },
}
const GENERIC: I18n = { es: "Revisa los datos del formulario.", ca: "Revisa les dades del formulari." }

export type ValidationResult = { ok: true; config: AuditConfig } | { ok: false; issues: Issue[] }

export function validateAuditConfig(raw: unknown): ValidationResult {
  const parsed = auditInput.safeParse(raw)
  if (!parsed.success) {
    const seen = new Set<string>()
    const issues: Issue[] = []
    for (const i of parsed.error.issues) {
      const field = String(i.path[0] ?? "")
      if (seen.has(field)) continue
      seen.add(field)
      issues.push({ code: "invalid_field", path: field || undefined, message: FIELD_MESSAGES[field] ?? GENERIC })
    }
    return { ok: false, issues }
  }

  const issues: Issue[] = []
  const domain = normalizeDomain(parsed.data.domain)
  if (!domain) issues.push({ code: "invalid_field", path: "domain", message: FIELD_MESSAGES.domain })
  if (new Set(parsed.data.platforms).size !== parsed.data.platforms.length) {
    issues.push({ code: "invalid_field", path: "platforms", message: { es: "Hay plataformas repetidas.", ca: "Hi ha plataformes repetides." } })
  }
  if (new Set(parsed.data.extras).size !== parsed.data.extras.length) {
    issues.push({ code: "invalid_field", path: "extras", message: FIELD_MESSAGES.extras })
  }
  if (issues.length > 0 || !domain) return { ok: false, issues }

  return {
    ok: true,
    config: {
      domain,
      platforms: [...parsed.data.platforms].sort(),
      catalogTier: parsed.data.catalogTier,
      languages: parsed.data.languages,
      extras: [...parsed.data.extras].sort(),
    },
  }
}
