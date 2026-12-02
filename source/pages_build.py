# builds inner pages in the cover style; expects ns, bod in scope
BTN=ns['btn']
def hero(theme,eye,word,sub,lead,btns,gfx=''):
    return f'''<section class="pg pg-{theme}"><div class="pg-g" aria-hidden="true">{gfx}</div><div class="pg-in"><div class="pg-c"><p class="eye">{eye}</p><h1 class="pg-w"><span><b>{word}</b></span></h1><p class="pg-s">{sub}</p><p class="lead">{lead}</p><div class="pg-b">{btns}</div></div></div></section>'''
JOIN='<a class="jbtn" href="#" data-join-link>Join now</a>'
def demo(t="Request a demo"): return f'<a class="dlink" href="#contact">{t}<i aria-hidden="true"></i></a>'
ECG='<div class="g1"><i class="dotg"></i><svg viewBox="0 0 1200 200" preserveAspectRatio="none"><path pathLength="1" d="M0 110 H400 l22 -10 l20 10 h34 l16 -86 l26 166 l18 -80 h44 l26 -22 l30 22 H1200"/></svg><i class="um"></i></div>'
ORB='<div class="g2"><i class="orb"></i><i class="br b1"></i><i class="br b2"></i><i class="br b3"></i></div>'
GLOW='<div class="g3"><i class="dotg"></i><i class="um"></i></div>'
T_ECG='<svg class="gecg" viewBox="0 0 300 80" preserveAspectRatio="none"><path pathLength="1" d="M0 46 H96 l8 -5 l8 5 h12 l7 -34 l10 62 l7 -28 h16 l10 -9 l11 9 H300"/></svg>'
T_CHAT='<svg class="gcs" viewBox="0 0 120 80"><rect class="c1" x="12" y="10" width="62" height="30" rx="13"/><circle class="cd d1" cx="31" cy="25" r="3.2"/><circle class="cd d2" cx="43" cy="25" r="3.2"/><circle class="cd d3" cx="55" cy="25" r="3.2"/><g class="c2"><rect x="50" y="46" width="58" height="24" rx="11"/><path d="M62 58 H96"/></g></svg>'
T_RX='<svg class="grs" viewBox="0 0 120 80"><rect class="sheet" x="36" y="8" width="48" height="64" rx="8"/><text x="45" y="30">Rx</text><path class="ln" d="M46 42 H74 M46 52 H66"/><circle class="ck0" cx="84" cy="60" r="13"/><path class="ck" pathLength="1" d="M77.5 60 l4.6 4.8 l8.6 -9.4"/></svg>'
def kc(tile,n,t,sub,pts,img=None,alt=''):
    li="".join(f"<li>{x}</li>" for x in pts)
    ph=f'<div class="kph"><img src="assets/{img}.jpg" alt="{alt}" loading="lazy"><div class="gx" aria-hidden="true">{tile}</div></div>' if img else f'<div class="gx" aria-hidden="true">{tile}</div>'
    return f'<div class="kc{" kcp" if img else ""}">{ph}<div class="kcb"><p class="n">{n}</p><h3>{t}</h3><p class="ks">{sub}</p><ul class="ckl">{li}</ul></div></div>'
def band(theme,eye,h,lead,btns):
    return f'<section class="bnd bnd-{theme}"><div class="bnd-in"><div><p class="eye">{eye}</p><h2>{h}</h2><p class="lead">{lead}</p></div><div class="pg-b">{btns}</div></div></section>'
