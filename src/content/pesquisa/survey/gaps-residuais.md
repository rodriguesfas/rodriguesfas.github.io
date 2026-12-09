---
title: "Survey — gaps residuais (filtro O01–O20)"
sidebarLabel: "Survey — gaps residuais"
order: 5
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Filtro 28/11/2026 · revista 29/11/2026 · evidência nas fichas <a href="/pesquisa/survey/matriz_artigos">S01–S52</a> · candidatos em <a href="/pesquisa/matriz_oportunidades">O01–O20</a> · manuscript BMC em <code>survey/manuscript/bmc/</code></p>

  <div class="box">
    <p>Depois da 1.ª passagem (PubMed/arXiv A–C + PROPOR/ACM-IEEE amostral) e da densificação do manuscript (~11k palavras), estes são os <strong>gaps residuais fortes</strong> para a contribuição de método — não uma lista de features. Cada gap cita fichas e linhas O. Linhas O sem suporte no survey ficam de fora ou marcadas como laterais.</p>
  </div>

  <h2>1. Quatro gaps prioritários</h2>

  <h3 id="g1">G1 — IE clínica pt-BR → KG operacional + consulta</h3>
  <p><span class="tag l1">L1</span> <span class="tag l2">L2</span> · ancora em <strong>O11</strong> (+ O01 residual de relações)</p>
  <ul>
    <li><strong>O que a literatura fechou.</strong> NER/relações flat em SemClinBr (<a href="/pesquisa/survey/matriz_artigos#s01">S01</a>); nested (<a href="/pesquisa/survey/matriz_artigos#s13">S13</a>); teto NER actualizado (<a href="/pesquisa/survey/matriz_artigos#s38">S38</a>); ontologia leve (<a href="/pesquisa/survey/matriz_artigos#s44">S44</a>); normalização SNOMED (<a href="/pesquisa/survey/matriz_artigos#s46">S46</a>); KG terminológico DATASUS (<a href="/pesquisa/survey/matriz_artigos#s47">S47</a>); escala BRATECA sem gold (<a href="/pesquisa/survey/matriz_artigos#s43">S43</a>).</li>
    <li><strong>O que continua aberto.</strong> Pipeline ponta-a-ponta: menções/relações em notas pt-BR → grafo de paciente/encontro consultável (SPARQL/Cypher/GraphRAG) com proveniência. Em EN já há IE→KG (<a href="/pesquisa/survey/matriz_artigos#s39">S39</a>), GraphRAG médico (<a href="/pesquisa/survey/matriz_artigos#s20">S20</a>–<a href="/pesquisa/survey/matriz_artigos#s23">S23</a>, <a href="/pesquisa/survey/matriz_artigos#s48">S48</a> sintético).</li>
    <li><strong>Hipótese de trabalho.</strong> Sobre ≥3 conjuntos (ex. SemClinBr relações + NestedClinBr + fatia longitudinal ou sintético controlado), um método IE→grafo + consulta supera RAG denso em perguntas relacionais/multi-hop, sem regressão material em entity-centric.</li>
  </ul>

  <h3 id="g2">G2 — Mapa de regimes: quando o grafo justifica o custo</h3>
  <p><span class="tag l2">L2</span> · ancora em <strong>O11</strong></p>
  <ul>
    <li><strong>O que a literatura fechou.</strong> GraphRAG base (<a href="/pesquisa/survey/matriz_artigos#s19">S19</a>); ganhos em QA médico EN (<a href="/pesquisa/survey/matriz_artigos#s20">S20</a>, <a href="/pesquisa/survey/matriz_artigos#s24">S24</a>, <a href="/pesquisa/survey/matriz_artigos#s33">S33</a>, <a href="/pesquisa/survey/matriz_artigos#s49">KARE</a>); variantes causais (<a href="/pesquisa/survey/matriz_artigos#s50">CausalRAG</a>); scoping de eval (<a href="/pesquisa/survey/matriz_artigos#s22">S22</a>).</li>
    <li><strong>O que continua aberto.</strong> <a href="/pesquisa/survey/matriz_artigos#s27">S27</a> mostra GraphRAG ↑ especificidade sem ↑ correctness vs RAG em CDS de guidelines — «grafo ≠ sempre melhor». Falta protocolo que delimite regimes (tipo de pergunta, densidade do grafo, custo) em dados clínicos, idealmente com fatia PT.</li>
    <li><strong>Hipótese de trabalho.</strong> Em subconjunto relacional/composto o grafo ganha; em lookup lexical o denso empata ou ganha — relatório de regimes com ≥3 datasets (O11).</li>
  </ul>

  <h3 id="g3">G3 — Avaliação da construção do grafo (não só da resposta)</h3>
  <p><span class="tag l2">L2</span> · ancora em <strong>O11</strong> + rastreio <strong>O07</strong></p>
  <ul>
    <li><strong>O que a literatura fechou.</strong> Scoping: construção pouco medida (<a href="/pesquisa/survey/matriz_artigos#s22">S22</a>); audit de KG causal text-mined (<a href="/pesquisa/survey/matriz_artigos#s32">S32</a>); chains causais explícitas (<a href="/pesquisa/survey/matriz_artigos#s51">Causal-Audit</a>); validade de triplos (~90%, <a href="/pesquisa/survey/matriz_artigos#s28">S28</a>); predicados ontológicos para RE (<a href="/pesquisa/survey/matriz_artigos#s41">S41</a>).</li>
    <li><strong>O que continua aberto.</strong> Métricas e gold (ou proxies auditáveis) para artefacto intermédio — cobertura de relações, precisão de arestas, paths/provenance — em IE clínica, especialmente PT.</li>
    <li><strong>Hipótese de trabalho.</strong> Optimizar só a resposta final mascara grafos incorrectos; uma eval de construção correlaciona com segurança/correctness em perguntas multi-hop.</li>
  </ul>

  <h3 id="g4">G4 — Estrutura temporal / longitudinal a partir de múltiplas notas PT</h3>
  <p><span class="tag l1">L1</span> <span class="tag l2">L2</span> · ancora em <strong>O19</strong> (+ O06)</p>
  <ul>
    <li><strong>O que a literatura fechou.</strong> TIMER e viés de recência em EN; MedKGent temporal sobre abstracts (<a href="/pesquisa/survey/matriz_artigos#s28">S28</a>); <a href="/pesquisa/survey/matriz_artigos#s52">KAT-GNN</a> (SNOMED + temporal EHR); SemClinBr sem eixo temporal rico; TempClinBr/CardioBERTpt na matriz sementes.</li>
    <li><strong>O que continua aberto.</strong> Timeline / eventos entre evoluções em pt-BR com inconsistências entre documentos — e ligação dessa timeline a um grafo consultável (não só classificação temporal).</li>
    <li><strong>Hipótese de trabalho.</strong> Modelo ou pipeline multidocumento reduz conflitos temporais vs IE frase a frase; ganho mensurável em perguntas «quando/antes/depois» sobre o paciente.</li>
  </ul>

  <h2>2. O que o filtro elimina (por agora)</h2>
  <table>
    <thead>
      <tr><th>Linha O</th><th>Decisão</th><th>Motivo (pós S01–S48)</th></tr>
    </thead>
    <tbody>
      <tr><td>O03, O05, O20</td><td>Fora do núcleo survey</td><td>Fidelidade de nota / diarização / alinhamento — gaps reais, mas fora do eixo KG/GraphRAG</td></tr>
      <tr><td>O12–O15</td><td>Laterais</td><td>SLM/encoder PT avançaram (MedPT, S37, S38); não são o gap diferencial do survey</td></tr>
      <tr><td>O02, O04, O10, O17</td><td>Apoio</td><td>Coref/normalização/anonimização importam ao pipeline G1, mas não são o claim principal</td></tr>
      <tr><td>O08, O16, O18</td><td>Apoio a G2/G3</td><td>Abstenção/explicação/agentes — entram como requisitos de eval, não como tema isolado</td></tr>
      <tr><td>O07 (puro)</td><td>Fundido em G3</td><td>Rastreabilidade sem eval do grafo é incompleta no recorte</td></tr>
      <tr><td>O06 (puro)</td><td>Fundido em G4 / G2</td><td>RAG temporal EN já disputado (TIMER); ângulo fino = estrutura longitudinal PT→grafo</td></tr>
    </tbody>
  </table>

  <h2>3. Implicação para a tese</h2>
  <p>O survey sustenta um problema científico centrado em <strong>G1∩G2∩G3</strong> (IE→KG clínico pt-BR + regimes + eval de construção), com <strong>G4</strong> como extensão temporal se houver dados. Isto alinha-se à contribuição&nbsp;3 esboçada em <a href="/pesquisa/estrutura_tese_tres_contribuicoes">três contribuições</a> e à linha O11 — agora com evidência de que EN avançou em GraphRAG enquanto PT parou em IE/ontologia leve/terminologia.</p>

  <div class="box">
    <p><strong>Actualização 08/12/2026 (checagem de saturação):</strong> a revisão sistemática de <a href="https://doi.org/10.1038/s41746-026-03364-0">Gorenshtein et al. (npj Digital Medicine, dez/2026)</a>, o survey de RAG biomédico de <a href="https://doi.org/10.1007/s10462-026-11743-y">He et al. (AI Review, 2026)</a>, o survey de SLMs de <a href="https://arxiv.org/abs/2504.17119">Garg et al. (2025)</a> e o trabalho de normalização ontológica <a href="https://arxiv.org/abs/2609.10055">OntologyAligner (Song et al., set/2026)</a> reforçam a escolha de <strong>foco único na construção e validação ontológica de KGs a partir de narrativas clínicas (G1∩G3, com extensão temporal G4)</strong> — diferenciando a tese dos surveys recentes centrados em consumo de KG/GraphRAG. Detalhe completo em <a href="/pesquisa/panorama-surveys-lacunas-2026">surveys 2025–2026 e lacunas</a> e <a href="/pesquisa/bibliografia">bibliografia §3c</a> (contagem S01–S52 preservada).</p>
  </div>

  <p class="foot"><a href="/pesquisa/survey/">índice survey</a> · <a href="/pesquisa/survey/sintese">síntese</a> · <a href="/pesquisa/survey/matriz_artigos">matriz</a> · <a href="/pesquisa/matriz_oportunidades">O01–O20</a> · <a href="/pesquisa/panorama-surveys-lacunas-2026">surveys 2025–2026 e lacunas</a>. 28/11/2026 · nota 08/12/2026.</p>

</div>
