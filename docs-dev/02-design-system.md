# Capítulo 02 — Design System e Tokens

## Direção Visual

O sistema visual combina **Editorial Monograph** (rigor tipográfico suíço, divisórias `1px`, papel mineral e contraste editorial) com **Precision Systems** (Bento Grid arquitetural nas áreas técnicas e Command Palette `⌘K`).

## Tokens de Cor (`src/styles/tokens.css`)

| Token | Light Mode | Dark Mode | Uso |
|---|---|---|---|
| `--bg` | `#f9f8f5` | `#0e1012` | Fundo principal |
| `--surface` | `#f1efea` | `#15181c` | Cartões editoriais, footer, callouts |
| `--surface-elevated` | `#ffffff` | `#1a1e24` | Bento técnico, hover elevado |
| `--text` | `#141517` | `#ecebe6` | Texto primário |
| `--text-muted` | `#53565c` | `#989ca5` | Metadados, subtítulos |
| `--border` | `#ddd9cf` | `#252a32` | Divisórias Swiss 1px |
| `--accent` | `#135e4b` | `#4ac2a1` | Acento científico principal |
| `--status-amber` | `#9a5b25` | `#e5a94c` | Badges *In Progress* / *Preprint* |
| `--status-blue` | `#1b4d7e` | `#7ab3ef` | Badges *Growing* / *Experiment* |

## Tipografia (Auto-hospedada via Fontsource)

- **Display / Títulos:** `Instrument Serif` (regular e italic) — sem dependência de CDN externo.
- **Corpo / UI:** `Inter Variable`.
- **Metadados / Código / BibTeX / `⌘K`:** `JetBrains Mono Variable`.

## Acessibilidade (WCAG 2.2 AA)

- Skip link funcional (`#main-content`) visível ao foco por teclado.
- Foco visível global (`:focus-visible` com `outline: 2px solid var(--accent)`).
- Respeito integral a `@media (prefers-reduced-motion: reduce)`.
- Navegação completa por teclado na Command Palette (`Ctrl/Cmd+K`, `↑`, `↓`, `Enter`, `Esc`).
