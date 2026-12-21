// Genera lib/lastmod.generated.json: la fecha real del último cambio de cada
// página, sacada del historial de git de sus archivos (página, layout y los
// componentes y datos propios que importa). El sitemap la usa como lastmod para
// que no sea la hora del despliegue.
//
// Se ejecuta solo antes de cada build (prebuild). Si el repo no tiene historial
// completo (clon superficial), no toca el archivo y se usa el que está subido.
// Los archivos con cambios sin commitear cuentan como modificados hoy, así que
// conviene ejecutarlo (npm run lastmod) antes de hacer commit.
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const OUT = "lib/lastmod.generated.json"
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim()

try {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    console.log("[lastmod] clon superficial: se usa el archivo subido")
    process.exit(0)
  }
} catch {
  console.log("[lastmod] sin git: se usa el archivo subido")
  process.exit(0)
}

// Importes globales que comparten todas las páginas (cabecera, pie, tema,
// SEO común): si contaran, cualquier cambio en el pie movería todas las fechas.
const GLOBAL = new Set(["ThemeRegistry", "shared", "seo", "i18n", "theme", "JsonLd", "LocaleLink"])

const dirty = new Set(
  git("status", "--porcelain")
    .split("\n")
    .filter(Boolean)
    .map((l) => l.slice(3).replace(/^"|"$/g, "")),
)

function resolveImport(spec) {
  if (!spec.startsWith("@/")) return null
  const base = spec.slice(2)
  const name = base.split("/").pop()
  if (GLOBAL.has(name)) return null
  if (!base.startsWith("components/mui/") && !base.startsWith("lib/")) return null
  for (const ext of [".tsx", ".ts", ".json"]) if (existsSync(base + ext)) return base + ext
  return null
}

function filesFor(dir) {
  const files = []
  for (const f of ["page.tsx", "layout.tsx"]) {
    const p = join(dir, f)
    if (!existsSync(p)) continue
    files.push(p)
    const src = readFileSync(p, "utf8")
    for (const m of src.matchAll(/from\s+["']([^"']+)["']/g)) {
      const r = resolveImport(m[1])
      if (r) files.push(r)
    }
  }
  return files
}

function lastChange(files) {
  if (!files.length) return null
  if (files.some((f) => dirty.has(f))) return new Date().toISOString()
  const out = git("log", "-1", "--format=%cI", "--", ...files)
  return out ? new Date(out).toISOString() : null
}

// Rutas estáticas en castellano, con su equivalente en catalán si existe.
function walk(dir, prefix = "") {
  const routes = []
  if (existsSync(join(dir, "page.tsx"))) routes.push(prefix || "/")
  for (const e of readdirSync(dir)) {
    const p = join(dir, e)
    if (!statSync(p).isDirectory() || e.startsWith("[") || e.startsWith("(") || e.startsWith("_")) continue
    routes.push(...walk(p, `${prefix}/${e}`))
  }
  return routes
}

const result = {}
for (const route of walk("app/(es)")) {
  const esDir = route === "/" ? "app/(es)" : `app/(es)${route}`
  const caDir = route === "/" ? "app/(ca)/ca" : `app/(ca)/ca${route}`
  const files = [...filesFor(esDir), ...(existsSync(caDir) ? filesFor(caDir) : [])]
  const d = lastChange(files)
  if (d) result[route] = d
}

// Casos: la ficha comparte plantilla y datos, así que todos llevan la fecha del
// último cambio en esos archivos.
const caseFiles = [
  ...filesFor("app/(es)/casos-de-exito/[slug]"),
  ...filesFor("app/(ca)/ca/casos-de-exito/[slug]"),
  "lib/casesEcom.ts", "lib/casesDeep.ts", "lib/casesDeepCa.ts", "lib/casesCa.ts",
].filter(existsSync)
const caseDate = lastChange([...new Set(caseFiles)])
if (caseDate) result["/casos-de-exito/[slug]"] = caseDate

const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(OUT, JSON.stringify(sorted, null, 2) + "\n")
console.log(`[lastmod] ${Object.keys(sorted).length} rutas -> ${OUT}`)
