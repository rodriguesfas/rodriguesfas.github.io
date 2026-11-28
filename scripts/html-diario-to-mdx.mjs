#!/usr/bin/env node
/**
 * Converte o diário HTML (static/pesquisa/*.html) → pesquisa/*.mdx (docs Docusaurus).
 * Resumos visuais e Archify ficam em static/diario-assets/ (ligados a partir do MDX).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "static/pesquisa");
const DEST = path.join(ROOT, "pesquisa");

/** Páginas de estudo a converter (relativo a static/pesquisa). */
const PAGES = [
  { file: "index.html", out: "index.mdx", position: 1 },
  { file: "ordem_problema_primeiro.html", out: "ordem_problema_primeiro.mdx", position: 2 },
  { file: "slp_mapa_conceitual.html", out: "slp_mapa_conceitual.mdx", position: 3 },
  { file: "revisao_exploratoria_gaps_llm_saude.html", out: "revisao_exploratoria_gaps_llm_saude.mdx", position: 4 },
  { file: "estrategia_benchmarks_desafios.html", out: "estrategia_benchmarks_desafios.mdx", position: 5 },
  { file: "matriz_oportunidades.html", out: "matriz_oportunidades.mdx", position: 6 },
  { file: "temas_clinico_llm.html", out: "temas_clinico_llm.mdx", position: 7 },
  { file: "estrutura_tese_tres_contribuicoes.html", out: "estrutura_tese_tres_contribuicoes.mdx", position: 8 },
  { file: "metodologia_wazlawick.html", out: "metodologia_wazlawick.mdx", position: 9 },
  { file: "bibliografia.html", out: "bibliografia.mdx", position: 10 },
  { file: "survey/index.html", out: "survey/index.mdx", position: 1 },
  { file: "survey/protocolo.html", out: "survey/protocolo.mdx", position: 2 },
  { file: "survey/matriz_artigos.html", out: "survey/matriz_artigos.mdx", position: 3 },
  { file: "survey/corpora_pt.html", out: "survey/corpora_pt.mdx", position: 4 },
  { file: "resumos/index.html", out: "resumos/index.mdx", position: 1 },
];

function extractMain(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (!m) throw new Error("sem <main>");
  return m[1].trim();
}

function extractTitle(html, main) {
  const h1 = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1) {
    return h1[1]
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return (t ? t[1] : "Sem título").replace(/\s+/g, " ").trim();
}

