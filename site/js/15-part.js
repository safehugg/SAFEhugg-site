(function(){var C=window.SAFEHUGG||{},L=C.links||{},D={signup:"https://www.safehugg.com/signup",contact:"https://www.safehugg.com/safehugg-form",shopCart:"https://marketplace.safetyandsecuritysupermart.com/cart",appStore:"https://apps.apple.com/in/app/safehugg/id6759386049",googlePlay:"https://play.google.com/store/apps/details?id=com.safehugg.app",shop:"https://marketplace.safetyandsecuritysupermart.com/",instagram:"https://www.instagram.com/safehugg_",youtube:"https://www.youtube.com/@SAFE_hugg",linkedin:"https://www.linkedin.com/company/safehugg",facebook:"https://www.facebook.com/SAFEhugg",tutorials:"https://youtube.com/playlist?list=PLRFk6qVfW4vc&si=IqeFOhxPpHd2o7y3"};
document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href");for(var k in D){if(h===D[k]){a.setAttribute("data-link",k);if(L[k])a.setAttribute("href",L[k]);}}
 if(a.textContent.trim()==="Log in"&&!a.closest(".auth")){a.setAttribute("href","#login");}});
if(window.name!=="sitedev")window.addEventListener("message",function(e){var u=e.data&&e.data.shOpen;if(typeof u!=="string"||!/^(https:\/\/|mailto:)/.test(u))return;try{if(!e.source||e.source.parent!==window||e.source.name!=="sitedev")return;}catch(_){return;}var a=document.createElement("a");a.href=u;a.rel="noopener";a.style.display="none";document.body.appendChild(a);a.click();a.remove();});
function post(u,d){try{return fetch(u,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});}catch(e){return Promise.reject(e);}}
/* optional TikTok link appears once its address is filled in */
if(L.tiktok){var sc=document.querySelector(".ft-soc>div");if(sc){var t=document.createElement("a");t.href=L.tiktok;t.setAttribute("data-link","tiktok");t.innerHTML="TikTok<i aria-hidden=\"true\"></i>";sc.appendChild(t);}}
/* demo form */
var f=document.querySelector(".ct-f");
if(f){var btn=f.querySelector("button"),note=f.querySelector('[role="status"]');
 var H0=C.hubspot||{};if(H0.tracking&&H0.portalId&&/^https?:$/.test(location.protocol)&&!document.getElementById("hs-script-loader")){var hs=document.createElement("script");hs.id="hs-script-loader";hs.async=true;hs.defer=true;hs.src="https://js"+(H0.region&&H0.region!=="na1"?"-"+H0.region:"")+".hs-scripts.com/"+H0.portalId+".js";document.head.appendChild(hs);}
 /* HubSpot's own embedded form, styled by the site. Falls back to the built-in fields if the script cannot load. */
 (function(){var E=C.hubspot||{};if(!E.embed||!E.portalId||!E.formId||!/^https?:$/.test(location.protocol))return;
  var reg=E.region&&E.region!=="na1"?"-"+E.region:"",box=document.createElement("div");box.id="hs-hugg";
  var done=function(){f.classList.remove("hs-on");f.classList.add("sent");var d=f.querySelector(".ct-done");if(!d){d=document.createElement("div");d.className="ct-done";d.setAttribute("role","status");d.setAttribute("tabindex","-1");d.innerHTML='<span class="ct-ck" aria-hidden="true"></span><h3>You\'re In! We\'re So Glad You\'re Here</h3><p>Thank you for connecting with us! Our team has received your request and is reviewing your information now.</p>';f.appendChild(d);}try{d.scrollIntoView({behavior:"smooth",block:"center"});d.focus({preventScroll:true});}catch(e){}};
  var s=document.createElement("script");s.src="https://js"+reg+".hsforms.net/forms/embed/v2.js";s.async=true;
  s.onload=function(){if(!window.hbspt||!window.hbspt.forms)return;f.appendChild(box);
   window.hbspt.forms.create({portalId:E.portalId,formId:E.formId,region:E.region||"na1",target:"#hs-hugg",css:"",inlineMessage:" ",translations:{en:{submitText:"Schedule my Hugg"}},
    onFormReady:function(){f.classList.add("hs-on");},onFormSubmitted:done});};
  document.head.appendChild(s);})();
 var H=C.hubspot||{},say=function(t,bad){var n=f.querySelector(".ct-st")||note;if(n){n.textContent=t;n.classList.toggle("bad",!!bad);}};
 btn.addEventListener("click",function(){
  var v=function(id){var e=f.querySelector(id);return e?e.value.trim():"";};
  if(H.portalId&&H.formId){
   var fn=v("#c-fn"),ln=v("#c-ln"),em=v("#c-email"),ph=v("#c-ph");
   if(!fn||!ln){say("Enter your first and last name.",1);return;}
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){say("Enter a valid email address.",1);return;}
   if(ph.replace(/\D/g,"").length<10){say("Enter a mobile number with area code.",1);return;}
   var fields=[{name:"firstname",value:fn},{name:"lastname",value:ln},{name:"email",value:em},{name:"mobilephone",value:ph}];
   if(v("#c-iam"))fields.push({name:"i_am",value:v("#c-iam")});
   if(v("#c-org")){fields.push({name:"company",value:v("#c-org")});fields.push({name:"company_size",value:v("#c-size")});}
   var host="https://api"+(H.region&&H.region!=="na1"?"-"+H.region:"")+".hsforms.com";
   btn.disabled=true;say("Sending...");
   var ctx={pageUri:location.href,pageName:"Schedule a Hugg"},ck=document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/);if(ck)ctx.hutk=ck[1];
   fetch(host+"/submissions/v3/integration/submit/"+H.portalId+"/"+H.formId,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fields:fields,context:ctx})})
    .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return {ok:r.ok,j:j};});})
    .then(function(r){btn.disabled=false;
      if(r.ok){say("");f.querySelectorAll("input[type=text],input[type=email],input[type=tel]").forEach(function(i){i.value="";});
        var d=f.querySelector(".ct-done");if(!d){d=document.createElement("div");d.className="ct-done";d.setAttribute("role","status");d.setAttribute("tabindex","-1");d.innerHTML='<span class="ct-ck" aria-hidden="true"></span><h3>You\'re In! We\'re So Glad You\'re Here</h3><p>Thank you for connecting with us! Our team has received your request and is reviewing your information now.</p><button type="button" class="ct-again">Send another request</button>';f.appendChild(d);d.querySelector(".ct-again").addEventListener("click",function(){f.classList.remove("sent");});}
        f.classList.add("sent");try{d.scrollIntoView({behavior:"smooth",block:"center"});d.focus({preventScroll:true});}catch(e){}return;}
      var m=r.j&&r.j.errors&&r.j.errors[0]&&r.j.errors[0].errorType;say(m==="INVALID_EMAIL"||m==="BLOCKED_EMAIL"?"That email address was not accepted. Please use a different one.":"Something went wrong. Please email info@safehugg.com.",1);})
    .catch(function(){btn.disabled=false;say("We could not send your request. Please email info@safehugg.com.",1);});
   return;}
  if(!C.demoEndpoint){if(window.shGo)window.shGo(L.contact||D.contact);return;}
  var d={name:(v("#c-fn")+" "+v("#c-ln")).trim(),email:v("#c-email"),phone:v("#c-ph"),organization:v("#c-org"),teamSize:v("#c-size"),role:v("#c-iam"),source:"website-demo"};
  say("Sending...");post(C.demoEndpoint,d).then(function(r){say(r&&r.ok?"You're In! We're So Glad You're Here. Thank you for connecting with us! Our team has received your request and is reviewing your information now.":"Something went wrong. Please email info@safehugg.com.",!(r&&r.ok));}).catch(function(){say("Something went wrong. Please email info@safehugg.com.",1);});});}
/* join flow */
["jm-pr1","jm-pr2"].forEach(function(id){var e=document.getElementById(id);if(e&&C.planPrice)e.textContent=C.planPrice;});
var pay=document.getElementById("jm-pay");
if(pay){if(C.checkoutUrl)pay.setAttribute("href",C.checkoutUrl);pay.addEventListener("click",function(){var r=document.querySelector('input[name="jm-plan"]:checked');if(C.joinEndpoint)post(C.joinEndpoint,{plan:r?r.value:"",source:"website-join"}).catch(function(){});});}
})();
