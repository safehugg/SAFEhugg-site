(function(){
var still=false;try{still=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var hs=document.querySelectorAll('[data-view="home"]>section');
var _mp=document.querySelector('[data-view="home"]>section:not(.hero) .mp');var _sf=_mp?_mp.closest("section"):null;if(_sf)_sf.classList.add("s-safe");
var cta=document.querySelector("main>section:last-of-type");if(cta)cta.id="sh-cta";
/* stagger */
document.querySelectorAll("[data-view]>section:not(.hero):not(.ct):not(.how):not(.th):not(.faq):not(.pg)").forEach(function(s){var n=0;s.querySelectorAll("h1,h2,p,ul,ol,.snap>div,.kc,.kd,.bp,.pc,.cat,.mh,a[style*='inline-flex'],.stat,.mq").forEach(function(e){if(e.closest(".snap>div")&&!e.matches(".snap>div"))return;if(e.closest(".kc,.kd,.bp,.pc,.cat,.st3,.chipr")&&!e.matches(".kc,.kd,.bp,.pc,.cat,.st3,.chipr"))return;if(e.closest(".mh")&&!e.matches(".mh"))return;if(e.closest(".mp,.stat,.mq")&&!e.matches(".stat,.mq"))return;e.classList.add("ai");e.style.setProperty("--i",n++);});});
/* count up */
var cn=document.querySelector("[data-count]");
if(cn&&!still&&"IntersectionObserver" in window){cn.textContent="0";new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var t0=null;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/850);var v=2*(1-Math.pow(1-p,3));cn.textContent=p<1?v.toFixed(1):"2";if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);},{threshold:.5}).observe(cn);}
/* join now */
document.querySelectorAll("a").forEach(function(a){
 if(a.textContent.trim()==="Join now"){a.setAttribute("href","#");a.addEventListener("click",function(e){e.preventDefault();var hd=document.querySelector("header");if(hd)hd.classList.remove("open");if(window.shJoin)window.shJoin();});}
 else if(/^(https?:|mailto:)/.test(a.getAttribute("href")||"")&&window.name==="sitedev"){a.addEventListener("click",function(e){e.preventDefault();try{window.parent.postMessage({shOpen:a.getAttribute("href")},"*");}catch(_){}});}
});
})();
