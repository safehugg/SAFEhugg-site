(function(){
var still=false;try{still=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var hd=document.querySelector("header"),sb=document.querySelector(".sbar"),rail=document.querySelector(".rail"),secs=[],btns=[];
document.querySelectorAll(".hero-txt>*").forEach(function(e,k){e.style.setProperty("--k",k);});
/* image reveal wrappers */
document.querySelectorAll('[data-view]>section img[style*="border-radius: 20px"]').forEach(function(im){if(im.closest(".mh,.stage,.ph-wrap,.col,.reel"))return;var w=document.createElement("div");w.className="rimg";im.parentNode.insertBefore(w,im);w.appendChild(im);});
/* cursor glow */
if(!still&&matchMedia("(hover:hover)").matches)document.querySelectorAll(".snap>div").forEach(function(c){c.classList.add("glow");c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");});c.addEventListener("pointerleave",function(){c.style.removeProperty("--mx");c.style.removeProperty("--my");});});
/* carousel dots */
document.querySelectorAll(".snap").forEach(function(s){var n=s.children.length;if(n<2)return;var d=document.createElement("div");d.className="dots2";d.setAttribute("aria-hidden","true");for(var k=0;k<n;k++)d.appendChild(document.createElement("i"));s.parentNode.insertBefore(d,s.nextSibling);var ds=d.children;function u(){var c=s.scrollLeft+s.clientWidth/2,b=0,m=1e9;for(var k=0;k<n;k++){var e=s.children[k],x=e.offsetLeft+e.offsetWidth/2,q=Math.abs(x-c);if(q<m){m=q;b=k;}}for(var k=0;k<n;k++)ds[k].classList.toggle("on",k===b);}s.addEventListener("scroll",u,{passive:true});u();});
/* rail */
function label(s){var e=s.querySelector('.eye,p[style*="letter-spacing: 0.14em"]');var t=e?e.textContent.split("·")[0].trim():"";if(s.classList.contains("hero"))t="Top";if(s.classList.contains("strip"))t="Trusted";if(s.id==="sh-cta")t="Get the app";return t||"Section";}
function build(){rail.innerHTML="";secs=[];btns=[];var v=document.querySelector("[data-view]:not([hidden])");if(!v)return;var list=[].slice.call(v.querySelectorAll(":scope>section"));var c=document.getElementById("sh-cta");if(c)list.push(c);if(list.length<3)return;
 list.forEach(function(s){var b=document.createElement("button");b.type="button";var t=label(s);b.setAttribute("aria-label","Go to "+t);b.innerHTML="<i></i><span>"+t.replace(/[<>&]/g,"")+"</span>";b.addEventListener("click",function(){var y=s.getBoundingClientRect().top+window.scrollY-((hd?hd.offsetHeight:0)+(parseInt(getComputedStyle(document.documentElement).getPropertyValue("--barh"))||0));window.scrollTo({top:y,behavior:still?"auto":"smooth"});});rail.appendChild(b);secs.push(s);btns.push(b);});tick();}
var raf=0;function tick(){raf=0;var H=document.documentElement.scrollHeight-innerHeight,y=window.scrollY;if(sb)sb.style.transform="scaleX("+(H>0?Math.min(1,y/H):0)+")";if(hd)hd.classList.toggle("scrolled",y>8);var mid=y+innerHeight*.4,b=0;for(var k=0;k<secs.length;k++){if(secs[k].getBoundingClientRect().top+y<=mid)b=k;}for(var k=0;k<btns.length;k++)btns[k].classList.toggle("on",k===b);}
window.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(tick);},{passive:true});window.addEventListener("resize",tick);
window.addEventListener("hashchange",function(){setTimeout(build,60);});setTimeout(build,60);
})();
