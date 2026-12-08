# Site pessoal — Astro 5 (rodriguesfas.github.io)
.DEFAULT_GOAL := help

PORT ?= 4321
HOST ?= 0.0.0.0
NPM  ?= npm

.PHONY: help install dev build preview check test test-e2e cv-pdf migrate clean

help: ## Lista os comandos disponíveis
	@echo "Comandos:"
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36mmake %-12s\033[0m %s\n", $$1, $$2}'

install: ## Instala dependências (npm install)
	$(NPM) install

dev: ## Sobe o servidor de desenvolvimento Astro (http://localhost:4321)
	$(NPM) run dev -- --host $(HOST) --port $(PORT)

check: ## Executa checagem TypeScript e Astro Content Collections
	$(NPM) run check

test: ## Executa testes unitários (Vitest)
	$(NPM) test

test-e2e: ## Executa testes E2E, responsividade e acessibilidade (Playwright)
	$(NPM) run test:e2e

build: ## Gera o build estático em ./dist + índice Pagefind
	$(NPM) run build

preview: ## Serve o build estático localmente
	$(NPM) run preview -- --host $(HOST) --port $(PORT)

cv-pdf: ## Regera o PDF do CV Docente em static/cv/
	$(NPM) run cv:pdf

migrate: ## Reexecuta migração de conteúdos legados para Astro Content Collections
	$(NPM) run migrate:content

clean: ## Limpa artefatos de build e cache local
	rm -rf dist .astro test-results playwright-report