# ---------- Telehealth ----------
bod['Telehealth.dc.html']=hero('blue','Telehealth','Telehealth.','A doctor, a counselor and your prescriptions, on call.','Care by phone or video from licensed U.S. professionals, 24 hours a day. No insurance, co-pays or appointments.',JOIN+demo(),ECG)+f'''
<section class="bl bl-w"><div class="bl-in"><div class="bl-h"><p class="eye">Three ways to get care</p><h2>One membership. Every kind of visit.</h2></div><div class="kg snap" tabindex="0">
{kc(T_ECG,'01','Virtual doctor','Around-the-clock care from licensed U.S. physicians.',['Phone or video visits, any time','No insurance, co-pays or appointments','Ongoing care with the same doctor','Prescriptions and refills from your doctor'],'doctor','A member on a video visit with a doctor')}
{kc(T_CHAT,'02','Virtual counseling','Licensed professionals, 24 hours a day.',['Counseling, evaluations and coaching at no cost','No appointment needed','Ongoing care with the same counselor','Physician support for acute needs'],'counsel','A counselor on a video session')}
{kc(T_RX,'03','Prescriptions','Fill what your doctor prescribes, near home or by mail.',['5,000+ free prescriptions','70,000+ pharmacies','Counter pickup or mail order','New-to-market medications included'],'rx','A pharmacist filling a prescription')}
</div></div></section>'''+band('orange','Mental health support','A mental health professional, 24 hours a day.','Immediate access when it matters, with dedicated support for active-duty military and veterans.','<a class="jbtn dk" href="#" data-join-link>Join now</a>')
# ---------- Safe 360 ----------
chips="".join(f"<li>{x}</li>" for x in ["Live video and location sharing","Geofenced protection","Broadcast safety alerts","Community-powered 911 response","Incident documentation"])
feat="".join(f'<div class="kd"><p class="n">{i+1:02d}</p><h3>{t}</h3><p>{d}</p></div>' for i,(t,d) in enumerate(ns['F360'][:4]+[('Geofencing','Set a boundary around the places that matter and get an alert when someone enters or leaves it.')]+ns['F360'][4:]))
HOW='''<section class="how"><div class="how-in"><div class="how-ph">'''+open('phone.html').read().replace('shg','shg2').replace('shr','shr2')+'''</div><div><p class="eye">How an alert works</p><h2>From one press to the people who can help.</h2><ol class="how-steps"><li class="on"><b>01</b><div><strong>Press and hold, or say your safe word.</strong><span>The alert button and your own safe word both set it off.</span></div></li><li><b>02</b><div><strong>It records to the cloud.</strong><span>What is happening is saved off your phone as it happens.</span></div></li><li><b>03</b><div><strong>Four contacts are notified.</strong><span>The people you chose get the alert and your live location.</span></div></li></ol><p class="tut"><a class="tutl" href="https://youtube.com/playlist?list=PLRFk6qVfW4vc&amp;si=IqeFOhxPpHd2o7y3">Watch the in-app tutorials<i aria-hidden="true"></i></a></p></div></div></section>'''
bod['Safe360.dc.html']=hero('map','Safe 360','Safe 360.','The right people, connected when it is urgent.','One alert shares your live video and location with the people you trust, and brings your community into the response.',JOIN+demo(),'<img src="assets/map.jpg" alt="x">')+f'<section class="bl bl-k cps"><div class="bl-in"><ul class="chipr">{chips}</ul></div></section>'+HOW+f'''
<section class="bl bl-k"><div class="bl-in"><div class="bl-h"><p class="eye">Features</p><h2>Nine ways Safe 360 looks out for you.</h2></div><div class="kg kg4 snap" tabindex="0">{feat}</div></div></section>'''+band('blue','SafeHugg Zones','Bring Safe 360 to your venue.','Partner venues send entry and exit notifications and safety alerts, backed by a professional monitoring service. You can request a zone of your own.',demo('Request a zone'))
# ---------- Blog data ----------
import html as _h, re as _re, glob as _glob
B='https://www2.safehugg.com/blog/'
POSTS=[('Partnerships','Why WorkSource Is Partnering with SAFEhugg','worksource'),
('Feature spotlight','Crisis Helpline, Because Every Life Matters','crisis-helpline'),
('Feature spotlight','Your Voice Could Be Your Lifeline in an Emergency','feature-spotlight-voice-activation-emergency'),
('Events',"Meet SAFEhugg at MSM's THE Show 2026, Booth #527",'meet-safehugg-at-msm-show'),
('Partnerships','SAFEhugg Partners with StoreLocal to Bring Affordable Healthcare Benefits to Self Storage Teams','safehugg-partners-with-storelocal'),
('Feature spotlight','Stop Staring at Your Phone: Let SAFEhugg Alerts Keep You Connected','alerts'),
('Feature spotlight','Licensed Counselor','feature-counselor'),
('Feature spotlight','Doctors &amp; Prescriptions','spotlight-doctors-prescriptions'),
('Feature spotlight','Zones','feature-spotlight-zones'),
('Feature spotlight','State of Mind','feature-state-of-mind'),
('Feature spotlight','Call Out','feature-spotlight-call-out'),
('Feature spotlight','Emergency Go','feature-emergency-go'),
('Feature spotlight','Hangouts','feature-spotlight-hangouts'),
('Feature spotlight','Trips','feature-spotlight-trips'),
('Feature spotlight','Places &amp; Live Location Sharing','places-live-location-sharing'),
('Events',"Going to MSM's THE Show? Save $100 with Promo Code SAFEHUGG",'msms-the-show-save-100-with-promo-code-safehugg'),
('Feature spotlight','Emergency Alert Huggy Button &amp; Buddy 4 Support','emergency-alert-huggy-button-and-buddy-4-support-button'),
('Feature spotlight','Welcome to the Feature Spotlight Series: Guardians','safehugg-feature-spotlight-series-guardians'),
('Feature spotlight','Understanding the SAFEhugg App: Features Designed to Protect, Support, and Connect','understanding-the-safehugg-app-features-designed-to-protect-support-and-connect'),
('Partnerships','SAFEhugg Partners with SBOA to Deliver Total Health and Safety Solutions to the Self-Storage Industry','safehugg-partners-with-sboa-to-deliver-total-health-andsafety-solutions-to-the-self-storage-industry'),
('For managers','Managers carry more than most people realize.','managers-carry-more-than-most-people-realize'),
('For managers','Supporting Your Team Means Thinking Beyond the Day-to-Day','supporting-your-team-means-thinking-beyond-the-day-to-day')]
ART={}
for fn in sorted(_glob.glob('blog/b*.txt')):
    cur=None
    for ln in open(fn,encoding='utf-8').read().split('\n'):
        if ln.startswith('@@'): cur=ln[2:].strip(); ART[cur]=[]
        elif ln.strip() and cur: ART[cur].append(ln.strip())
assert set(u for _,_,u in POSTS)==set(ART), set(u for _,_,u in POSTS)^set(ART)
def _inl(t):
    t=_h.escape(t,quote=False)
    return _re.sub(r'(https?://[^\s<]+[^\s<.,)])',r'<a href="\1">\1</a>',t)
def art(lines):
    out=[];ul=False
    for ln in lines:
        if ln.startswith('-'):
            if not ul: out.append('<ul>');ul=True
            out.append('<li>'+_inl(ln[1:].strip())+'</li>');continue
        if ul: out.append('</ul>');ul=False
        if ln.startswith('###'): out.append('<h3>'+_inl(ln[3:].strip())+'</h3>')
        elif ln.startswith('##'): out.append('<h2>'+_inl(ln[2:].strip())+'</h2>')
        else: out.append('<p>'+_inl(ln)+'</p>')
    if ul: out.append('</ul>')
    return ''.join(out)
def exc(lines):
    for ln in lines:
        if not ln.startswith(('#','-')) and len(ln)>60:
            return _h.escape(ln if len(ln)<150 else ln[:150].rsplit(' ',1)[0]+'...',quote=False)
    return ''
