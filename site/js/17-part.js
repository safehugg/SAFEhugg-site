(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(rm||!('IntersectionObserver' in window)||!CSS.supports('translate','0 1px'))return;
var SKIP='.hero2,.pg,.strip,.sup-l,.rls-c,.ads,.ph,.vcall,.vcw,.chatp,.ai,.adl,[hidden],script,style,i';
var io=new IntersectionObserver(function(es){es.forEach(function(en){
  if(!en.isIntersecting)return;var g=en.target;io.unobserve(g);
  (g.__mo||[]).forEach(function(el){el.classList.add('mo-in');
    setTimeout(function(){el.classList.remove('mo','mo-x','mi','mo-in');el.style.removeProperty('--d')},2400)});
});},{rootMargin:'0px 0px -9% 0px',threshold:0});
function ok(el){if(el.matches(SKIP)||el.querySelector(':scope>.ai'))return false;var p=getComputedStyle(el).position;return p!=='absolute'&&p!=='fixed'}
function group(host,items,x){var n=0;items.forEach(function(el){if(!ok(el)||el.classList.contains('mo'))return;
  el.classList.add('mo');if(x)el.classList.add('mo-x');el.style.setProperty('--d',Math.min(n,7)*70+'ms');n++;(host.__mo=host.__mo||[]).push(el)});
  if(host.__mo&&host.__mo.length)io.observe(host)}
document.querySelectorAll('[data-view] section').forEach(function(sec){
  if(sec.matches('.hero2,.pg,.strip,.app')||sec.closest('.hero2'))return;
  var inner=sec.querySelector(':scope>div')||sec,solo=[];
  [].slice.call(inner.children).forEach(function(k){
    if(!ok(k))return;
    var d=getComputedStyle(k).display,c=k.children.length;
    var multi=c>=2&&c<=16&&/grid|flex/.test(d)&&!k.matches('h1,h2,h3,p,a,button,form,label,figure,blockquote');
    if(k.matches('h2')&&k.querySelector('.hw'))return;
    if(multi)group(k,[].slice.call(k.children).filter(function(x){return !(x.matches('h2')&&x.querySelector('.hw'))}),k.matches('.snap')&&innerWidth<901);
    else solo.push(k)});
  if(solo.length)group(inner,solo,false);
  sec.querySelectorAll('img').forEach(function(im){
    if(im.closest('.snap')||im.closest('.app-s,.ph,.vcall,.strip,.rls-c,.mo,.ai')&&!im.closest('.kph'))return;
    if(im.closest('.mo')&&!im.closest('.kph'))return;
    if(im.getAttribute('width')&&+im.getAttribute('width')<120)return;
    im.classList.add('mi');im.__mo=[im];io.observe(im)});
});
var sp=document.createElement('i');sp.id='sp';sp.setAttribute('aria-hidden','true');document.body.appendChild(sp);
var px=matchMedia('(min-width:901px) and (hover:hover)').matches?[].slice.call(document.querySelectorAll('.app-p img,.vcw .vcall,.runb img,.t2-ring,.m2-o')):[];
var tick=false;
function frame(){tick=false;var h=document.documentElement,max=h.scrollHeight-innerHeight;
  sp.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0)+')';
  var vh=innerHeight;px.forEach(function(el){if(!el.offsetParent)return;var r=el.getBoundingClientRect();if(r.bottom<-80||r.top>vh+80)return;
    var o=(r.top+r.height/2-vh/2)/vh;el.style.translate='0 '+(Math.max(-1,Math.min(1,o))*-22).toFixed(1)+'px'})}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);addEventListener('hashchange',function(){setTimeout(req,60)});req();
})();
