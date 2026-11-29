# Pacote BMC local e Overleaf

O template oficial BioMed Central já está versionado em `manuscript/bmc/` (extraído de `bmc_article-tex.zip`, linha mágica `%% BioMed_Central_Tex_Template_v1.06`).

## Compilar localmente

```bash
cd pesquisa/survey/manuscript/bmc
latexmk -pdf survey_jbs_bmc.tex
```

`refs.bib` é symlink para `../refs.bib`. Estilo: `vancouver.bst` (numérico BMC).

## Abrir no Overleaf

1. Zipar o conteúdo de `bmc/` (`.tex`, `.cls`, `.sty`, `.bst`, `refs.bib` resolvido como ficheiro real — não o symlink).
2. New Project → Upload Project.
3. Definir `survey_jbs_bmc.tex` como main document.
4. Antes do upload BMC: descomentar os stubs `\def\includegraphic{}` / `\def\includegraphics{}` se a revista exigir (figuras anexadas à parte).

## Espelho editável

`survey_jbs_en.tex` (`article` + `unsrt`) continua como rascunho de trabalho. Após edições substantivas no espelho, regenerar ou sincronizar o corpo para `bmc/survey_jbs_bmc.tex` (frontmatter `\parttitle{…}` + `\section*` + `backmatter`).

Título alinhado ao protocolo: *Knowledge graphs and semantic representation for clinical NLP: a survey of methods, resources and evaluation (with attention to Portuguese).*
