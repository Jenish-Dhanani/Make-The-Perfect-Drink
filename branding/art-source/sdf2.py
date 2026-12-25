exec(open('sdf.py').read().split('# ---- bear')[0])
import math
# star: rounded five-point prism, puffed in the middle
lo,hi,v=(-.62,-.32,-.62),(.62,.33,.62),.011;P=grid(lo,hi,v);x,y,z=P[...,0],P[...,1],P[...,2]
a=np.arctan2(x,z);r=np.hypot(x,z);s=2*math.pi/5;a=np.abs((a+s/2)%s-s/2);px,pz=r*np.sin(a),r*np.cos(a)
A=np.array([0,.40]);B=np.array([.215*math.sin(s/2),.215*math.cos(s/2)]);e=B-A;t=np.clip(((px-A[0])*e[0]+(pz-A[1])*e[1])/(e@e),0,1);d=np.hypot(px-A[0]-t*e[0],pz-A[1]-t*e[1]);sg=np.sign((px-A[0])*e[1]-(pz-A[1])*e[0]);d2=-d*sg if ((0-A[0])*e[1]-(0-A[1])*e[0])>0 else d*sg
w=np.stack([d2,np.abs(y)-.07],-1);save('star.npz',np.sqrt((np.maximum(w,0)**2).sum(-1))+np.minimum(w.max(-1),0)-.095,lo,v)
# donut
q=np.hypot(np.hypot(x,z)-.30,y);save('donut.npz',q-.175,lo,v)
# fish: body, tail fan, top fin
S=P.copy();S[...,2]=np.abs(S[...,2]);d=ell(P,(-.10,0,0),(.36,.17,.25));d=smin(d,cap(S,(.24,0,.02),(.47,0,.20),.07,.10),.09);d=smin(d,ell(P,(-.06,0,.22),(.17,.06,.13)),.06);save('fish.npz',d,lo,v)
save('ball.npz',ell(P,(0,0,0),(.42,.31,.42)),lo,v)
