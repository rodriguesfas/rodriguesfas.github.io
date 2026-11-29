# Manuscript — survey (LaTeX draft)

Venue de trabalho: *Journal of Biomedical Semantics* (Springer/BMC). Alternativa: *Journal of Biomedical Informatics*.

| Ficheiro | Função |
| --- | --- |
| `survey_jbs_en.tex` | **Corpo em inglês** (submissão) com `\cite{}` numérico |
| `survey_jbs.tex` | Espelho em português da prosa do site |
| `refs.bib` | Symlink → `../refs.bib` |
| Compilar | `latexmk -pdf survey_jbs_en.tex` |

Notas:

- Compilação local usa `article` + `vancouver.bst` (~6 páginas). Submissão real: migrar ao template BMC no Overleaf.
- Chaves e duplicados: ver [survey → BibTeX](../refs.mdx) no site.
