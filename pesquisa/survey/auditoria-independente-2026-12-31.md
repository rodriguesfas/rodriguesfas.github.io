---
title: Auditoria independente — 31/12/2026
---
Base dev: 35a23f63c54ff5c9a9b0584ef766af1986631dcc. Matriz blob 38621de53faeacd73bba23dd4777c5ea7c6021b5: 52 IDs S01–S52 conferidos. Protocolo v1 preservado; v2 referido, mas texto específico não recuperado nesta rodada. Nenhuma inclusão definitiva.

## Registro de evidências
- Kugic, Kreuzthaler, Schulz (2026), [DOI](https://doi.org/10.3233/SHTI260347), [PubMed](https://pubmed.ncbi.nlm.nih.gov/42175021/). Texto integral curto da editora, seções 1–3 e referências, conferido. n2c2 2019 em inglês, SNOMED CT outubro 2025, UMLS 2025AA; expansão de conceitos anotados até três níveis. Poda radical perde contexto; poda contextual conserva relações, mas produz grafos maiores. Avaliação por especialistas sem tamanho amostral ou métricas quantitativas reportadas no texto. Não demonstra eficácia em QA nem extração automática. Candidato G1/G3, DOI ausente da matriz; elegibilidade v2 pendente.
- Henry e Gong (2026), [KOSMOS](https://doi.org/10.3390/info17040355). Metadados, resumo e descrição de figuras conferidos na editora; leitura integral pendente. ACI-BENCH, geração SOAP, UMLS e proveniência por turno. Ganhos de recall modestos e não significativos; relações acrescentam pouco frente a nós. Candidato G1/G3; DOI e nome ausentes da matriz.
- Pignat et al. (2026), [UNIGRAPHE](https://arxiv.org/abs/2610.16474). Resumo primário conferido; HTML integral inacessível nesta rodada. 5299 anotações, 2196 expressões; entrada anotada por especialistas, não extração automática demonstrada. Preprint, candidato G1/G3, identificador ausente da matriz.
- Das et al., [arXiv:2601.01844](https://arxiv.org/abs/2601.01844): duplicata confirmada de S39; não incluir novamente.
- Pacheco, Nohama e Schulz (2013), [editora](https://periodicos.ufes.br/rbps/pt_BR/article/view/5680): antecedente brasileiro, fora do núcleo temporal v1; não contar como inclusão. Nome ausente da matriz; resumo consultado.

## Busca e PRISMA
31/12/2026: busca web exploratória “clinical narrative ontology knowledge graphs”; não equivale a consulta nativa das cinco bases. N bruto por base indisponível. Três candidatos acima sem identificador correspondente na matriz, um duplicado confirmado e um antecedente histórico. Não alterar PRISMA formal. Snowballing candidato a partir de Kugic: López-García et al. 2012 e López-García & Schulz 2016 (referências 1–2); ainda não triados.

## Revisão crítica
G1: distinguir construção a partir de anotações gold de extração automática de texto bruto. G3: distinguir conformidade ontológica, fidelidade à fonte e desempenho downstream; não inferir uma da outra. G2: comparar nós versus grafo completo, além de RAG denso; ganho de SOAP não prova ganho de QA. G4: não avaliado nesta rodada. Hipótese, não resultado: validação independente de arestas e proveniência pode reduzir erros em grafos clínicos pt-BR. A matriz rotula fichas como completas, mas isso não substitui comprovação independente de leitura. Atribuição individual a Antigravity/Muse/ChatGPT não confirmada; manuscrito e protocolo v2 ainda pendentes. Preservar S01–S52 e não submeter manuscrito.
