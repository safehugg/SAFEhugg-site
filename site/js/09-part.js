(function(){
/* open an outside address: works on the live site and inside the device preview */
window.shGo=function(u){if(!/^(https:\/\/|mailto:)/.test(u||""))return;if(window.name==="sitedev"){try{window.parent.postMessage({shOpen:u},"*");}catch(_){}}else{location.href=u;}};
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function view(){return (location.hash||"#home").slice(1);}
/* ---------- blog reader ---------- */
var bv=$('[data-view="blog"]');
if(bv){var rd=$(".rd",bv),arts=$$(".rd-a",rd),secs=$$(":scope>section",bv),cur=-1,pv=$(".rd-prev",rd),nx=$(".rd-next",rd);
 function title(i){return $("h1",arts[i]).textContent;}
 function openPost(slug){var i=-1;arts.forEach(function(a,k){if(a.getAttribute("data-post")===slug)i=k;});if(i<0)return;cur=i;
  secs.forEach(function(s){s.hidden=true;});rd.hidden=false;arts.forEach(function(a,k){a.hidden=k!==i;});
  var p=(i+arts.length-1)%arts.length,n=(i+1)%arts.length;$("b",pv).textContent=title(p);$("b",nx).textContent=title(n);pv.setAttribute("data-i",p);nx.setAttribute("data-i",n);
  window.scrollTo(0,0);window.dispatchEvent(new Event("scroll"));}
 function closePost(){if(rd.hidden)return;rd.hidden=true;secs.forEach(function(s){s.hidden=false;});cur=-1;window.dispatchEvent(new Event("scroll"));}
 $(".rd-back",rd).addEventListener("click",function(){closePost();var l=$(".bfl",bv);if(l)l.scrollIntoView({block:"start"});});
 [pv,nx].forEach(function(b){b.addEventListener("click",function(){openPost(arts[+b.getAttribute("data-i")].getAttribute("data-post"));});});
 document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-post]");if(!a||a.classList.contains("rd-a"))return;e.preventDefault();var s=a.getAttribute("data-post");
  if(view()!=="blog"){location.hash="#blog";setTimeout(function(){openPost(s);},80);}else openPost(s);});
 window.addEventListener("hashchange",function(){closePost();});
 var bm=$(".bmore",bv);if(bm)bm.addEventListener("click",function(){var g=$(".bg.lim",bv);if(g)g.classList.remove("lim");bm.hidden=true;});
}
/* ---------- shop ---------- */
var pj=document.getElementById("sh-prods"),mv=$('[data-view="marketplace"]');
if(pj&&mv){var P=[];try{P=JSON.parse(pj.textContent);}catch(_){}
 var ps=document.getElementById("sh-ps"),bag=document.getElementById("sh-bag"),bb=document.getElementById("sh-bagb"),items={},sel=0,q=1,last=null;
 function money(v){return "$"+v.toFixed(2);}
 function ini(n){return n.split(" ").slice(0,2).map(function(w){return w.charAt(0);}).join("").toUpperCase();}
 function show(el){last=document.activeElement;el.hidden=false;document.documentElement.style.overflow="hidden";var f=$(".shx-x",el);if(f)try{f.focus();}catch(_){}}
 function hide(el){el.hidden=true;document.documentElement.style.overflow="";if(last)try{last.focus();}catch(_){}}
 function filt(c){$$(".mfl button",mv).forEach(function(b){b.classList.toggle("on",b.getAttribute("data-mc")===c);});$$(".pc",mv).forEach(function(p){p.hidden=!(c==="All"||p.getAttribute("data-c")===c);});var g=$(".pg4",mv);if(g)g.scrollLeft=0;}
 function count(){var n=0;for(var k in items)n+=items[k];return n;}
 function sync(){var n=count();document.getElementById("sh-bagn").textContent=n;bb.hidden=!(n>0&&view()==="marketplace");}
 function draw(){var l=document.getElementById("bag-l"),t=0;l.innerHTML="";Object.keys(items).forEach(function(k){var p=P[k],n=items[k];t+=p.p*n;var li=document.createElement("li");
   var a=document.createElement("span");a.className="bn";a.textContent=p.n;var sm=document.createElement("small");sm.textContent=money(p.p)+" each";a.appendChild(sm);
   var qd=document.createElement("div");qd.className="qty";qd.innerHTML='<button type="button" aria-label="One fewer">&minus;</button><span>'+n+'</span><button type="button" aria-label="One more">+</button>';
   var bs=qd.querySelectorAll("button");bs[0].addEventListener("click",function(){items[k]--;if(items[k]<1)delete items[k];draw();sync();});bs[1].addEventListener("click",function(){items[k]++;draw();sync();});
   var tt=document.createElement("span");tt.className="bt";tt.textContent=money(p.p*n);li.appendChild(a);li.appendChild(qd);li.appendChild(tt);l.appendChild(li);});
  var e=count()===0;document.getElementById("bag-e").hidden=!e;document.getElementById("bag-s").hidden=e;document.getElementById("bag-go").hidden=e;document.getElementById("bag-t").textContent=money(t);}
 $$("[data-mc]").forEach(function(b){b.addEventListener("click",function(){filt(b.getAttribute("data-mc"));if(b.classList.contains("cat")){var m=$(".mk",mv);if(m)m.scrollIntoView({block:"start",behavior:"smooth"});}});});
 var sg=$("[data-shop-go]",mv);if(sg)sg.addEventListener("click",function(){var m=$(".mk",mv);if(m)m.scrollIntoView({block:"start",behavior:"smooth"});});
 $$(".pc[data-p]",mv).forEach(function(c){c.addEventListener("click",function(){sel=+c.getAttribute("data-p");q=1;var p=P[sel],im=document.getElementById("ps-i");im.innerHTML="";
   if(p.im){var g=document.createElement("img");g.src="assets/"+p.im+".jpg";g.alt=p.n;im.appendChild(g);}else{var b=document.createElement("b");b.setAttribute("aria-hidden","true");b.textContent=ini(p.n);im.appendChild(b);}
   document.getElementById("ps-c").textContent=p.c;document.getElementById("ps-h").textContent=p.n;document.getElementById("ps-p").textContent=money(p.p);document.getElementById("ps-q").textContent="1";
   var u=document.getElementById("ps-u");u.setAttribute("href",p.u);document.getElementById("ps-add").textContent="Add to bag";show(ps);});});
 document.getElementById("ps-m").addEventListener("click",function(){q=Math.max(1,q-1);document.getElementById("ps-q").textContent=q;});
 document.getElementById("ps-a").addEventListener("click",function(){q=Math.min(9,q+1);document.getElementById("ps-q").textContent=q;});
 document.getElementById("ps-add").addEventListener("click",function(){items[sel]=(items[sel]||0)+q;sync();hide(ps);draw();show(bag);});
 bb.addEventListener("click",function(){draw();show(bag);});
 [ps,bag].forEach(function(el){$(".shx-x",el).addEventListener("click",function(){hide(el);});el.addEventListener("click",function(e){if(e.target===el)hide(el);});});
 document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;if(!ps.hidden)hide(ps);else if(!bag.hidden)hide(bag);});
 window.addEventListener("hashchange",function(){if(!ps.hidden)hide(ps);if(!bag.hidden)hide(bag);sync();});
 sync();
}
})();
