# Cluster figures as blue monitor frames: cobalt linework, grid, scanlines, grain and small HUD readouts.
# Colors are CSS variables (--il-*) so the same SVG renders as a dark "screen" in dark mode and a
# pale cyanotype-like panel in light mode; glow and scanlines are switched per theme in style.css.
import os, random, re
OUT=os.path.join(os.path.dirname(__file__),'out'); os.makedirs(OUT,exist_ok=True)
W,H=320,180
BG0,BG1='var(--il-bg0)','var(--il-bg1)'; LINE='var(--il-line)'; HI='var(--il-hi)'; DIM='var(--il-dim)'; TXT='var(--il-txt)'
def varstyle(svg):
    # presentation attributes cannot take var(): move them into one style attribute per element
    def tag(m):
        t=m.group(0); props=re.findall(r' (fill|stroke|stop-color)="(var\([^)]*\))"',t)
        if not props: return t
        t=re.sub(r' (fill|stroke|stop-color)="var\([^)]*\)"','',t)
        st=';'.join(f'{k}:{v}' for k,v in props)
        return re.sub(r'(/?>)$',f' style="{st}"\\1',t,count=1)
    return re.sub(r'<[a-zA-Z][^<>]*>',tag,svg)
def plate(i,body,tl,tr,bl):
    return varstyle(f'''<svg class="illus" viewBox="0 0 {W} {H}" role="img" aria-label="{bl}">
<defs>
<radialGradient id="bg{i}" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="{BG0}"/><stop offset="1" stop-color="{BG1}"/></radialGradient>
<pattern id="sl{i}" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="1" class="sl"/></pattern>
<pattern id="gd{i}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="{DIM}" stroke-width=".4" opacity=".55"/></pattern>
<filter id="gl{i}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="gr{i}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="{i*7}"/><feColorMatrix values="0 0 0 0 .6  0 0 0 0 .7  0 0 0 0 1  0 0 0 .16 0"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg{i})"/><rect width="{W}" height="{H}" fill="url(#gd{i})"/>
<g font-family="'SF Mono',ui-monospace,Menlo,monospace"><g class="glow" filter="url(#gl{i})">{body}</g>{body}</g>
<rect width="{W}" height="{H}" fill="url(#sl{i})"/><rect class="grain" width="{W}" height="{H}" filter="url(#gr{i})"/>
<g font-family="'SF Mono',ui-monospace,Menlo,monospace" font-size="9" fill="{TXT}" letter-spacing=".08em">
<text x="12" y="17">{tl}</text><text x="{W-12}" y="17" text-anchor="end">{tr}</text><text x="12" y="{H-10}" opacity=".75">{bl}</text></g>
</svg>''')
r=lambda x,y,w,h,c=LINE,f='none',op=1,sw=1:f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{f}" stroke="{c}" stroke-width="{sw}" opacity="{op}"/>'
L=lambda x1,y1,x2,y2,c=LINE,op=1,da='':f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="1" opacity="{op}" {"stroke-dasharray=%s" % repr(da) if da else ""}/>'
T=lambda x,y,s,a='start',c=TXT,sz=8.5:f'<text x="{x}" y="{y}" text-anchor="{a}" fill="{c}" font-size="{sz}" letter-spacing=".06em">{s}</text>'

# 1. FUSE: kernels with launch gaps vs one persistent kernel; token arrives earlier
b=[]; x0=36
b.append(T(x0,52,'KERNELS'))
x=x0
for w in [20,13,27,11,24,15,18,13]:
    b.append(r(x,58,w,13)); x+=w+8
