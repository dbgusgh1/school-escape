import sys
from PIL import Image
import numpy as np
from scipy import ndimage
src=sys.argv[1]; out=sys.argv[2]
im=Image.open(src).convert('RGB')
boxes={'main':(0,28,190,548),'front':(262,58,332,252),'side':(338,58,402,252),'back':(406,58,470,252),'side2':(476,58,536,252)}
sheet=Image.new('RGB',(900,560),(90,140,110))
x=0
for k,b in boxes.items():
    c=im.crop(b); a=np.asarray(c).astype(int)
    bg=(a.min(axis=2)>205)&((a.max(axis=2)-a.min(axis=2))<40)
    lab,n=ndimage.label(bg)
    edge=set(lab[0,:])|set(lab[-1,:])|set(lab[:,0])|set(lab[:,-1]); edge.discard(0)
    mask=np.isin(lab,list(edge))
    fg=~mask
    lab2,n2=ndimage.label(fg)
    sizes=ndimage.sum(fg,lab2,range(1,n2+1))
    keep=np.isin(lab2,[i+1 for i,s in enumerate(sizes) if s>=sizes.max()*0.05])
    alpha=(keep*255).astype('uint8')
    alpha=np.asarray(Image.fromarray(alpha).filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(0.6)))
    rgba=np.dstack([np.asarray(c),alpha]).astype('uint8')
    o=Image.fromarray(rgba,'RGBA')
    bb=o.getbbox(); o=o.crop(bb)
    o.save(f'{out}/{k}.png'); print(k,o.size)
    sc=520/o.size[1] if k=='main' else 2.5
    p=o.resize((int(o.size[0]*sc),int(o.size[1]*sc)),Image.LANCZOS)
    sheet.paste(p,(x,10),p); x+=p.size[0]+10
sheet.save('sheet.png')
