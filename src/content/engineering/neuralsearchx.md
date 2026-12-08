---
title: "NeuralSearchX — Busca Neural e Resposta a Perguntas"
subtitle: "Pesquisa e desenvolvimento (bolsa FACEPE) em motor de busca semântica baseado em Transformers na NeuralMind."
period: "Mai/2022 – Nov/2022"
role: "Pesquisador e Desenvolvedor em IA / PLN"
status: "completed"
domain: "Busca Neural & PLN"
featured: false
order: 4
stack: ["Python", "Transformers", "FastAPI", "Text Extraction", "Deduplication", "Docker", "AWS (S3, Textract)", "Azure", "SQLAlchemy"]
problem: "Busca lexical tradicional falha ao recuperar respostas precisas em grandes acervos corporativos heterogêneos contendo documentos duplicados e layouts complexos."
outcome: "Desenvolvimento e aprimoramento de pipelines de extração, deduplicação e busca semântica em segundos integrados ao produto NeuralSearchX."
liveUrl: "https://nsx.ai/"
archNodes:
  - title: "Ingestão & Extração"
    detail: "OCR / Textract · Deduplicação de dados"
  - title: "Busca Neural & QA"
    detail: "Transformers · Recuperação semântica"
  - title: "Serviço & Nuvem"
    detail: "FastAPI · Docker · AWS S3 · Azure VM"
---

## Contexto

Durante atuação na [NeuralMind](https://neuralmind.ai/) (maio a novembro de 2022), com pesquisa financiada pela **FACEPE**, participei do desenvolvimento e manutenção do **NeuralSearchX** — motor de busca neural e *Question Answering* projetado para consultar grandes bases documentais em segundos.

## Contribuições Técnicas

- **Extração e higienização documental:** pipelines de extração de texto (incluindo AWS Textract) e **deduplicação de dados** para evitar ruído no índice semântico.
- **Modelos de PLN e Transformers:** apoio à experimentação e integração de modelos de busca neural e resposta a perguntas complexas.
- **Engenharia de serviço:** APIs em Python/FastAPI, persistência via SQLAlchemy, empacotamento em Docker e operação em infraestrutura híbrida AWS (S3) e Azure (VMs e storage).
