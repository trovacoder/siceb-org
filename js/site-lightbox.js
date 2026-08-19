/*
 * SICEB — Fase 2: reemplazo de colorbox por un modal de Bootstrap 5.
 *
 * Los enlaces <a class="ajax" href="..."> y <a class="iframe" href="...">
 * ya existen en decenas de páginas (fichas de indicador, selector de
 * municipios, "más información"). No se tocó ese HTML: este script solo
 * intercepta el click sobre esas mismas clases, igual que antes hacía
 * jQuery+colorbox, y muestra el contenido en un modal de Bootstrap.
 */
(function () {
  "use strict";

  function getModal() {
    var el = document.getElementById("sicebModal");
    if (el) return el;

    el = document.createElement("div");
    el.id = "sicebModal";
    el.className = "modal fade";
    el.tabIndex = -1;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="modal-dialog modal-lg modal-dialog-scrollable modal-dialog-centered">' +
      '<div class="modal-content">' +
      '<div class="modal-header">' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>' +
      "</div>" +
      '<div class="modal-body" id="sicebModalBody">' +
      '<div class="text-center text-muted py-5">Cargando…</div>' +
      "</div></div></div>";
    document.body.appendChild(el);
    return el;
  }

  function showIframe(href) {
    var modalEl = getModal();
    var body = modalEl.querySelector("#sicebModalBody");
    body.innerHTML =
      '<iframe src="' +
      href +
      '" title="Contenido" style="width:100%;height:75vh;border:0;"></iframe>';
    new bootstrap.Modal(modalEl).show();
  }

  function showAjax(href) {
    var modalEl = getModal();
    var body = modalEl.querySelector("#sicebModalBody");
    body.innerHTML = '<div class="text-center text-muted py-5">Cargando…</div>';
    new bootstrap.Modal(modalEl).show();

    fetch(href, { credentials: "same-origin" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        body.innerHTML = doc.body ? doc.body.innerHTML : html;
      })
      .catch(function (err) {
        body.innerHTML =
          '<div class="alert alert-danger m-3">No se pudo cargar el contenido (' +
          err.message +
          ").</div>";
      });
  }

  /*
   * Los mapas cloropléticos NO pueden mostrarse por la vía "ajax".
   *
   * showAjax() inyecta el contenido con body.innerHTML, y el estándar HTML
   * es explícito en que un <script> insertado de esa forma NUNCA se ejecuta.
   * Para las fichas de indicador daba igual (son HTML estático), pero una
   * página de mapa se construye ENTERA desde JavaScript: amCharts dibuja el
   * SVG dentro de <div id="chartdiv"> en tiempo de ejecución.
   *
   * El resultado era justo lo que se veía: entraba el <h4> con el título del
   * indicador —HTML puro— y el <div> del mapa quedaba vacío para siempre,
   * porque el script que lo rellena nunca llegó a correr.
   *
   * Además cada mapa es un documento completo con su propio <head> (hoja
   * index.css y las librerías de amCharts), y de ahí solo se inyectaba el
   * <body>. El iframe resuelve ambas cosas de una vez: carga el documento tal
   * cual, con su head y sus scripts, en su propio contexto.
   */
  function esMapa(href) {
    return href.indexOf("maps/mexicojs/") !== -1;
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a.ajax, a.iframe");
    if (!link) return;
    var href = link.getAttribute("href");
    if (!href || href === "#") return;

    event.preventDefault();
    if (link.classList.contains("iframe") || esMapa(href)) {
      showIframe(href);
    } else {
      showAjax(href);
    }
  });
})();
