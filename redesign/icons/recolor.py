# Recolor original project logos into the site's cobalt palette (keep their shapes).
# ink = distance from the logo's own background color; darker source pixels get the deeper blue.
import os
from PIL import Image
SRC=os.path.join(os.path.dirname(__file__),'..','reference','second-version','works-v15')
OUT=os.path.join(os.path.dirname(__file__),'..','preview','assets','works')
C=(35,56,216); H=(10,22,117)
def recolor(name,out,thresh=.12):
    im=Image.open(os.path.join(SRC,name+'.png')).convert('RGBA')
    w,h=im.size; px=im.load()
    flat=Image.new('RGBA',im.size,(255,255,255,255)); flat.alpha_composite(im); fp=flat.load()
    bg=fp[1,1][:3]
    o=Image.new('RGBA',im.size,(0,0,0,0)); op=o.load()
    for y in range(h):
        for x in range(w):
            r,g,b,_=fp[x,y]
            d=max(abs(r-bg[0]),abs(g-bg[1]),abs(b-bg[2]))/255
            a=min(1,max(0,(d-thresh)/(.55-thresh)))
            if a<=0: continue
            lum=(.3*r+.59*g+.11*b)/255; t=min(1,max(0,1-lum*1.6))  # dark -> deep, colored/mid -> cobalt
            col=tuple(round(C[i]+(H[i]-C[i])*t) for i in range(3))
            op[x,y]=col+(round(255*a),)
    bb=o.getbbox(); o=o.crop(bb); w,h=o.size; s=max(w,h)
    c=Image.new('RGBA',(s,s),(0,0,0,0)); c.paste(o,((s-w)//2,(s-h)//2))
    c.resize((128,128),Image.LANCZOS).save(os.path.join(OUT,out+'.png'))
for n,o in [('naivert','naivert'),('ultrafast-bench','ultrafast-bench'),('paroattention','paro'),('vidit-q','vidit-q'),('mixdq','mixdq'),('flasheval','flasheval')]:
    recolor(n,o)
print('ok')
