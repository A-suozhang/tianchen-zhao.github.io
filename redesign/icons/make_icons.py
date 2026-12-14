# Unified glyphs for works without a proper logo: 64x64 grid, cobalt solids + outline, one highlight.
import os
OUT=os.path.join(os.path.dirname(__file__),'..','preview','assets','works')
C='#2338d8'; L='#9fb0f5'; H='#0a1675'
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{body}</svg>'
I={}
# StreamingVLA: frames streaming into an action chevron
I['streamingvla']=svg(f'''<rect x="6" y="20" width="10" height="24" rx="2" fill="{L}"/><rect x="19" y="18" width="11" height="28" rx="2" fill="{L}" opacity="1"/>
<rect x="33" y="16" width="12" height="32" rx="2" fill="{C}"/><path d="M50 22l9 10-9 10" fill="none" stroke="{H}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>''')
# Ada3D: isometric cube, only some voxels computed
def cube(x,y,s,top,left,right):
    h=s*0.5; w=s*0.87
    return (f'<path d="M{x} {y-h}l{w} {h}-{w} {h}-{w}-{h}z" fill="{top}"/>'
            f'<path d="M{x-w} {y}l{w} {h}v{s}l-{w}-{h}z" fill="{left}"/>'
            f'<path d="M{x+w} {y}l-{w} {h}v{s}l{w}-{h}z" fill="{right}"/>')
I['ada3d']=svg(f'<path d="M32 6l22 12.7v25.4L32 56.8 10 44.1V18.7z" fill="none" stroke="{L}" stroke-width="2.5" stroke-linejoin="round"/>'+cube(32,30,14,'#c9d3fb',C,H))
# CodedVTR: sparse voxel grid indexed by a small codebook
cells=''.join(f'<rect x="{6+j*12}" y="{6+i*12}" width="9" height="9" rx="1.5" fill="{(H if (i,j)==(1,2) else C) if (i,j) in [(0,1),(1,2),(2,0),(3,3),(1,0)] else L}" opacity="{1 if (i,j) in [(0,1),(1,2),(2,0),(3,3),(1,0)] else .45}"/>' for i in range(4) for j in range(4))
I['codedvtr']=svg(cells+f'<rect x="54" y="6" width="5" height="45" rx="2" fill="{L}"/><rect x="54" y="18" width="5" height="9" rx="2" fill="{H}"/>')
# db-SP: two balanced stacks across GPUs
def stack(x,hs,col): 
    y=56; out=''
    for k,h in enumerate(hs): y-=h+2; out+=f'<rect x="{x}" y="{y}" width="20" height="{h}" rx="2" fill="{col[k%len(col)]}"/>'
    return out
I['db-sp']=svg(stack(8,[14,10,16],[C,L,C])+stack(36,[16,14,10],[L,C,L])+f'<path d="M4 12h56" stroke="{H}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>')
# DyPIM: memory chip with compute inside
pins=''.join(f'<rect x="{17+k*10}" y="4" width="4" height="8" rx="1" fill="{L}"/><rect x="{17+k*10}" y="52" width="4" height="8" rx="1" fill="{L}"/><rect x="4" y="{17+k*10}" width="8" height="4" rx="1" fill="{L}"/><rect x="52" y="{17+k*10}" width="8" height="4" rx="1" fill="{L}"/>' for k in range(3))
I['dypim']=svg(pins+f'<rect x="12" y="12" width="40" height="40" rx="5" fill="{C}"/><path d="M35 18l-11 16h9l-4 12 11-16h-9z" fill="#fff"/>')
# DSA: per-layer sparsity allocation under a budget line
bars=''.join(f'<rect x="{6+k*11}" y="{56-h}" width="8" height="{h}" rx="2" fill="{H if k==2 else C}"/>' for k,h in enumerate([20,34,44,26,14]))
I['dsa']=svg(bars+f'<path d="M3 24h58" stroke="{L}" stroke-width="2.5" stroke-dasharray="4 3"/>')
for k,v in I.items(): open(os.path.join(OUT,k+'.svg'),'w').write(v)
print('ok',list(I))
