---
title: "Triagem complementar — PubMed e ACL"
---
Busca web direcionada aos domínios PubMed e ACL Anthology, 30/12/2026. Não equivale à execução nativa das bases; sem totais brutos ou exportação PRISMA. Verificação literal de identificadores na matriz: [["SHTI260347",false],["42175034",false],["2026.bionlp-1.46",false],["2026.lrec-1.592",false],["2025.acl-long.1251",false],["37230406",false],["36714202",false],["2025.clinicalnlp-1.4",false]]. Ausência literal não comprova ausência por título.

## Núcleo
- [Kugic et al. 2026](https://doi.org/10.3233/SHTI260347): texto integral consultado. n2c2 2019 anotado, SNOMED/UMLS, poda radical vs contextual, revisão por especialistas. Poda radical remove contexto; contextual retém estruturas relacionadas. Não apresenta avaliação explícita por polaridade, experienciador ou incerteza no texto consultado. Candidato central; não reivindicar novidade genérica de preservação de contexto.
- [Moon et al. 2026](https://pubmed.ncbi.nlm.nih.gov/42175034/): resumo; 250 listas clínicas coreanas anotadas para avaliação; cinco LLMs e três normalizações; F1 exato 0,65, parcial 0,70. Grafo de 2.000 listas, 1.983 entidades e 3.208 relações. Candidato central, confirmar texto integral e avaliação de qualificadores.

## Métodos adjacentes
- [Lee et al. 2026, CAP](https://aclanthology.org/2026.bionlp-1.46/): resumo; proposições clínicas ancoradas em fonte, estado de verificação, temporalidade, fonte/falante e ação. Objetivo geração de notas, não KG; evidência contra novidade ampla de representação fiel.
- [Chaturvedi et al. 2025, GraphTREx](https://aclanthology.org/2025.acl-long.1251/): resumo; extração de relações temporais i2b2 2012, melhoria reportada de 5,5% no F1 TempEval; não confundir grafo interno do modelo com KG de paciente.
- [Miller et al. 2026](https://aclanthology.org/2026.lrec-1.592/): resumo; corpus psiquiátrico com 13 mil relações temporais, baseline F1 0,152; evidencia dificuldade de transferência entre especialidades.
- [Lossio-Ventura et al. 2023](https://pubmed.ncbi.nlm.nih.gov/36714202/): resumo; avaliação externa de seis sistemas, incluindo negação, abreviação, ambiguidade; CLAMP F1 0,63 em conceitos negados.
- [Zhao e Vydiswaran 2025](https://aclanthology.org/2025.clinicalnlp-1.4/): resumo; relações temporais em eventos previamente identificados; candidato complementar.
- [Revisão EHR-KG 2023](https://pubmed.ncbi.nlm.nih.gov/37230406/): resumo; revisão concorrente de representação, extração e completude; usar para delimitar novidade do survey, não como estudo primário.

## Decisão provisória
G1∩G3: medir fidelidade de afirmações clínicas completas em relação ao texto fonte, distinguindo extração, normalização e transformação ontológica. Separar erros de omissão, adição e alteração de qualificadores; validar com anotação independente. Hipótese ainda aberta, não demonstrada. Manter S01–S52 até deduplicação por título/DOI e triagem integral. Pendências: buscas nativas PubMed/ACL e Scopus/WoS/IEEE/ACM, exportações, snowballing, textos integrais restantes, acesso SemClinBr. Não declarar PRISMA concluído.
