---
title: "Survey — proposta PRISMA revisada (Lacuna 1)"
sidebarLabel: "Proposta PRISMA (L1)"
order: 3
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Contribuição&nbsp;1 da tese · protocolo PRISMA v2 (foco único L1) · 29/12/2026 · alinha-se a <a href="/pesquisa/panorama-surveys-lacunas-2026">surveys 2025–2026 e lacunas</a>, <a href="/pesquisa/survey/gaps-residuais">gaps G1–G4</a> e <a href="/pesquisa/survey/protocolo">protocolo v1</a></p>

  <div class="box">
    <p><strong>Objectivo desta proposta.</strong> Refinar o desenho do artigo de revisão sistemática (30–40&nbsp;páginas; horizonte 2022–2026; metodologia <a href="https://doi.org/10.1136/bmj.n71">PRISMA 2020</a>) para concentrar-se exclusivamente na <strong>Lacuna&nbsp;1 (<a href="/pesquisa/survey/gaps-residuais#g1">G1</a> ∩ <a href="/pesquisa/survey/gaps-residuais#g3">G3</a>, com extensão temporal <a href="/pesquisa/survey/gaps-residuais#g4">G4</a>)</strong>: <em>construção e validação de grafos de conhecimento clínicos orientados por ontologias a partir de narrativas médicas desestruturadas na era dos LLMs</em>. O pacote da 1.ª passagem (<a href="/pesquisa/survey/matriz-artigos">S01–S52</a>, 29/11/2026) permanece preservado como linha de base até a execução formal desta 2.ª passagem.</p>
  </div>

  <h2>1. Título provisório e venues alvo</h2>
  <ul>
    <li><strong>Inglês (submissão):</strong> <em>Ontology-Guided Clinical Knowledge Graph Construction from Unstructured Medical Narratives in the Era of Large Language Models (2022–2026): A PRISMA Systematic Survey</em>.</li>
    <li><strong>Português (trabalho):</strong> <em>Construção de Grafos de Conhecimento Clínicos Orientados por Ontologias a partir de Narrativas Médicas na Era dos LLMs (2022–2026): uma Revisão Sistemática PRISMA</em>.</li>
    <li><strong>Periódicos-alvo Q1:</strong> <a href="https://www.sciencedirect.com/journal/artificial-intelligence-in-medicine">Artificial Intelligence in Medicine</a>, <a href="https://www.sciencedirect.com/journal/journal-of-biomedical-informatics">Journal of Biomedical Informatics</a>, <a href="https://jbiomedsem.biomedcentral.com/">Journal of Biomedical Semantics</a>, <a href="https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=6221020">IEEE JBHI</a> e <a href="https://dl.acm.org/journal/csur">ACM Computing Surveys</a>.</li>
  </ul>

  <h2>2. Problema científico e delimitação de escopo</h2>
  <p>Surveys publicados em 2025–2026 cobriram amplamente o <strong>consumo</strong> de grafos já estruturados para QA clínico e suporte à decisão (GraphRAG, KG-RAG e integração neuro-simbólica em inferência). O gargalo anterior — transformar <strong>narrativas clínicas reais e ruidosas</strong> (evoluções, resumos de alta, relatos de pronto-socorro) em <strong>grafos de paciente semanticamente válidos e alinhados a ontologias biomédicas</strong> — permanece fragmentado entre literatura de NER/RE, normalização terminológica e validação de triplas.</p>
  <ul>
    <li><strong>Distinção estrutural obrigatória:</strong> separar explicitamente (a) KGs terminológicos/literários (ex. <a href="https://doi.org/10.1038/s41746-026-03058-7">MedKGent</a>, <a href="https://aclanthology.org/2026.propor-1.90/">DATASUS RTS</a>) de (b) <strong>KGs de paciente/encontro instanciados a partir de narrativa clínica livre</strong> (ex. <a href="https://arxiv.org/abs/2601.01844">Das et al.</a>, <a href="https://arxiv.org/abs/2610.24390">Trust the Edge</a>).</li>
    <li><strong>Semântica clínica não-negociável:</strong> um grafo de paciente só é clinicamente utilizável se preservar <strong>negação</strong>, <strong>incerteza/especulação</strong>, <strong>sujeito (paciente vs. histórico familiar)</strong> e <strong>ordem temporal multi-nota</strong> — evitando que hipóteses descartadas virem arestas factuais.</li>
    <li><strong>Assimetria linguística com evidência 2026:</strong> grandes corpora abertos fora do inglês já existem em línguas românicas — como <a href="https://doi.org/10.13026/ay8n-qf21">BRATECA</a> em português (&gt;2,5&nbsp;M notas) e <a href="https://arxiv.org/abs/2612.41323v1">eCREAM-medCorpus-v1.1</a> em italiano (9,3&nbsp;M notas de pronto-socorro, CC-BY 4.0) — além de corpora anotados menores como <a href="https://doi.org/10.1186/s13326-022-00269-1">SemClinBr</a> e <a href="https://github.com/HAILab-PUCPR/NestedClinBr">NestedClinBr</a>; contudo, quase todos carecem de pipelines validados de construção de KG ontológico e métricas de artefato.</li>
    <li><strong>O que fica fora do núcleo (evitar inflação de escopo):</strong> benchmarks de múltipla escolha (USMLE, Revalida, ENAMED), agentes conversacionais gerais sem construção de grafo e consumo de GraphRAG sobre grafos pré-construídos (citados apenas como motivação e contexto de fronteira).</li>
  </ul>

  <h2>3. Perguntas de pesquisa (RQ1–RQ5)</h2>
  <table>
    <thead>
      <tr><th>ID</th><th>Pergunta de pesquisa</th><th>Eixo de síntese</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>RQ1</strong></td>
        <td>Quais arquiteturas e paradigmas (extração supervisionada, LLM <em>zero/few-shot</em>, <em>schema/ontology-guided prompting</em>, <em>constrained decoding</em>, abordagens neuro-simbólicas e agentes multi-estágio) são utilizados entre 2022 e 2026 para construir KGs clínicos a partir de narrativas médicas desestruturadas?</td>
        <td>Taxonomia de pipelines IE → KG</td>
      </tr>
      <tr>
        <td><strong>RQ2</strong></td>
        <td>Como os métodos existentes representam e preservam <strong>negação</strong>, <strong>incerteza/especulação</strong>, <strong>sujeito</strong> e <strong>temporalidade longitudinal</strong> durante a instanciação de nós e arestas do grafo do paciente?</td>
        <td>Fidelidade semântica e temporal (G4)</td>
      </tr>
      <tr>
        <td><strong>RQ3</strong></td>
        <td>Quais estratégias realizam a <strong>normalização ontológica</strong> de entidades e predicados (<a href="https://www.nlm.nih.gov/research/umls/">UMLS</a>, <a href="https://www.snomed.org/">SNOMED CT</a>, <a href="https://icd.who.int/">CID/ICD</a>, <a href="https://biolink.github.io/biolink-model/">Biolink</a>, <a href="https://hl7.org/fhir/">FHIR</a>) e a <strong>validação de consistência formal</strong> (<a href="https://www.w3.org/OWL/">OWL</a>, <a href="https://www.w3.org/TR/shacl/">SHACL</a>, regras de domínio/alcance, auditoria de triplas)?</td>
        <td>Alinhamento ontológico e verificação (G1/L2)</td>
      </tr>
      <tr>
        <td><strong>RQ4</strong></td>
        <td>Quais protocolos, datasets e métricas avaliam diretamente a <strong>qualidade intrínseca do grafo construído</strong> (precisão/cobertura de triplas, validade ontológica, proveniência ao trecho de origem, direção causal/temporal) versus avaliações puramente a jusante (<em>downstream</em> QA/classificação)?</td>
        <td>Avaliação de construção do artefato (G3)</td>
      </tr>
      <tr>
        <td><strong>RQ5</strong></td>
        <td>Qual é a cobertura de corpora, ontologias localizadas e pipelines de construção de KG clínico <strong>fora do inglês</strong> (com foco em português, francês e outras línguas românicas) e quais evidências existem sobre execução com <strong>modelos compactos locais (SLMs)</strong> sob restrições de privacidade hospitalar?</td>
        <td>Assimetria multilíngue (L4) e viabilidade local (L3)</td>
      </tr>
    </tbody>
  </table>

  <h2>4. Diferenciação explícita frente aos surveys de 2025–2026</h2>
  <p>Matriz de posicionamento para justificar a originalidade do protocolo frente às revisões sistemáticas e surveys recentes mapeados em <a href="/pesquisa/panorama-surveys-lacunas-2026">surveys 2025–2026</a>:</p>
  <table>
    <thead>
      <tr>
        <th>Survey / Revisão</th>
        <th>Ano · Venue</th>
        <th>Foco principal</th>
        <th>Construção narrativa → KG</th>
        <th>Negação / incerteza / tempo no KG</th>
        <th>Validação ontológica e métricas de construção</th>
        <th>Recorte não-inglês (PT/FR/IT)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12995553/">Xu et al. (BioMedKLM)</a></td>
        <td>2025 · ACM SIGKDD / PMC</td>
        <td>Sinergia ampla LLM↔KG em biomedicina e saúde</td>
        <td>Parcial (predomina consumo de KG pronto e literatura)</td>
        <td>Não sistemático</td>
        <td>Superficial</td>
        <td>Mínimo (predomínio EN)</td>
      </tr>
      <tr>
        <td><a href="https://arxiv.org/abs/2504.17119">Garg et al.</a></td>
        <td>2025 · arXiv</td>
        <td>SLMs (&lt;10B) em saúde (privacidade, custo, fine-tuning)</td>
        <td>Não cobre construção de KGs</td>
        <td>Não</td>
        <td>Não</td>
        <td>Não sistemático</td>
      </tr>
      <tr>
        <td><a href="https://doi.org/10.1371/journal.pdig.0000877">Amugongo et al.</a></td>
        <td>2025 · PLOS Digital Health</td>
        <td>Revisão sistemática de RAG em saúde</td>
        <td>Não (foco em RAG textual)</td>
        <td>Não</td>
        <td>Não</td>
        <td>EN/ZH predominantes</td>
      </tr>
      <tr>
        <td><a href="https://doi.org/10.1007/s10462-026-11743-y">He et al.</a></td>
        <td>2026 · AI Review</td>
        <td>Survey amplo (~180 estudos) de RAG biomédico</td>
        <td>Lateral (cita migração para grafos)</td>
        <td>Não sistemático</td>
        <td>Métricas factuais de QA, não de construção</td>
        <td>EN/ZH predominantes</td>
      </tr>
      <tr>
        <td><a href="https://doi.org/10.2196/90046">Scoping Review <em>JMIR</em></a></td>
        <td>2026 · JMIR</td>
        <td>Métodos de avaliação de RAG e GraphRAG (157 estudos)</td>
        <td>Sinaliza a lacuna (só 22,2% dos GraphRAG avaliam construção)</td>
        <td>Não detalhado</td>
        <td>Aponta ausência, não sistematiza técnicas</td>
        <td>Predomínio EN</td>
      </tr>
      <tr>
        <td><a href="https://doi.org/10.1038/s41746-026-03364-0">Gorenshtein et al.</a></td>
        <td>dez/2026 · npj Digital Medicine</td>
        <td>PRISMA de LLMs neuro-simbólicos na medicina (21 estudos)</td>
        <td>Não (foco em autoridade simbólica na inferência/decisão)</td>
        <td>Parcial (via regras de decisão)</td>
        <td>Sinaliza gargalo de OWL e fidelidade estrutural</td>
        <td>Predomínio EN</td>
      </tr>
      <tr>
        <td><strong>Esta proposta (Survey L1)</strong></td>
        <td><strong>2026–2027 · PRISMA</strong></td>
        <td><strong>Construção e validação ontológica de KGs a partir de narrativas clínicas (2022–2026)</strong></td>
        <td><strong>Núcleo exclusivo</strong></td>
        <td><strong>Sim (RQ2 — asserção e linha temporal)</strong></td>
        <td><strong>Sim (RQ3–RQ4 — normalização, OWL/SHACL, métricas de artefato)</strong></td>
        <td><strong>Sim (RQ5 — PT-BR, FR, IT e contraste EN)</strong></td>
      </tr>
    </tbody>
  </table>

  <h2>5. Critérios de elegibilidade (PRISMA 2020)</h2>
  <table>
    <thead>
      <tr><th>Tipo</th><th>Código</th><th>Critério</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Inclusão</strong></td>
        <td>IC1</td>
        <td>Publicado entre <strong>janeiro/2022 e dezembro/2026</strong> em periódico/conferência revisada por pares ou preprint estável com versão identificada (<a href="https://arxiv.org/">arXiv</a> / <a href="https://www.medrxiv.org/">medRxiv</a>, sobretudo 2025–2026).</td>
      </tr>
      <tr>
        <td><strong>Inclusão</strong></td>
        <td>IC2</td>
        <td>Opera sobre <strong>narrativas clínicas</strong> (prontuários, evoluções, resumos de alta, relatos de caso ou textos de EHR) — ou propõe método biomédico de construção/normalização de KG diretamente transferível a texto clínico.</td>
      </tr>
      <tr>
        <td><strong>Inclusão</strong></td>
        <td>IC3</td>
        <td>Propõe, adapta ou avalia ao menos uma etapa central da construção de KG: extração de entidades/relações para grafo, tratamento de asserção/temporalidade no grafo, normalização ontológica (<a href="https://www.nlm.nih.gov/research/umls/">UMLS</a>/<a href="https://www.snomed.org/">SNOMED CT</a>/<a href="https://icd.who.int/">CID</a>), validação estrutural/formal ou métrica de avaliação da construção.</td>
      </tr>
      <tr>
        <td><strong>Inclusão</strong></td>
        <td>IC4</td>
        <td>Apresenta avaliação empírica quantitativa ou análise de erro replicável (com baselines ou protocolo explícito).</td>
      </tr>
      <tr>
        <td><strong>Inclusão</strong></td>
        <td>IC5</td>
        <td>Redigido em inglês ou português (estudos cujo <em>corpus</em> esteja em português, francês, italiano, espanhol ou outros idiomas são incluídos desde que o artigo atenda a IC1–IC4).</td>
      </tr>
      <tr>
        <td><strong>Exclusão</strong></td>
        <td>EC1</td>
        <td>Estudos que apenas <strong>consomem</strong> KGs pré-existentes (ex. UMLS/PrimeKG/Hetionet estáticos para QA ou RAG) sem construir, atualizar ou validar grafos a partir de narrativas clínicas.</td>
      </tr>
      <tr>
        <td><strong>Exclusão</strong></td>
        <td>EC2</td>
        <td>Benchmarks puramente de múltipla escolha (MCQ: USMLE, Revalida, ENAMED) ou chatbots clínicos sem representação estruturada em grafo/ontologia.</td>
      </tr>
      <tr>
        <td><strong>Exclusão</strong></td>
        <td>EC3</td>
        <td>Trabalhos restritos a imagem médica, sinais fisiológicos ou dados tabulares puros sem narrativa textual clínica.</td>
      </tr>
      <tr>
        <td><strong>Exclusão</strong></td>
        <td>EC4</td>
        <td>NER plano (<em>flat NER</em>) isolado sem ligação a relações, normalização ontológica, asserção ou representação em grafo (exceto recursos/corpora clínicos não-ingleses essenciais à RQ5).</td>
      </tr>
      <tr>
        <td><strong>Exclusão</strong></td>
        <td>EC5</td>
        <td>Editoriais, resumos de conferência sem texto completo, patentes, posts de blog e estudos sem protocolo de avaliação.</td>
      </tr>
    </tbody>
  </table>

  <h2>6. Estratégia de busca PRISMA (2.ª passagem — strings canônicas)</h2>
  <p>A busca sistemática cobre <strong>cinco bases primárias</strong> — <a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a>, <a href="https://www.scopus.com/">Scopus</a>, <a href="https://ieeexplore.ieee.org/">IEEE Xplore</a>, <a href="https://dl.acm.org/">ACM Digital Library</a> e <a href="https://aclanthology.org/">ACL Anthology</a> — complementadas por <a href="https://arxiv.org/">arXiv</a> (<code>cs.CL</code> / <code>cs.AI</code>) para captura de preprints de 2025–2026 e <em>snowballing</em> bidirecional (referências e citações) sobre âncoras incluídas.</p>

  <h3>6.1 String principal L1 (núcleo construção + ontologia + narrativa clínica)</h3>
  <p>Composta por 4 blocos booleanos (<code>B1 AND B2 AND B3 AND B4</code>):</p>
  <p><code>("knowledge graph" OR "clinical graph" OR "patient graph" OR "semantic graph" OR "triple extraction" OR "graph construction" OR "ontology population" OR "ontology alignment" OR "concept normalization" OR "entity linking") AND ("clinical narrative" OR "clinical notes" OR "clinical text" OR "discharge summary" OR "electronic health record" OR EHR OR "medical record" OR "clinical report") AND (ontology OR UMLS OR "SNOMED CT" OR SNOMED OR ICD OR Biolink OR OWL OR SHACL OR negation OR uncertainty OR temporal OR longitudinal OR "graph evaluation" OR "structural validity" OR "triple validation") AND ("large language model" OR LLM OR "small language model" OR SLM OR transformer OR "information extraction" OR "relation extraction" OR "neuro-symbolic" OR GraphRAG)</code></p>

  <h3>6.2 String complementar L1-M (recursos e pipelines não-ingleses — RQ5)</h3>
  <p><code>(Portuguese OR "Brazilian Portuguese" OR French OR Italian OR Spanish OR multilingual OR "cross-lingual") AND ("clinical notes" OR "clinical narrative" OR "clinical text" OR EHR OR prontuário OR "medical record") AND ("knowledge graph" OR ontology OR UMLS OR SNOMED OR "relation extraction" OR "entity linking" OR "concept normalization" OR corpus OR dataset)</code></p>

  <h3>6.3 Adaptação operacional por base (2022–2026)</h3>
  <table>
    <thead>
      <tr><th>Base</th><th>Campos / Filtros</th><th>Exportação e registo PRISMA</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong><a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a></strong></td>
        <td><code>[Title/Abstract]</code> nos blocos B1–B4; filtro temporal <code>2022/01/01:2026/12/31[dp]</code>.</td>
        <td>Exportar NBIB/CSV com data exacta e N bruto.</td>
      </tr>
      <tr>
        <td><strong><a href="https://www.scopus.com/">Scopus</a></strong></td>
        <td><code>TITLE-ABS-KEY(...) AND PUBYEAR &gt; 2021 AND PUBYEAR &lt; 2027 AND (LIMIT-TO(DOCTYPE,"ar") OR LIMIT-TO(DOCTYPE,"cp"))</code>.</td>
        <td>Exportar RIS/CSV completo; deduplicar por DOI.</td>
      </tr>
      <tr>
        <td><strong><a href="https://ieeexplore.ieee.org/">IEEE Xplore</a></strong></td>
        <td>Command Search em Abstract/Metadata (respeitando limite de termos booleanos — dividir B3 em 2 sub-runs se necessário); 2022–2026.</td>
        <td>Exportar CSV/RIS completo (substitui amostra da 1.ª passagem).</td>
      </tr>
      <tr>
        <td><strong><a href="https://dl.acm.org/">ACM Digital Library</a></strong></td>
        <td>Abstract + Title (ACM Guide to Computing Literature); 2022–2026; Research Articles.</td>
        <td>Exportar BibTeX/RIS completo.</td>
      </tr>
      <tr>
        <td><strong><a href="https://aclanthology.org/">ACL Anthology</a></strong></td>
        <td>Triagem direccionada em venues: ClinicalNLP, BioNLP, LREC, ACL/EMNLP/NAACL (Main &amp; Findings), PROPOR e SMM4H-HeaRD (2022–2026).</td>
        <td>BibTeX + log de títulos triados por venue.</td>
      </tr>
      <tr>
        <td><strong><a href="https://arxiv.org/">arXiv</a> + Snowball</strong></td>
        <td><code>cs.CL</code> e <code>cs.AI</code> (2025–2026) com verificação de versão publicada; snowballing sobre âncoras (<a href="https://arxiv.org/abs/2601.01844">Das et al.</a>, <a href="https://arxiv.org/abs/2509.19057">RELATE</a>, <a href="https://arxiv.org/abs/2609.10055">OntologyAligner</a>, <a href="https://arxiv.org/abs/2610.24390">Trust the Edge</a>, <a href="https://doi.org/10.1186/s13326-022-00269-1">SemClinBr</a>, <a href="https://arxiv.org/abs/2612.41323v1">eCREAM-medCorpus-v1.1</a>).</td>
        <td>Marcar explicitamente <em>preprint</em> vs. <em>peer-reviewed</em> na matriz.</td>
      </tr>
    </tbody>
  </table>

  <h3>6.4 Fluxo de triagem e controlo de qualidade</h3>
  <ol>
    <li><strong>Identificação e deduplicação:</strong> consolidar RIS/BibTeX de todas as bases, remover duplicados por DOI/título normalizado e registar contagens no diagrama de fluxo PRISMA&nbsp;2020.</li>
    <li><strong>Triagem Título/Abstract:</strong> aplicar IC1–IC5 e EC1–EC5 em dois passes; registar o motivo principal de exclusão de cada bloco.</li>
    <li><strong>Elegibilidade em texto completo:</strong> ler integralmente todos os incluídos/incertos; classificar cada exclusão em full text por código (EC1–EC5).</li>
    <li><strong>Extracção estruturada:</strong> preencher a ficha padronizada (§7) e actualizar <a href="/pesquisa/bibliografia">bibliografia</a> e BibTeX no mesmo ciclo.</li>
  </ol>

  <h2>7. Formulário de extracção e estrutura prevista do manuscrito (30–40&nbsp;p.)</h2>
  <p>Cada artigo incluído na 2.ª passagem será codificado em <strong>8 dimensões</strong>:</p>
  <ol>
    <li><strong>Metadados e maturidade:</strong> ano, venue, peer-reviewed vs. preprint, disponibilidade de código/prompts.</li>
    <li><strong>Dados e idioma:</strong> corpus clínico, especialidade, idioma (EN / PT-BR / FR / IT / outros), tamanho, acesso (aberto, credenciado, privado/sintético).</li>
    <li><strong>Paradigma de construção (RQ1):</strong> supervisionado clássico, LLM zero/few-shot, <em>schema-guided</em>, <em>constrained decoding</em>, neuro-simbólico, multi-agente.</li>
    <li><strong>Asserção e temporalidade (RQ2):</strong> tratamento explícito de negação, incerteza, histórico/sujeito e linha temporal multi-nota (sim/parcial/não + mecanismo).</li>
    <li><strong>Ontologia e normalização (RQ3):</strong> vocabulário-alvo (UMLS, SNOMED CT, CID, Biolink, FHIR, schema local) e estratégia de <em>entity/relation linking</em>.</li>
    <li><strong>Validação formal e proveniência (RQ3):</strong> checagem OWL/SHACL, regras de domínio/alcance, verificação multi-LLM ou auditoria por evidência textual.</li>
    <li><strong>Avaliação do grafo (RQ4):</strong> métricas intrínsecas de construção (P/R/F1 de triplas, taxa de triplas fora da ontologia, fidelidade de arestas/direcção) vs. métricas downstream (QA/CDS) e auditoria clínica humana.</li>
    <li><strong>Restrições operacionais (RQ5):</strong> porte dos modelos (frontier API vs. SLM local 7B–14B), latência/custo e compatibilidade com ambientes hospitalares sob privacidade (LGPD/GDPR).</li>
  </ol>

  <h3>Esqueleto de secções do survey (Contribuição&nbsp;1)</h3>
  <ol>
    <li><strong>Introduction &amp; Positioning:</strong> problema da narrativa clínica → KG ontológico; diferenciação formal frente aos surveys de 2025–2026 (§4).</li>
    <li><strong>Background:</strong> ontologias biomédicas, representação de asserção/tempo clínico e transição de IE clássica para LLMs.</li>
    <li><strong>Review Methodology (PRISMA&nbsp;2020):</strong> RQ1–RQ5, critérios IC/EC, strings por base, fluxo PRISMA e ameaças à validade.</li>
    <li><strong>Taxonomy of Clinical KG Construction Pipelines (RQ1):</strong> comparativo de arquiteturas e trade-offs.</li>
    <li><strong>Clinical Assertion &amp; Longitudinal Representation (RQ2):</strong> negação, incerteza, sujeito e temporalidade no grafo.</li>
    <li><strong>Ontology Normalization &amp; Formal Consistency Validation (RQ3):</strong> mapeamento de conceitos/predicados e verificação estrutural.</li>
    <li><strong>Evaluation Protocols &amp; Intrinsic Graph Metrics (RQ4):</strong> o que se mede hoje, falhas mascaradas por avaliação só downstream e protocolo mínimo de avaliação.</li>
    <li><strong>Non-English Landscape, Local Deployment &amp; Research Agenda (RQ5):</strong> assimetria PT-BR / FR / IT vs. EN, viabilidade com SLMs e engate nas Contribuições&nbsp;2 e&nbsp;3 da tese.</li>
  </ol>

  <h2>8. Engate nas Contribuições&nbsp;2 e&nbsp;3 da tese</h2>
  <div class="box warn">
    <p><strong>Princípio de encadeamento:</strong> esta proposta não antecipa a solução da Contribuição&nbsp;3 — ela produz a taxonomia, o catálogo de métricas intrínsecas e a lista auditada de datasets que estruturam o <strong>diagnóstico experimental em ≥3 datasets</strong> (Contribuição&nbsp;2: PT-BR, francês e baseline EN), do qual emergirá a falha crítica mais severa para o método inédito (Contribuição&nbsp;3).</p>
  </div>

  <p class="foot"><a href="/pesquisa/survey/">índice survey</a> · <a href="/pesquisa/survey/protocolo">protocolo v1</a> · <a href="/pesquisa/panorama-surveys-lacunas-2026">surveys 2025–2026 e lacunas</a> · <a href="/pesquisa/survey/gaps-residuais">gaps G1–G4</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. Proposta v2 redigida em 29/12/2026.</p>

</div>
