---
title: Auditoria complementar — fidelidade contextual por episódio
---

Data de verificação: 01/01/2027. HEAD dev consultado: a7b7138b74114efb66fbd2c2481dcaae585c4259. Protocolo v2 em `proposta_l1_prisma.mdx`, recorte de publicação jan/2022–dez/2026. Deduplicação textual por DOI, título e sobrenomes nos arquivos do survey e auditorias correntes: Kim et al. abaixo não localizado pelo DOI/título; Colicchio et al. já registrado em `auditoria-independente-2027-01-01-03.md`. Não criar novo ID nem mudar S01–S52 antes da triagem formal.

## 1. Antecedente direto: Kim et al., Nature Medicine (2026)

Edward Kim, Richard Foty, Avnesh S. Thakor et al. *Computable longitudinal patient journeys from structured and unstructured EHR data*. Nature Medicine 32, 4747–4757, 10/09/2026. [DOI 10.1038/s41591-026-04695-x](https://doi.org/10.1038/s41591-026-04695-x). [Texto editorial](https://www.nature.com/articles/s41591-026-04695-x), resultados de extração e montagem do KG, Methods (extração, normalização, verificação e validação por especialistas), Discussion, disponibilidade de dados e código examinados; não se declara leitura integral dos anexos.

Constrói proposições atômicas de notas livres, acompanha mudanças entre consultas, preserva polaridade separada do conceito, vincula evidência textual, normaliza em ontologias e organiza observações em grafo individual longitudinal. A validação principal revisa extrações de 100 visitas; 20 tiveram segunda avaliação independente e adjudicação por terceiro médico. Nas 70 visitas avaliadas somente pelo primeiro médico, F1 de 97,6%; detecção de omissões artificialmente inseridas: 26/32 (81,2%). A comparação separada de extratores em 20 visitas adjudica saídas de modelos, não anota notas de novo, portanto seus resultados são de precisão. O artigo também analisa erros de qualificadores e polaridade de asserção, incluindo negações inferidas por ausência de menção.

[Repositório de validação (Apache 2.0)](https://github.com/MyOwnMed/glp1_nature2026_extraction_validation), [arquivo Zenodo](https://zenodo.org/records/22149576): código, resultados e rótulos de adjudicação para reproduzir avaliações; EHR original licenciado e plataforma produtiva de extração/construção de KG proprietária não distribuídos. Não é baseline ponta a ponta imediatamente executável em PT-BR. Os resultados de extração não são métricas de fidelidade em cada estágio do grafo.

**V2:** IC1–IC5 preliminarmente atendidos, sem EC evidente. Novo candidato forte no núcleo (publicado dentro do recorte); busca retrospectiva em janeiro não muda data de publicação nem protocolo congelado. Registrar data de recuperação, confirmar deduplicação semântica e inclusão após segunda triagem. Não reivindicar novidade de asserções com proveniência, monitoramento de mudanças, avaliação de negação, construção longitudinal ou adjudicação independente. Ainda cabe investigar, não afirmar como inédito, um protocolo de perda por estágio em PT-BR com dados e gold viáveis.

Snowball retrospectivo, ainda não triado: refs. 10–11 de Kim et al. (conformal prediction/verification, AAAI 2025; structured extraction, IEEE BigData 2024) e ref. 22 (Chung et al., NEJM AI 2025, DOI 10.1056/AIdbp2500418); verificar relação entre estudos, evitar duplicidade.

## 2. Colicchio et al. (2023) e S44

[Colicchio et al., AMIA 2023, PMID 38222434](https://pmc.ncbi.nlm.nih.gov/articles/PMC10785934/), passos 1–2: já triado na rodada 03; ocorrência separada de conceito, ancoragem de episódios e modificadores de contexto são antecedentes conceituais. A prova de conceito com duas notas do mesmo paciente não estabelece desempenho automático. IC4 segue pendente de decisão; não contar novamente. A abertura direta PMC retornou CAPTCHA nesta checagem; o relatório anterior e consulta indexada sustentam a identificação, não nova leitura integral.

[Oliveira e Rodrigues, PROPOR 2026, §§3.1–3.3](https://aclanthology.org/2026.propor-2.20.pdf#page=2), S44, já auditado: XML anotado fornece ID de documento, spans e relações; há população ontológica e ligação episódio–conceito. Uma representação com identificadores reutilizados motiva testar escopo de asserção. Não presumir erro no sistema publicado sem reproduzir sua implementação.

## 3. Teste de contrato, não benchmark

Fixar extração, normalização e asserções de entrada; variar apenas a representação de polaridade. Três documentos fictícios (A: “Paciente nega tosse.”; B: “Paciente relata tosse.”; C: “Paciente relata febre.”). Spans half-open em pontos de código Unicode. O avaliador consultou quatro pares episódio/conceito:

| Episódio/conceito | Referência e fonte | Conceito com polaridade global | Asserção por menção |
|---|---|---|---|
| A/tosse | negada, A[14:19] | mista | negada |
| B/tosse | afirmada, B[16:21] | mista | afirmada |
| C/tosse | não mencionada, sem span | não mencionada | não mencionada |
| C/febre | afirmada, C[16:21] | afirmada | afirmada |

Implementação determinística: cada conceito global agrega o conjunto de polaridades observadas; somente consulta de episódio que contém o conceito recupera esse conjunto (cardinalidade >1 retorna mista). A variante local recupera entrada por episódio e conceito, preservando seu span. Acurácia de polaridade 2/4 contra 4/4; a variante local acerta também as quatro fontes esperadas, incluindo ausência de span. Inverter ordem de ingestão preserva os resultados. Os três spans foram conferidos por substring. Não há modelo, pacientes reais, nem reprodução do código S44. O comparador global foi deliberadamente simplificado; demonstra falha possível de perda de escopo, não eficácia científica de uma técnica nova. Próximo caso: duas menções contraditórias dentro de uma nota, resolução temporal e evidência cruzada, com gold por ocorrência.

## 4. Dados e próximos passos

[SemClinBr](https://link.springer.com/article/10.1186/s13326-022-00269-1) tem negação ligada a conceitos e relações genéricas; sua descrição de registros completos não garante chaves estáveis de paciente/consulta, datas utilizáveis ou gold de relações temporais na versão concedida. Acesso não confirmado. Verificar essas condições e sobreposição com TempClinBr/NestedClinBr antes de planejar longitudinalidade; se não disponíveis, delimitar avaliação real por nota e experimento longitudinal como sintético. Não fazer novo pedido de acesso.

Busca dirigida e consulta a fontes primárias; não execução nativa das cinco bases. Um novo candidato forte, dois antecedentes existentes confrontados, zero inclusões definitivas. Matriz, PRISMA e manuscrito intocados. G1/G3/G4: combinar métricas de fidelidade com gold independente e decompor erros por estágio, não confundir acurácia de extração ou validade estrutural com fidelidade temporal por episódio. Originalidade e escopo experimental permanecem abertos.
