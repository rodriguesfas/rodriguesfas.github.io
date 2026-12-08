---
title: "Ordem — problema primeiro, tecnologia depois"
sidebarLabel: "Ordem — problema primeiro, tecnologia…"
order: 2
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Como conduzir o recorte · alinhado a <a href="/pesquisa/metodologia_wazlawick">Wazlawick</a> · 7/11/2026</p>

  <div class="box">
    <p>Não se começa escolhendo uma tecnologia e procurando onde aplicá-la. Parte-se de um <strong>problema científico real</strong>, identifica-se uma <strong>lacuna na literatura</strong> e só então se investiga se LLMs, modelos especializados, RAG, agentes ou arquitecturas híbridas oferecem uma <strong>contribuição original</strong>.</p>
    <p>Observação em software clínico em produção (e nos seus problemas em aberto) serve para <em>encontrar candidatos a problema</em>. Não substitui a lacuna bibliográfica. Um bug de produto ou uma feature em falta não é, por si, tese.</p>
  </div>

  <h2>0. Três coisas que não se misturam</h2>
  <table>
    <thead>
      <tr><th></th><th>Definição</th><th>Papel no doutorado</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Problema empresarial</strong></td>
        <td>O que o software / a clínica precisa resolver.</td>
        <td>Motiva e contextualiza. Não é o objectivo da tese. Se for a única camada, o doutorado vira desenvolvimento de funcionalidade.</td>
      </tr>
      <tr>
        <td><strong>Problema científico</strong></td>
        <td>O que a comunidade ainda não resolveu de forma adequada.</td>
        <td>É o núcleo. Exige lacuna na literatura e métrica.</td>
      </tr>
      <tr>
        <td><strong>Contribuição da tese</strong></td>
        <td>O conhecimento novo que a pesquisa pretende produzir e demonstrar.</td>
        <td>É o que a banca avalia. O artefacto em produção é transferência, não a contribuição.</td>
      </tr>
    </tbody>
  </table>
  <p>Foco: construir pesquisa de doutorado de verdade que <em>também</em> possa gerar resultados tecnológicos aproveitáveis — nessa ordem. Nesta fase o tema <strong>não</strong> está escolhido: explorar na <a href="/pesquisa/matriz_oportunidades">matriz</a>, no <a href="/pesquisa/slp_mapa_conceitual">mapa SLP</a> e no inventário de <a href="/pesquisa/estrategia_benchmarks_desafios">desafios em benchmarks</a>; só depois condensar propostas com evidência.</p>

  <h2>1. Sequência de trabalho</h2>
  <ol>
    <li><strong>Sintoma industrial ou clínico.</strong> Onde o texto / a pergunta / a nota falha no uso real (inventar facto, generalizar mal, misturar encontros, responder sem recuperar).</li>
    <li><strong>Formulação científica.</strong> Reescrever o sintoma como limitação de um método de computação (métrica, entrada, saída, restrição).</li>
    <li><strong>Lacuna na literatura.</strong> O que já tentou o problema mais próximo; o que ainda falha; em que condição (língua, domínio, fidelidade, hardware).</li>
    <li><strong>Hipótese.</strong> «Demonstrar que a abordagem X, sob Y, supera Z em M» — ainda sem fixar que X seja um LLM.</li>
    <li><strong>Escolha tecnológica.</strong> Só aqui: LLM genérico, modelo especializado, RAG, agente, híbrido regras+modelo — o que a hipótese pedir, com baseline recente.</li>
    <li><strong>Implantação.</strong> O mesmo artefacto tem de poder entrar no registo clínico sem segundo projecto paralelo — transferência, não enunciado (ver coluna de aplicabilidade na <a href="/pesquisa/matriz_oportunidades">matriz</a>).</li>
  </ol>
  <p>Via complementar (não substitui a sequência acima): partir de tarefas já formalizadas em benchmarks onde o SOTA ainda falha — ver <a href="/pesquisa/estrategia_benchmarks_desafios">estratégia por benchmarks</a>. O sintoma pode nascer do leaderboard e da análise de erros, desde que a lacuna bibliográfica e a hipótese venham a seguir.</p>
  <div class="box warn">
    <p>Inverter a ordem (passo 5 antes do 1–4) é o erro da ferramenta <em>a priori</em> — o mesmo que <a href="/pesquisa/metodologia_wazlawick">Wazlawick</a> marca na história da catapulta e nas propostas rejeitadas do capítulo 7.</p>
  </div>

  <h2>2. Onde caçar sintomas (sem virar roadmap)</h2>
  <p>Observação em software clínico em produção — falhas medidas, fluxos de documentação e busca grounded — concentra dores já enunciadas. A tabela abaixo trata esses enunciados como <strong>candidatos</strong>. Cada um só sobe a problema de pesquisa se a revisão da intersecção mostrar lacuna.</p>
  <table>
    <thead>
      <tr><th>Sintoma observado (indústria)</th><th>Fonte</th><th>Reformulação científica candidata</th><th>Tecnologia <em>só depois</em></th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Acurácia alta num exame interno de qualidade e queda noutro conjunto da mesma língua (ex.: HealthQA-BR / Revalida)</td>
        <td>Medição em produção / avaliação multi-conjunto</td>
        <td>Generalização de sistemas de pergunta-resposta clínica em português: o modelo / o corpus / o prompt sobreajustam a um conjunto e falham noutro da mesma língua e domínio.</td>
        <td>Avaliação + corpus + eventual especialização; não «trocar o LLM» como primeiro passo.</td>
      </tr>
      <tr>
        <td>Resposta gerada sem recuperar; pergunta administrativa a gastar GPU clínica</td>
        <td>Fluxos retrieve-first em busca clínica grounded</td>
        <td>Portão e política de geração: quando é lícito gerar, quando é obrigatório recuperar, e como medir resposta sem suporte.</td>
        <td>Classificador / NLI leve, RAG, ou híbrido — escolhido pela hipótese de fidelidade.</td>
      </tr>
      <tr>
        <td>Resposta no atendimento sem contexto do paciente; campo ausente não pode ser inventado; citações conferíveis</td>
        <td>Requisitos de fidelidade em assistência clínica</td>
        <td>Geração condicionada a contexto estruturado + proibição de inventar atributos em falta — fidelidade ao prontuário daquele encontro.</td>
        <td>LLM com citação, extractor + geração, ou RAG sobre o próprio prontuário.</td>
      </tr>
      <tr>
        <td>Áudio → texto → nota SOAP / anamnese para colar no PEP; risco de inventar o que a consulta não disse</td>
        <td>Pipelines de transcrição → nota estruturada</td>
        <td>Fidelidade da nota gerada à transcrição (e à diarização Médico/Paciente): métrica de suporte span-a-span, não só fluência do SOAP.</td>
        <td>Mesma família da <a href="/pesquisa/temas_clinico_llm">Proposta A</a> (extracção / estrutura com span).</td>
      </tr>
      <tr>
        <td>Corpus fraco fora do exame; PCDT e protocolo da clínica fora do prompt da prova</td>
        <td>Desvio exame × conduta institucional</td>
        <td>Recuperação e grounding em documentos clínicos reais vs. corpora de prova — o que muda a conduta e a citação.</td>
        <td>RAG / GraphRAG só se a lacuna for de recuperação, não de «falta de PDF no produto».</td>
      </tr>
    </tbody>
  </table>

  <h2>3. Filtro: sintoma → problema → lacuna</h2>
  <p>Para cada linha da tabela:</p>
  <ul>
    <li>Se a literatura já resolve o enunciado científico com métrica aceite, o sintoma industrial é débito de engenharia — implementa-se; não é tese.</li>
    <li>Se a literatura falha exactamente na condição do sintoma (português clínico, fidelidade com span, generalização entre exames, grounding no prontuário do paciente), abre-se hipótese.</li>
    <li>Se o único defeito é «ainda não está no ecrã», cai fora (Wazlawick: problema local / apresentação de produto).</li>
  </ul>
  <p>Os sintomas da tabela alimentam linhas da <a href="/pesquisa/matriz_oportunidades">matriz</a> (ex.: generalização inter-benchmark → O13; nota←transcrição → O03; retrieve-first → O08). Não encolher cedo a três propostas: maximizar oportunidades, eliminar com literatura, só então condensar.</p>

  <h2>4. Próximo passo concreto</h2>
  <ol>
    <li>Percorrer o <a href="/pesquisa/slp_mapa_conceitual">mapa SLP</a> com os cinco elementos de lacuna.</li>
    <li>Preencher evidência 2023–2026 nas linhas da matriz (e acrescentar O21… se a leitura revelar mais).</li>
    <li>Eliminar o que já está resolvido; manter o que a literatura ainda deixa em aberto.</li>
    <li>Condensar 2–3 propostas só com evidência na matriz — nunca tecnologia como premissa.</li>
  </ol>

  <p class="foot">Ligações: <a href="/pesquisa/temas_clinico_llm">propostas</a> · <a href="/pesquisa/estrategia_benchmarks_desafios">benchmarks</a> · <a href="/pesquisa/metodologia_wazlawick">metodologia</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. Nota de 7/11/2026.</p>

</div>
