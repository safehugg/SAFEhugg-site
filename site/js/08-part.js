(function(){
document.querySelectorAll("[data-join-link]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();if(window.shJoin)window.shJoin();});});
var fb=document.querySelectorAll(".bfl:not(.mfl) button"),bp=document.querySelectorAll(".bp");
fb.forEach(function(b){b.addEventListener("click",function(){var c=b.getAttribute("data-c");fb.forEach(function(x){x.classList.toggle("on",x===b);});bp.forEach(function(p){p.hidden=!(c==="All"||p.getAttribute("data-c")===c);});});});
var fv=document.querySelector(".film-v");if(fv){var v=fv.querySelector("video"),pb=fv.querySelector(".film-p");pb.addEventListener("click",function(){v.muted=false;v.volume=1;v.controls=true;fv.classList.add("playing");var q=v.play();if(q&&q.catch)q.catch(function(){fv.classList.remove("playing");});});v.addEventListener("ended",function(){fv.classList.remove("playing");v.controls=false;});window.addEventListener("hashchange",function(){try{v.pause();}catch(_){}});}
})();
