import Image from "next/image"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { tokens, fonts } from "@/lib/mui/theme"

// Foto real de Óscar. Para cambiarla basta con sustituir el archivo
// public/assets/oscar-alvarez.jpg (mismo nombre) y se actualiza en todas partes.
export const FOUNDER_PHOTO = "/assets/oscar-alvarez.jpg"

export default function FounderPhoto({ alt, caption, maxWidth = 340 }: { alt: string; caption?: string; maxWidth?: number }) {
  return (
    <Box component="figure" sx={{ m: 0, width: "100%", maxWidth }}>
      <Box sx={{ position: "relative", aspectRatio: "4 / 5", borderRadius: 2, overflow: "hidden", border: `1px solid ${tokens.line}`, bgcolor: tokens.surface }}>
        <Image src={FOUNDER_PHOTO} alt={alt} fill sizes={`(max-width: 900px) 90vw, ${maxWidth}px`} style={{ objectFit: "cover", objectPosition: "50% 35%" }} />
      </Box>
      {caption && (
        <Typography component="figcaption" sx={{ mt: 1.5, fontFamily: fonts.mono, fontSize: 12, color: tokens.muted }}>
          {caption}
        </Typography>
      )}
    </Box>
  )
}
