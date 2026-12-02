(function(){
  var LIVE=['yourdomain.com','netlify.app'];   /* EDIT: the real site's domains */
  if(window.name==='sitedev')return;
  if(LIVE.some(function(h){return location.hostname===h||location.hostname.slice(-h.length-1)==='.'+h}))return;
  var D={phone:['iPhone',390,664],se:['iPhone SE',375,553],max:['iPhone Pro Max',430,740],android:['Android',360,640],pixel:['Android large',412,760],ipad:['iPad',820,1106],ipadl:['iPad landscape',1180,746],laptop:['Laptop',1440,820],desk:['Desktop',1920,1000]},cur=null,wrap,fr;
  var bar=document.createElement('div');
  bar.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:100000;display:flex;gap:2px;background:#111;padding:4px;font:600 11px/1 system-ui,sans-serif;letter-spacing:.06em;box-shadow:0 4px 18px rgba(0,0,0,.3)';
  function b(k,t){var x=document.createElement('button');x.type='button';x.textContent=t;x.setAttribute('data-k',k);x.style.cssText='border:0;background:none;color:#F7F6F2;padding:8px 10px;cursor:pointer;font:inherit;text-transform:uppercase';x.onclick=function(){set(k)};bar.appendChild(x)}
  b('phone','iPhone');b('ipad','iPad');b('laptop','Laptop');
  var sel=document.createElement('select');sel.setAttribute('aria-label','More devices');sel.style.cssText='border:0;background:#111;color:#F7F6F2;font:inherit;text-transform:uppercase;padding:6px 4px;max-width:92px';
  [['','More'],['se','iPhone SE'],['max','iPhone Pro Max'],['android','Android'],['pixel','Android large'],['ipadl','iPad landscape'],['desk','Desktop 1920']].forEach(function(o){var e=document.createElement('option');e.value=o[0];e.textContent=o[1];sel.appendChild(e)});
  sel.onchange=function(){if(sel.value)set(sel.value)};bar.appendChild(sel);
  b('','Full');
  function fit(){if(!cur)return;var d=D[cur],s=Math.min(1,(innerHeight-64)/d[2],(innerWidth-16)/d[1]);fr.style.width=d[1]+'px';fr.style.height=d[2]+'px';fr.style.transform='translateX(-50%) scale('+s+')';
    lab.textContent=d[0]+' · '+d[1]+' × '+d[2]+(s<1?' · shown at '+Math.round(s*100)+'%':'')}
  var lab;
  function set(k){cur=D[k]?k:null;try{localStorage.setItem('sitedev',cur||'')}catch(_){}
    [].forEach.call(bar.querySelectorAll('button'),function(x){x.style.background=(x.getAttribute('data-k')||null)===cur?'#B3261E':'none'});sel.value=cur&&!bar.querySelector('button[data-k="'+cur+'"]')?cur:'';sel.style.background=sel.value?'#B3261E':'#111';
    if(!cur){if(wrap){wrap.remove();wrap=null}document.documentElement.style.overflow='';return}
    if(!wrap){wrap=document.createElement('div');wrap.style.cssText='position:fixed;inset:0;z-index:99998;background:#C8C5BD';
      lab=document.createElement('div');lab.style.cssText='position:absolute;top:46px;left:0;right:0;text-align:center;font:11px/1 ui-monospace,monospace;letter-spacing:.08em;color:#252525';
      fr=document.createElement('iframe');fr.name='sitedev';fr.style.cssText='position:absolute;top:64px;left:50%;border:0;background:#fff;transform-origin:top center;box-shadow:0 10px 40px rgba(0,0,0,.25)';
      fr.src=location.pathname+location.hash;wrap.appendChild(lab);wrap.appendChild(fr);document.body.appendChild(wrap);document.documentElement.style.overflow='hidden'}
    fit()}
  window.addEventListener('resize',fit);
  function start(){document.body.appendChild(bar);document.body.style.paddingTop='44px';document.documentElement.style.setProperty('--barh','44px');document.body.style.background='#111';var k='';try{k=localStorage.getItem('sitedev')||''}catch(_){}set(k)}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
