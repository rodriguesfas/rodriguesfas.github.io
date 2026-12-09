---
title: "Panorama de surveys (2025–2026), saturação e recorte de lacunas"
sidebarLabel: "Surveys 2025–2026 e lacunas"
order: 11
group: "Survey"
---
<div class="diario-doc">

<p class="meta">Mapeamento de saturação e recorte de tese · 08/12/2026 · alinha-se a <a href="/pesquisa/survey/gaps-residuais">gaps residuais G1–G4</a> e <a href="/pesquisa/bibliografia">bibliografia</a></p>

  <div class="box">
    <p><strong>Síntese da decisão de recorte (08/12/2026).</strong> Surveys amplos sobre «SLMs em saúde», «RAG/GraphRAG em saúde», «LLMs + KGs em biomedicina» e «LLMs neuro-simbólicos na medicina» já foram publicados em 2025–2026. Em vez de disputar eixos saturados ou atacar quatro lacunas simultaneamente, o foco prioritário da tese concentra-se em <strong>uma única lacuna profunda (L1, convergente com <a href="/pesquisa/survey/gaps-residuais#g1">G1</a> ∩ <a href="/pesquisa/survey/gaps-residuais#g3">G3</a>)</strong>: construção e validação de grafos de conhecimento clínicos orientados por ontologias a partir de narrativas médicas desestruturadas, com preservação de negação, incerteza e temporalidade.</p>
  </div>

  <h2>1. Mapa de saturação — surveys e revisões sistemáticas (2025–2026)</h2>
  <p>Revisões recentes que <strong>não devem ser replicadas</strong> em escopo amplo. Servem como fronteira explícita de diferenciação para o protocolo do <a href="/pesquisa/survey/protocolo">survey</a> (contribuição&nbsp;1).</p>
  <table>
    <thead>
      <tr><th>Eixo saturado</th><th>Referência âncora</th><th>O que já fecha</th><th>O que deixa em aberto</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>SLMs em saúde (visão geral)</strong></td>
        <td>Garg et al. (2025) — <a href="https://arxiv.org/abs/2504.17119">arXiv:2504.17119</a></td>
        <td>Taxonomia de SLMs (&lt;10B) em saúde: privacidade on-prem, quantização, fine-tuning, custo computacional e latência.</td>
        <td>Pouca evidência experimental de SLMs acoplados a grafos/ontologias com validação estrutural fora do inglês.</td>
      </tr>
      <tr>
        <td><strong>RAG biomédico (visão geral)</strong></td>
        <td>Amugongo et al. (2025) — <a href="https://doi.org/10.1371/journal.pdig.0000877">PLOS Digital Health</a>;<br/>He et al. (2026) — <a href="https://doi.org/10.1007/s10462-026-11743-y">AI Review</a> · <a href="https://arxiv.org/abs/2505.01146">arXiv</a></td>
        <td>Mapeamento amplo (~180 registos em He et al.) de paradigmas naive, avançado e modular de RAG biomédico, datasets e métricas clínicas.</td>
        <td>Predomínio de inglês/chinês; avaliação em camadas (qualidade do artefacto intermédio vs. resposta final) ainda frágil.</td>
      </tr>
      <tr>
        <td><strong>Avaliação de RAG e GraphRAG em saúde</strong></td>
        <td>Scoping review <em>JMIR</em> (2026) — <a href="https://doi.org/10.2196/90046">doi</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13432247/">PMC</a></td>
        <td>157 estudos avaliando RAG e GraphRAG em saúde (56,7% QA clínico; 44,6% CDS); categorização de métodos de avaliação.</td>
        <td>Avaliações quase todas offline; <strong>construção do grafo</strong> e validade estrutural raramente medidas diretamente.</td>
      </tr>
      <tr>
        <td><strong>Unificação ampla LLMs + KGs em biomedicina</strong></td>
        <td>Xu et al. / BioMedKLM (2025) — <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12995553/">PMC</a></td>
        <td>Panorama amplo da sinergia bidirecional LLM↔KG (genes, fármacos, literatura e saúde); foco predominante em consumo de KG pronto para QA/RAG.</td>
        <td>Foco amplo em biomedicina molecular e literatura; pouca profundidade em narrativas clínicas ruidosas e línguas não-inglesas.</td>
      </tr>
      <tr>
        <td><strong>LLMs neuro-simbólicos na medicina clínica</strong></td>
        <td>Gorenshtein et al. (dez/2026) — <a href="https://doi.org/10.1038/s41746-026-03364-0">npj Digital Medicine</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12935018/">PMC</a></td>
        <td>Revisão sistemática PRISMA (21 estudos, 18 cenários clínicos); taxonomia em 4 níveis de autoridade simbólica (<em>structured output</em>, <em>rule-guided generation</em>, <em>knowledge retrieval</em>, <em>iterative validation</em>); ganho mediano +21,9%; 100% mitigam alucinação e 81,0% alinham diretrizes.</td>
        <td>Escalabilidade de raciocínio OWL em tempo real, restrições em tempo de decodificação (vs. pós-geração) e fidelidade ontológica das cadeias de raciocínio.</td>
      </tr>
      <tr>
        <td><strong>Benchmarks MCQ médicos no Brasil</strong></td>
        <td>Bruneti Severino et al. (2025) — <a href="https://doi.org/10.1136/bmjhci-2024-101195">BMJ HCI</a>;<br/>Fernandes da Silva et al. (2026) — <a href="https://doi.org/10.2196/89839">JMIR MedEdu</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13263655/">PMC</a></td>
        <td>Avaliação de LLMs e SLMs no Revalida e no ENAMED (99 itens, 5 execuções, erro de convergência); modelos de fronteira &gt;90% e SLMs puros 12–15&nbsp;pp atrás.</td>
        <td>Os próprios estudos reconhecem que múltipla escolha (MCQ) não captura raciocínio clínico longitudinal, extração estruturada nem veracidade de referências.</td>
      </tr>
    </tbody>
  </table>

  <h2>2. Artigos adicionais mapeados (08/12/2026)</h2>
  <p>Trabalhos incorporados à <a href="/pesquisa/bibliografia">base bibliográfica</a> nesta rodada (mantendo congelada a contagem S01–S52 do pacote de 29/11/2026 até decisão de nova passagem no <a href="/pesquisa/survey/protocolo">protocolo</a>):</p>
  <ul>
    <li><strong>Gorenshtein, A. et al. (dez/2026)</strong> — <em>Neuro-symbolic LLM integration in clinical medicine: a systematic review and taxonomy</em>. <a href="https://doi.org/10.1038/s41746-026-03364-0">npj Digital Medicine</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12935018/">PMC12935018</a>. Evidência quantitativa de que o ganho clínico escala com o grau de autoridade simbólica, mas destaca gargalos abertos em verificação estrutural e escalabilidade ontológica.</li>
    <li><strong>He, J. et al. (2026)</strong> — <em>Retrieval-Augmented Generation in Biomedicine: A Survey of Technologies, Datasets, and Clinical Applications</em>. <a href="https://doi.org/10.1007/s10462-026-11743-y">Artificial Intelligence Review</a> · <a href="https://arxiv.org/abs/2505.01146">arXiv:2505.01146</a>. Confirma a migração de RAG textual em chunks para representações em grafo e métricas factuais específicas do domínio.</li>
    <li><strong>Garg, M. et al. (2025)</strong> — <em>The Rise of Small Language Models in Healthcare: A Comprehensive Survey</em>. <a href="https://arxiv.org/abs/2504.17119">arXiv:2504.17119</a>. Fecha a referência de survey para a frente de SLMs em saúde (<a href="/pesquisa/revisao-exploratoria-gaps-llm-saude">revisão exploratória §2.5</a>).</li>
    <li><strong>Song, J. et al. (set/2026)</strong> — <em>OntologyAligner: Ontology-Aligned Retrieval and Hierarchy-Guided Large Language Model Reranking for Biomedical Ontology Normalization</em>. <a href="https://arxiv.org/abs/2609.10055">arXiv:2609.10055</a>. Pipeline multi-estágio (retrieval vetorial + reranking guiado pela hierarquia ontológica) diretamente pertinente à etapa de normalização em L1/G1.</li>
    <li><strong>Wang, Z. et al. (2025)</strong> — <em>A perspective for adapting generalist AI to specialized medical AI applications and their challenges</em>. <a href="https://doi.org/10.1038/s41746-025-01789-7">npj Digital Medicine</a>. Argumento metodológico sobre limites de modelos generalistas face a sistemas especializados e requisitos de validação clínica.</li>
    <li><strong>Fernandes da Silva, F. de L. et al. (2026)</strong> — <em>Performance of Large Language Models on the Brazilian National Medical Education Examination: Comparative Benchmark Study</em>. <a href="https://doi.org/10.2196/89839">JMIR Medical Education</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13263655/">PMC13263655</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/42213480/">PMID 42213480</a>. Documenta a saturação de provas MCQ no Brasil, o gap de 12–15&nbsp;pp de SLMs sem estrutura e o conceito de <em>Convergence Error</em> (viés coletivo de modelos generalistas em protocolos locais).</li>
    <li><strong>Bruneti Severino, J. V. et al. (2025)</strong> — <em>Benchmarking open-source large language models on Portuguese Revalida multiple-choice questions</em>. <a href="https://doi.org/10.1136/bmjhci-2024-101195">BMJ Health &amp; Care Informatics</a>. Antecessor direto em exames médicos brasileiros com modelos abertos.</li>
  </ul>

  <h2>3. Quatro lacunas ainda abertas (dez/2026) e relação com G1–G4</h2>
  <table>
    <thead>
      <tr><th>Lacuna</th><th>Descrição científica</th><th>Relação com G1–G4</th><th>Papel na tese</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>L1 — Narrativa clínica → KG orientado por ontologia</strong></td>
        <td>Transformar texto clínico livre/ruidoso (evoluções, relatos, diários) em grafos semanticamente válidos e alinhados a ontologias (<a href="https://www.nlm.nih.gov/research/umls/">UMLS</a>, <a href="https://www.snomed.org/">SNOMED CT</a>, <a href="https://icd.who.int/">CID</a>), preservando negação, incerteza, temporalidade e consistência formal — com métricas estruturais de construção.</td>
        <td>Converge com <a href="/pesquisa/survey/gaps-residuais#g1">G1</a> ∩ <a href="/pesquisa/survey/gaps-residuais#g3">G3</a> (+ extensão <a href="/pesquisa/survey/gaps-residuais#g4">G4</a>)</td>
        <td><strong>Núcleo único da tese</strong> (contribuições 1, 2 e 3)</td>
      </tr>
      <tr>
        <td><strong>L2 — Fidelidade estrutural e abstinência verificável</strong></td>
        <td>Garantir que a cadeia de raciocínio respeite o grafo/ontologia (não só resposta final) e acionar abstinência seletiva quando faltam evidências ou há conflito.</td>
        <td>Apoio a <a href="/pesquisa/survey/gaps-residuais#g2">G2</a> / <a href="/pesquisa/survey/gaps-residuais#g3">G3</a></td>
        <td>Restrita à validação ontológica e textual das triplas/arestas geradas em L1</td>
      </tr>
      <tr>
        <td><strong>L3 — Raciocínio simbólico com SLMs locais (LGPD/GDPR)</strong></td>
        <td>Viabilizar construção/validação estruturada em hardware hospitalar on-premise (SLMs 7B–14B) sem o gargalo de raciocínio OWL completo em tempo real.</td>
        <td>Lateral / restrição de deploy</td>
        <td>Opcional: ablação de viabilidade/custo na contribuição&nbsp;3</td>
      </tr>
      <tr>
        <td><strong>L4 — Abismo multilíngue / não-inglês e protocolos locais</strong></td>
        <td>Superar o predomínio de corpora e ontologias em inglês (<a href="https://physionet.org/content/mimiciv/">MIMIC-IV</a>) na extração, normalização e grafos clínicos em português e francês.</td>
        <td>Atravessa <a href="/pesquisa/survey/gaps-residuais#g1">G1</a> e <a href="/pesquisa/survey/gaps-residuais#g4">G4</a></td>
        <td>Atendida naturalmente pela seleção de ≥3 datasets (PT-BR, FR e baseline EN)</td>
      </tr>
    </tbody>
  </table>

  <h2>4. Escolha de foco único (L1) e engate nas três contribuições</h2>
  <div class="box warn">
    <p><strong>Princípio de escopo:</strong> não atacar L1–L4 em paralelo na mesma tese. A maioria dos surveys de 2025–2026 concentra-se no <em>consumo</em> de KGs prontos (GraphRAG/QA); o gargalo anterior — <strong>construir e validar grafos clínicos semanticamente fiéis a partir de narrativas ruidosas</strong> — é menos saturado e é pré-requisito para mineração, perfilagem e consulta multi-hop.</p>
  </div>
  <ol>
    <li><strong>Contribuição&nbsp;1 (Survey — 30–40&nbsp;p., literatura ≥ 2022, PRISMA):</strong> cobertura sistemática da construção de KGs clínicos orientados por ontologias a partir de narrativas médicas na era dos LLMs (NER/RE, negação/incerteza/temporalidade, normalização ontológica, consistência formal e métricas estruturais), diferenciando-se explicitamente de Xu et al. (2025), <em>JMIR</em> (2026), He et al. (2026) e Gorenshtein et al. (2026).</li>
    <li><strong>Contribuição&nbsp;2 (Diagnóstico experimental):</strong> comparação controlada de pipelines (extração supervisionada clássica vs. LLM zero/few-shot vs. extração guiada por esquema/ontologia) em <strong>≥3 datasets</strong> (PT-BR, ex. <a href="https://doi.org/10.1186/s13326-022-00269-1">SemClinBr</a> / corpus clínico anotado; corpus clínico em francês; benchmark EN de referência como <a href="https://portal.dbmi.hms.harvard.edu/projects/n2c2-nlp/">n2c2</a> ou <a href="https://doi.org/10.1093/bib/bbac282">BioRED</a>), medindo classes de falha (triplas fora da ontologia, inversão de negação, perda de temporalidade e queda fora do inglês).</li>
    <li><strong>Contribuição&nbsp;3 (Método inédito):</strong> método focado na quebra mais crítica mensurada na contribuição&nbsp;2, comprovado nos mesmos ≥3 datasets. Três subproblemas candidatos ao afunilamento final: (a) <em>normalização ontológica + validação de consistência formal</em> de triplas geradas por LLMs; (b) <em>preservação de negação, incerteza e linha temporal clínica</em> na construção do grafo do paciente; (c) <em>alinhamento cross-lingual</em> (PT-BR / FR / EN) sobre uma mesma ontologia biomédica.</li>
  </ol>

  <p class="foot"><a href="/pesquisa/">índice</a> · <a href="/pesquisa/bibliografia">bibliografia</a> · <a href="/pesquisa/survey/gaps-residuais">gaps G1–G4</a> · <a href="/pesquisa/estrutura-tese-tres-contribuicoes">três contribuições</a> · <a href="/pesquisa/revisao-exploratoria-gaps-llm-saude">revisão exploratória</a>. Nota de 08/12/2026.</p>

</div>
