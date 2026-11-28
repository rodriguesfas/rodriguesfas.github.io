#!/usr/bin/env bash
# Copia o diário partilhável do repo Phd → static/pesquisa/ (site público).
# NÃO copia admin/, atas, nem material privado.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${PHD_DIARIO:-/home/fasr/SSD_BACKUP/Workspace/Phd/diario}"
DEST="$ROOT/static/pesquisa"

if [[ ! -d "$SRC" ]]; then
  echo "Fonte inexistente: $SRC" >&2
  echo "Defina PHD_DIARIO=/caminho/para/diario" >&2
  exit 1
fi

mkdir -p "$DEST"
rsync -a --delete \
  --exclude '.git' \
  --exclude '*.map' \
  --exclude 'admin' \
  --exclude 'admin/**' \
  --exclude 'reunioes' \
  --exclude 'reunioes/**' \
  --exclude '*.env' \
  --exclude '*.pem' \
  --exclude 'credentials*' \
  "$SRC/" "$DEST/"

# Path público no GitHub Pages
if [[ -f "$DEST/assets/nav.js" ]]; then
  # Garante marcador /pesquisa/ (idempotente se já existir)
  if ! grep -q '/pesquisa/' "$DEST/assets/nav.js"; then
    echo "Aviso: nav.js sem /pesquisa/ — rever resolução de paths." >&2
  fi
fi

echo "OK: $SRC → $DEST"
echo "URL local após make up: http://localhost:3000/pesquisa/"
echo "URL pública após deploy: https://rodriguesfas.github.io/pesquisa/"
