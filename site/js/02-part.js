(function(){
  try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(_){}
  var h=(location.hash||'#home');if(h!=='#home')return;
  if(document.getElementById('sh-intro'))return; /* already started by the inline script at the top of the page */
  var o=document.createElement('div');o.id='sh-intro';o.setAttribute('aria-hidden','true');
  o.innerHTML='<svg viewBox="0 0 120 124"><g class="g"><circle class="dot" cx="22" cy="16" r="14" fill="#2F7CF7"/><circle class="dot r" cx="98" cy="16" r="14" fill="#FF8F1C"/><path class="arm" d="M22 44 V70 A38 38 0 0 0 60 108" stroke="#2F7CF7"/><path class="arm" d="M98 44 V70 A38 38 0 0 1 60 108" stroke="#FF8F1C"/></g></svg><div class="w">SAFE<span>HUGG</span></div>';
  document.body.appendChild(o);
  setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o);},2250);
})();
