/* Paste the video embed link between the quotes when the masterclass is recorded.
   Both pages then switch from "coming soon" to "watch now" by themselves.
   Example: "https://player.vimeo.com/video/123456789" */
window.MASTERCLASS = { video: "" };
(function(){
  var v = window.MASTERCLASS.video;
  if(!v) return;
  document.documentElement.classList.add("is-open");
  document.addEventListener("DOMContentLoaded",function(){
    var f=document.getElementById("player"); if(!f) return;
    var i=document.createElement("iframe"); i.src=v; i.title="From Panic to Peace masterclass"; i.allow="autoplay; fullscreen; picture-in-picture"; i.allowFullscreen=true; f.appendChild(i);
  });
})();
