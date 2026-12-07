(function(){
"use strict";
var key="nissiel-site-theme",themes=[{id:"preto",label:"Preto"},{id:"marfim",label:"Marfim"},{id:"amadeirado",label:"Amadeirado"}],saved="preto";
try{var v=localStorage.getItem(key);if(themes.some(function(t){return t.id===v;}))saved=v;}catch(e){}
function apply(id,persist){
 if(!themes.some(function(t){return t.id===id;}))id="preto";
 document.body.setAttribute("data-site-theme",id);
 document.querySelectorAll("[data-site-theme-choice]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-site-theme-choice")===id?"true":"false");});
 if(persist){try{localStorage.setItem(key,id);}catch(e){}}
}
function mount(){
 if(!document.body)return;apply(saved,false);
 if(!document.body.classList.contains("sanctuary"))return;
 var host=document.querySelector(".sanctuary-inner");if(!host||host.querySelector(".site-theme-picker"))return;
 var panel=document.createElement("section");panel.className="site-theme-picker";panel.setAttribute("aria-label","Aparência geral do site");
 var label=document.createElement("span");label.className="site-theme-picker-label";label.textContent="Aparência do Templo";panel.appendChild(label);
 themes.forEach(function(t){var b=document.createElement("button");b.type="button";b.textContent=t.label;b.setAttribute("data-site-theme-choice",t.id);b.addEventListener("click",function(){apply(t.id,true);});panel.appendChild(b);});
 host.appendChild(panel);apply(saved,false);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();