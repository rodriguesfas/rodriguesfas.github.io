---
title: "Survey — síntese por eixos"
sidebarLabel: "Survey — síntese"
order: 6
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Rascunho de síntese · 28/11/2026 · fichas <a href="/pesquisa/survey/matriz_artigos">S01–S48</a> · gaps <a href="/pesquisa/survey/gaps_residuais">G1–G4</a> · protocolo §6</p>

  <div class="box">
    <p>Texto de trabalho para as secções de síntese do artigo de revisão — não o manuscript final. Cada eixo resume o que a triagem mostrou, cita fichas âncora e aponta o gap residual. Tom: nota de estudo do autor.</p>
  </div>

  <h2>0. Tese em uma frase</h2>
  <p>Entre 2022 e 2026, a literatura em inglês consolidou <a href="https://arxiv.org/abs/2404.16130">GraphRAG</a> / KG-RAG clínico e pipelines IE→grafo; em português brasileiro a prateleira avançou em NER, corpora, benchmarks de LLM e ontologia/terminologia leve — mas <strong>não</strong> fecha IE de notas → grafo de paciente consultável com avaliação da construção e mapa de regimes face a RAG denso (<a href="/pesquisa/survey/gaps_residuais#g1">G1</a>–<a href="/pesquisa/survey/gaps_residuais#g3">G3</a>).</p>

  <h2 id="e1">1. Extracção de informação clínica → estrutura</h2>
  <p>O eixo começa na IE clássica e sobe até predicados utilizáveis em grafo.</p>
  <ul>
    <li><strong>PT-BR.</strong> <a href="/pesquisa/survey/matriz_artigos#s01">SemClinBr</a> fixa entidades + relações simplificadas; <a href="/pesquisa/survey/matriz_artigos#s13">NestedClinBr</a> / BioNestedNER cobrem nested/discontinuous; <a href="/pesquisa/survey/matriz_artigos#s11">BioBERTpt</a> e o benchmark <a href="/pesquisa/survey/matriz_artigos#s38">Almeida et al.</a> actualizam o teto NER (mmBERT micro F1 0,76). Jesus et al. (CSP) e <a href="/pesquisa/survey/matriz_artigos#s37">HealthBench-BR / PCDT</a> mostram LLMs em extracção/recall de guideline — sem schema de grafo.</li>
    <li><strong>EN / cross-lingual.</strong> RE agentic (<a href="/pesquisa/survey/matriz_artigos#s40">ANCHOR-RE</a>), RE→predicado ontológico (<a href="/pesquisa/survey/matriz_artigos#s41">RELATE</a> + Biolink), IE narrativa→KG RDF (<a href="/pesquisa/survey/matriz_artigos#s39">Das et al.</a>), RE bilingue EN–TR (<a href="/pesquisa/survey/matriz_artigos#s42">Aidynkyzy</a>). Antepassado metodológico: OntoILPER (semente).</li>
    <li><strong>Leitura.</strong> O gargalo em PT já não é «falta encoder»; é subir de span/relação flat a estrutura operacional (G1). Normalização <a href="https://www.snomed.org/">SNOMED CT</a> (<a href="/pesquisa/survey/matriz_artigos#s46">NormaTex-MapSNOMED</a>) e ontologia leve (<a href="/pesquisa/survey/matriz_artigos#s44">S44</a>) são elos, não o pipeline completo.</li>
  </ul>

  <h2 id="e2">2. Ontologias e KGs clínicos</h2>
  <ul>
    <li><strong>Construção a escala (EN).</strong> <a href="/pesquisa/survey/matriz_artigos#s28">MedKGent</a> (~3M triplos temporais a partir de PubMed); survey <a href="/pesquisa/survey/matriz_artigos#s25">BioMedKLM</a> mapeia LLM↔KG; <a href="/pesquisa/survey/matriz_artigos#s32">Trust the Edge</a> mostra que sinais de validação de KG text-mined (lift, ordem de códigos, literatura) são fracos para direcção causal.</li>
    <li><strong>PT.</strong> KG terminológico <a href="/pesquisa/survey/matriz_artigos#s47">DATASUS RTS</a> (~1,4M triplos); ontologia derivada de anotações (<a href="/pesquisa/survey/matriz_artigos#s44">S44</a>). Nenhum instancia grafo de <em>paciente</em> a partir de evolução livre anotada tipo SemClinBr.</li>
    <li><strong>Leitura.</strong> Distinguir KG de terminologia/admin de KG de narrativa clínica. G3 pede métricas sobre o artefacto (arestas, paths, provenance), não só QA a jusante.</li>
  </ul>

  <h2 id="e3">3. LLMs, RAG e GraphRAG em saúde</h2>
  <ul>
    <li><strong>Método-base.</strong> <a href="/pesquisa/survey/matriz_artigos#s19">Edge et al.</a> (comunidades + map-reduce); especializações clínicas: <a href="/pesquisa/survey/matriz_artigos#s20">MedGraphRAG</a> (Triple Graph + U-Retrieval; ACL 2025), <a href="/pesquisa/survey/matriz_artigos#s21">MedRAG</a>, <a href="/pesquisa/survey/matriz_artigos#s23">MediGRAF</a>, <a href="/pesquisa/survey/matriz_artigos#s24">Liu KG-RAG triage</a>, <a href="/pesquisa/survey/matriz_artigos#s29">AMG-RAG</a>, <a href="/pesquisa/survey/matriz_artigos#s30">MED-COPILOT</a>, <a href="/pesquisa/survey/matriz_artigos#s33">BEACON-SP</a>, <a href="/pesquisa/survey/matriz_artigos#s26">GraphRAG-ADR</a>, <a href="/pesquisa/survey/matriz_artigos#s34">CUICurate</a>, <a href="/pesquisa/survey/matriz_artigos#s49">KARE</a> (communities para predição), <a href="/pesquisa/survey/matriz_artigos#s50">CausalRAG</a>.</li>
    <li><strong>Contraste crítico.</strong> <a href="/pesquisa/survey/matriz_artigos#s27">Sesen et al.</a>: correctness clínica RAG 76,6% &gt; GraphRAG 75,6% &gt; GPT-4o 70,8% (CDS CKD; 70×9); GraphRAG ↑ especificidade sem ↑ correctness. Scoping <a href="/pesquisa/survey/matriz_artigos#s22">S22</a>: 157 estudos; construção do grafo só 6/27 GraphRAG (22,2%); offline 89,2%.</li>
    <li><strong>Brasil / FHIR.</strong> <a href="/pesquisa/survey/matriz_artigos#s48">Baptista &amp; Garcia (BRACIS)</a> — GraphRAG 1-hop sobre EHR sintético FHIR; melhora comprehensiveness, não fecha notas livres pt-BR.</li>
    <li><strong>Leitura.</strong> G2 (mapa de regimes) é obrigatório: tipo de pergunta × densidade do grafo × custo. GraphRAG é hipótese a testar, não default.</li>
  </ul>

  <h2 id="e4">4. Raciocínio temporal / longitudinal / multi-hop</h2>
  <ul>
    <li><strong>EN.</strong> TIMER (viés de recência em EHR); MedKGent (dinâmica do conhecimento na literatura); <a href="/pesquisa/survey/matriz_artigos#s52">KAT-GNN</a> (SNOMED + temporal GNN em EHR); multi-hop em benchmarks tipo MedHopQA; BEACON-SP e MediGRAF no paciente.</li>
    <li><strong>PT.</strong> TempClinBr / CardioBERTpt na linha de sementes; SemClinBr sem eixo temporal rico; ClinicalBr (<a href="/pesquisa/survey/matriz_artigos#s35">S35</a>) avalia decisão clínica em casos SciELO, não timeline de prontuário.</li>
    <li><strong>Leitura.</strong> G4: timeline multidocumento pt-BR ligada a grafo consultável — extensão natural de G1 se houver dados; não substitui G1–G3 como núcleo.</li>
  </ul>

  <h2 id="e5">5. Avaliação, segurança, abstenção</h2>
  <ul>
    <li>Scoping RAG/GraphRAG saúde (<a href="/pesquisa/survey/matriz_artigos#s22">S22</a>): heterogeneidade de métricas; deploy e incerteza pouco cobertos.</li>
    <li>Audit de construção (<a href="/pesquisa/survey/matriz_artigos#s32">S32</a>), paths causais explícitos (<a href="/pesquisa/survey/matriz_artigos#s51">Causal-Audit</a>) e validade de triplos (<a href="/pesquisa/survey/matriz_artigos#s28">S28</a>) são as âncoras mais úteis para G3.</li>
    <li>Garcia et al. (PROPOR, bulas): retrieve ingénuo pode induzir anchoring — cautela para qualquer RAG/GraphRAG em PT.</li>
    <li><strong>Leitura.</strong> Agenda mínima de eval para um método novo: (i) qualidade do grafo; (ii) QA por regime de pergunta; (iii) proveniência path/span; (iv) falha calibrada / abstenção onde o grafo é incompleto.</li>
  </ul>

  <h2 id="e6">6. Recursos em português</h2>
  <p>Inventário detalhado em <a href="/pesquisa/survey/corpora_pt">corpora PT</a>. Síntese:</p>
  <table>
    <thead>
      <tr><th>Camada</th><th>Exemplos (fichas)</th><th>Serve a G1?</th></tr>
    </thead>
    <tbody>
      <tr><td>IE anotada</td><td>SemClinBr, NestedClinBr</td><td>Sim — seed de entidades/relações</td></tr>
      <tr><td>Escala sem gold</td><td>BRATECA (<a href="/pesquisa/survey/matriz_artigos#s43">S43</a>)</td><td>Pré-treino / IR; não eval de grafo sozinho</td></tr>
      <tr><td>Sintético / EU</td><td>LusoClin (<a href="/pesquisa/survey/matriz_artigos#s36">S36</a>)</td><td>Contraste; não substitui BR gold</td></tr>
      <tr><td>LLM / guideline</td><td>ClinicalBr, MedPT, HealthBench-BR, anafilaxia (<a href="/pesquisa/survey/matriz_artigos#s45">S45</a>)</td><td>Eval a jusante; pouco schema</td></tr>
      <tr><td>Terminologia / ontologia</td><td>S44, NormaTex, DATASUS KG</td><td>Elos; não instanciam paciente</td></tr>
    </tbody>
  </table>
  <p>≥3 datasets viáveis para a contribuição de método (hipótese G1): SemClinBr (relações), NestedClinBr (estrutura de menção), mais um de (a) fatia BRATECA anotada sob protocolo, (b) benchmark de perguntas relacionais construído sobre gold, ou (c) sintético controlado com grafo-ground-truth — a fechar no desenho experimental, não neste rascunho.</p>

  <h2 id="e7">7. Lacunas e agenda</h2>
  <p>Filtro completo em <a href="/pesquisa/survey/gaps_residuais">gaps residuais</a>. Prioridade para a tese:</p>
  <ol>
    <li><strong>G1∩G3</strong> — construir e <em>medir</em> o grafo a partir de IE clínica pt-BR.</li>
    <li><strong>G2</strong> — publicar o mapa de regimes (grafo vs denso) no mesmo protocolo, com fatia PT se possível.</li>
    <li><strong>G4</strong> — extensão temporal quando o recurso longitudinal existir.</li>
  </ol>
  <p>Isto posiciona a contribuição&nbsp;1 (este survey) como delimitação defendável e a contribuição&nbsp;3 como método+eval sobre o buraco que a literatura EN não transferiu ao pt-BR — alinhado a <a href="/pesquisa/matriz_oportunidades">O11</a> e a <a href="/pesquisa/estrutura_tese_tres_contribuicoes">três contribuições</a>.</p>

  <h2 id="ft">8. Aprofundamento full text (âncoras G1–G3)</h2>
  <p>Leitura PDF (arXiv/ACL) das fichas marcadas <span class="tag cit">full text</span> — números que entram na prosa do artigo:</p>
  <ul>
    <li><strong><a href="/pesquisa/survey/matriz_artigos#s20">S20 MedGraphRAG</a>.</strong> +~10%/+8% vs sem retrieve (fact-check/Q&amp;A); +~8%/+5% vs GraphRAG; ganhos maiores em Llama-2 pequenos; Triple Graph + U-Retrieval. Não mede qualidade do grafo como objecto.</li>
    <li><strong><a href="/pesquisa/survey/matriz_artigos#s32">S32 Trust the Edge</a>.</strong> Coding-order 54,2% vs extractor 69,4% (direcção); literatura 30,4% cobertura; QA: demotion 37,2% accuracy e 17,3%→6,1% respostas sem evidência a recall 86,3%. Lema: EHR-supported, direction-uncertain.</li>
    <li><strong><a href="/pesquisa/survey/matriz_artigos#s39">S39 Clinical KG</a>.</strong> 40 relatos CORAL → ~18k triplos/coorte; atributos correctos ~73%; Gemini entity/attr 99,4%/97,5%, SPARQL 98,1%, hallucination 0,18%. Eval de <em>construção</em> sem gold absoluto.</li>
    <li><strong><a href="/pesquisa/survey/matriz_artigos#s51">S51 Causal-Audit</a>.</strong> WIQA: +12–20 pp vs CDCR-SFT sem fine-tune; CoT livre instável em domínio médico. Paths + contrafactual audit.</li>
  </ul>
  <p><strong>Implicação para a prosa.</strong> O parágrafo de agenda pode afirmar com citação: (i) GraphRAG médico EN já é SOTA em Q&amp;A (S20) mas o mapa de regimes exige S27; (ii) quem constrói KG a partir de texto precisa de audit de suporte/direcção (S32) e de métricas de artefacto (S39); (iii) paths explícitos batem rationale livre (S51). O buraco PT (G1) permanece: nenhum destes quatro opera sobre SemClinBr/notas pt-BR.</p>

  <h2>9. Limites desta síntese</h2>
  <ul>
    <li>1.ª passagem: PubMed+arXiv em N bruto; ACM/IEEE amostral (sem RIS completo).</li>
    <li>Full text selectivo nas âncoras acima; restante S26+ ainda abstract-first.</li>
    <li>Snowball r1 feito; r2 só se G1–G3 pedirem.</li>
  </ul>

  <p class="foot"><a href="/pesquisa/survey/">índice</a> · <a href="/pesquisa/survey/prosa">prosa</a> · <a href="/pesquisa/survey/protocolo">protocolo</a> · <a href="/pesquisa/survey/matriz_artigos">matriz</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. 28/11/2026 (S01–S52; full text âncoras).</p>

</div>
