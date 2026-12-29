/* Paste the video embed link between the quotes when the masterclass is recorded.
   Previews always show the finished, open pages. On motherhearted.com they say
   "I'll email you the day it opens" until a video link is here.
   Example: "https://player.vimeo.com/video/123456789" */
window.MASTERCLASS = {
  video: "",
  /* Add real words from moms here, with their permission. The section stays hidden until there is at least one.
     Example: { quote: "I slept through the night for the first time in months.", name: "Anna, mom of two" } */
  quotes: []
};
(function(){
  document.addEventListener("DOMContentLoaded",function(){
    var box=document.getElementById("moms"), q=window.MASTERCLASS.quotes||[];
    if(box && q.length){ q.forEach(function(x){ var f=document.createElement("figure"),b=document.createElement("blockquote"),c=document.createElement("figcaption"); b.textContent="“"+x.quote+"”"; c.textContent=x.name; f.appendChild(b); f.appendChild(c); box.querySelector(".quotes").appendChild(f); }); box.hidden=false; }
  });
  var v = window.MASTERCLASS.video;
  if(!v && /(^|\.)motherhearted\.com$/.test(location.hostname)) return;
  document.documentElement.classList.add("is-open");
  document.addEventListener("DOMContentLoaded",function(){
    var f=document.getElementById("player"); if(!f || !v) return;
    f.textContent="";
    var i=document.createElement("iframe"); i.src=v; i.title="From Panic to Peace masterclass"; i.allow="autoplay; fullscreen; picture-in-picture"; i.allowFullscreen=true; f.appendChild(i);
  });
})();
