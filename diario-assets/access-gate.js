/** Protege HTML estático em /diario-assets/ com a mesma sessão do diário. */
(function () {
  var KEY = "pesquisa-access-ok";
  try {
    if (sessionStorage.getItem(KEY) === "1") return;
  } catch (e) {}
  var next = "/pesquisa/?from=diario-assets";
  try {
    next += "&return=" + encodeURIComponent(location.pathname + location.search);
  } catch (e2) {}
  location.replace(next);
})();
