(function(){
var still=false;try{still=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var hd=document.querySelector("header"),hero=document.querySelector(".hero2");
/* header metrics + transparent state */
function hh(){if(hd)document.documentElement.style.setProperty("--hh",hd.offsetHeight+"px");}
function onHero(){var f=document.querySelector("[data-view]:not([hidden])>section:not([hidden])");var ok=f&&(f.classList.contains("hero2")||f.classList.contains("pg"));document.body.classList.toggle("on-hero",!!ok&&window.scrollY<f.offsetHeight-90);}
hh();onHero();window.addEventListener("resize",function(){hh();onHero();});window.addEventListener("scroll",onHero,{passive:true});window.addEventListener("hashchange",function(){setTimeout(function(){hh();onHero();},30);});
/* hero reel */
if(hero){var sc=hero.querySelectorAll(".sc"),ch=hero.querySelectorAll(".chap button:not(.pz)"),pz=hero.querySelector(".pz"),chap=hero.querySelector(".chap"),i=0,t=null,paused=false,DUR=[4200,3400,3400,4000,4200];
 function go(n){i=(n+sc.length)%sc.length;for(var k=0;k<sc.length;k++){sc[k].classList.toggle("on",k===i);ch[k].classList.remove("on");ch[k].classList.toggle("done",k<i);}chap.style.setProperty("--dur",DUR[i]+"ms");void ch[i].offsetWidth;ch[i].classList.add("on");clearTimeout(t);if(!paused&&!still)t=setTimeout(function(){go(i+1);},DUR[i]);}
 ch.forEach(function(b,k){b.addEventListener("click",function(){go(k);});});
 pz.addEventListener("click",function(){paused=!paused;chap.classList.toggle("paused",paused);pz.textContent=paused?"▶":"II";pz.setAttribute("aria-label",paused?"Play highlights":"Pause highlights");if(paused)clearTimeout(t);else go(i);});
 if(still){pz.hidden=true;go(0);}else setTimeout(function(){go(0);},document.getElementById("sh-intro")?1850:0);
 document.addEventListener("visibilitychange",function(){if(document.hidden)clearTimeout(t);else if(!paused&&!still)go(i);});}
/* how-it-works steps */
var hsI=document.querySelectorAll(".how-steps li"),hk=0;if(hsI.length&&!still)setInterval(function(){hk=(hk+1)%hsI.length;hsI.forEach(function(e,q){e.classList.toggle("on",q===hk);});},2400);
/* chat thread */
var trs=document.querySelectorAll(".thread .tr"),thr=document.querySelector(".thread");
if(trs.length){if(still){trs.forEach(function(e){e.classList.add("show");});}else{var tk=0,started=false;
 function step(){if(tk>=trs.length){setTimeout(function(){thr.classList.add("out");setTimeout(function(){trs.forEach(function(e){e.classList.remove("show");e.firstElementChild.firstElementChild.classList.remove("typing");});tk=0;setTimeout(function(){thr.classList.remove("out");step();},900);},900);},4200);return;}
  var e=trs[tk++],bub=e.firstElementChild.firstElementChild;if(bub.classList.contains("c")){bub.classList.add("typing");e.classList.add("show");setTimeout(function(){bub.classList.remove("typing");setTimeout(step,2100);},1700);}else{e.classList.add("show");setTimeout(step,1800);}}
 function start(){if(started)return;started=true;setTimeout(step,500);}
 if("IntersectionObserver" in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();start();}},{threshold:.35}).observe(thr);}else start();}}
/* clickable safe-360 cards */
document.querySelectorAll('[data-view="home"] .s-safe .snap>div').forEach(function(c){c.setAttribute("role","link");c.setAttribute("tabindex","0");c.style.cursor="pointer";function go(){location.hash="#safe-360";}c.addEventListener("click",go);c.addEventListener("keydown",function(e){if(e.key==="Enter")go();});});
/* rolling questions */
var qa=document.querySelectorAll(".faq .qa"),qi=0,qt=null,qhold=false;
function qgo(n,user){qi=(n+qa.length)%qa.length;qa.forEach(function(e,k){var on=k===qi;e.classList.toggle("on",on);e.querySelector("button").setAttribute("aria-expanded",on?"true":"false");});clearTimeout(qt);if(user)qhold=true;if(!still&&!qhold)qt=setTimeout(function(){qgo(qi+1);},5200);}
if(qa.length){qa.forEach(function(e,k){e.querySelector("button").addEventListener("click",function(){qgo(k,true);});});qgo(0);}
/* sticky bar hides near the end of the page */
var stk=document.getElementById("sh-stk"),endEls=[document.getElementById("sh-cta"),document.querySelector("footer")];
if(stk&&"IntersectionObserver" in window){var vis=0,eo=new IntersectionObserver(function(es){es.forEach(function(x){vis+=x.isIntersecting?1:-1;});stk.classList.toggle("end",vis>0);},{threshold:0});endEls.forEach(function(x){if(x)eo.observe(x);});}
/* section kickers */
var kn=0;document.querySelectorAll('[data-view="home"]>section:not(.hero):not(.strip)').forEach(function(s){var e=s.querySelector('.eye,p[style*="letter-spacing: 0.14em"]');if(!e)return;kn++;var n=document.createElement("span");n.className="kn";n.textContent=(kn<10?"0":"")+kn;e.insertBefore(n,e.firstChild);});
/* reveal on scroll */
var els=document.querySelectorAll("[data-view] > section:not(.hero):not(.ct):not(.pg)");
if("IntersectionObserver" in window&&!still){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});els.forEach(function(e){e.classList.add("rv");io.observe(e);});}
})();
