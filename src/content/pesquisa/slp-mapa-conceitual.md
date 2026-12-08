---
title: "SLP — mapa conceitual, não catálogo de lacunas"
sidebarLabel: "SLP — mapa conceitual, não catálogo d…"
order: 3
group: "Diário"
---
<div class="diario-doc">

<p class="meta"><a href="https://web.stanford.edu/~jurafsky/slp3/">Speech and Language Processing</a> · rascunho de 19/08/2026 · 7/11/2026</p>

  <div class="box">
    <p>O livro apresenta problemas conhecidos, limitações das técnicas e desafios da área. <strong>Não</strong> está organizado como catálogo de <em>research gaps</em> prontos a virar tese. Serve como <strong>mapa conceitual</strong> para localizar oportunidades — sobretudo nos capítulos indicados — e depois confrontá-las com a literatura recente (2023–2026).</p>
    <p>O tema do doutorado <strong>ainda não se escolhe</strong>. O entregável desta fase é a <a href="/pesquisa/matriz_oportunidades">matriz de oportunidades</a>, com evidência bibliográfica linha a linha.</p>
  </div>

  <h2>1. Versão consultada</h2>
  <p>Página canónica: <a href="https://web.stanford.edu/~jurafsky/slp3/">web.stanford.edu/~jurafsky/slp3/</a>. Release registada nestas notas: <strong>19 de agosto de 2026</strong>. Nessa versão, o capítulo 10 (Interpretability) ainda está incompleto (~metade), e o capítulo 12 (Agents) ainda não foi escrito. Antes de citar, conferir a data do PDF e a numeração dos capítulos — a reorganização entre drafts (ex.: fusão de transformers / pré-treino) altera títulos.</p>
  <p>Como citar (entrada do próprio site): Daniel Jurafsky e James H. Martin. 2026. <em>Speech and Language Processing</em>, 3.ª ed., manuscrito online de 19/08/2026.</p>

  <h2>2. Onde procurar oportunidades no livro</h2>
  <table>
    <thead>
      <tr><th>Capítulos</th><th>Assunto</th><th>Oportunidades a explorar (não lacunas comprovadas)</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>1–8</td>
        <td>Fundamentos de LLMs (tokens, <em>n-gram</em>, classificação, <em>embeddings</em>, redes, <em>transformers</em>, pré-treino, pós-treino)</td>
        <td>Limitações de modelos, generalização, custo computacional, adaptação a domínio</td>
      </tr>
      <tr>
        <td>9</td>
        <td><em>Masked language models</em></td>
        <td>Representações contextuais e adaptação a domínios específicos (ex.: clínico PT-BR)</td>
      </tr>
      <tr>
        <td>10</td>
        <td>Interpretability (rascunho incompleto nesta versão)</td>
        <td>Explicabilidade e compreensão do comportamento dos modelos; rastreio de evidência</td>
      </tr>
      <tr>
        <td>11</td>
        <td>Information retrieval e RAG</td>
        <td>Recuperação, fundamentação, redução de alucinações</td>
      </tr>
      <tr>
        <td>21</td>
        <td>Information extraction (relações, eventos, tempo)</td>
        <td>Extracção estruturada a partir de texto não estruturado</td>
      </tr>
      <tr>
        <td>24</td>
        <td>Coreference resolution e entity linking</td>
        <td>Referências a entidades ao longo de narrativas longas</td>
      </tr>
    </tbody>
  </table>
  <p>Estes capítulos têm ligações naturais a aplicações médicas e clínicas. A ligação não prova lacuna: só indica onde ler com atenção.</p>

  <h2>3. Como transformar assunto do livro em pergunta</h2>
  <p>Exemplos de <em>hipóteses de oportunidade</em> — não lacunas já comprovadas pelos autores do SLP:</p>
  <table>
    <thead>
      <tr><th>Área</th><th>Oportunidade (a verificar)</th><th>Pergunta de pesquisa (rascunho)</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>RAG médico</td>
        <td>Recuperação clínica com contexto e temporalidade</td>
        <td>Como melhorar a precisão da recuperação em históricos clínicos extensos?</td>
      </tr>
      <tr>
        <td>LLMs especializados</td>
        <td>Adaptação ao português médico brasileiro</td>
        <td>É possível desempenho especializado com modelos menores e menor custo?</td>
      </tr>
      <tr>
        <td>Interpretabilidade</td>
        <td>Origem das respostas difícil de verificar</td>
        <td>Como produzir respostas clínicas rastreáveis às evidências que as sustentam?</td>
      </tr>
      <tr>
        <td>Information extraction</td>
        <td>Extracção estruturada de prontuários</td>
        <td>Como extrair sintomas, diagnósticos, medicamentos e eventos temporais com precisão?</td>
      </tr>
      <tr>
        <td>Coreference</td>
        <td>Ambiguidade em pacientes, medicamentos, procedimentos</td>
        <td>Como resolver referências em narrativas clínicas extensas sem perder contexto?</td>
      </tr>
    </tbody>
  </table>
  <p>Cada linha sobe à <a href="/pesquisa/matriz_oportunidades">matriz</a> e só se torna candidata a proposta quando a coluna «evidência da lacuna» tiver papers recentes — não só a página do SLP.</p>

  <h2>4. Cinco elementos na leitura (verdadeira lacuna)</h2>
  <ol>
    <li><strong>Limitações</strong> — o que os métodos apresentados não resolvem?</li>
    <li><strong>Problemas em aberto</strong> — o que continua sem solução satisfatória?</li>
    <li><strong>Restrições</strong> — memória, processamento, contexto, precisão, generalização?</li>
    <li><strong>Generalização</strong> — os resultados valem noutros idiomas, domínios e conjuntos?</li>
    <li><strong>Trabalhos futuros</strong> — o que os artigos citados recomendam investigar?</li>
  </ol>
  <div class="box warn">
    <p>Uma limitação técnica no livro <strong>não</strong> é automaticamente uma lacuna científica. É preciso verificar se permanece relevante perante trabalhos de 2023–2026 (<a href="https://ieeexplore.ieee.org/">IEEE Xplore</a>, <a href="https://dl.acm.org/">ACM Digital Library</a>, <a href="https://aclanthology.org/">ACL Anthology</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a>, <a href="https://arxiv.org/">arXiv</a>).</p>
  </div>

  <h2>5. Três linhas de investigação (ainda não são o tema)</h2>
  <p>Organizam a exploração. Nenhuma está escolhida como tema de doutorado.</p>
  <table>
    <thead>
      <tr><th>Linha</th><th>Foco</th><th>Caps. SLP</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>L1 — Compreensão de dados clínicos</strong></td>
        <td>Extracção, estruturação e interpretação de informação médica não estruturada</td>
        <td>21, 24; peças de 7–9</td>
      </tr>
      <tr>
        <td><strong>L2 — RAG e conhecimento especializado em saúde</strong></td>
        <td>Arquitecturas híbridas: recuperação contextualizada e fundamentação de respostas clínicas</td>
        <td>11; 10 (quando o rascunho avançar); política de geração</td>
      </tr>
      <tr>
        <td><strong>L3 — Modelos eficientes para saúde</strong></td>
        <td>Modelos menores, especializados, em português, com execução local quando o problema o exigir</td>
        <td>1–8, 9; custo e adaptação</td>
      </tr>
    </tbody>
  </table>
  <p>Em paralelo: SLP como mapa + busca de artigos recentes. Resultado: preencher a <a href="/pesquisa/matriz_oportunidades">matriz</a>. Só depois se condensam duas ou três propostas sustentadas por evidência — não ideias de funcionalidade com IA.</p>

  <p class="foot">Ligações: <a href="/pesquisa/matriz_oportunidades">matriz</a> · <a href="/pesquisa/ordem_problema_primeiro">ordem</a> · <a href="/pesquisa/metodologia_wazlawick">Wazlawick</a> · <a href="/pesquisa/bibliografia">bibliografia</a>.</p>

</div>
