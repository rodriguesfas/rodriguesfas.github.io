# Auditoria independente — 01/01/2027

Escopo: dev/pesquisa/survey. Protocolo v1 congelado e v2 referenciado; matriz S01–S52 preservada. Consultados protocolo, matriz, refs.bib e gaps_residuais; busca de cinco commits recentes sem garantia de filtragem por branch.

## Evidências primárias

- S23 MediGRAF: Samuel Thio, Matthew Lewis, Spiros Denaxas, Richard J. B. Dobson. A página arXiv https://arxiv.org/abs/2602.00009 informa submissão em 27/11/2025, apesar do identificador 2602. Não corrigir automaticamente o ano do preprint. A versão publicada em 11/03/2026 tem DOI https://doi.org/10.3389/fdgth.2026.1780700. Coorte de dez pacientes MIMIC-IV; 5.973 nós, 5.963 relações; recall factual 100%, avaliação de inferência 4,25/5. Não generalizar segurança a outras populações. Mesma obra, não nova inclusão. Elegibilidade V2 pendente: distinguir integração de EHR de construção ontológica a partir de narrativa.
- Henry, Ryan; Gong, Jiaqi. KOSMOS. Information 17(4), 355, 08/04/2026. https://doi.org/10.3390/info17040355. ACI-BENCH e DocLens; UMLS, entidades e relações tipadas com proveniência. Seção Discussion/Limitations: não há avaliação independente da extração, relações ou grounding; apenas GPT-5.2; ganho de precisão de citações de aproximadamente 3 pontos percentuais; diferenças entre nós e grafo completo pequenas e frequentemente não significativas. Candidato V2, não inclusão definitiva. Busca nominal na matriz não encontrou KOSMOS; deduplicação global pendente.

## Implicações

G1: construção ontológica por encontro já tem antecedente direto; não reivindicar novidade genérica. G2: comparar nós sem arestas, grafo completo e texto, medir custo e qualidade. G3: avaliar separadamente fidelidade de entidades, relações, grounding e proveniência; KOSMOS declara explicitamente ausência dessa avaliação. G4: não inferir validação longitudinal a partir de encontros isolados. São recomendações e hipóteses, não resultados da tese.

## Registro de busca e PRISMA

Busca web exploratória `arxiv 2602.00009 Thio`, seguida de acesso direto às páginas primárias arXiv, Frontiers e Information. Dois trabalhos distintos reexaminados, um histórico (S23), um candidato; zero inclusões definitivas, zero leituras integrais certificadas. Não somar ao fluxo PRISMA antes de deduplicação e triagem V2. Snowballing, buscas nativas nas bases, auditoria de autoria dos agentes e revisão integral do manuscrito pendentes. Próximo passo: localizar protocolo V2 e classificar S01–S52 sem sobrescrever o histórico.
