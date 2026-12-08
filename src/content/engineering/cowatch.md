---
title: "CoWatch — Plataforma de Gestão Pecuária e Rebanho"
subtitle: "Sistema full-stack web e mobile para gestão administrativa, financeira e de manejo leiteiro em fazendas."
period: "2024 – 2026"
role: "Fundador e Engenheiro de Software"
status: "completed"
domain: "Agrotecnologia"
featured: true
order: 3
stack: ["PHP (CodeIgniter)", "JavaScript", "Framework7", "Python (FastAPI)", "MySQL", "Linux"]
problem: "Pequenas e médias propriedades leiteiras gerenciam controle de produção, ciclo reprodutivo, pesagens e finanças em anotações isoladas, perdendo histórico individual por animal."
outcome: "Plataforma operacional ponta a ponta acessível via celular e desktop integrando gestão financeira, colaboradores, propriedades e histórico completo do rebanho."
liveUrl: "https://cowatch.com.br/"
archNodes:
  - title: "Mobile-First UI"
    detail: "Framework7 + JavaScript para uso em campo"
  - title: "Core Web & APIs"
    detail: "PHP (CodeIgniter) + Python (FastAPI)"
  - title: "Domínio Pecuário"
    detail: "MySQL · Lactação · Reprodução · Financeiro"
---

## Contexto e Problema

Na pecuária leiteira, decisões sobre descarte, nutrição, secagem e rentabilidade dependem do cruzamento entre dados zootécnicos individuais (lactação, nascimentos, pesagens, ocorrências) e fluxo financeiro da propriedade. Em muitas fazendas, esses registros ficam espalhados em cadernos ou planilhas desconectadas.

## Arquitetura e Escopo Entregue

Como fundador e único engenheiro responsável por todo o ciclo de desenvolvimento da plataforma, projetei e implementei:

- **Interface adaptada para campo e escritório:** uso de Framework7 e JavaScript para proporcionar experiência fluida no smartphone diretamente no curral, sem abrir mão de painéis gerenciais no desktop.
- **Gestão administrativa:** dashboard financeiro, cadastro de propriedades, controle de colaboradores e permissões de acesso remoto.
- **Gestão zootécnica:** controle leiteiro, registros de nascimentos, ciclo reprodutivo, secagens, pesagens periódicas, ocorrências sanitárias e movimentações do rebanho com histórico auditável.
- **Base preparada para telemetria:** APIs em Python/FastAPI estruturadas para futuras integrações com sensores e dispositivos IoT.
