(function(){
  "use strict";
  function initBookReader(){
    document.querySelectorAll(".entry-content").forEach(function(content){
      if(content.dataset.bookReady==="true") return;
      content.dataset.bookReady="true";
      var frame=document.createElement("section");
      frame.className="book-reader-shell";
      frame.setAttribute("aria-label","Leitura em páginas");
      var viewport=document.createElement("div");
      viewport.className="book-reader-viewport";
      viewport.id="book-reader-"+Math.random().toString(36).slice(2,9);
      viewport.tabIndex=0;
      viewport.setAttribute("role","region");
      viewport.setAttribute("aria-label","Páginas da obra. Use os controles para avançar ou voltar.");
      var controls=document.createElement("div");
      controls.className="book-reader-controls";
      var prev=document.createElement("button");
      prev.type="button"; prev.className="book-page-button"; prev.textContent="← Página anterior";
      var status=document.createElement("span");
      status.className="book-page-status"; status.setAttribute("aria-live","polite");
      var next=document.createElement("button");
      next.type="button"; next.className="book-page-button"; next.textContent="Próxima página →";
      var note=document.createElement("p");
      note.className="book-reader-note";
      note.textContent="Deslize horizontalmente ou use as setas para virar as páginas.";
      var parent=content.parentNode;
      parent.insertBefore(frame,content);
      frame.appendChild(viewport);
      viewport.appendChild(content);
      frame.appendChild(controls);
      controls.appendChild(prev); controls.appendChild(status); controls.appendChild(next);
      frame.appendChild(note);
      content.classList.add("book-page-content");
      function metrics(){
        var pageWidth=viewport.clientWidth;
        var total=Math.max(1,Math.round(viewport.scrollWidth/pageWidth));
        var current=Math.min(total,Math.floor((viewport.scrollLeft+pageWidth/2)/pageWidth)+1);
        status.textContent="Página "+current+" de "+total;
        prev.disabled=current<=1;
        next.disabled=current>=total;
      }
      function turn(direction){
        viewport.scrollBy({left:direction*viewport.clientWidth,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
      }
      prev.addEventListener("click",function(){turn(-1);});
      next.addEventListener("click",function(){turn(1);});
      viewport.addEventListener("scroll",metrics,{passive:true});
      viewport.addEventListener("keydown",function(e){
        if(e.key==="ArrowRight"){e.preventDefault();turn(1);}
        if(e.key==="ArrowLeft"){e.preventDefault();turn(-1);}
      });
      if("ResizeObserver" in window){new ResizeObserver(metrics).observe(viewport);}else{window.addEventListener("resize",metrics);}
      requestAnimationFrame(function(){viewport.scrollLeft=0;metrics();});
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",initBookReader); else initBookReader();
})();