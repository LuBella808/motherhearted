/* Masterclass room: time picker, waiting room, player, notes, and the timed offer.
   Everything here is private to the viewer's own device. */
(function(){
  var C=window.MASTERCLASS, LIVE=C.live, $=function(i){return document.getElementById(i)};
  function get(k){try{return JSON.parse(localStorage.getItem("mh_"+k))}catch(e){return null}}
  function put(k,v){try{localStorage.setItem("mh_"+k,JSON.stringify(v))}catch(e){}}
  function time(d){return d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}
  function day(d){var n=new Date(),a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate()),k=Math.round((b-a)/864e5);
    return k===0?(d.getHours()>=17?"Tonight":"Today"):k===1?"Tomorrow":d.toLocaleDateString([],{weekday:"long"})}

  /* ---- sign-up page ---- */
  var pick=$("pick");
  if(pick){
    var now=new Date(),times=[];
    for(var n=0;n<4;n++)[10,20].forEach(function(h){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+n,h);if(d-now>45*6e4&&times.length<5)times.push(d)});
    [0].concat(times).forEach(function(d){
      var o=document.createElement("option");o.value=d?d.getTime():0;
      o.textContent=d?day(d)+(/^To/.test(day(d))?"":", "+d.toLocaleDateString([],{month:"short",day:"numeric"}))+" at "+time(d):"Watch it right now";
      pick.appendChild(o);
    });
    var starts=$("starts"),say=function(){var w=+pick.value;starts.hidden=!w;if(!w)return;
      var m=Math.max(0,Math.ceil((w-Date.now())/6e4)),d=Math.floor(m/1440),h=Math.floor(m/60)%24,p=function(n,t){return n+" "+t+(n===1?"":"s")};
      starts.textContent="Starts in "+(d?p(d,"day")+", ":"")+(h?p(h,"hour")+" and ":"")+p(m%60,"minute")};
    pick.addEventListener("change",function(){put("when",+pick.value);say()});say();setInterval(say,20000);
    pick.value="0"; window.addEventListener("pageshow",function(){put("when",+pick.value)});
    put("when",0);
    document.addEventListener("input",function(e){if(e.target.name==="first_name")put("name",e.target.value.trim().slice(0,40))});
    if(!LIVE)document.addEventListener("submit",function(e){if(e.target.closest(".kf")){e.preventDefault();location.href="/workshop/watch"+location.search}});
  }

  /* ---- watch page ---- */
  if(!$("room")||!document.documentElement.classList.contains("is-open"))return;
  var name=get("name")||"",when=get("when")||0,tick,seen=get("offer");
  document.querySelectorAll("[data-name]").forEach(function(e){e.textContent=name||e.dataset.name});
  function show(s){clearInterval(tick);$("lobby").hidden=s!=="lobby";$("room").hidden=s!=="room";if(s==="lobby")lobby()}
  function lobby(){
    if(!(when>Date.now())){var t=new Date();t.setDate(t.getDate()+(t.getHours()>=19?1:0));t.setHours(20,0,0,0);when=+t}
    var d=new Date(when);$("whenText").textContent=day(d)+" at "+time(d)+", your time";
    var z=function(x){return new Date(x).toISOString().replace(/[-:]|\.\d{3}/g,"")},end=when+45*6e4,url=location.origin+"/workshop/watch",ti="From Panic to Peace with Lucinda Rae";
    $("gcal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(ti)+"&dates="+z(when)+"/"+z(end)+"&details="+encodeURIComponent("Your masterclass is here: "+url);
    $("ics").href="data:text/calendar;charset=utf-8,"+encodeURIComponent(["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Motherhearted//EN","BEGIN:VEVENT","UID:"+when+"@motherhearted.com","DTSTAMP:"+z(Date.now()),"DTSTART:"+z(when),"DTEND:"+z(end),"SUMMARY:"+ti,"DESCRIPTION:Your masterclass is here: "+url,"BEGIN:VALARM","TRIGGER:-PT15M","ACTION:DISPLAY","DESCRIPTION:"+ti,"END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n"));
    function go(){var s=Math.max(0,Math.round((when-Date.now())/1000));if(!s)return show("room");
      [["cd",Math.floor(s/86400)],["ch",Math.floor(s/3600)%24],["cm",Math.floor(s/60)%60],["cs",s%60]].forEach(function(x){$(x[0]).textContent=x[1]});$("cd").parentNode.hidden=s<86400}
    go();tick=setInterval(go,1000);
  }
  $("now").onclick=function(){when=0;put("when",0);show("room");$("room").scrollIntoView()};

  function offer(){if(!$("offer").hidden)return;$("offer").hidden=false;$("ready").hidden=false;put("offer",1)}
  var box=$("player"),v=C.video,at=C.offerAt,last=0;
  var li=document.querySelectorAll(".parts li"),P=C.parts||[];
  function part(n){li.forEach(function(e,i){e.className=i<n?"done":i===n?"now":""});$("where").textContent=n<4?"Part "+(n+1)+" of 4":"Thank you for being here"}
  function progress(s,dur){var n=0;P.forEach(function(x,i){if(s>=x)n=i});part(dur&&s>=dur-2?4:n);if(Math.abs(s-last)>=5){last=s;put("at",s)}if(s>=at||(dur&&s>=dur*.95))offer()}
  var back=get("at")||0;
  if(v&&/\.(mp4|webm|mov)(\?|$)/i.test(v)){
    box.textContent="";var m=document.createElement("video");m.src=v;m.controls=true;m.playsInline=true;m.preload="metadata";box.appendChild(m);
    m.addEventListener("loadedmetadata",function(){if(back>20&&back<m.duration*.95)m.currentTime=back});
    m.addEventListener("timeupdate",function(){progress(m.currentTime,m.duration)});
  }else if(v){
    box.textContent="";var f=document.createElement("iframe");f.src=v;f.title="From Panic to Peace masterclass";f.allow="autoplay; fullscreen; picture-in-picture";f.allowFullscreen=true;box.appendChild(f);
    if(/player\.vimeo\.com/.test(v)){
      var say=function(o){f.contentWindow.postMessage(JSON.stringify(o),"https://player.vimeo.com")};
      window.addEventListener("message",function(e){if(e.origin!=="https://player.vimeo.com"||e.source!==f.contentWindow)return;var d;try{d=typeof e.data==="string"?JSON.parse(e.data):e.data}catch(x){return}
        if(d.event==="ready"){say({method:"addEventListener",value:"timeupdate"});say({method:"addEventListener",value:"ended"});if(back>20)say({method:"setCurrentTime",value:back})}
        if(d.event==="timeupdate"&&d.data)progress(d.data.seconds,d.data.duration);if(d.event==="ended")offer()});
    }else offer(); /* other players can't report the time, so the offer simply shows */
  }else{ /* preview stand-in until there is a recording */
    $("play").onclick=function(){
      if(LIVE){box.classList.add("on");$("slide").textContent="Your masterclass will play right here. I’ll email you as soon as it’s on.";offer();return}
      var L=["Name the beliefs that keep you stuck","Help your body stand down","Find words for a loving boundary","Leave with something for tonight"],i=0;
      box.classList.add("on");$("slide").textContent=L[0];part(0);
      var t=setInterval(function(){i++;$("bar").style.width=Math.min(100,i*25)+"%";part(i);if(L[i])$("slide").textContent=L[i];if(i===3)offer();if(i>=4){clearInterval(t);box.classList.remove("on");$("bar").style.width=0}},2500);
    };
  }
  if(seen&&LIVE)offer();

  var n=$("notes");n.value=get("notes")||"";n.addEventListener("input",function(){put("notes",n.value)});
  $("saveNotes").onclick=function(){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([n.value],{type:"text/plain"}));a.download="My masterclass notes.txt";a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)};
  $("send").onclick=function(){location.href="mailto:lucinda@hellolucinda.com?subject="+encodeURIComponent("A question from the masterclass")+"&body="+encodeURIComponent($("ask").value)};
  var tabs=[$("tc"),$("tn"),$("ta")];
  tabs.forEach(function(b,i){b.onclick=function(){tabs.forEach(function(x,j){x.setAttribute("aria-selected",i===j);x.tabIndex=i===j?0:-1;$(x.getAttribute("aria-controls")).hidden=i!==j})};
    b.onkeydown=function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?2:0;if(d){var t=tabs[(i+d)%3];t.click();t.focus()}}});

  if(!LIVE){$("demo").hidden=false;$("d1").onclick=function(){show("lobby");scrollTo(0,0)};$("d2").onclick=function(){$("offer").hidden=$("ready").hidden=true;show("room");scrollTo(0,0)};$("d3").onclick=function(){show("room");offer();$("offer").scrollIntoView()}}
  show(when>Date.now()?"lobby":"room");
})();
