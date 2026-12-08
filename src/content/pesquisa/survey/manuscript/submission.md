---
title: "Checklist de submissão — Journal of Biomedical Semantics"
sidebarLabel: "Checklist de submissão — Journal of Biomedical Semantics"
order: 99
group: "Survey"
---
# Checklist de submissão — Journal of Biomedical Semantics

**Estado 29/11/2026: submissão diferida.** O pacote está pronto para quando houver decisão explícita de envio; não abrir o portal nem preencher funding/e-mail por inércia.

Venue primária: [Journal of Biomedical Semantics](https://jbiomedsem.biomedcentral.com/) (BMC). Alternativa: *Journal of Biomedical Informatics*.

Guidelines oficiais: [Submission guidelines](https://jbiomedsem.biomedcentral.com/submission-guidelines) · sistema Editorial Manager / Springer.

## Pacote a carregar

| Item | Ficheiro |
| --- | --- |
| Main TeX | `bmc/survey_jbs_bmc.tex` (`bmcart`, linha mágica BMC) |
| Zip Overleaf | `dist/survey_jbs_bmc_overleaf.zip` (`./pack-overleaf.sh`) |
| Bib | `refs.bib` (já materializado no zip) |
| Tipo de artigo | **Review** (`\dochead{Review}`) |

## Limites verificados nesta revisão (29/11/2026)

- Abstract estruturado (Background / Methods / Results / Conclusions): **≤350 palavras** (limite reportado para JBS) — verificado **348** nesta revisão.
- Legendas de tabelas: curtas (bem abaixo de 300 palavras).
- Comprimento do corpo: ~11k palavras (faixa de trabalho 8–12k; JBS não fixa teto único de review no guia público).
- Bibliografia: Vancouver numérico (`vancouver.bst`).

## Declarations (ainda placeholders)

- [ ] Funding (agência / bolsa / «none»)
- [ ] Corresponding author e-mail institucional definitivo
- [ ] Acknowledgements (se houver)
- [ ] Confirmar competing interests = none
- [ ] Data availability: apontar para matrices/`refs.bib` do site ou repositório DOI

## Antes de clicar Submit

1. Compilar PDF limpo: `cd bmc && latexmk -pdf survey_jbs_bmc.tex`
2. Descomentar stubs `\def\includegraphic{}` / `\def\includegraphics{}` se o portal BMC exigir figuras à parte.
3. Re-ler abstract no PDF (contagem de palavras do publisher pode diferir ligeiramente do TeX).
4. Confirmar que cada âncora numérica (SemClinBr, MedGraphRAG, Sesen, Zhao, Trust the Edge, Das) bate com o DOI no `refs.bib`.
5. Cover letter (rascunho interno, não versionado aqui): enquadrar G1∩G3 + assimetria PT; assinalar Review.

## Não fazer nesta pasta

- Promote `dev`→`main` só com pedido explícito.
- Inventar funding ou co-autores.
