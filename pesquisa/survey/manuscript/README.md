# Manuscript — survey (LaTeX draft)

Venue de trabalho: *Journal of Biomedical Semantics* (Springer/BMC). Alternativa: *Journal of Biomedical Informatics*.

| Ficheiro | Função |
| --- | --- |
| `bmc/survey_jbs_bmc.tex` | **Pacote BMC** (`bmcart` + Vancouver) — preview local / Overleaf / submissão |
| `bmc/bmcart.cls`, `bmcart-biblio.sty`, `*.bst` | Template oficial BioMed Central (v1.06) |
| `survey_jbs_en.tex` | Espelho editável em `article` + `unsrt` |
| `survey_jbs.tex` | Espelho curto em português |
| `refs.bib` | Symlink → `../refs.bib` (ASCII); em `bmc/` aponta para o mesmo |
| `OVERLEAF_BMC.md` | Como abrir o pacote BMC no Overleaf |
| Compilar BMC | `cd bmc && latexmk -pdf survey_jbs_bmc.tex` |
| Compilar espelho | `latexmk -pdf survey_jbs_en.tex` |

Estado 29/11/2026: pacote BMC local (~10.6k palavras / 24p com biblio Vancouver); espelho `article` alinhado ao título do protocolo.