def mins(lines): return max(1,round(sum(len(l.split()) for l in lines)/220))
TUT='https://youtube.com/playlist?list=PLRFk6qVfW4vc&amp;si=IqeFOhxPpHd2o7y3'
# ---------- ManagerHuggs ----------
MGR='<div class="g4"><i class="grd"></i><svg viewBox="0 0 520 360" preserveAspectRatio="xMaxYMax meet"><g class="brs">'+"".join(f'<rect x="{40+i*62}" y="{300-h}" width="34" height="{h}" rx="6" style="--d:{i*.12:.2f}s"/>' for i,h in enumerate([70,104,92,150,176,214,262]))+'</g><path class="trl" pathLength="1" d="M57 222 L119 186 L181 200 L243 140 L305 114 L367 76 L429 28"/><circle class="tre" cx="429" cy="28" r="7"/></svg></div>'
steps="".join(f'<li><b>{n}</b><h3>{t}</h3><p>{d}</p></li>' for n,t,d in [('01','Become a member','Join SafeHugg and you are in the program.'),('02','Share the app','Send SafeHugg to the people around you.'),('03','Earn rewards','Rewards build as the people you share with join.')])
bens="".join(f'<div class="kd"><p class="n">{i+1:02d}</p><h3>{t}</h3><p>{d}</p></div>' for i,(t,d) in enumerate([('Reduced pricing','Members of the program pay less.'),('Contests','Take part in member contests.'),('Prizes','Win prizes along the way.'),('No limit on sharing','Share with as many people as you like.')]))
RES=[('Article','Managers carry more than most people realize.','p:managers-carry-more-than-most-people-realize','Read article'),
('Article','Supporting your team means thinking beyond the day-to-day.','p:supporting-your-team-means-thinking-beyond-the-day-to-day','Read article'),
('Feature guide','Zones: a safety network for your property.','p:feature-spotlight-zones','Read guide'),
('Industry','SAFEhugg and SBOA: health and safety for self-storage.','p:safehugg-partners-with-sboa-to-deliver-total-health-andsafety-solutions-to-the-self-storage-industry','Read article'),
('Video','App tutorials: every feature, step by step.',TUT,'Watch the playlist'),
('For your team','Book a walkthrough for the people you manage.','#contact','Request a demo')]
def rcard(c,t,u,l):
    at=f'href="#blog" data-post="{u[2:]}"' if u.startswith('p:') else f'href="{u}"'
    return f'<a class="bp rs" {at}><span class="bc">{c}</span><h3>{t}</h3><span class="br2">{l}<i aria-hidden="true"></i></span></a>'
