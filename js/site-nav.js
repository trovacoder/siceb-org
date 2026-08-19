/*
 * SICEB — Fase 2: reemplazo de FlexiCSSMenus por componentes Bootstrap 5.
 *
 * No se reescribió el <ul id="CSSMenu1">...</ul> ni el <ul id="CSSMenu9">
 * en cada una de las ~200 páginas del sitio: en vez de eso, este script lee
 * esa lista ya existente en tiempo de carga, construye el navbar / accordion
 * de Bootstrap equivalente, y oculta el menú viejo de FlexiCSSMenus. Si por
 * cualquier razón el script no corre (JS deshabilitado), el menú original
 * de FlexiCSSMenus sigue ahí y sigue siendo usable — es "progressive
 * enhancement", no un reemplazo destructivo del HTML.
 */
(function () {
  "use strict";

  function buildTopNavbar() {
    var sourceList = document.querySelector('ul.FM_CSS_CSSMenu1[id^="CSSMenu1"]');
    if (!sourceList) return;

    var container = sourceList.closest('div[id^="CSSMenu1_container"]') ||
      sourceList.closest(".FM_CSS_CSSMenu1_container");
    if (!container) return;

    var items = [];
    sourceList.querySelectorAll(":scope > li").forEach(function (li) {
      var a = li.querySelector("a[href]");
      if (!a) return; // <li> vacíos (p.ej. el de "Mapas", comentado en el HTML) se ignoran
      items.push({
        href: a.getAttribute("href"),
        label: a.textContent.replace(/\s+/g, " ").trim(),
      });
    });
    if (items.length === 0) return;

    var currentPath = window.location.pathname.split("/").pop();

    var nav = document.createElement("nav");
    nav.className = "navbar navbar-expand-lg";
    nav.id = "siceb-navbar";

    var collapseId = "sicebNavCollapse";
    var html =
      '<div class="container-fluid">' +
      '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" ' +
      'data-bs-target="#' + collapseId + '" aria-controls="' + collapseId + '" ' +
      'aria-expanded="false" aria-label="Alternar navegación">' +
      '<span class="navbar-toggler-icon"></span>' +
      "</button>" +
      '<div class="collapse navbar-collapse" id="' + collapseId + '">' +
      '<ul class="navbar-nav">' +
      items
        .map(function (item) {
          var isCurrent = item.href.split("/").pop() === currentPath && currentPath !== "";
          return (
            '<li class="nav-item"><a class="nav-link' +
            (isCurrent ? " active" : "") +
            '" href="' +
            item.href +
            '"' +
            (isCurrent ? ' aria-current="page"' : "") +
            ">" +
            item.label +
            "</a></li>"
          );
        })
        .join("") +
      "</ul></div></div>";
    nav.innerHTML = html;

    container.parentNode.insertBefore(nav, container);
    container.style.display = "none";
  }

  function buildIndicatorPicker() {
    var sourceList = document.querySelector('ul.FM_CSS_CSSMenu9[id^="CSSMenu9"]');
    if (!sourceList) return;

    var container = sourceList.closest('div[id^="CSSMenu9_container"]') ||
      sourceList.closest(".FM_CSS_CSSMenu9_container");
    if (!container) return;

    // El menú viejo vive dentro de una <td> de la tabla usada como truco de
    // alineación (ver Fase 1). Se oculta esa celda y se inserta el
    // accordion nuevo justo después de la tabla completa.
    var oldWrapper = document.getElementById("FM_CSS_CSSMenu9_lc") || container;
    var hostCell = oldWrapper.closest("td");
    var hostTable = hostCell ? hostCell.closest("table") : container.closest("table");

    // Esa tabla tiene width="600" a propósito, más ancho que la columna de
    // 171px que la contiene (overflow:hidden por CSSLayouts.css) — es el
    // mismo truco de alineación de 2012 que ya complicó esto en la Fase 1.
    // En vez de seguir dependiendo de ese desbordamiento, se rescata el
    // logo antes de ocultar la tabla completa.
    var logoImg = hostTable ? hostTable.querySelector("img") : null;

    var branches = [];
    sourceList.querySelectorAll(":scope > li").forEach(function (li) {
      var branchLabel = li.querySelector(":scope > a .branch, :scope > a span.branch");
      var branchLink = li.querySelector(":scope > a");
      var subLinks = [];
      li.querySelectorAll(":scope > ul > li > a").forEach(function (a) {
        subLinks.push({
          href: a.getAttribute("href"),
          label: a.textContent.replace(/\s+/g, " ").trim(),
        });
      });
      if (subLinks.length === 0) return;
      branches.push({
        label: (branchLabel || branchLink).textContent.replace(/\s+/g, " ").trim(),
        items: subLinks,
      });
    });
    if (branches.length === 0) return;

    var accordionId = "sicebIndicatorAccordion";
    var wrap = document.createElement("div");
    wrap.id = "siceb-indicator-picker";

    var heading = document.createElement("p");
    heading.className = "fw-bold mb-2";
    heading.textContent = "Seleccione el indicador:";
    wrap.appendChild(heading);

    var accordion = document.createElement("div");
    accordion.id = accordionId;
    accordion.className = "accordion";
    wrap.appendChild(accordion);

    accordion.innerHTML = branches
      .map(function (branch, i) {
        var headingId = accordionId + "-heading-" + i;
        var collapseId = accordionId + "-collapse-" + i;
        return (
          '<div class="accordion-item">' +
          '<h2 class="accordion-header" id="' +
          headingId +
          '">' +
          '<button class="accordion-button' +
          (i === 0 ? "" : " collapsed") +
          '" type="button" data-bs-toggle="collapse" data-bs-target="#' +
          collapseId +
          '" aria-expanded="' +
          (i === 0 ? "true" : "false") +
          '" aria-controls="' +
          collapseId +
          '">' +
          branch.label +
          "</button></h2>" +
          '<div id="' +
          collapseId +
          '" class="accordion-collapse collapse' +
          (i === 0 ? " show" : "") +
          '" aria-labelledby="' +
          headingId +
          '" data-bs-parent="#' +
          accordionId +
          '">' +
          '<div class="accordion-body p-0">' +
          '<ul class="list-group list-group-flush">' +
          branch.items
            .map(function (item) {
              // Se conserva class="ajax": site-lightbox.js sigue
              // interceptando estos enlaces igual que antes con colorbox.
              return (
                '<li class="list-group-item p-0">' +
                '<a class="ajax list-group-item list-group-item-action" href="' +
                item.href +
                '">' +
                item.label +
                "</a></li>"
              );
            })
            .join("") +
          "</ul></div></div></div>"
        );
      })
      .join("");

    if (logoImg) {
      logoImg.classList.add("mb-3");
      wrap.insertBefore(logoImg, wrap.firstChild);
    }

    if (hostTable && hostTable.parentNode) {
      hostTable.parentNode.insertBefore(wrap, hostTable);
      hostTable.style.display = "none";
    } else {
      container.parentNode.insertBefore(wrap, container);
    }
    if (hostCell) {
      hostCell.style.display = "none";
    } else {
      container.style.display = "none";
    }
  }

  /*
   * Marca las tablas que NO son de datos sino de encuadre de los
   * desplegables de entidad/municipio, para que responsive-overrides.css
   * apile sus celdas en móvil (regla 5a).
   *
   * Se identifican por contener un <select class="estilo_combo">, que es
   * el control de navegación de estados/municipios en todas las páginas.
   * Es más fiable que fijarse en el width del HTML: estados.html usa
   * width="900" y las páginas de estado width="500", pero ambas comparten
   * el mismo problema — el <select> vive en una columna posterior a una
   * celda de logo/espaciador de ~270-290px, así que en vertical arranca
   * fuera de la pantalla.
   *
   * Se marca la tabla MÁS EXTERNA que contiene el select: apilar solo la
   * interna dejaría intacta la que de verdad impone el desplazamiento
   * horizontal.
   */
  function markLayoutTables() {
    document.querySelectorAll("select.estilo_combo").forEach(function (select) {
      var outermost = null;
      var table = select.closest("table");
      while (table) {
        outermost = table;
        table = table.parentElement ? table.parentElement.closest("table") : null;
      }
      if (!outermost) return;

      outermost.classList.add("siceb-stacked-table");

      // Las celdas que solo llevan &nbsp; existían para reservar columnas
      // en el diseño de escritorio; apiladas solo dejan huecos vacíos.
      outermost.querySelectorAll("td").forEach(function (td) {
        if (td.children.length === 0 && !td.textContent.replace(/[\s\u00a0]/g, "")) {
          td.classList.add("siceb-spacer-cell");
        }
      });
    });
  }

  function init() {
    buildTopNavbar();
    buildIndicatorPicker();
    markLayoutTables();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
