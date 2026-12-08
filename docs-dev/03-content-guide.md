# Capítulo 03 — Guia de Conteúdos

## 1. Adicionar um Artigo Científico

Edite `PUBLICATIONS` em `src/data/profile.ts` seguindo a interface `Publication`:
- Preencha `id`, `year`, `title`, `authors`, `venue`, `venueShort`, `type`, `areas`, `status`, `doi`/`url`/`codeUrl`, `abstract` (`pt` e `en`) e `bibtex`.
- Automaticamente aparecerá em `/publications`, `/en/publications`, no feed `/rss.xml`, na busca `⌘K` e com JSON-LD `ScholarlyArticle`.

## 2. Adicionar um Estudo de Caso de Engenharia

Crie um arquivo `.md` ou `.mdx` em `src/content/engineering/<slug>.md` com o frontmatter validado por Zod (`title`, `subtitle`, `period`, `role`, `status`, `domain`, `stack`, `problem`, `outcome` e opcionalmente `archNodes` para o diagrama de blocos).

## 3. Adicionar um Experimento ao Laboratório

Crie `src/content/lab/<slug>.md` informando explicitamente `stage`:
- `interest` (estudo exploratório)
- `experiment` (experimento técnico)
- `in-progress` (projeto em desenvolvimento)
- `completed` (trabalho concluído)

## 4. Adicionar uma Nota ao Digital Garden

Crie `src/content/garden/<pasta>/<slug>.md` com `title`, `category`, `section` (`technical` ou `personal`), `maturity` (`seed` | `growing` | `evergreen`) e `tags`.
- Suporte nativo a **KaTeX** (`$E=mc^2$` e blocos `$$...$$`), **Shiki** (syntax highlighting com botão copiar), **Sumário automático** e **Backlinks** gerados em build-time.

## 5. Atualizar Disciplinas ou CV Docente PDF

- Para atualizar o CV Docente PDF: edite `scripts/cv-professor-ti.html` e execute `npm run cv:pdf` (gera `static/cv/Francisco-Rodrigues-CV-Professor-TI.pdf`).
- Para adicionar uma disciplina: crie um arquivo em `src/content/teaching/<slug>.md` com `title`, `shortTitle`, `institution`, `program` e `order`.
