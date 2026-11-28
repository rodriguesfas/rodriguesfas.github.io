#!/usr/bin/env bash
# Converte .pptx/.ppt → .pdf em static/disciplinas-slides/ (para PDF + visualização web).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SLIDES="$ROOT/static/disciplinas-slides"

if ! command -v libreoffice >/dev/null && ! command -v soffice >/dev/null; then
  echo "LibreOffice necessário (libreoffice/soffice)." >&2
  exit 1
fi
LO="$(command -v libreoffice || command -v soffice)"

shopt -s nullglob
count=0
skip=0
for dir in biohacking mobile engenharia-software oac pi-governanca pi-web topicos-especiais; do
  d="$SLIDES/$dir"
  [[ -d "$d" ]] || continue
  for ppt in "$d"/*.pptx "$d"/*.ppt; do
    [[ -f "$ppt" ]] || continue
    base="$(basename "$ppt")"
    stem="${base%.*}"
    pdf="$d/${stem}.pdf"
    if [[ -f "$pdf" && "$pdf" -nt "$ppt" ]]; then
      skip=$((skip + 1))
      continue
    fi
    echo "→ $dir / $base"
    "$LO" --headless --convert-to pdf --outdir "$d" "$ppt" >/dev/null
    count=$((count + 1))
  done
done

echo "Convertidos: $count  |  já actualizados: $skip"
