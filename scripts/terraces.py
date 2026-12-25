"""Draws the terraces graphic. Run: python3 scripts/terraces.py
Writes src/terraces.js: the three stages for Home, and drawings made from single pieces."""
import json
import math
ALL={'knowledge','people','agents','value','learn'};LIT=set(ALL)
def col(part,on,off): return on if part in LIT else off
INK='#201e1d';C=.8660254
def P(x,y,z): return (C*(x-y), .5*(x+y)-z)
def pts(l): return ' '.join(f'{a:.1f},{b:.1f}' for a,b in l)
def poly(l,f,s=INK,w=1.3): return f'<polygon points="{pts(l)}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linejoin="round"/>'
TOP,LEFT,RIGHT='#fbfafa','#dedada','#c6c1c1'
def box(x0,x1,y0,y1,z0,z1,c=(TOP,LEFT,RIGHT),s=INK,w=1.3):
    return (poly([P(x0,y1,z1),P(x1,y1,z1),P(x1,y1,z0),P(x0,y1,z0)],c[1],s,w)+   # faces +y (left-front)
            poly([P(x1,y0,z1),P(x1,y1,z1),P(x1,y1,z0),P(x1,y0,z0)],c[2],s,w)+   # faces +x (right-front)
            poly([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],c[0],s,w))
D,A,H,H2,W=138,50,84,122,14
def platform(cx,cy,z): return box(cx-A,cx+A,cy-A,cy+A,z-8,z)
def stairs(axis,fixed,a,b,za,zb,n):
    """steps from a (height za) to b (height zb) along axis; drawn back to front"""
    out=[]
    for i in range(n):
        t0,t1=a+(b-a)*i/n,a+(b-a)*(i+1)/n; z=za+(zb-za)*(i+1)/(n+1); lo,hi=min(t0,t1),max(t0,t1)
        out.append((lo, box(lo,hi,fixed-W,fixed+W,z-9,z,w=1) if axis=='x' else box(fixed-W,fixed+W,lo,hi,z-9,z,w=1)))
    return ''.join(s for _,s in sorted(out,key=lambda k:k[0]))
def disc(radii):
    o='';n=len(radii)
    for i,r in enumerate(radii):
        zt=-(n-1-i)*9; rx,ry=r*1.2247,r*.7071; y=-zt
        o+=f'<path d="M{-rx:.1f},{y:.1f}v9a{rx:.1f},{ry:.1f} 0 0 0 {2*rx:.1f},0v-9z" fill="{col('knowledge','#4c6585','#c6c1c1')}" stroke="{col('knowledge','#2e445f','#7d7979')}" stroke-width="1.3"/><ellipse cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{col('knowledge','#9fafc3','#eae9e9')}" stroke="{col('knowledge','#2e445f','#7d7979')}" stroke-width="1.3"/>'
    return o
def person(x,y):
    return (f'<g transform="translate({x:.1f} {y:.1f})"><ellipse rx="13" ry="6" fill="#d7d3d3"/><g fill="{col('people','#5a3cff','#bab6b6')}"><circle cy="-60" r="6.4"/>'
     '<path d="M-6-51.500h12c3.300 0 5.300 2 5.500 5.200l1 17.300c.2 3.400-3.900 3.700-4.200.6l-1.300-13.400-.6 14.300L6-3c0 4-5 4-5.300.3L0-23-.7-2.700C-1 1-6 1-6-3l-1.400-24.500L-8-41.800l-1.300 13.400c-.3 3.100-4.400 2.800-4.200-.6l1-17.300c.2-3.200 3.200-5.200 6.500-5.200z"/></g></g>')
