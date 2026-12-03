(function(){
try{history.scrollRestoration="manual";}catch(e){}
window.addEventListener("load",function(){window.scrollTo(0,0);});
if((location.hash||"#home")==="#home"&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))document.documentElement.style.setProperty("--phd","1.8s");
var names=["home","telehealth","safe-360","managerhuggs","marketplace","blog","contact","partners","redesign","join","signup","login","account","privacy","terms"];
function show(){
var h=(location.hash||"#home").slice(1); if(names.indexOf(h)<0) h="home";
document.querySelectorAll("[data-view]").forEach(function(v){v.hidden=v.getAttribute("data-view")!==h;});
document.querySelectorAll('nav[aria-label="Main"] a').forEach(function(a){var on=a.getAttribute("href")==="#"+h;a.style.color=on?"#101820":"#55606E";a.style.fontWeight=on?"600":"500";if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
window.scrollTo(0,0);
}
var hd=document.querySelector("header"),mb=document.querySelector(".sh-menu-btn");
mb.addEventListener("click",function(){var o=hd.classList.toggle("open");mb.setAttribute("aria-expanded",o?"true":"false");mb.textContent=o?"Close":"Menu";});
window.addEventListener("hashchange",function(){hd.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent="Menu";show();});show();
var f=document.querySelector("form");
if(f){var note=document.createElement("p");note.setAttribute("role","status");note.style.cssText="margin:0;font-size:14px;color:#55606E";f.appendChild(note);
f.addEventListener("submit",function(e){e.preventDefault();});
f.querySelector("button").addEventListener("click",function(){note.textContent="Opening SAFEhugg's secure contact form.";});}
})();
