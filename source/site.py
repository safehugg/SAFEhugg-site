import re
src=open('/home/claude/sh/gen.py').read()
src=src[:src.index("which=sys.argv[1]")]
ns={}
exec(src,ns)
bod={}
ns['page']=lambda f,t,a,b,h: bod.__setitem__(f,b)
ns['home']();ns['tele']();ns['s360']();ns['contact']()
bod['Contact.dc.html']=open('contact.html').read()
exec(open('pages_build.py').read())
views=[("home","Main.dc.html"),("telehealth","Telehealth.dc.html"),("safe-360","Safe360.dc.html"),("managerhuggs","Manager"),("marketplace","Market"),("blog","Blog"),("contact","Contact.dc.html"),("partners","Partners"),("redesign","Redesign"),("join","Join"),("signup","Signup"),("login","Login"),("account","Account")]
main="".join(f'<div data-view="{v}"{"" if v=="home" else " hidden"}>{bod[f]}</div>' for v,f in views)
html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SafeHugg Website Preview</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&display=swap">
<style>
html{{scroll-behavior:smooth}}
body{{margin:0;-webkit-font-smoothing:antialiased}}
a{{color:{ns['GREEN']}}}a:hover{{color:{ns['INK']}}}
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible{{outline:3px solid {ns['ORANGE']};outline-offset:2px}}
[hidden]{{display:none!important}}
img{{max-width:100%}}
.sh-menu-btn{{display:none;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid {ns['INK']};background:transparent;color:{ns['INK']};font:inherit;font-size:15px;font-weight:600;cursor:pointer}}
@media (max-width:900px){{.sh-menu-btn{{display:inline-flex}}header nav.sh-nav,header .sh-actions{{display:none!important;flex-basis:100%}}header.open nav.sh-nav{{display:flex!important;flex-direction:column}}header.open .sh-actions{{display:flex!important;padding-bottom:8px}}}}
</style>
</head>
<body>
<div style="background: {ns['GROUND']}; color: {ns['INK']}; font-family: Inter, system-ui, sans-serif; min-height: 100vh">
{ns['header']('')}
<main>
{main}
{ns['cta']()}
</main>
{ns['footer']()}
</div>
<script>
(function(){{
var names=["home","telehealth","safe-360","managerhuggs","marketplace","blog","contact","partners","redesign","join","signup","login","account"];
function show(){{
var h=(location.hash||"#home").slice(1); if(names.indexOf(h)<0) h="home";
document.querySelectorAll("[data-view]").forEach(function(v){{v.hidden=v.getAttribute("data-view")!==h;}});
document.querySelectorAll('nav[aria-label="Main"] a').forEach(function(a){{var on=a.getAttribute("href")==="#"+h;a.style.color=on?"{ns['INK']}":"{ns['MUTED']}";a.style.fontWeight=on?"600":"500";if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");}});
window.scrollTo(0,0);
}}
var hd=document.querySelector("header"),mb=document.querySelector(".sh-menu-btn");
mb.addEventListener("click",function(){{var o=hd.classList.toggle("open");mb.setAttribute("aria-expanded",o?"true":"false");mb.textContent=o?"Close":"Menu";}});
window.addEventListener("hashchange",function(){{hd.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent="Menu";show();}});show();
var f=document.querySelector("form");
if(f){{var note=document.createElement("p");note.setAttribute("role","status");note.style.cssText="margin:0;font-size:14px;color:{ns['MUTED']}";f.appendChild(note);
f.addEventListener("submit",function(e){{e.preventDefault();}});
f.querySelector("button").addEventListener("click",function(){{note.textContent="Opening SafeHugg's secure contact form.";}});}}
}})();
</script>
</body>
</html>
'''
for a,b in [("Main.dc.html","#home"),("Telehealth.dc.html","#telehealth"),("Safe360.dc.html","#safe-360"),("Contact.dc.html","#contact"),
("/_blob/8eced7a893d591c2e3a05071204db4ae","assets/logo.png"),("/_blob/9c3bf6766d5d0270756512649e3f4a15","assets/logo-white.png"),("/_blob/4a363d227bd7287f058b542cc91f4ca5","assets/phone.jpg"),("/_blob/ea0b0724c2fc14b1bb00a5f233511741","assets/girl.jpg"),("/_blob/28a03cf79f248e8d4d423227dad6c7dc","assets/doctor.jpg"),("/_blob/3062b52e3eaedebbb9f8e707654554a4","assets/counsel.jpg"),("/_blob/10188284cd7833efcc9dadb6ee75610a","assets/rx.jpg"),("/_blob/9b3c48942f6496c5b28fec1909ff5477","assets/map.jpg"),("/_blob/f85f018c08088327ed87fa432bee8555","assets/devices.jpg"),("/_blob/9f5781a11001640b8f7c5804c2a587cd","assets/products.jpg")]:
    html=html.replace(a,b)
html=html.replace('<nav aria-label="Main" style=','<button type="button" class="sh-hj" data-join>Join</button><button type="button" class="sh-menu-btn" aria-expanded="false" aria-controls="sh-nav">Menu</button><nav id="sh-nav" class="sh-nav" aria-label="Main" style=',1)
html=html.replace('<div style="display: flex; align-items: center; gap: 12px">\n<a href="https://safehugg.com" style="font-size: 15px; font-weight: 600;','<div class="sh-actions" style="display: flex; align-items: center; gap: 12px">\n<a href="https://safehugg.com" style="font-size: 15px; font-weight: 600;',1)
assert 'sh-actions"' in html and 'sh-menu-btn" aria' in html
assert "_blob" not in html and ".dc.html" not in html
a=html.index('<div data-view="home">')+len('<div data-view="home">'); b=html.index('</section>',a)+10
old=html[a:b]; btns=re.findall(r'<a href="[^"]*" style="display: inline-flex;[^>]*>[^<]*</a>',old)[:2]; assert len(btns)==2
html=html[:a]+open('hero.html').read().replace('BTN1',btns[0]).replace('BTN2',btns[1]).replace('PHONE',open('phone.html').read())+html[b:]
html=html.replace('MAPCOMP','<img src="assets/map.jpg" alt="x">')
_n=[0]
def _mp(m):
    _n[0]+=1; return open('map.html').read().replace('__N__',str(_n[0]))
html=re.sub(r'<img src="assets/map.jpg"[^>]*>',_mp,html); assert _n[0]==3,_n
for _txt,_file in [('Care without the waiting room.','tele2.html'),('Someone to talk to, at any hour.','mental2.html')]:
    _k=html.index(_txt); _a=html.rfind('<section',0,_k); _b=html.index('</section>',_k)+10
    html=html[:_a]+(open('reels.html').read() if _file=='mental2.html' else '')+open(_file).read()+html[_b:]
_k=html.index('Safety you can hold.'); _a=html.rfind('<section',0,_k); _b=html.index('</section>',_k)+10
html=html[:_a]+open('faq.html').read()+html[_b:]
_fa=html.index('<footer'); _fb=html.index('</footer>')+9
html=html[:_fa]+open('footer2.html').read()+html[_fb:]
a2=html.index('<section style="border-block: 1px solid'); b2=html.index('</section>',a2)+10
html=html[:a2]+open('strip.html').read()+open('film.html').read()+html[b2:]
html=html.replace('style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px"','class="snap" tabindex="0" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px"')
html=html.replace('style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px"','class="snap" tabindex="0" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px"')
html=html.replace('</style>\n</head>',open('phone.css').read()+open('fx.css').read()+open('polish.css').read()+open('funnel.css').read()+open('refine.css').read()+open('hero2.css').read()+open('sections.css').read()+open('pass3.css').read()+open('pass4.css').read()+open('pass5.css').read()+open('pages.css').read()+open('pass6.css').read()+open('pass7.css').read()+open('pass8.css').read()+open('pass9.css').read()+open('pass10.css').read()+open('pass12.css').read()+open('pass13.css').read()+'</style>\n</head>',1); assert '.ph-wrap{' in html
html=html.replace('window.scrollTo(0,0);\n}}'.replace('}}','}'),'window.scrollTo(0,0);\n}')
html=html.replace('(function(){\nvar names=','(function(){\ntry{history.scrollRestoration="manual";}catch(e){}\nwindow.addEventListener("load",function(){window.scrollTo(0,0);});\nif((location.hash||"#home")==="#home"&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches))document.documentElement.style.setProperty("--phd","1.8s");\nvar names=',1); assert 'scrollRestoration' in html
_h=html.index('</section>',html.index('class="hero'))
html=html[:_h]+html[_h:].replace('<img src="assets/','<img loading="lazy" decoding="async" src="assets/')
html=html.replace('<link rel="stylesheet" href="https://fonts.googleapis.com','<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com',1)
_lg='<img src="assets/logo.png" alt="SafeHugg home" style="display: block; height: 32px; width: auto">'
assert _lg in html
html=html.replace(_lg,'<img class="lc" src="assets/logo.png" alt="SafeHugg home" style="display: block; height: 32px; width: auto"><img class="lw" src="assets/logo-white.png" alt="SafeHugg home" style="height: 32px; width: auto">',1)
html=html.replace('href="https://safehugg.com/huggyourmanager"','href="#managerhuggs"').replace('href="https://www2.safehugg.com/blog"','href="#blog"').replace('href="https://marketplace.safetyandsecuritysupermart.com"','href="#marketplace"')
html=html.replace('</body>',open('intro.html').read()+open('funnel.html').read()+open('pass6_markup.html').read()+open('pass7_markup.html').read()+open('pre.html').read()+open('refine.html').read()+open('fx.html').read()+open('shop_js.html').read()+open('reel.html').read()+open('pages_js.html').read()+open('pass6.html').read()+open('pass7.html').read()+open('pass8.html').read()+open('pass9.html').read()+open('pass11.html').read()+open('config.html').read()+open('devswitch.html').read()+'</body>')
_g='Live video and location sharing, geofenced protection, broadcast alerts and a community-powered emergency response, with every incident documented.</p>'
assert _g in html
html=html.replace(_g,_g+'<ul class="gch"><li>Real-time alerts</li><li>GPS sharing</li><li>Geofencing</li></ul>',1)
html=html.replace('#0B121C','#101820')
html=html.replace('Your health and your safety, in one app.','Health, mental wellness, and personal safety, wrapped in a Hugg!')
html=html.replace('See a doctor, talk to a counselor and keep the people you care about connected in urgent moments.','SAFEhugg combines telehealth, virtual counseling, and safety into one easy-to-use solution for individuals, teams, and organizations, providing support anytime, anywhere.')
html=html.replace('Care without the waiting room.','Virtual healthcare designed for real people.')
html=html.replace('The right people, connected in urgent moments.','A smarter way to stay safe ~ together.')
html=html.replace('Live video and location sharing, geofenced protection, broadcast alerts and a community-powered emergency response, with every incident documented.','SAFE 360 huggs you with powerful tools designed to respond instantly and keep the right people connected ~ when it matters most.')
import re as _re2
html=_re2.sub(r'(?<![/@\w.=-])SafeHugg(?![\w.]*\.(?:com|app|png|jpg))','SAFEhugg',html)
html=html.replace('Safe 360','SAFE 360')
_a=html.index('<section class="app">'); _b=html.index('</section>',_a)+10; _app=html[_a:_b]; html=html[:_a]+html[_b:]
_f=html.index('<section class="film'); html=html[:_f]+_app+html[_f:]
_m=html.index('<section class="sup">'); html=html[:_m]+HOMEAD+html[_m:]
import re as _re4
_k=html.index('Emergency activation'); _s0=html.rfind('<section',0,_k); _e=html.index('</section>',_k)+10; assert html[_s0:_e].count('<section')==1 and 'See SAFE 360' in html[_s0:_e]; html=html[:_s0]+html[_e:]

html=html.replace('<li>GPS sharing</li>','<li>Live video alerts</li>').replace('<li>Real-time alerts</li><li>Live video alerts</li><li>Geofencing</li>','<li>Live video alerts</li><li>Real-time alerts</li><li>Safe arrival alerts</li>')
html=html.replace('ManagerHuggs','Rewards')
html=html.replace('Request a demo','Schedule a Hugg').replace('Get a demo','Schedule a Hugg')
_a=html.index('<section class="m2">'); _b=html.index('</section>',_a)+10; _m2=html[_a:_b]; assert _m2.count('<section')==1; html=html[:_a]+html[_b:]
import re as _re5
_r=_re5.search(r'<section class="rls[ "]',html).start(); html=html[:_r]+_m2+html[_r:]
_fa=html.rfind('<footer'); _fm=_re5.search(r'<a[^>]*href="#partners"[^>]*>.*?</a>',html[_fa:],_re5.S)
if _fm: html=html[:_fa+_fm.end()]+'<a href="https://cms.safehugg.com/safe4r-reseller/profile">Partner sign in</a>'+html[_fa+_fm.end():]
_k='<button type="button" class="sh-hj" data-join>'; assert html.count(_k)==1
html=html.replace(_k,'<a class="sh-hl" href="#login">Log in</a>'+_k)
_m=html.index('<section class="strip'); html=html[:_m]+'<section class="mbar" aria-label="Member login"><div class="mbar-in"><p><b>Already a member?</b><span>Log in to see your plan and manage billing.</span></p><a class="mbar-b" href="#login">Log in</a></div></section>'+html[_m:]
# pass 22: client feedback
_h='Care and safety, ready when you are.'; assert html.count(_h)==1; _i=html.index(_h)
html=html.replace(_h,'Get SAFEhugg today.')
_p='Download the app, or ask for a demo for your team or organization.'; assert _p in html
html=html.replace(_p,'Join on the website in about two minutes, then download the app.')
_a=html.index('<a href="https://apps.apple.com',_i); _g=html.index('<a href="https://play.google.com',_a); _ge=html.index('</a>',_g)+4
html=html[:_a]+'<button type="button" class="cta-join" data-join>Join now</button><a class="stb" href="https://apps.apple.com/in/app/safehugg/id6759386049" aria-label="Download on the App Store"><small>Download on the</small><b>App Store</b></a><a class="stb" href="https://play.google.com/store/apps/details?id=com.safehugg.app" aria-label="Get it on Google Play"><small>Get it on</small><b>Google Play</b></a>'+html[_ge:]
_f=html.index('<div class="ft-apps">'); _fe=html.index('</div>',_f)+6; html=html[:_f]+html[_fe:]
_fl=html.index('<a href="#home" data-faq>FAQ') if '<a href="#home" data-faq>FAQ' in html else -1
for _a,_b in [('<a href="https://safehugg.com">FAQ','<a href="#home" data-faq>FAQ'),('<a href="https://safehugg.com">Privacy Policy','<a href="https://www.safehugg.com/privacy-policy">Privacy Policy'),('<a href="https://safehugg.com">Terms of Use','<a href="https://www.safehugg.com/terms-conditions">Terms of Use')]:
    assert _a in html, _a
    html=html.replace(_a,_b)
html=html.replace('</body>',open('pass13.html').read()+open('auth.html').read()+'</body>',1)
html=html.replace('SAFE 360','SAFE360')
html=html.replace('<a href="#blog">Blog</a></div>','<a href="#blog">Blog</a><a href="https://www2.safehugg.com/blog">Subscribe to the blog</a></div>',1)
# pass 23: brand spec (Glenda). Backgrounds use the exact brand blue, black is #101820.
import re as _re
_BLUES=('#1D5FD6','#143A85','#0E2A66','#173A7A','#123A8C','#5B9BFF','#4C92FF','#4C7DFF','#1E57C8','#2466E0')
def _bgfix(decl):
    for c in _BLUES: decl=_re.sub(c,'#2F7CF7',decl,flags=_re.I)
    return decl
def _rule(m):
    sel,body=m.group(1),m.group(2)
    if ':hover' in sel or ':active' in sel: return m.group(0)
    body=_re.sub(r'(background(?:-image|-color)?\s*:\s*)([^;}]+)',lambda d:d.group(1)+_bgfix(d.group(2)),body)
    return sel+'{'+body+'}'
html=_re.sub(r'([^{}]+)\{([^{}]*)\}',_rule,html) if False else html
def _styleblock(m): return m.group(1)+_re.sub(r'([^{}]+)\{([^{}]*)\}',_rule,m.group(2))+m.group(3)
html=_re.sub(r'(<style[^>]*>)(.*?)(</style>)',_styleblock,html,flags=_re.S)
html=_re.sub(r'(style="[^"]*?background(?:-image|-color)?\s*:\s*)([^;"]+)',lambda d:d.group(1)+_bgfix(d.group(2)),html)
html=html.replace('#020000','#101820')
html=html.replace('linear-gradient(155deg,#101820 0%,#101D33 52%,#2F7CF7 130%)','#2F7CF7')
html=_re.sub(r'(\.pg[^{}]{0,80}:after\{)([^{}]{0,600})\}',lambda m:m.group(1)+m.group(2).replace('rgba(16,24,32','rgba(47,124,247')+'}',html) # pgfade
for _t in ('29,95,214','23,82,196','10,32,84','11,18,28','9,14,22'):
    html=_re.sub(r'rgba\(\s*'+_t.replace(',',r'\s*,\s*')+r'\s*,',"rgba(47,124,247,",html)


# pass 26: design review (Nov 30)
_BI={
'worksource':'Partnership%20WorkForce-1.png',
'crisis-helpline':'Features%20Series%20-%20Crisis%20Helpline-1.png',
'feature-spotlight-voice-activation-emergency':'Features%20Series%20-%20Voice%20Activation.png',
'meet-safehugg-at-msm-show':'MSM%20Graphic.png',
'safehugg-partners-with-storelocal':'StoreLocal%20%26%20SAFEhugg%20Image%203.png',
'alerts':'Features%20Series%20-%20Alerts.png',
'feature-counselor':'Features%20Series%20-%20Counselor.png',
'spotlight-doctors-prescriptions':'Features%20Series%20-%20Doctors%20%26%20Prescriptions.png',
'feature-spotlight-zones':'Features%20Series%20-%20Zones-1.png',
'feature-state-of-mind':'Features%20Series%20-%20Feature%20State%20of%20Mind.png',
'feature-spotlight-call-out':'Features%20Series%20-%20Feature%20Call%20Out.png',
'feature-emergency-go':'Features%20Series%20-%20EmergencyGo.png',
'feature-spotlight-hangouts':'Features%20Series%20-%20Hangouts.png',
'feature-spotlight-trips':'Features%20Series%20-%20Trips%20vs2.png',
'places-live-location-sharing':'Features%20Series%20-%20Feature%20%233-1.png',
'msms-the-show-save-100-with-promo-code-safehugg':'MSM%20Atlanta%20Show.png',
'emergency-alert-huggy-button-and-buddy-4-support-button':'Features%20Series%20-%20Feature%20%232-2.png',
'safehugg-feature-spotlight-series-guardians':'Features%20Series%20Guardians%20Blog-1.png',
'understanding-the-safehugg-app-features-designed-to-protect-support-and-connect':'SAFEhugg%20Post%20Health%20App.png',
'safehugg-partners-with-sboa-to-deliver-total-health-andsafety-solutions-to-the-self-storage-industry':'Girl-Image.png',
'managers-carry-more-than-most-people-realize':'Manager%20Support%20Image-1.png',
'supporting-your-team-means-thinking-beyond-the-day-to-day':'iStock-2220086582.jpg',
}
import re as _re6
_hit=[0]
def _bimg(m):
    f=_BI.get(m.group(2))
    if not f: return m.group(0)
    _hit[0]+=1
    return m.group(1)+'<span class="bi"><img loading="lazy" decoding="async" src="https://www2.safehugg.com/hubfs/'+f+'" alt="" onerror="this.parentNode.remove()"></span>'
html=_re6.sub(r'(<a class="bp"[^>]*data-post="([^"]+)"[^>]*>)',_bimg,html)
print('blog images',_hit[0])
_k='<p class="lead">Care by phone or video from licensed U.S. professionals, 24 hours a day. No insurance, co-pays or appointments.</p>'
assert html.count(_k)==1
_i=html.index(_k); _j=html.index('</div></div></section>',_i); 
html=html[:_j]+'</div><div class="pg-ph"><img decoding="async" src="assets/doctor.jpg" alt="A member on a video visit with a doctor"></div></div></section>'+html[_j+len('</div></div></section>'):]
_k='<h2>See how it looks.</h2>'; assert html.count(_k)==1
html=html.replace(_k,'<h2>See how it works.</h2>')
_k='<a class="tutl" href="https://youtube.com/playlist?list=PLRFk6qVfW4vc&amp;si=IqeFOhxPpHd2o7y3">'; assert html.count(_k)>=1
html=html.replace(_k,'<a class="tutl" href="#safe-360" data-tut>')
_k='<a href="https://youtube.com/playlist?list=PLRFk6qVfW4vc&amp;si=IqeFOhxPpHd2o7y3">App tutorials</a>'; assert html.count(_k)==1
html=html.replace(_k,'<a href="#safe-360" data-tut>App tutorials</a>')
_i=html.index('<h2>See how it works.</h2>'); _j=html.index('</div></div></section>',_i)
html=html[:_j]+'</div><div class="tutv" id="tutorials"><div class="tutv-t"><p class="eye">App tutorials</p><h3>Watch the step-by-step videos.</h3><p>Seven short videos from the SAFEhugg team. They play here on the page.</p></div><div class="tutv-f" data-list="PLRFk6qVfW4vc"><button type="button" class="tutv-b" aria-label="Play the app tutorials"><i aria-hidden="true"></i><span>Play the tutorials</span></button></div></div></div></section>'+html[_j+len('</div></div></section>'):]
open('index.html','w').write(html); print(len(html))
