---
title: "Metodologia — o que o Wazlawick exige antes de um objectivo"
sidebarLabel: "Metodologia — o que o Wazlawick exige…"
order: 9
group: "Diário"
---
<div class="diario-doc">

<p class="meta">Leitura de trabalho · <a href="https://biblioteca.ifap.edu.br/bib/26">Wazlawick, 2014</a> · <a href="../livros/Raul%20Sidnei%20Wazlawick%20-%20Metodologia%20de%20Pesquisa%20Para%20Ci%C3%AAncia%20da%20Computa%C3%A7%C3%A3o.pdf">PDF local</a>, 2.ª ed. · capítulos 5, 6 e 7 · 6/11/2026</p>

  <div class="box">
    <p>Esta nota fixa o critério com que um tema clínico com <a href="https://web.stanford.edu/~jurafsky/slp3/">modelos de linguagem</a> pode virar tese. O livro é <a href="https://biblioteca.ifap.edu.br/bib/26">Raul Sidnei Wazlawick, <em>Metodologia de pesquisa para ciência da computação</em></a> (Elsevier, 2.ª ed., 2014, ISBN 978-85-352-7782-1). A leitura abaixo é paráfrase de estudo, não o texto do livro.</p>
    <p>Fase de aprofundamento: <a href="/pesquisa/estrutura_tese_tres_contribuicoes">três contribuições</a> (survey → diagnóstico → método), <a href="/pesquisa/matriz_oportunidades">matriz</a> e <a href="/pesquisa/slp_mapa_conceitual">mapa SLP</a>. Ordem em <a href="/pesquisa/ordem_problema_primeiro">problema primeiro</a>. Objectivo fino ainda aberto; direcção prioritária em estudo: grafos clínicos (<a href="/pesquisa/temas_clinico_llm">eixo D</a>).</p>
  </div>

  <h2>0. Não começar pela tecnologia</h2>
  <p>Não se escolhe LLM, RAG, agente ou híbrido e depois se procura onde aplicar. Parte-se de um problema científico real; identifica-se a lacuna na literatura; só então se investiga se alguma dessas arquitecturas — ou outra — oferece contribuição original. Observação em software clínico (issues, falhas medidas) alimenta <em>candidatos</em> a problema; a lacuna bibliográfica decide se há tese. Detalhe e tabela de sintomas: <a href="/pesquisa/ordem_problema_primeiro">ordem — problema primeiro</a>.</p>

  <h2>1. Tema, problema, objectivo</h2>
  <p>O tema é a área. O problema é a limitação que as abordagens existentes deixam. O objectivo, no doutorado, tem a forma «demonstrar que a hipótese X é verdadeira». «Propor um método» cumpre-se no momento em que o método é escrito, sem mostrar que resolve algo que antes não se resolvia. «Aumentar o conhecimento do autor na área» também não produz conhecimento novo para a comunidade.</p>
  <p>Wazlawick retoma <a href="https://sce.carleton.ca/faculty/chinneck/thesis.html">Chinneck (1988)</a>: a descrição do problema tem três partes.</p>
  <ol>
    <li>Enunciado preciso da questão.</li>
    <li>Explicação, com a bibliografia, de que a questão ainda não foi tratada — mostrando o que se encontrou de mais próximo, não a frase «não achei nada».</li>
    <li>Por que tratar essa questão importa.</li>
  </ol>
  <p>O caminho lógico é escolher o tema, fazer a revisão (estado da arte e problemas em aberto) e só então definir o objectivo. Os dois últimos passos repetem-se. Escrever o capítulo de revisão antes do objectivo produz um tratado da área que a tese não usa.</p>

  <h2>2. Estilo de pesquisa que uma tese aguenta</h2>
  <p>O capítulo 5 ordena os estilos pelo amadurecimento da subárea. Em processamento de linguagem clínica com modelos actuais a subárea já tem baselines, métricas e conjuntos públicos. O estilo compatível com tese é empírico, no patamar de cima desta tabela.</p>
  <table>
    <thead>
      <tr><th>Estilo (cap. 5)</th><th>O que o texto mostra</th><th>Nesta pesquisa</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Apresentação de um produto</td>
        <td>Descrição de sistema, sem comparativo. Manual de ferramenta.</td>
        <td>Funcionalidade nova num software de clínica não é, por si, tese.</td>
      </tr>
      <tr>
        <td>Algo diferente</td>
        <td>Comparação sobretudo qualitativa; estudo de caso convence, não prova. Serve para mostrar que um método consagrado falha num caso, se a causa da falha ficar identificada.</td>
        <td>Pode abrir a questão. Não fecha o doutorado.</td>
      </tr>
      <tr>
        <td>Algo presumivelmente melhor</td>
        <td>Comparação quantitativa com o estado da arte recente (cerca de um ou dois anos), factores isolados, métrica definida. O autor reimplementa as baselines quando não há banco público.</td>
        <td>Piso, se o português clínico abreviado (siglas, elipse) não tiver teste-padrão aceite.</td>
      </tr>
      <tr>
        <td>Algo reconhecidamente melhor</td>
        <td>Teste e métrica já aceites pela comunidade. O autor não precisa de reimplementar o que já está publicado. É o padrão que Wazlawick associa a boas teses.</td>
        <td>Alvo, no subconjunto em que esse teste existir (extracção, ligação de entidades, fidelidade de resumo).</td>
      </tr>
      <tr>
        <td>Prova formal</td>
        <td>Teoria e demonstração.</td>
        <td>Fora do recorte empírico desta linha.</td>
      </tr>
    </tbody>
  </table>
  <p>Três famílias, no fecho do capítulo: formal (lógica), empírica (estatística sobre testes aceites), exploratória (argumento e estudo de caso). A exploratória é a mais arriscada para publicação, porque a aceitação do argumento não é universal. A estatística sem teoria também não explica a causa — o exemplo do livro é a aranha a quem se arrancam as pernas e que «fica surda».</p>

  <figure class="figura-estudo">
    <img
      src="/img/pesquisa/figuras/wazlawick-cap05-estilos-pesquisa.png"
      alt="Infográfico cap. 5: cinco estilos de pesquisa em computação, do produto à prova formal, com alerta da estatística sem teoria."
      width="1024"
      height="572"
      loading="lazy" />
    <figcaption>Cap. 5 — estilos. Série completa: <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html#cap05">infográficos 1–11</a>.</figcaption>
  </figure>

  <h2>3. O que reprova uma proposta cedo</h2>
  <p>O capítulo 1 (a história da catapulta) e o capítulo 7 (propostas de alunos) repetem as mesmas falhas. Aplicadas a um tema clínico:</p>

  <figure class="figura-estudo">
    <img
      src="/img/pesquisa/figuras/wazlawick-saga-catapulta.jpg"
      alt="Infográfico «A trágica saga do aluno da catapulta»: narrativa do absurdo (problema, revisão inútil, ideia, experimentos só consigo mesmo, monografia reprovada) e diagnóstico (ignorou o orientador, revisão inadequada, escolha sem justificativa, só se comparou consigo, problema local)."
      width="1024"
      height="572"
      loading="lazy" />
    <figcaption>Cap. 1 — catapulta (<a href="https://biblioteca.ifap.edu.br/bib/26">Wazlawick, 2014</a>). Diagnóstico A–E alinha-se às falhas abaixo e ao cap. 7. Série: <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html">infográficos 1–11</a>.</figcaption>
  </figure>

  <ul>
    <li><strong>Revisão ao lado do problema.</strong> Estudar «medicina» ou «LLMs» em geral e não as tentativas já feitas de estruturar texto clínico com esses modelos.</li>
    <li><strong>Ferramenta escolhida antes do problema.</strong> Partir de um modelo e procurar onde encaixá-lo, sem dizer o que as abordagens anteriores não resolvem.</li>
    <li><strong>Comparar o sistema consigo mesmo.</strong> Uma versão nova melhor do que a versão velha do mesmo autor, sem baseline externa recente.</li>
    <li><strong>Problema local.</strong> «Nesta clínica falta um campo» ou «neste produto não há resumo» é trabalho técnico se a solução for adoptar um método já testado. Vira pesquisa quando a limitação é das ferramentas de computação e se generaliza para lá de um sítio.</li>
    <li><strong>Oportunidade no lugar do problema.</strong> Haver muitos prontuários não é um problema. Falta dizer o que se pretende obter desses textos e que pista se segue.</li>
    <li><strong>Objectivo confundido com o problema.</strong> «Maximizar a utilidade do resumo» é meta. O problema é a limitação dos métodos que já tentam isso.</li>
    <li><strong>Contribuição fora da computação.</strong> Num doutorado em ciência da computação aplicado à medicina, o ganho é nas ferramentas computacionais usadas nesse domínio. Uma técnica clínica nova não é o objecto.</li>
  </ul>

  <figure class="figura-estudo">
    <img
      src="/img/pesquisa/figuras/wazlawick-cap07-raio-x-propostas.png"
      alt="Infográfico cap. 7: cinco erros clássicos em propostas — oportunidade≠problema, ferramenta prematura, objectivo técnico, objectivo≠cronograma, comparação no vazio."
      width="1024"
      height="572"
      loading="lazy" />
    <figcaption>Cap. 7 — raio-X de propostas. <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html#cap07">ver na série</a>.</figcaption>
  </figure>

  <h2>4. Intersecção e perspectiva profissional</h2>
  <p>Quando uma técnica se aplica a outro domínio, a revisão cobre três camadas: a técnica, o domínio e as aplicações já tentadas dessa técnica (ou de técnicas vizinhas) nesse domínio ou em domínios equivalentes. Wazlawick chama «síndrome da intersecção esquecida» ao texto que descreve as duas primeiras e omite a terceira. A originalidade não se funda numa negação.</p>
  <p>O tema deve caber na perspectiva profissional de quem o faz (secção 6.1.4). Um resultado que possa entrar num produto de registo clínico é desejável. O produto não substitui o problema de pesquisa: a tese mostra um ganho mensurável numa limitação partilhada; o uso no produto é consequência, não o enunciado.</p>

  <figure class="figura-estudo">
    <img
      src="/img/pesquisa/figuras/wazlawick-cap06-preparacao.png"
      alt="Infográfico cap. 6: ciclo do objectivo, intersecção esquecida, verbos do objectivo, hipótese e variáveis, síndrome do prémio Nobel."
      width="1024"
      height="572"
      loading="lazy" />
    <figcaption>Cap. 6 — preparação antes de escrever. <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html#cap06">ver na série</a>.</figcaption>
  </figure>

  <div class="box warn">
    <p><strong>Mudança de tema.</strong> Mudar de tema custa uma revisão bibliográfica nova (secção 6.1.2). Um objectivo de doutorado tem de demonstrar uma hipótese com baseline recente — não basta herdar métrica ou material de um recorte anterior.</p>
  </div>

  <h2>5. O que esta leitura ainda não fecha</h2>
  <ul>
    <li>A hipótese. Só a forma: demonstrar que uma abordagem com modelo de linguagem, sob uma restrição explícita (trecho de origem, esquema, não invenção), é melhor do que a geração livre numa métrica de fidelidade já definida.</li>
    <li>O teste-padrão. Sem o mapa do que a comunidade já mede em extracção clínica, resumo fiel e ligação de entidades em português, não se escolhe entre «presumivelmente melhor» e «reconhecidamente melhor».</li>
    <li>Caps. 2–4 e 8–11 estão na <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html">série de infográficos</a> (camaleão, método, ciência×tecnologia, escrita, publicação, plágio, níveis); a prosa desta nota aprofunda sobretudo 1 e 5–7.</li>
  </ul>

  <p class="foot">Resumos: <a href="/diario-assets/resumos/wazlawick/infograficos-capitulos.html">infográficos 1–11</a> · <a href="/diario-assets/resumos/wazlawick/one-pager.html">one-pager</a> · <a href="/diario-assets/resumos/wazlawick/carrossel.html">carrossel</a> · <a href="/diario-assets/resumos/wazlawick/cheat-sheet.html">cheat sheet</a> · <a href="/diario-assets/resumos/wazlawick/processo.html">processo</a>. Ligações: <a href="/pesquisa/temas_clinico_llm">temas</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. Nota de 6/11/2026 · revista 20/11/2026. Fonte: Wazlawick 2014; Chinneck 1988.</p>

</div>
