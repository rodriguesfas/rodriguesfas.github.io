---
title: "Expansão bibliográfica — 30/12/2026"
---
## Estado e método
Primeira passagem S01–S52 preservada. Busca exploratória web em 30/12/2026, não equivale a busca sistemática em bases indexadas. Consultas: "clinical narrative knowledge graph construction semantic fidelity negation temporality experiencer evaluation 2025 2026"; "clinical Portuguese SemClinBr relation extraction negation temporal corpus knowledge graph 2024 2025 2026". Sem contagem PRISMA nesta etapa. Triagem por resumo e deduplicação pendentes.

## Evidências e candidatos
- Kugic, Kreuzthaler e Schulz (2026), [Transforming Annotated Clinical Narratives into Pruned Interoperable Knowledge Graphs with SNOMED CT](https://doi.org/10.3233/SHTI260347). n2c2 2019, anotações como entrada, SNOMED/UMLS; avaliação de poda por especialistas. Poda radical perde contexto; abordagem contextual preserva relações. Ameaça direta à alegação ampla de novidade em fidelidade semântica. Verificar avaliação de polaridade, experienciador e incerteza no texto integral.
- Das et al. (2026), [Clinical Knowledge Graph Construction and Evaluation with Multi-LLMs via Retrieval-Augmented Generation](https://arxiv.org/abs/2601.01844). Preprint, extração de texto livre, ontologia RDF/OWL, consenso entre modelos e incerteza. Sem gold segundo resumo. Verificar validação independente e sobreposição com estudos existentes.
- Almeida et al. (2026), [Clinical named entity recognition in the Portuguese language](https://arxiv.org/abs/2603.26510). Preprint, SemClinBr e corpus privado; melhor micro-F1 0,76 (mmBERT-base). NER não implica fidelidade de relações. Verificar duplicata S38.
- [Avaliação de Grandes Modelos de Linguagem na Extração de Informações Clínicas](https://doi.org/10.59681/2175-4411.v16i.Especial.2024.1306). SemClinBr, 30 narrativas para experimento e seis exemplos few-shot. Investigar tratamento de negação e critérios de avaliação.
- [Text Knows What, Tables Know When](https://pmc.ncbi.nlm.nih.gov/articles/PMC13317648/). Reconstrução temporal combinando notas e dados estruturados; candidato G4, não pressupor equivalência a extração apenas textual.

## Auditoria SemClinBr
[Artigo original](https://doi.org/10.1186/s13326-022-00269-1): 1.000 notas, 65.117 entidades, 11.263 relações; concordância 0,71 estrita e 0,92 relaxada. [Repositório](https://github.com/HAILab-PUCPR/SemClinBr): ferramenta de anotação, listas de abreviações e pistas de negação públicas; corpus exige formulário assinado. Rinaldo aguarda acesso. Negação já é anotada e foi avaliada em trabalhos anteriores; não reivindicar novidade por simplesmente detectá-la.

## Próxima passagem formal
Pesquisar PubMed, Scopus, WoS, IEEE, ACM, ACL Anthology, incluindo citações retrospectivas e prospectivas. Registrar consulta adaptada por base, data, filtros, total bruto, exportação e exclusões justificadas. String núcleo: ("clinical notes" OR "clinical narratives" OR "electronic health records") AND ("knowledge graph" OR ontology OR "semantic representation") AND (construction OR extraction OR population OR evaluation). Busca complementar por assertion, negation, uncertainty, experiencer, temporality, provenance, relation extraction e semantic fidelity, sem exigir esses termos na busca núcleo. Literatura internacional; experimentos PT-BR. Extrair entrada (bruta/anotada), unidade paciente/encontro, dimensões semânticas, gold, validação humana, métricas intrínsecas, downstream, acesso e limitações. Não alegar lacuna comprovada até síntese e triagem completas.
