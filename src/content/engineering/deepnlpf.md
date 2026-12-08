---
title: "DeepNLPF — Framework Extensível de Pipelines de PLN"
subtitle: "Arquitetura open source desenvolvida no Mestrado (CIn/UFPE) e publicada no LREC 2020 para integrar e paralelizar ferramentas heterogêneas de Processamento de Linguagem Natural."
period: "2017 – 2020"
role: "Autor Principal e Pesquisador (Mestrado CIn/UFPE — CAPES)"
status: "published"
domain: "Processamento de Linguagem Natural & Open Source"
featured: true
order: 2
stack: ["Python", "NLP Pipelines", "Multiprocessing", "Plugin Architecture", "GUI", "Database Persistence"]
problem: "Integrar múltiplos toolkits de PLN (tokenização, análise sintática, anotação semântica) exige reescrever adaptadores para formatos, linguagens e representações incompatíveis, com execução sequencial lenta."
outcome: "Framework extensível com gestão de plugins, execução paralela transparente, estatísticas de corpus e interface gráfica. Publicado no LREC 2020 (Marseille, França) e mantido em organização open source com 18 repositórios."
repoUrl: "https://github.com/deepnlpf"
liveUrl: "https://deepnlpf.github.io/site/"
paperUrl: "https://aclanthology.org/2020.lrec-1.895/"
archNodes:
  - title: "Plugin Manager"
    detail: "Integração de toolkits externos (lexical, sintático, semântico)"
  - title: "Parallel Executor"
    detail: "Multiprocessing transparente por documento/corpus"
  - title: "API, GUI & Storage"
    detail: "Exportação customizável + persistência + estatísticas"
---

## Contexto

Desenvolvido durante o Mestrado em Ciência da Computação no Centro de Informática da UFPE (orientação do Prof. Dr. Robson Fidalgo e coorientação do Prof. Dr. Rinaldo Lima), o **DeepNLPF** (*Deep Natural Language Processing Framework*) resultou em dissertação de mestrado e publicação internacional no **LREC 2020** em parceria com pesquisadores da UFPE, UFRPE e Aix-Marseille Université (França).

## Problema

Pipelines reais de PLN raramente dependem de uma única biblioteca: pesquisadores e engenheiros precisam combinar diferentes ferramentas para tarefas lexicais, sintáticas e semânticas. Na prática, isso gera:

- Incompatibilidade de formatos de entrada/saída e esquemas de tokenização;
- Código "cola" frágil difícil de reproduzir entre experimentos;
- Processamento sequencial lento em corpora extensos;
- Barreira de entrada alta para usuários não especialistas em programação.

## Arquitetura e Estratégia de Implementação

1. **Arquitetura orientada a plugins:** abstração padronizada para plugar ferramentas de terceiros independentemente da linguagem ou formato nativo de saída.
2. **Customização completa de pipeline via API:** o usuário define quais subtarefas executar, formatos de entrada/saída e persistência dos resultados anotados em banco de dados.
3. **Execução paralela transparente:** estratégias de *multiprocessing* integradas ao núcleo do framework, reduzindo significativamente o tempo de execução em comparação com pipelines sequenciais equivalentes.
4. **Interface Gráfica (GUI) e Estatísticas de Corpus:** camada visual para permitir o uso por pesquisadores de outras áreas (como linguística e saúde) sem necessidade de escrever scripts complexos.

## Resultados e Referências

- **Artigo internacional:** *DeepNLPF: A Framework for Integrating Third Party NLP Tools*, LREC 2020, ELRA / [ACL Anthology](https://aclanthology.org/2020.lrec-1.895/), pp. 7244–7251.
- **Dissertação (UFPE):** disponível no [Repositório Institucional da UFPE](https://repositorio.ufpe.br/handle/123456789/37648).
- **Organização Open Source (18 repositórios):** [github.com/deepnlpf](https://github.com/deepnlpf) — inclui núcleo, dashboard gráfico, benchmarking e plugins para toolkits como SpaCy, Stanza, SciSpaCy, StanfordCoreNLP, SEMAFOR, SupWSD e MongoDB.
- **Documentação do projeto:** [deepnlpf.github.io/site](https://deepnlpf.github.io/site/).
