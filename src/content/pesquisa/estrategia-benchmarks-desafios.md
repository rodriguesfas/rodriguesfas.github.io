---
title: "Estratégia — partir de desafios em benchmarks"
sidebarLabel: "Estratégia — partir de desafios em be…"
order: 5
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Complementa a <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão exploratória</a> e a <a href="/pesquisa/ordem_problema_primeiro">ordem problema-primeiro</a> · não as substitui · 7/11/2026</p>

  <div class="box">
    <p>Em vez de começar escolhendo um tema tecnológico (RAG, agentes, modelos pequenos, etc.), uma via paralela é partir de <strong>desafios científicos já formalizados</strong> em benchmarks e datasets nos quais os modelos actuais ainda apresentam desempenho insatisfatório.</p>
    <p>Vantagem para um doutorado: o problema já existe, há dados (ou protocolo de acesso), há trabalhos anteriores para comparação, e dá para medir objectivamente se a contribuição melhorou o estado da arte. Isso é mais defensável do que propor «um novo assistente médico baseado em LLM».</p>
  </div>

  <div class="box warn">
    <p>Esta nota <strong>não substitui</strong> a revisão de gaps, a matriz O01–O20 nem as propostas candidatas A–C. Acrescenta um método de caça: inventário de benchmarks → erros persistentes → gap residual mensurável. A escolha de tema continua aberta até o inventário e o confronto bibliográfico fecharem.</p>
  </div>

  <h2>1. Sequência: problema não resolvido no benchmark</h2>
  <ol>
    <li>Encontrar datasets e benchmarks científicos relevantes (clínico / biomédico / PT-BR).</li>
    <li>Identificar tarefas em que os modelos actuais têm desempenho baixo ou saturado de forma pouco discriminativa.</li>
    <li>Estudar os erros (classes de falha, não só a métrica agregada).</li>
    <li>Isolar quais erros continuam sem solução na literatura recente.</li>
    <li>Desenvolver uma abordagem que ataque uma fatia delimitada desse problema.</li>
    <li>Comparar experimentalmente com os melhores métodos publicados no mesmo protocolo.</li>
  </ol>
  <p>Regra: pontuação baixa <em>não basta</em>. É preciso saber se a dificuldade é científica (não só ruído de anotação), se os dados permitem investigar, e se há espaço para contribuição original face ao que os autores e o leaderboard já cobrem.</p>

  <h2>2. Desafios concretos já localizados</h2>

  <h3>2.1 MedHopQA — raciocínio multi-hop biomédico</h3>
  <p class="cite"><strong>MedHopQA</strong> — <a href="https://doi.org/10.1093/database/baag057">Database (Oxford Academic)</a>, set/2026; shared task <a href="https://www.ncbi.nlm.nih.gov/research/bionlp/medhopqa">BioCreative&nbsp;IX</a>. Benchmark centrado em doença: 1 000 pares Q&amp;A curados por especialistas; cada pergunta exige integrar informação de <em>dois</em> artigos da Wikipedia; resposta em texto livre (não multiple-choice). Quatro modelos de fronteira em zero-shot: acurácia entre 66,3% e 83,4%. Avaliação com sinónimos ontológicos (MONDO, NCBI Gene, Taxonomy); conjunto de teste embutido em 10 000 perguntas no <a href="https://www.codabench.org/">CodaBench</a> para reduzir contaminação.</p>
  <p><em>Limitação explícita / gap residual:</em> domínio Wikipedia (doenças/artigos), não prontuário; a métrica principal não avalia adequadamente a qualidade do raciocínio intermediário. Contribuição possível: mecanismos multi-hop com evidências rastreáveis e avaliação do processo de inferência — sem reinventar o dataset.</p>

  <h3>2.2 DRAGON — NLP clínico em relatórios (holandês)</h3>
  <p class="cite"><strong>Bosma et al.</strong> — <a href="https://doi.org/10.1038/s41746-025-01626-x">npj Digital Medicine, 2025</a>. Benchmark <a href="https://dragon.grand-challenge.org/">DRAGON</a>: 28 tarefas (classificação, regressão, NER) e 28 824 relatórios anotados de cinco centros holandeses. Pré-treino de domínio sobe o score (0,770 vs 0,734 geral). Desempenho forte em 18/28 tarefas; <strong>subpar em 10/28</strong> — os próprios autores marcam onde ainda falta inovação. Foco: curadoria automática de datasets, não geração livre.</p>
  <p><em>Gap residual (interpretação para esta pesquisa):</em> escassez de benchmarks públicos comparáveis noutros idiomas/instituições; generalização entre hospitais, especialidades e línguas — em particular português brasileiro — permanece aberta. Não se pode ler o DRAGON como «já resolveu NLP clínico»; resolveu um recorte holandês e deixou 10 tarefas fracas.</p>

  <h3>2.3 ClinIQLink 2025 — QA médico com resistência a contaminação</h3>
  <p class="cite"><strong>Colelough, Bartels &amp; Demner-Fushman</strong> — <a href="https://aclanthology.org/2025.bionlp-1.32/">BioNLP@ACL 2025</a> (<a href="https://doi.org/10.18653/v1/2025.bionlp-1.32">doi</a>); site <a href="https://cliniqlink.org/">cliniqlink.org</a>. Shared task: 4 978 pares Q&amp;A verificados, ancorados em fontes médicas, nível de clínico geral; sete formatos (V/F, MC, lista, resposta curta, short-inverse, multi-hop, multi-hop-inverse). Task&nbsp;1 automática; Task&nbsp;2 auditoria por painel médico. O conjunto de avaliação <strong>não é público</strong> de propósito — contaminação de benchmarks antigos é premissa de desenho.</p>
  <p><em>Gap residual:</em> métodos robustos de generalização e avaliação de respostas médicas sob protocolo fechado; análise de alucinação pós-hoc (trabalhos derivados no BioNLP 2026). Acesso aos dados: via <a href="https://www.codabench.org/">CodaBench</a> / ambiente controlado — o campo «dataset público?» do inventário fica «parcial / fechado».</p>

  <h3>2.4 MedPT — QA médico em português brasileiro (já saturável em fatias)</h3>
  <p class="cite"><strong>Farber et al.</strong> — <a href="https://aclanthology.org/2026.lrec-1.190/">LREC 2026</a>. 384 095 pares; &gt;3 200 condições; ~57 M tokens. Modelo 1,7B com F1 94% em classificação de 20 especialidades. Fecha a lacuna «não há QA médico massivo em PT-BR».</p>
  <p><em>Gap residual:</em> o que o benchmark <em>ainda não</em> resolve — raciocínio longitudinal, ambiguidade, temporalidade, extracção estruturada com negação/hipótese, incerteza. Usar MedPT como corpus/baseline, não como tese («criar outro QA PT»).</p>

  <h3>2.5 Resumos de alta de sepse (PT-BR) — dados reais, escopo educativo</h3>
  <p class="cite"><strong>Silva &amp; Pazin-Filho</strong> — <a href="https://doi.org/10.1016/j.dib.2025.111804">Data in Brief, 2025</a> (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12269971/">PMC</a>; <a href="https://doi.org/10.7910/DVN/GWNBQQ">Dataverse</a>). 200 resumos de alta anonimizados de pacientes com sepse (Hospital das Clínicas, Ribeirão Preto), com variáveis estruturadas ligadas. Motivação: escassez de texto clínico PT-BR público.</p>
  <p><em>Gap residual / cautela:</em> pensado para ensino de NLP básico (pré-processamento, NER, classificação, tópicos) — não é gold longitudinal anotado para temporalidade. Útil como corpus de exploração e prototipagem; insuficiente sozinho para fechar uma tese de raciocínio clínico longitudinal.</p>

  <h3>2.6 MultiClinAI — NER clínico multilíngue e projecção de anotações</h3>
  <p class="cite"><strong>Gallego Donoso et al.</strong> — shared task <a href="https://temu.bsc.es/MultiClinAI/">MultiClinAI</a> (BSC/TEMU; <a href="https://aclanthology.org/2026.smm4h-1.49/">SMM4H-HeaRD@ACL 2026</a>, <a href="https://doi.org/10.18653/v1/2026.smm4h-1.49">doi</a>; dados <a href="https://doi.org/10.5281/zenodo.18508037">Zenodo</a>). Duas subtarefas: <em>MultiClinNER</em> (extracção DISEASE / SYMPTOM / PROCEDURE em sete línguas) e <em>MultiClinCorpus</em> (gerar corpora comparáveis por projecção a partir de gold em espanhol). Base: DisTEMIST, SympTEMIST, MedProcNER, CardioCCC. 21 equipas / 531 corridas; corpus com &gt;738 k menções revistas.</p>
  <p><em>Gap residual (interpretação para esta pesquisa):</em> português brasileiro <strong>não</strong> está entre as sete línguas. O recurso é âncora de IE clínica multilíngue e de transferência cross-lingual — não fecha NER/IE estruturada em PT-BR; confrontar com <a href="https://doi.org/10.1186/s13326-022-00269-1">SemClinBr</a> e com o inventário em <a href="/pesquisa/survey/corpora_pt">corpora PT</a>.</p>
  <p class="cite">Sistema participante (referência de implementação): <strong>Arnoult, Chen &amp; Vossen</strong> (LotusOrchid / CLTL) — <a href="https://aclanthology.org/2026.smm4h-1.23/">ACL</a> · código <a href="https://github.com/cltl/MultiClinNER-2026">cltl/MultiClinNER-2026</a> · modelos <a href="https://huggingface.co/CLTL-VUAmsterdam/multiClinNER26-xlmrb">XLM-R</a> / <a href="https://huggingface.co/CLTL-VUAmsterdam/multiClinNER26-medroberta.nl">MedRoBERTa.nl</a>. Compara pré-treino genérico vs. médico e monolíngue NL vs. multilíngue; inclui aumento com anotações sintéticas.</p>

  <h2>3. Três tipos de desafio a priorizar</h2>
  <table>
    <thead>
      <tr><th>Tipo</th><th>O que atacar</th></tr>
    </thead>
    <tbody>
      <tr><td>Benchmark com desempenho baixo</td><td>Melhorar uma tarefa em que os melhores métodos publicados ainda falham (ex.: fatias do MedHopQA; 10/28 do DRAGON).</td></tr>
      <tr><td>Benchmark saturado</td><td>Métodos de avaliação que diferenciem capacidade real (raciocínio intermediário, contaminação, abstenção) — não só +1% de acurácia.</td></tr>
      <tr><td>Dataset com limitações conhecidas</td><td>Generalização, idioma, temporalidade, qualidade/cobertura das anotações (ex.: MedPT saturado em fatias fáceis; sepse BR sem gold temporal).</td></tr>
    </tbody>
  </table>
  <p>Exemplo: no <a href="https://doi.org/10.1093/database/baag057">MedHopQA</a>, mesmo modelos avançados erram, e a avaliação actual não mede bem o processo de inferência — oportunidade concreta de método + métrica, não de «mais um chatbot».</p>

  <h2>4. Onde procurar o inventário (20–30 entradas)</h2>
  <ul>
    <li><a href="https://physionet.org/">PhysioNet</a> — MIMIC e correlatos; sinais e registos hospitalares com controlo de acesso.</li>
    <li><a href="https://huggingface.co/datasets">Hugging Face Datasets</a> — benchmarks e corpora reproduzíveis.</li>
    <li><a href="https://biocreative.bioinformatics.udel.edu/">BioCreative</a> / <a href="https://www.ncbi.nlm.nih.gov/research/bionlp/biocreative9">BioCreative&nbsp;IX</a> — shared tasks biomédicos (incl. MedHopQA).</li>
    <li><a href="https://aclanthology.org/">ACL Anthology</a> — benchmarks, BioNLP, LREC, PROPOR.</li>
    <li><a href="https://paperswithcode.com/">Papers with Code</a> — tarefas, leaderboards, código.</li>
    <li><a href="https://dragon.grand-challenge.org/">DRAGON Grand Challenge</a> — tarefas clínicas em relatório.</li>
    <li><a href="https://temu.bsc.es/MultiClinAI/">MultiClinAI</a> (BSC/TEMU) — NER clínico multilíngue e projecção de anotações (SMM4H-HeaRD).</li>
    <li><a href="https://github.com/HAILab-PUCPR/clinicalbenchpt">ClinicalBenchPT</a> (HAILab/PUCPR) — harness PT clínico (8 datasets × 5 tarefas); corpora/modelos irmãos em <a href="/pesquisa/bibliografia">bibliografia</a> §4.</li>
    <li><a href="https://github.com/ajdavidl/Portuguese-NLP">Portuguese-NLP</a> — catálogo de recursos PT; triagem clínica/IE/IR em <a href="/pesquisa/bibliografia">bibliografia</a> §5.</li>
  </ul>

  <h2>5. Ficha-padrão de cada desafio (inventário)</h2>
  <table>
    <thead>
      <tr><th>Campo</th><th>O que descobrir</th></tr>
    </thead>
    <tbody>
      <tr><td>Dataset</td><td>Existe? Público / pedível / fechado (CodaBench)? Licença e IRB?</td></tr>
      <tr><td>Task</td><td>Problema específico (entrada → saída → métrica).</td></tr>
      <tr><td>Baseline SOTA</td><td>Melhor resultado publicado no mesmo split.</td></tr>
      <tr><td>Modelos actuais</td><td>O que frontier / open / SLM fazem no protocolo oficial.</td></tr>
      <tr><td>Erros</td><td>Classes de falha e condições (não só score).</td></tr>
      <tr><td>Gap</td><td>O que os autores e a literatura deixam explícito como não resolvido.</td></tr>
      <tr><td>Experimento</td><td>Como demonstrar melhoria sem mudar a métrica a meio.</td></tr>
      <tr><td>Transferência</td><td>Há caminho para registo clínico / extracção / síntese — sem virar roadmap comercial.</td></tr>
    </tbody>
  </table>

  <h2>6. Intersecções a privilegiar no inventário</h2>
  <ol>
    <li><strong>Clinical temporal reasoning</strong> — evolução do paciente no tempo (confrontar com <a href="https://doi.org/10.1038/s41746-025-01965-9">TIMER</a> e EMNLP 2025).</li>
    <li><strong>Clinical information extraction</strong> — contexto, negação, temporalidade (confrontar com <a href="https://www.scielosp.org/article/csp/2026.v42/e00145025/">Jesus et al.</a> e DRAGON).</li>
    <li><strong>Biomedical multi-hop reasoning</strong> — integração multi-fonte (MedHopQA).</li>
    <li><strong>Clinical uncertainty</strong> — insuficiência, contradição, abstenção (<a href="https://aclanthology.org/2026.acl-long.1365/">MedQAbstain</a>, CREOLA).</li>
    <li><strong>Low-resource clinical NLP</strong> — PT-BR + modelos menores (MedPT, sepse BR, Garcia PROPOR).</li>
  </ol>
  <p>As duas primeiras são as que mais facilmente geram contribuição científica <em>e</em> transferência para compreensão de prontuário. A proposta de trabalho seguinte: inventário de 20–30 benchmarks fichados; filtrar cinco com gap residual forte; aprofundar full texts; só então reposicionar ou descartar A–C.</p>

  <p class="foot">Complementa <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão exploratória</a> · <a href="/pesquisa/matriz_oportunidades">matriz</a> · <a href="/pesquisa/temas_clinico_llm">propostas A–C</a> · entradas novas em <a href="/pesquisa/bibliografia">bibliografia</a> §3. Nota de 7/11/2026 · revista 28/11/2026 (MultiClinAI).</p>

</div>
