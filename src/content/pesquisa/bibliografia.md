---
title: "Base bibliográfica"
sidebarLabel: "Base bibliográfica"
order: 10
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Leitura do recorte clínico + modelos de linguagem · nov–dez/2026</p>

  <div class="box">
    <p>Inventário do que sustenta o <a href="/pesquisa/slp_mapa_conceitual">mapa SLP</a>, o <a href="/pesquisa/survey/">survey</a>, a <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão exploratória</a>, a <a href="/pesquisa/estrategia_benchmarks_desafios">estratégia por benchmarks</a>, a <a href="/pesquisa/matriz_oportunidades">matriz</a> e a <a href="/pesquisa/metodologia_wazlawick">metodologia</a>.</p>
    <p><strong>Contrato:</strong> cada evidência que preenche a matriz (DOI, ACL, arXiv, PubMed) entra aqui no mesmo ciclo — não citar só na célula da tabela.</p>
  </div>

  <h2>1. Método e pilha de linguagem</h2>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Wazlawick, R. S. <em>Metodologia de pesquisa para ciência da computação</em>. 2.ª ed. Rio de Janeiro: Elsevier. ISBN 978-85-352-7782-1.</td>
        <td>2014</td>
        <td>Critério de tema, problema, objectivo e estilo empírico. <span class="tag cit">citado</span> · resumos: <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html">infográficos 1–11</a>, <a href="/diario-assets/resumos/wazlawick/one-pager.html">one-pager</a>, <a href="/diario-assets/resumos/wazlawick/carrossel.html">carrossel</a>, <a href="/diario-assets/resumos/wazlawick/cheat-sheet.html">cheat sheet</a>, <a href="/diario-assets/resumos/wazlawick/processo.html">processo</a></td>
        <td><a href="https://biblioteca.ifap.edu.br/bib/26">ficha</a> · <a href="../livros/Raul%20Sidnei%20Wazlawick%20-%20Metodologia%20de%20Pesquisa%20Para%20Ci%C3%AAncia%20da%20Computa%C3%A7%C3%A3o.pdf">PDF local</a></td>
      </tr>
      <tr>
        <td>Chinneck, J. W. <em>How to Organize your Thesis</em>. Carleton University.</td>
        <td>1988</td>
        <td>As três partes da descrição de um problema, via Wazlawick. <span class="tag cit">citado</span></td>
        <td><a href="https://sce.carleton.ca/faculty/chinneck/thesis.html">página</a></td>
      </tr>
      <tr>
        <td>Jurafsky, D.; Martin, J. H. <em>Speech and Language Processing</em>. 3.ª ed., rascunho de 19/08/2026.</td>
        <td>2026</td>
        <td>Mapa conceitual (não catálogo de lacunas). Draft 19/08/2026: cap. 10 incompleto; cap. 12 (Agents) ainda não escrito. <span class="tag cit">citado</span></td>
        <td><a href="https://web.stanford.edu/~jurafsky/slp3/">slp3</a></td>
      </tr>
      <tr>
        <td>Lima, R. J. de. <em>OntoILPER: an ontology- and inductive logic programming-based method to extract instances of entities and relations from texts</em>. Tese, CIn/UFPE.</td>
        <td>2014</td>
        <td>Extracção de entidades e relações com PLN profundo; avaliação em notícias e biomedicina. Antepassado, não o teste do consultório. <span class="tag cit">citado</span></td>
        <td><a href="https://repositorio.ufpe.br/handle/123456789/12425">UFPE</a> · <a href="https://doi.org/10.1007/s10115-017-1108-3">doi KAIS</a></td>
      </tr>
    </tbody>
  </table>

  <h2>2. LLMs / RAG / avaliação clínica (2024–2026) — âncoras da revisão exploratória</h2>
  <p>Fonte da nota <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão exploratória de gaps</a>. Todas marcadas <span class="tag cit">citado</span> nessa nota.</p>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Bedi, S. et al. <em>Testing and Evaluation of Health Care Applications of Large Language Models: A Systematic Review</em>. JAMA.</td>
        <td>2024/25</td>
        <td>519 estudos: 5% dados reais; 95,4% acurácia; 1,2% calibração/incerteza. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1001/jama.2024.21700">doi</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11480901/">PMC</a></td>
      </tr>
      <tr>
        <td>Asgari, E. et al. <em>A framework to assess clinical safety and hallucination rates of LLMs for medical text summarisation</em>. npj Digital Medicine. (CREOLA)</td>
        <td>2025</td>
        <td>1,47% alucinação / 3,45% omissão; tipologias e gravidade clínica. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1038/s41746-025-01670-7">doi</a></td>
      </tr>
      <tr>
        <td>Cocchieri, A. et al. <em>LLMs (Almost) Never Abstain Under Medical Uncertainty</em>. ACL. (MedQAbstain)</td>
        <td>2026</td>
        <td>Overcommit sob incerteza médica. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.acl-long.1365/">ACL</a></td>
      </tr>
      <tr>
        <td>Amugongo, L. M. et al. <em>Retrieval augmented generation for large language models in healthcare: A systematic review</em>. PLOS Digital Health.</td>
        <td>2025</td>
        <td>RAG saúde: EN/ZH; eval pouco padronizada; ética fraca. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1371/journal.pdig.0000877">doi</a></td>
      </tr>
      <tr>
        <td>Garcia, G. L. et al. <em>Retrieval-Augmented Generation for Clinical Question Answering in Portuguese Drug Leaflets: Benefits and Limitations</em>. PROPOR.</td>
        <td>2026</td>
        <td>Bulas BR; F1 0,276→0,412; anchoring bias; retrieve adaptativo. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.propor-2.18/">ACL</a></td>
      </tr>
      <tr>
        <td>Cui, H. et al. <em>TIMER: temporal instruction modeling and evaluation for longitudinal clinical records</em>. npj Digital Medicine.</td>
        <td>2025</td>
        <td>Raciocínio temporal em EHR; viés de recência no MedAlign. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1038/s41746-025-01965-9">doi</a> · <a href="https://arxiv.org/abs/2503.04176">arXiv</a></td>
      </tr>
      <tr>
        <td>Farber, F. B. et al. <em>MedPT: A Massive Medical Question Answering Dataset for Brazilian-Portuguese Speakers</em>. LREC.</td>
        <td>2026</td>
        <td>384k Q&amp;A PT-BR; fecha a lacuna «não há QA médico em português». <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.lrec-1.190/">ACL</a></td>
      </tr>
      <tr>
        <td>Jesus, B. G. A. S. de et al. <em>Benchmarking large language models for clinical data extraction from Portuguese medical notes in a university hospital</em>. Cadernos de Saúde Pública.</td>
        <td>2026</td>
        <td>Extracção em notas PT-BR; falhas em implícito/ambíguo. <span class="tag cit">citado</span></td>
        <td><a href="https://www.scielosp.org/article/csp/2026.v42/e00145025/">SciELO</a></td>
      </tr>
    </tbody>
  </table>

  <h2>3. Benchmarks e datasets (estratégia por desafios)</h2>
  <p>Fonte da nota <a href="/pesquisa/estrategia_benchmarks_desafios">estratégia — benchmarks</a>. Complementa §2; não substitui.</p>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><em>MedHopQA: a disease-centred multi-hop reasoning benchmark…</em> Database (Oxford Academic). BioCreative&nbsp;IX.</td>
        <td>2026</td>
        <td>1 000 Q&amp;A multi-hop (2 artigos Wikipedia); frontier 66,3–83,4%; raciocínio intermediário pouco medido. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1093/database/baag057">doi</a> · <a href="https://www.ncbi.nlm.nih.gov/research/bionlp/medhopqa">NCBI</a></td>
      </tr>
      <tr>
        <td>Bosma, J. S. et al. <em>The DRAGON benchmark for clinical NLP</em>. npj Digital Medicine.</td>
        <td>2025</td>
        <td>28 tarefas / 28 824 relatórios NL; 10/28 ainda subpar; pré-treino de domínio ajuda. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1038/s41746-025-01626-x">doi</a> · <a href="https://dragon.grand-challenge.org/">challenge</a></td>
      </tr>
      <tr>
        <td>Colelough, B.; Bartels, D.; Demner-Fushman, D. <em>Overview of the ClinIQLink 2025 Shared Task on Medical Question-Answering</em>. BioNLP@ACL.</td>
        <td>2025</td>
        <td>4 978 Q&amp;A; 7 formatos; eval fechada anti-contaminação; auditoria médica. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2025.bionlp-1.32/">ACL</a> · <a href="https://doi.org/10.18653/v1/2025.bionlp-1.32">doi</a> · <a href="https://cliniqlink.org/">site</a></td>
      </tr>
      <tr>
        <td>Silva, R. P. da; Pazin-Filho, A. <em>Dataset of anonymized discharge summaries of sepsis patients from a Brazilian tertiary hospital for NLP applications</em>. Data in Brief.</td>
        <td>2025</td>
        <td>200 resumos de alta PT-BR (sepse); escassez de texto clínico público; escopo educativo. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1016/j.dib.2025.111804">doi</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12269971/">PMC</a> · <a href="https://doi.org/10.7910/DVN/GWNBQQ">Dataverse</a></td>
      </tr>
      <tr>
        <td>Gallego Donoso, F.; Lima-López, S.; Rosell, J.; Farré-Maduel, E.; Krallinger, M. <em>The MultiClinAI Shared Task on Multilingual Clinical Corpus Construction and Concept Extraction: Systems, Evaluation, and Datasets</em>. SMM4H-HeaRD@ACL.</td>
        <td>2026</td>
        <td>Shared task BSC/TEMU: NER clínico + projecção de anotações (MultiClinNER / MultiClinCorpus); 7 línguas (cs, en, es, nl, it, ro, sv); DISEASE / SYMPTOM / PROCEDURE; &gt;738 k menções revistas; PT-BR <em>fora</em> do recorte. <span class="tag cit">citado</span></td>
        <td><a href="https://temu.bsc.es/MultiClinAI/">site</a> · <a href="https://aclanthology.org/2026.smm4h-1.49/">ACL</a> · <a href="https://doi.org/10.18653/v1/2026.smm4h-1.49">doi</a> · <a href="https://doi.org/10.5281/zenodo.18508037">Zenodo train</a></td>
      </tr>
      <tr>
        <td>Arnoult, S.; Chen, S.; Vossen, P. <em>LotusOrchid at #SMM4H–HeaRD 2026: Fitting pretrained encoders for Dutch medical data</em>. SMM4H-HeaRD@ACL. (equipa CLTL / VU Amsterdam)</td>
        <td>2026</td>
        <td>Submissão MultiClinNER: encoders pré-treinados (genérico vs. médico; monolíngue NL vs. multilíngue); aumento com outras línguas e anotações sintéticas GPT; código e modelos públicos. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/cltl/MultiClinNER-2026">GitHub</a> · <a href="https://aclanthology.org/2026.smm4h-1.23/">ACL</a> · <a href="https://doi.org/10.18653/v1/2026.smm4h-1.23">doi</a> · <a href="https://huggingface.co/CLTL-VUAmsterdam/multiClinNER26-xlmrb">HF xlmrb</a></td>
      </tr>
    </tbody>
  </table>
  <p>MedPT (Farber et al., LREC 2026) já está em §2; reaparece na estratégia de benchmarks como caso de fatia saturável.</p>


  <h2>3b. GraphRAG / LLM+KG clínico (S19–S32)</h2>
  <p>Bloco prioritário do survey. Entradas marcadas <span class="tag cit">citado</span> nas fichas da <a href="/pesquisa/survey/matriz_artigos">matriz</a>.</p>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Edge, D. et al. <em>From Local to Global: A GraphRAG Approach to Query-Focused Summarization</em>.</td>
        <td>2024/25</td>
        <td>Método-base GraphRAG (comunidades + map-reduce). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2404.16130">arXiv:2404.16130</a></td>
      </tr>
      <tr>
        <td>Wu, J. et al. <em>Medical Graph RAG</em>. ACL 2025.</td>
        <td>2025</td>
        <td>GraphRAG médico (Triple Graph + U-Retrieval); MIMIC-IV. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2025.acl-long.1381/">ACL</a> · <a href="https://doi.org/10.18653/v1/2025.acl-long.1381">doi</a></td>
      </tr>
      <tr>
        <td><em>MedRAG: Enhancing RAG with Knowledge Graph-Elicited Reasoning for Healthcare Copilot</em>.</td>
        <td>2025</td>
        <td>KG hierárquico + RAG para diagnóstico diferencial. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2502.04413">arXiv:2502.04413</a></td>
      </tr>
      <tr>
        <td><em>Evaluation Methods for Inference-Time RAG and GraphRAG LLMs in Health Care</em> (scoping review).</td>
        <td>2026</td>
        <td>Mapa de eval: 157 estudos; gaps em construção de grafo e deploy. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.2196/90046">doi</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13432247/">PMC</a></td>
      </tr>
      <tr>
        <td><em>MediGRAF: Unlocking EHRs — Hybrid Graph RAG for Patient QA</em>.</td>
        <td>2026</td>
        <td>Híbrido Cypher + vector sobre MIMIC-IV. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2602.00009">arXiv:2602.00009</a></td>
      </tr>
      <tr>
        <td>Liu et al. <em>Detecting emergencies in patient portal messages using LLMs and KG-based RAG</em>. JAMIA.</td>
        <td>2025</td>
        <td>KG-RAG de triage supera naïve RAG. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1093/jamia/ocaf059">doi</a></td>
      </tr>
      <tr>
        <td>Xu, R. et al. <em>A Survey on Unifying Large Language Models and Knowledge Graphs for Biomedicine and Healthcare</em> (BioMedKLM). ACM SIGKDD / PMC.</td>
        <td>2025</td>
        <td>Framework survey LLM↔KG biomédico. <span class="tag cit">citado</span></td>
        <td><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12995553/">PMC</a></td>
      </tr>
      <tr>
        <td>Elbiach et al. <em>GraphRAG-ADR</em>. BioData Mining.</td>
        <td>2026</td>
        <td>GraphRAG para extracção de ADR em narrativas. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1186/s13040-026-00597-3">doi</a></td>
      </tr>
      <tr>
        <td>Sesen, Yeung &amp; Asgari. <em>RAG and GraphRAG for guideline-based CDS in CKD</em>. BMJ Digit Health AI.</td>
        <td>2026</td>
        <td>Comparação RAG vs GraphRAG em CDS; GraphRAG ≠ sempre melhor correctness. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1136/bmjdh-2026-000041">doi</a></td>
      </tr>
      <tr>
        <td>Zhang et al. <em>MedKGent</em>. npj Digital Medicine.</td>
        <td>2025/26</td>
        <td>Agentes LLM para KG médico temporal (~3M triplos). <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1038/s41746-026-03058-7">doi</a> · <a href="https://arxiv.org/abs/2508.12393">arXiv</a></td>
      </tr>
      <tr>
        <td>Rezaei et al. <em>AMG-RAG</em> (Agentic Medical Graph-RAG).</td>
        <td>2025</td>
        <td>Construção/update automático de KG + evidência externa; MEDQA/MEDMCQA. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2502.13010">arXiv:2502.13010</a></td>
      </tr>
      <tr>
        <td>Chen et al. <em>MED-COPILOT</em>.</td>
        <td>2026</td>
        <td>GraphRAG de guidelines + retrieval de casos similares. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2603.00460">arXiv:2603.00460</a></td>
      </tr>
      <tr>
        <td>Jia et al. <em>medIKAL</em>.</td>
        <td>2024</td>
        <td>LLM+KG para diagnóstico em EMR (chinês). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2406.14326">arXiv:2406.14326</a></td>
      </tr>
      <tr>
        <td>Lan et al. <em>Trust the Edge, Doubt the Arrow</em>.</td>
        <td>2026</td>
        <td>Audit de sinais de validação em KG causal text-mined (MIMIC-IV). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2610.24390">arXiv:2610.24390</a></td>
      </tr>
      <tr>
        <td>Davaslioglu et al. <em>BEACON-SP</em>.</td>
        <td>2026</td>
        <td>Ontology-grounded GraphRAG para risco de suicídio. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2610.09026">arXiv:2610.09026</a></td>
      </tr>
      <tr>
        <td>Blake et al. <em>CUICurate</em>.</td>
        <td>2026</td>
        <td>GraphRAG para curadoria de concept sets UMLS. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2602.17949">arXiv:2602.17949</a></td>
      </tr>
      <tr>
        <td>Souza et al. <em>ClinicalBr</em>.</td>
        <td>2026</td>
        <td>Benchmark clínico bilingue PT-BR∥EN (2 892 casos). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2606.07853">arXiv:2606.07853</a></td>
      </tr>
      <tr>
        <td>Lopes &amp; Félix. <em>LusoClin</em>.</td>
        <td>2026</td>
        <td>Notas clínicas sintéticas PT-EU para IR. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2611.23454">arXiv:2611.23454</a></td>
      </tr>
      <tr>
        <td>Abonizio et al. <em>Teaching LLMs Brazilian Healthcare</em>.</td>
        <td>2026</td>
        <td>Continual PT + GRPO sobre PCDT/SUS; HealthBench-BR. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2605.01077">arXiv:2605.01077</a> · <a href="https://github.com/hugoabonizio/clinical-protocols-br">GitHub</a></td>
      </tr>
      <tr>
        <td>Almeida et al. <em>Clinical named entity recognition in the Portuguese language</em>.</td>
        <td>2026</td>
        <td>Benchmark NER PT (mmBERT F1 0,76 em SemClinBr). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2603.26510">arXiv:2603.26510</a></td>
      </tr>
      <tr>
        <td>Das et al. <em>Clinical Knowledge Graph Construction and Evaluation with Multi-LLMs via RAG</em>.</td>
        <td>2026</td>
        <td>IE narrativa → KG RDF/OWL com validação multi-LLM (oncologia). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2601.01844">arXiv:2601.01844</a></td>
      </tr>
      <tr>
        <td>Ming et al. <em>ANCHOR-RE</em>.</td>
        <td>2026</td>
        <td>RE biomédica agentic com verificação error-driven. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2608.03154">arXiv:2608.03154</a></td>
      </tr>
      <tr>
        <td>Olasunkanmi et al. <em>RELATE</em>.</td>
        <td>2025</td>
        <td>RE LLM → predicados ontológicos (Biolink/ChemProt). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2509.19057">arXiv:2509.19057</a></td>
      </tr>
      <tr>
        <td>Aidynkyzy et al. <em>Relation Extraction Capabilities of LLMs on Clinical Text</em> (EN–TR).</td>
        <td>2026</td>
        <td>RE clínico bilingue; dataset paralelo i2b2. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2601.09367">arXiv:2601.09367</a></td>
      </tr>
      <tr>
        <td>Dias &amp; Ulbrich. <em>BRATECA</em>. PhysioNet.</td>
        <td>2022</td>
        <td>EHR pt-BR em escala (&gt;2,5M notas). <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.13026/ay8n-qf21">doi</a></td>
      </tr>
      <tr>
        <td>Oliveira &amp; Rodrigues. <em>From Annotated Clinical Narratives to Ontology</em>. PROPOR.</td>
        <td>2026</td>
        <td>Ontologia leve a partir de anotações pt-BR. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.propor-2.20/">ACL</a></td>
      </tr>
      <tr>
        <td>Machado et al. <em>A Dataset of Brazilian Portuguese Clinical Notes for Anaphylaxis Detection</em>. PROPOR.</td>
        <td>2026</td>
        <td>969 notas; classificação anafilaxia. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.propor-2.15/">ACL</a></td>
      </tr>
      <tr>
        <td>Araujo, Moro &amp; Martinez. <em>NormaTex-MapSNOMED</em>. PROPOR.</td>
        <td>2026</td>
        <td>Mapeamento de termos clínicos pt-BR→SNOMED via LLM. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.propor-1.115/">ACL</a></td>
      </tr>
      <tr>
        <td>Pires, Griebler &amp; Meneguzzi. <em>Formalizing the DATASUS RTS</em>. PROPOR.</td>
        <td>2026</td>
        <td>KG RDF (~1,4M triplos) da terminologia DATASUS. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2026.propor-1.90/">ACL</a></td>
      </tr>
      <tr>
        <td>Baptista &amp; Garcia. <em>GraphRAG on Electronic Health Record</em>. BRACIS.</td>
        <td>2025</td>
        <td>GraphRAG 1-hop sobre FHIR sintético. <span class="tag cit">citado</span></td>
        <td><a href="https://sol.sbc.org.br/index.php/bracis/article/view/40804">BRACIS</a></td>
      </tr>
      <tr>
        <td>Jiang et al. <em>KARE</em> (KG community retrieval for healthcare predictions).</td>
        <td>2024/25</td>
        <td>Communities + LLM reasoning clínico. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2410.04585">arXiv:2410.04585</a></td>
      </tr>
      <tr>
        <td>Wang et al. <em>CausalRAG</em>.</td>
        <td>2025</td>
        <td>Grafos causais no retrieve RAG. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2503.19878">arXiv:2503.19878</a></td>
      </tr>
      <tr>
        <td>Lan et al. <em>Causal-Audit</em>. ACL Findings.</td>
        <td>2026</td>
        <td>Chains causais explícitas e auditáveis. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2607.15281">arXiv</a> · <a href="https://doi.org/10.18653/v1/2026.findings-acl.607">doi</a></td>
      </tr>
      <tr>
        <td>Lin et al. <em>KAT-GNN</em>.</td>
        <td>2025</td>
        <td>GNN temporal + SNOMED em EHR (risco clínico). <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2511.01249">arXiv:2511.01249</a></td>
      </tr>
    </tbody>
  </table>

  <h2>3c. Surveys 2025–2026 (neuro-simbólico, RAG biomédico, SLMs), normalização ontológica, corpora abertos não-ingleses e MCQ BR — rodadas dez/2026</h2>
  <p>Fonte da nota <a href="/pesquisa/panorama-surveys-lacunas-2026">panorama de surveys (2025–2026) e recorte de lacunas</a> e da <a href="/pesquisa/survey/proposta-l1-prisma">proposta PRISMA revisada (Lacuna 1)</a>. Complementa §2 e §3b sem alterar a contagem congelada S01–S52 de 29/11/2026.</p>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Gorenshtein, A.; Omar, M.; Barash, Y.; Nadkarni, G. N.; Klang, E. <em>Neuro-symbolic LLM integration in clinical medicine: a systematic review and taxonomy</em>. npj Digital Medicine.</td>
        <td>2026</td>
        <td>PRISMA (21 estudos, 18 cenários); taxonomia em 4 níveis de autoridade simbólica; ganho mediano +21,9%; 100% mitigam alucinação e 81,0% alinham diretrizes; gargalos em OWL em tempo real e fidelidade estrutural. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1038/s41746-026-03364-0">doi</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12935018/">PMC</a></td>
      </tr>
      <tr>
        <td>He, J.; Zhang, B.; Rouhizadeh, H.; Chen, Y.; Yang, R.; Lu, J.; Chen, X.; Liu, N.; Li, I.; Teodoro, D. <em>Retrieval-Augmented Generation in Biomedicine: A Survey of Technologies, Datasets, and Clinical Applications</em>. Artificial Intelligence Review.</td>
        <td>2026</td>
        <td>Survey amplo (~180 registos) de RAG biomédico (naive, avançado, modular); confirma transição para grafos e métricas factuais clínicas. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1007/s10462-026-11743-y">doi</a> · <a href="https://arxiv.org/abs/2505.01146">arXiv:2505.01146</a></td>
      </tr>
      <tr>
        <td>Garg, M.; Raza, S.; Rayana, S.; Liu, X.; Sohn, S. <em>The Rise of Small Language Models in Healthcare: A Comprehensive Survey</em>.</td>
        <td>2025</td>
        <td>Survey abrangente de SLMs (&lt;10B) em saúde: privacidade on-prem, quantização, fine-tuning e limites em tarefas complexas. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2504.17119">arXiv:2504.17119</a> · <a href="https://doi.org/10.48550/arXiv.2504.17119">doi</a></td>
      </tr>
      <tr>
        <td>Song, J.; Xu, Z.; Lu, Z.; Xiao, M.; Bi, C.; Zhang, Y.; Zheng, X.; Li, X.; Cao, Q.; Yang, H.; Shen, B. <em>OntologyAligner: Ontology-Aligned Retrieval and Hierarchy-Guided Large Language Model Reranking for Biomedical Ontology Normalization</em>.</td>
        <td>2026</td>
        <td>Normalização ontológica biomédica em múltiplos estágios (retrieval alinhado + reranking guiado por hierarquia); elo directo para L1/G1. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2609.10055">arXiv:2609.10055</a> · <a href="https://doi.org/10.48550/arXiv.2609.10055">doi</a></td>
      </tr>
      <tr>
        <td>Wang, Z.; Wang, H.; Danek, B.; Li, Y.; Mack, C.; Arbuckle, L. <em>A perspective for adapting generalist AI to specialized medical AI applications and their challenges</em>. npj Digital Medicine.</td>
        <td>2025</td>
        <td>Perspectiva metodológica sobre limites de modelos generalistas vs. especialização clínica e validação. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1038/s41746-025-01789-7">doi</a></td>
      </tr>
      <tr>
        <td>Fernandes da Silva, F. de L. et al. <em>Performance of Large Language Models on the Brazilian National Medical Education Examination: Comparative Benchmark Study</em>. JMIR Medical Education, 12:e89839.</td>
        <td>2026</td>
        <td>Benchmark ENAMED (99 itens, 5 runs); erro de convergência; SLMs puros 12–15&nbsp;pp atrás dos frontier; reconhece limite de MCQ como proxy clínico. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.2196/89839">doi</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13263655/">PMC</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/42213480/">PubMed</a></td>
      </tr>
      <tr>
        <td>Bruneti Severino, J. V. et al. <em>Benchmarking open-source large language models on Portuguese Revalida multiple-choice questions</em>. BMJ Health &amp; Care Informatics.</td>
        <td>2025</td>
        <td>Benchmark Revalida em português com modelos abertos; antecedente na linha de exames MCQ no Brasil. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1136/bmjhci-2024-101195">doi</a></td>
      </tr>
      <tr>
        <td>Ferrazzi, P.; Calderaro, M.; Campana, P. G.; Catania, F.; Fontana, L.; Frontini, D.; Ghilardi, G.; Labruna, T.; Lavelli, A.; Nattino, G.; Signorini, F.; Speranza, M.; Zanoli, R.; Zatelli, D.; Bertolini, G.; Magnini, B. <em>eCREAM-medCorpus-v1.1, a freely accessible dataset of 9.3 million clinical notes from emergency departments of five Italian hospitals</em>. arXiv (cs.CL).</td>
        <td>2026</td>
        <td>9,3&nbsp;M de notas clínicas reais desidentificadas (293,6&nbsp;M de palavras) de pronto-socorros de 5 hospitais italianos (2021–2023), acesso aberto (CC-BY 4.0); reforça a disponibilidade de narrativas clínicas não-inglesas em línguas românicas sem gold ontológico (paralelo ao <a href="https://doi.org/10.13026/ay8n-qf21">BRATECA</a> em PT-BR) para IE, generalização cross-institucional e avaliação de LLMs. <span class="tag cit">citado</span></td>
        <td><a href="https://arxiv.org/abs/2612.41323v1">arXiv:2612.41323v1</a></td>
      </tr>
    </tbody>
  </table>

  <h2>4. Corpora / IE clínico em português — sementes do survey</h2>
  <p>Inventário em <a href="/pesquisa/survey/corpora_pt">survey → corpora PT</a>; fichas na <a href="/pesquisa/survey/matriz_artigos">matriz de artigos</a>. Cluster HAILab/PUCPR e recursos afins de bulário / benchmark PT.</p>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Oliveira, L. E. S. e et al. <em>SemClinBr — a multi-institutional and multi-specialty semantically annotated corpus for Portuguese clinical NLP tasks</em>. Journal of Biomedical Semantics.</td>
        <td>2022</td>
        <td>1000 notas; 65 117 entidades; 11 263 relações; schema de anotação; negação e abreviaturas. Base para IE/KG em PT-BR (acesso ao corpus por pedido). <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1186/s13326-022-00269-1">doi</a> · <a href="https://link.springer.com/article/10.1186/s13326-022-00269-1">Springer</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9080187/">PMC</a> · <a href="https://github.com/HAILab-PUCPR/SemClinBr">GitHub</a></td>
      </tr>
      <tr>
        <td>Schneider, E. T. R. et al. <em>BioNestedNER</em> / corpus <em>NestedClinBr</em> — nested e discontinuous NER em notas clínicas PT-BR. Journal of the Brazilian Computer Society.</td>
        <td>2025/26</td>
        <td>126 notas cardio; Problem/Treatment/Test/Anatomy; 1045 nested + 133 discontinuous; método QA-NER+CRF. <span class="tag cit">citado</span></td>
        <td><a href="https://journals-sol.sbc.org.br/index.php/jbcs/article/view/5790">JBCS</a> · <a href="https://github.com/HAILab-PUCPR/NestedClinBr">NestedClinBr</a> · <a href="https://github.com/HAILab-PUCPR/BioNestedNER">BioNestedNER</a> · <a href="https://huggingface.co/datasets/pucpr-br/nestedclinbr">HF</a></td>
      </tr>
      <tr>
        <td>Schneider, E. T. R. et al. <em>BioBERTpt — A Portuguese Neural Language Model for Clinical Named Entity Recognition</em>. ClinicalNLP@EMNLP.</td>
        <td>2020</td>
        <td>BERT clínico/biomédico PT (all/clin/bio); eval NER em SemClinBr. Encoder de referência para IE PT-BR. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/2020.clinicalnlp-1.7/">ACL</a> · <a href="https://doi.org/10.18653/v1/2020.clinicalnlp-1.7">doi</a> · <a href="https://github.com/HAILab-PUCPR/BioBERTpt">GitHub</a> · <a href="https://huggingface.co/pucpr/biobertpt-all">HF</a></td>
      </tr>
      <tr>
        <td>Schneider, E. T. R. et al. <em>CardioBERTpt: Transformer-based Models for Cardiology Language Representation in Portuguese</em>. CBMS.</td>
        <td>2023</td>
        <td>BERT cardio PT; ganhos em TempClinBr / SemClinBr (Disorder). Especialização de domínio. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1109/CBMS58004.2023.00247">doi</a> · <a href="https://ieeexplore.ieee.org/document/10178779">IEEE</a> · <a href="https://github.com/HAILab-PUCPR/CardioBERTpt">GitHub</a> · <a href="https://huggingface.co/pucpr-br/cardiobertpt">HF</a></td>
      </tr>
      <tr>
        <td>Pinto, J. G. de S. et al. <em>Developing Resource-Efficient Clinical LLMs for Brazilian Portuguese</em> (MED-LLM-BR). BRACIS. (provisional)</td>
        <td>2024</td>
        <td>Clinical-BR-LLaMA-2-7B e Clinical-BR-Mistral-7B (LoRA); geração clínica PT-BR. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/HAILab-PUCPR/MED-LLM-BR">GitHub</a> · <a href="https://huggingface.co/pucpr-br/Clinical-BR-LlaMA-2-7B">HF LLaMA</a> · <a href="https://huggingface.co/pucpr-br/Clinical-BR-Mistral-7B-v0.2">HF Mistral</a></td>
      </tr>
      <tr>
        <td>Schneider, E. T. R. et al. <em>A GPT-2 Language Model for Biomedical Texts in Portuguese</em> (GPT2-Bio-Pt). CBMS.</td>
        <td>2021</td>
        <td>LM generativo biomédico PT (finetune GPorTuguese-2). <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1109/CBMS52027.2021.00056">doi</a> · <a href="https://github.com/HAILab-PUCPR/gpt2-bio-pt">GitHub</a> · <a href="https://huggingface.co/pucpr/gpt2-bio-pt">HF</a></td>
      </tr>
      <tr>
        <td>Oliveira, L. E. S. e et al. <em>Experiments on Portuguese Clinical Question Answering</em> (QA-BioBERTpt). BRACIS / Springer.</td>
        <td>2021</td>
        <td>QA clínico PT via BioBERTpt + SQuAD PT; demo Flask. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.1007/978-3-030-91699-2_10">doi</a> · <a href="https://github.com/HAILab-PUCPR/QA-BioBERTpt">GitHub</a></td>
      </tr>
      <tr>
        <td>HAILab-PUCPR. <em>ENTClinPT</em> — API de extracção de entidades clínicas em português (modelos NER BioBERTpt).</td>
        <td>—</td>
        <td>Demo/API Flask + Docker; 13 tipos semânticos SemClinBr. Ferramenta, não paper. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/HAILab-PUCPR/ENTClinPT">GitHub</a></td>
      </tr>
      <tr>
        <td>Schneider, E. T. R. et al. <em>Developing a Transformer-based Clinical Part-of-Speech Tagger for Brazilian Portuguese</em> / ambiente POS clínico (Flair) + chunking de noun phrases.</td>
        <td>2023</td>
        <td>Pré-processamento morfossintáctico clínico PT; chunking NP. <span class="tag cit">citado</span></td>
        <td><a href="https://doi.org/10.59681/2175-4411.v15.iEspecial.2023.1086">JHI</a> · <a href="https://github.com/HAILab-PUCPR/portuguese-clinical-pos-tagger">POS Flair</a> · <a href="https://github.com/HAILab-PUCPR/nlp-portuguese-chunking">chunking</a> · <a href="https://huggingface.co/pucpr-br/postagger-bio-portuguese">HF POS</a></td>
      </tr>
      <tr>
        <td>Cunha, A.; dos Santos, G.; Guedes, G. P. <em>Uma análise sobre as bulas de medicamentos no Brasil</em> (Bulario2018PT-br). BreSci@CSBC.</td>
        <td>2018</td>
        <td>Corpus de bulas (bulario.com) em JSON/XLSX. Recurso PT de medicamento. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/LaCAfe/Bulario2018PT-br">GitHub</a></td>
      </tr>
      <tr>
        <td>Silva, E. da et al. <em>Extrator de bulas do Bulário Eletrônico da Anvisa…</em> (bulario-anvisa-extrator). Zenodo.</td>
        <td>2026</td>
        <td>Robô open-source: PDF Anvisa → secções / interações; código MIT + dados CC BY. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/sr-elivan/bulario-anvisa-extrator">GitHub</a> · <a href="https://doi.org/10.5281/zenodo.24205712">Zenodo 0.2.0</a> · <a href="https://doi.org/10.5281/zenodo.24351825">Zenodo 0.2.1</a></td>
      </tr>
      <tr>
        <td>HAILab-PUCPR. <em>ClinicalBenchPT</em> — benchmark unificado PLN clínico/biomédico PT (8 datasets × 5 tarefas).</td>
        <td>—</td>
        <td>QA, MC, classificação, sumarização, NER (incl. SemClinBr); scripts + Croissant; dados originais à parte. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/HAILab-PUCPR/clinicalbenchpt">GitHub</a></td>
      </tr>
      <tr>
        <td>Lopes, F.; Teixeira, C.; Gonçalo Oliveira, H. <em>Contributions to Clinical Named Entity Recognition in Portuguese</em> (PortugueseClinicalNER / Sinapse neurologia). BioNLP@ACL.</td>
        <td>2019</td>
        <td>281 casos clínicos PT (neurologia); BiLSTM-CRF; embeddings in-domain. Contraste europeu com SemClinBr. <span class="tag cit">citado</span></td>
        <td><a href="https://aclanthology.org/W19-5024/">ACL</a> · <a href="https://doi.org/10.18653/v1/W19-5024">doi</a> · <a href="https://github.com/fabioacl/PortugueseClinicalNER">GitHub</a></td>
      </tr>
    </tbody>
  </table>

  <h2>5. PLN português — infra útil ao survey (via <a href="https://github.com/ajdavidl/Portuguese-NLP">Portuguese-NLP</a>)</h2>
  <p>Catálogo open-source de recursos PT. Abaixo só o que alimenta IE clínica, relações→grafo, recuperação, QA médico ou baselines de encoder/POS — não a lista inteira (e-commerce, hate speech, fake news, etc.).</p>
  <table>
    <thead>
      <tr><th>Trabalho</th><th>Ano</th><th>Papel no recorte</th><th>Acesso</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>David, A. J. (maint.). <em>Portuguese-NLP</em> — list of resources and tools focused on Portuguese.</td>
        <td>—</td>
        <td>Índice vivo de corpora, modelos e ferramentas PT. Fonte desta triagem. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/ajdavidl/Portuguese-NLP">GitHub</a></td>
      </tr>
      <tr>
        <td>Souza, F. et al. / NeuralMind. <em>BERTimbau</em> — BERT pré-treinado para português brasileiro.</td>
        <td>2020</td>
        <td>Encoder PT genérico; baseline obrigatória face a BioBERTpt/CardioBERTpt. <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/neuralmind/bert-base-portuguese-cased">HF</a> · <a href="https://github.com/neuralmind-ai/portuguese-bert">GitHub</a></td>
      </tr>
      <tr>
        <td>PORTULAN. <em>Albertina PT-BR</em> — encoder BERT-family para português do Brasil.</td>
        <td>—</td>
        <td>Encoder PT alternativo (variante BR). <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/PORTULAN/albertina-ptbr">HF</a></td>
      </tr>
      <tr>
        <td>Linguateca. <em>HAREM</em> (1.º e 2.º) — avaliação de reconhecedores de entidades nomeadas em português.</td>
        <td>2000s</td>
        <td>Benchmark clássico de NER PT (não clínico); referência metodológica de avaliação. <span class="tag cit">citado</span></td>
        <td><a href="https://www.linguateca.pt/primeiroHAREM/harem_coleccaodourada_en.html">1.º</a> · <a href="https://www.linguateca.pt/HAREM/">2.º</a></td>
      </tr>
      <tr>
        <td><em>REBEL-Portuguese</em> — dados de relações a partir da Wikipedia (PT).</td>
        <td>—</td>
        <td>Extracção de relações → caminho IE→KG em PT (domínio geral). <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/datasets/ju-resplande/rebel-pt">HF</a></td>
      </tr>
      <tr>
        <td><em>PropBank</em> (português) — anotações de papéis semânticos (SRL).</td>
        <td>—</td>
        <td>Estrutura predicado–argumento; útil a relações clínicas. <span class="tag cit">citado</span></td>
        <td><a href="http://143.107.183.175:21380/portlex/index.php/en/downloadsingl">PortLex / NILC</a></td>
      </tr>
      <tr>
        <td><em>OpenWordnet-PT</em> · <em>Onto.PT</em> · <em>ConceptNet</em> — recursos léxico-semânticos / KG.</td>
        <td>—</td>
        <td>Núcleo de conhecimento lexical PT (+ ConceptNet multilíngue) para grounding semântico. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/own-pt/openWordnet-PT">OpenWN-PT</a> · <a href="http://ontopt.dei.uc.pt/">Onto.PT</a> · <a href="https://conceptnet.io/">ConceptNet</a></td>
      </tr>
      <tr>
        <td>NILC. <em>Mac-Morpho</em> — textos PT-BR anotados com POS.</td>
        <td>—</td>
        <td>Corpus POS clássico; base dos taggers clínicos HAILab. <span class="tag cit">citado</span></td>
        <td><a href="http://www.nilc.icmc.usp.br/macmorpho/">NILC</a></td>
      </tr>
      <tr>
        <td>NILC. <em>NILC-Embeddings</em> — word embeddings treinados em português.</td>
        <td>—</td>
        <td>Embeddings clássicos PT (pré-transformers); baseline histórica. <span class="tag cit">citado</span></td>
        <td><a href="http://www.nilc.icmc.usp.br/embeddings">NILC</a></td>
      </tr>
      <tr>
        <td><em>SQuAD-PT</em> (v1.1 / v2.0 / br-quad-2.0) — traduções do SQuAD para português.</td>
        <td>—</td>
        <td>Transferência QA; usado no caminho QA-BioBERTpt. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/nunorc/squad-v1.1-pt">v1.1</a> · <a href="https://github.com/cjaniake/squad_v2.0_pt">v2.0</a> · <a href="https://github.com/piEsposito/br-quad-2.0">br-quad-2.0</a></td>
      </tr>
      <tr>
        <td><em>askD</em> — ELI5 adaptado a perguntas médicas (AskDocs / Reddit).</td>
        <td>—</td>
        <td>QA médico (não prontuário); contraste com MedPT / ClinIQLink. <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/datasets/ju-resplande/askD">HF</a></td>
      </tr>
      <tr>
        <td>NILC. <em>DNLT-BP</em> — datasets de testes de linguagem neuropsicológicos em PT-BR.</td>
        <td>—</td>
        <td>Linguagem clínica/neuropsicológica; domínio saúde adjacente. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/nilc-nlp/DNLT-BP">GitHub</a></td>
      </tr>
      <tr>
        <td><em>Quati</em> — dataset de IR em português brasileiro (passagens + tópicos).</td>
        <td>—</td>
        <td>Recuperação nativa PT-BR; útil a baselines de RAG. <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/datasets/unicamp-dl/quati">HF</a></td>
      </tr>
      <tr>
        <td><em>mMARCO</em> — versão multilíngue do MS MARCO (incl. PT).</td>
        <td>—</td>
        <td>Ranking de passagens; baseline de retrieve. <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/datasets/unicamp-dl/mmarco">HF</a></td>
      </tr>
      <tr>
        <td><em>MultiCoNER</em> v2 — NER multilíngue de larga escala.</td>
        <td>—</td>
        <td>NER multi-domínio/língua; contraste metodológico (não clínico). <span class="tag cit">citado</span></td>
        <td><a href="https://huggingface.co/datasets/MultiCoNER/multiconer_v2">HF</a></td>
      </tr>
      <tr>
        <td><em>SESAME</em> — corpus para NER em português.</td>
        <td>—</td>
        <td>NER PT adicional (inventário). <span class="tag cit">citado</span></td>
        <td><a href="https://sesame-pt.github.io/">site</a></td>
      </tr>
      <tr>
        <td>Batista, D. S. <em>NER-datasets / Portuguese</em> · <em>Annotated Semantic Relationships Datasets</em>.</td>
        <td>—</td>
        <td>Compilações de corpora NER e relações anotadas (incl. PT). <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/davidsbatista/NER-datasets/tree/master/Portuguese">NER-PT</a> · <a href="https://github.com/davidsbatista/Annotated-Semantic-Relationships-Datasets">relações</a></td>
      </tr>
      <tr>
        <td>Anchieta, R. <em>RBAMR</em> — rule-based AMR parser for Portuguese.</td>
        <td>—</td>
        <td>Representação semântica (AMR) em PT; vizinho de grafos. <span class="tag cit">citado</span></td>
        <td><a href="https://github.com/rafaelanchieta/rbamr">GitHub</a></td>
      </tr>
      <tr>
        <td><a href="https://spacy.io/models/pt">spaCy PT</a> · <a href="https://stanfordnlp.github.io/stanza/available_models.html">Stanza</a> · <a href="https://github.com/UniversalDependencies/UD_Portuguese-Bosque">UD Portuguese-Bosque</a> · <a href="https://www.linguateca.pt/Floresta/">Floresta Sintá(c)tica</a>.</td>
        <td>—</td>
        <td>Pipeline / treebank PT para tokenização, POS, dependências. <span class="tag cit">citado</span></td>
        <td>links na coluna Trabalho</td>
      </tr>
      <tr>
        <td><a href="https://github.com/HAILab-PUCPR">HAILab-PUCPR</a> · <a href="http://www.nilc.icmc.usp.br/nilc/index.php">NILC</a> · <a href="https://www.linguateca.pt/">Linguateca</a>.</td>
        <td>—</td>
        <td>Instituições âncora do ecossistema PLN PT / saúde. <span class="tag cit">citado</span></td>
        <td>links na coluna Trabalho</td>
      </tr>
    </tbody>
  </table>

  <p class="foot">Fontes de busca: <a href="https://ieeexplore.ieee.org/">IEEE Xplore</a>, <a href="https://dl.acm.org/">ACM Digital Library</a>, <a href="https://aclanthology.org/">ACL Anthology</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a>, <a href="https://arxiv.org/">arXiv</a>, <a href="https://physionet.org/">PhysioNet</a>, <a href="https://paperswithcode.com/">Papers with Code</a>, <a href="https://huggingface.co/datasets">Hugging Face Datasets</a>, <a href="https://biocreative.bioinformatics.udel.edu/">BioCreative</a>, <a href="https://github.com/ajdavidl/Portuguese-NLP">Portuguese-NLP</a>. Actualizada em 29/12/2026 (§3c: surveys 2025–2026, neuro-simbólico, SLMs, normalização ontológica, benchmarks MCQ BR e <a href="https://arxiv.org/abs/2612.41323v1">eCREAM-medCorpus-v1.1</a>).</p>

</div>
