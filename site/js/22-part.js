/* brand-blue buttons on brand-blue backgrounds become white, so they stay visible */
(function(){
 function blue(c){var m=/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(c);if(!m)return false;var a=m[4]===undefined?1:+m[4];return a>0.6&&Math.abs(m[1]-47)<14&&Math.abs(m[2]-124)<14&&Math.abs(m[3]-247)<10;}
 function onBlue(e){var n=e.parentElement;while(n&&n!==document.documentElement){var cs=getComputedStyle(n);if(blue(cs.backgroundColor))return true;var m=/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(cs.backgroundColor);if(m&&(m[4]===undefined||+m[4]>0.6))return false;if(/gradient/.test(cs.backgroundImage))return /47, 124, 247/.test(cs.backgroundImage);if(cs.backgroundImage!=="none")return false;n=n.parentElement;}return false;}
 function tag(){var v=document.querySelector("[data-view]:not([hidden])");if(!v)return;v.querySelectorAll("a,button").forEach(function(e){if(e.classList.contains("on-blue"))return;if(blue(getComputedStyle(e).backgroundColor)&&onBlue(e))e.classList.add("on-blue");});}
 function run(){setTimeout(tag,60);setTimeout(tag,900);}
 window.addEventListener("hashchange",run);window.addEventListener("load",run);run();
})();
