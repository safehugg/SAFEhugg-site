/* Runs first. Turns a real address such as /signup or /terms-conditions into the matching
   page of this single-page site, so old links and typed addresses keep working.
   Netlify serves index.html for every unknown path (see _redirects). */
(function(){
  if(location.protocol==='file:')return;
  var p=location.pathname.replace(/\/+$/,'').toLowerCase();
  if(p===''||p==='/index.html')return;
  var M={'/signup':'signup','/sign-up':'signup','/login':'login','/account':'account','/join':'join',
    '/telehealth':'telehealth','/safe-360':'safe-360','/safe360':'safe-360',
    '/huggyourmanager':'managerhuggs','/rewards':'managerhuggs','/marketplace':'marketplace',
    '/blog':'blog','/contact':'contact','/safehugg-form':'contact','/partners':'partners',
    '/privacy-policy':'privacy','/terms-conditions':'terms','/faq':'home'};
  var v=M[p];
  try{if(p==='/faq')sessionStorage.setItem('sh_goto','faq')}catch(e){}
  location.replace('/'+location.search+(v?'#'+v:''));
})();
