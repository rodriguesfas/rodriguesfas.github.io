---
title: "Survey — BibTeX e estilo JBS"
sidebarLabel: "Survey — BibTeX"
order: 8
group: "Survey"
---
<div class="diario-doc">

<p class="meta">29/11/2026 · acompanhante da <a href="/pesquisa/survey/prosa">prosa v3</a> · venue de trabalho JBS</p>

  <div class="box">
    <p>Ficheiro BibTeX: <a href="/pesquisa/survey/refs.bib"><code>refs.bib</code></a> (cópia estática no site; fonte no repo em <code>pesquisa/survey/refs.bib</code>). Gerado a partir do mapa claim→fonte (§12 da prosa) e das âncoras citadas no corpo. Preferência de chave: DOI Crossref → ACL Anthology → arXiv.</p>
  </div>

  <h2>1. Estilo da venue</h2>
  <p>
    <em>Journal of Biomedical Semantics</em> (Springer / BMC) usa referências <strong>numéricas</strong> no texto (estilo Vancouver / BMC). Na submissão Overleaf/Springer Nature, o template BMC costuma carregar <code>vancouver.bst</code> ou o estilo BMC equivalente — não author-year. A prosa actual permanece author-year + URL para leitura no site; na conversão ao manuscript, cada citação vira número via BibTeX.
  </p>
  <p>
    Alternativa <em>Journal of Biomedical Informatics</em>: também numérico (Elsevier / Vancouver). As mesmas chaves BibTeX servem; muda o <code>.bst</code> / estilo Elsevier.
  </p>

  <h2>2. Claim → chave BibTeX (§12)</h2>
  <table>
    <thead>
      <tr><th>Claim</th><th>Chave preferida</th><th>Canónico</th></tr>
    </thead>
    <tbody>
      <tr><td>GraphRAG método-base</td><td><code>arxiv_2404_16130</code></td><td><a href="https://arxiv.org/abs/2404.16130">arXiv:2404.16130</a></td></tr>
      <tr><td>SemClinBr</td><td><code>Oliveira_2022</code></td><td><a href="https://doi.org/10.1186/s13326-022-00269-1">doi:10.1186/s13326-022-00269-1</a></td></tr>
      <tr><td>MedGraphRAG +10%/+8%</td><td><code>wu-etal-2025-medical</code></td><td><a href="https://doi.org/10.18653/v1/2025.acl-long.1381">doi ACL</a></td></tr>
      <tr><td>RAG &gt; GraphRAG correctness CDS</td><td><code>Sesen_2026</code></td><td><a href="https://doi.org/10.1136/bmjdh-2026-000041">doi:10.1136/bmjdh-2026-000041</a></td></tr>
      <tr><td>Eval construção ~22% GraphRAG</td><td><code>Zhao_2026</code></td><td><a href="https://doi.org/10.2196/90046">doi:10.2196/90046</a></td></tr>
      <tr><td>Direcção 54% / demotion 17%→6%</td><td><code>arxiv_2610_24390</code></td><td><a href="https://arxiv.org/abs/2610.24390">arXiv:2610.24390</a></td></tr>
      <tr><td>~18k triplos; halluci. &lt;1%</td><td><code>arxiv_2601_01844</code></td><td><a href="https://arxiv.org/abs/2601.01844">arXiv:2601.01844</a></td></tr>
      <tr><td>Causal-Audit +12–20 pp WIQA</td><td><code>Lan_2026</code></td><td><a href="https://doi.org/10.18653/v1/2026.findings-acl.607">doi Findings</a></td></tr>
      <tr><td>BRATECA escala</td><td><code>dias-ulbrich-2022-brateca</code></td><td><a href="https://doi.org/10.13026/ay8n-qf21">doi PhysioNet</a></td></tr>
      <tr><td>DATASUS KG 1,4M</td><td><code>pires-etal-2026-formalizing</code></td><td><a href="https://aclanthology.org/2026.propor-1.90/">ACL 2026.propor-1.90</a></td></tr>
    </tbody>
  </table>

  <h2>3. Duplicados a colapsar na submissão</h2>
  <ul>
    <li><code>Wu_2025</code> (Crossref) ≡ <code>wu-etal-2025-medical</code> (ACL) — usar a chave ACL.</li>
    <li><code>Lan_2026</code> (DOI) ≡ <code>arxiv_2607_15281</code> — usar DOI.</li>
    <li><code>Zhang_2026</code> (npj) ≡ <code>arxiv_2508_12393</code> — usar DOI.</li>
  </ul>

  <h2>4. Checklist manuscript</h2>
  <ol>
    <li>Submissão/preview: <code>pesquisa/survey/manuscript/bmc/survey_jbs_bmc.tex</code> (<code>bmcart</code> + Vancouver). Espelho editável: <code>survey_jbs_en.tex</code> (<code>article</code> + <code>unsrt</code>). Mesmo <code>refs.bib</code>.</li>
    <li>A prosa do site permanece em PT; o pacote BMC EN é o caminho de submissão.</li>
    <li>Verificar URLs DOI com <code>https://doi.org/…</code> (Crossref por vezes devolve <code>http://dx.doi.org</code>).</li>
    <li>Entradas manuais (Baptista BRACIS, Jesus CSP, BioMedKLM, OntoILPER) — completar autores se o PDF final exigir.</li>
  </ol>

  <p class="foot"><a href="/pesquisa/survey/">índice</a> · <a href="/pesquisa/survey/prosa">prosa</a> · <a href="/pesquisa/bibliografia">bibliografia</a>. 29/11/2026.</p>

</div>
