---
title: "Matriz de oportunidades — exploração ampla"
sidebarLabel: "Matriz de oportunidades — exploração …"
order: 6
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Ainda sem escolha de tema · SLP como mapa + literatura 2023–2026 a preencher · 7/11/2026</p>

  <div class="box">
    <p>Explorar ao máximo nesta fase. Cada linha é uma <strong>oportunidade candidata</strong>, não uma lacuna comprovada nem uma proposta fechada. Colunas «o que a literatura resolveu», «o que falta» e «evidência» começam vazias ou provisórias até a busca em <a href="https://ieeexplore.ieee.org/">IEEE Xplore</a>, <a href="https://dl.acm.org/">ACM DL</a>, <a href="https://aclanthology.org/">ACL Anthology</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a> e <a href="https://arxiv.org/">arXiv</a> (2023–2026).</p>
    <p>Mapa conceitual: <a href="/pesquisa/slp_mapa_conceitual">SLP</a>. Tríade e ordem: <a href="/pesquisa/ordem_problema_primeiro">problema primeiro</a>. Sintomas industriais alimentam a coluna «aplicabilidade», não substituem evidência científica.</p>
  </div>

  <div class="box warn">
    <p><strong>Estado das células.</strong> <span class="tag pend">a verificar</span> = ainda sem paper recente na coluna. Estas linhas ainda não são lacunas comprovadas. O objectivo desta página é maximizar hipóteses de oportunidade e depois eliminar as que a literatura já resolveu.</p>
  </div>

  <h2>Legenda das linhas de investigação</h2>
  <p>
    <span class="tag l1">L1</span> compreensão / extracção de dados clínicos ·
    <span class="tag l2">L2</span> RAG / fundamentação ·
    <span class="tag l3">L3</span> modelos eficientes / PT / local
  </p>

  <div class="scroll">
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Linha</th>
        <th>Problema identificado</th>
        <th>O que a literatura já resolveu</th>
        <th>O que continua sem solução</th>
        <th>Evidências da lacuna</th>
        <th>Hipótese de pesquisa</th>
        <th>Contribuição original possível</th>
        <th>Aplicabilidade (registo clínico)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="id">O01</td>
        <td><span class="tag l1">L1</span></td>
        <td>Extracção de sintomas, diagnósticos, medicamentos e eventos temporais a partir de notas clínicas em português (muitas vezes abreviadas, com siglas e elipse).</td>
        <td><a href="https://www.scielosp.org/article/csp/2026.v42/e00145025/">Jesus et al. 2026</a> (CSP): benchmark LLM em notas PT-BR cardio/infecto; Qwen-32B ≈0,89–0,91 balanced accuracy. <a href="https://aclanthology.org/2026.lrec-1.190/">MedPT</a> fecha QA genérico PT-BR. OntoILPER (<a href="https://repositorio.ufpe.br/handle/123456789/12425">Lima 2014</a>) em biomedicina.</td>
        <td>Informação implícita, negação, hipotética, ambiguidade terminológica; variáveis raras/contextuais (Jesus). Temporalidade multidocumento.</td>
        <td>Jesus 2026; revisão exploratória §2.4. SLP 21.</td>
        <td>Um pipeline (ou modelo) constrangido a esquema + span supera IE genérica / LLM livre em F1 de entidades/relações/tempo num corpus PT-BR clínico anotado.</td>
        <td>Protocolo + evidência comparativa de IE clínica PT-BR com suporte span.</td>
        <td>Campos estruturados a partir de evolução / mensagem / transcrição no prontuário.</td>
      </tr>
      <tr>
        <td class="id">O02</td>
        <td><span class="tag l1">L1</span></td>
        <td>Correferência e ligação de entidades (paciente, medicamento, procedimento) em narrativas clínicas longas.</td>
        <td><span class="tag pend">a verificar</span> Coref / EL em notas clínicas (sobretudo inglês).</td>
        <td><span class="tag pend">a verificar</span> PT-BR; siglas; múltiplos encontros; elipse de sujeito.</td>
        <td><span class="tag pend">a verificar</span> SLP cap. 24 + papers recentes.</td>
        <td>Linker clínico especializado reduz erro de atribuição de menções face a coref genérico em português.</td>
        <td>Método e avaliação de coref/EL em notas PT-BR longitudinais.</td>
        <td>Contexto do paciente sem misturar encontros; pré-processamento de RAG.</td>
      </tr>
      <tr>
        <td class="id">O03</td>
        <td><span class="tag l1">L1</span></td>
        <td>Fidelidade da nota gerada (SOAP/anamnese) à transcrição: o modelo inventa o que a consulta não disse.</td>
        <td><a href="https://doi.org/10.1038/s41746-025-01670-7">Asgari et al. 2025</a> (CREOLA): taxonomia + gravidade; 1,47% alucinação (44% major), 3,45% omissão; fabricação/negação/causalidade/contexto.</td>
        <td>Protocolo span-a-span + gravidade em PT-BR; omissão major vs alucinação; transferência do framework CREOLA.</td>
        <td>Asgari 2025; Bedi 2024/25 (pouca sumarização nas evals). SLP 10–11.</td>
        <td>Geração com slot+span reduz afirmações sem suporte face à geração livre, com cobertura aceitável dos campos obrigatórios.</td>
        <td>Protocolo de fidelidade + tipologia de erros de invenção em notas geradas.</td>
        <td>Extensão de prontuário; estruturar e validar nota a partir da transcrição.</td>
      </tr>
      <tr>
        <td class="id">O04</td>
        <td><span class="tag l1">L1</span></td>
        <td>Normalização de texto clínico abreviado (siglas, abreviaturas, tempo) sem inventar predicado clínico.</td>
        <td><span class="tag pend">a verificar</span> Expansão de abreviaturas clínicas; text normalization.</td>
        <td><span class="tag pend">a verificar</span> PT-BR consultório; contrato anti-invenção.</td>
        <td><span class="tag pend">a verificar</span></td>
        <td>Normalização lexical/temporal com restrição de fidelidade supera expansão livre em taxa de invenção.</td>
        <td>Método e métrica de normalização fiel em PT-BR clínico.</td>
        <td>Pré-processamento de notas e mensagens antes de IE/RAG.</td>
      </tr>
      <tr>
        <td class="id">O05</td>
        <td><span class="tag l1">L1</span></td>
        <td>Diarização / rotulagem Médico vs Paciente em texto já transcrito (não só áudio).</td>
        <td><span class="tag pend">a verificar</span> Speaker diarization; role labeling em diálogos clínicos.</td>
        <td><span class="tag pend">a verificar</span> Erro de papel propaga-se à nota; PT e overlapping.</td>
        <td><span class="tag pend">a verificar</span></td>
        <td>Classificador de papel no turno reduz erro de atribuição face a heurística, medido na nota final.</td>
        <td>Evidência do impacto do role labeling na fidelidade da nota.</td>
        <td>Pré-processamento de transcrição clínica (papel do falante) antes da nota.</td>
      </tr>
      <tr>
        <td class="id">O06</td>
        <td><span class="tag l2">L2</span></td>
        <td>RAG clínico em históricos extensos: precisão cai com temporalidade e contexto do paciente.</td>
        <td><a href="https://doi.org/10.1038/s41746-025-01965-9">TIMER (Cui et al. 2025)</a>: raciocínio temporal em EHR; MedAlign com viés de recência (~55% últimas 25%). <a href="https://doi.org/10.1371/journal.pdig.0000877">Amugongo 2025</a>: RAG saúde, eval pouco padronizada.</td>
        <td>Temporalidade + proveniência + PT-BR longitudinal (TIMER é inglês/institucional). Ângulo fino obrigatório — não «mais um temporal LLM».</td>
        <td>TIMER; Amugongo; revisão §2.3. SLP 11, 21.</td>
        <td>Recuperação sensível a tempo/encontro melhora nDCG / citação correcta face a RAG plano.</td>
        <td>Método de retrieve temporal para prontuário; protocolo de avaliação.</td>
        <td>Busca grounded; pergunta no atendimento com trechos recuperados.</td>
      </tr>
      <tr>
        <td class="id">O07</td>
        <td><span class="tag l2">L2</span></td>
        <td>Respostas clínicas sem fundamentação: difícil verificar a origem (alucinação / falta de citação).</td>
        <td><a href="https://doi.org/10.1371/journal.pdig.0000877">Amugongo 2025</a>: falta eval padronizada de RAG clínico. <a href="https://aclanthology.org/2026.propor-2.18/">Garcia et al. 2026</a>: RAG em bulas PT ajuda factual; retrieve ingénuo pode piorar raciocínio (anchoring).</td>
        <td>Suficiência/consistência da evidência antes de gerar; citação a prontuário vs guidelines; PT longitudinal.</td>
        <td>Amugongo; Garcia PROPOR 2026. SLP 10–11.</td>
        <td>Obrigar citação ao trecho recuperado reduz claims sem suporte face a geração livre.</td>
        <td>Métrica e método de rastreabilidade evidência→resposta em saúde.</td>
        <td>Assistente clínico com citações conferíveis ao prontuário.</td>
      </tr>
      <tr>
        <td class="id">O08</td>
        <td><span class="tag l2">L2</span></td>
        <td>Política retrieve-first: quando gerar, quando só recuperar, quando recusar (pergunta não clínica).</td>
        <td><a href="https://aclanthology.org/2026.acl-long.1365/">MedQAbstain (Cocchieri et al. 2026)</a>: LLMs quase nunca abstêm sob incerteza médica. <a href="https://doi.org/10.1001/jama.2024.21700">Bedi</a>: calibração/incerteza em 1,2% das evals. Garcia: retrieve adaptativo &gt; ingénuo.</td>
        <td>Abstenção + retrieve adaptativo em PT clínico; custo×cobertura×segurança.</td>
        <td>MedQAbstain; Bedi; Garcia; sintoma industrial de retrieve-first.</td>
        <td>Portão (NLI/classificador) + retrieve-first reduz respostas sem suporte e custo sem perda de cobertura clínica.</td>
        <td>Política de geração avaliável; curva cobertura×fidelidade×custo.</td>
        <td>Portão antes de gerar em assistência clínica; decisões tipadas fora do LLM.</td>
      </tr>
      <tr>
        <td class="id">O09</td>
        <td><span class="tag l2">L2</span></td>
        <td>Grounding em guidelines / PCDT / protocolo da clínica vs. corpora de prova (exame).</td>
        <td><span class="tag pend">a verificar</span> Guideline-grounded QA; RAG médico.</td>
        <td><span class="tag pend">a verificar</span> Separar «passar no exame» de «conduta no consultório».</td>
        <td><span class="tag pend">a verificar</span> Observação de grounding exame × protocolo clínico.</td>
        <td>Retrieve sobre PCDT/protocolo melhora adesão a conduta institucional face a KB só de exame.</td>
        <td>Avaliação dual (exame × conduta); método de grounding institucional.</td>
        <td>Corpus da clínica / guidelines; não confundir com exame interno de qualidade.</td>
      </tr>
      <tr>
        <td class="id">O10</td>
        <td><span class="tag l2">L2</span></td>
        <td>RAG sobre segmentos brutos vs. segmentos ligados (coref/EL) no prontuário do paciente.</td>
        <td><span class="tag pend">a verificar</span> Entity-centric retrieval; patient-level QA.</td>
        <td><span class="tag pend">a verificar</span> Ganho mensurável do linker em PT-BR.</td>
        <td><span class="tag pend">a verificar</span></td>
        <td>RAG + linker aumenta precisão do encontro/facto citado face a RAG bruto.</td>
        <td>Evidência causal do linker no retrieve clínico longitudinal.</td>
        <td>«Pergunte sobre este paciente» com trechos certos.</td>
      </tr>
      <tr>
        <td class="id">O11</td>
        <td><span class="tag l2">L2</span> <span class="tag l1">L1</span></td>
        <td>GraphRAG / KG clínico: em que regimes o grafo supera RAG denso? (direcção prioritária em aprofundamento — ver <a href="/pesquisa/estrutura_tese_tres_contribuicoes">3 contribuições</a> e eixo D em <a href="/pesquisa/temas_clinico_llm">temas</a>).</td>
        <td>EN: GraphRAG/MedGraphRAG/MediGRAF/KG-RAG triage; IE→KG multi-LLM; scoping eval (<a href="/pesquisa/survey/matriz_artigos">S19–S34, S39–S42, S48</a>). PT: IE/ontologia/SNOMED/DATASUS KG (<a href="/pesquisa/survey/matriz_artigos#s01">S01</a>, <a href="/pesquisa/survey/matriz_artigos#s43">S43</a>–<a href="/pesquisa/survey/matriz_artigos#s47">S47</a>) — <em>sem</em> GraphRAG sobre IE de notas.</td>
        <td>IE pt-BR→KG consultável; mapa de regimes (S27: GraphRAG ≠ sempre melhor); eval de construção do grafo (S22, S32). Ver <a href="/pesquisa/survey/gaps_residuais">G1–G3</a>.</td>
        <td>Survey S01–S48; gaps G1–G3. Cruzar MedHopQA / ≥3 datasets.</td>
        <td>Em subconjunto de perguntas relacionais/compostas, grafo supera denso; noutros regimes, não — ≥3 datasets (incl. PT).</td>
        <td>Mapa de regimes + método IE→KG/consulta com eval de artefacto.</td>
        <td>Historial estruturado / perguntas sobre o paciente com proveniência; só se a eval mostrar ganho.</td>
      </tr>
      <tr>
        <td class="id">O12</td>
        <td><span class="tag l3">L3</span></td>
        <td>Adaptação de LLMs ao português médico brasileiro com modelos menores e menor custo.</td>
        <td><a href="https://aclanthology.org/2026.lrec-1.190/">MedPT</a>: 1,7B com F1 94% em 20 especialidades (classificação). Jesus 2026: LLMs quantizados em notas hospitalares PT.</td>
        <td>Tarefas complexas (sumarização fiel, longitudinal, segurança) com SLM — não classificação/QA.</td>
        <td>MedPT; Jesus; revisão §2.5. SLP 1–8, 9.</td>
        <td>Modelo especializado menor atinge fidelidade/IE comparável a modelo grande genérico em tarefas clínicas PT, a custo inferior.</td>
        <td>Evidência de especialização eficiente em PT médico.</td>
        <td>Inferência local; menos dependência de API.</td>
      </tr>
      <tr>
        <td class="id">O13</td>
        <td><span class="tag l3">L3</span></td>
        <td>Generalização: alto desempenho num exame interno e queda noutro (HealthQA-BR / Revalida).</td>
        <td><span class="tag pend">a verificar</span> Medical LLM benchmarks; domain shift.</td>
        <td><span class="tag pend">a verificar</span> Causas do gap PT e intervenções que o reduzem sem «treinar o teste».</td>
        <td>Medição industrial de desvio inter-benchmark — sintoma, não paper.</td>
        <td>Avaliação multi-conjunto + retrieve/recusa reduz o desvio inter-benchmarks.</td>
        <td>Diagnóstico do gap + protocolo de avaliação multi-conjunto PT.</td>
        <td>Aceite de qualidade além de um único exame interno.</td>
      </tr>
      <tr>
        <td class="id">O14</td>
        <td><span class="tag l3">L3</span></td>
        <td>Execução local / on-device de apoio clínico: latência, RAM, privacidade vs. qualidade.</td>
        <td><span class="tag pend">a verificar</span> On-device LLMs; clinical decision support edge.</td>
        <td><span class="tag pend">a verificar</span> Que tarefas clínicas cabem no orçamento local sem perder fidelidade.</td>
        <td><span class="tag pend">a verificar</span></td>
        <td>Para um perfil de dispositivo fixo, modelo local atinge limiar de fidelidade em subtarefa X; acima disso, híbrido local+servidor.</td>
        <td>Mapa tarefa×orçamento×fidelidade para saúde em PT.</td>
        <td>Consultório offline / dados no perímetro da clínica.</td>
      </tr>
      <tr>
        <td class="id">O15</td>
        <td><span class="tag l3">L3</span></td>
        <td>Representações mascaradas / encoder clínicos em PT para classificação e IE (não só generativo).</td>
        <td><span class="tag pend">a verificar</span> Clinical BERT e sucessores; MLM domain-adaptive.</td>
        <td><span class="tag pend">a verificar</span> Encoder PT-BR clínico competitivo com LLM generativo em IE/classificação a menor custo.</td>
        <td><span class="tag pend">a verificar</span> SLP cap. 9.</td>
        <td>Encoder adaptado a corpus clínico PT supera encoder genérico e rivaliza LLM em F1 de IE, com menos FLOPs.</td>
        <td>Recurso encoder + evidência de custo-benefício.</td>
        <td>Sidecars CPU (triagem, IE) sem GPU.</td>
      </tr>
      <tr>
        <td class="id">O16</td>
        <td><span class="tag l2">L2</span> <span class="tag l3">L3</span></td>
        <td>Interpretabilidade: explicar porque o modelo atribuiu um slot / uma citação (rascunho SLP cap. 10 incompleto).</td>
        <td><span class="tag pend">a verificar</span> Attribution; rationale generation; XAI clínico.</td>
        <td><span class="tag pend">a verificar</span> Explicação útil ao médico sem ser só saliency cosmético.</td>
        <td><span class="tag pend">a verificar</span> Cap. 10 incompleto no draft 19/08/2026.</td>
        <td>Exigir racional ligado ao span de suporte melhora confiança calibrada e detecção de erro face a caixa-preta.</td>
        <td>Método de explicação ancorada em evidência textual clínica.</td>
        <td>UI de revisão: por que este campo / esta citação.</td>
      </tr>
      <tr>
        <td class="id">O17</td>
        <td><span class="tag l1">L1</span> <span class="tag l2">L2</span></td>
        <td>Anonimização / desidentificação de texto clínico em PT sem destruir utilidade para IE/RAG.</td>
        <td><span class="tag pend">a verificar</span> De-identification; privacy-preserving NLP.</td>
        <td><span class="tag pend">a verificar</span> PT; nomes brasileiros; utilidade residual.</td>
        <td><span class="tag pend">a verificar</span></td>
        <td>Pipeline de desidentificação mantém F1 de IE dentro de δ face ao texto original.</td>
        <td>Avaliação privacidade×utilidade em notas PT.</td>
        <td>Lab de transcrição (anonimizar LGPD); dados de pesquisa.</td>
      </tr>
      <tr>
        <td class="id">O18</td>
        <td><span class="tag l2">L2</span></td>
        <td>Agentes clínicos (cap. 12 SLP ainda não escrito): tool use vs. alucinação de acção.</td>
        <td><span class="tag pend">a verificar</span> LLM agents; tool calling; medical agents 2024–2026.</td>
        <td><span class="tag pend">a verificar</span> Quando o agente invente tool result; governação.</td>
        <td>Cap. 12 ausente no draft 19/08/2026 — só literatura externa.</td>
        <td>Agente com tools clinicamente tipadas + verificação reduz acções inventadas face a agente livre.</td>
        <td>Contrato de agente clínico verificável.</td>
        <td>Agente clínico (CID, TUSS, formulário) com tools tipadas e verificação.</td>
      </tr>
      <tr>
        <td class="id">O19</td>
        <td><span class="tag l1">L1</span></td>
        <td>Extração de relações e eventos temporais (linha do tempo do paciente) a partir de múltiplas evoluções.</td>
        <td><span class="tag pend">a verificar</span> Temporal IE; clinical event extraction.</td>
        <td><span class="tag pend">a verificar</span> Multidocumento; PT; inconsistências entre evoluções.</td>
        <td><span class="tag pend">a verificar</span> SLP 21.</td>
        <td>Modelo temporal multidocumento reconstrói linha do tempo com menos conflitos que IE frase a frase.</td>
        <td>Método e corpus de timeline clínica PT.</td>
        <td>Resumo longitudinal; visão do histórico no prontuário.</td>
      </tr>
      <tr>
        <td class="id">O20</td>
        <td><span class="tag l3">L3</span></td>
        <td>Pós-treino / alinhamento: modelo «útil» vs. modelo «fiel» (preferência do médico ≠ factualidade).</td>
        <td><span class="tag pend">a verificar</span> RLHF/DPO; safety; honesty training.</td>
        <td><span class="tag pend">a verificar</span> Objectivo de alinhamento para fidelidade clínica em PT.</td>
        <td><span class="tag pend">a verificar</span> SLP cap. 8.</td>
        <td>Objectivo de preferência ancorado em suporte span melhora fidelidade face a preferência só de fluência.</td>
        <td>Protocolo de alinhamento para honestidade clínica.</td>
        <td>Menos notas fluentes e factualmente erradas no prontuário.</td>
      </tr>
      <tr>
        <td class="id">O21</td>
        <td><span class="tag l3">L3</span></td>
        <td>SLMs (modelos pequenos) respondendo perguntas médicas corretas em português de saúde: existe pesquisa nessa direção, mas ainda em aberto para QA médico correto, não só classificação.</td>
        <td><a href="https://aclanthology.org/2026.lrec-1.190/">MedPT</a>: 1,7B com F1 94% em 20 especialidades (classificação). Jesus 2026: LLMs quantizados em notas hospitalares PT.</td>
        <td>QA médico correto em PT-BR com modelos pequenos; tarefas complexas (sumarização fiel, longitudinal, segurança) com SLM — não classificação/QA simples.</td>
        <td>MedPT; Jesus; revisão §2.5. SLP 1–8, 9.</td>
        <td>Modelo menor especializado iguala modelo genérico grande em tarefas clínicas PT a custo inferior.</td>
        <td>Evidência de especialização eficiente em PT médico.</td>
        <td>Inferência local; menos dependência de API.</td>
      </tr>
    </tbody>
  </table>
  </div>

  <h2>Preenchimento e eliminação</h2>
  <ol>
    <li>Ler o capítulo SLP correspondente (mapa em <a href="/pesquisa/slp_mapa_conceitual">SLP</a>) e anotar limitações / abertos / restrições / generalização / trabalhos futuros.</li>
    <li>Buscar 2023–2026 nas bases; preencher «resolveu», «falta» e «evidência» com DOI/ACL/arXiv.</li>
    <li>Eliminar linhas cuja lacuna já fechou (viram engenharia / débito de produto).</li>
    <li>Só então condensar 2–3 propostas com problema científico, hipótese, objectivo, método, SoTA e contribuição — sustentadas pela matriz, não por feature request.</li>
  </ol>
  <p>Novas linhas (O21…) entram livremente enquanto a exploração estiver aberta. Fechar tema cedo encolhe o espaço sem evidência.</p>

  <p class="foot">Ligações: <a href="/pesquisa/slp_mapa_conceitual">mapa SLP</a> · <a href="/pesquisa/ordem_problema_primeiro">ordem</a> · <a href="/pesquisa/bibliografia">bibliografia</a> (cada evidência nova entra lá). 7/11/2026.</p>

</div>
