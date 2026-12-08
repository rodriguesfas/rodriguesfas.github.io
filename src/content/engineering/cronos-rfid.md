---
title: "Cronos Cariri — Coletor RFID de Cronometragem Esportiva"
subtitle: "Software de leitura contínua de tags RFID Impinj para registro preciso de tempo em corridas de rua e provas de motobike."
period: "2019 – 2020"
role: "Desenvolvedor de Software"
status: "completed"
domain: "Sistemas em Tempo Real & RFID"
featured: false
order: 6
stack: ["Java", "Python", "Impinj RFID", "Node.js", "Angular", "WebSocket", "MongoDB"]
problem: "Em provas esportivas com dezenas de atletas cruzando o pórtico simultaneamente, leituras perdidas ou atrasos de sincronização comprometem a classificação oficial."
outcome: "Coletor de tags RFID integrado a leitores Impinj com transmissão em tempo real via WebSockets e persistência em MongoDB."
archNodes:
  - title: "Leitor Impinj"
    detail: "Captura contínua de tags RFID UHF"
  - title: "Coletor & Stream"
    detail: "Java / Python · Deduplicação · WebSocket"
  - title: "Painel & Persistência"
    detail: "Node.js · Angular · MongoDB"
---

## Contexto e Problema

Em competições esportivas como corridas de rua e provas de motobike, o pórtico de chegada recebe rajadas simultâneas de leitura de chips RFID. O software precisa capturar eventos sem perda, filtrar leituras duplicadas de um mesmo atleta no mesmo instante e publicar tempos atualizados em tempo real para a organização.

## Estratégia de Implementação

- Integração direta com leitores RFID **Impinj**, priorizando baixa latência e estabilidade sob rajadas de leitura.
- Streaming de eventos em tempo real via **WebSockets** conectando o coletor ao painel web em Angular/Node.js.
- Armazenamento de registros brutos e apurados em **MongoDB** para auditoria pós-prova.
