import Box from "@mui/material/Box"
import Container from "@mui/material/Container"
import Typography from "@mui/material/Typography"
import { tokens, fonts } from "@/lib/mui/theme"
import { Reveal } from "@/components/mui/shared"

export type QuickAnswer = { q: string; a: string }

// Respuestas directas para buscadores y asistentes de IA: preguntas concretas
// con su respuesta en primera persona, siempre visibles (no en un desplegable)
// y con un visual distinto al de las FAQ. No sustituye ningún párrafo de la
// página: es una sección propia.
export default function QuickAnswers({ title, intro, items, tag = "respuesta directa" }: { title: string; intro?: string; items: QuickAnswer[]; tag?: string }) {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 11 }, bgcolor: tokens.surface, borderTop: `1px solid ${tokens.lineSoft}`, borderBottom: `1px solid ${tokens.lineSoft}` }}>
      <Container>
        <Reveal>
          <Box sx={{ maxWidth: 680, mb: { xs: 4, md: 6 } }}>
            <Typography variant="h2" sx={{ fontSize: { xs: 28, md: 38 }, color: tokens.ink, mb: intro ? 1.5 : 0 }}>{title}</Typography>
            {intro && <Typography variant="body1" sx={{ color: tokens.body }}>{intro}</Typography>}
          </Box>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: items.length >= 2 ? "1fr 1fr" : "1fr" }, gap: { xs: 2, md: 2.5 } }}>
          {items.map((it, i) => (
            <Box key={it.q} sx={{ gridColumn: { md: items.length % 2 === 1 && i === items.length - 1 && items.length > 1 ? "1 / -1" : "auto" } }}>
            <Reveal delay={Math.min(i, 3) * 0.05}>
              <Box component="article" sx={{ height: "100%", bgcolor: tokens.win, border: `1px solid ${tokens.line}`, borderRadius: 2.5, p: { xs: 3, md: 3.5 }, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "52px 1fr" }, columnGap: 2, rowGap: 1, alignItems: "start" }}>
                <Typography aria-hidden sx={{ fontFamily: fonts.serif, fontStyle: "italic", fontSize: { xs: 30, md: 36 }, lineHeight: 1, color: tokens.petrol, pt: 0.25 }}>
                  {String(i + 1).padStart(2, "0")}
                </Typography>
                <Box>
                  <Typography component="h3" sx={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: { xs: 19, md: 21 }, lineHeight: 1.25, color: tokens.ink, mb: 1.25 }}>{it.q}</Typography>
                  <Typography sx={{ fontSize: { xs: 15.5, md: 16 }, lineHeight: 1.65, color: tokens.body }}>{it.a}</Typography>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: 11.5, color: tokens.muted, mt: 1.75, letterSpacing: "0.02em" }}>{tag}</Typography>
                </Box>
              </Box>
            </Reveal>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
