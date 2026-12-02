(function(){
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
/* ---------- headline word reveal ---------- */
if(!RM&&"IntersectionObserver" in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("wi");io.unobserve(e.target);}});},{threshold:.3});
 $$("[data-view]>section:not(.hero) h2").forEach(function(h){if(h.children.length||h.closest(".faq,.qa,.jm,.rd,.ct-f"))return;var ws=h.textContent.trim().split(/\s+/);if(ws.length<2||ws.length>16)return;
  h.setAttribute("aria-label",h.textContent.trim());h.textContent="";ws.forEach(function(w,i){var o=document.createElement("span");o.className="hw";o.setAttribute("aria-hidden","true");var n=document.createElement("span");n.style.setProperty("--i",i);n.textContent=w;o.appendChild(n);h.appendChild(o);if(i<ws.length-1)h.appendChild(document.createTextNode(" "));});io.observe(h);});
 /* safety net: never leave a headline hidden */
 var chk=function(){$$("h2:not(.wi)").forEach(function(h){if(!h.querySelector(".hw"))return;var r=h.getBoundingClientRect();if(r.height&&r.top<innerHeight*.95&&r.bottom>0)h.classList.add("wi");});};setInterval(chk,220);window.addEventListener("scroll",chk,{passive:true});
}
/* ---------- page-change sweep ---------- */
var sw=document.getElementById("sh-swp");
window.addEventListener("hashchange",function(){if(!sw)return;sw.classList.remove("go");void sw.offsetWidth;sw.classList.add("go");$$("[data-view]:not([hidden]) h2").forEach(function(h){if(h.querySelector(".hw")){h.classList.remove("wi");if(io)io.observe(h);}});});
/* ---------- desktop card tilt ---------- */
if(!RM&&window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 $$(".rc,.kc,.bp,.pc,.kd").forEach(function(c){c.classList.add("tlt");
  c.addEventListener("mousemove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) translateY(-6px) rotateX("+(-y*5).toFixed(2)+"deg) rotateY("+(x*6).toFixed(2)+"deg)";});
  c.addEventListener("mouseleave",function(){c.style.transform="";});});
}
/* ---------- Ask Hugg: answers come only from this list. Swap in a live model by setting window.SAFEHUGG.assistantEndpoint ---------- */
var KB=[
{k:["emergency","911","danger","hurt","suicid","kill","overdose","dying","crisis"],a:"If you or someone else is in danger, call 911 now. In the US you can also call or text 988 to reach the Suicide & Crisis Lifeline. I can only answer questions about SAFEhugg.",b:[]},
{k:["price","cost","how much","pricing","fee","month","pay","afford","$"],a:"The Individual / Family plan is $39.95 a month. One membership covers you and up to four family members. There are no co-pays and you do not need insurance.",b:[["Join now","join"],["For a team","#contact"]]},
{k:["include","what do i get","do i get","39.95","membership","offer","what is safehugg","what's safehugg","overview","benefit"],a:"One membership gives you virtual doctors 24/7, virtual counseling, access to 5,000+ prescriptions at 70,000+ pharmacies, and SAFE360 personal safety: alerts, live location sharing and geofencing.",b:[["Telehealth","#telehealth"],["SAFE360","#safe-360"],["Join now","join"]]},
{k:["doctor","telehealth","sick","medical","physician","visit","2 a.m","night"],a:"You can reach a licensed U.S. physician by phone or video at any hour, with no appointment and no co-pay. Doctors can write prescriptions and refills.",b:[["See Telehealth","#telehealth"],["Join now","join"]]},
{k:["counsel","therap","mental","anxiety","stress","talk to someone","depress"],a:"Members can talk with licensed counselors at any hour, with no appointment and no co-pay. Counseling is included for every family member on the plan.",b:[["See Telehealth","#telehealth"],["Read: Counselors","post:feature-counselor"]]},
{k:["prescription","pharmac","medication","medicine","rx","refill","drug"],a:"Members get access to 5,000+ prescriptions at no extra cost when prescribed through a SAFEhugg physician, at 70,000+ pharmacies, with counter pickup or mail order.",b:[["See Telehealth","#telehealth"]]},
{k:["insurance","copay","co-pay","deductible"],a:"No insurance is required, and there are no co-pays or deductibles on included benefits.",b:[["Join now","join"]]},
{k:["family","kids","child","spouse","parent","how many people","cover my"],a:"One membership covers the primary member and up to four additional family members at no extra cost.",b:[["Join now","join"]]},
{k:["alert","safe 360","safety","button","sos","panic","help now","huggy"],a:"Press and hold the alert button for two seconds, or use your safe word. SAFEhugg notifies your four Buddies, your Guardians and a dispatch center, and shares your live location and video.",b:[["See SAFE360","#safe-360"],["Read: Emergency Alert","post:emergency-alert-huggy-button-and-buddy-4-support-button"]]},
{k:["location","gps","track","where","trip","arrive","places"],a:"SAFE360 can share your live location with people you choose, tell them when you arrive or leave a Place, and follow a single Trip from start to finish.",b:[["See SAFE360","#safe-360"],["Read: Places","post:places-live-location-sharing"]]},
{k:["geofenc","zone","boundary","perimeter"],a:"Geofencing sets a boundary around a place and sends an alert when someone enters or leaves. For organizations, Zones turn a property into its own safety network.",b:[["See SAFE360","#safe-360"],["Read: Zones","post:feature-spotlight-zones"]]},
{k:["buddy","buddies","guardian","contacts"],a:"Guardians are the trusted people you invite. From them you choose up to four Buddies, who get live video, your location and the ability to escalate during an alert.",b:[["Read: Guardians & Buddies","post:safehugg-feature-spotlight-series-guardians"]]},
{k:["business","team","employee","company","my company","offer this","organization","employer","staff","demo","enterprise"],a:"SAFEhugg has a Business plan for teams and organizations. The quickest route is a short demo built around your people.",b:[["Schedule a Hugg","#contact"],["Rewards","#managerhuggs"]]},
{k:["calculator","save","saving","compare","worth it"],a:"There is a calculator on the Telehealth page. Set what you spend on visits, counseling and prescriptions in a month and compare it with $39.95.",b:[["Open the calculator","#telehealth"]]},
{k:["try the alert","demo the alert","test alert","see the alert"],a:"You can try the alert on the home page. Press and hold the button and watch what would happen. Nothing is sent.",b:[["Try the alert","#home"]]},
{k:["partner","association","reseller","worksource"],a:"Associations and networks can offer SAFEhugg to their members on a page of their own. StoreLocal, WorkSource and SBOA already do.",b:[["See partner pages","#partners"],["Become a partner","#contact"]]},
{k:["manager","managerhugg","reward","storage","storelocal","sboa"],a:"Rewards has resources for people who look after a team, plus a rewards program for sharing SAFEhugg.",b:[["Open Rewards","#managerhuggs"]]},
{k:["sign up","signup","join","start","register","get started","enroll","account"],a:"Pick a plan and you will finish on SAFEhugg's secure sign-up, where you verify your mobile number. Then download the app.",b:[["Join now","join"]]},
{k:["app","download","iphone","android","ios","app store","google play","install"],a:"SAFEhugg is on the App Store and Google Play. The download buttons are at the bottom of every page.",b:[["Watch app tutorials","url:https://youtube.com/playlist?list=PLRFk6qVfW4vc&si=IqeFOhxPpHd2o7y3"]]},
{k:["tutorial","how do i use","how to use","video","learn","guide"],a:"There is a full playlist of in-app tutorials, and the blog has a feature spotlight for each tool.",b:[["Watch tutorials","url:https://youtube.com/playlist?list=PLRFk6qVfW4vc&si=IqeFOhxPpHd2o7y3"],["Open the blog","#blog"]]},
{k:["shop","store","marketplace","supermart","product","buy","pepper","alarm"],a:"The Supermart carries personal safety products such as alarms and pepper spray. You can browse by category here and check out on the Supermart store.",b:[["Open the shop","#marketplace"]]},
{k:["login","log in","sign in","password"],a:"Members log in with their email or mobile number.",b:[["Log in","url:https://www.safehugg.com/login"]]},
{k:["contact","human","person","email","support","call","phone","talk to"],a:"You can reach the team at info@safehugg.com, or request a demo and someone will follow up.",b:[["Schedule a Hugg","#contact"],["Email the team","url:mailto:info@safehugg.com"]]},
{k:["blog","article","news","read"],a:"The blog has feature spotlights, partner news and notes for managers.",b:[["Open the blog","#blog"]]}
];
var QUICK=["What's included?","How much is it?","How do alerts work?","Is it for my team?","Talk to a person"];
var FALL={a:"I can help with plans and pricing, doctors, counseling, prescriptions, SAFE360 and joining. Try one of these, or reach the team directly.",b:[["What's included?","ask:What's included?"],["How much is it?","ask:How much is it?"],["Schedule a Hugg","#contact"]]};
var btn=document.getElementById("hg-b"),pan=document.getElementById("hg"),list=document.getElementById("hg-l"),form=document.getElementById("hg-f"),inp=document.getElementById("hg-i"),qk=document.getElementById("hg-q"),started=false;
if(btn&&pan){
 function find(q){q=" "+q.toLowerCase()+" ";var best=null,bs=0;KB.forEach(function(e,i){var s=0;e.k.forEach(function(k){if(q.indexOf(k)>-1)s+=k.length;});if(i===0&&s>0)s+=100;if(s>bs){bs=s;best=e;}});return best||FALL;}
 function act(v){if(v==="join"){close();if(window.shJoin)window.shJoin();}
  else if(v.charAt(0)==="#"){close();location.hash=v;}
  else if(v.indexOf("post:")===0){close();var s=v.slice(5);location.hash="#blog";setTimeout(function(){var a=document.querySelector('.bp[data-post="'+s+'"]');if(a)a.click();},140);}
  else if(v.indexOf("url:")===0){if(window.shGo)window.shGo(v.slice(4));}
  else if(v.indexOf("ask:")===0){ask(v.slice(4));}}
 function add(cls,text,bs){var m=document.createElement("div");m.className=cls;m.textContent=text;if(bs&&bs.length){var a=document.createElement("div");a.className="hg-a";bs.forEach(function(b){var x=document.createElement("button");x.type="button";x.textContent=b[0];x.addEventListener("click",function(){act(b[1]);});a.appendChild(x);});m.appendChild(a);}list.appendChild(m);list.scrollTop=list.scrollHeight;return m;}
 function reply(e){var t=document.createElement("div");t.className="hg-ty";t.innerHTML="<i></i><i></i><i></i>";list.appendChild(t);list.scrollTop=list.scrollHeight;setTimeout(function(){t.remove();add("hg-m1",e.a,e.b);},RM?0:650);}
 function ask(q){q=(q||"").trim();if(!q)return;add("hg-m2",q);var C=window.SAFEHUGG||{};
  if(C.assistantEndpoint){var t=document.createElement("div");t.className="hg-ty";t.innerHTML="<i></i><i></i><i></i>";list.appendChild(t);
   fetch(C.assistantEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,page:location.hash})}).then(function(r){return r.json();}).then(function(d){t.remove();add("hg-m1",String(d.answer||FALL.a),[]);}).catch(function(){t.remove();reply(find(q));});}
  else reply(find(q));}
 function open(){pan.hidden=false;btn.setAttribute("aria-expanded","true");hideTz();if(!started){started=true;
   var w=add("hg-m1","Hi, I'm Hugg, SAFEhugg's guide. Here is what I can do:",[]);var ul=document.createElement("ul");ul.className="hg-can";["Explain what a membership includes and what it costs","Walk you through doctors, counseling and prescriptions","Show how alerts, location sharing and geofencing work","Start your membership or book a demo for your team"].forEach(function(t){var li=document.createElement("li");li.textContent=t;ul.appendChild(li);});w.appendChild(ul);
   var t=document.createElement("div");t.className="hg-try";var h=document.createElement("p");h.textContent="Try asking";t.appendChild(h);
   ["What do I get for $39.95?","Can I talk to a doctor at 2 a.m.?","How does the alert button work?","Does it cover my family?","Can my company offer this?"].forEach(function(q){var b=document.createElement("button");b.type="button";b.textContent=q;b.addEventListener("click",function(){ask(q);});t.appendChild(b);});list.appendChild(t);
   QUICK.forEach(function(q){var b=document.createElement("button");b.type="button";b.textContent=q;b.addEventListener("click",function(){ask(q);});qk.appendChild(b);});}
  if(window.matchMedia&&matchMedia("(min-width:901px)").matches)try{inp.focus();}catch(_){}}
 var tz=document.getElementById("hg-tz"),tzDone=false;
 function hideTz(){tzDone=true;if(tz)tz.hidden=true;}
 if(tz){var tzShow=function(){if(tzDone||!pan.hidden||window.scrollY<innerHeight*.8)return;tzDone=true;tz.hidden=false;window.removeEventListener("scroll",tzShow);setTimeout(function(){tz.hidden=true;},9000);};window.addEventListener("scroll",tzShow,{passive:true});tz.querySelector(".hg-tx").addEventListener("click",hideTz);tz.querySelector(".hg-tb").addEventListener("click",open);}
 document.addEventListener("click",function(e){var h=e.target.closest&&e.target.closest("[data-hugg]");if(h){e.preventDefault();open();}});
 function close(){pan.hidden=true;btn.setAttribute("aria-expanded","false");}
 btn.addEventListener("click",function(){pan.hidden?open():close();});
 pan.querySelector(".hg-x").addEventListener("click",function(){close();try{btn.focus();}catch(_){}});
 form.addEventListener("submit",function(e){e.preventDefault();var v=inp.value;inp.value="";ask(v);});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pan.hidden)close();});
}
})();
