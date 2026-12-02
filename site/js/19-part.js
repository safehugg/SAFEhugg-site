(function(){
var s5=document.querySelector('.hero2 .s5'),en=s5&&s5.querySelector('.endc'),tx=document.querySelector('.hero2 .hero-txt'),hd=document.querySelector('header');
if(!en||!tx||!hd)return;
function fit(){if(innerWidth>700){en.style.removeProperty('top');en.style.removeProperty('bottom');en.style.removeProperty('--bd');return}
  var r=s5.getBoundingClientRect();if(!r.height)return;var top=hd.getBoundingClientRect().bottom-r.top,bot=tx.getBoundingClientRect().top-r.top,bd=bot-top-34;
  if(bd<60)return;en.style.setProperty('top',Math.round(top+12)+'px','important');en.style.setProperty('bottom',Math.round(r.height-bot+22)+'px','important');en.style.setProperty('--bd',Math.round(bd)+'px')}
addEventListener('resize',fit);addEventListener('hashchange',function(){setTimeout(fit,80)});fit();setTimeout(fit,400);setTimeout(fit,1500);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
