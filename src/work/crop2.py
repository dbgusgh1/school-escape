import sys,colorsys
from PIL import Image,ImageFilter
import numpy as np
from scipy import ndimage
src=sys.argv[1]; out=sys.argv[2]
im=Image.open(src).convert('RGB')
boxes={'front':(158,272,240,366),'side':(250,272,332,366),'back':(340,272,422,366),'q':(428,272,516,366),'main':(60,30,300,262)}
def cut(c,k):
    a=np.asarray(c).astype(int)
    bg=(a.min(axis=2)>222)&((a.max(axis=2)-a.min(axis=2))<34)&(a[:,:,0]>=a[:,:,2])
    lab,n=ndimage.label(bg)
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]); edge.discard(0)
    fg=~np.isin(lab,list(edge))
    fg=ndimage.binary_opening(fg,iterations=1)
    lab2,n2=ndimage.label(fg)
    sizes=ndimage.sum(fg,lab2,range(1,n2+1))
    keep=lab2==(int(np.argmax(sizes))+1)
    keep=ndimage.binary_fill_holes(keep) if k!='main' else keep
    al=Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.5))
    o=Image.fromarray(np.dstack([np.asarray(c),np.asarray(al)]).astype('uint8'),'RGBA')
    return o.crop(o.getbbox())
def hue(o,shift):
    a=np.asarray(o).astype(float)/255; r,g,b=a[...,0],a[...,1],a[...,2]
    mx=a[...,:3].max(-1); mn=a[...,:3].min(-1); d=mx-mn
    purple=(b>=r-0.02)&(b>g+0.03)&(d>0.06)
    outp=a.copy()
    ys,xs=np.nonzero(purple)
    for y,x in zip(ys,xs):
        h,s,v=colorsys.rgb_to_hsv(r[y,x],g[y,x],b[y,x]); h=(h+shift)%1
        outp[y,x,:3]=colorsys.hsv_to_rgb(h,min(1,max(s*1.7,0.42)),min(1,v*1.35+0.04))
    return Image.fromarray((outp*255).astype('uint8'),'RGBA')
sheet=Image.new('RGB',(1100,420),(90,140,110)); x=0
for k,b in boxes.items():
    o=cut(im.crop(b),k)
    if k=='main':
        o.save(f'{out}/main.png'); print(k,o.size); continue
    o=o.resize((o.size[0]*3,o.size[1]*3),Image.LANCZOS)
    for name,sh in (('p',0),('b',-0.12),('g',-0.42),('r',0.2)):
        v=hue(o,sh) if sh else o
        v.save(f'{out}/{k}_{name}.png')
        if k in('front','side'):
            sheet.paste(v.resize((v.size[0]//2,v.size[1]//2)),(x,10 if k=='front' else 150),v.resize((v.size[0]//2,v.size[1]//2))); x+=v.size[0]//2+6
    print(k,o.size)
    if k=='side': x=0
m=Image.open(f'{out}/main.png'); sheet.paste(m,(560,150),m)
x=0
for k in('back','q'):
    v=Image.open(f'{out}/{k}_p.png'); sheet.paste(v,(x+10,270-130+150),v) if False else sheet.paste(v.resize((v.size[0]//2,v.size[1]//2)),(820+x,10),v.resize((v.size[0]//2,v.size[1]//2))); x+=130
sheet.save('sheet2.png')
