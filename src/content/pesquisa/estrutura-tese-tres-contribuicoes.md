---
title: "Estrutura da tese — três contribuições"
sidebarLabel: "Estrutura da tese — três contribuições"
order: 8
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Esqueleto metodológico do doutorado · alinhado a <a href="/pesquisa/metodologia_wazlawick">Wazlawick</a> · 13/11/2026</p>

  <div class="box">
    <p>O doutorado organiza-se em <strong>três contribuições</strong> ao longo do ciclo (~4 anos). O enunciado fino do problema ainda se aprofunda (ordem de meses), mas o formato do entregável científico já está definido: não basta «um sistema» nem «um assistente clínico».</p>
  </div>

  <h2>As três contribuições</h2>
  <table>
    <thead>
      <tr><th>#</th><th>Contribuição</th><th>Forma</th><th>Critério de maturidade</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Mapa do estado da arte</td>
        <td>Artigo de revisão (<em>survey</em>), tipicamente 30–40 páginas; literatura recente (a partir de ~2022); protocolo de revisão aceite na comunidade</td>
        <td>Cobertura da técnica, do domínio e da intersecção; sem «não encontrei nada»</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Diagnóstico experimental</td>
        <td>Análise minuciosa de abordagens existentes nos mesmos protocolos / datasets</td>
        <td>Lacunas medidas (classes de erro, regimes em que falham), não só ranking de leaderboard</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Método inédito</td>
        <td>Proposta nova, avaliada em <strong>≥3 conjuntos de dados</strong>, comparada ao estado da arte</td>
        <td>«Presumivelmente melhor» (e, se houver teste-padrão, «reconhecidamente melhor») — Wazlawick</td>
      </tr>
    </tbody>
  </table>

  <div class="box warn">
    <p>A contribuição&nbsp;1 (survey) vem <strong>antes</strong> de fechar o objectivo fino da contribuição&nbsp;3. Levantamento exaustivo na intersecção evita contestação na qualificação por literatura omitida. Trabalho do survey: pasta <a href="/pesquisa/survey/">survey/</a>. A <a href="/pesquisa/revisao_exploratoria_gaps_llm_saude">revisão exploratória</a> e a <a href="/pesquisa/estrategia_benchmarks_desafios">estratégia por benchmarks</a> alimentam o survey; não o substituem.</p>
  </div>

  <h2>Direcção de trabalho em aprofundamento</h2>
  <p>Linha prioritária em estudo: <strong>grafos de conhecimento e representação semântica no domínio clínico</strong> — da extracção de informação em texto médico à construção de um grafo estruturado (orientado por ontologias / esquemas), com etapas posteriores de mineração, perfilagem, embeddings e raciocínio sobre relações que o RAG por fragmentos de texto não cobre bem.</p>
  <ul>
    <li>Extracção → grafo: há literatura consolidada; sozinha raramente sustenta doutorado.</li>
    <li>Análise do grafo, embeddings, similaridade e perguntas complexas sobre o historial: candidato a núcleo da contribuição&nbsp;3 — a delimitar com evidência.</li>
    <li>Contraste experimental obrigatório com RAG convencional (chunk + LLM) e com baselines de extracção — ver também linha O11 na <a href="/pesquisa/matriz_oportunidades">matriz</a>.</li>
  </ul>
  <p>Base experimental inicial em preparação: dataset clínico com entidades e relações anotadas (acesso via colaboração de pesquisa; detalhes e URL no registo administrativo). O survey e a contribuição&nbsp;2 dirão se o problema residual nesse dataset (e em ≥2 outros) justifica o método novo.</p>

  <h2>O que isto não resolve ainda</h2>
  <ul>
    <li>Objectivo em forma «demonstrar que…» (Wazlawick) — depende do survey + erros medidos.</li>
    <li>Escolha definitiva entre propostas A–C e o eixo de grafos — podem <em>fundir-se</em> (grafo como representação longitudinal/rastreável), não são necessariamente rivais.</li>
    <li>Idioma e disponibilidade: PT-BR vs. corpora anotados noutras línguas; generalização a medir.</li>
  </ul>

  <p class="foot"><a href="/pesquisa/temas_clinico_llm">propostas</a> · <a href="/pesquisa/metodologia_wazlawick">metodologia</a> · <a href="/pesquisa/matriz_oportunidades">matriz</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. Nota de 13/11/2026.</p>

</div>
