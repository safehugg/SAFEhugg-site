(function(){
function nums(c){return (c.match(/[\d.]+/g)||[]).map(Number)}
function isO(c){var m=nums(c);return m.length>2&&m[0]>235&&m[1]>120&&m[1]<175&&m[2]<70&&(m.length<4||m[3]>.6)}
function solid(c){var m=nums(c);return m.length>2&&(m.length<4||m[3]>.5)}
function walk(e){for(var k=e.firstElementChild;k;k=k.nextElementSibling){var b=getComputedStyle(k).backgroundColor;if(solid(b)&&!isO(b))continue;k.classList.add("ob-t");walk(k)}}
function tag(){var l=document.querySelectorAll("section,button,a.jbtn,span.ba-l");for(var i=0;i<l.length;i++){var e=l[i];if(e.classList.contains("ob"))continue;if(isO(getComputedStyle(e).backgroundColor)){e.classList.add("ob","ob-t");walk(e)}}}
if(document.readyState==="complete")tag();else window.addEventListener("load",tag);setTimeout(tag,1500);
document.addEventListener("click",function(ev){
var t=ev.target.closest&&ev.target.closest("a[data-tut]");
if(t){ev.preventDefault();if(location.hash!=="#safe-360")location.hash="#safe-360";setTimeout(function(){var el=document.getElementById("tutorials");if(el)el.scrollIntoView({behavior:"smooth",block:"center"})},450)}
});
})();
