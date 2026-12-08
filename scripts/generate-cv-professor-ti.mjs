#!/usr/bin/env node
/**
 * Gera o PDF do CV versão Professor Universitário (Professor de TI — UniFAP)
 * a partir de scripts/cv-professor-ti.html → static/cv/Francisco-Rodrigues-CV-Professor-TI.pdf
 */
import { mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "static", "cv");
const htmlPath = join(__dirname, "cv-professor-ti.html");
const pdfPath = join(outDir, "Francisco-Rodrigues-CV-Professor-TI.pdf");

mkdirSync(outDir, { recursive: true });

const chrome =
  process.env.CHROME_PATH ||
  ["google-chrome", "chromium-browser", "chromium"].find((bin) => {
    const r = spawnSync("which", [bin], { encoding: "utf8" });
    return r.status === 0;
  });

if (!chrome) {
  console.error("Chrome/Chromium não encontrado.");
  process.exit(1);
}

const result = spawnSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${pdfPath}`,
    `file://${htmlPath}`,
  ],
  { encoding: "utf8" },
);

if (result.status !== 0) {
  console.error(result.stderr || result.stdout);
  process.exit(result.status ?? 1);
}

console.log(`OK → ${pdfPath} (${readFileSync(pdfPath).length} bytes)`);
