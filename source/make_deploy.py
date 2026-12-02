import re,shutil,os,sys
from PIL import Image
import numpy as np
URL=(sys.argv[1].rstrip('/') if len(sys.argv)>1 else '')
shutil.rmtree('deploy',ignore_errors=True); os.makedirs('deploy/assets')
# link-preview image: white logo on brand ink
W,H=1200,630
bg=Image.new('RGB',(W,H),(16,24,32))
lg=Image.open('sh_site/assets/logo-white.png').convert('RGBA'); lg=lg.crop(lg.getbbox())
lw=720; lg=lg.resize((lw,int(lg.height*lw/lg.width)),Image.LANCZOS)
bg.paste(lg,((W-lw)//2,(H-lg.height)//2),lg); bg.save('deploy/assets/og.jpg',quality=92)
# icon: the U mark on white
c=Image.open('sh_site/assets/logo.png').convert('RGBA'); a=np.asarray(c)[:,:,3]; cols=(a>20).any(axis=0)
x=0
while x<len(cols) and not cols[x]: x+=1
x0=x
while x<len(cols) and cols[x]: x+=1
mark=c.crop((x0,0,x,c.height)); mark=mark.crop(mark.getbbox())
for size,name in ((180,'apple-touch-icon.png'),(64,'favicon.png')):
    ic=Image.new('RGB',(size,size),(255,255,255)); m=mark.copy(); s=int(size*.58); m.thumbnail((s,s),Image.LANCZOS)
    ic.paste(m,((size-m.width)//2,(size-m.height)//2),m); ic.save('deploy/'+name)
h=open('sh_site/index.html').read()
T='SafeHugg'; D='Health, mental wellness and personal safety, wrapped in a Hugg.'
img=(URL+'/assets/og.jpg') if URL else '/assets/og.jpg'
tags=f'<meta name="robots" content="noindex,nofollow"><meta name="description" content="{D}"><meta property="og:type" content="website"><meta property="og:site_name" content="SafeHugg"><meta property="og:title" content="{T}"><meta property="og:description" content="{D}"><meta property="og:image" content="{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'+(f'<meta property="og:url" content="{URL}/">' if URL else '')+f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{T}"><meta name="twitter:description" content="{D}"><meta name="twitter:image" content="{img}"><link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">'
h=h.replace('<head>','<head>'+tags,1); h=re.sub(r'<title>[^<]*</title>',f'<title>{T}</title>',h,1)
used=set(re.findall(r'assets/([A-Za-z0-9_.-]+\.(?:jpg|png|mp4|webp|svg))',h))-{'og.jpg'}
for f in sorted(used): shutil.copy('sh_site/assets/'+f,'deploy/assets/'+f)
open('deploy/index.html','w').write(h); print('ok',len(used)+1,'assets, image tag:',img)