def cube(x,y,s=15):
    a,b=s*C,s*.5
    return (f'<g transform="translate({x:.1f} {y:.1f})" stroke="{col('agents','#006b73','#7d7979')}" stroke-width="1.3" stroke-linejoin="round"><path d="M0,0L{-a:.1f},{-b}v{-s}L0,{-s}z" fill="{col('agents','#4fabb2','#d7d3d3')}"/><path d="M0,0L{a:.1f},{-b}v{-s}L0,{-s}z" fill="{col('agents','#008892','#bab6b6')}"/><path d="M0,{-s}L{-a:.1f},{-s-b}L0,{-2*s}L{a:.1f},{-s-b}z" fill="{col('agents','#bfe2e4','#f3f2f2')}"/></g>')
def ribbon(s,c1,c2,e,w0,w1):
    L,R=[],[]
    for i in range(33):
        t=i/32;u=1-t
        x=u**3*s[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t**3*e[0]; y=u**3*s[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t**3*e[1]
        dx=3*u*u*(c1[0]-s[0])+6*u*t*(c2[0]-c1[0])+3*t*t*(e[0]-c2[0]); dy=3*u*u*(c1[1]-s[1])+6*u*t*(c2[1]-c1[1])+3*t*t*(e[1]-c2[1])
        n=math.hypot(dx,dy) or 1; w=(w0+(w1-w0)*t)/2; L.append((x-dy/n*w,y+dx/n*w)); R.append((x+dy/n*w,y-dx/n*w))
    return f'<polygon points="{pts(L+R[::-1])}"/>'
def value(starts,j,tip,w):
    o=''
    for s in starts: o+=f'<ellipse cx="{s[0]}" cy="{s[1]}" rx="8" ry="4.600"/>'+ribbon(s,(s[0]+(j[0]-s[0])*.55,s[1]-8),(j[0],j[1]+(s[1]-j[1])*.5),j,4,w)
    x,y=tip;h=w*1.25
    o+=f'<path d="M{x-w/2},{j[1]+.5}V{y+h*1.5}H{x-h}L{x},{y}L{x+h},{y+h*1.5}H{x+w/2}V{j[1]+.5}z"/>'
    return f'<g fill="#f3f2f2" stroke="#f3f2f2" stroke-width="4" stroke-linejoin="round">{o}</g><g fill="{col('value','#c16400','#c6c1c1')}">{o}</g>'
def learn(d,end,ang,k):
    a=math.radians(ang);x,y=end
    q=[(x-11*math.cos(a+s),y-11*math.sin(a+s)) for s in(.5,-.5)]
    c=col('learn','#2e445f','#bab6b6')
    o=(f'<path id="lp{k}" d="{d}" fill="none" stroke="{c}" stroke-width="3" stroke-linecap="round"/><path d="M{q[0][0]:.1f},{q[0][1]:.1f}L{x},{y}L{q[1][0]:.1f},{q[1][1]:.1f}" fill="none" stroke="{c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>')
    return o
pl,pr,pt=P(-D,0,H),P(0,-D,H),P(-D,-D,H2)
def down_l(): return stairs('x',0,-D+A,-W-2,H,0,8)
def down_r(): return stairs('y',0,-D+A,-W-2,H,0,8)
def up_l(): return stairs('y',-D,-A,-D+A,H,H2,4)
def up_r(): return stairs('x',-D,-A,-D+A,H,H2,4)
def pair(p,m=1): return person(p[0]-28*m,p[1]+3)+cube(p[0]+12*m,p[1]+27)
def svg(k,vb,alt,body): return f'<svg viewBox="{vb}" role="img" aria-label="{alt}">{body}</svg>'
def label(x,y,t): return f'<text x="{x}" y="{y}" text-anchor="middle" font-size="23" font-weight="800" letter-spacing="-.3" fill="#201e1d">{t}</text>' if t else ''
def crawl(k,t='Value created'): return svg(k,'-222 -290 490 342','One terrace where a person and an AI agent work side by side, standing on shared knowledge. Value rises from the terrace, and what is learned goes back into the knowledge.',
 disc([54])+platform(-D,0,H)+down_l()+pair(pl)+value([(pl[0]+28,pl[1]-8)],(-22,-205),(-22,-252),9)+learn('M-4,-222C60,-222 118,-160 118,-90C118,-45 100,-18 76,-4',(76,-4),148,k)+label(-22,-264,t))
def walk(k,t='Value scales'): return svg(k,'-222 -400 490 474','Two terraces, each with a person and an AI agent, on a wider base of shared knowledge. Value from both joins and rises, and learning returns to the base.',
 disc([74,56])+platform(-D,-D,H2)+up_l()+platform(-D,0,H)+down_l()+pair(pt)+pair(pl)+value([(pl[0]+32,pl[1]-6),(pt[0]+30,pt[1]-8)],(98,-305),(98,-362),12)+learn('M120,-325C190,-300 214,-220 206,-140C200,-75 165,-20 103,4',(103,4),158,k)+label(98,-374,t))
def run(k,t='Value compounds'): return svg(k,'-222 -428 490 528' if t else '-222 -400 490 500','Three connected terraces, each with a person and an AI agent, on the widest base of shared knowledge. Value from all three joins into one large arrow, and learning returns to the base.',
 disc([98,78,58])+platform(-D,-D,H2)+up_l()+up_r()+platform(-D,0,H)+platform(0,-D,H)+down_l()+down_r()+pair(pt)+pair(pl)+pair(pr,-1)+value([(pl[0]+32,pl[1]-6),(pr[0]-2,pr[1]-14),(pt[0]+30,pt[1]-8)],(98,-318),(98,-390),17)+learn('M126,-348C214,-326 262,-250 258,-160C254,-80 208,-14 134,10',(134,10),160,k)+label(98,-402,t))
def key(b,vb): return f'<svg viewBox="{vb}" aria-hidden="true">{b}</svg>'
KEY=[(key(disc([22]),'-30 -20 60 48'),'Shared knowledge'),(key(person(0,0),'-20 -70 40 78'),'Your people'),(key(cube(0,0),'-18 -34 36 38'),'AI agents'),
 (key('<path d="M-26,0H24M14,-9L25,0L14,9" fill="none" stroke="#2e445f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>','-30 -14 60 28'),'What you learn goes back in')]
STAGE=dict(crawl=crawl('c'),walk=walk('w'),run=run('r'))
# ---- drawings built from single pieces: circles are knowledge, figures are people, cubes are agents
def art(b,vb='-90 -78 180 140'): return f'<svg viewBox="{vb}" aria-hidden="true">{b}</svg>'
def pile(x,y,s):
    b=s*.5;a=s*C
    return ''.join(cube(x+dx,y+dy,s) for dx,dy in((0,-2*b),(-a,-b),(a,-b),(0,0),(0,-1.5*s)))
def up(x,h,w): return f'<ellipse cx="{x}" cy="52" rx="{w*1.3:.1f}" ry="{w*.42:.1f}" fill="#d7d3d3"/><path fill="#c16400" d="M{x-w/2},52V{52-h+w*1.5:.1f}H{x-w*1.2:.1f}L{x},{52-h}L{x+w*1.2:.1f},{52-h+w*1.5:.1f}H{x+w/2}V52z"/>'
def line(p): return f'<polyline points="{pts(p)}" fill="none" stroke="#2e445f" stroke-width="2.5" stroke-linejoin="round"/>'
def big(b,k,x=0,y=0): return f'<g transform="translate({x} {y}) scale({k})">{b}</g>'
PARTS=dict(knowledge=art(big(disc([66,48,30]),1,0,-16)),
 people=art(big(person(-27,-6)+person(27,-6)+person(0,8),1.35,0,38)),
 agents=art(pile(0,50,29)),
 value=art(''.join(up(x,h,w) for x,h,w in((-50,44,11),(-6,82,16),(48,124,22)))))
W='-150 -112 300 200'
STEPS=dict(crawl=art(disc([84])+person(-24,4)+cube(26,14,17),W),
 walk=art(box(-78,78,-78,78,-9,0)+person(-72,6)+person(74,2)+pile(0,46,21),W),
 run=art('<g transform="translate(0 -12)">'+disc([112,96])+line([(-78,4),(0,-36),(78,4),(0,44),(-78,4)])+line([(-78,4),(78,4)])+line([(0,-36),(0,44)])+cube(0,-28,14)+person(-78,6)+person(78,6)+cube(0,12,14)+cube(0,52,14)+'</g>',W))
V='-46 -70 92 80'
WHO=[art(person(0,0),V),art(person(-12,0)+cube(17,2,9),V),art(cube(-16,3,15)+person(18,0),V),art(cube(0,3,16),V)]
open('src/terraces.js','w').write('// Made by scripts/terraces.py. Change the drawings there.\n'+''.join(f'export const {n} = {json.dumps(v)};\n' for n,v in(('STAGE',STAGE),('KEY',KEY),('PARTS',PARTS),('STEPS',STEPS),('WHO',WHO))))
