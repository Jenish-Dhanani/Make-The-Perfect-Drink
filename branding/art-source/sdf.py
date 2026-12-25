import numpy as np
from skimage.measure import marching_cubes
rng=np.random.default_rng(5)
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def ell(P,c,r,R=None):
    q=P-np.array(c,np.float32)
    if R is not None:q=q@np.array(R,np.float32)
    r=np.array(r,np.float32);k0=np.sqrt(((q/r)**2).sum(-1));k1=np.sqrt(((q/(r*r))**2).sum(-1))+1e-6;return k0*(k0-1)/k1
def cap(P,a,b,ra,rb):
    a=np.array(a,np.float32);b=np.array(b,np.float32);ba=b-a;pa=P-a;h=np.clip((pa@ba)/(ba@ba),0,1);return np.sqrt(((pa-h[...,None]*ba)**2).sum(-1))-(ra+(rb-ra)*h)
def grid(lo,hi,v):
    ax=[np.arange(l,h,v,np.float32) for l,h in zip(lo,hi)];return np.stack(np.meshgrid(*ax,indexing='ij'),-1)
def save(n,d,lo,v):
    V,F,_,_=marching_cubes(d,0);V=V*v+np.array(lo);np.savez(n,V=V.astype('f4'),F=F[:,::-1].astype('i4'));print(n,len(V),len(F))
# ---- bear, facing -Y, arms thrown up ----
lo,hi,v=(-.95,-.62,-1.0),(.95,.62,1.05),.0135
P=grid(lo,hi,v);S=P.copy();S[...,0]=np.abs(S[...,0])
d=ell(P,(0,0,-.30),(.40,.33,.43))
d=smin(d,ell(P,(0,-.02,.36),(.50,.42,.43)),.10)
d=smin(d,ell(S,(.36,.03,.71),(.175,.115,.175)),.06)
d=smin(d,cap(S,(.30,-.02,-.08),(.66,-.10,.20),.15,.155),.07)
d=smin(d,cap(S,(.20,-.05,-.60),(.34,-.22,-.80),.175,.175),.07)
d=smin(d,ell(P,(0,-.36,.25),(.205,.13,.145)),.05)
ear=ell(S,(.36,-.10,.71),(.10,.07,.10));d=-smin(-d,ear,.03)      # inner ear dish
mouth=ell(P,(0,-.485,.135),(.092,.085,.078));d=-smin(-d,mouth,.02)
save('bear.npz',d,lo,v)
# ---- drink with crown splash ----
H0,Rb,Rt,H=1.62,.70,1.0,2.25
lo,hi,v=(-2.3,-2.3,.16),(2.3,2.3,3.6),.0152
P=grid(lo,hi,v);x,y,z=P[...,0],P[...,1],P[...,2];r=np.sqrt(x*x+y*y);th=np.arctan2(y,x)
wall=Rb+(Rt-Rb)*(z/H)+.004
surf=H0+.05*np.sin(3*x+1)*np.cos(2.6*y)+.03*np.sin(6*x-2*y)+.10*np.exp(-((r-.72)/.16)**2)-.16*np.exp(-(r/.4)**2)
body=-smin(-(r-wall),-(z-surf),.05);body=np.maximum(body,.20-z);body=-smin(-body,-( .20-z),.12) if False else body
# corner rounding at base
body=np.maximum(body,-(z-.20))
h=np.clip(z-H0,0,3)
N=13;ang=np.sort(np.linspace(0,2*np.pi,N,endpoint=False)+rng.uniform(-.17,.17,N));ht=rng.uniform(1.0,1.45,N);ht[::3]*=1.18
ht*=1-.34*np.exp(-(np.abs((ang+np.pi/2+np.pi)%(2*np.pi)-np.pi)/.75)**2)
def adiff(a,b):return np.abs((a-b+np.pi)%(2*np.pi)-np.pi)
hm=np.full_like(r,.86)-.18*np.exp(-(adiff(th,-np.pi/2)/.8)**2)
for a,t in zip(ang,ht):hm=np.maximum(hm,.70+(t-.70)*np.exp(-(adiff(th,a)/.17)**2))
rs=.78+.80*np.maximum(h-.42,0)**1.2+.02*np.sin(5*th+3*h);tk=.075-.02*np.clip(h/1.1,0,1)
sheet=np.maximum(np.abs(r-rs)*.90-tk,(h-hm)*.55);sheet=np.where(z<H0-.05,9,sheet)
d=smin(body,sheet,.10)
for a,t in zip(ang,ht):
    R=.78+.80*max(t-.42,0)**1.2;c=(R*np.cos(a),R*np.sin(a),H0+t);b=rng.uniform(.09,.145);d=smin(d,ell(P,c,(b,b,b*1.15)),.07)
drops=[]
for i in range(30):
    a=ang[rng.integers(N)]+rng.normal(0,.12)
    if adiff(a,-np.pi/2)<.95:continue
    t=rng.uniform(1.0,1.75);R=.86+.85*max(t-.42,0)**1.2+rng.uniform(-.1,.12);s=rng.choice([.03,.04,.055,.075,.1],p=[.25,.25,.25,.17,.08])
    d=np.minimum(d,ell(P,(R*np.cos(a),R*np.sin(a),H0+t),(s,s,s*rng.uniform(1.0,1.35))))
save('drink.npz',d,lo,v)
# ---- a plump heart and a rounded cube ----
lo,hi,v=(-.6,-.4,-.6),(.6,.4,.6),.011
P=grid(lo,hi,v);S=P.copy();S[...,0]=np.abs(S[...,0])
save('heart.npz',smin(cap(S,(.17,0,.13),(.03,0,-.27),.235,.09),ell(S,(.19,0,.14),(.25,.2,.25)),.05),lo,v)
q=np.abs(P)-.22;save('cube.npz',np.sqrt((np.maximum(q,0)**2).sum(-1))+np.minimum(q.max(-1),0)-.125,lo,v)
