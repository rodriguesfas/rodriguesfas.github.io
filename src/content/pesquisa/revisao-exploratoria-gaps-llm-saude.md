---
title: "Revisão exploratória — gaps em LLMs na saúde (2023–2026)"
sidebarLabel: "Revisão exploratória — gaps em LLMs n…"
order: 4
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Orientada a <em>research gaps</em> · não é revisão sistemática concluída · 7/11/2026</p>

  <div class="box">
    <p>Levantamento para encontrar problemas que reúnam três condições: (1) relevância científica — dificuldade documentada e ainda mal resolvida; (2) viabilidade experimental — hipótese, experimento, métrica; (3) aplicabilidade tecnológica — conhecimento transferível a um registo clínico, sem transformar a tese em desenvolvimento comercial.</p>
    <p>A questão não é se LLMs respondem a perguntas médicas — isso já está demonstrado. A questão é <strong>em que condições falham</strong>, porquê, e como demonstrar experimentalmente uma solução melhor. Mapa SLP: <a href="/pesquisa/slp_mapa_conceitual">mapa conceitual</a>. Linhas da matriz: <a href="/pesquisa/matriz_oportunidades">matriz</a>.</p>
  </div>

  <h2>1. Sete frentes</h2>
  <table>
    <thead>
      <tr><th>Frente</th><th>Problema científico central</th></tr>
    </thead>
    <tbody>
      <tr><td>LLMs clínicos</td><td>Confiabilidade das respostas / notas médicas</td></tr>
      <tr><td>RAG em saúde</td><td>Recuperação e fundamentação em evidências</td></tr>
      <tr><td>Dados de prontuários</td><td>Extracção e estruturação</td></tr>
      <tr><td>Modelos especializados</td><td>Adaptação ao português médico brasileiro</td></tr>
      <tr><td>Modelos pequenos</td><td>Eficiência e execução local</td></tr>
      <tr><td>Agentes clínicos</td><td>Coordenação de tarefas e segurança</td></tr>
      <tr><td>Avaliação científica</td><td>Como medir qualidade, segurança e utilidade clínica</td></tr>
    </tbody>
  </table>

  <h2>2. O que a literatura recente documenta</h2>

  <h3>2.1 Confiabilidade e avaliação</h3>
  <p class="cite"><strong>Bedi et al.</strong> — <a href="https://doi.org/10.1001/jama.2024.21700">JAMA</a> (online out/2024; JAMA 2025). Revisão sistemática de 519 estudos (jan/2022–fev/2024). Apenas 5% usaram dados reais de atendimento; 95,4% centraram-se em acurácia; calibração/incerteza em 1,2%; fairness/bias/toxicity pouco frequentes. Predomínio de exames e diagnóstico; sumarização e diálogo raros.</p>
  <p><em>Gap documentado:</em> avaliar quando o modelo não sabe, quando os dados não bastam, e risco de dano — não só se a resposta «acerta».</p>

  <p class="cite"><strong>Asgari et al.</strong> — <a href="https://doi.org/10.1038/s41746-025-01670-7">npj Digital Medicine, 2025</a>. Framework de segurança clínica e alucinação em sumarização (CREOLA). 12 999 frases anotadas por clínicos, 18 configurações: alucinações 1,47% (44% major); omissões 3,45% (16,7% major). Tipologia: fabricação, negação, causalidade, contextual. Omissões mais frequentes; alucinações mais graves.</p>
  <p><em>Gap documentado:</em> gravidade clínica do erro e omissão — não só «errado/certo».</p>

  <p class="cite"><strong>Cocchieri et al.</strong> — <a href="https://aclanthology.org/2026.acl-long.1365/">ACL 2026</a>. Benchmark MedQAbstain: LLMs quase nunca se abstêm sob incerteza médica; overcommit mesmo com pergunta ocultada.</p>
  <p><em>Gap documentado:</em> mecanismos de abstenção / pedir mais informação / não produzir resposta.</p>

  <h3>2.2 RAG e fundamentação</h3>
  <p class="cite"><strong>Amugongo et al.</strong> — <a href="https://doi.org/10.1371/journal.pdig.0000877">PLOS Digital Health, jun/2025</a>. Revisão sistemática (70 estudos). 78,9% datasets em inglês, 21,1% em chinês; GPT-3.5/4 predominantes; falta de frameworks padronizados de avaliação de RAG clínico; ética pouco avaliada.</p>
  <p><em>Gap documentado:</em> avaliação em camadas (retrieve, qualidade da evidência, geração, segurança) — não só qualidade textual.</p>

  <p class="cite"><strong>Garcia et al.</strong> — <a href="https://aclanthology.org/2026.propor-2.18/">PROPOR 2026</a>. RAG em &gt;7 000 bulas brasileiras + benchmark Revalida/Fuvest. F1 em perguntas de medicamento: 0,276 → 0,412 com retrieve. Retrieve ingénuo <strong>não</strong> melhora de forma consistente o raciocínio clínico complexo; identifica <em>retrieval-induced anchoring bias</em>. Retrieve adaptativo/critique: até 54,25% no benchmark clínico.</p>
  <p><em>Gap documentado:</em> quando a recuperação ajuda e quando introduz ruído — política adaptativa, não «sempre RAG».</p>

  <h3>2.3 Longitudinalidade / temporalidade</h3>
  <p class="cite"><strong>Cui et al. (TIMER)</strong> — <a href="https://doi.org/10.1038/s41746-025-01965-9">npj Digital Medicine, set/2025</a>. LLMs falham em raciocínio temporal em EHRs multi-visita. MedAlign: viés de recência (≈55% das perguntas nos últimos 25% da trajetória). TIMER: instruction tuning com pares ligados a timestamps; ganhos reportados em completude/correctness face a baselines médicos.</p>
  <p><em>Gap documentado:</em> integrar informação distribuída no tempo sem perder evolução. <strong>Atenção:</strong> temporalidade já é linha activa — não basta «um LLM que compreende a evolução»; a contribuição tem de ser mais específica (ex.: temporalidade + proveniência + contradição + incerteza).</p>

  <h3>2.4 Português brasileiro</h3>
  <p class="cite"><strong>Farber et al. (MedPT)</strong> — <a href="https://aclanthology.org/2026.lrec-1.190/">LREC 2026</a>. 384 095 pares Q&amp;A reais paciente–médico; &gt;3 200 condições; ~57M tokens. Modelo 1,7B com F1 94% em classificação de 20 especialidades. <strong>Já não se sustenta</strong> a tese genérica «faltam grandes bases de QA médico em PT-BR».</p>
  <p><em>Oportunidade restante:</em> tarefas mais complexas — longitudinal, extracção contextual, confiabilidade — não mais um dataset de QA.</p>

  <p class="cite"><strong>Jesus et al.</strong> — <a href="https://www.scielosp.org/article/csp/2026.v42/e00145025/">Cadernos de Saúde Pública, 2026</a>. Extracção estruturada de notas PT-BR (cardiologia e infectologia) com cinco LLMs; Qwen-32B no topo (balanced accuracy ≈0,89–0,91). Falhas em variáveis contextuais, pouco frequentes ou ambíguas.</p>
  <p><em>Gap documentado:</em> extracção quando a informação é implícita, negada, hipotética ou terminologicamente ambígua.</p>

  <h3>2.5 Modelos pequenos / locais</h3>
  <p class="cite"><strong>Garg et al.</strong> — <a href="https://arxiv.org/abs/2504.17119">arXiv:2504.17119</a> (2025). Survey abrangente de SLMs (&lt;10B) em saúde (privacidade on-prem, quantização, fine-tuning e custo). Em paralelo, benchmarks em português (<a href="https://doi.org/10.2196/89839">Fernandes da Silva et al., JMIR MedEdu 2026</a>) mostram SLMs puros 12–15&nbsp;pp atrás dos modelos de fronteira: eficiência ≠ confiabilidade. Síntese completa de saturação e lacunas em <a href="/pesquisa/panorama-surveys-lacunas-2026">surveys 2025–2026 e lacunas</a> e entradas na <a href="/pesquisa/bibliografia">bibliografia (§3c)</a>.</p>
  <p><em>Gap documentado (direcção):</em> SLMs em tarefas clínicas complexas com avaliação de segurança e suporte simbólico — não só custo.</p>

  <h2>3. Síntese — gaps com evidência (intersecções)</h2>
  <table>
    <thead>
      <tr><th>Gap (candidato)</th><th>Evidência âncora</th><th>IDs matriz</th><th>Potencial*</th></tr>
    </thead>
    <tbody>
      <tr><td>Raciocínio temporal em prontuários</td><td>TIMER</td><td>O06, O19</td><td>Muito alto — mas já disputado; precisa de ângulo fino</td></tr>
      <tr><td>Fundamentação / rastreabilidade</td><td>Amugongo; Garcia (bias de retrieve)</td><td>O07, O08, O09</td><td>Muito alto</td></tr>
      <tr><td>Abstenção sob incerteza</td><td>MedQAbstain; Bedi (1,2% calibração)</td><td>O08, O16</td><td>Muito alto</td></tr>
      <tr><td>Gravidade de alucinação / omissão em documentação</td><td>Asgari / CREOLA</td><td>O03</td><td>Muito alto</td></tr>
      <tr><td>Extracção contextual PT-BR</td><td>Jesus et al.; MedPT fecha QA genérico</td><td>O01, O04</td><td>Alto</td></tr>
      <tr><td>SLMs em tarefas clínicas complexas</td><td>direcção surveys 2026</td><td>O12, O14, O15</td><td>Alto</td></tr>
      <tr><td>Contradições temporais + proveniência</td><td>intersecção TIMER × Asgari × RAG</td><td>O10, O19</td><td>Alto (pouco isolado na literatura)</td></tr>
    </tbody>
  </table>
  <p>*Avaliação estratégica desta nota — não métrica publicada. Os gaps mais interessantes estão nas <strong>intersecções</strong>, não nas linhas isoladas.</p>

  <div class="box warn">
    <p><strong>Antes de declarar lacuna fechada:</strong> temporalidade, RAG, segurança, PT-BR e SLMs <em>já têm</em> trabalhos fortes. Originalidade = o que se demonstra a mais face a TIMER, MedPT, Garcia, Asgari, Jesus, MedQAbstain. Intersecções prioritárias a confrontar: (1) temporalidade + rastreabilidade; (2) temporalidade + contradições; (3) RAG + incerteza + abstenção; (4) PT-BR + prontuários longitudinais; (5) SLMs + segurança clínica.</p>
  </div>

  <h2>4. Três propostas que emergem (ainda candidatas)</h2>

  <h3>A — Compreensão longitudinal e rastreável de prontuários</h3>
  <p><strong>Problema científico:</strong> integrar informação clínica distribuída no tempo, preservar origem temporal, detectar mudanças — sem perder proveniência nem marcar contradições.</p>
  <p><strong>Pergunta:</strong> como arquitecturas híbridas (LLM + retrieve + representação temporal + verificação) melhoram precisão, rastreabilidade e confiabilidade da compreensão longitudinal?</p>
  <p><strong>Hipótese:</strong> recuperação contextual + modelo temporal estruturado + verificação de evidências reduz erros de interpretação, omissões e contradições face a LLM/RAG convencionais.</p>
  <p><strong>Contribuição possível:</strong> arquitectura; ligação afirmação↔evidência↔tempo; detecção de contradição temporal; benchmark longitudinal em PT-BR (se os dados o permitirem).</p>
  <p><strong>Transferência:</strong> histórico do paciente, evolução, preparação de resumo para consulta.</p>
  <p><strong>Posição:</strong> candidata preferencial <em>se</em> o ângulo face ao TIMER for delimitado (rastreabilidade + contradição + incerteza, não «mais um temporal LLM»).</p>

  <h3>B — Confiabilidade e incerteza em RAG clínico</h3>
  <p><strong>Problema científico:</strong> retrieve relevante ≠ resposta correcta, evidência suficiente, nem reconhecimento de conflito.</p>
  <p><strong>Pergunta:</strong> como avaliar suficiência, consistência e confiabilidade das evidências <em>antes</em> de gerar?</p>
  <p><strong>Hipótese:</strong> retrieve híbrido/adaptativo + verificação + detecção de conflito + abstenção reduz respostas sem sustentação (Garcia: anchoring; Cocchieri: overcommit).</p>
  <p><strong>Contribuição possível:</strong> mecanismo de evidência; conflito; incerteza; abstenção; benchmark de confiabilidade.</p>
  <p><strong>Transferência:</strong> assistente de conhecimento / busca grounded.</p>

  <h3>C — Modelos compactos para compreensão/estruturação clínica em PT-BR</h3>
  <p><strong>Problema científico:</strong> SLMs têm custo/privacidade, mas falham em tarefas clínicas complexas com segurança.</p>
  <p><strong>Pergunta:</strong> como adaptar/combinar modelos compactos para compreensão e estruturação em PT-BR com eficiência e confiabilidade?</p>
  <p><strong>Hipótese:</strong> arquitectura especializada (SLM + retrieve + verificação) compete em tarefas delimitadas com menos recurso.</p>
  <p><strong>Contribuição possível:</strong> estratégias de especialização; FT vs RAG vs híbrido; quantização; Pareto qualidade×memória×latência×segurança.</p>
  <p><strong>Transferência:</strong> inferência local / perímetro da clínica.</p>

  <h2>5. O que falta para declarar lacuna defensável</h2>
  <ul>
    <li>Ler full texts dos âncoras acima e fichar limitações / trabalhos futuros dos autores.</li>
    <li>Mapear quem já junta temporalidade + citação + abstenção (se existir, reposicionar A).</li>
    <li>Matriz bibliográfica artigo a artigo (DOI, dataset, idioma, métricas, gap residual) — próxima etapa estruturada.</li>
    <li>Decidir dependência de dados clínicos reais (Bedi: 5% usam) vs. sintético/anonimizado.</li>
    <li>Inventário de benchmarks com desempenho insatisfatório (MedHopQA, DRAGON, ClinIQLink, etc.) — ver <a href="/pesquisa/estrategia_benchmarks_desafios">estratégia por benchmarks</a>; não substitui esta revisão.</li>
  </ul>

  <p class="foot">Entradas na <a href="/pesquisa/bibliografia">bibliografia</a>. Actualização da <a href="/pesquisa/matriz_oportunidades">matriz</a> com estas evidências. Formulação condensada em <a href="/pesquisa/temas_clinico_llm">linhas / propostas candidatas</a>. Via complementar: <a href="/pesquisa/estrategia_benchmarks_desafios">desafios em benchmarks</a>. Nota exploratória — 7/11/2026.</p>

</div>