res="".join(rcard(*r) for r in RES)
bod['Manager']=hero('mgr','ManagerHuggs','ManagerHuggs.','Resources and rewards for the people who run the place.','Guides for looking after your team, and a rewards program for sharing SafeHugg with the people around you.','<a class="jbtn" href="#" data-join-link>Become a member</a>'+demo(),MGR)+f'''
<section class="bl bl-w"><div class="bl-in"><div class="bl-h"><p class="eye">Manager resources</p><h2>What you need to look after your team.</h2></div><div class="bg rsg">{res}</div></div></section>
<section class="bl bl-k sl"><div class="bl-in slg"><img src="assets/storelocal.jpg" alt="StoreLocal and SafeHugg: a hand holding a phone with the SafeHugg app open" loading="lazy"><div class="slt"><p class="eye">Partnership</p><h2>StoreLocal members get SafeHugg at a member rate.</h2><p class="lead">On-site managers and staff get 24/7 telehealth, counseling and thousands of $0 prescriptions, with up to four family members included at no extra cost.</p><div><a class="jbtn" href="#blog" data-post="safehugg-partners-with-storelocal">Read the announcement</a></div></div></div></section>
<section class="bl bl-k"><div class="bl-in"><div class="bl-h"><p class="eye">The rewards program</p><h2>Three steps. No limit.</h2></div><ol class="st3 snap" tabindex="0">{steps}</ol></div></section>
<section class="bl bl-w"><div class="bl-in"><div class="bl-h"><p class="eye">What members get</p><h2>Rewards for looking after your people.</h2><p class="lead">Share with family, friends, fellow managers, operators and tenants.</p></div><div class="kg kg4 snap" tabindex="0">{bens}</div></div></section>'''+band('blue','Inside the app','Telehealth and Safe 360, in one membership.','Virtual doctors, counseling and prescriptions, plus real-time alerts, GPS sharing and geofence boundaries.','<a class="jbtn wh" href="#telehealth">Telehealth</a><a class="jbtn wh" href="#safe-360">Safe 360</a>')
# ---------- Blog ----------
cats=['All','Feature spotlight','Partnerships','Events','For managers']
fl="".join(f'<button type="button" class="{"on" if c=="All" else ""}" data-c="{c}">{c}</button>' for c in cats)
cards="".join(f'<a class="bp" data-c="{c}" data-post="{u}" href="#blog"><span class="bc">{c}</span><h3>{t}</h3><p class="bx">{exc(ART[u])}</p><span class="br2">Read article<i aria-hidden="true"></i></span></a>' for c,t,u in POSTS)
arts="".join(f'<article class="rd-a" data-post="{u}" hidden><p class="eye">{c}</p><h1>{t}</h1><p class="rd-m">{mins(ART[u])} min read</p>{'<img class="rd-h" src="assets/storelocal.jpg" alt="StoreLocal and SafeHugg: a hand holding a phone with the SafeHugg app open" loading="lazy">' if u=='safehugg-partners-with-storelocal' else ''}<div class="rd-b">{art(ART[u])}</div></article>' for c,t,u in POSTS)
bod['Blog']=hero('glow','Blog','Blog.','News, features and partnerships.','Feature spotlights, partner announcements and notes for the people who look after teams.',demo('Request a demo'),GLOW)+f'''
<section class="bl bl-w"><div class="bl-in"><div class="bfl" role="group" aria-label="Filter articles">{fl}</div><div class="bg lim">{cards}</div><div><button type="button" class="bmore">Show all 22 articles</button></div></div></section>
<div class="rd" hidden><div class="rd-in"><button type="button" class="rd-back"><i aria-hidden="true"></i>All articles</button>{arts}<div class="rd-nav"><button type="button" class="rd-prev"><span>Previous</span><b></b></button><button type="button" class="rd-next"><span>Next</span><b></b></button></div><div class="rd-cta"><div><p class="eye">One membership</p><h2>Health, mental wellness and safety, wrapped in a Hugg.</h2></div><a class="jbtn" href="#" data-join-link>Join now</a></div></div></div>'''
# ---------- Marketplace ----------
M='https://marketplace.safetyandsecuritysupermart.com'
PR=[("Puff Personal Alarm",12.95,"Alarms","prod1","/products/puff-personal-alarm"),
("Door Stop Alarm",10.95,"Alarms","","/products/door-stop-alarm"),
("1/2 oz. Pepper Spray with Hard Case and Key Ring",9.00,"Pepper spray","prod4","/products/1-2-oz-pepper-spray-with-hard-case-and-key-ring"),
("ZAP Hike 'n Strike",95.95,"Stun devices","prod3","/products/zap-hike-n-strike-950-000-volts-1"),
("Griz Guard Bear Spray",42.95,"Outdoor","prod2","/products/griz-guard-bear-spray"),
("Water Filter Kit",52.95,"Outdoor","","/products/water-filter-kit"),
("Wise Five Day Emergency Survival Kit",95.99,"Outdoor","","/products/wise-five-day-emergency-survival-first-aid-kit-with-food-water-for-one-person")]
def ptile(n,im): return f'<span class="pi"><img src="assets/{im}.jpg" alt=""></span>' if im else f'<span class="pi np" aria-hidden="true"><b>{"".join(w[0] for w in n.split()[:2]).upper()}</b></span>'
pc="".join(f'<button type="button" class="pc" data-p="{i}" data-c="{c}">{ptile(n,im)}<span class="pcat">{c}</span><h3>{_h.escape(n)}</h3><span class="pp">${p:.2f}</span><span class="br2">View<i aria-hidden="true"></i></span></button>' for i,(n,p,c,im,u) in enumerate(PR))
import json as _json
PJ=_json.dumps([{"n":n,"p":p,"c":c,"im":im,"u":M+u} for n,p,c,im,u in PR])
mc=['All','Alarms','Pepper spray','Stun devices','Outdoor']
mfl="".join(f'<button type="button" class="{"on" if c=="All" else ""}" data-mc="{c}">{c}</button>' for c in mc)
cc="".join(f'<button type="button" class="cat" data-mc="{n}"><b>{i+1:02d}</b><span>{n}</span><i aria-hidden="true"></i></button>' for i,n in enumerate(mc[1:]))
bod['Market']=hero('glow','Supermart','Supermart.','Safety you can hold.','A curated marketplace of safety, security and smart-tech products that connect the alerts in your app to protection in the real world.','<button type="button" class="jbtn or" data-shop-go>Shop the collection</button>',GLOW)+f'''
<section class="bl bl-w mk"><div class="bl-in"><div class="bl-h"><p class="eye">The collection</p><h2>Shop by category.</h2></div><div class="bfl mfl" role="group" aria-label="Filter products">{mfl}</div><div class="kg kg4 pg4 snap" tabindex="0">{pc}</div></div></section>
<section class="bl bl-k"><div class="bl-in"><div class="bl-h"><p class="eye">Browse</p><h2>Every category, in one place.</h2></div><div class="cats">{cc}</div><p class="fine2">Checkout is completed securely on the Supermart store.</p></div></section>
<script type="application/json" id="sh-prods">{PJ}</script>'''

