(function(){
var sec=document.querySelector('[data-view="home"] .app');if(!sec)return;
var pin=sec.querySelector('.apx-pin'),ph=sec.querySelector('.apx-ph'),A=sec.querySelector('.apx-a'),B=sec.querySelector('.apx-b');
if(!pin||!ph||matchMedia('(prefers-reduced-motion:reduce)').matches||!CSS.supports('position','sticky')||!CSS.supports('overflow','clip'))return;
sec.classList.add('apx-live');
function cl(x){return x<0?0:x>1?1:x}
function kf(p,k){if(p<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++){if(p<=k[i][0]){var t=(p-k[i-1][0])/(k[i][0]-k[i-1][0]);t=t*t*(3-2*t);return k[i-1][1]+(k[i][1]-k[i-1][1])*t}}return k[k.length-1][1]}
var RY=[[0,-20],[.3,-10],[.4,0],[.62,0],[.76,13],[1,17]],RZ=[[0,-5],[.34,-2],[.42,0],[.64,0],[.78,3],[1,4]],
Z=[[.34,1],[.47,1.9],[.63,1.9],[.76,1.62],[1,1.62]],OY=[[.34,40],[.63,40],[.76,69],[1,69]],BO=[[.07,0],[.13,1],[.3,1],[.37,0]],SC=[[0,1],[.4,1],[.47,1.06],[.62,1.06],[.72,1],[1,1]];
var tick=false,last='';
function size(){sec.style.setProperty('--pw',ph.offsetWidth+'px');var hd=document.querySelector('header');if(hd){var hb=hd.getBoundingClientRect().bottom;if(hb>20&&hb<220)sec.style.setProperty('--hb',Math.round(hb)+'px');pin.style.setProperty('padding-top',Math.round(hb+(innerHeight<620?10:20))+'px','important');pin.style.setProperty('padding-bottom',(innerHeight<620?14:24)+'px','important')}}
function frame(){tick=false;if(!sec.offsetParent)return;var r=sec.getBoundingClientRect(),vh=innerHeight;if(r.bottom<-200||r.top>vh+200)return;
  var p=cl(-r.top/(r.height-vh)),e=cl((vh-r.top)/(vh*.9));e=1-Math.pow(1-e,3);
  ph.style.transform='translateY('+((1-e)*90).toFixed(1)+'px) rotateX('+((1-e)*42).toFixed(2)+'deg) rotateY('+kf(p,RY).toFixed(2)+'deg) rotateZ('+kf(p,RZ).toFixed(2)+'deg) scale('+((.8+.2*e)*kf(p,SC)).toFixed(3)+')';
  A.style.transformOrigin='50% '+kf(p,OY).toFixed(1)+'%';A.style.transform='scale('+kf(p,Z).toFixed(3)+')';
  B.style.opacity=kf(p,BO).toFixed(3);
  var s=p<.07?'i':p<.36?'0':p<.66?'1':'2';if(s!==last){last=s;sec.setAttribute('data-s',s)}}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',function(){size();req()});addEventListener('hashchange',function(){setTimeout(function(){size();req()},80)});
size();sec.setAttribute('data-s','i');req();setTimeout(function(){size();req()},600);setTimeout(function(){size();req()},2500);
})();
