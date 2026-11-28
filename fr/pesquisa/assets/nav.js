(function () {
  var groups = [
    {
      title: "Recorte",
      items: [
        { href: "ordem_problema_primeiro.html", label: "Ordem — problema primeiro" },
        { href: "slp_mapa_conceitual.html", label: "SLP — mapa conceitual" },
        { href: "revisao_exploratoria_gaps_llm_saude.html", label: "Revisão exploratória (gaps)" },
        { href: "estrategia_benchmarks_desafios.html", label: "Estratégia — benchmarks" },
        { href: "matriz_oportunidades.html", label: "Matriz de oportunidades" },
        { href: "temas_clinico_llm.html", label: "Propostas candidatas A–C" },
        { href: "estrutura_tese_tres_contribuicoes.html", label: "Estrutura — 3 contribuições" },
        { href: "metodologia_wazlawick.html", label: "Metodologia (Wazlawick)" },
        { href: "bibliografia.html", label: "Base bibliográfica" },
      ],
    },
    {
      title: "Resumos",
      items: [
        { href: "resumos/index.html", label: "Índice de resumos" },
        { href: "resumos/wazlawick/one-pager.html", label: "Wazlawick — one-pager" },
        { href: "resumos/wazlawick/carrossel.html", label: "Wazlawick — carrossel" },
        { href: "resumos/wazlawick/cheat-sheet.html", label: "Wazlawick — cheat sheet" },
        { href: "resumos/wazlawick/processo.html", label: "Wazlawick — processo" },
        { href: "resumos/wazlawick/infograficos-capitulos.html", label: "Wazlawick — infográficos 1–11" },
        { href: "resumos/wazlawick/infografico-catapulta.html", label: "Wazlawick — catapulta" },
      ],
    },
    {
      title: "Survey",
      items: [
        { href: "survey/index.html", label: "Índice do survey" },
        { href: "survey/protocolo.html", label: "Protocolo de revisão" },
        { href: "survey/matriz_artigos.html", label: "Matriz de artigos" },
        { href: "survey/corpora_pt.html", label: "Corpora e datasets PT" },
      ],
    },
  ];

  var FOLD_KEY = "diario-fold-open";
  var path = (location.pathname || "").replace(/\\/g, "/");
  var afterDiario = path;
  // Raiz pública no site: /pesquisa/ ; local legado: /diario/
  var rootMarkers = ["/pesquisa/", "/diario/"];
  var matched = false;
  for (var mi = 0; mi < rootMarkers.length; mi++) {
    var marker = rootMarkers[mi];
    var dIdx = path.lastIndexOf(marker);
    if (dIdx >= 0) {
      afterDiario = path.slice(dIdx + marker.length);
      matched = true;
      break;
    }
  }
  if (!matched) {
    var segsGuess = path.split("/").filter(Boolean);
    afterDiario = segsGuess[segsGuess.length - 1] || "index.html";
  }
  var segments = afterDiario.split("/").filter(Boolean);
  var hereFile = (segments[segments.length - 1] || "index.html").split("?")[0];
  if (!hereFile) hereFile = "index.html";
  var depth = Math.max(0, segments.length - 1);
  var prefix = depth > 0 ? new Array(depth + 1).join("../") : "";
  var nest = depth > 0 ? segments.slice(0, -1).join("/") + "/" : "";
  var here = nest + hereFile;

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var isFile = location.protocol === "file:";

  function resolveUrl(href) {
    if (/^https?:/i.test(href)) return href;
    var rel = prefix + href;
    if (isFile) return rel;
    try {
      return new URL(rel, location.href).href;
    } catch (e) {
      return rel;
    }
  }

  function item(href, label, opts) {
    opts = opts || {};
    var cur = href === here ? ' aria-current="page"' : "";
    var url = resolveUrl(href);
    var cls = "item" + (opts.sub ? " sub" : "");
    var st = opts.status ? '<span class="st">' + esc(opts.status) + "</span>" : "";
    var top = !isFile && !/^https?:/i.test(href) ? ' target="_top"' : "";
    return (
      '<a class="' +
      cls +
      '" href="' +
      esc(url) +
      '"' +
      top +
      cur +
      ">" +
      esc(label) +
      st +
      "</a>"
    );
  }

  function itemHasPage(it, page) {
    if (!it) return false;
    if (it.href === page) return true;
    var kids = it.children || [];
    for (var k = 0; k < kids.length; k++) {
      if (itemHasPage(kids[k], page)) return true;
    }
    return false;
  }

  function groupHas(grp, page) {
    if (grp.href === page) return true;
    for (var i = 0; i < grp.items.length; i++) {
      if (itemHasPage(grp.items[i], page)) return true;
    }
    return false;
  }

  function renderItems(items, depth) {
    depth = depth || 0;
    var out = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.children && it.children.length) {
        var nestId = (it.label || "sec") + "@" + depth;
        var nestCurrent = itemHasPage(it, here);
        var nestOpen = nestCurrent || saved[nestId] === true;
        out +=
          '<details class="fold nest"' +
          (nestOpen ? " open" : "") +
          ' data-fold="' +
          esc(nestId) +
          '">';
        out += "<summary>" + esc(it.label) + "</summary>";
        out += '<div class="fold-body">';
        out += renderItems(it.children, depth + 1);
        out += "</div></details>";
      } else if (it.href) {
        out += item(it.href, it.label, { sub: true, status: it.status });
      }
    }
    return out;
  }

  function readFolds() {
    try {
      var raw = sessionStorage.getItem(FOLD_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeFolds() {
    var state = {};
    var folds = document.querySelectorAll(".diario-sidebar details.fold");
    for (var i = 0; i < folds.length; i++) {
      var title = folds[i].getAttribute("data-fold");
      if (title) state[title] = folds[i].open;
    }
    try {
      sessionStorage.setItem(FOLD_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function pageTitle() {
    var h1 = document.querySelector("main h1");
    var t = h1 ? (h1.textContent || "").replace(/\s+/g, " ").trim() : "";
    if (!t) t = (document.title || "").replace(/\s+/g, " ").trim();
    t = t.replace(/^Diário\s+[—–-]\s+/i, "");
    return t;
  }

  var saved = readFolds();
  var html = item("index.html", "Índice");
  for (var g = 0; g < groups.length; g++) {
    var grp = groups[g];
    var current = groupHas(grp, here);
    var open = current || saved[grp.title] === true;
    html +=
      '<details class="fold"' +
      (open ? " open" : "") +
      ' data-fold="' +
      esc(grp.title) +
      '">';
    html += "<summary>" + esc(grp.title) + "</summary>";
    html += '<div class="fold-body">';
    html += renderItems(grp.items, 0);
    html += "</div></details>";
  }
  html +=
    '<p class="colofao">Autor: Francisco Rodrigues. Redação assistida por LLM, na função de amanuense. Escrever o texto não transfere a autoria: o trabalho é do autor.</p>';

  var aside = document.createElement("aside");
  aside.id = "diario-notas";
  aside.className = "diario-sidebar";
  aside.setAttribute("aria-label", "Notas");
  aside.innerHTML = html;

  var folds = aside.querySelectorAll("details.fold");
  for (var f = 0; f < folds.length; f++) {
    folds[f].addEventListener("toggle", writeFolds);
  }

  var header = document.createElement("header");
  header.className = "diario-header";
  header.innerHTML =
    '<p class="brand">Diário</p>' +
    '<p class="page" id="diario-page-title"></p>';

  document.body.insertBefore(header, document.body.firstChild);
  document.body.insertBefore(aside, header.nextSibling);
  var titleEl = document.getElementById("diario-page-title");
  if (titleEl) titleEl.textContent = pageTitle();
})();
