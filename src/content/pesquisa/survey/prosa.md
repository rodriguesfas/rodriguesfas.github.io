---
title: "Survey — prosa do artigo (rascunho)"
sidebarLabel: "Survey — prosa"
order: 7
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Prosa v3 · 29/11/2026 · citações venue-ready · fichas em <a href="/pesquisa/survey/matriz_artigos">matriz</a> · gaps <a href="/pesquisa/survey/gaps_residuais">G1–G4</a> · manuscript BMC em <code>survey/manuscript/</code></p>

  <div class="box warn">
    <p>Rascunho do corpo do artigo (site). Autores/ano + DOI/ACL na prosa; a matriz S## permanece o caderno de extracção. Pacote BMC em <code>manuscript/</code> — <strong>submissão diferida</strong> (29/11/2026); não enviar sem decisão explícita.</p>
  </div>

  <h2 id="intro">1. Introdução</h2>
  <p>
    Texto clínico livre — evoluções, altas, mensagens de portal — concentra factos que os sistemas de informação raramente tornam consultáveis como estrutura. A extracção de informação (IE) clínica e as ontologias clássicas tratam parte do problema: identificam menções, tipos semânticos e, por vezes, relações. A geração aumentada por recuperação (RAG) e, a partir de 2024–2025, o GraphRAG (<a href="https://arxiv.org/abs/2404.16130">Edge et al., 2024</a>) e variantes KG-RAG deslocam a pergunta: quando é que um grafo — e não só chunks densos — melhora raciocínio, proveniência e consistência sobre o historial do doente?
  </p>
  <p>
    Entre 2022 e 2026 a literatura em inglês acelerou nessa direcção: construção de grafos a partir de documentos, retrieve por comunidades ou predicados ontológicos, e avaliações em Q&amp;A médico e fact-checking. Em português brasileiro, a prateleira de recursos e modelos para NER, corpora e avaliação de LLM cresceu de forma notável. O salto que ainda falta é o de <em>menções e relações anotadas</em> para um <em>grafo de paciente consultável</em>, com avaliação da construção do artefacto e mapa de regimes face a RAG denso.
  </p>
  <p>
    Esta revisão delimita o que já existe e o que falta nesse recorte — PLN clínico ligado a representação semântica / grafos de conhecimento, com atenção ao português quando houver evidência. As perguntas de revisão e as strings de busca estão descritas na §2; os gaps residuais (G1–G4) alinham-se à linha O11 da matriz de oportunidades desta pesquisa e à estrutura em três contribuições da tese.
  </p>

  <h2 id="metodo">2. Método da revisão</h2>
  <p>
    Horizonte nuclear 2022–2026, com antecedentes (OntoILPER, SemClinBr, <a href="https://www.nlm.nih.gov/research/umls/">UMLS</a>/<a href="https://www.snomed.org/">SNOMED CT</a>, BERTimbau) só quando necessários ao contexto. Fontes: <a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a>, <a href="https://arxiv.org/">arXiv</a> (cs.CL / cs.AI / cs.IR), <a href="https://aclanthology.org/">ACL Anthology</a>, amostragem em <a href="https://dl.acm.org/">ACM DL</a> / <a href="https://ieeexplore.ieee.org/">IEEE Xplore</a>, e snowball a partir dos incluídos. Três strings: <strong>A</strong> (KG/GraphRAG/representação semântica clínica), <strong>B</strong> (IE clínica → estrutura), <strong>C</strong> (recursos em português).
  </p>
  <p>
    N bruto da 1.ª passagem (28/11/2026): PubMed A/B/C = 679 / 233 / 172; arXiv A/B/C = 475 / 84 / 15. A triagem priorizou A em recorte hi-signal (GraphRAG / KG+RAG clínico), depois C e B, com dedupe face às sementes. ACM/IEEE entraram por amostragem web (sem export RIS completo). Snowball (Semantic Scholar) acrescentou trabalhos de communities clínicas, RAG causal e GNN temporal. Full text foi lido nas âncoras MedGraphRAG, Trust the Edge, Clinical KG multi-LLM e Causal-Audit; a maioria dos restantes permanece abstract-first. Por artigo registam-se problema, método, dados, métricas, limitações e gap residual.
  </p>

  <h2 id="ie">3. Extracção de informação clínica → estrutura</h2>
  <p>
    Em pt-BR, SemClinBr (<a href="https://doi.org/10.1186/s13326-022-00269-1">Oliveira et al., 2022</a>) continua a âncora de recurso: 1000 notas multi-instituição e multi-especialidade (148 033 tokens; gold 613 / silver 387), 65 117–65 129 entidades e 11 263 relações sob ~100 STY UMLS (IAA strict 0,71 → relaxed 0,92). NestedClinBr / BioNestedNER tratam menções nested e discontinuous que o NER flat não cobre. BioBERTpt (<a href="https://aclanthology.org/2020.clinicalnlp-1.7/">Schneider et al., 2020</a>) fixou o encoder clínico de referência; o benchmark de Almeida et al. (<a href="https://arxiv.org/abs/2603.26510">arXiv:2603.26510</a>) actualiza o teto sob protocolo comum com LLMs (mmBERT micro F1 0,76 em SemClinBr). Extracção com LLM em notas hospitalares (<a href="https://www.scielosp.org/article/csp/2026.v42/e00145025/">Jesus et al., 2026</a>) e injecção de protocolos do SUS em modelos de 14B (Abonizio et al., <a href="https://arxiv.org/abs/2605.01077">arXiv:2605.01077</a>; HealthBench-BR / PCDT-QA até 83,9% / 85,4%) mostram avaliação generativa em português — ainda sem schema de grafo como entregável.
  </p>
  <p>
    Fora do português, a linha sobe mais depressa para predicados e grafos. ANCHOR-RE (<a href="https://arxiv.org/abs/2608.03154">Ming et al., 2026</a>) combina demos recuperados, constraints ontológicos e verificação error-driven (micro-F1 0,769→0,881 em DDI). RELATE (<a href="https://arxiv.org/abs/2509.19057">Olasunkanmi et al., 2025</a>) mapeia saídas livres de LLM a predicados Biolink/ChemProt (52% exact match; 94% accuracy@10). Das et al. (<a href="https://arxiv.org/abs/2601.01844">arXiv:2601.01844</a>) constroem KG RDF/OWL a partir de narrativas oncológicas com validação multi-LLM (ver §7). Aidynkyzy et al. (<a href="https://arxiv.org/abs/2601.09367">arXiv:2601.09367</a>) mostram RE clínico bilingue EN–TR. O antepassado OntoILPER lembra que IE→ontologia não é ideia nova: o teste actual é o consultório, o LLM e o português.
  </p>
  <p>
    A leitura operacional é directa. O gargalo em PT já não é «falta de encoder». É subir de span e relação flat para estrutura operacional (gap G1). Normalização para SNOMED CT (Araujo et al., <a href="https://aclanthology.org/2026.propor-1.115/">PROPOR 2026</a>) e ontologias leves derivadas de anotações (Oliveira &amp; Rodrigues, <a href="https://aclanthology.org/2026.propor-2.20/">PROPOR 2026</a>) são elos necessários, não o pipeline completo.
  </p>

  <h2 id="kg">4. Ontologias e grafos de conhecimento clínicos</h2>
  <p>
    Em escala e em inglês, MedKGent (<a href="https://doi.org/10.1038/s41746-026-03058-7">Zhang et al., 2026</a>; <a href="https://arxiv.org/abs/2508.12393">arXiv:2508.12393</a>) ilustra construção temporal de KG médico a partir de &gt;10M abstracts PubMed (~156k entidades, ~3M triplos; validade de triplos ~90%). O survey BioMedKLM (KDD 2025; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12995553/">PMC12995553</a>) organiza o espaço LLM↔KG. O ponto crítico para esta pesquisa não é só o tamanho do grafo: é a fiabilidade do que nele entra.
  </p>
  <p>
    Lan et al. (<a href="https://arxiv.org/abs/2610.24390">arXiv:2610.24390</a>, Trust the Edge) partem de 328 839 altas MIMIC-IV, extraem candidatos com LLM, normalizam a UMLS e auditam três sinais contra SemMedDB. Lift filtra suporte EHR mas não prova causalidade. A ordem temporal de códigos, nos 686 casos em que se compromete, acorda com SemMedDB em 54,2% — abaixo dos 69,4% do extractor; a literatura cobre 30,4% das relações candidatas. Em QA causal leakage-controlled (n=932 pares), lift-only obtém 35,7% de accuracy; demotion causal conservadora sobe para 37,2% e reduz respostas sem evidência de 17,3% para 6,1% a recall de retrieve fixo (86,3%). O lema — <em>EHR-supported, direction-uncertain</em> — é advertência metodológica para qualquer IE→KG clínico.
  </p>
  <p>
    Em português, o KG do DATASUS RTS (Pires et al., <a href="https://aclanthology.org/2026.propor-1.90/">PROPOR 2026</a>; ~1,4M triplos) formaliza terminologia; a ontologia de Oliveira &amp; Rodrigues (PROPOR 2026) estrutura anotações de corpus. Nenhum instancia, a partir de evoluções anotadas tipo SemClinBr, um grafo de <em>paciente</em> consultável. Distinguir KG de terminologia/administração de KG de narrativa clínica é condição para o gap G3: métricas sobre arestas, paths e proveniência, não só sobre a resposta a jusante.
  </p>

  <h2 id="graphrag">5. LLMs, RAG e GraphRAG em saúde</h2>
  <p>
    Edge et al. (<a href="https://arxiv.org/abs/2404.16130">arXiv:2404.16130</a>) fixam o método-base: extracção LLM → grafo, comunidades, sumários hierárquicos, resposta global por map-reduce. No domínio clínico, MedGraphRAG (<a href="https://aclanthology.org/2025.acl-long.1381/">Wu et al., ACL 2025</a>; <a href="https://doi.org/10.18653/v1/2025.acl-long.1381">doi</a>) acrescenta Triple Graph Construction e U-Retrieval. Face a baselines sem retrieve, reporta ganhos médios ~+10% em fact-checking e ~+8% em Q&amp;A médico; face a GraphRAG genérico, ~+8% e ~+5%, com ganhos relativos maiores em Llama-2 8B/13B.
  </p>
  <p>
    Outras linhas especializam o padrão: MedRAG (Zhao et al., <a href="https://arxiv.org/abs/2502.04413">arXiv:2502.04413</a>; KG diagnóstico hierárquico), MediGRAF (<a href="https://arxiv.org/abs/2602.00009">arXiv:2602.00009</a>; híbrido Cypher+vector), Liu et al. (<a href="https://doi.org/10.1093/jamia/ocaf059">JAMIA, 2025</a>; KG-RAG de triage, accuracy 0,99), AMG-RAG (<a href="https://arxiv.org/abs/2502.13010">arXiv:2502.13010</a>), MED-COPILOT (<a href="https://arxiv.org/abs/2603.00460">arXiv:2603.00460</a>), BEACON-SP (<a href="https://arxiv.org/abs/2610.09026">arXiv:2610.09026</a>), GraphRAG-ADR (<a href="https://doi.org/10.1186/s13040-026-00597-3">Elbiach et al., 2026</a>), CUICurate (<a href="https://arxiv.org/abs/2602.17949">arXiv:2602.17949</a>), KARE (<a href="https://arxiv.org/abs/2410.04585">Jiang et al., 2024</a>) e CausalRAG (<a href="https://arxiv.org/abs/2503.19878">Wang et al., 2025</a>).
  </p>
  <p>
    Esse inventário não autoriza tratar GraphRAG como default. Sesen, Yeung &amp; Asgari (<a href="https://doi.org/10.1136/bmjdh-2026-000041">BMJ Digital Health &amp; AI, 2026</a>), em CDS de CKD (70 vignettes × 9 perguntas; NICE), reportam correctness clínica RAG 76,6% &gt; GraphRAG 75,6% &gt; GPT-4o 70,8%; o GraphRAG sobe especificidade ao paciente (e o retrieve releva mais: 3,56 vs 2,67) sem ganho de correctness, com outputs mais longos e menos claros. A scoping de avaliação em saúde (<a href="https://doi.org/10.2196/90046">Zhao et al., 2026</a>; 157 estudos, 27 GraphRAG) documenta eval sobretudo offline (89,2%), retrieval-layer independente em 29,9%, e medição da construção do grafo em 6/27 (22,2%) dos GraphRAG. No Brasil, Baptista &amp; Garcia (<a href="https://sol.sbc.org.br/index.php/bracis/article/view/40804">BRACIS 2025</a>) mostram GraphRAG 1-hop sobre FHIR sintético com ganhos de comprehensiveness — ainda sem notas livres pt-BR. O gap G2 — mapa de regimes (tipo de pergunta × densidade do grafo × custo) — é parte do problema científico.
  </p>

  <h2 id="temporal">6. Temporalidade, longitudinalidade e multi-hop</h2>
  <p>
    TIMER (<a href="https://doi.org/10.1038/s41746-025-01965-9">Cui et al., 2025</a>) evidenciou viés de recência em raciocínio temporal sobre EHR. MedKGent modela evolução do conhecimento na literatura, não no prontuário. KAT-GNN (<a href="https://arxiv.org/abs/2511.01249">Lin et al., 2025</a>) funde arestas SNOMED CT com dinâmica temporal para predição de risco. BEACON-SP e MediGRAF exploram evidência multi-hop no percurso do doente. Benchmarks como MedHopQA (<a href="https://doi.org/10.1093/database/baag057">Database, 2026</a>) medem multi-hop em texto científico, não em evoluções clínicas pt-BR.
  </p>
  <p>
    Em português, TempClinBr / CardioBERTpt na linha de sementes e ClinicalBr (Souza et al., <a href="https://arxiv.org/abs/2606.07853">arXiv:2606.07853</a>; 2 892 casos SciELO; gap EN–PT task-dependent) não fecham uma timeline multidocumento com grafo consultável. O gap G4 é extensão natural de G1 quando existir recurso longitudinal — não substitui o núcleo G1–G3.
  </p>

  <h2 id="eval">7. Avaliação, segurança e abstenção</h2>
  <p>
    A heterogeneidade de métricas (scoping doi:10.2196/90046) obriga a uma agenda mínima antes de claims de readiness: (i) qualidade do grafo construído; (ii) QA estratificado por regime de pergunta; (iii) proveniência (path ou span); (iv) falha calibrada / abstenção quando o grafo é incompleto.
  </p>
  <p>
    Trust the Edge e Causal-Audit (<a href="https://arxiv.org/abs/2607.15281">Lan et al., 2026</a>; <a href="https://doi.org/10.18653/v1/2026.findings-acl.607">Findings ACL 2026</a>) oferecem dois pólos: audit de candidatos text-mined em EHR versus chains causais explícitas com probing contrafactual. Em WIQA (direction subset), Causal-Audit sobe de 55,66% para 67,92% (Llama-3.1-8B) e de 44,81% para 65,09% (Mistral-7B) face a um baseline com fine-tune de DAG, sem treinar a tarefa; CoT/GoT/ToT livres mostram-se instáveis em domínio médico. Das et al. (arXiv:2601.01844) medem o artefacto em 40 relatos CORAL: ~18k triplos RDF por coorte; atributos correctos ~73%; nos melhores LLMs, entity/attribute correctness até 99,4%/97,5%, SPARQL-executable ~98%, hallucination 0,04–0,18%. Garcia et al. (<a href="https://aclanthology.org/2026.propor-2.18/">PROPOR 2026</a>) alertam que retrieve ingénuo em bulas pt-BR pode induzir anchoring — cautela transferível a GraphRAG em português.
  </p>

  <h2 id="pt">8. Recursos em português</h2>
  <p>
    Em camadas: (1) IE anotada — SemClinBr e NestedClinBr — alimenta G1; (2) escala sem gold — BRATECA (<a href="https://doi.org/10.13026/ay8n-qf21">Dias &amp; Ulbrich, 2022</a>; &gt;2,5M notas) — pré-treino e IR; (3) sintético europeu — LusoClin (<a href="https://arxiv.org/abs/2611.23454">Lopes &amp; Félix, 2026</a>); (4) benchmarks de LLM/guideline — ClinicalBr, MedPT (<a href="https://aclanthology.org/2026.lrec-1.190/">Farber et al., 2026</a>), HealthBench-BR, corpus de anafilaxia (<a href="https://aclanthology.org/2026.propor-2.15/">Machado et al., 2026</a>); (5) terminologia e ontologia — PROPOR 2026 (ontologia leve, NormaTex-MapSNOMED, DATASUS KG).
  </p>
  <p>
    Para a contribuição de método, três conjuntos viáveis em hipótese são SemClinBr (relações), NestedClinBr (estrutura de menção) e um terceiro a fechar no desenho experimental: fatia BRATECA anotada, benchmark relacional sobre gold, ou sintético com grafo-ground-truth. Sem o terceiro, o mapa de regimes (G2) fica incompleto; sem métricas de artefacto (G3), o GraphRAG em PT repete o enviesamento da literatura que optimiza só a resposta final.
  </p>

  <h2 id="agenda">9. Lacunas e agenda de investigação</h2>
  <p>
    O survey sustenta um problema científico centrado na intersecção <strong>G1∩G3</strong>: construir e medir o grafo a partir de IE clínica pt-BR — com <strong>G2</strong> (regimes grafo vs denso) no mesmo protocolo e <strong>G4</strong> (timeline) como extensão quando os dados existirem.
  </p>
  <p>
    Em inglês, GraphRAG médico já reporta ganhos fortes em Q&amp;A e fact-checking (Wu et al., 2025), mas Sesen et al. (2026) impedem a generalização ingénua a CDS. Quem mina texto para KG precisa do rigor de Lan et al. (2026a, Trust the Edge) e das métricas de artefacto de Das et al. (2026); paths explícitos batem rationale livre (Lan et al., 2026b, Causal-Audit). Nenhum desses quatro eixos full-text opera sobre SemClinBr ou notas pt-BR. Essa assimetria — EN na consulta e na estrutura operacional, PT na IE, nos corpora e na terminologia — é o buraco que esta revisão delimita e que um método novo deve atacar com avaliação em ≥3 datasets.
  </p>

  <h2 id="venue">10. Venue (decisão de trabalho)</h2>
  <p>
    <strong>Recomendação primária:</strong> <em>Journal of Biomedical Semantics</em> (Springer / BMC). Encaixa o eixo IE→estrutura / ontologia / recursos (SemClinBr já lá saiu), admite surveys metodológicos e cobre a fatia PT sem forçar só Q&amp;A clínico. <strong>Alternativa forte:</strong> <em>Journal of Biomedical Informatics</em>, se o texto final enfatizar pipeline GraphRAG + eval de artefacto e regimes (G1–G3) como contribuição de métodos de informática biomédica.
  </p>
  <p>
    <strong>Não priorizar agora:</strong> JAMIA (perfil mais applied clinical informatics / deployment); ACL/EMNLP Findings (melhor para método NLP estreito sem o inventário de recursos PT); PROPOR/LREC (adequados a um paper-irmão só de corpora/ontologia PT, não ao survey completo). Manuscript EN actual: ~11k palavras / ~24p em <code>bmcart</code>; checklist em <code>manuscript/SUBMISSION.md</code> (abstract ≤350).
  </p>

  <h2 id="limites">11. Limites deste rascunho</h2>
  <p>
    PubMed/arXiv em N bruto; ACM/IEEE amostrais. Snowball r1 feito; r2 não corrida até à regra de paragem. Full text nas âncoras MedGraphRAG, Trust the Edge, Clinical KG multi-LLM, Causal-Audit, SemClinBr (PMC9080187), scoping JMIR (PMC13432247) e Sesen et al. (PMC13735396). Citações na prosa em autores/ano + URL canónico; BibTeX e mapa claim→chave para estilo numérico JBS/BMC em <a href="/pesquisa/survey/refs">survey → BibTeX</a> (<a href="/pesquisa/survey/refs.bib"><code>refs.bib</code></a>).
  </p>

  <h2 id="bibkey">12. Mapa claim → fonte (para BibTeX)</h2>
  <table>
    <thead>
      <tr><th>Claim na prosa</th><th>Fonte canónica</th></tr>
    </thead>
    <tbody>
      <tr><td>GraphRAG método-base</td><td><a href="https://arxiv.org/abs/2404.16130">arXiv:2404.16130</a></td></tr>
      <tr><td>SemClinBr</td><td><a href="https://doi.org/10.1186/s13326-022-00269-1">doi:10.1186/s13326-022-00269-1</a></td></tr>
      <tr><td>MedGraphRAG +10%/+8%</td><td><a href="https://doi.org/10.18653/v1/2025.acl-long.1381">doi:10.18653/v1/2025.acl-long.1381</a></td></tr>
      <tr><td>RAG &gt; GraphRAG correctness CDS</td><td><a href="https://doi.org/10.1136/bmjdh-2026-000041">doi:10.1136/bmjdh-2026-000041</a></td></tr>
      <tr><td>Eval construção ~22% GraphRAG</td><td><a href="https://doi.org/10.2196/90046">doi:10.2196/90046</a></td></tr>
      <tr><td>Direcção 54% / demotion 17%→6%</td><td><a href="https://arxiv.org/abs/2610.24390">arXiv:2610.24390</a></td></tr>
      <tr><td>~18k triplos; halluci. &lt;1%</td><td><a href="https://arxiv.org/abs/2601.01844">arXiv:2601.01844</a></td></tr>
      <tr><td>Causal-Audit +12–20 pp WIQA</td><td><a href="https://doi.org/10.18653/v1/2026.findings-acl.607">doi:10.18653/v1/2026.findings-acl.607</a></td></tr>
      <tr><td>BRATECA escala</td><td><a href="https://doi.org/10.13026/ay8n-qf21">doi:10.13026/ay8n-qf21</a></td></tr>
      <tr><td>DATASUS KG 1,4M</td><td><a href="https://aclanthology.org/2026.propor-1.90/">ACL 2026.propor-1.90</a></td></tr>
    </tbody>
  </table>

  <p class="foot"><a href="/pesquisa/survey/">índice</a> · <a href="/pesquisa/survey/sintese">síntese</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. 29/11/2026 · prosa v3.</p>

</div>
