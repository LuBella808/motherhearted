/* After a Kartra sign-up, take her to our own next page.
   The form still goes to Kartra. Kartra's reply lands in a hidden frame, and then this page moves on. */
(function(){
  var fr=document.createElement("iframe"),sent=0,gone=0;
  fr.name="mhLead";fr.title="";fr.tabIndex=-1;fr.setAttribute("aria-hidden","true");
  fr.setAttribute("sandbox","allow-forms allow-scripts allow-same-origin");
  fr.style.cssText="position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none";
  document.body.appendChild(fr);
  var to="";
  function go(){if(gone++)return;location.href=to}
  function begin(f){to=f.closest("[data-next]").dataset.next;if(!sent){sent=1;setTimeout(go,9000)}}
  function own(){document.querySelectorAll("[data-next] form").forEach(function(f){
    if(f.target!=="mhLead")f.target="mhLead";
    if(f.dataset.mh)return;f.dataset.mh=1;
    f.addEventListener("submit",function(){setTimeout(function(){if(f.dataset.go)begin(f)},0)});
    var native=HTMLFormElement.prototype.submit;
    f.submit=function(){f.target="mhLead";begin(f);native.call(f)};
  })}
  /* a normal submit counts only if nothing (such as a missing email) stopped it */
  window.addEventListener("submit",function(e){var f=e.target;if(f.closest&&f.closest("[data-next]")){if(e.defaultPrevented)delete f.dataset.go;else{f.target="mhLead";f.dataset.go=1}}});
  document.addEventListener("click",own,true);document.addEventListener("focusin",own,true);
  own();var n=0,t=setInterval(function(){own();if(++n>120)clearInterval(t)},250);
  var last="";
  fr.addEventListener("load",function(){
    var blank=false;try{blank=fr.contentWindow.location.href==="about:blank"}catch(x){}
    if(blank&&!sent)return;
    if(!to){var a=document.querySelector("[data-next]");to=a?a.dataset.next:""}
    if(to)setTimeout(go,250);
  });
})();