e1=x-8; b.append(r(e1+6,58,13,13,HI))
b.append(T(x0,103,'MEGAKERNEL'))
e2=x0+150; b.append(r(x0,109,e2-x0,13,LINE,LINE,.85,0)); b.append(r(e2+6,109,13,13,HI,HI,1,0))
b.append(L(e2+12.5,127,e2+12.5,140,TXT,.8,'2 2')); b.append(L(e1+12.5,76,e1+12.5,140,TXT,.8,'2 2'))
b.append(L(e2+12.5,138,e1+12.5,138,HI,1)); b.append(T((e1+e2)/2+12.5,150,'Δt','middle',HI,9))
open(os.path.join(OUT,'infer.svg'),'w').write(plate(1,''.join(b),'FIG.01 // FUSE','LAUNCH GAPS 7 → 0','persistent kernel · batch 1'))

# 2. REORDER: scattered attention -> block-sparse, two precisions
random.seed(3); b=[]
def mat(ox,oy,s,cells):
    out=[r(ox,oy,s,s,LINE,'none',.9)]; c=s/8
    for i,j,k in cells:
        if k=='dot': out.append(r(ox+j*c+2,oy+i*c+2,c-4,c-4,'none',LINE,.45,0))
        elif k=='q8': out.append(r(ox+j*c+1.5,oy+i*c+1.5,c-3,c-3,'none',LINE,.95,0))
        elif k=='q4': out.append(r(ox+j*c+1.5,oy+i*c+1.5,c-3,c-3,LINE,'none',.9,.8))
        elif k=='hi': out.append(r(ox+j*c+1.5,oy+i*c+1.5,c-3,c-3,'none',HI,1,0))
    return out
s=88; oy=36
cells=[(i,j,'dot') for i,j in random.sample([(i,j) for i in range(8) for j in range(8)],22)]
b+=mat(34,oy,s,cells)
b.append(f'<path d="M140 80 h36 m-6 -5 l6 5 -6 5" stroke="{HI}" fill="none" stroke-width="1"/>'); b.append(T(158,72,'π','middle',HI,10))
blk=[]
for a,z,k in [(0,3,'q8'),(3,5,'q4'),(5,8,'q8')]:
    blk+=[(i,j,k) for i in range(a,z) for j in range(a,z)]
blk+=[(1,5,'hi'),(6,2,'q4')]
b+=mat(198,oy,s,blk)
b.append(T(34,140,'ATTN')); b.append(T(198,140,'ATTN[π,π]'))
open(os.path.join(OUT,'visualgen.svg'),'w').write(plate(2,''.join(b),'FIG.02 // REORDER','SPARSE ▮ INT8 ▯ INT4','tokens reordered → blocks'))

# 3. SKIP: isometric voxel grid, a few occupied
b=[]
def iso(x,y,z,s=15): return 160+(x-z)*s*0.87, 52+(x+z)*s*0.5-y*s
N=6
for k in range(N+1):
    a,c=iso(k,0,0),iso(k,0,N); b.append(L(*a,*c,DIM,.9))
    a,c=iso(0,0,k),iso(N,0,k); b.append(L(*a,*c,DIM,.9))
def cube(x,y,z,hi=False):
    p=lambda a,b_,c:iso(x+a,y+b_,z+c); col=HI if hi else LINE
    faces=[([p(0,1,0),p(1,1,0),p(1,1,1),p(0,1,1)],.35),([p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1)],.18),([p(1,0,0),p(1,0,1),p(1,1,1),p(1,1,0)],.08)]
    return ''.join('<polygon points="'+' '.join(f'{u:.1f},{v:.1f}' for u,v in pts)+f'" fill="{col}" fill-opacity="{op}" stroke="{col}" stroke-width=".9" stroke-linejoin="round"/>' for pts,op in faces)
occ=[(1,0,1),(1,0,2),(2,0,2),(4,0,3),(4,1,3),(2,0,4),(3,0,5)]
for v in sorted(occ,key=lambda v:(v[0]+v[2],v[1])): b.append(cube(*v,hi=v==(4,1,3)))
open(os.path.join(OUT,'perception.svg'),'w').write(plate(3,''.join(b),'FIG.03 // SKIP','OCCUPANCY 7 / 216','compute only where points are'))
print('ok')
