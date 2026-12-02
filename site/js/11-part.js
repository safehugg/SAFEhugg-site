(function(){
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function fill(i){var a=+i.min||0,b=+i.max||100;i.style.setProperty("--f",((+i.value-a)/(b-a)*100)+"%");}
/* ---------- alert demo ---------- */
var ab=document.getElementById("ad-b"),al=document.getElementById("ad-l"),as=document.getElementById("ad-s"),ar=document.getElementById("ad-r");
if(ab&&al){var t=null,ts=[],sent=false;
 function fire(){sent=true;ab.classList.remove("hold");ab.classList.add("sent");ab.querySelector("span").lastChild.textContent="Sent";as.textContent="Alert sent. This is a demo.";
  $$("li",al).forEach(function(li,i){ts.push(setTimeout(function(){li.classList.add("on");if(i===4&&ar)ar.hidden=false;},350+i*650));});}
 function down(e){if(sent)return;if(e&&e.preventDefault)e.preventDefault();ab.classList.add("hold");as.textContent="Keep holding...";clearTimeout(t);t=setTimeout(fire,2000);}
 function up(){if(sent)return;clearTimeout(t);if(ab.classList.contains("hold")){ab.classList.remove("hold");as.textContent="Hold for two seconds";}}
 function reset(){sent=false;ts.forEach(clearTimeout);ts=[];clearTimeout(t);ab.classList.remove("sent","hold");ab.querySelector("span").lastChild.textContent="Hold";as.textContent="Hold for two seconds";$$("li",al).forEach(function(li){li.classList.remove("on");});if(ar)ar.hidden=true;}
 ab.addEventListener("pointerdown",down);["pointerup","pointerleave","pointercancel"].forEach(function(ev){ab.addEventListener(ev,up);});
 ab.addEventListener("contextmenu",function(e){e.preventDefault();});
 ab.addEventListener("keydown",function(e){if((e.key===" "||e.key==="Enter")&&!e.repeat)down(e);});ab.addEventListener("keyup",function(e){if(e.key===" "||e.key==="Enter")up();});
 if(ar)ar.addEventListener("click",reset);window.addEventListener("hashchange",reset);
}
/* ---------- savings calculator ---------- */
var ins=$$("[data-calc]"),PRICE=39.95;
if(ins.length){var now=document.getElementById("cc-now"),d=document.getElementById("cc-d");
 function calc(){var s=0;ins.forEach(function(i){s+=+i.value;fill(i);i.parentNode.querySelector("output").textContent="$"+i.value;});now.textContent="$"+s;var df=s-PRICE;
  d.textContent=s===0?"Move the sliders to see your month.":df>0?"That is $"+df.toFixed(2)+" a month back, or $"+Math.round(df*12).toLocaleString("en-US")+" a year.":"At these amounts SAFEhugg would cost $"+(-df).toFixed(2)+" a month more than you spend now.";}
 ins.forEach(function(i){i.addEventListener("input",calc);});calc();}
/* ---------- partner tabs ---------- */
$$("[data-pt]").forEach(function(b){b.addEventListener("click",function(){var k=b.getAttribute("data-pt");$$("[data-pt]").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on?"true":"false");});$$("[data-pp]").forEach(function(p){p.hidden=p.getAttribute("data-pp")!==k;});});});
/* ---------- team quote builder ---------- */
var qr=document.getElementById("qb-r");
if(qr){var qn=document.getElementById("qb-n"),qo=document.getElementById("qb-o"),sz=document.getElementById("c-size");
 function q(){var n=+qr.value,C=window.SAFEHUGG||{},p=+C.teamPrice||0;fill(qr);qn.textContent=n>=1000?"1,000+":n;
  qo.textContent=n+" memberships cover up to "+(n*5).toLocaleString("en-US")+" people, family included. "+(p?"About $"+(n*p).toLocaleString("en-US",{maximumFractionDigits:0})+" a month at $"+p.toFixed(2)+" each.":"Pricing is confirmed on your demo.");
  if(sz)sz.selectedIndex=n<=50?0:n<=250?1:n<1000?2:3;}
 qr.addEventListener("input",q);q();}
})();
