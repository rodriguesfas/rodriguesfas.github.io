# Auditoria primária — S44 e S39

## S44 — Oliveira e Rodrigues (2026)
Fonte integral: https://aclanthology.org/2026.propor-2.20.pdf, pp. 128–134, seções 3–5.

- Confirmado: população OWL a partir de XML anotado, Python/Owlready2; 57 classes, 17.663 indivíduos, 23 propriedades de objeto, 7 de dados, 87.634 axiomas e 1.000 episódios.
- Avaliação: contagens, HermiT e consultas SPARQL; não foi demonstrada avaliação independente de fidelidade ao texto original.
- Limitações declaradas: duplicação lexical, representação de negação e atributos como classes, relações genéricas, alinhamento formal incompleto com SNOMED CT/ICD.
- Hipótese nossa, não resultado dos autores: investigar se a reutilização de indivíduos por expressão lexical mistura contextos de episódios diferentes; testar com pares de afirmações contraditórias e proveniência por ocorrência. A representação de negação existe; não afirmar que está ausente.
- O artigo cita Kugic et al. (2024), Manda (2025) e Dalloux et al. (2021): candidatos a rastreamento de referências, sem inclusão automática.

## S39 — Das et al. (2026)
Fonte: https://arxiv.org/abs/2601.01844 (resumo, preprint v1). Confirma extração direta de texto, incerteza por entropia, RDF/OWL e validação por consenso de LLMs sem gold. Não sustenta alegação de ineditismo de pipeline texto→KG ou de avaliação semântica em geral. Texto integral ainda a auditar.

## Decisão metodológica provisória
Separar consistência lógica, fidelidade de afirmações e desempenho downstream. Avaliar por ocorrência, com sujeito, polaridade, modalidade, tempo, relação e evidência textual; medir omissões, inserções e alterações por etapa. A originalidade dessa combinação ainda não está comprovada. Não pressupor GraphRAG como solução. S01 DOI inacessível nesta consulta; procurar cópia alternativa. Manter 52 registros históricos, sem confundir com estudos elegíveis PRISMA.