# ---------- pass 8: alert demo, calculator, partner pages ----------
_steps=[('Live video starts','Your Buddies see and hear what is happening, as it happens.'),('Your four Buddies are alerted','They can speak with you and get directions to you.'),('Guardians, nearby members and a dispatch center are notified','Your wider circle and the community around you.'),('You choose to share your location','Only during the alert, so the people responding can find you.'),('Everything is saved to the cloud','Buddies can bring in the authorities with one tap.')]
AD='<section class="bl bl-k ad"><div class="bl-in adg"><div class="adl"><p class="eye">Try it</p><h2>Press and hold. Your people see what you see.</h2><p class="lead">The video alert is the heart of SAFE 360. Try it here. Nothing is sent.</p><button type="button" class="adb" id="ad-b" aria-describedby="ad-s"><svg viewBox="0 0 120 122" aria-hidden="true"><path class="sh" d="M60 8 L106 25 V62 C106 88 87 105 60 114 C33 105 14 88 14 62 V25 Z"/><path class="tr" d="M60 8 L106 25 V62 C106 88 87 105 60 114 C33 105 14 88 14 62 V25 Z"/><path class="pr" d="M60 8 L106 25 V62 C106 88 87 105 60 114 C33 105 14 88 14 62 V25 Z" pathLength="1"/></svg><span><b>!</b>Hold</span></button><p class="ad-s" id="ad-s" aria-live="polite">Hold for two seconds</p><button type="button" class="adr" id="ad-r" hidden>Run it again</button></div><ol class="ads" id="ad-l">'+"".join(f'<li><b>{i+1:02d}</b><div><h3>{t}</h3><p>{d}</p></div></li>' for i,(t,d) in enumerate(_steps))+'</ol></div></section>'
assert HOW in bod['Safe360.dc.html']
HOMEAD=AD.replace('<section class="bl bl-k ad">','<section class="bl bl-k ad adh">').replace('</ol></div></section>','</ol><a class="ad-m" href="#safe-360">See everything in SAFE 360<i aria-hidden="true"></i></a></div></section>')
def _sl(k,l,v): return f'<label class="cs"><span>{l}</span><output>${v}</output><input type="range" min="0" max="600" step="10" value="{v}" data-calc="{k}" aria-label="{l}, dollars a month"></label>'
CALC='<section class="bl bl-k calc"><div class="bl-in"><div class="bl-h"><p class="eye">Do the math</p><h2>What does care cost you now?</h2><p class="lead">Set what your household spends in a typical month.</p></div><div class="cg"><div class="ci">'+_sl('d','Doctor and urgent-care visits',60)+_sl('c','Counseling or therapy',80)+_sl('r','Prescriptions',40)+'</div><div class="co"><div class="cn"><b id="cc-now">$180</b><span>what you spend now, a month</span></div><div class="cn"><b>$39.95</b><span>SafeHugg, for up to five people</span></div><p class="cdf" id="cc-d"></p><a class="jbtn" href="#" data-join-link>Join now</a><p class="fine2">Example amounts, set your own. SafeHugg covers included services: virtual doctor visits, virtual counseling and 5,000+ eligible prescriptions. In-person care and other medications are not included.</p></div></div></div></section>'
_t=bod['Telehealth.dc.html']; _i=_t.rindex('<section class="bnd'); bod['Telehealth.dc.html']=_t[:_i]+CALC+_t[_i:]
PT=[('storelocal','StoreLocal','Self-storage operators','$36.99','a month, member rate',['24/7 virtual telehealth and counseling for on-site managers and staff','Thousands of $0 prescriptions, with no copays and no deductibles','Up to four additional family members at no extra cost','Safe 360: real-time alerts, GPS sharing and geofence boundaries'],'SAFEhugg is a really good product at a very good price.','Travis Morrow, CEO of Storelocal','Become a StoreLocal member','https://members.storelocal.com','safehugg-partners-with-storelocal'),
('worksource','WorkSource','Employers and job seekers in the Charlotte region','$39.95','a month, up to five family members',['$0 virtual doctor visits with licensed physicians, 24/7','$0 virtual counseling with licensed counselors','5,000+ eligible $0 prescriptions','No insurance, copays or deductibles'],"Taking care of people shouldn't depend on whether you're between jobs or which company you work for.",'Caitie Puma, founder and CEO of WorkSource','Enroll through WorkSource','https://worksource.partners.safehugg.com/','worksource'),
('sboa','SBOA','Self-storage owners nationwide','Member access','ask about your association rate',['Virtual doctor, counseling and prescriptions, 24/7','Real-time alerts, GPS sharing and geofence boundaries','Built for lean teams working across several properties','One app for owners, managers and on-site teams'],'Self-storage operators wear many hats, often managing facilities independently or with lean teams.','Christina Powell, SAFEhugg','Request a demo','#contact','safehugg-partners-with-sboa-to-deliver-total-health-andsafety-solutions-to-the-self-storage-industry')]
_tabs="".join(f'<button type="button" role="tab" class="{"on" if i==0 else ""}" data-pt="{k}" aria-selected="{"true" if i==0 else "false"}">{n}</button>' for i,(k,n,*_) in enumerate(PT))
def _pp(i,k,n,who,rate,rs,pts,q,qa,cl,cu,slug):
    li="".join(f'<li>{x}</li>' for x in pts)
    return f'<div class="pp" data-pp="{k}"{"" if i==0 else " hidden"}><div class="pp-l"><p class="eye">{who}</p><h2>{n} + SafeHugg</h2><ul class="ckl">{li}</ul><blockquote><p>&ldquo;{q}&rdquo;</p><cite>{qa}</cite></blockquote></div><div class="pp-r"><p class="pp-k">{n} members</p><p class="pp-p">{rate}</p><p class="pp-s">{rs}</p><a class="jbtn" href="{cu}">{cl}</a><a class="pp-a" href="#blog" data-post="{slug}">Read the announcement<i aria-hidden="true"></i></a></div></div>'
bod['Partners']=hero('glow','Partners','Partners.','SafeHugg for your members.','Associations and networks offer SafeHugg to the people they serve, on a page of their own.',demo('Become a partner'),GLOW)+'<section class="bl bl-w pts"><div class="bl-in"><div class="bfl ptf" role="tablist" aria-label="Partner">'+_tabs+'</div>'+"".join(_pp(i,*x) for i,x in enumerate(PT))+'</div></section>'+band('blue','For associations','Give your members a page like this.','Your name, your rate and a direct way to enroll.','<a class="jbtn wh" href="#contact">Request a demo</a>')
# links into the new pieces
_k='<a class="jbtn" href="#blog" data-post="safehugg-partners-with-storelocal">Read the announcement</a>'
assert _k in bod['Manager']; bod['Manager']=bod['Manager'].replace(_k,_k+'<a class="jbtn gh" href="#partners">See partner pages</a>')

