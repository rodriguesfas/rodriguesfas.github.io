#!/usr/bin/env bash
# O diário é docs Docusaurus em pesquisa/ (já no repo).
# phd/diario → symlink para pesquisa/.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/pesquisa"
LINK="$ROOT/phd/diario"
if [[ ! -d "$DEST" ]]; then
  echo "Em falta: $DEST" >&2
  exit 1
fi
if [[ -L "$LINK" ]]; then
  echo "OK: phd/diario → $(readlink "$LINK")"
else
  echo "Criar symlink: ln -sfn ../pesquisa phd/diario"
fi
echo "URL: http://localhost:3000/pesquisa/"
