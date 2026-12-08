---
title: "Survey — log 1.ª passagem de busca"
sidebarLabel: "Survey — log de busca"
order: 4
group: "Survey"
---
<div class="diario-doc">

<p class="meta">1.ª passagem · corrida 28/11/2026 · strings no <a href="/pesquisa/survey/protocolo">protocolo</a> §4 · triagem A (hi-signal) 28/11/2026</p>

  <div class="box">
    <p>Objectivo deste log: tornar a busca <em>auditável</em> (data, query, N) e registar a 1.ª triagem título/abstract da string A. Sementes S01–S25 já fichadas entram no dedupe; novos inclui → S26–S32.</p>
  </div>

  <h2>1. N bruto (filtros 2022–2026 quando a base permite)</h2>
  <table>
    <thead>
      <tr><th>Base</th><th>String</th><th>N bruto</th><th>Notas</th></tr>
    </thead>
    <tbody>
      <tr><td>PubMed</td><td>A</td><td><strong>679</strong></td><td>eutils; pdat 2022–2026</td></tr>
      <tr><td>PubMed</td><td>B</td><td><strong>233</strong></td><td>idem</td></tr>
      <tr><td>PubMed</td><td>C</td><td><strong>172</strong></td><td>idem; inclui muitos hits fracos (Portuguese + clinical genérico)</td></tr>
      <tr><td>arXiv</td><td>A</td><td><strong>475</strong></td><td>cs.CL∪cs.AI∪cs.IR; submittedDate 2022–2026</td></tr>
      <tr><td>arXiv</td><td>B</td><td><strong>84</strong></td><td>idem</td></tr>
      <tr><td>arXiv</td><td>C</td><td><strong>15</strong></td><td>idem; volume baixo — útil</td></tr>
      <tr><td>ACL Anthology</td><td>A/C (exploratória)</td><td>não contado API</td><td>Hits relevantes manuais: MedGraphRAG, MED-COPILOT, AMG-RAG, medIKAL; PT: BRATECA, SemClinBr-citas, PROPOR 2026 (anafilaxia; narrativas→ontologia)</td></tr>
      <tr><td>ACM DL / IEEE</td><td>A</td><td>amostral (web)</td><td>Sem export RIS completo (paywall); triagem §8</td></tr>
      <tr><td>Google Scholar</td><td>—</td><td>—</td><td>Só snowball após triagem (protocolo)</td></tr>
    </tbody>
  </table>

  <p><strong>Soma bruta (só PubMed+arXiv, sem dedupe entre bases):</strong> A 679+475; B 233+84; C 172+15. Sobreposição PubMed↔arXiv e A∩B será grande — a ordem de magnitude útil para triagem é «centenas», não milhares únicos.</p>

  <h2>2. Recorte hi-signal (string A) — export para triagem</h2>
  <p>Em vez de triar os 679+475 de uma vez, 1.ª passagem de triagem usou consultas de alta densidade GraphRAG/KG+RAG clínico (ainda dentro do espaço A):</p>
  <ul>
    <li><strong>PubMed hi:</strong> GraphRAG / graph RAG / knowledge graph ∧ (RAG|retrieval-augmented) ∧ (clinical|EHR|biomedical|healthcare|medical) → ~86–200 IDs únicos sumarizados (266 após união de duas variantes).</li>
    <li><strong>arXiv hi:</strong> mesma família de termos em cs.CL∪cs.AI∪cs.IR, 2022–2026 → N bruto da query hi ~447; top 100 por data usados na triagem.</li>
  </ul>

  <h2>3. Dedupe vs S01–S25</h2>
  <p>Já na matriz (excluídos da «novidade»): Edge GraphRAG (S19), MedGraphRAG (S20), MedRAG KG-elicited (S21), scoping eval (S22), MediGRAF (S23), Liu KG-RAG triage (S24), BioMedKLM (S25). Hits PubMed/arXiv que só repetem esses títulos → <em>excluído-duplicado</em>.</p>

  <h2>4. Triagem título/abstract (1.ª leva A hi-signal)</h2>
  <table>
    <thead>
      <tr><th>Decisão</th><th>Trabalho</th><th>Nota</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Incluir</strong></td><td>GraphRAG-ADR (PMID 43021354)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s26">S26</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>Sesen et al. RAG vs GraphRAG CDS CKD (PMID 42990834)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s27">S27</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>MedKGent (PMID 43058248 / arXiv:2508.12393)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s28">S28</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>AMG-RAG (arXiv:2502.13010)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s29">S29</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>MED-COPILOT (arXiv:2603.00460)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s30">S30</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>medIKAL (arXiv:2406.14326)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s31">S31</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>Trust the Edge — audit KG causal (arXiv:2610.24390)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s32">S32</a></td></tr>
      <tr><td><strong>Incluir</strong> (2.ª leva)</td><td>BEACON-SP (arXiv:2610.09026)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s33">S33</a></td></tr>
      <tr><td><strong>Incluir</strong> (2.ª leva)</td><td>CUICurate (arXiv:2602.17949)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s34">S34</a></td></tr>
      <tr><td>Incerto</td><td>Vithanage et al. RAG configs IE EHR (PMID 42964527)</td><td>RAG sem grafo; contraste IE — fila B</td></tr>
      <tr><td>Incerto</td><td>Waikar &amp; Ramanathan KG+RAG protocols (PMID 42952574)</td><td>KG+RAG farmacologia; baixa prioridade</td></tr>
      <tr><td>Excluir</td><td>Maioria RAG clínico sem KG/grafo (chatbots, nursing scoping genérico, vacinação, etc.)</td><td>Fora do eixo IE→estrutura / GraphRAG</td></tr>
      <tr><td>Excluir</td><td>GraphRAG genérico não clínico (legal, enterprise code, audio, privacy-only)</td><td>Fora do domínio</td></tr>
    </tbody>
  </table>

  <h2>5. Triagem string C (1.ª leva PT — arXiv + PubMed hi)</h2>
  <table>
    <thead>
      <tr><th>Decisão</th><th>Trabalho</th><th>Nota</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Incluir</strong></td><td>ClinicalBr (arXiv:2606.07853)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s35">S35</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>LusoClin (arXiv:2611.23454)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s36">S36</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>Abonizio et al. SUS guidelines / HealthBench-BR (arXiv:2605.01077)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s37">S37</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>Almeida et al. NER clínico PT (arXiv:2603.26510)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s38">S38</a></td></tr>
      <tr><td>Já na biblio / semente</td><td>Jesus et al. extracção LLM notas PT (CSP 2026); SemClinBr; BioBERTpt; NestedClinBr; MedPT</td><td>Dedupe — não re-fichar agora</td></tr>
      <tr><td>Incerto</td><td>AnonyMed-BR / Guardians (PMID 41561863); FrameNet GBV (arXiv:2603.18124); PAINT pain multilingual</td><td>Úteis mas laterais ao eixo KG</td></tr>
      <tr><td>Excluir</td><td>Encoders PT genéricos (moBERTo, PortBERT, NorBERTo, Tucano); legal/finance PT; TEA-Bench coding</td><td>Fora do recorte clínico→estrutura</td></tr>
    </tbody>
  </table>

  <h2>6. Leitura operacional</h2>
  <ul>
    <li><strong>A</strong>: núcleo GraphRAG EN fechou S26–S34; cauda PubMed/arXiv ainda tem volume mas retornos marginais.</li>
    <li><strong>C</strong>: 1.ª leva PT devolveu ClinicalBr, LusoClin, HealthBench-BR, NER-benchmark — nenhum fecha IE→KG/GraphRAG em PT.</li>
    <li><strong>B</strong>: 1.ª leva fechou S39–S42 (IE→KG / RE ontológica / RE bilingue).</li>
    <li>ACM/IEEE A ainda pendente.</li>
    <li>Achados fortes para o gap: eval de construção (S32), GraphRAG ≠ sempre melhor CDS (S27), teto NER PT actualizado (S38), guidelines SUS sem grafo (S37).</li>
  </ul>

  <h2>7. Triagem string B (1.ª leva IE→estrutura)</h2>
  <table>
    <thead>
      <tr><th>Decisão</th><th>Trabalho</th><th>Nota</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Incluir</strong></td><td>Clinical KG multi-LLM RAG (arXiv:2601.01844)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s39">S39</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>ANCHOR-RE (arXiv:2608.03154)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s40">S40</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>RELATE (arXiv:2509.19057)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s41">S41</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>RE clínico EN–TR (arXiv:2601.09367)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s42">S42</a></td></tr>
      <tr><td>Incerto</td><td>GapDNER; joint concept/assertion/RE (Cheng); PubMedCausal</td><td>Úteis se full text mostrar caminho a KG</td></tr>
      <tr><td>Já coberto</td><td>NestedClinBr / BioNestedNER (S13); SemClinBr relações (S01)</td><td>Dedupe</td></tr>
      <tr><td>Excluir</td><td>RE só em abstracts sem schema; NER flat genérico</td><td>Sem caminho a estrutura/KG</td></tr>
    </tbody>
  </table>

  <h2>8. ACM DL / IEEE / BRACIS / PROPOR (amostral string A+C)</h2>
  <table>
    <thead>
      <tr><th>Decisão</th><th>Trabalho</th><th>Nota</th></tr>
    </thead>
    <tbody>
      <tr><td>Já fichado</td><td>MedRAG (WWW’25); BioMedKLM (KDD’25)</td><td>S21 / S25</td></tr>
      <tr><td><strong>Incluir</strong></td><td>Baptista &amp; Garcia GraphRAG EHR FHIR (BRACIS 2025)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s48">S48</a></td></tr>
      <tr><td><strong>Incluir</strong> (PROPOR/PhysioNet)</td><td>BRATECA; narrativas→ontologia; anafilaxia; NormaTex-MapSNOMED; DATASUS KG</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s43">S43</a>–<a href="/pesquisa/survey/matriz_artigos#s47">S47</a></td></tr>
      <tr><td>Incerto / snowball</td><td>EMERGE (CIKM’24); JBI ontology-grounded GraphRAG 2026; EagleCare ICU-KG; MGPRAG (IEEE Access); ClinicalGraph (IEEE)</td><td>EN; prioridade baixa face a G1–G3</td></tr>
      <tr><td>Excluir</td><td>Graph RAG MeSH/MedQA genérico sem IE de notas</td><td>Redundante com S19–S21</td></tr>
    </tbody>
  </table>
  <p>Export RIS completo ACM/IEEE continua desejável para auditoria; a amostragem web + ACL/PROPOR já cobriu os hits alinhados ao recorte.</p>

  <h2>9. Snowball ronda 1 (Semantic Scholar, 28/11/2026)</h2>
  <p>Sementes: arXiv S39 (falhou 429), S40 ANCHOR-RE (refs), S32 Trust the Edge (refs), Edge/MedKGent/RELATE (429 parcial). Filtro título GraphRAG/KG/RE/clinical.</p>
  <table>
    <thead>
      <tr><th>Decisão</th><th>Trabalho</th><th>Nota</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Incluir</strong></td><td>KARE — KG community retrieval (arXiv:2410.04585)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s49">S49</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>CausalRAG (arXiv:2503.19878)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s50">S50</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>Causal-Audit (arXiv:2607.15281 / ACL Findings)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s51">S51</a></td></tr>
      <tr><td><strong>Incluir</strong></td><td>KAT-GNN (arXiv:2511.01249)</td><td>→ <a href="/pesquisa/survey/matriz_artigos#s52">S52</a></td></tr>
      <tr><td>Já na matriz</td><td>MedGraphRAG, Edge GraphRAG, RELATE</td><td>Dedupe</td></tr>
      <tr><td>Incerto (r2)</td><td>PubMed KG 2.0; BiomedRAG; ZSRE BioRE benchmark; LLM+KG anti-hallucination; LEAP (JAMIA RE)</td><td>Literatura/KG geral — baixa prioridade face a G1</td></tr>
      <tr><td>Excluir</td><td>Drug-drug contrastive RE; calibration-only NLP</td><td>Fora do eixo IE→KG clínico / regimes</td></tr>
    </tbody>
  </table>
  <p><strong>Full text / abstract profundo (âncoras G2/G3):</strong> S27 TLDR confirma RAG &gt; GraphRAG em correctness CDS; S20 MedGraphRAG Triple Graph + U-Retrieval, 129 cites ACL; S22 scoping — eval layer-specific e safety ainda inconsistentes.</p>

  <h2>10. Full text âncoras (28/11/2026)</h2>
  <p>PDF lido e fichas actualizadas: <a href="/pesquisa/survey/matriz_artigos#s20">S20</a>, <a href="/pesquisa/survey/matriz_artigos#s32">S32</a>, <a href="/pesquisa/survey/matriz_artigos#s39">S39</a>, <a href="/pesquisa/survey/matriz_artigos#s51">S51</a>. Resumo numérico na <a href="/pesquisa/survey/sintese#ft">síntese §8</a>. S27 já tinha TLDR peer-review (RAG &gt; GraphRAG em correctness CDS).</p>

  <h2>11. Próximos passos</h2>
  <ol>
    <li>Densificar <a href="/pesquisa/survey/prosa">prosa v1</a>; full text S01/S22/S27 se faltar número.</li>
    <li>Snowball r2 / RIS ACM-IEEE só se auditoria ou prosa pedirem.</li>
  </ol>

  <p class="foot"><a href="/pesquisa/survey/">índice survey</a> · <a href="/pesquisa/survey/protocolo">protocolo</a> · <a href="/pesquisa/survey/matriz_artigos">matriz</a>. 28/11/2026.</p>

</div>
