---
title: "Survey — corpora e datasets em português"
sidebarLabel: "Survey — corpora e datasets em português"
order: 4
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Recursos para a secção PT do survey e para a lista ≥3 datasets · 20/11/2026</p>

  <div class="box">
    <p>Inventário de corpora/datasets clínicos ou biomédicos em português (prioridade BR). Cada entrada nova com DOI entra também na <a href="/pesquisa/bibliografia">bibliografia</a>.</p>
  </div>

  <h2>Inventário</h2>
  <table>
    <thead>
      <tr>
        <th>Recurso</th>
        <th>Ano</th>
        <th>Conteúdo</th>
        <th>Acesso</th>
        <th>Uso no recorte</th>
        <th>Acesso estável</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>SemClinBr</strong> — Oliveira et al.</td>
        <td>2022</td>
        <td>1000 notas clínicas multi-instituição / multi-especialidade; 65 117 entidades; 11 263 relações; cues de negação; abreviaturas</td>
        <td>Pedido formal (formulário no repo)</td>
        <td>Base forte para IE e construção de grafo em PT-BR; semente S01</td>
        <td><a href="https://doi.org/10.1186/s13326-022-00269-1">doi</a> · <a href="https://github.com/HAILab-PUCPR/SemClinBr">GitHub</a></td>
      </tr>
      <tr>
        <td><strong>BRATECA</strong> — Dias &amp; Ulbrich</td>
        <td>2022</td>
        <td>&gt;70k admissões; &gt;2,5M notas + exames + prescrições (10 hospitais)</td>
        <td>PhysioNet credenciado</td>
        <td>Escala EHR pt-BR sem gold IE; ficha S43</td>
        <td><a href="https://doi.org/10.13026/ay8n-qf21">doi</a> · <a href="https://physionet.org/content/brateca/1.1/">PhysioNet</a></td>
      </tr>
      <tr>
        <td><strong>Anafilaxia pt-BR</strong> — Machado et al.</td>
        <td>2026</td>
        <td>969 notas (sintético + casos + SemClinBr); ~5% positivos</td>
        <td>Ver PROPOR</td>
        <td>Classificação documental; ficha S45</td>
        <td><a href="https://aclanthology.org/2026.propor-2.15/">ACL</a></td>
      </tr>
      <tr>
        <td><strong>LusoClin</strong> — Lopes &amp; Félix</td>
        <td>2026</td>
        <td>Notas clínicas sintéticas PT-EU para IR</td>
        <td>Público (paper)</td>
        <td>Contraste EU; ficha S36</td>
        <td><a href="https://arxiv.org/abs/2611.23454">arXiv</a></td>
      </tr>
      <tr>
        <td><strong>ClinicalBr</strong> — Souza et al.</td>
        <td>2026</td>
        <td>2 892 casos SciELO; tarefas clínicas PT∥EN</td>
        <td>Ver paper</td>
        <td>Benchmark LLM (não IE gold); ficha S35</td>
        <td><a href="https://arxiv.org/abs/2606.07853">arXiv</a></td>
      </tr>
      <tr>
        <td><strong>NestedClinBr</strong> — Schneider et al. / HAILab</td>
        <td>~2025</td>
        <td>126 notas cardio; nested + discontinuous; Problem/Treatment/Test/Anatomy</td>
        <td>Público (BRAT + HF)</td>
        <td>IE estruturada difícil em PT-BR; par com <a href="https://github.com/HAILab-PUCPR/BioNestedNER">BioNestedNER</a></td>
        <td><a href="https://github.com/HAILab-PUCPR/NestedClinBr">GitHub</a> · <a href="https://huggingface.co/datasets/pucpr-br/nestedclinbr">HF</a></td>
      </tr>
      <tr>
        <td><strong>PortugueseClinicalNER</strong> — Lopes et al.</td>
        <td>2019</td>
        <td>281 casos clínicos neurologia (Sinapse / PT europeu)</td>
        <td>Pedido / GitHub</td>
        <td>NER clínico PT (EU); contraste com SemClinBr BR</td>
        <td><a href="https://aclanthology.org/W19-5024/">ACL</a> · <a href="https://github.com/fabioacl/PortugueseClinicalNER">GitHub</a></td>
      </tr>
      <tr>
        <td><strong>MedPT</strong> — Farber et al.</td>
        <td>2026</td>
        <td>384 095 Q&amp;A médico PT-BR</td>
        <td>Ver ACL / repositório do paper</td>
        <td>QA / especialidade; não substitui IE anotada</td>
        <td><a href="https://aclanthology.org/2026.lrec-1.190/">ACL</a></td>
      </tr>
      <tr>
        <td><strong>Sepse — resumos de alta</strong> — Silva &amp; Pazin-Filho</td>
        <td>2025</td>
        <td>200 resumos anonimizados PT-BR + variáveis estruturadas</td>
        <td>Dataverse / Data in Brief</td>
        <td>Texto real; escopo educativo; sem gold de relações rico</td>
        <td><a href="https://doi.org/10.1016/j.dib.2025.111804">doi</a></td>
      </tr>
      <tr>
        <td><strong>Bulas + Revalida</strong> — Garcia et al. (PROPOR)</td>
        <td>2026</td>
        <td>&gt;7 000 bulas; benchmark clínico de exame</td>
        <td>Ver paper</td>
        <td>RAG em medicamento; anchoring bias</td>
        <td><a href="https://aclanthology.org/2026.propor-2.18/">ACL</a></td>
      </tr>
      <tr>
        <td><strong>Bulario2018PT-br</strong> — Cunha et al.</td>
        <td>2018</td>
        <td>Bulas de bulario.com (JSON/XLSX)</td>
        <td>Público no GitHub</td>
        <td>Corpus histórico de bulas PT</td>
        <td><a href="https://github.com/LaCAfe/Bulario2018PT-br">GitHub</a></td>
      </tr>
      <tr>
        <td><strong>bulario-anvisa-extrator</strong> — Silva et al.</td>
        <td>2026</td>
        <td>Extracção PDF Anvisa + classificação de interações</td>
        <td>Código + Zenodo</td>
        <td>Pipeline reproduzível sobre Bulário Eletrônico</td>
        <td><a href="https://github.com/sr-elivan/bulario-anvisa-extrator">GitHub</a> · <a href="https://doi.org/10.5281/zenodo.24205712">Zenodo</a></td>
      </tr>
      <tr>
        <td><strong>ClinicalBenchPT</strong> — HAILab</td>
        <td>—</td>
        <td>8 datasets / 5 tarefas (QA, MC, classif., sumarização, NER)</td>
        <td>Scripts públicos; raw à parte</td>
        <td>Harness unificado PT clínico; inclui SemClinBr</td>
        <td><a href="https://github.com/HAILab-PUCPR/clinicalbenchpt">GitHub</a></td>
      </tr>
      <tr>
        <td><strong>Notas hospitalares</strong> — Jesus et al. (CSP)</td>
        <td>2026</td>
        <td>Extracção em cardiologia/infectologia (benchmark de LLMs)</td>
        <td>Ver paper / instituição</td>
        <td>Extracção contextual; implícito/ambíguo</td>
        <td><a href="https://www.scielosp.org/article/csp/2026.v42/e00145025/">SciELO</a></td>
      </tr>
      <tr>
        <td>Dataset entidades/relações (colaboração SC / GitHub)</td>
        <td>—</td>
        <td>Anotação clínica de entidades e relações (detalhe a arquivar)</td>
        <td>GitHub — <em>URL em falta no registo admin</em></td>
        <td>Base inicial referida para qualificação; fichar assim que o link estiver guardado</td>
        <td>pendente</td>
      </tr>
    </tbody>
  </table>

  <h2>Modelos / tooling PT clínico (HAILab) — referência rápida</h2>
  <ul>
    <li><a href="https://github.com/HAILab-PUCPR/BioBERTpt">BioBERTpt</a> · <a href="https://github.com/HAILab-PUCPR/CardioBERTpt">CardioBERTpt</a> · <a href="https://github.com/HAILab-PUCPR/MED-LLM-BR">MED-LLM-BR</a> · <a href="https://github.com/HAILab-PUCPR/gpt2-bio-pt">GPT2-Bio-Pt</a></li>
    <li><a href="https://github.com/HAILab-PUCPR/ENTClinPT">ENTClinPT</a> · <a href="https://github.com/HAILab-PUCPR/QA-BioBERTpt">QA-BioBERTpt</a> · <a href="https://github.com/HAILab-PUCPR/portuguese-clinical-pos-tagger">POS Flair clínico</a> · <a href="https://github.com/HAILab-PUCPR/nlp-portuguese-chunking">chunking NP</a></li>
  </ul>

  <h2>Infra PT geral (triagem <a href="https://github.com/ajdavidl/Portuguese-NLP">Portuguese-NLP</a>)</h2>
  <ul>
    <li>Encoders: <a href="https://huggingface.co/neuralmind/bert-base-portuguese-cased">BERTimbau</a> · <a href="https://huggingface.co/PORTULAN/albertina-ptbr">Albertina PT-BR</a></li>
    <li>IE/relações: <a href="https://www.linguateca.pt/HAREM/">HAREM</a> · <a href="https://huggingface.co/datasets/ju-resplande/rebel-pt">REBEL-PT</a> · <a href="https://github.com/davidsbatista/Annotated-Semantic-Relationships-Datasets">relações anotadas</a></li>
    <li>KG léxico: <a href="https://github.com/own-pt/openWordnet-PT">OpenWordnet-PT</a> · <a href="http://ontopt.dei.uc.pt/">Onto.PT</a> · <a href="https://conceptnet.io/">ConceptNet</a></li>
    <li>IR/RAG: <a href="https://huggingface.co/datasets/unicamp-dl/quati">Quati</a> · <a href="https://huggingface.co/datasets/unicamp-dl/mmarco">mMARCO</a></li>
    <li>Pipeline: <a href="https://spacy.io/models/pt">spaCy PT</a> · <a href="https://stanfordnlp.github.io/stanza/available_models.html">Stanza</a> · <a href="http://www.nilc.icmc.usp.br/macmorpho/">Mac-Morpho</a></li>
  </ul>

  <p class="foot"><a href="/pesquisa/">índice survey</a> · <a href="/pesquisa/bibliografia">bibliografia</a> §4–5. 20/11/2026 · revista 28/11/2026.</p>

</div>
