HOLES=''
import os
if os.path.exists('holes.txt'):HOLES=open('holes.txt').read()
import math,sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
F=TTFont('../../assets/fonts/LilitaOne-Regular.ttf');G=F.getGlyphSet();CM=F.getBestCmap();U=F['head'].unitsPerEm
def word(t,size,cx,by,arc=0,track=0,rots=None,dys=None,skip_dot=False):
    """letters on a gentle arc, each with its own little lean; returns svg path data per letter"""
    k=size/U;adv=[G[CM[ord(c)]].width*k+track for c in t];W=sum(adv)-track;x=cx-W/2;out=[]
    for i,c in enumerate(t):
        n=CM[ord(c)]
        if c=='i' and skip_dot:n=CM.get(0x131,n)
        w=adv[i]-track;mx=x+w/2;u=(mx-cx)/(W/2);dy=arc*u*u+(dys[i] if dys else 0);r=math.radians((rots[i] if rots else 0)+arc*u*.05)
        p=SVGPathPen(G,ntos=lambda v:f'{v:.1f}');ca,sa=math.cos(r),math.sin(r)
        # glyph units -> centred -> rotated -> placed (y down)
        a=k*ca;b=k*sa;cc=k*sa;d=-k*ca;gx=G[n].width/2
        G[n].draw(TransformPen(p,(a,b,cc,d,mx-gx*a,by+dy-gx*b)));out.append((p.getCommands(),mx,by+dy,w,c));x+=adv[i]
    return out