# ---------- pass 9: before / after (private pitch page, not in the menu) ----------
_ch=[('One site, not three','The blog and the shop used to open on separate sites. All 22 articles and the product catalog now read inside SafeHugg.'),
('A cover that shows the product','The static banner became a five-scene reel built in code: safety, health, mental wellness, the app and the brand.'),
('A join flow that matches the real one','Two steps, the real price, and a hand-off to SafeHugg\'s own secure sign-up.'),
('Things to do, not only read','Press-and-hold alert demo, savings calculator, team quote and the Ask Hugg guide.'),
('Built for the phone first','Every section was sized and tested on a phone before the desktop.'),
('Ready to hand over','Every link, price and form address sits in one settings block for the transfer.')]
_chh="".join(f'<li><b>{i+1:02d}</b><div><h3>{t}</h3><p>{d}</p></div></li>' for i,(t,d) in enumerate(_ch))
_nums="".join(f'<div class="ban"><b>{a}</b><span>{b}</span></div>' for a,b in [('9','pages in one site'),('22','articles brought in'),('3','partner pages'),('4','interactive tools')])
bod['Redesign']=f'''<section class="ba"><div class="ba-in">
<p class="eye">Before and after</p><h1>SafeHugg, redesigned.</h1><p class="lead">Drag the handle. The current site is on the left, the redesign on the right.</p>
<div class="ba-t" role="group" aria-label="Screen size"><button type="button" class="on" data-ba="d">Desktop</button><button type="button" data-ba="m">Phone</button></div>
<div class="ba-w" data-mode="d"><div class="ba-s"><img class="ba-a" data-d="assets/after-d.jpg" data-m="assets/after-m.jpg" src="assets/after-d.jpg" alt="The redesigned SafeHugg cover"><img class="ba-b" data-d="assets/before-d.jpg" data-m="assets/before-m.jpg" src="assets/before-d.jpg" alt="The current SafeHugg home page"><span class="ba-l l1">Before</span><span class="ba-l l2">After</span><span class="ba-h" aria-hidden="true"><i></i></span><input class="ba-r" type="range" min="0" max="100" value="50" aria-label="Reveal the current site or the redesign"></div></div>
<div class="bans">{_nums}</div>
</div></section>
<section class="bl bl-w"><div class="bl-in"><div class="bl-h"><p class="eye">What changed</p><h2>Six changes that matter.</h2></div><ol class="bac">{_chh}</ol><div><a class="jbtn" href="#home">Open the redesign</a></div></div></section>'''

# ---------- pass 11: join as a full page, app illustrations ----------
def _pl(t,items): return f'<div class="jp-g"><h3>{t}</h3><ul class="ckl">'+"".join(f'<li>{x}</li>' for x in items)+'</ul></div>'
_inc=_pl('Telehealth',['24/7 access to licensed U.S. physicians','No insurance required','No co-pays'])+_pl('Mental wellness and counseling',['24/7 virtual counseling','Licensed counselors for evaluations, coaching and support','No co-pays'])+_pl('Prescriptions',['Access to 5,000+ free prescriptions','70,000+ pharmacies','Pickup or mail-order delivery'])+_pl('SAFE 360 personal safety',['Real-time location sharing','Emergency activation alerts','Geofencing and Places alerts','Trip monitoring and cloud recording'])
bod['Join']=f"""<section class="jp"><div class="jp-in"><p class="eye">Join SafeHugg</p><h1>Choose your plan.</h1><p class="lead">Telehealth, mental health and real-time safety in one subscription.</p>
<div class="jp-c"><div class="jp-p jp-1"><p class="jp-k">Individual / Family Plan</p><p class="jp-pr">$39.95<span> / month</span></p><p class="jp-s">Covers you and up to four family members.</p><a class="jbtn" href="https://www.safehugg.com/signup">Get started</a><p class="jp-n">You will finish on SafeHugg's secure sign-up, then download the app.</p></div>
<div class="jp-p jp-2"><p class="jp-k">Business Plan</p><p class="jp-pr">Group pricing</p><p class="jp-s">For teams and organizations. Tell us about your people and we will send your best-fit options.</p><a class="jbtn" href="#contact">Schedule a Hugg</a></div></div>
<div class="jp-i"><h2>Everything in one membership</h2><div class="jp-gs">{_inc}</div><p class="jp-m">And so much more!</p></div></div></section>"""
_ft="".join(f'<figure><img src="assets/{i}.jpg" alt="{a}" loading="lazy"><figcaption><b>{t}</b><span>{d}</span></figcaption></figure>' for i,t,d,a in [('ft-places','Places','Know when loved ones arrive or leave.','The Places screen showing an arrival alert'),('ft-trips','Trips','Share one journey, start to finish.','The Trips screen with a route'),('ft-live','Live location','Share where you are, for as long as you choose.','The live location screen'),('ft-zones','Zones','A safety network for your property.','The Zones screen with a QR code')])
_FT='<section class="bl bl-w fts"><div class="bl-in"><div class="bl-h"><p class="eye">In the app</p><h2>See how it looks.</h2></div><div class="ftg snap" tabindex="0">'+_ft+'</div></div></section>'
_t=bod['Safe360.dc.html']; _i=_t.rindex('<section class="bnd'); bod['Safe360.dc.html']=_t[:_i]+_FT+_t[_i:]

# ---------- pass 12: more of the partner deck ----------
_som="".join(f'<li>{x}</li>' for x in ['Daily emotional check-ins','Mood and emotion logging','Positive affirmations','Mental wellness guidance','Emotional pattern tracking'])
SOM='<section class="bl bl-w som"><div class="bl-in somg"><img src="assets/mind.jpg" alt="A smiling woman" loading="lazy"><div class="somt"><p class="eye">State of Mind</p><h2>A daily check-in with yourself.</h2><p class="lead">State of Mind helps you check in emotionally and build self-awareness over time.</p><ul class="ckl">'+_som+'</ul><p class="somq">How are you feeling today? One tap for "I\'m OK" or "I\'m not OK" keeps your four Buddies in the loop.</p></div></div></section>'
_t=bod['Telehealth.dc.html']; _i=_t.index('<section class="bl bl-k calc">'); bod['Telehealth.dc.html']=_t[:_i]+SOM+_t[_i:]
_t=bod['Safe360.dc.html']; _k='<section class="bl bl-w fts"><div class="bl-in">'; assert _k in _t
bod['Safe360.dc.html']=_t.replace(_k,_k+'<figure class="runb"><img src="assets/runner.jpg" alt="A woman out for a run" loading="lazy"><figcaption>A smarter way to stay safe, together.</figcaption></figure>',1)

