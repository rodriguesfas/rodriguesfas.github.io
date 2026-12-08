---
title: "Linhas e propostas candidatas — ainda sem tema escolhido"
sidebarLabel: "Linhas e propostas candidatas — ainda…"
order: 7
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Emergem da <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão exploratória</a> · actualizado 13/11/2026</p>

  <div class="box warn">
    <p>Objectivo fino <strong>ainda não fechado</strong>. Esqueleto da tese: <a href="/pesquisa/estrutura_tese_tres_contribuicoes">três contribuições</a> (survey primeiro). Direcção prioritária em aprofundamento: <strong>grafos de conhecimento / representação semântica clínica</strong> (pode fundir-se com A — longitudinal+rastreável — e contrastar com B — RAG por chunks). A–C continuam candidatas; fecho depende do survey, do inventário de <a href="/pesquisa/estrategia_benchmarks_desafios">benchmarks</a> e dos erros medidos no dataset inicial de entidades/relações.</p>
  </div>

  <h2>Eixos</h2>
  <table>
    <thead>
      <tr><th>Linha</th><th>Foco</th><th>Proposta</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>L1</strong> compreensão de dados clínicos</td><td>Extracção, estruturação, fidelidade, temporalidade</td><td>A (núcleo)</td></tr>
      <tr><td><strong>L2</strong> RAG e fundamentação</td><td>Retrieve, citação, abstenção, evidência</td><td>B (+ peças em A)</td></tr>
      <tr><td><strong>L3</strong> modelos eficientes / PT / local</td><td>SLM, custo, privacidade</td><td>C</td></tr>
    </tbody>
  </table>

  <h2>Proposta A — Longitudinal + rastreável</h2>
  <p><strong>Problema científico.</strong> LLMs falham ao integrar informação clínica no tempo (TIMER); evals centram-se em acurácia (Bedi); documentação falha por alucinação/omissão com gravidade (Asgari).</p>
  <p><strong>Pergunta.</strong> Como arquitecturas híbridas (retrieve + representação temporal + verificação de evidências) melhoram precisão, rastreabilidade e confiabilidade da compreensão longitudinal?</p>
  <p><strong>Hipótese.</strong> Representação temporal estruturada + ligação afirmação↔evidência↔tempo + verificação reduz erros, omissões e contradições face a LLM/RAG convencionais.</p>
  <p><strong>Contribuição possível.</strong> Método longitudinal com proveniência; detecção de contradição temporal; benchmark PT-BR se houver dados.</p>
  <p><strong>Restrição de originalidade.</strong> Não «LLM temporal» genérico — o TIMER já ocupa esse espaço. O ângulo é a intersecção temporalidade × rastreabilidade × incerteza.</p>

  <h2>Proposta B — RAG confiável + abstenção</h2>
  <p><strong>Problema científico.</strong> Retrieve ajuda factual (Garcia em bulas PT) mas pode induzir anchoring; modelos não abstêm (MedQAbstain); evals de RAG clínico pouco padronizadas (Amugongo).</p>
  <p><strong>Pergunta.</strong> Como avaliar suficiência, consistência e confiabilidade das evidências antes de gerar?</p>
  <p><strong>Hipótese.</strong> Retrieve adaptativo + verificação + conflito + abstenção reduz respostas sem sustentação.</p>

  <h2>Proposta C — Compactos especializados PT-BR</h2>
  <p><strong>Problema científico.</strong> MedPT mostra QA/classificação com modelo pequeno; tarefas complexas e segurança ainda falham em SLMs.</p>
  <p><strong>Pergunta.</strong> Como combinar modelos compactos + retrieve + verificação para compreensão/estruturação clínica em PT-BR com Pareto qualidade×recurso×segurança?</p>

  <h2>Eixo D — Grafos de conhecimento clínicos (prioritário em estudo)</h2>
  <p><strong>Problema científico.</strong> RAG convencional fragmenta o texto e delega o raciocínio ao LLM; perguntas que exigem relações, consistência e composição sobre o historial clínico falham ou alucinam. Grafos orientados por ontologias / esquemas prometem raciocínio estruturado — mas extracção sozinha já é consolidada; o gap a demonstrar está na análise do grafo, embeddings, similaridade e regimes em que o grafo supera o denso (matriz O11).</p>
  <p><strong>Pergunta.</strong> Em que condições uma representação semântica em grafo (construída a partir de notas clínicas) melhora fiabilidade e composição face a RAG por chunks e a LLMs sem estrutura?</p>
  <p><strong>Hipótese de trabalho.</strong> Grafo + recuperação/consulta estruturada reduz erros em perguntas relacionais/multi-hop e torna rastreável a proveniência; noutros regimes o ganho não justifica o custo — delimitação empírica em ≥3 datasets.</p>
  <p><strong>Ligação a A–C.</strong> D pode ser o <em>veículo</em> de A (estrutura longitudinal rastreável) e o <em>contraste</em> de B; C entra se a extracção/consulta tiver de correr com modelos compactos / local.</p>
  <p><strong>Base inicial.</strong> Corpus anotado com entidades e relações clínicas (colaboração de pesquisa; paper + GitHub a fichar na bibliografia quando a URL estiver arquivada).</p>

  <h2>Tríade (sempre)</h2>
  <ul>
    <li><strong>Empresarial</strong> — motiva (prontuário, documentação clínica).</li>
    <li><strong>Científico</strong> — o que a comunidade ainda não resolve bem (evidência na revisão).</li>
    <li><strong>Contribuição</strong> — conhecimento novo mensurável; deploy é transferência.</li>
  </ul>

  <p class="foot"><a href="/pesquisa/estrutura_tese_tres_contribuicoes">3 contribuições</a> · <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão</a> · <a href="/pesquisa/estrategia_benchmarks_desafios">benchmarks</a> · <a href="/pesquisa/matriz_oportunidades">matriz</a> · <a href="/pesquisa/slp_mapa_conceitual">SLP</a> · <a href="/pesquisa/bibliografia">bibliografia</a>.</p>

</div>