def logo(mode='stack'):
    if mode=='stack':
        VB=(1500,1130)
        L1=word('Make the',205,735,235,arc=12,track=5,rots=[-3,-1,1,0,0,-1,1,3])
        L2=word('Perfect',430,750,590,arc=16,track=3,rots=[-4,2,-2,1,-1,2,4],dys=[0,2,-3,0,2,-2,0])
        L3=word('Drink',470,735,985,arc=-10,track=10,rots=[-3,2,0,-2,4],dys=[0,3,0,2,0],skip_dot=True)
    else:
        VB=(2720,760)
        L1=word('Make the',190,790,235,arc=0,track=5,rots=[-3,-1,1,0,0,-1,1,3])
        L2=word('Perfect',400,790,590,arc=0,track=3,rots=[-3,2,-2,1,-1,2,3]);L3=word('Drink',430,2105,592,arc=0,track=8,rots=[-3,2,0,-2,4],skip_dot=True)
    j=lambda L:' '.join(p for p,*_ in L);A,B,D=j(L1),j(L2),j(L3);ALL=[(A,40),(B,62),(D,62)]
    i=L3[2];s3=470 if mode=='stack' else 430;cs=s3*.245;cxi,cyi=i[1]+4,i[2]-s3*.685
    cube=lambda g,extra='':f'<g transform="translate({cxi:.0f} {cyi+g:.0f}) rotate(14)"><rect x="{-cs/2:.0f}" y="{-cs/2:.0f}" width="{cs:.0f}" height="{cs:.0f}" rx="{cs*.27:.0f}" {extra}/></g>'
    def lay(col,grow,dy,steps=1):
        o=''
        for k in range(steps):
            y=dy*(k+1)/steps if steps>1 else dy
            o+=f'<g transform="translate(0 {y:.1f})" fill="{col}" stroke="{col}" stroke-linejoin="round">'+''.join(f'<path d="{p}" stroke-width="{w+grow}"/>' for p,w in ALL)+cube(0,f'stroke-width="{62+grow}"')+'</g>'
        return o
    y3=L3[2][2];top=y3-s3*.72;lv=y3-s3*.40;x0=L3[0][1]-L3[0][3];x1=L3[-1][1]+L3[-1][3]
    pt=[(x0+(x1-x0)*q/90,lv+s3*.052*math.sin(q/90*math.pi*2*3.3+.6)+s3*.014*math.sin(q/90*41)) for q in range(91)]
    wave='M'+' L'.join(f'{a:.1f} {b:.1f}' for a,b in pt)
    wv2=wave+f' V{y3+90:.0f} H{x0:.0f} Z'
    import random;random.seed(8);st=(x1-x0)/6;bub=''.join(f'<circle cx="{random.uniform(x0+st*.4,x1-st*.4):.0f}" cy="{random.uniform(lv+50,y3-14):.0f}" r="{random.choice([5,7,9,12,15])}" fill="#fff" opacity=".{random.choice([5,6,8])}"/>' for _ in range(34))
    back='<path fill="#3d0a4a" d="M345 262H980V340H1290V600L1230 735H210V600H140V340H345Z"/>' +HOLES if mode=='stack' else ''
    face=f'''<path d="{A}" fill="url(#cream)"/><path d="{B}" fill="url(#cream)"/><path d="{D}" fill="#fff" stroke="#fff" stroke-width="17" stroke-linejoin="round"/><path d="{D}" fill="url(#glassy)"/>
    <g clip-path="url(#cd)"><path d="{wv2}" fill="url(#liq)"/><path d="{wave}" fill="none" stroke="#c9fbff" stroke-width="{s3*.026:.0f}"/>{bub}</g>'''
    # soft light along the top of every letter, a shade along the bottom: cut from the letter itself
    bev=''.join(f'<g clip-path="url(#{c})"><path d="{p}" fill="none" stroke="#fff" stroke-width="{w}" opacity=".85" transform="translate(0 {w*.42:.0f})" mask="url(#up{c})"/></g>' for p,c,w in ())
    cubeface=f'''<g transform="translate({cxi:.0f} {cyi:.0f}) rotate(14)"><rect x="{-cs/2:.0f}" y="{-cs/2:.0f}" width="{cs:.0f}" height="{cs:.0f}" rx="{cs*.27:.0f}" fill="url(#ice)"/><rect x="{-cs*.40:.0f}" y="{-cs*.40:.0f}" width="{cs*.8:.0f}" height="{cs*.8:.0f}" rx="{cs*.2:.0f}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="{cs*.05:.0f}"/><path d="M{-cs*.27:.0f} {-cs*.02:.0f} v{-cs*.12:.0f} q0 {-cs*.13:.0f} {cs*.13:.0f} {-cs*.13:.0f} h{cs*.12:.0f}" fill="none" stroke="#fff" stroke-width="{cs*.10:.0f}" stroke-linecap="round"/></g>'''
    stops=''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in [(0,'#14cfff'),(.22,'#2b6bff'),(.44,'#9a2bff'),(.66,'#ff2a9d'),(.84,'#ff6a1f'),(1,'#ffb800')])
    yb=lambda L,s:(L[0][2]-s*.72,L[0][2]+s*.02)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VB[0]} {VB[1]}" role="img" aria-label="Make the Perfect Drink"><defs>
    <linearGradient id="cream" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#fff"/><stop offset=".62" stop-color="#fff6cf"/><stop offset="1" stop-color="#ffdc6b"/></linearGradient>
    <linearGradient id="glassy" gradientUnits="userSpaceOnUse" x1="0" y1="{top:.0f}" x2="0" y2="{lv+30:.0f}"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9f8ff"/></linearGradient>
    <linearGradient id="liq" gradientUnits="userSpaceOnUse" x1="0" y1="{lv-s3*.05:.0f}" x2="0" y2="{y3+8:.0f}">{stops}</linearGradient>
    <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe03a"/><stop offset=".35" stop-color="#ff4f7b"/><stop offset=".65" stop-color="#b32bff"/><stop offset="1" stop-color="#1fb8ff"/></linearGradient>
    <clipPath id="cd"><path d="{D}"/></clipPath></defs>
    {back}{lay('#3d0a4a',44,0)}{lay('#3d0a4a',44,34,8)}{lay('#a80f5c',0,20,5)}{lay('#f0186f',0,0)}
    <g fill="#8d0b50" transform="translate(0 13)"><path d="{A}" transform="translate(0 -4)"/><path d="{B}"/><path d="{D}" stroke="#8d0b50" stroke-width="17" stroke-linejoin="round"/></g>{face}{cubeface}</svg>'''
open('logo.svg','w').write(logo());open('logo_wide.svg','w').write(logo('wide'))
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,(w,h) in dict(logo=(3000,2260),logo_wide=(4080,1140)).items():
        g=b.new_page(viewport=dict(width=w,height=h));g.set_content(f'<style>*{{margin:0}}svg{{width:{w}px;height:{h}px;display:block}}</style>'+open(n+'.svg').read());g.screenshot(path=n+'_raw.png',omit_background=True)
import cv2,numpy as np
for n in('logo','logo_wide'):
    a=cv2.imread(n+'_raw.png',-1);ys,xs=np.where(a[...,3]>0);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];print(n,a.shape,ys.min(),xs.min());cv2.imwrite(n+'.png',a)
bg=np.full((1130,1500,3),(20,200,255),np.uint8);l=cv2.resize(cv2.imread('logo_raw.png',-1),(1500,1130),interpolation=cv2.INTER_AREA).astype(float);al=l[...,3:]/255;cv2.imwrite('lg.jpg',l[...,:3]*al+bg*(1-al))