# ---------- pass 13: features from the client's own app guide ----------
_mx=[('Buddy 4 Support','Not an emergency, but you want company. Your four Buddies stay with you by live video and location until you are home.'),('Hangouts','A temporary safety network for a night out, a concert or a trip. Everyone gets an alert if someone leaves the group.'),('Emergency Go','Finds the nearest hospital, urgent care, police or fire station and navigates you there.'),('Call Out','A simulated phone call 30 seconds after you tap, so you have a reason to step away.'),('Crash detection','Immediate crash alerts with live location and turn-by-turn directions for the people coming to help.'),('Safety tips','Weekly tips on scams and everyday risks, so you stay a step ahead.')]
_mxh="".join(f'<div class="kd"><p class="n">{i+1:02d}</p><h3>{t}</h3><p>{d}</p></div>' for i,(t,d) in enumerate(_mx))
_lv="".join(f'<li class="lv{i}"><b>{t}</b><span>{d}</span></li>' for i,(t,d) in enumerate([('Iron','Building your foundation'),('Gold','Expanding your support circle'),('Platinum','Stronger connected protection'),('Diamond','The highest level of connected support')]))
MORE='<section class="bl bl-w mxs"><div class="bl-in"><div class="bl-h"><p class="eye">Also in Your Safety</p><h2>For the everyday moments too.</h2></div><div class="kg kg3 snap" tabindex="0">'+_mxh+'</div></div></section><section class="bl bl-w lvs"><div class="bl-in"><div class="bl-h"><p class="eye">Guardian levels</p><h2>The bigger your circle, the higher you climb.</h2><p class="lead">Add Guardians and level up. The more trusted people in your network, the stronger your support.</p></div><ol class="lvl">'+_lv+'</ol></div></section>'
_t=bod['Safe360.dc.html']; _k='<section class="bl bl-w fts">'; assert _k in _t; bod['Safe360.dc.html']=_t.replace(_k,MORE+_k,1)

# pass 14: partner hub
HUB='<section class="bl bl-w hub" id="hub"><div class="bl-in"><div class="hub-h"><div><p class="eye">Partner portal</p><h2>Manage your account in one place.</h2><p class="lead">Add your people, set up managers, see billing and send alerts to your locations. Your SAFEhugg team is here to support you every step of the way.</p></div><div class="hub-b"><a class="jbtn" href="https://cms.safehugg.com/safe4r-reseller/profile">Partner sign in</a><a class="jbtn gh" href="mailto:support@safehugg.com">Email support</a></div></div><div class="hub-g"><article class="hub-c"><p class="hub-n">01</p><h3>Sign in</h3><p class="hub-d">Client and zone accounts use the same portal.</p><ol><li>Go to your SAFEhugg partner portal</li><li>Enter your email and password</li><li>Select the correct client or zone account</li></ol></article><article class="hub-c"><p class="hub-n">02</p><h3>Add your users</h3><p class="hub-d">Upload everyone at once with a CSV file.</p><ol><li>Download the template from the partner portal</li><li>Map Name, Email and Plan type for each user</li><li>Go to Users, select Upload CSV File, choose Refresh Users, then Save</li></ol></article><article class="hub-c"><p class="hub-n">03</p><h3>Send welcome emails</h3><p class="hub-d">New users get their login by email.</p><ol><li>Choose the Refresh Users upload type</li><li>Toggle Send Welcome Email With Login Credentials</li><li>Check the process date and submit</li></ol></article><article class="hub-c"><p class="hub-n">04</p><h3>Add managers and admins</h3><p class="hub-d">Give your team access to the portal.</p><ol><li>Open Managers in the sidebar</li><li>Click Add Manager</li><li>Assign roles and confirm the status</li></ol></article><article class="hub-c"><p class="hub-n">05</p><h3>Locations and alerts</h3><p class="hub-d">For zone accounts.</p><ol><li>Click the three dots next to a location to manage it</li><li>Send a broadcast alert to one location</li><li>Or send it to every location in your network</li></ol></article><article class="hub-c"><p class="hub-n">06</p><h3>Add family members</h3><p class="hub-d">Members do this in the app.</p><ol><li>Tap your profile image</li><li>Select Packages, then Family Group Packages</li><li>Add your family code</li></ol></article></div></div></section>'
bod['Partners']=bod['Partners']+HUB

# ---------- pass 15: sign-up and login screens (design for the pages that run on the member system) ----------
def _auth(eye,h1,lead,field,btn,href,alt,note):
    return f"""<section class="auth"><div class="auth-in"><div class="auth-c"><p class="eye">{eye}</p><h1>{h1}</h1><p class="lead">{lead}</p>
<div class="auth-f">{field}<a class="jbtn auth-go" href="{href}">{btn}</a></div>
<p class="auth-alt">{alt}</p><p class="auth-n">{note}</p></div>
<ul class="auth-s"><li><b>1</b><span>Enter your mobile number</span></li><li><b>2</b><span>Confirm the code we text you</span></li><li><b>3</b><span>Download the app and you are in</span></li></ul></div></section>"""
bod['Signup']=_auth('Join SAFEhugg','Create your account.','Start with your mobile number. We text you a one-time code to confirm it is you.',
 '<label for="au-ph">Mobile number</label><div class="auth-r"><span class="auth-cc">+1</span><input id="au-ph" type="tel" inputmode="tel" autocomplete="off" placeholder="(555) 000-0000" readonly aria-describedby="au-n1"></div>',
 'Send my code','https://www.safehugg.com/signup','Already have an account? <a href="#login">Log in</a>','<span id="au-n1">Design preview. The button continues to the secure SAFEhugg sign-up.</span>')
bod['Login']=_auth('Welcome back','Log in.','Use the email or mobile number on your account.',
 '<label for="au-id">Email or mobile number</label><div class="auth-r"><input id="au-id" type="text" autocomplete="off" placeholder="you@email.com" readonly aria-describedby="au-n2"></div>',
 'Continue','https://www.safehugg.com/login','New here? <a href="#signup">Create an account</a>','<span id="au-n2">Design preview. The button continues to the secure SAFEhugg login.</span>').replace('<ul class="auth-s">','<ul class="auth-s" hidden>')
bod['Join']=bod['Join'].replace('<a class="jbtn" href="https://www.safehugg.com/signup">Get started</a>','<a class="jbtn" href="#signup">Get started</a>')

