/* Member flow: sign-up, login, plan and billing against the SAFEhugg API.
   If the API is unset or unreachable, each screen hands off to the existing pages in SAFEHUGG.links. */
(function(){
var C=window.SAFEHUGG||{},A=C.api||{},L=C.links||{},BASE=(A.base||"").replace(/\/$/,""),KEY="sh_session";
function $(s,r){return (r||document).querySelector(s);}
function sess(v){try{if(v===undefined){return JSON.parse(localStorage.getItem(KEY)||"null");}if(v===null){localStorage.removeItem(KEY);}else{localStorage.setItem(KEY,JSON.stringify(v));}}catch(e){if(v!==undefined)mem=v;return mem;}return v;}
var mem=null;
function msg(j){var m=j&&j.message;if(m&&typeof m==="object")m=m.message||JSON.stringify(m);if(j&&j.validationErrors&&j.validationErrors.length){var v=j.validationErrors[0];m=(v&&(v.message||v.msg))||m;}return typeof m==="string"&&m?m:"Something went wrong. Please try again.";}
function api(method,path,body,auth){
  var h={"Content-Type":"application/json","Accept-Language":"en"},s=sess();
  if(auth&&s&&s.token)h.Authorization="Bearer "+s.token;
  return fetch(BASE+path,{method:method,headers:h,body:body?JSON.stringify(body):undefined}).then(function(r){
    return r.json().catch(function(){return {};}).then(function(j){
      if(auth&&(r.status===401||(j&&j.error&&j.error.code===401))){sess(null);paint();var e=new Error("Your session ended. Please log in again.");e.auth=true;throw e;}
      if(!r.ok){var e2=new Error(msg(j));e2.status=r.status;throw e2;}
      return j.data===undefined?j:j.data;});
  },function(){var e=new Error("network");e.network=true;throw e;});
}
function handoff(u){if(u&&/^https:\/\//.test(u))location.href=u;}
function step(root,name){root.querySelectorAll("[data-step]").forEach(function(d){d.hidden=d.getAttribute("data-step")!==name;});var f=root.querySelector('[data-step="'+name+'"] input');if(f)try{f.focus({preventScroll:true});}catch(e){}}
function err(scope,t){var e=scope.querySelector(".auth-err");if(!e)return;e.textContent=t||"";e.hidden=!t;}
function busy(form,on){var b=form.querySelector(".auth-go");if(!b)return;if(on){b.dataset.t=b.textContent;b.textContent="One moment...";b.disabled=true;}else{if(b.dataset.t)b.textContent=b.dataset.t;b.disabled=false;}}
function run(form,fallback,fn){err(form,"");busy(form,true);
  Promise.resolve().then(fn).then(function(){busy(form,false);},function(e){busy(form,false);
    if(e&&e.network){err(form,"We could not reach the sign-in service. Taking you to the secure page.");setTimeout(function(){handoff(fallback);},900);return;}
    if(e&&e.auth){location.hash="#login";return;}
    if(e&&e.html){var eh=form.querySelector(".auth-err");if(eh){eh.innerHTML=e.html;eh.hidden=false;}return;}
    if(e&&e.login){var el=form.querySelector(".auth-err");if(el){el.innerHTML='That number already has an account. <a href="#login">Log in instead</a>';el.hidden=false;}return;}
    err(form,(e&&e.message)||"Something went wrong. Please try again.");});}
function e164(v){var d=(v||"").replace(/\D/g,"");if(d.length===11&&d[0]==="1")d=d.slice(1);return d.length===10?"+1"+d:"";}
function okOtp(v){return /^\d{6}$/.test(v);}
function okEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
function checkout(){
  return api("GET","/api/v2/subscription-plans/public?platform=WEB").then(function(plans){
    var id="",iv=A.planInterval||"month";(plans||[]).forEach(function(p){if(id||!p.isEnabled||!p.isPublic)return;(p.prices||[]).forEach(function(x){if(!id&&x.interval===iv&&x.stripePriceId)id=x.stripePriceId;});});
    if(!id)throw new Error("No plan is available right now. Please contact support@safehugg.com.");
    var o=location.origin+location.pathname;
    return api("POST","/api/v2/subscriptions/stripe/create",{stripePriceId:id,successUrl:o+"?payment_success=1",cancelUrl:o+"?payment_cancel=1"},true);
  }).then(function(d){if(!d||!d.url)throw new Error("We could not open checkout. Please try again.");handoff(d.url);});
}
/* ---------- sign-up ---------- */
var su=$('[data-auth="signup"]'),S={};
if(su){
  if(!BASE){su.querySelectorAll("form").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();handoff(L.signup);});});}
  else{
  var f1=$('[data-step="mobile"] form',su),f2=$('[data-step="otp"] form',su),f3=$('[data-step="profile"] form',su);
  f1.addEventListener("submit",function(e){e.preventDefault();var m=e164($("#su-ph").value);if(!m){err(f1,"Enter a 10-digit US mobile number.");return;}
    run(f1,L.signup,function(){return api("POST","/api/v4/auth/signup/mobile",{mobile:m}).then(function(d){S.mobile=m;$("[data-last]",su).textContent=(d&&d.mobileLastDigit)||m.slice(-4);step(su,"otp");},function(x){if(x&&x.status===400&&/regist|exist|already/i.test(x.message||"")){var e=new Error("That number already has an account. Log in instead.");e.login=true;throw e;}throw x;});});});
  f2.addEventListener("submit",function(e){e.preventDefault();var o=$("#su-otp").value.trim();if(!okOtp(o)){err(f2,"Enter the 6-digit code.");return;}
    run(f2,L.signup,function(){return api("POST","/api/v4/auth/signup/mobile/verify",{mobile:S.mobile,otp:o}).then(function(d){S.vt=d&&d.mobileVerificationToken;if(!S.vt)throw new Error("That code did not work. Please try again.");step(su,"profile");});});});
  f3.addEventListener("submit",function(e){e.preventDefault();var fn=$("#su-fn").value.trim(),ln=$("#su-ln").value.trim(),em=$("#su-em").value.trim();
    if(!fn||!ln){err(f3,"Enter your first and last name.");return;}if(!okEmail(em)){err(f3,"Enter a valid email address.");return;}if(S.emTaken){err(f3,"That email already has an account. Log in instead.");return;}
    run(f3,L.signup,function(){
      var made=sess()&&S.made?Promise.resolve():api("POST","/api/v4/auth/signup",{firstName:fn,lastName:ln,email:em,mobile:S.mobile,mobileVerificationToken:S.vt}).then(function(d){if(!d||!d.token)throw new Error("We could not finish your account. Please try again.");sess({token:d.token,name:fn,cms:!!d.cmsUserExists});S.made=true;paint();});
      return made.then(checkout);});});
  $("[data-back]",su).addEventListener("click",function(){err(su,"");step(su,"mobile");});
  $("[data-resend]",su).addEventListener("click",function(){var b=this;if(!S.mobile||b.disabled)return;b.disabled=true;err(f2,"");api("POST","/api/v4/auth/signup/mobile",{mobile:S.mobile}).then(function(){b.textContent="Code sent";},function(x){err(f2,x.network?"We could not reach the service. Please try again.":x.message);}).then(function(){setTimeout(function(){b.disabled=false;b.textContent="Send a new code";},20000);});});
  var hint=$("[data-emhint]",su),emT=0,emSeq=0;
  $("#su-em").addEventListener("input",function(){var v=this.value.trim();clearTimeout(emT);hint.hidden=true;S.emTaken=false;if(!okEmail(v))return;emT=setTimeout(function(){var n=++emSeq;api("POST","/api/v4/auth/email-availability",{email:v}).then(function(){if(n===emSeq)hint.hidden=true;},function(x){if(n!==emSeq||x.network||x.status!==400)return;S.emTaken=true;hint.innerHTML='That email already has an account. <a href="#login">Log in instead</a>';hint.hidden=false;});},500);});
  }
}
/* ---------- login ---------- */
var li=$('[data-auth="login"]'),G={};
if(li){
  if(!BASE){li.querySelectorAll("form").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();handoff(L.login);});});}
  else{
  var g1=$('[data-step="id"] form',li),g2=$('[data-step="otp"] form',li);
  g1.addEventListener("submit",function(e){e.preventDefault();var v=$("#li-id").value.trim(),id=okEmail(v)?v:e164(v);if(!id){err(g1,"Enter your email or a 10-digit US mobile number.");return;}
    run(g1,L.login,function(){return api("POST","/api/v4/auth/login",{emailOrMobile:id}).catch(function(x){if(x&&!x.network&&/not registered|not found|no account/i.test(x.message||"")){var e=new Error("x");e.html='We could not find an account with that email or number. <a href="#signup">Create an account</a>';throw e;}throw x;}).then(function(d){G.id=id;$("[data-last]",li).textContent=d&&d.mobileLastDigit?"the number ending in "+d.mobileLastDigit:(okEmail(id)?id:"your phone");step(li,"otp");});});});
  g2.addEventListener("submit",function(e){e.preventDefault();var o=$("#li-otp").value.trim();if(!okOtp(o)){err(g2,"Enter the 6-digit code.");return;}
    run(g2,L.login,function(){return api("POST","/api/v4/auth/login/verify",{emailOrMobile:G.id,otp:o}).then(function(d){if(!d||!d.token)throw new Error("That code did not work. Please try again.");sess({token:d.token,name:(d.user&&d.user.firstName)||"",cms:!!d.cmsUserExists});$("#li-otp").value="";step(li,"id");paint();location.hash="#account";});});});
  $("[data-back]",li).addEventListener("click",function(){err(li,"");step(li,"id");});
  $("[data-resend]",li).addEventListener("click",function(){var b=this;if(!G.id||b.disabled)return;b.disabled=true;err(g2,"");api("POST","/api/v4/auth/login",{emailOrMobile:G.id}).then(function(){b.textContent="Code sent";},function(x){err(g2,x.network?"We could not reach the service. Please try again.":x.message);}).then(function(){setTimeout(function(){b.disabled=false;b.textContent="Send a new code";},20000);});});
  }
}
/* ---------- account ---------- */
var ac=$('[data-auth="account"]');
function account(){
  if(!ac)return;var s=sess();if(!s||!s.token){location.hash="#login";return;}
  var plan=$("[data-plan]",ac),st=$("[data-status]",ac),bs=$('[data-act="subscribe"]',ac),bb=$('[data-act="billing"]',ac),store=$("[data-store]",ac),adm=$("[data-admin]",ac),fam=$("[data-family]",ac),cms=$("[data-cms]",ac);
  $("[data-hello]",ac).textContent=s.name?"Hi, "+s.name+".":"Your plan.";bs.hidden=bb.hidden=store.hidden=adm.hidden=fam.hidden=true;cms.hidden=!s.cms;err(ac,"");plan.textContent="Loading your plan...";st.textContent="";
  api("GET","/api/v2/subscriptions/my-plan-details",null,true).then(function(d){
    var u=d&&d.userSubscription,prem=d&&d.planType==="PREMIUM";
    if(u&&(u.active||prem)){plan.textContent=(u.subscriptionPlan&&u.subscriptionPlan.name)||"Individual / Family Plan";
      var t=u.activeTill?new Date(u.activeTill):null;st.textContent="Active"+(t&&!isNaN(t)?" through "+t.toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"}):"");
      if(u.subscriptionPortal==="STRIPE")bb.hidden=false;else if(u.subscriptionPortal==="SAFE4R_ADMIN")adm.hidden=false;else store.hidden=false;
      if(d.familyCode){fam.querySelector("b").textContent=d.familyCode;fam.hidden=false;}ac.dataset.active="1";}
    else{ac.dataset.active="";plan.textContent="No active plan";st.textContent="Start the Individual / Family Plan to use telehealth, counseling and SAFE360.";bs.hidden=false;}
  },function(e){if(e&&e.auth)return;plan.textContent="We could not load your plan.";err(ac,e&&e.network?"We could not reach the service. Please try again in a moment.":(e&&e.message)||"");});
}
if(ac){
  ac.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;var a=b.getAttribute("data-act");
    if(a==="logout"){sess(null);paint();location.hash="#home";return;}
    var wrap=ac.querySelector(".auth-c");
    if(a==="subscribe")run(wrap,L.signup,function(){b.disabled=true;return checkout().then(function(){b.disabled=false;},function(x){b.disabled=false;throw x;});});
    if(a==="billing")run(wrap,L.login,function(){return api("POST","/api/v2/subscriptions/stripe/update",{returnUrl:location.origin+location.pathname},true).then(function(d){if(!d||!d.url)throw new Error("We could not open billing. Please try again.");handoff(d.url);});});
  });
}
/* ---------- live price from the public plans feed ---------- */
if(BASE)api("GET","/api/v2/subscription-plans/public?platform=WEB").then(function(plans){var iv=A.planInterval||"month",pr=null;(plans||[]).forEach(function(p){if(pr!==null||!p.isEnabled||!p.isPublic)return;(p.prices||[]).forEach(function(x){if(pr===null&&x.interval===iv&&x.stripePriceId&&typeof x.price==="number")pr=x.price;});});
  if(pr===null)return;var t="$"+pr.toFixed(2);document.querySelectorAll("[data-price]").forEach(function(e){e.textContent=t+" / "+iv;});var jp=document.querySelector(".jp-1 .jp-pr");if(jp&&jp.firstChild)jp.firstChild.nodeValue=t;["jm-pr1","jm-pr2"].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=t+" / "+iv;});},function(){});
