---
title: "Auditoria independente do survey"
---
## Auditoria estrutural — 30/12/2026
Inventário das 52 fichas S01–S52 realizado. Não equivale a validação de 52 textos integrais. Achados verificáveis por confronto interno:
- G1 cita S13 para nested NER, mas a matriz identifica S12 como NestedClinBr e S13 como CardioBERTpt. Corrigir referência.
- G1 descreve S43 como sem gold; distinguir ausência de gold para KG de ausência de rótulos em geral.
- G1/G3 misturam estudos de construção, consumo de KG, NER, revisões e recursos. Separar estudos primários elegíveis de referências contextuais e recursos; não usar 52 como total final PRISMA.
- S11 (2020), S16 (2019), S17 (2020), S08 (anterior a 2022) fora da janela 2022–2026 proposta; manter como antecedentes, salvo alteração justificada do protocolo.
- S14, S15 e S18 têm links de repositório/modelo/dataset; exigir publicação identificada ou classificar como literatura cinzenta conforme protocolo.
- S19 GraphRAG geral e S50 CausalRAG: verificar domínio e elegibilidade; não assumir evidência clínica.
- S44 demonstra população ontológica a partir de anotações; não inferir ausência de construção automática em geral.
- Hipóteses G1/G2 de superioridade sobre RAG são prematuras para survey centrado em construção e avaliação. G2 downstream secundário; G4 condicionado à cobertura dos dados.
- Separar evidência de ausência (busca abrangente) de ausência de evidência (amostra atual). Não usar afirmação “PT parou em IE” como conclusão.
## Critérios de auditoria por ficha
Resolver DOI/URL; conferir título, autores, ano, tipo de publicação, versão; extrair trecho/página para método, dados, métricas, limitações; distinguir interpretação dos autores e nossa inferência; verificar duplicatas e elegibilidade; classificar confirmado/parcial/não verificável. Nenhuma ficha ganha status confirmado apenas por existir um link.
## Pendências
Validação externa individual das 52 referências e dos novos candidatos, leitura integral, buscas nativas e exportações, revisão do manuscrito v0.4. Acesso ao corpus SemClinBr pendente. Não declarar auditoria concluída. Preservar versões anteriores e registrar correções em dev.
