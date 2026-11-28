#!/usr/bin/env bash
# Layout actual (2026-11): o diário partilhável JÁ vive em static/pesquisa/.
# phd/diario → symlink para static/pesquisa (fonte única).
# Este script só valida o layout; não copia de um repo Phd externo.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/static/pesquisa"
LINK="$ROOT/phd/diario"

if [[ ! -d "$DEST" ]]; then
  echo "Em falta: $DEST" >&2
  exit 1
fi

if [[ -L "$LINK" ]]; then
  target="$(readlink -f "$LINK")"
  expected="$(readlink -f "$DEST")"
  if [[ "$target" != "$expected" ]]; then
    echo "Aviso: $LINK aponta para $target (esperado $expected)" >&2
  else
    echo "OK: phd/diario → static/pesquisa (symlink)"
  fi
elif [[ -e "$LINK" ]]; then
  echo "Aviso: $LINK existe e não é symlink — rever para evitar duas cópias." >&2
else
  echo "Nota: $LINK ainda não existe (opcional). Criar: ln -sfn ../static/pesquisa phd/diario"
fi

if [[ -f "$DEST/assets/nav.js" ]] && ! grep -q '/pesquisa/' "$DEST/assets/nav.js"; then
  echo "Aviso: nav.js sem /pesquisa/ — rever resolução de paths." >&2
fi

echo "Prateleira pública: $DEST"
echo "URL local após make up: http://localhost:3000/pesquisa/"
echo "URL pública: https://rodriguesfas.github.io/pesquisa/"
