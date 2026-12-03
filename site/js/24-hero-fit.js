/* Keeps the cover graphics clear of the headline on phones.
   The text block is anchored to the bottom and its height changes (price line, wrapping),
   so the round photo (scene 1) and the three faces (scene 3) are fitted into the space
   between the big word above and the headline below. */
(function(){
  var hero=document.querySelector('[data-view="home"] .hero2'); if(!hero) return;
  var h1=hero.querySelector('.hero-txt h1'); if(!h1) return;
  var items=[['.s1','.hsm',170],['.s3','.tg',200]], GAP_TOP=14, GAP_BOTTOM=34, MIN=56;
  function clear(el){['top','height','display'].forEach(function(p){el.style.removeProperty(p)})}
  function fit(){
    var mob=window.innerWidth<=600, hr=hero.getBoundingClientRect();
    if(!hr.height) return;
    items.forEach(function(a){
      var sc=hero.querySelector('.sc'+a[0]), el=sc&&sc.querySelector(a[1]); if(!el) return;
      if(!mob){clear(el);return}
      var wd=sc.querySelector('.wd');
      var top=(wd?wd.getBoundingClientRect().bottom:hr.top+150)+GAP_TOP;
      var room=h1.getBoundingClientRect().top-GAP_BOTTOM-top;
      if(room<MIN){el.style.setProperty('display','none','important');return}
      el.style.removeProperty('display');
      var h=Math.min(a[2],room);
      el.style.setProperty('height',Math.round(h)+'px','important');
      el.style.setProperty('top',Math.round(top-hr.top+(room-h)/2)+'px','important');
    });
  }
  var t; function later(){clearTimeout(t);t=setTimeout(fit,60)}
  fit(); window.addEventListener('load',fit); window.addEventListener('resize',later);
  window.addEventListener('hashchange',later); setTimeout(fit,1200); setTimeout(fit,4000);
  if(window.ResizeObserver){try{new ResizeObserver(later).observe(hero.querySelector('.hb'))}catch(e){}}
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(fit)}
})();
