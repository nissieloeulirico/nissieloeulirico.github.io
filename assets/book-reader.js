/* Navegação padronizada das páginas de leitura.
   Para novas obras, incluir no <body>:
   class="book-reader-page"
   data-reader-archive="/caminho/do/acervo/"
   data-reader-archive-label="Nome do acervo"
   data-reader-world="/caminho/do/mundo/"
   data-reader-world-label="Nome do mundo"
*/
(function () {
  "use strict";

  var legacyRoutes = {
    "/2026/10/29/era-um-vez/": {
      archive: "/narrativas/contos/",
      archiveLabel: "Bosque dos Encontros",
      world: "/narrativas/",
      worldLabel: "Mundo Onírico"
    },
    "/2026/10/28/o-odre/": {
      archive: "/narrativas/novelas/",
      archiveLabel: "Castelo dos Sonhos",
      world: "/narrativas/",
      worldLabel: "Mundo Onírico"
    },
    "/narrativas/o-beijo-gelado/": {
      archive: "/narrativas/novelas/",
      archiveLabel: "Castelo dos Sonhos",
      world: "/narrativas/",
      worldLabel: "Mundo Onírico"
    }
  };

  function getRoute(body) {
    var path = window.location.pathname.replace(/index\.html$/, "");
    if (body.dataset.readerArchive && body.dataset.readerWorld) {
      return {
        archive: body.dataset.readerArchive,
        archiveLabel: body.dataset.readerArchiveLabel || "acervo",
        world: body.dataset.readerWorld,
        worldLabel: body.dataset.readerWorldLabel || "mundo de origem"
      };
    }
    if (legacyRoutes[path]) return legacyRoutes[path];

    if (path.indexOf("/narrativas/contos/") === 0) {
      return { archive: "/narrativas/contos/", archiveLabel: "Bosque dos Encontros", world: "/narrativas/", worldLabel: "Mundo Onírico" };
    }
    if (path.indexOf("/narrativas/novelas/") === 0) {
      return { archive: "/narrativas/novelas/", archiveLabel: "Castelo dos Sonhos", world: "/narrativas/", worldLabel: "Mundo Onírico" };
    }
    return null;
  }

  function makeLink(className, href, label) {
    var nav = document.createElement("nav");
    nav.className = className;
    nav.setAttribute("aria-label", label);
    var link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    nav.appendChild(link);
    return nav;
  }

  function installReaderNavigation() {
    var body = document.body;
    if (!body || !body.classList.contains("book-reader-page")) return;

    var headerInner = document.querySelector(".site-header .header-inner");
    if (!headerInner) return;

    var mainNav = headerInner.querySelector(".main-nav");
    if (mainNav) mainNav.remove();

    document.querySelectorAll(".crumb, .subacervo-nav").forEach(function (item) {
      item.remove();
    });

    var headerNav = headerInner.querySelector(".book-reader-nav");
    if (!headerNav) {
      headerNav = makeLink("book-reader-nav", "/acervo/", "Arquivo geral");
      headerNav.querySelector("a").textContent = "← Arquivo";
      headerInner.appendChild(headerNav);
    }

    var route = getRoute(body);
    if (!route) return;

    var content = document.querySelector(".site-content");
    if (!content) return;

    var title = content.querySelector(".entry-title, h1");
    if (title && !content.querySelector(".reader-return-start")) {
      title.parentNode.insertBefore(
        makeLink("reader-return reader-return-start", route.archive, "← Voltar ao " + route.archiveLabel),
        title
      );
    }

    var entry = content.querySelector(".entry-content");
    if (entry && !content.querySelector(".reader-return-end")) {
      entry.insertAdjacentElement(
        "afterend",
        makeLink("reader-return reader-return-end", route.world, "Retornar ao " + route.worldLabel + " ↑")
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installReaderNavigation, { once: true });
  } else {
    installReaderNavigation();
  }
})();
