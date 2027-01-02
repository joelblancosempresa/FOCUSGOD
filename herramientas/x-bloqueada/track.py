import cv2,numpy as np
c=cv2.VideoCapture('g.mp4');Q=[];ok,f=c.read();rng=np.random.default_rng(0)
def line(u,v):  # v=a*u+b con RANSAC
    u=np.array(u,float);v=np.array(v,float);best=None;n=-1
    for _ in range(250):
        i,j=rng.integers(0,len(u),2)
        if abs(u[i]-u[j])<60: continue
        a=(v[i]-v[j])/(u[i]-u[j]);b=v[i]-a*u[i];k=abs(a*u+b-v)<2
        if k.sum()>n:n=k.sum();best=k
    return (*np.polyfit(u[best],v[best],1),n/len(u))
while ok:
    F=f.astype(int);g=((F[...,1]-np.maximum(F[...,0],F[...,2]))>45)&(F[...,1]>150)
    m=cv2.morphologyEx(g.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5)))
    n,l,s,_=cv2.connectedComponentsWithStats(m);m=np.isin(l,[i for i in range(1,n) if s[i,4]>3000])
    ys=np.where(m.sum(1)>60)[0];xs=np.where(m.sum(0)>60)[0];y0,y1,x0,x1=ys[0],ys[-1],xs[0],xs[-1]
    R=range(y0+60,y1-60,3);L=line(list(R),[np.argmax(m[y]) if m[y].any() else 0 for y in R]);Rr=line(list(R),[1919-np.argmax(m[y][::-1]) for y in R])
    C=range(x0+90,x1-130,3);T=line(list(C),[np.argmax(m[:,x]) for x in C]);pb=[(x,1079-np.argmax(m[::-1,x])) for x in C];pb=[p for p in pb if p[1]<1076]
    B=line(*zip(*pb)) if len(pb)>60 else (0,1e4,0)
    def X(v,h): y=(h[0]*v[1]+h[1])/(1-h[0]*v[0]); return [v[0]*y+v[1],y]
    Q.append([X(L,T),X(Rr,T),X(Rr,B),X(L,B),[L[2],Rr[2]],[T[2],B[2]]]);ok,f=c.read()
Q=np.array(Q);np.save('q.npy',Q);print(Q.shape);print(np.round(Q[::25].reshape(-1,12),2))
d=np.abs(np.diff(Q[:,:4],axis=0)).max((1,2));print('saltos',np.where(d>12)[0],d.max())
