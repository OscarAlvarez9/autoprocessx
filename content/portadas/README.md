# Escenas en JSON (portadas del blog y fotogramas de vídeo)

Cada archivo `<slug>.json` define una escena: una mesa oscura vista desde arriba, un papel con un boceto a mano y objetos alrededor. El mismo JSON sirve para dos cosas:

- **Portada fija** (imagen terminada):
  `bash scripts/portadas/png.sh content/portadas/<slug>.json salida.jpg`
- **Fotograma de vídeo** en el segundo `t` (el boceto se va dibujando):
  `bash scripts/portadas/png.sh content/portadas/<slug>.json frame.png --t=1.5`
- Solo SVG: `node scripts/portadas/render.mjs <escena.json> salida.svg [--t=1.5]`

Para un vídeo, se recorre `t` de 0 a `duration` a 30 fps y se encadenan los fotogramas (ffmpeg). El trazo "a mano" depende de `seed`, así que cada fotograma es idéntico entre renders: no tiembla.

## Estructura

```json
{
  "id": "slug",
  "titulo": "texto interno, no se pinta",
  "size": [1536, 1024],
  "seed": 11,
  "duration": 5,
  "light": { "x": 0.3, "y": 0.2 },
  "propsUnder": [ ... objetos debajo del papel ... ],
  "paper": { "kind": "sheet|clipboard|notebook|grid", "x": 470, "y": 200, "w": 600, "h": 690, "rotate": -3 },
  "drawing": [ ... trazos del boceto, en coordenadas del papel ... ],
  "props": [ ... objetos encima, en coordenadas del lienzo ... ],
  "palette": { "accent": "#0F8A5E" }
}
```

- `light`: punto de la luz cálida, de 0 a 1 sobre el lienzo.
- `palette` (opcional): sobrescribe colores. Nombres disponibles: `ink`, `inkSoft`, `accent`, `butter`, `red`, `paper`, `kraft`, `metal`... Cualquier `color` acepta un nombre o un hex.

### Trazos del boceto (`drawing`)

Todos aceptan `t` (segundo en que empieza a dibujarse), `dur` (cuánto tarda), `color`, `width`, `rough` (cuánto tiembla, 1 por defecto) y `opacity`.

| type | campos | qué dibuja |
|---|---|---|
| `box` | x, y, w, h, `fill`, `scribble` (renglones dentro) | caja a mano |
| `line` | points [[x,y],...] | línea quebrada |
| `curve` | points | curva suave |
| `arrow` | points, `curve`, `head` | flecha |
| `circle` | x, y, r, `ry`, `fill` | círculo o elipse |
| `check` / `cross` | x, y, size | visto verde / aspa roja |
| `scribble` | x, y, w, lines, `lh` | "escritura" ilegible |
| `grid` | x, y, cols, rows, cw, ch | tabla |
| `dot` | x, y, r | punto |
| `pin` | x, y, r | chincheta |

### Objetos (`props` y `propsUnder`)

`type` + `x`, `y`, `angle`, `scale` y el tamaño propio de cada uno: `mug` (r), `pencil` (len), `lens` (r), `clip` (w), `card` (w, h), `box` (w, h, `open`), `tag` (w, h, `string`), `envelope`, `chain` (links), `bag`, `notebook`, `laptop`.

## Reglas de estilo

- Sin personas, sin pantallas con contenido, sin logos y sin texto legible (la "escritura" son siempre `scribble`).
- Paleta de marca: mesa verde pino oscuro, papel crema, tinta casi negra, acento verde y mantequilla, rojo solo para marcar un problema.
- El boceto explica el tema del artículo en una idea: árbol de decisión, tabla con validaciones, mapa de enlaces...
