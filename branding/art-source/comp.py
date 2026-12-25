import cv2,numpy as np,sys
pre,out=sys.argv[1],sys.argv[2]
# title: width share, centre x, centre y, tilt
P=dict(h=((1920,1080),.495,.265,.53,3),v=((800,1200),.90,.5,.762,2.5),g=((1024,500),.36,.228,.52,3),q=((800,800),.70,.5,.74,2.5))
logo=cv2.imread('logo.png',-1)
for k,((W,H),w,cx,cy,rot) in P.items():
    im=cv2.imread(f'{pre}_{k}.png')
    if im is None:continue
    im=cv2.resize(im,(W,H),interpolation=cv2.INTER_CUBIC if im.shape[1]<W else cv2.INTER_AREA)
    s=W*w/logo.shape[1];n=max(1,int(1/s));l=logo.astype(np.float32);l[...,:3]*=l[...,3:]/255;l=cv2.GaussianBlur(l,(0,0),.42/s)
    M=cv2.getRotationMatrix2D((logo.shape[1]/2,logo.shape[0]/2),rot,s);M[:,2]+=np.array([W*cx-logo.shape[1]/2,H*cy-logo.shape[0]/2]);l=cv2.warpAffine(l,M,(W,H),flags=cv2.INTER_LINEAR)
    a=l[...,3:]/255;sh=cv2.GaussianBlur(np.pad(a[...,0],((int(H*.012),0),(0,0)))[:H],(0,0),H*.014)[...,None]*.42
    f=im.astype(np.float32);f=f*(1-sh)+np.array([40,20,90],np.float32)*sh;f=l[...,:3]+f*(1-a);cv2.imwrite(f'{out}_{k}.png',np.clip(f,0,255).astype(np.uint8))
