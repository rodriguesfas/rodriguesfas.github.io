#!/usr/bin/env node
/**
 * Migra 100% dos conteúdos existentes do Docusaurus (docs/, disciplinas/, blog/, pesquisa/)
 * para Astro Content Collections (src/content/garden, teaching, talks, pesquisa),
 * preservando cada documento e limpando sintaxes específicas do Docusaurus.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function slugifySegment(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "index";
}

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { fm: {}, body: raw };
  const fmText = m[1];
  const body = m[2];
  const fm = {};
  for (const line of fmText.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    fm[kv[1]] = val;
  }
  return { fm, body };
}

function escapeYaml(str) {
  return JSON.stringify(String(str ?? "").replace(/\s+/g, " ").trim());
}

function cleanDocusaurusBody(body, { assetPrefix = "" } = {}) {
  let out = body
    .replace(/\r\n/g, "\n")
    // Remove MDX imports & comments
    .replace(/^import\s+.+$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    // Convert Docusaurus pathname:// links
    .replace(/pathname:\/\/\//g, "/")
    // Convert className= to class= for raw HTML
    .replace(/className=/g, "class=")
    // Convert Docusaurus admonitions :::note / :::tip / :::info / :::warning to blockquotes
    .replace(/^:::(note|tip|info|warning|caution)([^\n]*)\n([\s\S]*?)^:::/gm, (_m, kind, title, inner) => {
      const heading = title.trim() || kind.toUpperCase();
      const lines = inner
        .trim()
        .split("\n")
        .map((l) => `> ${l}`)
        .join("\n");
      return `> **${heading}**\n>\n${lines}\n`;
    })
    // Remove truncate comments
    .replace(/<!--\s*truncate\s*-->/g, "");

  if (assetPrefix) {
    out = out.replace(/!\[([^\]]*)\]\((?!https?:\/\/|\/)([^)]+)\)/g, (_m, alt, rel) => {
      const cleanRel = rel.replace(/^\.\//, "");
      return `![${alt}](${assetPrefix}/${cleanRel})`;
    });
  }

  return out.trim() + "\n";
}

function inferTitle(fm, body, fallback) {
  if (fm.title && fm.title.trim()) return fm.title.trim();
  const h1 = body.match(/^#\s+(.+)$/m);
  if (h1) return h1[1].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
  return fallback;
}

function inferMaturity(body) {
  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 120) return "seed";
  if (words < 500) return "growing";
  return "evergreen";
}

function mapGardenCategory(relPath) {
  const top = relPath.split(path.sep)[0];
  if (top === "Bíblia") return { category: "Estudos Pessoais", section: "personal" };
  if (["Machine Learning", "Processamento de Linguagem Natural", "Grupos de Pesquisa"].includes(top)) {
    return { category: "IA & Ciência de Dados", section: "technical" };
  }
  if (["Agilidade", "DevOps", "Teste de Software", "Segurança da Informação", "Programação", "Programação Paralela e Distribuída", "Arquitetura e Organização de Computadores", "Tópicos Especiais", "Desenvolvimento para Dispositivos Móveis"].includes(top)) {
    return { category: "Engenharia & Computação", section: "technical" };
  }
  if (["Robótica", "BioTrace", "Programa Espacial"].includes(top)) {
    return { category: "Robótica, Hardware & Lab", section: "technical" };
  }
  if (["Projetos", "Startups", "eBook"].includes(top)) {
    return { category: "Projetos, Startups & eBooks", section: "technical" };
  }
  return { category: "Notas & Referências", section: "technical" };
}

// 1. Copy non-markdown assets from docs/ to static/garden-assets/
const docsDir = path.join(root, "docs");
const gardenAssetsDir = path.join(root, "static", "garden-assets");
for (const file of walkFiles(docsDir, [".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".pdf"])) {
  const rel = path.relative(docsDir, file);
  const dest = path.join(gardenAssetsDir, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(file, dest);
}

// 2. Migrate docs/ → src/content/garden/
const gardenOut = path.join(root, "src", "content", "garden");
fs.rmSync(gardenOut, { recursive: true, force: true });
fs.mkdirSync(gardenOut, { recursive: true });

let gardenCount = 0;
for (const file of walkFiles(docsDir, [".md", ".mdx"])) {
  const base = path.basename(file);
  // Skip underscore draft stubs that Docusaurus excluded too
  if (base.startsWith("_")) continue;
  const rel = path.relative(docsDir, file);
  const relDir = path.dirname(rel);
  const stem = base.replace(/\.(md|mdx)$/, "");
  const raw = fs.readFileSync(file, "utf8");
  const { fm, body } = parseFrontmatter(raw);
  const title = inferTitle(fm, body, stem);
  // Skip Docusaurus legacy "(movido)" pointer stubs that now live in /disciplinas
  if (/\(movido\)/i.test(title)) continue;
  const { category, section } = mapGardenCategory(rel);
  const maturity = inferMaturity(body);

  const assetPrefix =
    relDir === "." ? "/garden-assets" : `/garden-assets/${relDir.split(path.sep).map(encodeURIComponent).join("/")}`;
  const cleaned = cleanDocusaurusBody(body, { assetPrefix });

  const slugParts = rel
    .replace(/\.(md|mdx)$/, "")
    .split(path.sep)
    .map(slugifySegment);
  const outPath = path.join(gardenOut, ...slugParts) + ".md";
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const tags = [category];
  if (relDir !== ".") tags.push(relDir.split(path.sep)[0]);

  const frontmatter = [
    "---",
    `title: ${escapeYaml(title)}`,
    `category: ${escapeYaml(category)}`,
    `section: ${escapeYaml(section)}`,
    `maturity: ${escapeYaml(maturity)}`,
    `tags: [${tags.map(escapeYaml).join(", ")}]`,
    `originalPath: ${escapeYaml(rel)}`,
    "---",
    "",
  ].join("\n");

  fs.writeFileSync(outPath, frontmatter + cleaned, "utf8");
  gardenCount++;
}

// 3. Migrate disciplinas/ → src/content/teaching/ (excluding index.mdx and cv-docente.mdx which have dedicated Astro pages)
const discDir = path.join(root, "disciplinas");
const teachingOut = path.join(root, "src", "content", "teaching");
fs.rmSync(teachingOut, { recursive: true, force: true });
fs.mkdirSync(teachingOut, { recursive: true });

let teachingCount = 0;
for (const file of walkFiles(discDir, [".md", ".mdx"])) {
  const rel = path.relative(discDir, file);
  if (rel === "index.mdx" || rel === "cv-docente.mdx") continue;
  const folder = path.dirname(rel);
  const raw = fs.readFileSync(file, "utf8");
  const { fm, body } = parseFrontmatter(raw);
  const title = inferTitle(fm, body, folder);
  const cleaned = cleanDocusaurusBody(body)
    // Remove stale NExTI AI line if present in nexti/index.mdx
    .replace(/^.*NExTI AI.*\n?/gm, "");

  const order = Number(fm.sidebar_position) || 99;
  const shortTitle = fm.sidebar_label || title;
  const program = folder === "nexti" ? "Extensão Universitária" : "ADS / Sistemas de Informação";
  const outPath = path.join(teachingOut, `${slugifySegment(folder)}.md`);
  const frontmatter = [
    "---",
    `title: ${escapeYaml(title)}`,
    `shortTitle: ${escapeYaml(shortTitle)}`,
    `institution: "UniFAP"`,
    `program: ${escapeYaml(program)}`,
    `order: ${order}`,
    `tags: ["UniFAP", ${escapeYaml(shortTitle)}]`,
    "---",
    "",
  ].join("\n");
  fs.writeFileSync(outPath, frontmatter + cleaned, "utf8");
  teachingCount++;
}

// 4. Migrate blog/ → src/content/talks/
const blogDir = path.join(root, "blog");
const talksOut = path.join(root, "src", "content", "talks");
fs.rmSync(talksOut, { recursive: true, force: true });
fs.mkdirSync(talksOut, { recursive: true });

let talksCount = 0;
for (const file of walkFiles(blogDir, [".md", ".mdx"])) {
  const base = path.basename(file);
  const dateMatch = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.(md|mdx)$/);
  if (!dateMatch) continue;
  const [, dateStr, slug] = dateMatch;
  const raw = fs.readFileSync(file, "utf8");
  const { fm, body } = parseFrontmatter(raw);
  const title = inferTitle(fm, body, slug);
  const cleaned = cleanDocusaurusBody(body);
  const firstPara = cleaned
    .replace(/^#.*$/gm, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .trim()
    .split(/\n\n+/)[0]
    ?.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .slice(0, 220) || title;

  const outPath = path.join(talksOut, `${dateStr}-${slugifySegment(slug)}.md`);
  const frontmatter = [
    "---",
    `title: ${escapeYaml(title)}`,
    `date: ${dateStr}`,
    `summary: ${escapeYaml(firstPara)}`,
    `tags: ["Evento", "Comunidade"]`,
    "---",
    "",
  ].join("\n");
  fs.writeFileSync(outPath, frontmatter + cleaned, "utf8");
  talksCount++;
}

// 5. Migrate pesquisa/ → src/content/pesquisa/ (restricted PhD diary)
const pesqDir = path.join(root, "pesquisa");
const pesqOut = path.join(root, "src", "content", "pesquisa");
fs.rmSync(pesqOut, { recursive: true, force: true });
fs.mkdirSync(pesqOut, { recursive: true });

let pesqCount = 0;
for (const file of walkFiles(pesqDir, [".md", ".mdx"])) {
  const rel = path.relative(pesqDir, file);
  const stem = path.basename(file).replace(/\.(md|mdx)$/, "");
  const raw = fs.readFileSync(file, "utf8");
  const { fm, body } = parseFrontmatter(raw);
  const title = inferTitle(fm, body, stem);
  const cleaned = cleanDocusaurusBody(body);
  const order = Number(fm.sidebar_position) || 99;
  const group = rel.includes("survey") ? "Survey" : rel.includes("resumos") ? "Resumos" : "Diário";
  const slugParts = rel
    .replace(/\.(md|mdx)$/, "")
    .split(path.sep)
    .map(slugifySegment);
  const outPath = path.join(pesqOut, ...slugParts) + ".md";
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const frontmatter = [
    "---",
    `title: ${escapeYaml(title)}`,
    `sidebarLabel: ${escapeYaml(fm.sidebar_label || title)}`,
    `order: ${order}`,
    `group: ${escapeYaml(group)}`,
    "---",
    "",
  ].join("\n");
  fs.writeFileSync(outPath, frontmatter + cleaned, "utf8");
  pesqCount++;
}

console.log(
  `Migration OK → garden: ${gardenCount}, teaching: ${teachingCount}, talks: ${talksCount}, pesquisa: ${pesqCount}`
);
