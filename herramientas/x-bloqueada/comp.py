import cv2,numpy as np,subprocess,sys
Q=np.load('q.npy')[:,:4].astype(np.float64);N=len(Q)
w=np.linalg.norm(Q[:,1]-Q[:,0],axis=1)
for a,b in((0,3),(1,2)):   # esquinas de abajo fuera de plano: se deducen del ancho de arriba
    v=(Q[:,b]-Q[:,a])/w[:,None];ok=(Q[:,2:4,1].max(1)<1100)&(abs(np.linalg.norm(v,axis=1)-np.median(np.linalg.norm(v,axis=1)))<.06)
    for k in(0,1): v[:,k]=np.interp(range(N),np.where(ok)[0],v[ok,k])
    Q[:,b]=Q[:,a]+v*w[:,None]
med=np.stack([np.median(Q[max(0,i-3):i+4],0) for i in range(N)]);bad=np.abs(Q-med).max((1,2))>9;print('corregidos',bad.sum())
Q[bad]=med[bad];g=np.exp(-np.arange(-4,5)**2/4.);g/=g.sum()
P=np.pad(Q,((4,4),(0,0),(0,0)),'edge');Q=sum(g[k]*P[k:k+N] for k in range(9))
W,H=750,1334;R=np.float32([[0,0],[W,0],[W,H],[0,H]])
feed,hdr,sh,ora=[cv2.imread(f'ui/{n}.png')[...,:3].astype(np.float32) for n in('feed','hdr','shield','ora')]
hm=~((hdr[...,1]>230)&(hdr[...,0]<40)&(hdr[...,2]<40))
LOG=[];T0,T1=int(sys.argv[1]),int(sys.argv[2]);BL,OR=int(sys.argv[3]),int(sys.argv[4])
c=cv2.VideoCapture('g.mp4')
ff=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 1920x1080 -r 25 -i - -vf scale=1280:720:flags=lanczos,eq=contrast=1.03:saturation=1.05 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart out.mp4'.split(),stdin=subprocess.PIPE)
ease=lambda t:1-(1-min(1,max(0,t)))**3
sc=0.;vel=0.;prev=None
for i in range(T1):
    ok,f=c.read()
    if i<T0: continue
    f=f.astype(np.float32);M=cv2.getPerspectiveTransform(Q[i].astype(np.float32),R);Mi=np.linalg.inv(M)
    r=cv2.warpPerspective(f,M,(W,H),flags=cv2.INTER_AREA);b,gr,rd=r[...,0],r[...,1],r[...,2]
    a=np.clip((gr-np.maximum(b,rd)+4)/44,0,1)                       # 1 = pantalla, 0 = dedo
    no=(a<.5).astype(np.uint8);n,l,s,ct=cv2.connectedComponentsWithStats(no)
    dedo=np.zeros_like(no)
    for k in range(1,n):
        x,y,ww,hh,ar=s[k]
        if ar>1500 and(x<=3 or x+ww>=W-3) and hh>60: dedo[l==k]=1
        elif 2500<ar<14000 and .7<ww/hh<1.4: LOG.append((ct[k][0],ct[k][1],ww,hh))
    piel=((rd-b)>20)&(rd>95)&(gr-rd<6)
    cerca=cv2.dilate(dedo,np.ones((9,9)))
    for(mx,my) in((114,112),(635,108),(379,666),(115,1216),(634,1216)):  # marcas de seguimiento
        cv2.circle(cerca,(mx,my),0,0)
        yy,xx=np.ogrid[:H,:W];d=(xx-mx)**2+(yy-my)**2<70**2
        p=cv2.morphologyEx((piel&d&(dedo>0)).astype(np.uint8),cv2.MORPH_OPEN,np.ones((11,11)))
        pc=cv2.morphologyEx(np.where(d,p,(a<.5)&(dedo>0)).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(61,61)));p=pc&d
        a=np.where(d,1-cv2.GaussianBlur(p.astype(np.float32),(0,0),3),a)
    a=np.where((cerca==0),1,a)
    # el pulgar de la derecha mueve el muro de X
    rt=np.where(dedo[:,W//3:W-90].sum(1)>6)[0];tip=rt[:40].mean() if len(rt)>40 else None
    if i<BL:
        if tip is not None and prev is not None and tip-prev<-1.5: vel=max(vel,min(34,-(tip-prev)*1.15))
        sc+=vel;vel*=.93
    prev=tip
    o=int(sc);u=feed[o:o+H].copy();u=u if len(u)==H else feed[-H:].copy()
    # cabecera y barra
    u=np.vstack([np.zeros((184,W,3),np.float32),feed[o:o+H-184]]);u[hm]=hdr[hm]
    e=ease((i-BL)/13)
    if e>0: y=int(H*(1-e));u=u*(1-.5*e);u[y:]=sh[:H-y]
    if i>=OR: k=ease((i-OR)/12);u=u*(1-k)+ora*(1+.05*np.sin((i-OR)/6))*k
    u=np.clip(u*.93+9,0,255)
    A=cv2.copyMakeBorder(a.astype(np.float32),6,6,6,6,cv2.BORDER_REPLICATE);U=cv2.copyMakeBorder(u.astype(np.float32),6,6,6,6,cv2.BORDER_REPLICATE)
    S=np.array([[1,0,-6],[0,1,-6],[0,0,1.]]);Mt=Mi@S
    al=cv2.warpPerspective(A,Mt,(1920,1080),flags=cv2.INTER_LINEAR);ui=cv2.warpPerspective(U,Mt,(1920,1080),flags=cv2.INTER_AREA)
    al=cv2.GaussianBlur(al,(0,0),.9)[...,None];ui=cv2.GaussianBlur(ui,(0,0),.7)
    zona=np.zeros((1080,1920),np.uint8);cv2.fillConvexPoly(zona,Q[i].astype(np.int32),1);zona=cv2.GaussianBlur(cv2.dilate(zona,np.ones((41,41))).astype(np.float32),(0,0),8)
    lim=np.maximum(f[...,0],f[...,2])*.5+np.minimum(f[...,0],f[...,2])*.5
    f[...,1]-=np.maximum(0,f[...,1]-np.maximum(lim,0))*zona*(f[...,1]>lim)
    ff.stdin.write(np.clip(f*(1-al)+ui*al,0,255).astype(np.uint8).tobytes())
ff.stdin.close();ff.wait()

L=np.array(LOG);import collections
for q in [(0,0),(1,0),(0,1),(1,1)]:
    z=L[((L[:,0]>375)==q[0])&((L[:,1]>667)==q[1])];z=z[abs(z[:,0]-375)>120];print(q,len(z),np.round(np.median(z,0)),np.round(z.std(0)))
z=L[abs(L[:,0]-375)<120];print('centro',len(z),np.round(np.median(z,0)),np.round(z.std(0)))
