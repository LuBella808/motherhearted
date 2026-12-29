/* Paste the video embed link between the quotes when the masterclass is recorded.
   Previews always show the finished, open pages. On motherhearted.com they say
   "I'll email you the day it opens" until a video link is here.
   Example: "https://player.vimeo.com/video/123456789" */
window.MASTERCLASS = {
  video: "",
  /* When the course offer appears, in seconds of video. 2100 = 35 minutes in. Set it to the moment you start talking about the course. */
  offerAt: 2100,
  /* Add real words from moms here, with their permission. The section stays hidden until there is at least one.
     Example: { quote: "I slept through the night for the first time in months.", name: "Anna, mom of two" } */
  quotes: [],
  /* Made-up samples, only to show the layout. They appear in previews and never on motherhearted.com. */
  samples: [
    { quote: "I put my phone in the kitchen and slept until morning. I can’t remember the last time I did that.", name: "J.M." },
    { quote: "I finally had words for no. I said them kindly, and I didn’t take them back.", name: "T.R." },
    { quote: "I cried through the prayer at the end. For once, someone was taking care of me.", name: "D.K." }
  ]
};
(function(){
  document.addEventListener("DOMContentLoaded",function(){
    var box=document.getElementById("moms"), q=window.MASTERCLASS.quotes||[], fake=!q.length&&!window.MASTERCLASS.live;
    if(fake) q=window.MASTERCLASS.samples||[];
    if(box && q.length){ q.forEach(function(x){ var f=document.createElement("figure"),b=document.createElement("blockquote"),c=document.createElement("figcaption"); b.textContent="“"+x.quote+"”"; c.textContent=x.name; f.appendChild(b); f.appendChild(c); box.querySelector(".quotes").appendChild(f); }); box.hidden=false; document.getElementById("momsNote").hidden=!fake; }
  });
  var v = window.MASTERCLASS.video, live = window.MASTERCLASS.live = /(^|\.)motherhearted\.com$/.test(location.hostname);
  if(!v && live) return;
  document.documentElement.classList.add("is-open");
})();
