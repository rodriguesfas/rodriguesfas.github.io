#!/usr/bin/env bash
# Build an Overleaf-ready zip of the BMC package (materialises refs.bib).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
BMC="$ROOT/bmc"
OUT="$ROOT/dist/survey_jbs_bmc_overleaf.zip"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

cp "$BMC/survey_jbs_bmc.tex" "$STAGE/"
cp "$BMC/bmcart.cls" "$BMC/bmcart-biblio.sty" "$STAGE/"
cp "$BMC/vancouver.bst" "$BMC/bmc-mathphys.bst" "$BMC/spbasic.bst" "$STAGE/"
cp "$BMC/readme.html" "$STAGE/"
# materialise bibliography (do not ship the symlink)
cp -L "$BMC/refs.bib" "$STAGE/refs.bib"

rm -f "$OUT"
(cd "$STAGE" && zip -q -r "$OUT" .)
echo "Wrote $OUT ($(du -h "$OUT" | cut -f1))"
