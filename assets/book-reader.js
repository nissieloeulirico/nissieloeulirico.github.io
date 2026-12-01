(function(){
  "use strict";
  function initBookReader(){
    var contents=Array.prototype.slice.call(document.querySelectorAll(".entry-content"));

    // A versão antiga de Pai de Família ainda não tinha um contêiner editorial.
    document.querySelectorAll("main").forEach(function(main){
      if(!window.location.pathname.startsWith("/raiz/")) return;
      if(main.querySelector(".entry-content")) return;
      var title=main.querySelector("h1");
      if(!title) return;
      var first=title.nextElementSibling;
      if(first && first.tagName==="P") first=first.nextElementSibling;
      if(!first) return;
      var wrapper=document.createElement("div");
      wrapper.className="entry-content";
      main.insertBefore(wrapper,first);
      var node=first;
      while(node){
        var next=node.nextElementSibling;
        if(node.tagName==="P" && node.querySelector("a") && /Voltar/.test(node.textContent)) break;
        wrapper.appendChild(node);
        node=next;
      }
      contents.push(wrapper);
    });

    contents.forEach(function(content){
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
      prev.type="button";
      prev.className="book-page-button";
      prev.textContent="← Página anterior";
      var status=document.createElement("span");
      status.className="book-page-status";
      status.setAttribute("aria-live","polite");
      var next=document.createElement("button");
      next.type="button";
      next.className="book-page-button";
      next.textContent="Próxima página →";
      var note=document.createElement("p");
      note.className="book-reader-note";
      note.textContent="Deslize para os lados ou use os controles para virar as páginas.";
      var parent=content.parentNode;
      parent.insertBefore(frame,content);
      frame.appendChild(viewport);
      viewport.appendChild(content);
      frame.appendChild(controls);
      controls.appendChild(prev);
      controls.appendChild(status);
      controls.appendChild(next);
      frame.appendChild(note);
      content.classList.add("book-page-content");

      function configureColumns(){
        var pageWidth=viewport.clientWidth;
        if(!pageWidth) return;
        var gap=pageWidth<=600?56:80;
        content.style.columnGap=gap+"px";
        content.style.columnWidth=Math.max(180,pageWidth-gap)+"px";
      }
      function metrics(){
        var pageWidth=viewport.clientWidth;
        if(!pageWidth) return;
        var total=Math.max(1,Math.round(viewport.scrollWidth/pageWidth));
        var current=Math.min(total,Math.floor((viewport.scrollLeft+pageWidth/2)/pageWidth)+1);
        status.textContent="Página "+current+" de "+total;
        prev.disabled=current<=1;
        next.disabled=current>=total;
      }
      function turn(direction){
        viewport.scrollBy({
          left:direction*viewport.clientWidth,
          behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"
        });
      }
      prev.addEventListener("click",function(){turn(-1);});
      next.addEventListener("click",function(){turn(1);});
      viewport.addEventListener("scroll",metrics,{passive:true});
      viewport.addEventListener("keydown",function(e){
        if(e.key==="ArrowRight"){e.preventDefault();turn(1);}
        if(e.key==="ArrowLeft"){e.preventDefault();turn(-1);}
      });
      if("ResizeObserver" in window){
        new ResizeObserver(function(){configureColumns();viewport.scrollLeft=0;metrics();}).observe(viewport);
      }else{
        window.addEventListener("resize",function(){configureColumns();viewport.scrollLeft=0;metrics();});
      }
      requestAnimationFrame(function(){configureColumns();viewport.scrollLeft=0;metrics();});
    });
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",initBookReader);
  else initBookReader();
})();