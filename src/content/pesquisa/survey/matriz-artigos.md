---
title: "Survey — matriz de artigos"
sidebarLabel: "Survey — matriz de artigos"
order: 3
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Fichas artigo a artigo · protocolo em <a href="/pesquisa/survey/protocolo">protocolo</a> · 20/11/2026</p>

  <div class="box">
    <p>Cada linha é um artigo <em>lido ou em leitura</em>. Âncoras já na <a href="/pesquisa/bibliografia">bibliografia</a> entram aqui quando o full text for fichado com limitações e trabalhos futuros dos autores. Novos DOIs → bibliografia no mesmo ciclo.</p>
  </div>

  <h2>Sementes (a fichar em profundidade)</h2>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Trabalho</th>
        <th>Ano</th>
        <th>Eixo</th>
        <th>Dataset / idioma</th>
        <th>Estado</th>
        <th>Gap residual (rascunho)</th>
        <th>Acesso</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>S01</td>
        <td>Oliveira et al. — SemClinBr</td>
        <td>2022</td>
        <td>Corpus / IE PT</td>
        <td>1000 notas PT-BR; 65 117 entidades; 11 263 relações</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Fecha entidades/relações pt-BR; não entrega KG operacional, longitudinal/temporal nem GraphRAG/LLM</td>
        <td><a href="https://doi.org/10.1186/s13326-022-00269-1">doi</a> · <a href="#s01">ficha</a></td>
      </tr>
      <tr>
        <td>S02</td>
        <td>Bedi et al. — eval LLMs saúde</td>
        <td>2024</td>
        <td>Avaliação</td>
        <td>Revisão 519 estudos (2022–2024)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Eval LLM saúde fragmentada; dados reais e incerteza raros</td>
        <td><a href="https://doi.org/10.1001/jama.2024.21700">doi</a> · <a href="#s02">ficha</a></td>
      </tr>
      <tr>
        <td>S03</td>
        <td>Amugongo et al. — RAG healthcare</td>
        <td>2025</td>
        <td>RAG</td>
        <td>Survey; datasets EN (~79%) / ZH</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>RAG clínico sem eval padronizada; GraphRAG/PT pouco cobertos</td>
        <td><a href="https://doi.org/10.1371/journal.pdig.0000877">doi</a> · <a href="#s03">ficha</a></td>
      </tr>
      <tr>
        <td>S04</td>
        <td>Cui et al. — TIMER</td>
        <td>2025</td>
        <td>Temporal / longitudinal</td>
        <td>EHR multi-visita EN; MedAlign / TIMER-Eval</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Fecha fatia temporal EN; não PT nem IE→KG/GraphRAG</td>
        <td><a href="https://doi.org/10.1038/s41746-025-01965-9">doi</a> · <a href="#s04">ficha</a></td>
      </tr>
      <tr>
        <td>S05</td>
        <td>Farber et al. — MedPT</td>
        <td>2026</td>
        <td>QA PT-BR</td>
        <td>384 095 Q&amp;A; ~57M tokens; &gt;3200 condições</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Fecha QA massivo PT-BR; não IE/KG/longitudinal</td>
        <td><a href="https://aclanthology.org/2026.lrec-1.190/">ACL</a> · <a href="#s05">ficha</a></td>
      </tr>
      <tr>
        <td>S06</td>
        <td>MedHopQA</td>
        <td>2026</td>
        <td>Multi-hop</td>
        <td>1000 Q&amp;A Wikipedia EN biomédica</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Multi-hop sem prontuário; processo de inferência mal medido</td>
        <td><a href="https://doi.org/10.1093/database/baag057">doi</a> · <a href="#s06">ficha</a></td>
      </tr>
      <tr>
        <td>S07</td>
        <td>Bosma et al. — DRAGON</td>
        <td>2025</td>
        <td>NLP clínico / benchmark</td>
        <td>NL; 28 tarefas; 28 824 relatórios</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>10/28 subpar; generalização PT/outras línguas aberta</td>
        <td><a href="https://doi.org/10.1038/s41746-025-01626-x">doi</a> · <a href="#s07">ficha</a></td>
      </tr>
      <tr>
        <td>S08</td>
        <td>Lima — OntoILPER</td>
        <td>2014/17</td>
        <td>IE + ontologia</td>
        <td>Notícias / biomedicina (EN)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Antepassado IE→ontologia; não é o teste do consultório PT actual</td>
        <td><a href="https://repositorio.ufpe.br/handle/123456789/12425">UFPE</a> · <a href="https://doi.org/10.1007/s10115-017-1108-3">doi</a> · <a href="#s08">ficha</a></td>
      </tr>
      <tr>
        <td>S09</td>
        <td>Gallego Donoso et al. — MultiClinAI</td>
        <td>2026</td>
        <td>NER / corpus multilíngue</td>
        <td>7 línguas (sem PT); &gt;738k menções</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>IE clínica multilíngue; PT-BR fora — contraste com SemClinBr</td>
        <td><a href="https://temu.bsc.es/MultiClinAI/">site</a> · <a href="https://aclanthology.org/2026.smm4h-1.49/">ACL</a> · <a href="#s09">ficha</a></td>
      </tr>
      <tr>
        <td>S10</td>
        <td>Arnoult et al. — LotusOrchid / MultiClinNER</td>
        <td>2026</td>
        <td>Sistema NER (participante)</td>
        <td>NL (+ multilíngue / sintético)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Baseline encoder clínico no shared task; não fecha PT-BR</td>
        <td><a href="https://github.com/cltl/MultiClinNER-2026">GitHub</a> · <a href="https://aclanthology.org/2026.smm4h-1.23/">ACL</a> · <a href="#s10">ficha</a></td>
      </tr>
      <tr>
        <td>S11</td>
        <td>Schneider et al. — BioBERTpt</td>
        <td>2020</td>
        <td>LM / NER PT</td>
        <td>SemClinBr (+ CLINpt); pré-treino notas BR + SciELO/PubMed</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Encoder NER flat de referência; não cobre nested, RE→KG nem GraphRAG</td>
        <td><a href="https://aclanthology.org/2020.clinicalnlp-1.7/">ACL</a> · <a href="https://github.com/HAILab-PUCPR/BioBERTpt">GitHub</a> · <a href="#s11">ficha</a></td>
      </tr>
      <tr>
        <td>S12</td>
        <td>Schneider et al. — NestedClinBr / BioNestedNER</td>
        <td>2025/26</td>
        <td>Corpus + método NER nested</td>
        <td>126 notas cardio PT-BR; 1045 nested + 133 discontinuous</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Fecha NER complexo pt-BR; não sobe a relações→KG nem GraphRAG</td>
        <td><a href="https://github.com/HAILab-PUCPR/NestedClinBr">corpus</a> · <a href="https://journals-sol.sbc.org.br/index.php/jbcs/article/view/5790">JBCS</a> · <a href="#s12">ficha</a></td>
      </tr>
      <tr>
        <td>S13</td>
        <td>Schneider et al. — CardioBERTpt</td>
        <td>2023</td>
        <td>LM especialidade</td>
        <td>157k notas cardio; TempClinBr / SemClinBr</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Especialização cardio; ainda NER flat, sem RE→KG</td>
        <td><a href="https://doi.org/10.1109/CBMS58004.2023.00247">doi</a> · <a href="https://github.com/HAILab-PUCPR/CardioBERTpt">GitHub</a> · <a href="#s13">ficha</a></td>
      </tr>
      <tr>
        <td>S14</td>
        <td>ClinicalBenchPT — HAILab</td>
        <td>2025–</td>
        <td>Benchmark multi-tarefa PT</td>
        <td>8 datasets / 5 tarefas</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Harness PT; não cobre GraphRAG nem longitudinal gold</td>
        <td><a href="https://github.com/HAILab-PUCPR/clinicalbenchpt">GitHub</a> · <a href="#s14">ficha</a></td>
      </tr>
      <tr>
        <td>S15</td>
        <td>Pinto et al. — MED-LLM-BR</td>
        <td>2024</td>
        <td>LLM clínico PT</td>
        <td>LLaMA/Mistral 7B + LoRA; geração clínica</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Baseline geração clínica BR; não é IE estruturada/KG</td>
        <td><a href="https://github.com/HAILab-PUCPR/MED-LLM-BR">GitHub</a> · <a href="#s15">ficha</a></td>
      </tr>
      <tr>
        <td>S16</td>
        <td>Lopes et al. — PortugueseClinicalNER</td>
        <td>2019</td>
        <td>NER clínico PT-EU</td>
        <td>281 casos neurologia (Sinapse)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Contraste europeu vs SemClinBr BR; pré-BERT</td>
        <td><a href="https://aclanthology.org/W19-5024/">ACL</a> · <a href="https://github.com/fabioacl/PortugueseClinicalNER">GitHub</a> · <a href="#s16">ficha</a></td>
      </tr>
      <tr>
        <td>S17</td>
        <td>Souza et al. — BERTimbau</td>
        <td>2020</td>
        <td>Encoder PT genérico</td>
        <td>BrWaC; STS/RTE/NER geral</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Baseline PT genérico; domínio clínico exige adaptação</td>
        <td><a href="https://github.com/neuralmind-ai/portuguese-bert">GitHub</a> · <a href="https://huggingface.co/neuralmind/bert-base-portuguese-cased">HF</a> · <a href="#s17">ficha</a></td>
      </tr>
      <tr>
        <td>S18</td>
        <td>REBEL-Portuguese</td>
        <td>2021→</td>
        <td>Relações (Wikipedia PT)</td>
        <td>~623k docs PT; triplos Wikidata</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Caminho IE→KG em PT; domínio não clínico</td>
        <td><a href="https://huggingface.co/datasets/ju-resplande/rebel-pt">HF</a> · <a href="#s18">ficha</a></td>
      </tr>
      <tr>
        <td>S19</td>
        <td>Edge et al. — GraphRAG</td>
        <td>2024/25</td>
        <td>GraphRAG (método)</td>
        <td>Corpora privados ~1M tokens (EN)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Âncora do método; domínio não clínico; custo de communities</td>
        <td><a href="https://arxiv.org/abs/2404.16130">arXiv</a> · <a href="#s19">ficha</a></td>
      </tr>
      <tr>
        <td>S20</td>
        <td>Wu et al. — MedGraphRAG</td>
        <td>2025</td>
        <td>GraphRAG clínico</td>
        <td>MIMIC-IV + MedC-K/UMLS; MultiMedQA</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>SOTA GraphRAG médico EN; PT e eval de construção de grafo fracos</td>
        <td><a href="https://aclanthology.org/2025.acl-long.1381/">ACL</a> · <a href="https://doi.org/10.18653/v1/2025.acl-long.1381">doi</a> · <a href="#s20">ficha</a></td>
      </tr>
      <tr>
        <td>S21</td>
        <td>Zhao et al. — MedRAG (KG-elicited)</td>
        <td>2025</td>
        <td>RAG + KG diagnóstico</td>
        <td>DDXPlus + CPDD (hospital)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>KG hierárquico + RAG para diagnóstico; não PT; não GraphRAG genérico</td>
        <td><a href="https://arxiv.org/abs/2502.04413">arXiv</a> · <a href="#s21">ficha</a></td>
      </tr>
      <tr>
        <td>S22</td>
        <td>Scoping review — eval RAG/GraphRAG saúde</td>
        <td>2026</td>
        <td>Avaliação</td>
        <td>157 estudos; 27 GraphRAG</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Eval offline dominante; construção de grafo pouco medida</td>
        <td><a href="https://doi.org/10.2196/90046">doi</a> · <a href="#s22">ficha</a></td>
      </tr>
      <tr>
        <td>S23</td>
        <td>MediGRAF — Hybrid Graph RAG EHR</td>
        <td>2026</td>
        <td>GraphRAG híbrido EHR</td>
        <td>MIMIC-IV (10 pacientes)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Híbrido Cypher+vector; escala n=10; EN</td>
        <td><a href="https://arxiv.org/abs/2602.00009">arXiv</a> · <a href="#s23">ficha</a></td>
      </tr>
      <tr>
        <td>S24</td>
        <td>Liu et al. — KG-RAG triage portal</td>
        <td>2025</td>
        <td>KG-RAG clínico</td>
        <td>1020 mensagens portal (VUMC)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>KG de protocolo de triage; não IE de prontuário PT</td>
        <td><a href="https://doi.org/10.1093/jamia/ocaf059">doi</a> · <a href="#s24">ficha</a></td>
      </tr>
      <tr>
        <td>S25</td>
        <td>Survey — Unifying LLMs and KGs (BioMedKLM)</td>
        <td>2025</td>
        <td>Survey LLM+KG</td>
        <td>Literatura biomédica/saúde</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Mapa LLM↔KG; PT e GraphRAG clínico operacional pouco cobertos</td>
        <td><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12995553/">PMC</a> · <a href="#s25">ficha</a></td>
      </tr>
      <tr>
        <td>S26</td>
        <td>GraphRAG-ADR</td>
        <td>2026</td>
        <td>GraphRAG + extracção ADR</td>
        <td>PsyTAR; MedDRA/SIDER/CADEC</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>GraphRAG para IE de narrativas (EN); não PT nem construção longitudinal</td>
        <td><a href="https://doi.org/10.1186/s13040-026-00597-3">doi</a> · <a href="#s26">ficha</a></td>
      </tr>
      <tr>
        <td>S27</td>
        <td>Sesen et al. — RAG vs GraphRAG CDS (CKD)</td>
        <td>2026</td>
        <td>Eval GraphRAG clínico</td>
        <td>Guidelines CKD; 70 casos sintéticos</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>GraphRAG ↑ especificidade, não correctness vs RAG; EN</td>
        <td><a href="https://doi.org/10.1136/bmjdh-2026-000041">doi</a> · <a href="#s27">ficha</a></td>
      </tr>
      <tr>
        <td>S28</td>
        <td>MedKGent — KG médico temporal</td>
        <td>2025/26</td>
        <td>Construção IE→KG (literatura)</td>
        <td>~10M abstracts PubMed; 2,97M triplos</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Maior KG LLM médico temporal; fonte literatura, não prontuário PT</td>
        <td><a href="https://doi.org/10.1038/s41746-026-03058-7">doi</a> · <a href="https://arxiv.org/abs/2508.12393">arXiv</a> · <a href="#s28">ficha</a></td>
      </tr>
      <tr>
        <td>S29</td>
        <td>AMG-RAG</td>
        <td>2025</td>
        <td>Graph-RAG agentic QA</td>
        <td>MEDQA / MEDMCQA</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Construção+update automático de KG médico; benchmarks QA EN</td>
        <td><a href="https://arxiv.org/abs/2502.13010">arXiv</a> · <a href="#s29">ficha</a></td>
      </tr>
      <tr>
        <td>S30</td>
        <td>MED-COPILOT</td>
        <td>2026</td>
        <td>GraphRAG + casos similares</td>
        <td>WHO/NICE KG; 36k casos MIMIC/Synthea</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>GraphRAG de guidelines + analogia de pacientes; EN</td>
        <td><a href="https://arxiv.org/abs/2603.00460">arXiv</a> · <a href="#s30">ficha</a></td>
      </tr>
      <tr>
        <td>S31</td>
        <td>medIKAL</td>
        <td>2024</td>
        <td>LLM+KG diagnóstico EMR</td>
        <td>EMR chinês open-source</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>KG assiste LLM em diagnóstico; não PT; não GraphRAG genérico</td>
        <td><a href="https://arxiv.org/abs/2406.14326">arXiv</a> · <a href="#s31">ficha</a></td>
      </tr>
      <tr>
        <td>S32</td>
        <td>Trust the Edge — audit KG causal clínico</td>
        <td>2026</td>
        <td>Eval construção de grafo</td>
        <td>328 839 altas MIMIC-IV; SemMedDB</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Mostra que sinais de validação de KG text-mined são fracos — agenda de eval</td>
        <td><a href="https://arxiv.org/abs/2610.24390">arXiv</a> · <a href="#s32">ficha</a></td>
      </tr>
      <tr>
        <td>S33</td>
        <td>BEACON-SP — GraphRAG ontológico</td>
        <td>2026</td>
        <td>GraphRAG + ontologia clínica</td>
        <td>100 pacientes; 1 500 queries</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Ontology-grounded GraphRAG (suicídio); EN; nicho</td>
        <td><a href="https://arxiv.org/abs/2610.09026">arXiv</a> · <a href="#s33">ficha</a></td>
      </tr>
      <tr>
        <td>S34</td>
        <td>CUICurate — GraphRAG UMLS</td>
        <td>2026</td>
        <td>GraphRAG para concept sets</td>
        <td>UMLS KG; 5 conceitos; MIMIC-III</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Grafo UMLS→curadoria de CUI sets; não IE de prontuário PT</td>
        <td><a href="https://arxiv.org/abs/2602.17949">arXiv</a> · <a href="#s34">ficha</a></td>
      </tr>
      <tr>
        <td>S35</td>
        <td>ClinicalBr — benchmark clínico PT-BR</td>
        <td>2026</td>
        <td>Benchmark LLM clínico</td>
        <td>2 892 casos SciELO; PT∥EN</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Gap PT↔EN task-dependent; sem GraphRAG/IE→KG</td>
        <td><a href="https://arxiv.org/abs/2606.07853">arXiv</a> · <a href="#s35">ficha</a></td>
      </tr>
      <tr>
        <td>S36</td>
        <td>LusoClin — notas sintéticas PT-EU</td>
        <td>2026</td>
        <td>Corpus sintético + IR</td>
        <td>Notas sintéticas PT-EU; entidades BERT</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Fecha IR clínico PT-EU sintético; não gold KG</td>
        <td><a href="https://arxiv.org/abs/2611.23454">arXiv</a> · <a href="#s36">ficha</a></td>
      </tr>
      <tr>
        <td>S37</td>
        <td>Abonizio et al. — guidelines SUS / HealthBench-BR</td>
        <td>2026</td>
        <td>LLM + protocolos BR</td>
        <td>178 PCDT; HealthBench-BR; PCDT-QA</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Injecção de guidelines SUS em LLM; não GraphRAG sobre IE</td>
        <td><a href="https://arxiv.org/abs/2605.01077">arXiv</a> · <a href="#s37">ficha</a></td>
      </tr>
      <tr>
        <td>S38</td>
        <td>Almeida et al. — NER clínico PT benchmark</td>
        <td>2026</td>
        <td>Benchmark NER PT</td>
        <td>SemClinBr + dataset mama privado</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>mmBERT F1 0,76 em SemClinBr; para no NER flat</td>
        <td><a href="https://arxiv.org/abs/2603.26510">arXiv</a> · <a href="#s38">ficha</a></td>
      </tr>
      <tr>
        <td>S39</td>
        <td>Das et al. — Clinical KG via multi-LLM RAG</td>
        <td>2026</td>
        <td>IE→KG clínico</td>
        <td>Cohortes PDAC/BRCA (oncologia)</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Pipeline IE→RDF/OWL com eval multi-LLM; EN; não PT</td>
        <td><a href="https://arxiv.org/abs/2601.01844">arXiv</a> · <a href="#s39">ficha</a></td>
      </tr>
      <tr>
        <td>S40</td>
        <td>ANCHOR-RE</td>
        <td>2026</td>
        <td>RE biomédica agentic</td>
        <td>SemRepGS, DDI, ChemProt</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>RE fiável sem fine-tune; literatura, não prontuário PT</td>
        <td><a href="https://arxiv.org/abs/2608.03154">arXiv</a> · <a href="#s40">ficha</a></td>
      </tr>
      <tr>
        <td>S41</td>
        <td>RELATE — RE + ontologia</td>
        <td>2025</td>
        <td>RE→predicado ontológico</td>
        <td>ChemProt; Biolink</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Mapeia relações LLM a predicados standard; abstracts EN</td>
        <td><a href="https://arxiv.org/abs/2509.19057">arXiv</a> · <a href="#s41">ficha</a></td>
      </tr>
      <tr>
        <td>S42</td>
        <td>Aidynkyzy et al. — RE clínico bilingue</td>
        <td>2026</td>
        <td>RE clínico cross-lingual</td>
        <td>i2b2/VA paralelo EN–TR</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>RE fora do EN; não PT; não sobe a KG operacional</td>
        <td><a href="https://arxiv.org/abs/2601.09367">arXiv</a> · <a href="#s42">ficha</a></td>
      </tr>
      <tr>
        <td>S43</td>
        <td>BRATECA</td>
        <td>2022</td>
        <td>Corpus EHR pt-BR (escala)</td>
        <td>&gt;70k admissões; &gt;2,5M notas</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Escala MIMIC-like BR; sem gold IE/KG</td>
        <td><a href="https://doi.org/10.13026/ay8n-qf21">doi</a> · <a href="#s43">ficha</a></td>
      </tr>
      <tr>
        <td>S44</td>
        <td>Narrativas→ontologia (PROPOR)</td>
        <td>2026</td>
        <td>Ontologia leve pt-BR</td>
        <td>Derivada de anotações de corpus</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Fecha schema ontológico leve; não GraphRAG/eval</td>
        <td><a href="https://aclanthology.org/2026.propor-2.20/">ACL</a> · <a href="#s44">ficha</a></td>
      </tr>
      <tr>
        <td>S45</td>
        <td>Corpus anafilaxia pt-BR</td>
        <td>2026</td>
        <td>Classificação documental</td>
        <td>969 notas; ~5% positivos</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Tarefa estreita; inclui fatia SemClinBr</td>
        <td><a href="https://aclanthology.org/2026.propor-2.15/">ACL</a> · <a href="#s45">ficha</a></td>
      </tr>
      <tr>
        <td>S46</td>
        <td>NormaTex-MapSNOMED</td>
        <td>2026</td>
        <td>Normalização→SNOMED</td>
        <td>Narrativas clínicas PT-BR</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Elo terminológico; não RE→KG</td>
        <td><a href="https://aclanthology.org/2026.propor-1.115/">ACL</a> · <a href="#s46">ficha</a></td>
      </tr>
      <tr>
        <td>S47</td>
        <td>DATASUS RTS → KG RDF</td>
        <td>2026</td>
        <td>KG terminológico BR</td>
        <td>~1,4M triplos</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>KG de terminologia DATASUS, não IE de notas</td>
        <td><a href="https://aclanthology.org/2026.propor-1.90/">ACL</a> · <a href="#s47">ficha</a></td>
      </tr>
      <tr>
        <td>S48</td>
        <td>Baptista &amp; Garcia — GraphRAG EHR (BRACIS)</td>
        <td>2025</td>
        <td>GraphRAG sobre FHIR</td>
        <td>Dados sintéticos FHIR; 5 LLMs</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>GraphRAG EHR no Brasil; sintético/EN schema FHIR</td>
        <td><a href="https://sol.sbc.org.br/index.php/bracis/article/view/40804">BRACIS</a> · <a href="#s48">ficha</a></td>
      </tr>
      <tr>
        <td>S49</td>
        <td>KARE — KG community retrieval</td>
        <td>2024/25</td>
        <td>KG + reasoning clínico</td>
        <td>KG multi-fonte + communities</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Communities GraphRAG para predição clínica EN</td>
        <td><a href="https://arxiv.org/abs/2410.04585">arXiv</a> · <a href="#s49">ficha</a></td>
      </tr>
      <tr>
        <td>S50</td>
        <td>CausalRAG</td>
        <td>2025</td>
        <td>RAG + grafo causal</td>
        <td>Benchmarks knowledge-intensive</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Grafo causal no retrieve; não IE pt-BR</td>
        <td><a href="https://arxiv.org/abs/2503.19878">arXiv</a> · <a href="#s50">ficha</a></td>
      </tr>
      <tr>
        <td>S51</td>
        <td>Causal-Audit</td>
        <td>2026</td>
        <td>Raciocínio causal auditável</td>
        <td>QA de intervenção context-free</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>Paths causais explícitos — agenda G3</td>
        <td><a href="https://arxiv.org/abs/2607.15281">arXiv</a> · <a href="#s51">ficha</a></td>
      </tr>
      <tr>
        <td>S52</td>
        <td>KAT-GNN — temporal EHR + KG</td>
        <td>2025</td>
        <td>GNN temporal + ontologia</td>
        <td>CGRD + MIMIC-III/IV</td>
        <td><span class="tag cit">ficha completa</span></td>
        <td>SNOMED + temporalidade em EHR; não PT</td>
        <td><a href="https://arxiv.org/abs/2511.01249">arXiv</a> · <a href="#s52">ficha</a></td>
      </tr>

    </tbody>
  </table>

  <p>S01–S52 (28/11/2026; snowball r1). Gaps em <a href="/pesquisa/survey/gaps_residuais">G1–G4</a> · <a href="/pesquisa/survey/sintese">síntese</a>.</p>

  <h2 id="s01">Ficha S01 — SemClinBr</h2>
  <p class="cite"><strong>Oliveira et al.</strong> — <a href="https://doi.org/10.1186/s13326-022-00269-1">Journal of Biomedical Semantics, 2022</a> · <a href="https://github.com/HAILab-PUCPR/SemClinBr">GitHub</a> · já em <a href="/pesquisa/bibliografia">bibliografia</a> §4.</p>
  <ul>
    <li><strong>Problema.</strong> Ausência de corpus clínico multipropósito anotado semanticamente em português brasileiro (pt-BR) para desenvolver e avaliar algoritmos de PLN sobre EHR — a maioria dos recursos está em inglês.</li>
    <li><strong>Método.</strong> Construção de corpus anotado (recurso) para IE clínica: esquema fino baseado em tipos semânticos <a href="https://www.nlm.nih.gov/research/umls/">UMLS</a>, anotação dupla + adjudicação, ferramenta web com sugestões UMLS; relações <code>associated_with</code> e <code>negation_of</code>. Não é KG/RAG/LLM — é infraestrutura para NER, negação e extracção de relações.</li>
    <li><strong>Dataset / idioma.</strong> 1000 notas clínicas reais, multi-instituição e multi-especialidade (cardio 260, nefro 157, orto 126, «not defined» 122, …); tipos: ambulatorial (506), enfermagem (232), admissão (148), alta (126). 148 033 tokens; abstract: 65 117 entidades / resultados: 65 129 entidades e 11 263 relações; 100 STY UMLS + Negation/Abbreviation; 2 RTY (<code>associated_with</code>, <code>negation_of</code>); gold 613 / silver 387 (IAA ≥ 0,67); anotação 100% dupla + adjudicação (14 meses; 13 pessoas). Idioma: pt-BR. Acesso sob pedido.</li>
    <li><strong>Métrica + resultado.</strong> IAA conceitos: strict 0,708 / lenient 0,834 / flexible 0,774 / relaxed 0,921; relações ~0,86. Extrínseco: negação F1 92,63 (cue); NER CRF F1 até 0,84 (Pharmacologic Substance); <a href="https://aclanthology.org/2020.clinicalnlp-1.7/">BioBERTpt</a> +7,4 F1 vs CRF. Full text lido (PMC9080187, 29/11/2026).</li>
    <li><strong>Limitações (autores).</strong> Guidelines evoluíram ao longo da anotação → inconsistências sem homogenização sistemática; assistente de anotação propagou erros; spans e granularidade UMLS (Finding vs Sign/Symptom) são o maior atrito; relações deliberadamente simplificadas; falta expandir para temporalidade; falta medir correlação IAA×desempenho por STY noutros tarefas; efeito da homogenização no ML ainda por estudar.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> SemClinBr fecha o recurso de entidades/relações em pt-BR clínico, mas não entrega grafo de conhecimento operacional, raciocínio longitudinal/temporal, nem avaliação GraphRAG/LLM sobre a estrutura — fica como base de IE, não como método de consulta/raciocínio.</li>
  </ul>


  <h2 id="s02">Ficha S02 — Bedi et al. (eval LLMs saúde)</h2>
  <p class="cite"><strong>Bedi et al.</strong> — <a href="https://doi.org/10.1001/jama.2024.21700">JAMA, 2024</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11480901/">PMC</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Avaliações de LLMs em saúde não identificam bem onde os modelos são úteis: falta uniformidade, dados reais e dimensões além da acurácia.</li>
    <li><strong>Método.</strong> Revisão sistemática (PubMed + Web of Science, jan/2022–fev/2024) de estudos que avaliam ≥1 LLM em saúde; categorização por tipo de dados, tarefa clínica, tarefa NLP/NLU, dimensão de eval e especialidade.</li>
    <li><strong>Dataset / idioma.</strong> 519 estudos incluídos; não é corpus — inventário da literatura. Predomínio EN implícito nas fontes revistas.</li>
    <li><strong>Métrica + resultado.</strong> Só 5% usam dados reais de cuidados; 44,5% examinam conhecimento médico (exames); QA 84,2% das tarefas NLP; acurácia em 95,4%; fairness/bias/toxicity 15,8%; calibração/incerteza 1,2%.</li>
    <li><strong>Limitações (autores).</strong> Eval fragmentada e insuficiente; tarefas administrativas e sumarização subestudadas; especialidades mal cobertas; pedem métricas padronizadas, dados clínicos e relato de modos de falha.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mapa do que a literatura <em>não</em> avalia (incerteza, dados reais, tarefas estruturadas) — não resolve IE→grafo nem GraphRAG em PT; serve de cautela metodológica.</li>
  </ul>

  <h2 id="s03">Ficha S03 — Amugongo et al. (RAG healthcare)</h2>
  <p class="cite"><strong>Amugongo et al.</strong> — <a href="https://doi.org/10.1371/journal.pdig.0000877">PLOS Digital Health, 2025</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs em saúde alucinam e envelhecem; falta síntese sistemática de datasets, métodos RAG e frameworks de avaliação no domínio clínico.</li>
    <li><strong>Método.</strong> Survey de abordagens RAG (retrieval → augmentation → generation) em healthcare; inventário de datasets, técnicas e avaliações.</li>
    <li><strong>Dataset / idioma.</strong> Literatura revista: ~78,9% datasets em inglês; chinês também presente; modelos proprietários (GPT-3.5/4) dominam.</li>
    <li><strong>Métrica + resultado.</strong> Não há métrica única — constata heterogeneidade de eval; benchmarks (BioASQ, MedQA, MIRAGE, etc.) cobrem sobretudo QA exam-style, pouco o fluxo clínico real.</li>
    <li><strong>Limitações (autores).</strong> Eval pouco padronizada; dependência de avaliação humana; privacidade no retrieval; janela de contexto insuficiente para longitudinal; falta métricas contextuais standard para RAG clínico.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Abre a prateleira RAG clínico mas quase sem PT e sem GraphRAG estruturado sobre IE clínica — espaço para método + eval em português.</li>
  </ul>

  <h2 id="s04">Ficha S04 — Cui et al. (TIMER)</h2>
  <p class="cite"><strong>Cui et al.</strong> — <a href="https://doi.org/10.1038/s41746-025-01965-9">npj Digital Medicine, 2025</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs falham a raciocinar sobre timelines longitudinais de EHR; instruction tuning clínico clássico é single-visit / com viés de recência.</li>
    <li><strong>Método.</strong> TIMER: instruction tuning time-aware com pares instrução–resposta ancorados em timestamps de EHR multi-visita; avaliação MedAlign + TIMER-Eval.</li>
    <li><strong>Dataset / idioma.</strong> EHR longitudinal (EN); comparação com MedInstruct e LLMs médicos (Meditron, MedAlpaca, etc.).</li>
    <li><strong>Métrica + resultado.</strong> +6,6% completeness vs instruction médico convencional em benchmarks curados por clínicos; até +6,5% em raciocínio temporal com treino distribution-matched; ganhos em boundary adherence, trend detection e precisão cronológica.</li>
    <li><strong>Limitações (autores).</strong> Parte da eval usa instruções geradas por modelo (screening clínico parcial); enviesamentos de distribuição temporal; não generaliza automaticamente a outras línguas/domínios.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Temporalidade longitudinal <em>já tem</em> método forte em EN — não é lacuna vazia; em PT-BR + ligação a grafo/IE estruturada continua aberta.</li>
  </ul>

  <h2 id="s05">Ficha S05 — Farber et al. (MedPT)</h2>
  <p class="cite"><strong>Farber et al.</strong> — <a href="https://aclanthology.org/2026.lrec-1.190/">LREC 2026</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs de saúde concentrados em línguas de alto recurso; tradução não captura nuances clínicas/culturais do português brasileiro.</li>
    <li><strong>Método.</strong> Corpus massivo de interações paciente–médico reais + curadoria híbrida; anotações LLM de intenção (7 tipos); validação via classificação de especialidade.</li>
    <li><strong>Dataset / idioma.</strong> MedPT: 384 095 pares Q&amp;A; &gt;3 200 condições; ~57M tokens; pt-BR; público no Hugging Face.</li>
    <li><strong>Métrica + resultado.</strong> Fine-tune 1,7B → F1 94% em classificação de 20 especialidades; erros reflectem ambiguidades clínicas reais (comorbidades), não ruído aleatório.</li>
    <li><strong>Limitações (autores / leitura).</strong> Foco em QA conversacional; não fornece gold de IE, temporalidade nem multi-hop sobre prontuário.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Fecha «não há QA médico massivo em PT-BR»; usar como baseline/recurso, não como tese — falta IE/KG/longitudinal.</li>
  </ul>

  <h2 id="s06">Ficha S06 — MedHopQA</h2>
  <p class="cite"><strong>MedHopQA</strong> — <a href="https://doi.org/10.1093/database/baag057">Database, 2026</a> · shared task <a href="https://www.ncbi.nlm.nih.gov/research/bionlp/medhopqa">BioCreative&nbsp;IX</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Benchmarks biomédicos de QA saturam / contaminam e medem mal multi-hop; MCQ permite eliminar opções sem inferir.</li>
    <li><strong>Método.</strong> Benchmark doença-cêntrico: cada pergunta exige integrar <em>dois</em> artigos Wikipedia; resposta aberta; eval com sinónimos ontológicos (MONDO, NCBI Gene, Taxonomy); teste embutido em 10k no CodaBench.</li>
    <li><strong>Dataset / idioma.</strong> 1000 pares Q&amp;A curados; Wikipedia biomédica EN.</li>
    <li><strong>Métrica + resultado.</strong> Zero-shot frontier: acurácia 66,3%–83,4% (GPT-4o…GPT-5.1); variação forte por tipo de resposta.</li>
    <li><strong>Limitações (autores).</strong> Só Wikipedia EN; métrica principal não avalia bem o raciocínio intermediário; actualização periódica necessária.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Multi-hop com evidências rastreáveis é candidato a método; domínio não é prontuário PT — transferir com cautela.</li>
  </ul>

  <h2 id="s07">Ficha S07 — Bosma et al. (DRAGON)</h2>
  <p class="cite"><strong>Bosma et al.</strong> — <a href="https://doi.org/10.1038/s41746-025-01626-x">npj Digital Medicine, 2025</a> · <a href="https://dragon.grand-challenge.org/">DRAGON</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Falta benchmark clínico multi-tarefa/multi-centro para NLP em relatórios (além de EN) com leaderboard transparente.</li>
    <li><strong>Método.</strong> Grand challenge: 28 tarefas (classificação, regressão, NER) sobre relatórios anotados; pré-treino de domínio vs genérico.</li>
    <li><strong>Dataset / idioma.</strong> 28 824 relatórios de cinco centros holandeses; holandês.</li>
    <li><strong>Métrica + resultado.</strong> Score geral sobe com pré-treino de domínio (0,770 vs 0,734); forte em 18/28; <strong>subpar em 10/28</strong>.</li>
    <li><strong>Limitações (autores).</strong> Recorte holandês; foco em curadoria automática de datasets, não geração livre; 10 tarefas marcadas como ainda a precisar de inovação.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Generalização a PT-BR/outras línguas e instituições continua aberta — DRAGON não «resolveu» NLP clínico universal.</li>
  </ul>

  <h2 id="s08">Ficha S08 — Lima (OntoILPER)</h2>
  <p class="cite"><strong>Lima</strong> — tese <a href="https://repositorio.ufpe.br/handle/123456789/12425">UFPE, 2014</a> · artigo <a href="https://doi.org/10.1007/s10115-017-1108-3">KAIS, 2017</a>.</p>
  <ul>
    <li><strong>Problema.</strong> IE supervisada proposicional perde estrutura relacional; regras manuais não escalam; falta integrar ontologia + aprendizagem simbólica para NER/RE.</li>
    <li><strong>Método.</strong> OntoILPER: ILP induz regras Horn a partir de grafo de frase (léxico/sintaxe/semântica) + ontologia de domínio; popula a ontologia com instâncias.</li>
    <li><strong>Dataset / idioma.</strong> Corpora standard de notícias e biomedicina (ex.: TREC; PPI); inglês nos experimentos principais.</li>
    <li><strong>Métrica + resultado.</strong> Competitivo em NER; supera vários baselines em RE nos corpora reportados (tese/artigo).</li>
    <li><strong>Limitações (autores / contexto).</strong> Pipeline NLP profundo custoso; domínio e língua dos benchmarks clássicos; não é EHR pt-BR contemporâneo.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Antepassado metodológico IE→ontologia/KG; o teste do consultório actual (PT, LLM/GraphRAG) não está fechado por OntoILPER.</li>
  </ul>

  <h2 id="s09">Ficha S09 — MultiClinAI</h2>
  <p class="cite"><strong>Gallego Donoso et al.</strong> — <a href="https://aclanthology.org/2026.smm4h-1.49/">SMM4H-HeaRD@ACL 2026</a> · <a href="https://temu.bsc.es/MultiClinAI/">site</a> · <a href="https://doi.org/10.5281/zenodo.18508037">Zenodo</a>.</p>
  <ul>
    <li><strong>Problema.</strong> NER clínico multilíngue comparável e construção automática de corpora via projecção de anotações.</li>
    <li><strong>Método.</strong> Shared task: MultiClinNER (DISEASE/SYMPTOM/PROCEDURE) + MultiClinCorpus (projecção a partir de gold ES); bases DisTEMIST, SympTEMIST, MedProcNER, CardioCCC.</li>
    <li><strong>Dataset / idioma.</strong> cs, en, es, nl, it, ro, sv — <strong>sem português</strong>; &gt;738 k menções revistas; 21 equipas / 531 runs.</li>
    <li><strong>Métrica + resultado.</strong> Top runs próximos da qualidade de anotação humana (overview do task).</li>
    <li><strong>Limitações (autores / leitura).</strong> PT-BR fora do conjunto; transferência cross-lingual para PT não está resolvida pelo benchmark.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Âncora cross-lingual de IE clínica; confrontar com SemClinBr — não substitui recurso PT-BR.</li>
  </ul>

  <h2 id="s10">Ficha S10 — LotusOrchid / MultiClinNER</h2>
  <p class="cite"><strong>Arnoult, Chen &amp; Vossen</strong> — <a href="https://aclanthology.org/2026.smm4h-1.23/">SMM4H-HeaRD 2026</a> · <a href="https://github.com/cltl/MultiClinNER-2026">código</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Qual encoder (genérico vs médico; mono NL vs multilíngue) e que anotações auxiliares ajudam no NER clínico do MultiClinAI.</li>
    <li><strong>Método.</strong> Token classification com encoders pré-treinados; ablações de domínio/língua; aumento com dados de outras línguas e anotações sintéticas.</li>
    <li><strong>Dataset / idioma.</strong> Subtarefa NER MultiClinAI com foco holandês (+ treino multilíngue).</li>
    <li><strong>Métrica + resultado.</strong> Comparação sistemática genérico vs médico e mono vs multi (detalhe numérico no paper/repo); modelos em HF (XLM-R / MedRoBERTa.nl).</li>
    <li><strong>Limitações (autores / leitura).</strong> Participante de shared task — não generaliza sozinho a PT-BR nem a relações/KG.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Pipeline reproduzível de encoder clínico; baseline de método, não contributo de língua portuguesa.</li>
  </ul>

  <h2 id="s11">Ficha S11 — BioBERTpt</h2>
  <p class="cite"><strong>Schneider et al.</strong> — <a href="https://aclanthology.org/2020.clinicalnlp-1.7/">ClinicalNLP@EMNLP 2020</a> · <a href="https://doi.org/10.18653/v1/2020.clinicalnlp-1.7">doi</a> · <a href="https://github.com/HAILab-PUCPR/BioBERTpt">GitHub</a> · já em <a href="/pesquisa/bibliografia">bibliografia</a> §4.</p>
  <ul>
    <li><strong>Problema.</strong> Poucos modelos contextuais (BERT) para PLN clínico em línguas de baixo recurso — em particular português; NER clínico pt-BR ainda dependia de CRF/embeddings clássicos, sem encoder BERT de domínio clínico/biomédico.</li>
    <li><strong>Método.</strong> LM de domínio + NER: fine-tune de <a href="https://github.com/google-research/bert">BERT multilingual</a> em notas clínicas BR (clin), abstracts biomédicos PT SciELO/PubMed (bio), ou ambos (all) → BioBERTpt; depois token classification (NER) em SemClinBr e CLINpt. Não é KG/RAG — é encoder clínico PT de referência para IE.</li>
    <li><strong>Dataset / idioma.</strong> Pré-treino: ~2,1M notas clínicas BR (3,8M frases / 27,7M palavras) + abstracts SciELO/PubMed PT (~16,4M palavras). Eval NER: <a href="https://doi.org/10.1186/s13326-022-00269-1">SemClinBr</a> (1000 notas; 13 grupos UMLS) e CLINpt (281 casos neurologia PT-EU, <a href="https://aclanthology.org/W19-5024/">Lopes et al.</a>). Idioma: pt-BR (treino clínico) + PT clínico europeu no CLINpt.</li>
    <li><strong>Métrica + resultado.</strong> Micro P/R/F1. SemClinBr: BioBERTpt(all) F1 0,604 vs melhor out-of-domain ~0,588; melhor em 11/13 entidades; vs CRF: Disorder 0,79 / Procedure 0,70 / Drug 0,91. CLINpt: BioBERTpt(clin) F1 0,926 (SOTA no paper) vs BiLSTM-CRF 0,749. Ganhos clin/bio vs <a href="https://github.com/neuralmind-ai/portuguese-bert">BERTimbau</a> e BERT multi com significância Wilcoxon em vários pares.</li>
    <li><strong>Limitações (autores).</strong> Entidades raras/desbalanceadas ficam fracas (ex.: Laboratory F1 máx. 0,453); granularidade e vocabulário inter-institucional atritam; BERTimbau genérico sofre catastrophic forgetting no fine-tune clínico; CLINpt não representa bem notas de EHR. Futuro declarado: transformers maiores e outras tarefas (negação, sumarização, desidentificação) — não relações→KG, nested NER nem longitudinal.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> BioBERTpt fixa o encoder NER clínico pt-BR de referência sobre SemClinBr, mas para no span flat — não cobre nested/discontinuous, extracção de relações→KG, nem consulta/raciocínio GraphRAG sobre a estrutura.</li>
  </ul>

  <h2 id="s12">Ficha S12 — NestedClinBr / BioNestedNER</h2>
  <p class="cite"><strong>Schneider et al.</strong> — <a href="https://journals-sol.sbc.org.br/index.php/jbcs/article/view/5790">Journal of the Brazilian Computer Society</a> · corpus <a href="https://github.com/HAILab-PUCPR/NestedClinBr">NestedClinBr</a> · código <a href="https://github.com/HAILab-PUCPR/BioNestedNER">BioNestedNER</a> · <a href="https://huggingface.co/datasets/pucpr-br/nestedclinbr">HF</a> · já em <a href="/pesquisa/bibliografia">bibliografia</a> §4.</p>
  <ul>
    <li><strong>Problema.</strong> NER tradicional assume entidades contínuas e não sobrepostas; em texto clínico/biomédico há nested, discontinuous e multi-type, e em pt-BR faltava recurso + método para essa complexidade (SemClinBr/BioBERTpt ficam no flat).</li>
    <li><strong>Método.</strong> IE / NER complexo (híbrido): fase 1 — Transformer encoder em formulação MRC/QA-NER (query = tipo de entidade); fase 2 — CRF multi-rótulo para nested/multi-type; variante para discontinuous. Entrega também o corpus NestedClinBr. Não é KG/RAG/LLM generativo — é extracção estruturada de menções complexas.</li>
    <li><strong>Dataset / idioma.</strong> NestedClinBr (novo): 126 notas cardio pt-BR (de TempClinBr); 2 966 frases / 22 464 tokens; 4 167 entidades (Problem/Treatment/Test/Anatomy); 1 045 nested + 133 discontinuous; IAA F1 94,08%; split 100/26. Também eval em SemClinBr (multi-type) e, na tese, GENIA / RareDisease (EN).</li>
    <li><strong>Métrica + resultado.</strong> Micro F1. NestedClinBr: 0,863 (+2,1% vs 2.º); SemClinBr (multi-type): 0,782 (+11,5% vs 2.º). Na tese: SOTA micro F1 em 6/9 experiências (PT + EN).</li>
    <li><strong>Limitações (autores).</strong> NestedClinBr é pequeno e só cardio; treino QA-NER escala com o número de tipos (cada frase × t); nested/discontinuous do mesmo tipo limitados a ~2 níveis; CRF sozinho não cobre discontinuous bem; desbalanceamento entre classes só parcialmente mitigado.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Fecha o gap estrutural de menções complexas em pt-BR clínico, mas continua no nível entidade — não constrói grafo de relações operacional nem avalia consulta GraphRAG/LLM sobre a estrutura.</li>
  </ul>


  <h2 id="s13">Ficha S13 — CardioBERTpt</h2>
  <p class="cite"><strong>Schneider et al.</strong> — <a href="https://doi.org/10.1109/CBMS58004.2023.00247">CBMS 2023</a> · <a href="https://github.com/HAILab-PUCPR/CardioBERTpt">GitHub</a> · <a href="https://huggingface.co/pucpr-br/cardiobertpt">HF</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Modelos clínicos PT (ex.: BioBERTpt) não são representativos de todas as especialidades; cardio tem vocabulário próprio.</li>
    <li><strong>Método.</strong> Continual pre-training de checkpoints BERTimbau / mBERT / BioBERTpt em notas de ambulatório cardio; fine-tune NER.</li>
    <li><strong>Dataset / idioma.</strong> 157 929 narrativas cardio (~61M tokens); eval TempClinBr (126 notas) e SemClinBr; pt-BR.</li>
    <li><strong>Métrica + resultado.</strong> +5,5% F1 em TempClinBr (todas entidades) e +1,7% em SemClinBr (Disorder) vs melhores baselines reportados.</li>
    <li><strong>Limitações (autores / leitura).</strong> Especialidade única no pré-treino; tarefa de eval ainda é NER flat.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Especialização de domínio útil como baseline; não sobe a RE→KG nem GraphRAG.</li>
  </ul>

  <h2 id="s14">Ficha S14 — ClinicalBenchPT</h2>
  <p class="cite"><strong>HAILab-PUCPR</strong> — <a href="https://github.com/HAILab-PUCPR/clinicalbenchpt">clinicalbenchpt</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Recursos PT clínicos estão dispersos; falta harness unificado para comparar modelos em várias tarefas.</li>
    <li><strong>Método.</strong> Toolkit de preprocessamento + metadados Croissant; scripts para splits reproduzíveis (dados originais manuais por licença).</li>
    <li><strong>Dataset / idioma.</strong> 8 datasets × 5 tarefas: QA (ABCFarma, Amazon Diseases, WikiDoc PT), MC (DrBodeBench), classificação (fall risk), sumarização (MultiClinSum PT), NER (SemClinBr, ClinPT); português.</li>
    <li><strong>Métrica + resultado.</strong> Recurso/infra — leaderboard depende dos modelos corridos pelo utilizador; não publica um único SOTA no README.</li>
    <li><strong>Limitações.</strong> Não descarrega dados automaticamente; cobertura ≠ gold longitudinal nem GraphRAG; qualidade heterogénea entre fontes.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Banco de ensaio PT obrigatório; falta estender a IE→KG / consulta estruturada.</li>
  </ul>

  <h2 id="s15">Ficha S15 — MED-LLM-BR</h2>
  <p class="cite"><strong>Pinto et al.</strong> — BRACIS 2024 (provisional) · <a href="https://github.com/HAILab-PUCPR/MED-LLM-BR">GitHub</a> · <a href="https://huggingface.co/pucpr-br/Clinical-BR-LlaMA-2-7B">HF LLaMA</a> / <a href="https://huggingface.co/pucpr-br/Clinical-BR-Mistral-7B-v0.2">Mistral</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs clínicos eficientes em recursos para geração de texto clínico em português brasileiro.</li>
    <li><strong>Método.</strong> Fine-tune LoRA de LLaMA-2 e Mistral 7B para geração clínica; variantes OpenVINO.</li>
    <li><strong>Dataset / idioma.</strong> Dados clínicos PT-BR do projecto HAILab/Comsentimento (detalhe completo no paper); modelos públicos HF/Ollama.</li>
    <li><strong>Métrica + resultado.</strong> Entrega modelos utilizáveis para geração; citação provisional BRACIS — números de benchmark a confirmar no paper final.</li>
    <li><strong>Limitações.</strong> Foco em geração, não em extracção estruturada nem avaliação de grafo/RAG.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Baseline LLM clínico BR; não fecha IE→KG nem eval GraphRAG.</li>
  </ul>

  <h2 id="s16">Ficha S16 — PortugueseClinicalNER (Lopes et al.)</h2>
  <p class="cite"><strong>Lopes, Teixeira &amp; Gonçalo Oliveira</strong> — <a href="https://aclanthology.org/W19-5024/">BioNLP 2019</a> · <a href="https://github.com/fabioacl/PortugueseClinicalNER">GitHub</a>.</p>
  <ul>
    <li><strong>Problema.</strong> IE clínica em português europeu: falta corpus anotado + embeddings in-domain + baselines NER.</li>
    <li><strong>Método.</strong> Anotação manual de 281 textos; embeddings de domínio; BiLSTM-CRF; comparação in- vs out-of-domain embeddings.</li>
    <li><strong>Dataset / idioma.</strong> 281 casos clínicos de neurologia (revista Sinapse); PT-EU.</li>
    <li><strong>Métrica + resultado.</strong> Embeddings in-domain superam out-of-domain apesar de menos dados; melhor que baseline out-of-domain em 20 textos independentes.</li>
    <li><strong>Limitações (autores).</strong> Especialidade estreita; escala pequena; pré-Transformer (depois superado por BioBERTpt no CLINpt).</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Contraste europeu vs SemClinBr BR; não é KG/longitudinal.</li>
  </ul>

  <h2 id="s17">Ficha S17 — BERTimbau</h2>
  <p class="cite"><strong>Souza, Nogueira &amp; Lotufo</strong> — <a href="https://doi.org/10.1007/978-3-030-61377-8_28">BRACIS/Springer 2020</a> · <a href="https://github.com/neuralmind-ai/portuguese-bert">GitHub</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Falta BERT monolíngue forte para português brasileiro (além do mBERT).</li>
    <li><strong>Método.</strong> Pré-treino BERT-Base/Large cased em BrWaC com whole-word mask (1M steps).</li>
    <li><strong>Dataset / idioma.</strong> BrWaC (web PT); downstream ASSIN2 (STS/RTE) e MiniHAREM (NER).</li>
    <li><strong>Métrica + resultado.</strong> Large: STS 0,852; RTE 90,0; NER MiniHAREM 83,7 (5 cl.) / 78,5 (10 cl.) — acima de mBERT e SOTA prévio.</li>
    <li><strong>Limitações.</strong> Domínio genérico/web; em clínico sofre vs modelos de domínio (cf. BioBERTpt / catastrophic forgetting).</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Baseline PT obrigatória; especialização clínica e IE→KG ficam noutros trabalhos.</li>
  </ul>

  <h2 id="s18">Ficha S18 — REBEL-Portuguese</h2>
  <p class="cite">Dataset <a href="https://huggingface.co/datasets/ju-resplande/rebel-pt">ju-resplande/rebel-pt</a> (pipeline tipo <a href="https://github.com/Babelscape/rebel">REBEL</a> / cRocoDiLe + NLI).</p>
  <ul>
    <li><strong>Problema.</strong> Extracção de relações (triplos) em português a partir de texto livre, para treino de modelos RE.</li>
    <li><strong>Método.</strong> Distant supervision: dump Wikipedia PT + Wikidata; filtro NLI; formato entidades + triplos (sujeito, predicado, objeto).</li>
    <li><strong>Dataset / idioma.</strong> ~623 k documentos; português geral (Wikipedia); ~2,75 GB.</li>
    <li><strong>Métrica + resultado.</strong> Recurso de treino — desempenho depende do modelo RE treinado em cima; não é leaderboard clínico.</li>
    <li><strong>Limitações.</strong> Domínio não clínico; anotações automáticas; ruído de alinhamento Wikipedia–Wikidata.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Caminho técnico IE→KG em PT; falta transferir/adaptar a texto clínico e avaliar consulta sobre o grafo.</li>
  </ul>


  <h2 id="s19">Ficha S19 — Edge et al. (GraphRAG)</h2>
  <p class="cite"><strong>Edge et al.</strong> — <a href="https://arxiv.org/abs/2404.16130">arXiv:2404.16130</a> (Microsoft Research) · docs <a href="https://microsoft.github.io/graphrag/">microsoft.github.io/graphrag</a>.</p>
  <ul>
    <li><strong>Problema.</strong> RAG denso falha em perguntas <em>globais</em> sobre um corpus inteiro (sensemaking / QFS); métodos clássicos de QFS não escalam aos volumes indexados por RAG.</li>
    <li><strong>Método.</strong> GraphRAG: LLM extrai entidades/relações → grafo; comunidades (Leiden) + sumários hierárquicos; resposta global por map-reduce sobre community reports (local search para perguntas entity-centric).</li>
    <li><strong>Dataset / idioma.</strong> Corpora privados de texto (~1M tokens) em inglês; domínio geral, não clínico.</li>
    <li><strong>Métrica + resultado.</strong> Melhorias substanciais vs RAG convencional em comprehensiveness e diversity em perguntas de sensemaking global.</li>
    <li><strong>Limitações (autores / leitura).</strong> Construção de grafo e communities é cara; não é domínio clínico; qualidade do grafo depende do LLM extractor.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Define o método-base a especializar; falta GraphRAG sobre IE clínica pt-BR e eval de construção/artefactos intermédios.</li>
  </ul>

  <h2 id="s20">Ficha S20 — MedGraphRAG</h2>
  <p class="cite"><strong>Wu et al.</strong> — <a href="https://aclanthology.org/2025.acl-long.1381/">ACL 2025</a> · <a href="https://doi.org/10.18653/v1/2025.acl-long.1381">doi</a> · código <a href="https://github.com/MedicineToken/Medical-Graph-RAG">MedicineToken/Medical-Graph-RAG</a>. <span class="tag cit">full text</span></p>
  <ul>
    <li><strong>Problema.</strong> GraphRAG genérico é complexo, liga entidades triviais e não garante respostas evidenciáveis em dados médicos privados.</li>
    <li><strong>Método.</strong> Triple Graph Construction (documentos do utilizador ↔ fontes médicas credíveis ↔ vocabulários controlados/UMLS) + U-Retrieval (Top-down Precise Retrieval + Bottom-up Response Refinement) para equilibrar contexto global e indexação precisa.</li>
    <li><strong>Dataset / idioma.</strong> MultiMedQA (9 Q&amp;A: MedQA, MedMCQA, PubMedQA, …), 2 fact-checking (FakeHealth/PubHealth), DiverseHealth (long-form); inglês. Código público.</li>
    <li><strong>Métrica + resultado (full text).</strong> vs sem retrieval: média ~+10% fact-check e ~+8% Q&amp;A; vs GraphRAG: ~+8% fact-check e ~+5% Q&amp;A (accuracy de opção correcta). Ganhos relativos maiores em LLMs pequenos (Llama-2 8B/13B). Ablação (Table 3) isola contributo Triple Graph + U-Retrieval em MedQA/PubMedQA/MedMCQA; human eval (Table 2) em pertinência, correctness, citation precision.</li>
    <li><strong>Limitações.</strong> Eval dominante em benchmarks Q&amp;A/fact-check, não IE de prontuário pt-BR; construção do grafo não é o objecto principal de métrica (alinha ao buraco S22: 22% medem construção).</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Referência GraphRAG médico EN — PT-BR, IE→grafo e eval do artefacto continuam abertos (G1/G3).</li>
  </ul>

  <h2 id="s21">Ficha S21 — Zhao et al. (MedRAG, KG-elicited)</h2>
  <p class="cite"><strong>Zhao, Liu, Yang &amp; Miao</strong> — <a href="https://arxiv.org/abs/2502.04413">arXiv:2502.04413</a> · código <a href="https://github.com/SNOWTEAM2023/MedRAG">SNOWTEAM2023/MedRAG</a>.</p>
  <ul>
    <li><strong>Problema.</strong> RAG heurístico falha a distinguir doenças com manifestações semelhantes; diagnóstico pouco específico.</li>
    <li><strong>Método.</strong> KG diagnóstico hierárquico de 4 níveis (diferenças críticas) + retrieval de EHRs similares + reasoning no LLM; gera follow-up questions.</li>
    <li><strong>Dataset / idioma.</strong> DDXPlus (subconjunto ~13k) + CPDD privado (dor crónica, Tan Tock Seng); inglês.</li>
    <li><strong>Métrica + resultado.</strong> Melhor/2.º em múltiplas métricas; L3 (especificidade) +11,32% (CPDD) e +1,23% (DDXPlus) vs 2.º; KG-elicited sobe fortemente modelos menores (ex. Mixtral L3 22%→63%).</li>
    <li><strong>Limitações.</strong> KG por base de dados; modelos pequenos podem degradar L1 com conhecimento granular; CPDD privado.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mostra valor de KG estruturado no diagnóstico — paralelo à tese IE→grafo; falta transferência a prontuário PT e a consulta GraphRAG multi-hop.</li>
  </ul>

  <h2 id="s22">Ficha S22 — Eval RAG/GraphRAG em saúde (scoping)</h2>
  <p class="cite"><a href="https://doi.org/10.2196/90046">J Med Internet Res / doi:10.2196/90046</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13432247/">PMC</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Práticas de avaliação de RAG e GraphRAG em saúde são heterogéneas; dificulta comparar readiness clínica.</li>
    <li><strong>Método.</strong> Scoping review (PRISMA-ScR) até mai/2026; PubMed, WoS, IEEE, ACM, arXiv, medRxiv.</li>
    <li><strong>Dataset / idioma.</strong> 157 estudos (até 14/05/2026); 27 GraphRAG (17,2%); apps: QA clínico 89/157 (56,7%), CDS 70/157 (44,6%); literatura EN.</li>
    <li><strong>Métrica + resultado.</strong> Offline-only 140/157 (89,2%); workflow/prospectivo/deploy 17/157 (10,8%); retrieval-layer independente 47/157 (29,9%); grounding/faithfulness 41/157 (26,1%); verificação fina 22/157 (14%); human eval 94/157 (59,9%) com IRR só em 26/94 (27,7%); LLM-as-judge 41/157 (26,1%); safety formal 45/157 (28,7%); em GraphRAG: artefactos intermédios 11/27 (40,7%), construção do grafo 6/27 (22,2%). Full text lido (PMC13432247, 29/11/2026).</li>
    <li><strong>Limitações (autores).</strong> Definições inconsistentes; pouca eval prospectiva/workflow; GraphRAG ainda exploratório em número.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Agenda de eval: medir construção do grafo, paths/provenance e segurança — obrigatório num contributo GraphRAG clínico PT.</li>
  </ul>

  <h2 id="s23">Ficha S23 — MediGRAF</h2>
  <p class="cite"><strong>MediGRAF</strong> — <a href="https://arxiv.org/abs/2602.00009">arXiv:2602.00009</a>.</p>
  <ul>
    <li><strong>Problema.</strong> EHR mistura estruturado e narrativa; soluções isolam SQL/Cypher ou vector search e falham a integrar ambos para QA do percurso do doente.</li>
    <li><strong>Método.</strong> Hybrid Graph RAG: Neo4j Text2Cypher + embeddings sobre narrativa; consultas NL sobre jornada do paciente.</li>
    <li><strong>Dataset / idioma.</strong> 10 pacientes MIMIC-IV → 5 973 nós / 5 963 relações; inglês.</li>
    <li><strong>Métrica + resultado.</strong> Queries simples/médias: hybrid 100% accuracy/recall vs Cypher-only 80% / 51,6%; complexas: qualidade média 4,25/5, zero violações de segurança (n=10 expert).</li>
    <li><strong>Limitações.</strong> Escala n=10; precisão N/A no hybrid (respostas enriquecidas); preprint.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Híbrido estruturado+texto é direcção certa para prontuário; falta escala, PT e grafo construído a partir de IE clínica.</li>
  </ul>

  <h2 id="s24">Ficha S24 — KG-RAG triage (portal messages)</h2>
  <p class="cite"><strong>Liu et al. (JAMIA)</strong> — <a href="https://doi.org/10.1093/jamia/ocaf059">doi:10.1093/jamia/ocaf059</a> · <a href="https://academic.oup.com/jamia/article/32/6/1032/8112816">JAMIA 2025</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Mensagens de portal podem indicar emergência; precisa triage automático seguro.</li>
    <li><strong>Método.</strong> Quatro setups: prompt-only, naïve RAG, KG-RAG local search, KG-RAG global search; KG a partir de livro de triage (225 protocolos).</li>
    <li><strong>Dataset / idioma.</strong> 1020 mensagens Vanderbilt (2022–2023); inglês.</li>
    <li><strong>Métrica + resultado.</strong> KG-RAG global: accuracy 0,99; sensitivity 0,98; specificity 0,99 — melhor que LLM sem retrieval e naïve RAG.</li>
    <li><strong>Limitações (autores).</strong> Expandir o KG e deploy para medir impacto em outcomes; domínio triage ≠ IE longitudinal de prontuário.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Evidência de que KG-RAG supera RAG denso numa tarefa clínica de segurança; arquitectura transferível, dados/idioma não.</li>
  </ul>

  <h2 id="s25">Ficha S25 — Survey BioMedKLM (LLMs ∪ KGs)</h2>
  <p class="cite"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12995553/">PMC12995553</a> · KDD 2025 proceedings.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs falham em factualidade/raciocínio rigoroso em biomedicina; KGs sozinhos não cobrem geração; falta framework unificador.</li>
    <li><strong>Método.</strong> Survey / framework BioMedKLM: dados (construir KG), modelo (LLM+conhecimento), aplicações; cobre extracção, grounding, reasoning.</li>
    <li><strong>Dataset / idioma.</strong> Literatura do domínio (EN predominante).</li>
    <li><strong>Métrica + resultado.</strong> Síntese conceptual — inventaria linhas LLM→KG, KG→LLM e aplicações; não é benchmark único.</li>
    <li><strong>Limitações.</strong> Amplitude alta; GraphRAG clínico operacional e PT-BR ficam nas margens.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mapa do campo LLM↔KG; posiciona a tese na junção IE clínica → grafo → consulta, com eval em PT.</li>
  </ul>

  <h2 id="s26">Ficha S26 — GraphRAG-ADR</h2>
  <p class="cite"><strong>Elbiach, Nfaoui &amp; Grissette</strong> — <a href="https://doi.org/10.1186/s13040-026-00597-3">BioData Mining, 2026</a> · PMID <a href="https://pubmed.ncbi.nlm.nih.gov/43021354/">43021354</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Extrair ADR de narrativas de pacientes é difícil (linguagem informal, gap face a terminologia padrão); LLMs só textuais não usam conhecimento biomédico estruturado.</li>
    <li><strong>Método.</strong> GraphRAG-ADR: grafo dirigido atribuído (MedDRA + SIDER + expressões CADEC) + retrieval híbrido (similaridade semântica + estrutura) → contexto para o LLM alinhar expressões a conceitos ADR.</li>
    <li><strong>Dataset / idioma.</strong> Eval em PsyTAR; recursos EN (MedDRA/SIDER/CADEC).</li>
    <li><strong>Métrica + resultado.</strong> Strict F1 73,02%; relaxed F1 83,11% — supera baselines no mesmo protocolo.</li>
    <li><strong>Limitações.</strong> Foco ADR/farmacovigilância; não cobre prontuário multipropósito nem PT.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mostra GraphRAG a servir IE (não só QA) — paralelo útil; falta transferência a notas clínicas pt-BR e a relações para além de ADR.</li>
  </ul>

  <h2 id="s27">Ficha S27 — RAG vs GraphRAG CDS (CKD)</h2>
  <p class="cite"><strong>Sesen, Yeung &amp; Asgari</strong> — <a href="https://doi.org/10.1136/bmjdh-2026-000041">BMJ Digital Health &amp; AI, 2026</a> · PMID <a href="https://pubmed.ncbi.nlm.nih.gov/42990834/">42990834</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs sem grounding são pouco fiáveis para CDS; falta comparar RAG vector vs GraphRAG em guidelines clínicas reais.</li>
    <li><strong>Método.</strong> Três setups: GPT-4o baseline, RAG vectorial (llama_index; top-5 chunks; NICE CKD ~22k palavras), GraphRAG (Microsoft GraphRAG local search) sobre o mesmo guideline; 9 perguntas × 70 pacientes sintéticos (17 features); juiz clínico (correctness binária) + LLM-as-judge (correctness/especificidade/clareza).</li>
    <li><strong>Dataset / idioma.</strong> Guidelines NICE CKD + 70 vignettes sintéticas; inglês. KG gerado: 208 nós / 280 arestas (grafo esparso).</li>
    <li><strong>Métrica + resultado.</strong> Correctness clínica: RAG 76,6% &gt; GraphRAG 75,6% &gt; baseline 70,8% (McNemar RAG vs base p=0,045; GraphRAG vs base p=0,057; RAG vs GraphRAG p=0,897). GraphRAG mais patient-specific, outputs mais longos e menos claros (trade-off length-driven). Relevância do retrieve (n=27): GraphRAG 3,56 vs RAG 2,67 (p=0,011). κ clínico–LLM 0,13–0,97 por tipo de tarefa. Full text lido (PMC13735396, 29/11/2026).</li>
    <li><strong>Limitações (autores).</strong> Escopo do guideline indexado (ex.: Q8 omite SGLT-2/finerenone); KFRE fraco (fórmula em imagem); dados sintéticos; divergência juiz LLM vs clínico; governança clínica necessária.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Evidência directa de que «GraphRAG ≠ automaticamente melhor» em CDS — reforça a necessidade de eval de artefacto (grafo + resposta) e não só de QA; ainda EN / guidelines, não IE de prontuário PT.</li>
  </ul>

  <h2 id="s28">Ficha S28 — MedKGent</h2>
  <p class="cite"><strong>Zhang et al.</strong> — <a href="https://doi.org/10.1038/s41746-026-03058-7">npj Digital Medicine, 2026</a> · <a href="https://arxiv.org/abs/2508.12393">arXiv:2508.12393</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Construção de KG médico a partir da literatura não escala nem modela dinâmica temporal do conhecimento.</li>
    <li><strong>Método.</strong> Dois agentes LLM: Extractor (triplos + confiança) e Constructor (integração temporal, reforço, resolução de conflitos); actualização diária.</li>
    <li><strong>Dataset / idioma.</strong> &gt;10M abstracts PubMed (1975–2023) → 156 275 entidades / 2 971 384 triplos; inglês.</li>
    <li><strong>Métrica + resultado.</strong> Validade de triplos ~90% (auto + expert); KG melhora RAG em 5 LLMs × 7 benchmarks de QA médico.</li>
    <li><strong>Limitações.</strong> Fonte = literatura, não narrativa de EHR; idioma EN; custo de pipeline agentic.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Referência forte de IE→KG temporal com eval de validade do triplo — o análogo em notas clínicas pt-BR (e eval de construção sobre SemClinBr-like) continua aberto.</li>
  </ul>

  <h2 id="s29">Ficha S29 — AMG-RAG</h2>
  <p class="cite"><strong>Rezaei et al.</strong> — <a href="https://arxiv.org/abs/2502.13010">arXiv:2502.13010</a> (Agentic Medical Graph-RAG).</p>
  <ul>
    <li><strong>Problema.</strong> Conhecimento médico evolui; actualizar recursos de domínio à mão não acompanha; LLMs sozinhos ficam desactualizados.</li>
    <li><strong>Método.</strong> AMG-RAG: construção/actualização automática de KG médico + reasoning + evidência externa (PubMed, WikiSearch).</li>
    <li><strong>Dataset / idioma.</strong> MEDQA, MEDMCQA; inglês.</li>
    <li><strong>Métrica + resultado.</strong> F1 74,1% MEDQA; accuracy 66,34% MEDMCQA — supera modelos comparáveis e alguns 10–100× maiores, sem ↑ overhead computacional reportado.</li>
    <li><strong>Limitações.</strong> Benchmarks de exame, não prontuário multipropósito; preprint.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Linha agentic de manter KG vivo é útil para a tese; falta o elo IE clínica PT → grafo auditável.</li>
  </ul>

  <h2 id="s30">Ficha S30 — MED-COPILOT</h2>
  <p class="cite"><strong>Chen et al.</strong> — <a href="https://arxiv.org/abs/2603.00460">arXiv:2603.00460</a> · demo <a href="https://huggingface.co/spaces/Cryo3978/Med_GraphRAG">HF Spaces</a>.</p>
  <ul>
    <li><strong>Problema.</strong> CDS exige guidelines + trajectórias de casos semelhantes; LLMs alucinam e lidam mal com documentos longos estruturados.</li>
    <li><strong>Método.</strong> GraphRAG sobre KG de guidelines WHO/NICE (comunidades) + retrieval híbrido de pacientes similares (semântico+keyword) a partir de 36 000 casos (MIMIC-IV SOAP + Synthea).</li>
    <li><strong>Dataset / idioma.</strong> Guidelines + MIMIC/Synthea; inglês.</li>
    <li><strong>Métrica + resultado.</strong> Superam LLM paramétrico e RAG standard em completude de notas e QA médico (fidelidade + accuracy de raciocínio).</li>
    <li><strong>Limitações.</strong> Preprint; KG de guideline ≠ grafo extraído de IE de prontuário.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Arquitectura dual (guideline-graph + analogia de casos) é um padrão a contrastar; idioma e construção a partir de IE PT ficam de fora.</li>
  </ul>

  <h2 id="s31">Ficha S31 — medIKAL</h2>
  <p class="cite"><strong>Jia, Duan, Song &amp; Wang</strong> — <a href="https://arxiv.org/abs/2406.14326">arXiv:2406.14326</a>.</p>
  <ul>
    <li><strong>Problema.</strong> EMRs complexos e redundantes dificultam diagnóstico por LLM; falta integrar KG como assistente do raciocínio.</li>
    <li><strong>Método.</strong> medIKAL: pesos por tipo de entidade no EMR → localização de doenças candidatas no KG; fusão residual diagnóstico-LLM ⊕ paths do KG; rerank por caminho + prompt fill-in-the-blank.</li>
    <li><strong>Dataset / idioma.</strong> Novo corpus EMR chinês open-source (experiências reportadas pelos autores).</li>
    <li><strong>Métrica + resultado.</strong> Melhoria do diagnóstico clínico vs baselines LLM no dataset chinês (detalhe numérico no paper).</li>
    <li><strong>Limitações.</strong> Domínio chinês; não é GraphRAG de comunidades; foco diagnóstico pontual.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Caso não-EN de LLM+KG sobre EMR — reforça que o buraco em pt-BR clínico estruturado permanece.</li>
  </ul>

  <h2 id="s32">Ficha S32 — Trust the Edge (audit de KG causal clínico)</h2>
  <p class="cite"><strong>Lan et al.</strong> — <a href="https://arxiv.org/abs/2610.24390">arXiv:2610.24390</a>. <span class="tag cit">full text</span></p>
  <ul>
    <li><strong>Problema.</strong> RAG causal clínico usa KG minerados de notas; asserções são candidatas — falta audit separado de <em>suporte EHR</em> e de <em>direcção</em>.</li>
    <li><strong>Método.</strong> Grafo dirigido a partir de 328 839 altas MIMIC-IV (LLM + UMLS); audit vs SemMedDB com três sinais; depois QA causal leakage-controlled (split 85/15 por paciente, n=145 872) com o mesmo gerador/prompt/orçamento de retrieve.</li>
    <li><strong>Dataset / idioma.</strong> MIMIC-IV (+ réplica MIMIC-III); SemMedDB; inglês. Código/aggregates públicos; MIMIC/UMLS/SemMedDB não redistribuídos.</li>
    <li><strong>Métrica + resultado (full text).</strong> Direcção (n=4 943 candidatos): ordem de códigos compromete-se em 686 casos → 54,2% acordo SemMedDB vs 69,4% do extractor; literatura cobre 30,4%. Réplica MIMIC-III: extractor 70,5%, coding-order 50,9% (quase chance). QA held-out (n=932 pares): lift-only 35,7% accuracy; demotion causal conservador 37,2% e reduz respostas sem suporte de evidência 17,3%→6,1% a recall de retrieve fixo 86,3%. Conclusão dos autores: KG candidato = EHR-supported mas direction-uncertain; ganho principal é menos respostas sem evidência, não salto grande de accuracy.</li>
    <li><strong>Limitações.</strong> SemMedDB é referência imperfeita (relaxed F1≈0,5); foco causal; não GraphRAG de comunidades.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Protocolo exemplar para G3 — separar suporte vs direcção e medir impacto no QA; replicar o espírito em IE→KG pt-BR.</li>
  </ul>

  <h2 id="s33">Ficha S33 — BEACON-SP</h2>
  <p class="cite"><strong>Davaslioglu et al.</strong> — <a href="https://arxiv.org/abs/2610.09026">arXiv:2610.09026</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Avaliação de risco de suicídio exige evidência heterogénea (clínica, comportamental, social, temporal); RAG vectorial perde multi-hop estruturado.</li>
    <li><strong>Método.</strong> BEACON-SP: GraphRAG ontológico — KG do paciente + retrieval guiado por ontologia que unifica Three-Step Theory, IMV e Suicide SDOH Ontology; raciocínio multi-hop.</li>
    <li><strong>Dataset / idioma.</strong> 100 pacientes; 1 500 queries / 15 categorias clínicas; inglês.</li>
    <li><strong>Métrica + resultado.</strong> vs RAG vector: melhor completeness, relevância clínica e grounding; ganho pequeno em factual accuracy; GraphRAG preferido em 76,4% das comparações pareadas.</li>
    <li><strong>Limitações.</strong> Domínio nicho; preprint; ontologia de domínio ≠ IE genérica de prontuário.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Caso claro de ontology-grounded GraphRAG com eval head-to-head vs RAG — padrão a contrastar; PT e construção a partir de IE clínica abertos.</li>
  </ul>

  <h2 id="s34">Ficha S34 — CUICurate</h2>
  <p class="cite"><strong>Blake et al.</strong> — <a href="https://arxiv.org/abs/2602.17949">arXiv:2602.17949</a>.</p>
  <ul>
    <li><strong>Problema.</strong> NER clínico mapeia a CUIs UMLS isolados; tarefas a jusante precisam de <em>concept sets</em> (sinónimos, subtipos) — curadoria manual é cara e inconsistente.</li>
    <li><strong>Método.</strong> GraphRAG sobre KG UMLS embutido: expansão por grafo → filtro/classificação com LLM (GPT-5, Qwen3-32B).</li>
    <li><strong>Dataset / idioma.</strong> Cinco conceitos clínicos vs sets manuais/gold; observação em 10 000 notas MIMIC-III; inglês.</li>
    <li><strong>Métrica + resultado.</strong> Sets maiores/mais completos que curadoria manual; GPT-5 retém ≥95% dos CUIs gold definitivos.</li>
    <li><strong>Limitações.</strong> Curadoria de vocabulário, não extracção de relações de notas; EN.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mostra GraphRAG útil na camada UMLS/terminologia — complementar a IE→KG de narrativas; em PT a camada UMLS/SemClinBr STY ainda não tem este tipo de curadoria automatizada publicada.</li>
  </ul>

  <h2 id="s35">Ficha S35 — ClinicalBr</h2>
  <p class="cite"><strong>Souza, Melo, Lima &amp; Schneider</strong> — <a href="https://arxiv.org/abs/2606.07853">arXiv:2606.07853</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Benchmarks clínicos de LLM são quase só EN; falta medir o gap cross-lingual em decisão clínica real BR.</li>
    <li><strong>Método.</strong> ClinicalBr: 2 892 casos SciELO (28 revistas, 18 especialidades), pares PT∥EN; tarefas: retrieval de diagnóstico, diferencial, exames, tratamento; eval MedGemma-27B, Sabiá-4, DeepSeek-R1, o3-mini.</li>
    <li><strong>Dataset / idioma.</strong> pt-BR e inglês paralelo; casos reais publicados (não EHR bruto).</li>
    <li><strong>Métrica + resultado.</strong> Gap PT↔EN é <em>task-dependent</em>: em diagnóstico EN +7,5–12,1 accuracy; nas outras três tarefas ICs cruzam zero; condições endémicas BR não foram mais difíceis; recomendação de exames é a tarefa mais dura (F1 &lt; 0,10).</li>
    <li><strong>Limitações.</strong> Casos publicados ≠ notas de prontuário; sem estrutura KG/GraphRAG.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Fecha eval de LLM clínico em PT-BR, mas não IE→grafo nem consulta estruturada — o survey precisa deste contraste «LLM PT ok em algumas tarefas / zero estrutura».</li>
  </ul>

  <h2 id="s36">Ficha S36 — LusoClin</h2>
  <p class="cite"><strong>Lopes &amp; Félix</strong> — <a href="https://arxiv.org/abs/2611.23454">arXiv:2611.23454</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Falta texto clínico em escala para IR em português europeu por restrições de privacidade.</li>
    <li><strong>Método.</strong> Dataset sintético: pré-processar dados reais → fine-tune Llama 3.2 3B (QLoRA) → geração por prompt; anotação automática de entidades com BERT; eval de utility/fidelity/diversity/privacy.</li>
    <li><strong>Dataset / idioma.</strong> Notas clínicas sintéticas PT-EU (público).</li>
    <li><strong>Métrica + resultado.</strong> Captura padrões clínicos úteis para IR; anotadores distinguem sintético vs real; inconsistências médicas persistem.</li>
    <li><strong>Limitações.</strong> Sintético; PT-EU ≠ pt-BR; não gold de relações/KG.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Recurso PT-EU para retrieval — contraste com SemClinBr (BR, anotado gold) e com a ausência de GraphRAG sobre qualquer dos dois.</li>
  </ul>

  <h2 id="s37">Ficha S37 — Guidelines SUS / HealthBench-BR</h2>
  <p class="cite"><strong>Abonizio, Lopes, Lotufo &amp; Nogueira</strong> — <a href="https://arxiv.org/abs/2605.01077">arXiv:2605.01077</a> · <a href="https://github.com/hugoabonizio/clinical-protocols-br">GitHub</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs falham em conhecimento específico dos protocolos clínicos oficiais do SUS; não havia benchmark de recall grounded em PCDT pt-BR.</li>
    <li><strong>Método.</strong> Continual pre-training + GRPO a partir de 178 guidelines (~5,4M tokens → ~70M sintéticos); benchmarks HealthBench-BR (1 780 T/F) e PCDT-QA (890 abertas).</li>
    <li><strong>Dataset / idioma.</strong> Protocolos SUS / PCDT; pt-BR; pesos e dados libertados.</li>
    <li><strong>Métrica + resultado.</strong> Melhor modelo 14B: 83,9% HealthBench-BR e 85,4% PCDT-QA — supera GPT-5.2, Claude Sonnet 4.6, Gemini 3.1 Pro e RAG web do Google AI Overview nos protocolos reportados.</li>
    <li><strong>Limitações.</strong> Conhecimento de guideline ≠ IE de prontuário; não constrói KG consultável.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Melhor injecção de conhecimento clínico BR em LLM paramétrico — paralelo a MED-COPILOT/S27 (guidelines), mas sem eixo grafo; oportunidade: GraphRAG sobre PCDT + IE de notas PT.</li>
  </ul>

  <h2 id="s38">Ficha S38 — NER clínico PT (benchmark moderno)</h2>
  <p class="cite"><strong>Almeida et al.</strong> — <a href="https://arxiv.org/abs/2603.26510">arXiv:2603.26510</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Benchmarks de NER clínico em português continuam escassos face a BERT modernos e LLMs.</li>
    <li><strong>Método.</strong> Compara BioBERTpt, BERTimbau, ModernBERT, mmBERT e LLMs (GPT-5, Gemini-2.5) sob protocolo idêntico; estratificação iterativa / weighted loss / oversampling para imbalance.</li>
    <li><strong>Dataset / idioma.</strong> <a href="https://doi.org/10.1186/s13326-022-00269-1">SemClinBr</a> + dataset privado de cancro da mama; português.</li>
    <li><strong>Métrica + resultado.</strong> mmBERT-base melhor (micro F1 0,76); estratificação iterativa ajuda; modelos multilingues fortes e corríveis localmente.</li>
    <li><strong>Limitações.</strong> Continua NER flat; dataset mama privado limita reproducibilidade parcial.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Actualiza o teto NER sobre SemClinBr pós-BioBERTpt — confirma que o gargalo para a tese já não é «falta encoder PT», e sim subir a RE→KG / GraphRAG.</li>
  </ul>

  <h2 id="s39">Ficha S39 — Clinical KG construction (multi-LLM RAG)</h2>
  <p class="cite"><strong>Das, Atmakuri, Ho, Lee &amp; Lee</strong> — <a href="https://arxiv.org/abs/2601.01844">arXiv:2601.01844</a>. <span class="tag cit">full text</span></p>
  <ul>
    <li><strong>Problema.</strong> LLMs constroem KG a partir de narrativa, mas falham validação factual/semântica — crítico em oncologia; muitos pipelines partem de inputs já estruturados.</li>
    <li><strong>Método.</strong> Extracção EAV + relações por prompting → validação multi-estágio → schema RDF/OWL → consenso multi-LLM (Gemini / Grok / …) com incerteza; refinamento iterativo (KG-RAG schema-constrained).</li>
    <li><strong>Dataset / idioma.</strong> CORAL: 40 relatórios (20 PDAC + 20 BRCA); inglês; sem gold de grafo.</li>
    <li><strong>Métrica + resultado (full text).</strong> Grafos: ~18 097 (PDAC) / 18 732 (BRCA) triplos RDF; grau médio ~5,7; unmapped 0,69–0,85%. EAV: cobertura de atributos 99,83%; atributos correctos ~73% (PDAC) / ~73% (BRCA); erros de atributo ~25–27%. Por LLM (Table 5): Gemini — entity correct 99,4%, attribute correct 97,5%, SPARQL-executable 98,1%, hallucination 0,18%; Grok — hallucination 0,04% (mais conservador); gap-fill accuracy até 68%. OWL: inconsistências 25 (PDAC) / 41 (BRCA).</li>
    <li><strong>Limitações.</strong> n=40 relatos oncológicos; sem gold absoluto; EN; não prontuário multipropósito pt-BR.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Melhor âncora G1/G3 em EN (IE narrativa→KG com métricas de artefacto) — falta o análogo sobre SemClinBr/relações em pt-BR.</li>
  </ul>

  <h2 id="s40">Ficha S40 — ANCHOR-RE</h2>
  <p class="cite"><strong>Ming et al.</strong> — <a href="https://arxiv.org/abs/2608.03154">arXiv:2608.03154</a>.</p>
  <ul>
    <li><strong>Problema.</strong> BioRE no mundo real tem maioria de pares sem relação; SemRep é preciso mas com recall baixo; LLMs geram falsos positivos.</li>
    <li><strong>Método.</strong> ANCHOR-RE agentic: demos recuperados + constraints ontológicos + evidência externa + verificação error-driven; sem fine-tune de tarefa.</li>
    <li><strong>Dataset / idioma.</strong> SemRepGS, DDI, ChemProt; eval temporal pós-cutoff em 100 artigos 2026; inglês.</li>
    <li><strong>Métrica + resultado.</strong> Micro-F1: SemRepGS 0,654→0,676; DDI 0,769→0,881; ChemProt 0,937→0,941; precisão manual 69% no set pós-cutoff (n=500 positivos).</li>
    <li><strong>Limitações.</strong> Literatura biomédica ≠ prontuário; EN.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Harness de RE fiável é tijolo para IE→KG; falta aplicar a notas clínicas PT e medir impacto no grafo resultante.</li>
  </ul>

  <h2 id="s41">Ficha S41 — RELATE</h2>
  <p class="cite"><strong>Olasunkanmi et al.</strong> — <a href="https://arxiv.org/abs/2509.19057">arXiv:2509.19057</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs extraem relações biomédicas em texto livre sem standardização — difícil integrar em KG.</li>
    <li><strong>Método.</strong> Pipeline 3 estágios: preprocess ontologia (ChemProt + Biolink) → retrieval de predicados (SapBERT) → rerank LLM com negação.</li>
    <li><strong>Dataset / idioma.</strong> ChemProt; 2 400 abstracts HEAL; inglês.</li>
    <li><strong>Métrica + resultado.</strong> 52% exact match / 94% accuracy@10 no ChemProt; rejeita associações irrelevantes (0,4%) e identifica negações no corpus HEAL.</li>
    <li><strong>Limitações.</strong> Abstracts, não EHR; predicados Biolink ≠ schema clínico de prontuário PT.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Elo crítico RE livre → predicado ontológico — necessário em qualquer IE→KG auditável; em PT o schema (UMLS STY SemClinBr / SNOMED) ainda não tem pipeline equivalente publicado.</li>
  </ul>

  <h2 id="s42">Ficha S42 — RE clínico bilingue (EN–TR)</h2>
  <p class="cite"><strong>Aidynkyzy, Dikenelli, Alatlı &amp; Bora</strong> — <a href="https://arxiv.org/abs/2601.09367">arXiv:2601.09367</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Métodos de RE clínico com LLM são avaliados sobretudo em EN; falta eval bilingue em língua com poucos dados anotados.</li>
    <li><strong>Método.</strong> Dataset paralelo EN–TR a partir de i2b2/VA 2010; prompting ICL/CoT vs PURE fine-tuned; propõem Relation-Aware Retrieval (RAR) para selecção de exemplares.</li>
    <li><strong>Dataset / idioma.</strong> Inglês e turco (paralelo clínico).</li>
    <li><strong>Métrica + resultado.</strong> Avaliação sistemática bilingue (detalhe numérico no paper); RAR melhora selecção de contexto face a ICL ingénuo.</li>
    <li><strong>Limitações.</strong> Não inclui português; para em RE, não constrói KG.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mostra que RE clínico cross-lingual é viável fora do EN — reforça a urgência de um eixo PT-BR equivalente (SemClinBr relações → grafo).</li>
  </ul>


  <h2 id="s43">Ficha S43 — BRATECA</h2>
  <p class="cite"><strong>Dias &amp; Ulbrich</strong> — <a href="https://doi.org/10.13026/ay8n-qf21">PhysioNet, 2022</a> · <a href="https://physionet.org/content/brateca/1.1/">physionet.org/brateca</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Datasets clínicos em escala são quase só EN (MIMIC); falta colecção nacional BR para AI clínica em português.</li>
    <li><strong>Método.</strong> Extracção de 10 hospitais (2 estados), desidentificação (Bi-LSTM-CRF nomes F1 0,94 + revisão; datas por regex/shift); 5 tabelas ligadas por IDs.</li>
    <li><strong>Dataset / idioma.</strong> &gt;70 000 admissões / ~53k adultos; &gt;2,5M notas livres + exames + prescrições; pt-BR; acesso credenciado.</li>
    <li><strong>Métrica + resultado.</strong> Recurso (não benchmark IE); usado em desidentificação e detecção de outliers de prescrição pelos autores.</li>
    <li><strong>Limitações.</strong> Sem gold de entidades/relações; notas não são SemClinBr; acesso restrito.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Escala para pré-treino/IR em pt-BR — não substitui corpus anotado para IE→KG; candidato a dataset «em bruto» se houver parceria de anotação.</li>
  </ul>

  <h2 id="s44">Ficha S44 — Narrativas clínicas → ontologia (PROPOR)</h2>
  <p class="cite"><strong>Oliveira &amp; Rodrigues</strong> — <a href="https://aclanthology.org/2026.propor-2.20/">PROPOR 2026</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Corpora anotados em pt-BR têm esquemas flat; falta estrutura semântica alinhável a terminologias para interoperabilidade.</li>
    <li><strong>Método.</strong> Ontologia de domínio leve (entidades, qualificadores contextuais, relações) derivada das anotações do corpus e alinhada conceptualmente a standards.</li>
    <li><strong>Dataset / idioma.</strong> Narrativas clínicas pt-BR (a partir de corpus anotado existente).</li>
    <li><strong>Métrica + resultado.</strong> Infraestrutura: normalização, busca semântica, anotação guiada por ontologia — não é eval GraphRAG.</li>
    <li><strong>Limitações.</strong> Ontologia leve; não demonstra consulta multi-hop nem construção automática a escala.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Passo schema em PT — falta o pipeline IE→instâncias→consulta/eval (o buraco O11 em português).</li>
  </ul>

  <h2 id="s45">Ficha S45 — Corpus anafilaxia pt-BR</h2>
  <p class="cite"><strong>Machado et al.</strong> — <a href="https://aclanthology.org/2026.propor-2.15/">PROPOR 2026</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Detecção automática de anafilaxia em narrativas exige corpus rotulado; recursos PT escassos.</li>
    <li><strong>Método.</strong> 969 narrativas (sintéticas + casos reescritos + fatia SemClinBr); rótulo presença/ausência por alergologistas; prevalência ~5%.</li>
    <li><strong>Dataset / idioma.</strong> pt-BR; classificação documental.</li>
    <li><strong>Métrica + resultado.</strong> Recurso reutilizável para classificação/IE/LM no domínio.</li>
    <li><strong>Limitações.</strong> Tarefa binária estreita; mistura sintético/real.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Útil como dataset de aplicação; não fecha KG/GraphRAG.</li>
  </ul>

  <h2 id="s46">Ficha S46 — NormaTex-MapSNOMED</h2>
  <p class="cite"><strong>Araujo, Moro &amp; Martinez</strong> — <a href="https://aclanthology.org/2026.propor-1.115/">PROPOR 2026</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Mapear termos clínicos pt-BR a <a href="https://www.snomed.org/">SNOMED CT</a> é difícil fora do inglês.</li>
    <li><strong>Método.</strong> Componente NormaTex: LLM com prompt estruturado atribui termos já extraídos a categorias alinhadas a SNOMED; eval lexical (Levenshtein), contextual (BERT) e semântica (LLM).</li>
    <li><strong>Dataset / idioma.</strong> Narrativas clínicas em português.</li>
    <li><strong>Métrica + resultado.</strong> Eval LLM supera baselines lexical/contextual; doenças &gt; sintomas em precisão.</li>
    <li><strong>Limitações.</strong> Assume termos já extraídos; categorias ≠ ligação completa a códigos SNOMED; não RE.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Elo de normalização necessário a qualquer KG clínico PT — complementar a IE, não substitui construção/consulta de grafo.</li>
  </ul>

  <h2 id="s47">Ficha S47 — DATASUS RTS → KG RDF</h2>
  <p class="cite"><strong>Pires, Griebler &amp; Meneguzzi</strong> — <a href="https://aclanthology.org/2026.propor-1.90/">PROPOR 2026</a>.</p>
  <ul>
    <li><strong>Problema.</strong> Terminologia DATASUS em formato relacional limita interoperabilidade e consulta semântica.</li>
    <li><strong>Método.</strong> Engenharia de conhecimento (NeOn Scenario 2) → KG RDF/OWL W3C a partir do repositório de terminologia em saúde.</li>
    <li><strong>Dataset / idioma.</strong> ~1,4M triplos (~700k por inferência lógica); português.</li>
    <li><strong>Métrica + resultado.</strong> Recurso fundacional para query estrutural/semântica em PT.</li>
    <li><strong>Limitações.</strong> KG de terminologia/admin, não de narrativas de prontuário.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Mostra capacidade BR de KG formal em saúde — o gap permanece na instanciação a partir de texto clínico (IE→grafo do paciente).</li>
  </ul>

  <h2 id="s48">Ficha S48 — GraphRAG sobre EHR (BRACIS)</h2>
  <p class="cite"><strong>Baptista &amp; Garcia</strong> — <a href="https://sol.sbc.org.br/index.php/bracis/article/view/40804">BRACIS 2025</a>.</p>
  <ul>
    <li><strong>Problema.</strong> RAG denso falha na natureza interligada de dados clínicos; GraphRAG promete melhor acesso a EHR.</li>
    <li><strong>Método.</strong> GraphRAG com expansão 1-hop sobre dados médicos em FHIR; baseline lexical + expansão de grafo; eval em 5 LLMs.</li>
    <li><strong>Dataset / idioma.</strong> Pacientes sintéticos FHIR; perguntas alvo; venue brasileira.</li>
    <li><strong>Métrica + resultado.</strong> Expansão 1-hop supera baseline em comprehensiveness/diversity e frequentemente em answer/contextual relevancy.</li>
    <li><strong>Limitações.</strong> Dados sintéticos; schema FHIR estruturado ≠ IE de notas livres pt-BR; eval subjectiva parcial.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Único GraphRAG EHR com afiliação BR na triagem — ainda não fecha notas reais pt-BR nem eval de construção do grafo a partir de IE.</li>
  </ul>


  <h2 id="s49">Ficha S49 — KARE (KG community retrieval)</h2>
  <p class="cite"><strong>Jiang et al.</strong> — <a href="https://arxiv.org/abs/2410.04585">arXiv:2410.04585</a>.</p>
  <ul>
    <li><strong>Problema.</strong> LLMs clínicos alucinam e RAG clássico recupera contexto esparso/irrelevante para diagnóstico de alto risco.</li>
    <li><strong>Método.</strong> KARE: KG multi-fonte (bases biomédicas, literatura, insights LLM) + detecção hierárquica de comunidades + sumarização; retrieve ao nível de comunidade + reasoning LLM.</li>
    <li><strong>Dataset / idioma.</strong> Predição clínica / decisão (EN); detalhe de cohortes no paper.</li>
    <li><strong>Métrica + resultado.</strong> Autores reportam ganhos face a RAG e baselines LLM em tarefas de predição clínica (números no full text).</li>
    <li><strong>Limitações.</strong> EN; KG misturado (literatura+LLM) — qualidade de construção pouco auditada no abstract.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Reforça o padrão GraphRAG por comunidades em saúde (paralelo a S19/S20); PT e eval de arestas continuam abertos (G1/G3).</li>
  </ul>

  <h2 id="s50">Ficha S50 — CausalRAG</h2>
  <p class="cite"><strong>Wang et al.</strong> — <a href="https://arxiv.org/abs/2503.19878">arXiv:2503.19878</a>.</p>
  <ul>
    <li><strong>Problema.</strong> RAG por chunks parte a integridade contextual e depende demais de similaridade semântica.</li>
    <li><strong>Método.</strong> CausalRAG: incorpora grafos causais no retrieve — traça relações causais para preservar continuidade e precisão.</li>
    <li><strong>Dataset / idioma.</strong> Tarefas knowledge-intensive (eval vs RAG e graph-RAG); inglês.</li>
    <li><strong>Métrica + resultado.</strong> Superioridade reportada face a RAG regular e graph-based RAG em várias métricas do paper.</li>
    <li><strong>Limitações.</strong> Domínio não restrito a EHR; construção do grafo causal é parte do método a auditar (ligar a S32).</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Variante de G2: tipo de estrutura (causal vs comunidade vs UMLS) muda o regime — útil no mapa; não cobre IE pt-BR.</li>
  </ul>

  <h2 id="s51">Ficha S51 — Causal-Audit</h2>
  <p class="cite"><strong>Lan et al.</strong> — <a href="https://arxiv.org/abs/2607.15281">arXiv:2607.15281</a> · Findings ACL 2026 (<a href="https://doi.org/10.18653/v1/2026.findings-acl.607">doi</a>). <span class="tag cit">full text</span></p>
  <ul>
    <li><strong>Problema.</strong> QA causal/intervenção com LLMs fica opaco: assunções implícitas, paths não verificáveis, fragilidade sob intervenções (sobretudo context-free).</li>
    <li><strong>Método.</strong> Inferência estruturada em quatro módulos sobre grafo causal explícito; construção <em>target-aware</em>; agregação de evidência por paths (reforço e cancelamento); audit de arestas por probing contrafactual. Decoding determinístico (temp=0); resposta forçada more/less.</li>
    <li><strong>Dataset / idioma.</strong> Três benchmarks unificados: DDXPlus-CausalEffect (médico), WIQA direction subset, CauseNet-derived; inglês.</li>
    <li><strong>Métrica + resultado (full text).</strong> Accuracy best-of-multiple-attempts. Em WIQA vs CDCR-SFT (método com fine-tune de DAG): Llama-3.1-8B 55,66→67,92 (+12,3); Mistral-7B 44,81→65,09 (+20,3) — sem fine-tune de tarefa. CoT/GoT/ToT livres são instáveis e por vezes piores que predicção directa em domínio médico; o grafo explícito + audit estabiliza.</li>
    <li><strong>Limitações (autores).</strong> Herda ruído de open IE; relações negativas/inibitórias podem estar sub-representadas quando arestas inibitórias são raras. Setting context-free ≠ prontuário multidocumento.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Par com S32: um audita candidatos text-mined em EHR; o outro força paths contrafactuais auditáveis. Juntos definem o standard de G3 a importar para IE→KG clínico PT.</li>
  </ul>

  <h2 id="s52">Ficha S52 — KAT-GNN</h2>
  <p class="cite"><strong>Lin, Kuo, Wang &amp; Tseng</strong> — <a href="https://arxiv.org/abs/2511.01249">arXiv:2511.01249</a>.</p>
  <ul>
    <li><strong>Problema.</strong> EHR heterogéneo e irregular no tempo dificulta predição de risco; falta fundir conhecimento ontológico com dinâmica temporal.</li>
    <li><strong>Método.</strong> KAT-GNN: grafos do paciente por modalidade → arestas ontológicas <a href="https://www.snomed.org/">SNOMED CT</a> + priors de co-ocorrência → transformer time-aware sobre representações do grafo.</li>
    <li><strong>Dataset / idioma.</strong> CAD no Chang Gung Research Database; mortalidade MIMIC-III/IV; inglês/chinês institucional (CGRD).</li>
    <li><strong>Métrica + resultado.</strong> Eval em três tarefas/datasets de risco (números no paper).</li>
    <li><strong>Limitações.</strong> Predição estruturada, não QA GraphRAG sobre notas livres; não PT.</li>
    <li><strong>Gap residual (esta pesquisa).</strong> Junta G4 (temporal EHR) com ontologia — padrão a contrastar se a contribuição incluir timeline; ainda falta o elo IE de narrativa pt-BR.</li>
  </ul>

  <p class="foot"><a href="/pesquisa/">índice</a> · <a href="/pesquisa/bibliografia">bibliografia</a> · <a href="/pesquisa/survey/gaps_residuais">gaps</a> · <a href="/pesquisa/survey/sintese">síntese</a>. 20/11/2026 · revista 28/11/2026 (S01–S52; full text S20/S32/S39/S51).</p>

</div>
