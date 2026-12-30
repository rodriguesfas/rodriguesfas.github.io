---
title: "Survey — protocolo de revisão"
sidebarLabel: "Survey — protocolo de revisão"
order: 2
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Strings de busca fechadas para 1.ª passagem · 28/11/2026</p>

  <div class="box warn">
    <p>Protocolo vivo <em>depois</em> da 1.ª passagem: mudanças de inclusão/anos/perguntas registam-se aqui <strong>antes</strong> de alterar a contagem na <a href="/pesquisa/survey/matriz_artigos">matriz</a>. Templates de survey que o coorientador enviar entram como anexo de método, não substituem este protocolo.</p>
  </div>

  <div class="box">
    <p><strong>Estado 29/11/2026 (1.ª passagem congelada).</strong> Matriz S01–S52; full text âncoras; gaps G1–G4; prosa v3; BibTeX; manuscript BMC (~11k / ~24–25p) com zip Overleaf e checklist — <strong>submissão diferida</strong> (não enviar agora). Reabrir <code>SUBMISSION.md</code> só com decisão explícita de envio.</p>
    <p><strong>Revisão v2 — Lacuna&nbsp;1 (29/12/2026):</strong> após a checagem de saturação de surveys 2025–2026 (<a href="/pesquisa/panorama-surveys-lacunas-2026">panorama</a>), o protocolo foi refinado para foco único em <strong>construção e validação ontológica de KGs a partir de narrativas clínicas</strong> (RQ1–RQ5, strings PRISMA em 5 bases e tabela de diferenciação) em <a href="/pesquisa/survey/proposta-l1-prisma">proposta PRISMA revisada (L1)</a>. O registro abaixo preserva integralmente o protocolo v1 da 1.ª passagem.</p>
  </div>

  <h2>1. Título de trabalho (provisório)</h2>
  <p>Knowledge graphs and semantic representation for clinical NLP: a survey of methods, resources and evaluation (with attention to Portuguese).</p>
  <p>Em português (nota interna): grafos de conhecimento e representação semântica para PLN clínico — métodos, recursos e avaliação (com atenção ao português).</p>

  <h2>2. Perguntas de revisão</h2>
  <ol>
    <li>Que arquitecturas ligam texto clínico a representações semânticas / grafos (regras, IE+ontologia, LLM→KG, GraphRAG)?</li>
    <li>Que tarefas e métricas se usam para avaliar essas representações (extracção, ligação, consulta, multi-hop, segurança)?</li>
    <li>Em que regimes o grafo supera (ou não) RAG denso / LLM sem estrutura?</li>
    <li>Que recursos existem em português (BR/PT) e que lacunas de dados/avaliação persistem?</li>
    <li>Quais gaps residuais (2022–hoje) são candidatos a método novo com ≥3 datasets?</li>
  </ol>

  <h2>3. Inclusão e exclusão</h2>
  <table>
    <thead>
      <tr><th></th><th>Critério</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Incluir</strong></td><td>Artigos/peer-reviewed ou preprints estáveis (arXiv com versão citada); domínio clínico/biomédico ou método claramente transferível; KG / ontologia / IE estruturada / GraphRAG / raciocínio sobre estrutura; surveys e benchmarks relevantes; corpora anotados (especialmente PT).</td></tr>
      <tr><td><strong>Excluir</strong></td><td>Chatbots clínicos sem método/avaliação; posts de blog; patents; trabalhos só de imagem médica sem texto; «aplicámos GPT» sem baseline nem dados; fora do horizonte temporal salvo clássicos de ontologia/IE necessários ao contexto.</td></tr>
      <tr><td><strong>Anos</strong></td><td>Núcleo: <strong>2022–2026</strong>. Antecedentes (ex.: OntoILPER, SemClinBr 2022, UMLS/SNOMED, BERTimbau) entram na secção de fundo, não na contagem principal.</td></tr>
      <tr><td><strong>Idiomas do paper</strong></td><td>Inglês e português. Corpora/sistemas noutros idiomas entram se o método for comparável.</td></tr>
    </tbody>
  </table>

  <h2>4. Fontes e strings (1.ª passagem — fechadas)</h2>
  <p>Fontes: <a href="https://pubmed.ncbi.nlm.nih.gov/">PubMed</a>, <a href="https://aclanthology.org/">ACL Anthology</a>, <a href="https://dl.acm.org/">ACM DL</a>, <a href="https://ieeexplore.ieee.org/">IEEE Xplore</a>, <a href="https://arxiv.org/">arXiv</a> (cs.CL / cs.AI / cs.IR), <a href="https://scholar.google.com/">Google Scholar</a> (só snowball após triagem), <a href="https://paperswithcode.com/">Papers with Code</a> (opcional, para código/benchmarks).</p>

  <h3>4.1 String A — núcleo (KG / GraphRAG / representação semântica clínica)</h3>
  <p>Usar em PubMed, ACM, IEEE, arXiv (adaptar sintaxe de campo por base). Cobre o eixo das perguntas 1–3.</p>
  <p><code>("knowledge graph" OR GraphRAG OR "graph retrieval" OR "graph-based retrieval" OR "semantic representation" OR ontology) AND (clinical OR EHR OR "electronic health" OR biomedical OR healthcare) AND (NLP OR "natural language" OR "information extraction" OR "relation extraction" OR LLM OR "language model" OR "retrieval-augmented" OR RAG)</code></p>

  <h3>4.2 String B — IE clínica → estrutura (apoio ao eixo extracção)</h3>
  <p>Corrida separada para não diluir GraphRAG; triar só o que liga a entidades/relações/KG (não NER flat sem caminho para estrutura).</p>
  <p><code>("named entity" OR NER OR "relation extraction" OR "information extraction") AND (clinical OR EHR OR biomedical) AND ("knowledge graph" OR ontology OR UMLS OR SNOMED OR nested OR discontinuous OR "semantic type")</code></p>

  <h3>4.3 String C — recursos em português</h3>
  <p>ACL Anthology + Scholar + PubMed (poucos hits esperados). Cobre a pergunta 4.</p>
  <p><code>(Portuguese OR "Brazilian Portuguese" OR "português" OR PT-BR OR "European Portuguese") AND (clinical OR clínico OR EHR OR prontuário OR biomedical OR biomédico) AND (corpus OR dataset OR annotated OR anotado OR NER OR "language model" OR BERT OR LLM)</code></p>

  <h3>4.4 Notas por base</h3>
  <table>
    <thead>
      <tr><th>Base</th><th>Como aplicar</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>PubMed</strong></td><td>String A e B em All Fields; filtro data 2022–2026; exportar RIS/CSV.</td></tr>
      <tr><td><strong>ACL Anthology</strong></td><td>Busca web + venues ClinicalNLP, BioNLP, LREC, ACL/EMNLP Findings; String A/C manuais.</td></tr>
      <tr><td><strong>ACM DL / IEEE</strong></td><td>String A; filtrar conference/journal 2022–2026.</td></tr>
      <tr><td><strong>arXiv</strong></td><td>cs.CL, cs.AI, cs.IR; String A; preferir versão citada / peer-reviewed quando existir (ex. MedGraphRAG ACL).</td></tr>
      <tr><td><strong>Scholar</strong></td><td>Não contar na 1.ª passagem; só snowball a partir de artigos incluídos + sementes S01–S25.</td></tr>
    </tbody>
  </table>

  <h3>4.5 Processo de triagem (1.ª passagem)</h3>
  <ol>
    <li>Correr A, B e C; guardar data, query exacta e N bruto por base.</li>
    <li>Deduplicar por DOI/título; marcar sobreposição com a <a href="/pesquisa/survey/matriz_artigos">matriz</a> (S01–S25 já fichados).</li>
    <li>Título/abstract → incluir / excluir / incerto (dois passes; incerto vai a full text).</li>
    <li>Full text dos incluídos → ficha na matriz + DOI na <a href="/pesquisa/bibliografia">bibliografia</a> no mesmo ciclo.</li>
    <li>Parar a snowball quando 2 rondas não acrescentarem ≥3 artigos novos no núcleo 2022–2026.</li>
  </ol>

  <h2>5. Eixos de extracção (campos da matriz)</h2>
  <ul>
    <li>Referência (DOI/ACL) · ano · venue</li>
    <li>Problema · tarefa · idioma dos dados</li>
    <li>Arquitectura (IE, KG, RAG, LLM, híbrido)</li>
    <li>Dataset · acesso · tamanho</li>
    <li>Métricas · baselines · resultado principal</li>
    <li>Limitações declaradas · trabalhos futuros</li>
    <li>Gap residual para esta tese · relação com O01–O20 / eixo D</li>
  </ul>

  <h2>6. Síntese (secções previstas do artigo)</h2>
  <p>Rascunho preenchido em <a href="/pesquisa/survey/sintese">survey → síntese</a>.</p>
  <ol>
    <li>Extracção de informação clínica → estrutura</li>
    <li>Ontologias e KGs clínicos</li>
    <li>LLMs, RAG e GraphRAG em saúde</li>
    <li>Raciocínio temporal / longitudinal / multi-hop</li>
    <li>Avaliação, segurança, abstenção</li>
    <li>Recursos em português</li>
    <li>Lacunas e agenda de investigação</li>
  </ol>

  <p class="foot"><a href="/pesquisa/survey/">índice survey</a> · <a href="/pesquisa/survey/proposta-l1-prisma">proposta PRISMA (L1)</a> · <a href="/pesquisa/survey/matriz-artigos">matriz</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. 20/11/2026 · strings v1 fechadas 28/11/2026 · proposta v2 (L1) em 29/12/2026.</p>

</div>
