#!/usr/bin/env bash
# Copia slides (pastas Aulas) do backup UniFAP → static/disciplinas-slides/
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BK="${UNIFAP_DISCIPLINAS_BK:-/home/fasr/SSD_BACKUP/Workspace/UniFAP/bk/UniFAP-20251219T170557Z-1-001/UniFAP/Disciplinas}"
DEST="$ROOT/static/disciplinas-slides"

if [[ ! -d "$BK" ]]; then
  echo "Backup não encontrado: $BK" >&2
  echo "Defina UNIFAP_DISCIPLINAS_BK=/caminho/para/Disciplinas" >&2
  exit 1
fi

mkdir -p "$DEST"/{biohacking,mobile,engenharia-software,oac,pi-governanca,pi-web,topicos-especiais}

cp -a "$BK/Biohacking, Deep WEB & Criptografia - ADS/Aulas/." "$DEST/biohacking/"
cp -a "$BK/Desenvolvimento para Dispositivos Móveis - SI/Aulas/." "$DEST/mobile/"
cp -a "$BK/Engenharia de Software/Aulas/." "$DEST/engenharia-software/"
cp -a "$BK/Organização e Arquitetura de Computadores - SI/Aulas/." "$DEST/oac/"
cp -a "$BK/Projeto Integrador_ Governança de Tecnologia da Informação e Comunicação/Aulas/." "$DEST/pi-governanca/"
cp -a "$BK/Projeto Integrador_ Projeto e Desenvolvimento Web/Aulas/." "$DEST/pi-web/"
cp -a "$BK/Tópicos Especiais em Sistemas de Informação - SI/Aulas/." "$DEST/topicos-especiais/"

echo "OK → $DEST"
du -sh "$DEST"/*
