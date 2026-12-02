(function(){
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
var C=window.SAFEHUGG||{};
/* ---------- before / after ---------- */
var bs=$(".ba-s");
if(bs){var rg=$(".ba-r",bs),bw=$(".ba-w"),nudged=false;
 function setP(v){bs.style.setProperty("--p",v+"%");}
 rg.addEventListener("input",function(){setP(rg.value);});
 $$("[data-ba]").forEach(function(b){b.addEventListener("click",function(){var m=b.getAttribute("data-ba");$$("[data-ba]").forEach(function(x){x.classList.toggle("on",x===b);});bw.setAttribute("data-mode",m);$$("img",bs).forEach(function(i){i.src=i.getAttribute("data-"+m);});});});
 function nudge(){if(nudged||(location.hash||"")!=="#redesign")return;nudged=true;var seq=[50,72,30,50],k=0;bs.style.transition="none";(function step(){if(k>=seq.length)return;var from=+rg.value,to=seq[k++],t0=null;requestAnimationFrame(function f(t){if(!t0)t0=t;var u=Math.min(1,(t-t0)/620),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,v=from+(to-from)*e;rg.value=v;setP(v);if(u<1)requestAnimationFrame(f);else step();});})();}
 window.addEventListener("hashchange",function(){setTimeout(nudge,500);});setTimeout(nudge,900);
}
/* ---------- live time: true because doctors and counselors are available 24/7 ---------- */
function tm(){try{return new Date().toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}).replace(/\s?([AP])M/i,function(_,a){return " "+a.toLowerCase()+"m";});}catch(_){return "";}}
var tn=[];
function mk(txt){var p=document.createElement("p");p.className="tnow";p.innerHTML='<i aria-hidden="true"></i><span></span>';p.setAttribute("data-t",txt);tn.push(p);return p;}
var pr=$(".hero2 .proof");if(pr){pr.parentNode.insertBefore(mk("A doctor is available right now."),pr);}
var th=$('[data-view="telehealth"] .pg');if(th){var fb=$(".jbtn,[data-join-link]",th);if(fb&&fb.parentNode)fb.parentNode.parentNode.insertBefore(mk("Doctors and counselors are on call right now."),fb.parentNode);}
function tick(){var t=tm();tn.forEach(function(p){p.lastChild.textContent=(t?"It's "+t+". ":"")+p.getAttribute("data-t");});}
if(tn.length){tick();setInterval(tick,20000);}
/* price on the cover */
if(pr&&!$(".pr3",pr)&&!document.querySelector(".hero-price")){var d=document.createElement("i");d.setAttribute("aria-hidden","true");var sp=document.createElement("span");sp.className="pr3";sp.textContent=(C.planPrice||"$39.95 / month").replace(" / "," a ")+" for up to five";pr.appendChild(d);pr.appendChild(sp);}
/* ---------- share ---------- */
function share(note){var url=C.siteUrl||"https://www.safehugg.com",txt="This made me think of you. SAFEhugg puts a doctor, a counselor and safety alerts in one app.";
 function copied(){note.textContent="Link copied. Paste it into a message.";}
 function fallback(){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt+" "+url).then(copied,function(){note.textContent=url;});return;}}catch(_){ }note.textContent=url;}
 try{if(navigator.share&&window.name!=="sitedev"){navigator.share({title:"SAFEhugg",text:txt,url:url}).catch(function(e){if(!e||e.name!=="AbortError")fallback();});return;}}catch(_){ }fallback();}
function shareBtn(label){var w=document.createElement("div");w.className="shr-w";var b=document.createElement("button");b.type="button";b.className="shr";b.innerHTML='<i aria-hidden="true"></i>';b.appendChild(document.createTextNode(label));var n=document.createElement("p");n.className="shr-n";n.setAttribute("aria-live","polite");w.appendChild(b);w.appendChild(n);b.addEventListener("click",function(){share(n);});return w;}
var fq=$(".faq-h2");if(fq&&fq.parentNode)fq.parentNode.insertBefore(shareBtn("Send this to someone you care about"),fq.nextSibling);
/* ---------- conversion moments ---------- */
/* 1. when the film ends, offer the next step */
var fv=$(".film-v");if(fv){var v=$("video",fv);v.addEventListener("ended",function(){if($(".film-end",fv))return;var o=document.createElement("div");o.className="film-end";o.innerHTML='<b>One membership. Up to five people.</b><span>'+(C.planPrice||"$39.95 / month")+', no insurance or co-pays.</span><div class="fe-r"><button type="button" class="fe-j">Join now</button><button type="button" class="fe-a">Watch again</button></div>';fv.appendChild(o);
  $(".fe-j",o).addEventListener("click",function(){if(window.shJoin)window.shJoin();});$(".fe-a",o).addEventListener("click",function(){o.remove();fv.classList.add("playing");v.controls=true;v.currentTime=0;v.play();});});
 v.addEventListener("play",function(){var o=$(".film-end",fv);if(o)o.remove();});}
/* 2. after the alert demo, offer join and share */
var ar=document.getElementById("ad-r"),al=document.getElementById("ad-l");
if(ar&&al){var mo=new MutationObserver(function(){var adl=ar.parentNode,ex=$(".ad-j",adl);if(!ar.hidden&&!ex){var w=document.createElement("div");w.className="ad-j";var j=document.createElement("button");j.type="button";j.className="jbtn";j.style.border="0";j.style.cursor="pointer";j.textContent="Get this on your phone";j.addEventListener("click",function(){if(window.shJoin)window.shJoin();});w.appendChild(j);adl.appendChild(w);adl.appendChild(shareBtn("Send it to a future Buddy"));}
  else if(ar.hidden&&ex){ex.remove();var s=$(".shr-w",adl);if(s)s.remove();}});mo.observe(ar,{attributes:true,attributeFilter:["hidden"]});}
/* 3. reassurance inside the join flow */
var nx=$("#sh-jm [data-next]");if(nx&&!$(".jm-r")){var ul=document.createElement("ul");ul.className="jm-r";["$0 virtual doctor visits","No insurance or co-pays","Up to five family members"].forEach(function(t){var li=document.createElement("li");li.textContent=t;ul.appendChild(li);});nx.parentNode.insertBefore(ul,nx);}
})();
