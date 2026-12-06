#!/usr/bin/env node
/** Regenera secções de aulas nos MDX: cada aula com links PDF e Web. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SLIDES = path.join(ROOT, "static/disciplinas-slides");

const MAP = [
  {
    dir: "mobile",
    mdx: "disciplinas/mobile/index.mdx",
    title: "Desenvolvimento para Dispositivos Móveis",
    label: "Mobile",
    pos: 2,
    tags: "[UniFAP, SI, mobile]",
    intro:
      "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (Sistemas de Informação).",
  },
  {
    dir: "oac",
    mdx: "disciplinas/oac/index.mdx",
    title: "Organização e Arquitetura de Computadores",
    label: "OAC",
    pos: 3,
    tags: "[UniFAP, SI, OAC]",
    intro:
      "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (Sistemas de Informação).",
  },
  {
    dir: "engenharia-software",
    mdx: "disciplinas/engenharia-software/index.mdx",
    title: "Engenharia de Software",
    label: "Engenharia de Software",
    pos: 4,
    tags: "[UniFAP, engenharia de software]",
    intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/).",
  },
  {
    dir: "biohacking",
    mdx: "disciplinas/biohacking/index.mdx",
    title: "Biohacking, Deep WEB & Criptografia",
    label: "Biohacking & Criptografia",
    pos: 5,
    tags: "[UniFAP, ADS, segurança, criptografia]",
    intro:
      "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (ADS).",
  },
  {
    dir: "topicos-especiais",
    mdx: "disciplinas/topicos-especiais/index.mdx",
    title: "Tópicos Especiais em Sistemas de Informação",
    label: "Tópicos Especiais",
    pos: 7,
    tags: "[UniFAP, SI]",
    intro: "Disciplina leccionada na [UniFAP](https://unifapce.edu.br/) (SI).",
  },
  {
    dir: "pi-web",
    mdx: "disciplinas/pi-web/index.mdx",
    title: "Projeto Integrador — Projeto e Desenvolvimento Web",
    label: "PI — Web",
    pos: 8,
    tags: "[UniFAP, projeto integrador, web]",
    intro: "Projeto integrador na [UniFAP](https://unifapce.edu.br/).",
  },
  {
    dir: "pi-governanca",
    mdx: "disciplinas/pi-governanca/index.mdx",
    title: "Projeto Integrador — Governança de TIC",
    label: "PI — Governança TIC",
    pos: 9,
    tags: "[UniFAP, projeto integrador, governança]",
    intro:
      "Projeto integrador na [UniFAP](https://unifapce.edu.br/) focado em governança de TIC.",
  },
];

function enc(name) {
  return encodeURIComponent(name).replace(/'/g, "%27");
}

function stem(filename) {
  return filename.replace(/\.(pptx?|pdf)$/i, "");
}

function listAulas(dir) {
  const p = path.join(SLIDES, dir);
  if (!fs.existsSync(p)) return [];
  const files = fs.readdirSync(p);
  const byStem = new Map();
  for (const f of files) {
    if (!/\.(pptx?|pdf)$/i.test(f)) continue;
    const s = stem(f);
    const entry = byStem.get(s) || { stem: s, pdf: null, ppt: null };
    if (/\.pdf$/i.test(f)) entry.pdf = f;
    else entry.ppt = f;
    byStem.set(s, entry);
  }
  return [...byStem.values()].sort((a, b) =>
    a.stem.localeCompare(b.stem, "pt", { numeric: true })
  );
}

for (const item of MAP) {
  const aulas = listAulas(item.dir);
  let bullets;
  if (aulas.length === 0) {
    bullets = "- _(Slides ainda não disponíveis.)_";
  } else {
    bullets = aulas
      .map((a) => {
        const pdfPath = a.pdf
          ? `/disciplinas-slides/${item.dir}/${enc(a.pdf)}`
          : null;
        const parts = [`**${a.stem}**`];
        if (pdfPath) {
          // pathname:// evita o React Router do Docusaurus (404 SPA em .html/.pdf)
          const rawPath = `/disciplinas-slides/${item.dir}/${a.pdf}`;
          parts.push(`[PDF](pathname://${pdfPath})`);
          parts.push(
            `[Web](pathname:///disciplinas-slides/viewer.html?file=${enc(rawPath)})`
          );
        } else if (a.ppt) {
          parts.push("_(PDF em conversão…)_");
        }
        return `- ${parts.join(" · ")}`;
      })
      .join("\n");
  }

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

## Aulas

${bullets}
${extra}`;

  const out = path.join(ROOT, item.mdx);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, body);
  console.log(item.dir, aulas.length, "aulas →", item.mdx);
}
