# Auditoria independente — 01/01/2027, segunda rodada

Matriz dev SHA 38621de53faeacd73bba23dd4777c5ea7c6021b5: 52 IDs únicos na tabela. Protocolo, gaps e relatório anterior consultados. Busca de commits por survey vazia; cinco commits recentes recuperados sem garantia de branch. Não alterar matriz histórica.

## Evidências

1. Kugic, Amila; Kreuzthaler, Markus; Schulz, Stefan (2026), Studies in Health Technology and Informatics 336, 1054–1055. DOI https://doi.org/10.3233/SHTI260347; PMID 42175021. Texto integral lido em https://journals.sagepub.com/doi/full/10.3233/SHTI260347, seções 1–3 e referências. Corpus inglês n2c2 2019 já anotado; SNOMED CT outubro 2025, UMLS 2025AA. Expansão de subgrafos até três níveis, fusão por documento e poda por mapeamento terminológico ou conectividade. Especialistas revisaram nós removidos. Poda radical frequentemente reduziu subgrafos ao conceito inicial; alternativa contextual preservou relações, mas gerou grafos maiores. Não apresenta métricas quantitativas de custo, concordância ou QA; avaliação de recuperação é futura. Candidato direto G1/G2/G3, não prova extração automática nem superioridade clínica. Data PubMed maio e página SAGE agosto: registrar ambas sem confundir versões.
2. Riedel, Andrea; Kreuzthaler, Markus; Schulz, Stefan (2026), DOI https://doi.org/10.3233/SHTI260391, https://pubmed.ncbi.nlm.nih.gov/42175064/. Resumo: dois anotadores, 20 fragmentos, kappa conceitos 0,32 e predicados 0,78; velocidade relativa 7,97. Candidato de apoio G3; texto integral e elegibilidade pendentes.
3. Pignat et al., https://arxiv.org/abs/2610.16474, preprint 12/10/2026. Resumo: UNIGRAPHE determinístico, 5299 anotações em 2196 expressões pós-coordenadas; texto HTML inacessível. Candidato G1, não confundir montagem a partir de anotações com extração ponta a ponta.

## Deduplicação e PRISMA
Busca web exploratória `clinical narrative SNOMED knowledge graphs`, 01/01/2027. Três candidatos acima sem seus identificadores na matriz; já mencionados em relatórios anteriores, portanto não contar como novas descobertas. Lan 2610.24390 consta na matriz S32: não reincluir. Uma leitura integral, dois resumos, zero inclusões definitivas. Não houve exportação nativa das cinco bases. Snowballing inicial pelas quatro referências de Kugic: 2012, 2016 e 2020 fora do recorte histórico; Alahmar et al. 2022 sobre caminhos clínicos é candidato à triagem, não inclusão. Não modificar contagens PRISMA sem protocolo V2 integral e deduplicação global.

## Revisão crítica
G1: separar normalização, expansão ontológica e extração de relações afirmadas na narrativa. G2: medir perda de contexto e custo, não inferir ganho de desempenho. G3: avaliação humana de poda não equivale a validação de todas as arestas. G4: grafo por documento não comprova consistência longitudinal. Hipóteses, não resultados da tese. Atribuição individual a Antigravity/Muse/ChatGPT e revisão integral do manuscrito ainda pendentes.
