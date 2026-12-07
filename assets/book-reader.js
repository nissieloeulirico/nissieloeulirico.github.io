/* Navegação compacta compartilhada pelas páginas de leitura. */
(function () {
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

    var nav = headerInner.querySelector(".book-reader-nav");
    if (!nav) {
      nav = document.createElement("nav");
      nav.className = "book-reader-nav";
      nav.setAttribute("aria-label", "Navegação da leitura");

      var archiveLink = document.createElement("a");
      archiveLink.href = "/acervo/";
      archiveLink.textContent = "← Arquivo";
      nav.appendChild(archiveLink);
      headerInner.appendChild(nav);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installReaderNavigation, { once: true });
  } else {
    installReaderNavigation();
  }
})();
