(function(){var st=document.querySelector(".stage");if(!st)return;var im=st.querySelectorAll("img"),th=document.querySelectorAll(".ths button"),i=0,t,n=document.getElementById("sp-n"),p=document.getElementById("sp-p"),u=document.getElementById("sp-u");
function go(k){i=k%im.length;for(var q=0;q<im.length;q++){im[q].classList.toggle("on",q===i);th[q].classList.toggle("on",q===i);}var b=th[i];if(n)n.textContent=b.getAttribute("data-n");if(p)p.textContent=b.getAttribute("data-p");if(u)u.setAttribute("href",b.getAttribute("data-u"));}
var still=false;try{still=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
function play(){clearInterval(t);if(!still)t=setInterval(function(){go(i+1);},3000);}
th.forEach(function(b,k){b.addEventListener("click",function(){go(k);play();});});play();})();
