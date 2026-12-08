# Site pessoal — Astro 5 (rodriguesfas.github.io)
# Uso: make help | make up | make down | make status | make build | make deploy …

.DEFAULT_GOAL := help

PORT          ?= 4321
HOST          ?= 0.0.0.0
DEPLOY_BRANCH ?= main
DEPLOY_REMOTE ?= origin
PID_DIR       := .make
PID_FILE      := $(PID_DIR)/dev.pid
LOG_FILE      := $(PID_DIR)/dev.log
NPM           ?= npm

.PHONY: help install deps up dev down restart status logs \
	build preview serve clear check test test-e2e deploy cv-pdf migrate \
	sync-pesquisa sync-disciplinas-slides convert-disciplinas-slides clean

help: ## Lista os comandos disponíveis
	@echo "Comandos:"
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36mmake %-26s\033[0m %s\n", $$1, $$2}'
	@echo ""
	@echo "Variáveis: PORT=$(PORT)  HOST=$(HOST)  DEPLOY_BRANCH=$(DEPLOY_BRANCH)"

install: ## Instala dependências (npm install)
	$(NPM) install

deps: install ## Alias de make install

up: ## Sobe o site em desenvolvimento em background (http://localhost:4321)
	@mkdir -p $(PID_DIR)
	@if [ -f $(PID_FILE) ] && kill -0 $$(cat $(PID_FILE)) 2>/dev/null; then \
		echo "Já está rodando (PID $$(cat $(PID_FILE))) → http://localhost:$(PORT)"; \
	else \
		echo "Subindo site em http://localhost:$(PORT) …"; \
		nohup $(NPM) run dev -- --host $(HOST) --port $(PORT) > $(LOG_FILE) 2>&1 & echo $$! > $(PID_FILE); \
		sleep 1; \
		if kill -0 $$(cat $(PID_FILE)) 2>/dev/null; then \
			echo "OK (PID $$(cat $(PID_FILE))). Logs: make logs"; \
		else \
			echo "Falha ao subir. Veja: make logs"; \
			rm -f $(PID_FILE); \
			exit 1; \
		fi; \
	fi

dev: ## Sobe o servidor de desenvolvimento em primeiro plano (Ctrl+C para sair)
	$(NPM) run dev -- --host $(HOST) --port $(PORT)

down: ## Derruba o servidor de desenvolvimento
	@if [ -f $(PID_FILE) ]; then \
		PID=$$(cat $(PID_FILE)); \
		echo "Encerrando PID $$PID …"; \
		pkill -P $$PID 2>/dev/null || true; \
		kill $$PID 2>/dev/null || true; \
		rm -f $(PID_FILE); \
	fi
	@-fuser -k $(PORT)/tcp >/dev/null 2>&1 || true
	@echo "Site derrubado (porta $(PORT))."

restart: down up ## Reinicia o servidor de desenvolvimento

status: ## Mostra se o servidor está rodando
	@if [ -f $(PID_FILE) ] && kill -0 $$(cat $(PID_FILE)) 2>/dev/null; then \
		echo "Rodando (PID $$(cat $(PID_FILE))) → http://localhost:$(PORT)"; \
	elif fuser $(PORT)/tcp >/dev/null 2>&1; then \
		echo "Porta $(PORT) em uso, mas sem PID file. Tente: make down"; \
	else \
		echo "Parado."; \
	fi

logs: ## Acompanha os logs do servidor (Ctrl+C para sair)
	@mkdir -p $(PID_DIR)
	@touch $(LOG_FILE)
	@tail -f $(LOG_FILE)

check: ## Checagem TypeScript e Astro Content Collections
	$(NPM) run check

test: ## Executa testes unitários (Vitest)
	$(NPM) test

test-e2e: ## Executa testes E2E, responsividade e acessibilidade (Playwright)
	$(NPM) run test:e2e

build: ## Gera o build estático em ./dist + índice Pagefind
	$(NPM) run build

preview: build serve ## Build + serve local (como em produção, com busca ⌘K/Pagefind)

serve: ## Serve o build já gerado em ./dist (rode make build antes)
	$(NPM) run preview -- --host $(HOST) --port $(PORT)

clear: ## Limpa cache do Astro (.astro)
	rm -rf .astro

deploy: check test build ## Valida, faz build e publica no GitHub Pages (push main / GitHub Actions)
	@CUR_BRANCH=$$(git rev-parse --abbrev-ref HEAD); \
	if [ "$$CUR_BRANCH" != "$(DEPLOY_BRANCH)" ]; then \
		echo "Erro: você está na branch '$$CUR_BRANCH'. Troque para '$(DEPLOY_BRANCH)' (ou use DEPLOY_BRANCH=$$CUR_BRANCH) antes de rodar make deploy."; \
		exit 1; \
	fi
	@if [ -n "$$(git status --porcelain)" ]; then \
		echo "Erro: há alterações não commitadas. Faça commit antes de rodar make deploy."; \
		git status -s; \
		exit 1; \
	fi
	@LOCAL_SHA=$$(git rev-parse HEAD); \
	REMOTE_SHA=$$(git rev-parse $(DEPLOY_REMOTE)/$(DEPLOY_BRANCH) 2>/dev/null || echo ""); \
	if [ "$$LOCAL_SHA" != "$$REMOTE_SHA" ]; then \
		echo "Publicando $(DEPLOY_BRANCH) → $(DEPLOY_REMOTE)/$(DEPLOY_BRANCH) …"; \
		git push $(DEPLOY_REMOTE) $(DEPLOY_BRANCH); \
	elif command -v gh >/dev/null 2>&1; then \
		echo "$(DEPLOY_BRANCH) já está sincronizada com $(DEPLOY_REMOTE); disparando workflow deploy.yml …"; \
		gh workflow run deploy.yml --ref $(DEPLOY_BRANCH); \
	else \
		echo "$(DEPLOY_BRANCH) já está sincronizada com $(DEPLOY_REMOTE). Instale 'gh' ou faça um novo commit para acionar o GitHub Actions."; \
		exit 0; \
	fi
	@echo "Deploy acionado no GitHub Actions → https://rodriguesfas.github.io/"
	@if command -v gh >/dev/null 2>&1; then \
		echo "Acompanhe com: gh run list --workflow=deploy.yml --limit 3"; \
	fi

cv-pdf: ## Gera PDF do CV Docente em static/cv/
	$(NPM) run cv:pdf

migrate: ## Ressincroniza docs/, disciplinas/, blog/ e pesquisa/ → src/content/
	$(NPM) run migrate:content

sync-pesquisa: ## Valida layout phd/diario → static/pesquisa (fonte única local)
	@./scripts/sync-pesquisa-from-phd.sh

sync-disciplinas-slides: ## Copia slides UniFAP (backup) → static/disciplinas-slides/ e atualiza índices
	@./scripts/sync-disciplinas-slides.sh
	@node scripts/gen-disciplinas-slide-lists.mjs
	@$(NPM) run migrate:content

convert-disciplinas-slides: ## Converte pptx→pdf e regenera índices (PDF + Web por aula)
	@chmod +x scripts/convert-disciplinas-slides.sh
	@./scripts/convert-disciplinas-slides.sh
	@node scripts/gen-disciplinas-slide-lists.mjs
	@$(NPM) run migrate:content

clean: down clear ## Derruba o server e limpa cache + artefatos locais
	rm -rf dist $(PID_DIR) test-results playwright-report
	@echo "Limpeza concluída."