/** depth: 0 = raiz pesquisa/, 1 = survey|resumos */
function rewrite(html, depth) {
  let s = html;

  // Figuras → /img/pesquisa/figuras/
  s = s.replace(
    /(?:\.\.\/)*assets\/figuras\//g,
    "/img/pesquisa/figuras/"
  );

  // Archify / diagramas → /diario-assets/diagramas/
  s = s.replace(
    /(?:\.\.\/)*diagramas\/archify\//g,
    "/diario-assets/diagramas/archify/"
  );

  // Resumos visuais HTML → /diario-assets/resumos/
  s = s.replace(
    /href="(?:\.\.\/)*resumos\/wazlawick\/([^"]+\.html)"/g,
    'href="/diario-assets/resumos/wazlawick/$1"'
  );
  s = s.replace(
    /href="wazlawick\/([^"]+\.html)"/g,
    'href="/diario-assets/resumos/wazlawick/$1"'
  );

  // Links internos .html → rotas docs /pesquisa/...
  const linkMap = [
    [/href="index\.html"/g, 'href="/pesquisa/"'],
    [/href="\.\.\/index\.html"/g, 'href="/pesquisa/"'],
    [/href="ordem_problema_primeiro\.html"/g, 'href="/pesquisa/ordem_problema_primeiro"'],
    [/href="slp_mapa_conceitual\.html"/g, 'href="/pesquisa/slp_mapa_conceitual"'],
    [/href="revisao_exploratoria_gaps_llm_saude\.html"/g, 'href="/pesquisa/revisao_exploratoria_gaps_llm_saude"'],
    [/href="estrategia_benchmarks_desafios\.html"/g, 'href="/pesquisa/estrategia_benchmarks_desafios"'],
    [/href="matriz_oportunidades\.html"/g, 'href="/pesquisa/matriz_oportunidades"'],
    [/href="temas_clinico_llm\.html"/g, 'href="/pesquisa/temas_clinico_llm"'],
    [/href="estrutura_tese_tres_contribuicoes\.html"/g, 'href="/pesquisa/estrutura_tese_tres_contribuicoes"'],
    [/href="metodologia_wazlawick\.html"/g, 'href="/pesquisa/metodologia_wazlawick"'],
    [/href="bibliografia\.html"/g, 'href="/pesquisa/bibliografia"'],
    [/href="survey\/index\.html"/g, 'href="/pesquisa/survey/"'],
    [/href="survey\/protocolo\.html"/g, 'href="/pesquisa/survey/protocolo"'],
    [/href="survey\/matriz_artigos\.html"/g, 'href="/pesquisa/survey/matriz_artigos"'],
    [/href="survey\/corpora_pt\.html"/g, 'href="/pesquisa/survey/corpora_pt"'],
    [/href="resumos\/index\.html"/g, 'href="/pesquisa/resumos/"'],
    [/href="\.\.\/bibliografia\.html"/g, 'href="/pesquisa/bibliografia"'],
    [/href="\.\.\/metodologia_wazlawick\.html"/g, 'href="/pesquisa/metodologia_wazlawick"'],
    [/href="protocolo\.html"/g, 'href="/pesquisa/survey/protocolo"'],
    [/href="matriz_artigos\.html"/g, 'href="/pesquisa/survey/matriz_artigos"'],
    [/href="corpora_pt\.html"/g, 'href="/pesquisa/survey/corpora_pt"'],
  ];
  for (const [re, rep] of linkMap) s = s.replace(re, rep);

  // Void tags self-closing (MDX/JSX)
  s = s.replace(/<(img|br|hr|source|col|input|meta|link)([^>]*?)(?<!\/)\s*>/gi, "<$1$2 />");

  // class → className for MDX (simple attribute on HTML tags)
  // Only replace class= in tags, not in CSS text — content is HTML fragment
  s = s.replace(/\sclass="/g, ' className="');
  s = s.replace(/\sclass='/g, " className='");

  // Avoid MDX interpreting { } in text — escape lone braces in text nodes is hard;
  // replace { and } in content with HTML entities when not already in tags
  // Practical approach: wrap in div and escape { }
  s = s.replace(/\{/g, "&#123;").replace(/\}/g, "&#125;");

  return s;
}

function toMdx(title, position, body) {
  const safeTitle = title.replace(/"/g, '\\"');
  return `---
title: "${safeTitle}"
sidebar_label: "${safeTitle.length > 40 ? safeTitle.slice(0, 37) + "…" : safeTitle}"
sidebar_position: ${position}
---

{/* Gerado a partir do diário HTML — layout Docusaurus (plugin pesquisa). */}

<div className="diario-doc">

${body}

</div>
`;
}

function ensureDir(p) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
}

function main() {
  fs.mkdirSync(DEST, { recursive: true });
  fs.mkdirSync(path.join(DEST, "survey"), { recursive: true });
  fs.mkdirSync(path.join(DEST, "resumos"), { recursive: true });

  for (const page of PAGES) {
    const srcPath = path.join(SRC, page.file);
    if (!fs.existsSync(srcPath)) {
      console.warn("SKIP missing", page.file);
      continue;
    }
    const html = fs.readFileSync(srcPath, "utf8");
    const main = extractMain(html);
    const title = extractTitle(html, main);
    const depth = page.file.includes("/") ? 1 : 0;
    // strip h1 — DocItem already shows title
    let body = main.replace(/<h1[^>]*>[\s\S]*?<\/h1>\s*/i, "");
    body = rewrite(body, depth);
    const outPath = path.join(DEST, page.out);
    ensureDir(outPath);
    fs.writeFileSync(outPath, toMdx(title, page.position, body));
    console.log("OK", page.out, "←", page.file);
  }

  // Category markers
  fs.writeFileSync(
    path.join(DEST, "survey/_category_.json"),
    JSON.stringify(
      { label: "Survey", position: 20, link: { type: "doc", id: "survey/index" } },
      null,
      2
    ) + "\n"
  );
  fs.writeFileSync(
    path.join(DEST, "resumos/_category_.json"),
    JSON.stringify(
      { label: "Resumos", position: 30, link: { type: "doc", id: "resumos/index" } },
      null,
      2
    ) + "\n"
  );

  console.log("Done →", DEST);
}

main();
