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

  function installReaderAppearance() {
    var body=document.body;
    if(!body||!body.classList.contains("book-reader-page"))return;
    var key="nissiel-reader-sheet",themes=[{id:"preto",label:"Preto"},{id:"marfim",label:"Marfim"},{id:"amadeirado",label:"Amadeirado"}],saved="preto";
    try{var v=localStorage.getItem(key);if(themes.some(function(t){return t.id===v;}))saved=v;}catch(e){}
    var content=document.querySelector(".site-content");if(!content)return;
    var toolbar=content.querySelector(".reader-appearance");
    if(!toolbar){
      toolbar=document.createElement("section");toolbar.className="reader-appearance";toolbar.setAttribute("aria-label","Aparência da folha de leitura");
      var label=document.createElement("span");label.className="reader-appearance-label";label.textContent="Folha de leitura";toolbar.appendChild(label);
      var choices=document.createElement("div");choices.className="reader-appearance-choices";
      themes.forEach(function(t){var button=document.createElement("button");button.type="button";button.textContent=t.label;button.setAttribute("data-reader-theme-choice",t.id);button.addEventListener("click",function(){apply(t.id,true);});choices.appendChild(button);});
      toolbar.appendChild(choices);
      var meta=content.querySelector(".post-meta"),title=content.querySelector(".entry-title,h1");
      if(meta)meta.insertAdjacentElement("afterend",toolbar);else if(title)title.insertAdjacentElement("afterend",toolbar);else content.insertBefore(toolbar,content.firstChild);
    }
    function apply(id,persist){
      if(!themes.some(function(t){return t.id===id;}))id="preto";
      body.setAttribute("data-reader-sheet",id);
      toolbar.querySelectorAll("button[data-reader-theme-choice]").forEach(function(button){button.setAttribute("aria-pressed",button.getAttribute("data-reader-theme-choice")===id?"true":"false");});
      if(persist){try{localStorage.setItem(key,id);}catch(e){}}
    }
    apply(saved,false);
  }

  function installGlobalSiteTheme() {
    if (document.querySelector('script[data-nissiel-site-theme]')) return;
    var script=document.createElement("script");
    script.src="/assets/site-theme.js?v=tema-global-20261207";
    script.defer=true;
    script.setAttribute("data-nissiel-site-theme","");
    document.head.appendChild(script);
  }

  function bootReader() {
    installGlobalSiteTheme();
    installReaderNavigation();
    installReaderAppearance();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootReader, { once: true });
  } else {
    bootReader();
  }
})();
