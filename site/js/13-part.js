(function(){
/* Join opens a full page, not a pop-up (client CRM requirement) */
function go(){var m=document.getElementById("sh-jm");if(m)m.hidden=true;document.documentElement.style.overflow="";location.hash="#join";window.scrollTo(0,0);}
window.shJoin=go;
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("a,button");if(!t||t.closest('[data-view="join"]')||t.closest("#sh-jm"))return;
 var tx=(t.textContent||"").trim();
 if(t.hasAttribute("data-join")||t.hasAttribute("data-join-link")||t.classList.contains("sh-hj")||/^(join( now)?|become a member|get this on your phone)$/i.test(tx)){e.preventDefault();e.stopImmediatePropagation();go();}},true);
})();
