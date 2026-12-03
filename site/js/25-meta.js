/* Page titles per view, the /faq jump, and a safe landing for unknown addresses. */
(function(){
  var T={home:'SAFEhugg | Health, mental wellness and personal safety',telehealth:'Telehealth | SAFEhugg',
    'safe-360':'SAFE360 | SAFEhugg',managerhuggs:'Rewards | SAFEhugg',marketplace:'Marketplace | SAFEhugg',
    blog:'Blog | SAFEhugg',contact:'Schedule a Hugg | SAFEhugg',partners:'Partners | SAFEhugg',
    join:'Join | SAFEhugg',signup:'Create your account | SAFEhugg',login:'Log in | SAFEhugg',
    account:'Your account | SAFEhugg',privacy:'Privacy Policy | SAFEhugg',terms:'Terms of Service | SAFEhugg'};
  function title(){
    var v=document.querySelector('[data-view]:not([hidden])');
    var t=v&&T[v.getAttribute('data-view')]; if(t&&document.title!==t)document.title=t;
  }
  function known(){
    var h=location.hash.replace('#','').split('?')[0];
    if(h&&!document.querySelector('[data-view="'+h+'"]')&&!document.getElementById(h)){
      try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
      window.dispatchEvent(new Event('hashchange'));
    }
  }
  function later(){setTimeout(title,120);setTimeout(title,700)}
  window.addEventListener('hashchange',function(){later()});
  known(); later();
  try{
    if(sessionStorage.getItem('sh_goto')==='faq'){
      sessionStorage.removeItem('sh_goto');
      setTimeout(function(){var f=document.querySelector('[data-view="home"] .faq');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})},6200);
    }
  }catch(e){}
})();
