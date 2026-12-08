# Capítulo 01 — Arquitetura e Stack

## Visão Geral

O site é gerado de forma 100% estática (**SSG**) com **Astro 5**, **TypeScript**, **Tailwind CSS v4**, **MDX**, **KaTeX**, **Shiki** e **Pagefind**, sem dependência de servidor ou banco de dados — totalmente compatível com **GitHub Pages**.

## Estrutura de Diretórios

```text
src/
├── components/        # Header, Footer, SeoHead, CommandPalette, PublicationList, PesquisaGate
├── content/
│   ├── engineering/   # Estudos de caso de engenharia (MD/MDX)
│   ├── lab/           # Experimentos do laboratório pessoal (MD/MDX)
│   ├── garden/        # Digital Garden (90 notas migradas de docs/)
│   ├── teaching/      # Disciplinas universitárias e NExTI (10 itens)
│   ├── talks/         # Palestras e eventos históricos (12 itens)
│   └── pesquisa/      # Diário privado do doutorado (24 itens, noindex + gate SHA-256)
├── content.config.ts  # Schemas Zod de todas as Content Collections
├── data/
│   ├── profile.ts     # Fonte única de verdade (perfil, formação, publicações, ventures, timeline)
│   └── i18n.ts        # Dicionário PT-BR / EN e navegação
├── layouts/
│   └── BaseLayout.astro
├── pages/             # Rotas PT-BR, EN (/en/*), /pesquisa/*, /rss.xml, /404 e redirects legados
├── styles/
│   ├── tokens.css     # Tokens semânticos Light e Dark
│   └── global.css     # Base, tipografia editorial, KaTeX, Shiki e acessibilidade
└── views/             # Views bilíngues reutilizadas entre PT-BR e EN

static/                # Configurado como publicDir no astro.config.mjs
├── cv/                # PDFs gerados (técnico, trajetória, docente)
├── disciplinas-slides/# Slides locais UniFAP (gitignored; compatível com scripts locais)
├── diario-assets/     # Ativos do diário de pesquisa
├── garden-assets/     # Imagens das notas do Digital Garden
├── img/               # Retrato otimizado e card Open Graph 1200x630
├── favicon.svg        # Monograma leve (< 500 bytes)
└── robots.txt
```

## Decisões Arquiteturais

1. **`publicDir: "./static"`**: mantém 100% de compatibilidade com os scripts locais existentes (`scripts/sync-disciplinas-slides.sh`, `scripts/generate-cv-professor-ti.mjs`) sem duplicar os 646 MB de slides locais.
2. **Privacidade em `/pesquisa/`**: todas as páginas em `/pesquisa/*` emitem `<meta name="robots" content="noindex, nofollow">`, são excluídas do `sitemap-index.xml`, recebem `data-pagefind-ignore` (nunca entram na busca pública) e ficam protegidas pelo `PesquisaGate` (SHA-256).
3. **Preservação de URLs antigas**: rotas legadas (`/trajetoria`, `/blog`, `/docs/bem-vindo`, `/docs/Startups`, `/docs/Projetos`, `/courses`, `/honras-e-premios`) emitem redirecionamentos HTML + `<link rel="canonical">` estáticos para compatibilidade total no GitHub Pages.
4. **JavaScript mínimo**: zero framework runtime enviado ao navegador; apenas pequenos scripts isolados para tema, `⌘K` (Pagefind carregado sob demanda), filtros client-side e botão de copiar código/BibTeX.
