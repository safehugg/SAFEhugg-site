(function(){
var jm=document.getElementById("sh-jm"),stk=document.getElementById("sh-stk");if(!jm)return;
var steps=jm.querySelectorAll("[data-s]"),dots=jm.querySelectorAll(".jm-p i"),cur=1,last=null;
function plan(){var r=jm.querySelector('input[name="jm-plan"]:checked');return r?r.value:"Individual / Family Plan";}
function show(n){cur=n;steps.forEach(function(s){s.classList.toggle("on",+s.getAttribute("data-s")===n);});dots.forEach(function(d,k){d.classList.toggle("on",k<n);});
 if(n===2){document.getElementById("jm-sp").textContent=plan();}
 var f=jm.querySelector("[data-s].on input,[data-s].on button");if(f)try{f.focus();}catch(_){}}
function open(){last=document.activeElement;jm.hidden=false;jm.classList.add("open");document.documentElement.style.overflow="hidden";show(1);}
function close(){jm.classList.remove("open");jm.hidden=true;document.documentElement.style.overflow="";if(last)try{last.focus();}catch(_){}}
window.shJoin=open;
jm.querySelector(".jm-x").addEventListener("click",close);
jm.addEventListener("click",function(e){if(e.target===jm)close();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&jm.classList.contains("open"))close();});
jm.querySelectorAll("[data-next]").forEach(function(b){b.addEventListener("click",function(){
 if(cur===1&&plan()==="Business Plan"){close();location.hash="#contact";return;}
 show(Math.min(2,cur+1));});});
jm.querySelectorAll("[data-back]").forEach(function(b){b.addEventListener("click",function(){show(Math.max(1,cur-1));});});
document.getElementById("jm-pay").addEventListener("click",function(){document.getElementById("jm-note").textContent="Opening SAFEhugg's secure sign-up.";});
document.querySelectorAll("[data-join]").forEach(function(b){b.addEventListener("click",open);});
function upd(){var h=(location.hash||"#home");stk.classList.toggle("show",window.scrollY>420&&h!=="#contact");}
window.addEventListener("scroll",upd,{passive:true});window.addEventListener("hashchange",upd);upd();
})();
