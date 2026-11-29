# Migrar para o template BMC (Overleaf)

1. Em [Overleaf](https://www.overleaf.com/), New Project → Upload Project, ou Gallery → procurar **BMC Article**.
2. Substituir o corpo do template pelo conteúdo de `survey_jbs_en.tex` (secções Background … Declarations).
3. Carregar `refs.bib` (ASCII) e usar o estilo bibliográfico do template BMC (geralmente Vancouver/BMC).
4. Mapear classes:
   - local `article` → `bmcart` (ou classe do gallery BMC)
   - `\section{Background}` permanece
   - `\section*{Declarations}` → bloco Declarations do template
5. Título de trabalho alinhado ao protocolo: *Knowledge graphs and semantic representation for clinical NLP: a survey of methods, resources and evaluation (with attention to Portuguese).*
6. Densidade actual do rascunho local: ~4–5k palavras; alvo venue 8–12k — expandir Related work / per-system paragraphs no Overleaf se o editor pedir comprimento.
