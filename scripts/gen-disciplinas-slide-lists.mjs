#!/usr/bin/env node
/** Regenera secções de aulas nos MDX a partir de static/disciplinas-slides/. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SLIDES = path.join(ROOT, "static/disciplinas-slides");

const MAP = [
  { dir: "mobile", mdx: "disciplinas/mobile/index.mdx", title: "Desenvolvimento para Dispositivos Móveis", label: "Mobile", pos: 2, tags: "[UniFAP, SI, mobile]", intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (Sistemas de Informação)." },
  { dir: "oac", mdx: "disciplinas/oac/index.mdx", title: "Organização e Arquitetura de Computadores", label: "OAC", pos: 3, tags: "[UniFAP, SI, OAC]", intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (Sistemas de Informação)." },
  { dir: "engenharia-software", mdx: "disciplinas/engenharia-software/index.mdx", title: "Engenharia de Software", label: "Engenharia de Software", pos: 4, tags: "[UniFAP, engenharia de software]", intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/)." },
  { dir: "biohacking", mdx: "disciplinas/biohacking/index.mdx", title: "Biohacking, Deep WEB & Criptografia", label: "Biohacking & Criptografia", pos: 5, tags: "[UniFAP, ADS, segurança, criptografia]", intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (ADS)." },
  { dir: "topicos-especiais", mdx: "disciplinas/topicos-especiais/index.mdx", title: "Tópicos Especiais em Sistemas de Informação", label: "Tópicos Especiais", pos: 7, tags: "[UniFAP, SI]", intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (SI)." },
  { dir: "pi-web", mdx: "disciplinas/pi-web/index.mdx", title: "Projeto Integrador — Projeto e Desenvolvimento Web", label: "PI — Web", pos: 8, tags: "[UniFAP, projeto integrador, web]", intro: "Projeto integrador na [UniFAP](https://unifapce.edu.br/)." },
  { dir: "pi-governanca", mdx: "disciplinas/pi-governanca/index.mdx", title: "Projeto Integrador — Governança de TIC", label: "PI — Governança TIC", pos: 9, tags: "[UniFAP, projeto integrador, governança]", intro: "Projeto integrador na [UniFAP](https://unifapce.edu.br/) focado em governança de TIC." },
];

function enc(name) {
  return encodeURIComponent(name).replace(/'/g, "%27");
}

function listSlides(dir) {
  const p = path.join(SLIDES, dir);
  if (!fs.existsSync(p)) return [];
  return fs
    .readdirSync(p)
    .filter((f) => /\.(pptx?|pdf)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "pt", { numeric: true }));
}

function labelOf(filename) {
  return filename.replace(/\.(pptx?|pdf)$/i, "");
}

for (const item of MAP) {
  const files = listSlides(item.dir);
  const bullets =
    files.length === 0
      ? "- _(pasta de slides ainda não sincronizada — `make sync-disciplinas-slides`)_"
      : files
          .map(
            (f) =>
              `- [${labelOf(f)}](/disciplinas-slides/${item.dir}/${enc(f)})`
          )
          .join("\n");

  const extra =
    item.dir === "mobile"
      ? `\n## Bibliografia\n\n- [Kotlin com Android](https://www.casadocodigo.com.br/products/livro-kotlin-android)\n- [Android nativo com Kotlin e MVVM](https://www.casadocodigo.com.br/products/livro-android-nativo)\n- [Entrega contínua em Android](https://www.casadocodigo.com.br/products/livro-entrega-continua-android)\n`
      : item.dir === "pi-web"
        ? `\nProjectos de alunos e dados de organizações parceiras **não** são publicados aqui — só o material de aula do professor.\n`
        : "";

  const body = `---
title: ${JSON.stringify(item.title)}
sidebar_label: ${JSON.stringify(item.label)}
sidebar_position: ${item.pos}
tags: ${item.tags}
---

${item.intro}

## Aulas (slides)

Ficheiros em \`/disciplinas-slides/${item.dir}/\` (sincronizar localmente com \`make sync-disciplinas-slides\` se a pasta estiver vazia).

${bullets}
${extra}`;

  const out = path.join(ROOT, item.mdx);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body);
  console.log(item.dir, files.length, "slides →", item.mdx);
}
