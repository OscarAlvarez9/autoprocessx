#!/bin/bash
# JSON → SVG → PNG o JPG (según la extensión). Uso: png.sh <escena.json> <salida.png|.jpg> [--t=segundos] [--w=1200]
# Renderiza con Chrome headless al tamaño del lienzo y reescala con PIL.
set -euo pipefail
SRC="$1"; OUT="$2"; shift 2
TFLAG=""; WIDTH=1200
for a in "$@"; do case "$a" in --t=*) TFLAG="$a";; --w=*) WIDTH="${a#--w=}";; esac; done
DIR="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
node "$DIR/render.mjs" "$SRC" "$TMP/scene.svg" $TFLAG
read W H < <(python3 -c "import json,sys;d=json.load(open(sys.argv[1]));s=d.get('size',[1536,1024]);print(s[0],s[1])" "$SRC")
printf '<!doctype html><html><body style="margin:0;background:#000"><img src="scene.svg" width="%s" height="%s" style="display:block"></body></html>' "$W" "$H" > "$TMP/index.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size="$W,$H" --screenshot="$TMP/full.png" "file://$TMP/index.html" >/dev/null 2>&1 &
for i in $(seq 1 40); do [ -s "$TMP/full.png" ] && break; sleep 0.5; done
sleep 0.5
python3 -c "
from PIL import Image; import sys
im=Image.open(sys.argv[1]).convert('RGB'); w=int(sys.argv[3]); im=im.resize((w, round(im.height*w/im.width)), Image.LANCZOS); out=sys.argv[2]; im.save(out, quality=86, optimize=True, progressive=True) if out.lower().endswith(('.jpg','.jpeg')) else im.save(out, optimize=True)" "$TMP/full.png" "$OUT" "$WIDTH"
rm -rf "$TMP"
echo "$OUT"
