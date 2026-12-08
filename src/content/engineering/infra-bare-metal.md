---
title: "Infraestrutura Bare Metal & Operações"
subtitle: "Operação de servidores bare metal próprios, orquestração de contêineres, infraestrutura como código, backups e inferência em GPU em rede interna."
period: "2023 – Atual"
role: "Engenheiro de Software e Operações"
status: "production"
domain: "Infraestrutura & Operações"
featured: false
order: 7
stack: ["Linux", "Docker", "Docker Swarm", "Ansible", "MySQL", "Redis", "vLLM", "Whisper", "Backups", "Observabilidade"]
problem: "Operar uma plataforma de saúde em produção, com dados clínicos sensíveis, exige controle total sobre a infraestrutura: previsibilidade de custo, isolamento de rede, backups verificáveis e capacidade de servir modelos de IA localmente, sem depender de nuvem pública para cada carga de trabalho."
outcome: "Ambientes de produção e desenvolvimento em servidores próprios, com deploys orquestrados, backups regulares e monitoramento contínuo, sustentando a plataforma clínica e a inferência em GPU em operação diária."
archNodes:
  - title: "Bare Metal & Ambientes"
    detail: "Servidores próprios · Produção e desenvolvimento separados"
  - title: "Contêineres & Orquestração"
    detail: "Docker · Docker Swarm · Deploys declarativos"
  - title: "GPU & Inferência"
    detail: "vLLM · Whisper · Rede interna isolada"
---

## Contexto

A plataforma clínica descrita no estudo da Octor roda sobre infraestrutura própria: servidores bare metal dedicados, em vez de instâncias efêmeras de nuvem pública. A decisão nasceu de três exigências do domínio — **custo previsível** em cargas de trabalho constantes, **isolamento de rede** para dados clínicos e **capacidade de GPU local** para transcrição e inferência — e se consolidou numa operação contínua de configuração, deploy, backup e monitoramento.

## Problema de Operação

Operar servidores próprios resolve o custo e o controle, mas transfere para a equipe tudo o que a nuvem gerenciada abstrai:

1. **Separação de ambientes:** desenvolvimento e produção precisam ser independentes, para que um deploy em teste nunca afete o atendimento das clínicas.
2. **Reprodutibilidade:** cada servidor precisa ser configurável do zero, a partir de código versionado, e não de ajustes manuais acumulados.
3. **Continuidade:** falhas de disco, de serviço ou de deploy precisam ter recuperação definida e testada, com backups regulares dos dados.
4. **Segurança e acesso:** segredos, credenciais e acessos administrativos precisam de gestão dedicada, com exposição mínima à internet.

## Arquitetura e Decisões Técnicas

### 1. Servidores próprios e separação de ambientes
- Ambientes de **produção e desenvolvimento em servidores bare metal dedicados e separados**, com a mesma base de configuração.
- Serviços empacotados em **contêineres Docker** e orquestrados com **Docker Swarm**, com deploys declarativos por aplicação e healthchecks.
- Rede interna isolada entre serviços, com exposição pública restrita ao necessário.

### 2. Infraestrutura como código
- Configuração dos servidores e dos serviços versionada em repositório próprio, aplicada com **Ansible**: pacotes, usuários, firewall, serviços e agendamentos descritos em código, e não em procedimentos manuais.
- Deploys acionados por hooks a partir do repositório da aplicação, com o mesmo fluxo para desenvolvimento e produção.

### 3. Backups e recuperação
- Backups regulares de bancos de dados e de arquivos, com cópias em mais de um destino, incluindo armazenamento externo.
- Rotinas de verificação dos backups e procedimentos de recuperação documentados, com testes periódicos em ambiente isolado.

### 4. Segredos, firewall e hardening
- Segredos e credenciais gerenciados em **cofre de segredos dedicado**, com acesso restrito e rotação quando necessário.
- Firewall com negação por padrão, acesso administrativo restrito por chave e serviços administrativos expostos apenas pela rede interna.

### 5. Monitoramento e observabilidade
- Coleta contínua de métricas e logs dos serviços, com alertas para indisponibilidade e anomalias.
- Painéis de status e verificação periódica da saúde dos serviços em produção.

### 6. Inferência em GPU em rede interna
- Workers de GPU dedicados à transcrição de áudio (Whisper) e à inferência de modelos de linguagem (vLLM), servindo os modelos localmente, sem enviar áudio ou texto clínico para APIs externas.
- Filas desacoplam as requisições pesadas do atendimento síncrono, mantendo a latência do produto sob controle.

## Aprendizados

- **Infraestrutura própria é um produto, não um improviso:** o que sustenta a operação é a disciplina de versionar configuração, automatizar deploys e testar recuperação — não o hardware em si.
- **Separar ambientes e isolar a rede** reduz drasticamente o raio de qualquer falha ou incidente.
- **Servir modelos localmente** resolve ao mesmo tempo custo, privacidade e previsibilidade, desde que a operação de GPU tenha monitoramento e capacidade planejados.