# ---------- pass 16: working sign-up, login and account screens (member API) ----------
_OTP='<label for="{i}">6-digit code</label><div class="auth-r"><input id="{i}" class="auth-otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></div>'
_ERR='<p class="auth-err" role="alert" hidden></p>'
bod['Signup']=f"""<section class="auth" data-auth="signup"><div class="auth-in"><div class="auth-c">
<div data-step="mobile"><p class="eye">Join SAFEhugg</p><h1>Create your account.</h1><p class="lead">Start with your mobile number. We text you a one-time code to confirm it is you.</p>
<form class="auth-f" novalidate><label for="su-ph">Mobile number</label><div class="auth-r"><span class="auth-cc">+1</span><input id="su-ph" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(555) 000-0000"></div>{_ERR}<button class="jbtn auth-go" type="submit">Send my code</button></form>
<p class="auth-alt">Already have an account? <a href="#login">Log in</a></p></div>
<div data-step="otp" hidden><p class="eye">Step 2 of 3</p><h1>Enter your code.</h1><p class="lead">We sent a 6-digit code to the number ending in <b data-last></b>.</p>
<form class="auth-f" novalidate>{_OTP.format(i='su-otp')}{_ERR}<button class="jbtn auth-go" type="submit">Confirm</button></form>
<p class="auth-alt"><button type="button" class="auth-lk" data-resend>Send a new code</button> &nbsp; <button type="button" class="auth-lk" data-back>Use a different number</button></p></div>
<div data-step="profile" hidden><p class="eye">Step 3 of 3</p><h1>About you.</h1><p class="lead">Your name and email finish the account. Payment is next, on Stripe's secure page.</p>
<form class="auth-f" novalidate><div class="auth-2"><div><label for="su-fn">First name</label><div class="auth-r"><input id="su-fn" type="text" autocomplete="given-name"></div></div><div><label for="su-ln">Last name</label><div class="auth-r"><input id="su-ln" type="text" autocomplete="family-name"></div></div></div>
<label for="su-em">Email</label><div class="auth-r"><input id="su-em" type="email" autocomplete="email" placeholder="you@email.com"></div><p class="auth-hint" data-emhint hidden></p>{_ERR}<button class="jbtn auth-go" type="submit">Continue to payment</button></form>
<p class="auth-n">Individual / Family Plan, <span data-price>$39.95 / month</span>. Covers you and up to four family members.</p></div>
</div>
<ul class="auth-s"><li><b>1</b><span>Enter your mobile number</span></li><li><b>2</b><span>Confirm the code we text you</span></li><li><b>3</b><span>Add your name, then pay securely</span></li></ul></div></section>"""
bod['Login']=f"""<section class="auth" data-auth="login"><div class="auth-in"><div class="auth-c">
<div data-step="id"><p class="eye">Welcome back</p><h1>Log in.</h1><p class="lead">Use the email or mobile number on your account. We send you a one-time code.</p>
<form class="auth-f" novalidate><label for="li-id">Email or mobile number</label><div class="auth-r"><input id="li-id" type="text" autocomplete="username" placeholder="you@email.com"></div>{_ERR}<button class="jbtn auth-go" type="submit">Send my code</button></form>
<p class="auth-alt">New here? <a href="#signup">Create an account</a></p></div>
<div data-step="otp" hidden><p class="eye">Check your phone or inbox</p><h1>Enter your code.</h1><p class="lead">We sent a 6-digit code to <b data-last></b>.</p>
<form class="auth-f" novalidate>{_OTP.format(i='li-otp')}{_ERR}<button class="jbtn auth-go" type="submit">Log in</button></form>
<p class="auth-alt"><button type="button" class="auth-lk" data-resend>Send a new code</button> &nbsp; <button type="button" class="auth-lk" data-back>Try a different email or number</button></p></div>
</div></div></section>"""
bod['Account']=f"""<section class="auth" data-auth="account"><div class="auth-in"><div class="auth-c">
<p class="eye">Your account</p><h1 data-hello>Your plan.</h1><p class="auth-ok" role="status" hidden></p>
<div class="auth-pl"><p class="auth-pk" data-plan>Loading your plan...</p><p class="auth-ps" data-status></p></div>{_ERR}
<div class="auth-f"><button class="jbtn auth-go" type="button" data-act="subscribe" hidden>Start my plan</button><button class="jbtn auth-go" type="button" data-act="billing" hidden>Manage billing</button></div>
<p class="auth-n" data-store hidden>This plan was started in the app store. Manage it from your phone's subscription settings.</p><p class="auth-n" data-admin hidden>This plan is provided through your organization. Contact your administrator or support@safehugg.com to change it.</p><p class="auth-fc" data-family hidden>Family code: <b></b><span>Share it so family members can join your plan in the app.</span></p><p class="auth-n" data-cms hidden>You also have a partner account. <a href="https://cms.safehugg.com/safe4r-reseller/profile">Partner sign in</a></p>
<p class="auth-alt"><a href="https://apps.apple.com/in/app/safehugg/id6759386049">App Store</a> &nbsp; <a href="https://play.google.com/store/apps/details?id=com.safehugg.app">Google Play</a> &nbsp; <button type="button" class="auth-lk" data-act="logout">Log out</button></p>
</div></div></section>"""

# ---------- pass 22: client feedback (blog sign-up band) ----------
_BS='<section class="blog-sub"><div class="blog-sub-in"><div><p class="eye">Stay in the loop</p><h2>Get new posts by email.</h2><p>Health, safety and SAFEhugg news, a few times a month.</p></div><a class="jbtn" href="https://www2.safehugg.com/blog">Subscribe to the blog</a></div></section>'
_i=bod['Blog'].find('</section>')
assert _i>0
bod['Blog']=bod['Blog'][:_i+10]+_BS+bod['Blog'][_i+10:]