/* ---------- header link, routing, payment return ---------- */
function paint(){var s=sess(),on=!!(s&&s.token);document.querySelectorAll('a[href="#login"],a[href="#account"]').forEach(function(a){if(a.closest(".auth"))return;var t=a.textContent.trim();if(t==="Log in"||t==="Account"){a.textContent=on?"Account":"Log in";a.setAttribute("href",on?"#account":"#login");}});}
function route(){var h=location.hash,s=sess(),on=!!(s&&s.token);if(h==="#account")account();if(h==="#login"&&on&&BASE)location.hash="#account";}
window.addEventListener("hashchange",route);paint();
var q=location.search;
if(/[?&]payment_success=1/.test(q)||/[?&]payment_cancel=1/.test(q)){
  var good=/payment_success=1/.test(q);try{history.replaceState(null,"",location.pathname+"#account");}catch(e){location.hash="#account";}
  window.dispatchEvent(new Event("hashchange"));
  var ok=ac&&$(".auth-ok",ac);if(ok){ok.hidden=false;ok.textContent=good?"Payment received. Your plan can take a moment to show as active. Download the app to get started.":"Checkout was cancelled. No charge was made.";}
  if(good){var tries=0;(function again(){if(tries++>=5||(ac&&ac.dataset.active==="1"))return;setTimeout(function(){account();again();},3500);})();}
}
route();
})();
