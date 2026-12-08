# Capítulo 04 — Desenvolvimento, Testes e Publicação

## Desenvolvimento Local

```bash
npm install
npm run dev          # servidor local em http://localhost:4321
```

## Validação, Build e Busca

```bash
npm run check        # checagem TypeScript + Astro Content Collections
npm test             # testes unitários (Vitest) de integridade dos dados
npm run build        # astro build + indexação Pagefind em dist/
npm run preview      # preview local do build estático
npm run test:e2e     # suíte Playwright (navegação, tema, ⌘K, filtros, i18n, mobile, gate)
```

## Publicação (GitHub Pages)

Atalho local:

```bash
make deploy          # roda check + test + build, valida branch main limpa e publica via GitHub Actions
```

O workflow `.github/workflows/deploy.yml` executa automaticamente em push na branch `main` (ou via `workflow_dispatch`):
1. `npm ci`
2. `npm run check && npm test`
3. `npm run build` (gera `dist/` + índice Pagefind + `sitemap-index.xml` + `rss.xml`)
4. Deploy oficial via `actions/upload-pages-artifact` + `actions/deploy-pages`.

> Certifique-se de que em **Settings → Pages** do repositório GitHub a fonte esteja configurada para **GitHub Actions** ao realizar o merge para `main`.
