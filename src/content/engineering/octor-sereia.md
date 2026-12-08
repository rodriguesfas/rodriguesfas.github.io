---
title: "Octor & Sereia — Plataforma Clínica e IA em Produção"
subtitle: "Arquitetura distribuída combinando microsserviços em Rust/Python, agente clínico LLM com tools e motor determinístico NLI para gestão de clínicas médicas."
period: "2023 – Atual"
role: "Co-fundador, Cientista da Computação e Engenheiro de Software"
status: "production"
domain: "Saúde Digital & IA Clínica"
featured: true
order: 1
stack: ["Rust (Actix)", "Python (FastAPI)", "vLLM", "Whisper", "Redis", "NLI / Laya", "PHP", "MySQL", "SQLite", "Docker", "OpenAPI"]
problem: "Clínicas operam com fluxos fragmentados (agenda, prontuário, financeiro, WhatsApp) enquanto LLMs generativos puros trazem risco inaceitável de alucinação clínica e custo imprevisível."
outcome: "Sistema SaaS e camada de IA em operação real: transcrição assíncrona em GPU, agente clínico com ferramentas verificáveis (CID, TUSS, base de conhecimento) e roteamento determinístico via NLI sem prosa livre."
liveUrl: "https://octor.com.br/"
archNodes:
  - title: "API & Orquestração"
    detail: "Rust (Actix) · Auth API Key · OpenAPI"
  - title: "Filas & Workers GPU"
    detail: "Redis · vLLM (Instruct) · Whisper ASR"
  - title: "Tools & Gate NLI"
    detail: "CID · TUSS · NLI (Decisão Tipada) · OCR"
---

## Contexto

A [Octor](https://octor.com.br/) (anteriormente qHoras) nasceu como sistema de agendamento online para clínicas e evoluiu para um ecossistema de saúde digital que abrange aplicações web e mobile, prontuário eletrônico, financeiro, telemedicina, busca clínica, calculadoras clínicas públicas ([calculadoras.octor.com.br](https://calculadoras.octor.com.br/)), inteligência de negócios, automações de atendimento e infraestrutura própria.

Com o avanço de modelos de linguagem (LLMs) e reconhecimento de fala (ASR), o desafio deixou de ser apenas digitalizar formulários e passou a ser **reduzir atrito cognitivo e operacional na rotina clínica sem introduzir riscos de alucinação**.

## Problema de Engenharia

Integrar IA generativa em ambiente clínico expõe três falhas comuns em soluções improvisadas:

1. **Alucinação em atendimento ao paciente:** deixar um LLM gerar texto livre em fluxos de recepção/WhatsApp (SDR) pode produzir orientação clínica indevida ou promessas incorretas de agenda.
2. **Acoplamento entre áudio e agente:** executar transcrição longa (ASR) de forma síncrona na mesma requisição do chat bloqueia workers e degrada latência.
3. **Dependência excessiva de APIs externas:** custos variáveis e restrições de privacidade exigem capacidade de servir modelos em infraestrutura própria (GPU workers e CPU local).

## Arquitetura e Decisões Técnicas

### 1. Agente Clínico Sereia (Rust + Redis + vLLM)
- **Camada de API em Rust (Actix):** baixa sobrecarga de memória, tipagem forte e alta previsibilidade para orquestrar sessões, autenticação por chave e contratos OpenAPI.
- **Execução desacoplada por filas Redis:** requisições pesadas de inferência (vLLM) e transcrição (Whisper) rodam em workers GPU isolados em rede interna (VPN/bare metal + Docker).
- **Tool Calling Clínico:** o agente consulta ferramentas estruturadas — códigos **CID**, tabela **TUSS**, formulários regulatórios e base de conhecimento interna — em vez de depender apenas da memória paramétrica do modelo.

### 2. Motor de Decisão Tipada em CPU (`platform-decide` / NLI / Laya)
- Para classificação de intenção, roteamento de atendimento WhatsApp, triagem de tickets e gate de risco clínico, adotou-se **inferência de linguagem natural (NLI)** e decisões tipadas (ex.: MiniLM e motor Laya) rodando em CPU.
- **Resultado arquitetural:** o sistema decide o estado ou intenção com escore de confiança e dispara respostas controladas e sincronização de CRM — **sem geração de prosa clínica não auditada**.

### 3. Transcrição ASR e Extração Documental (OCR)
- Serviço de transcrição baseado em **Whisper** desacoplado do agente conversacional, processando áudios via jobs assíncronos.
- Pipeline de extração de texto (PDF, DOCX e imagens) com OCR em cascata (Tesseract / RapidOCR) para alimentar migrações e fluxos de CRM.

## Aprendizados

- **Nem todo problema de texto pede um LLM generativo:** separar decisões estruturadas (NLI em CPU) de assistência aberta com tools (vLLM em GPU) reduz drasticamente latência, custo e superfície de risco.
- **Observabilidade e contratos explícitos** (OpenAPI, filas tipadas e logs estruturados) são o que separa um protótipo de IA de software clínico confiável em operação diária.
