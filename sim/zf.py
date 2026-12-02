import json,sys,math,collections
K=83.4;OX=800;OY=590
R=json.load(open(f'dump_{sys.argv[1]}.json'))
def T(N,x,z):return (N[0]*x+N[1]*z+N[4],N[2]*x+N[3]*z+N[5])
H=[];V=[]
for i,r in enumerate(R):
    if r['tilt']:continue
    N=r['N'];p=r['p'];t=r['t']
    if t=='box':
        w,h,d=p['w'],p['h']*r['sy'],p['d'];y=r['y']
        poly=[T(N,-w/2,-d/2),T(N,w/2,-d/2),T(N,w/2,d/2),T(N,-w/2,d/2)]
        H.append((i,y+h/2,1,poly));H.append((i,y-h/2,-1,poly))
        for (lx,lz,nx,nz,e) in [(w/2,0,1,0,d/2),(-w/2,0,-1,0,d/2),(0,d/2,0,1,w/2),(0,-d/2,0,-1,w/2)]:
            c=T(N,lx,lz);n=(N[0]*nx+N[1]*nz,N[2]*nx+N[3]*nz);L=math.hypot(*n);n=(n[0]/L,n[1]/L);tg=(-n[1],n[0])
            off=n[0]*c[0]+n[1]*c[1];tc=tg[0]*c[0]+tg[1]*c[1]
            V.append((i,n,off,tg,tc-e*1,tc+e*1,y-h/2,y+h/2))
    elif t=='cyl':
        rr=p['r'];h=(p['h'] or 0)*r['sy'];y=r['y']
        poly=[T(N,rr*math.cos(k*math.pi/8),rr*math.sin(k*math.pi/8)) for k in range(16)]
        H.append((i,y+h/2,1,poly));H.append((i,y-h/2,-1,poly))
    elif t=='shape':
        poly=[T(N,x,-yy) for x,yy in zip(p['xs'],p['ys'])];H.append((i,r['y'],1,poly))
    elif t=='plane' and abs(abs(r['rx'])-math.pi/2)<1e-3:
        w,h=p['w'],p['h'];poly=[T(N,-w/2,-h/2),T(N,w/2,-h/2),T(N,w/2,h/2),T(N,-w/2,h/2)]
        H.append((i,r['y'],1 if r['rx']<0 else -1,poly))
def inside(pt,poly):
    x,y=pt;c=False;n=len(poly)
    for k in range(n):
        x1,y1=poly[k];x2,y2=poly[(k+1)%n]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1:c=not c
    return c
def bb(p):xs=[a for a,b in p];ys=[b for a,b in p];return min(xs),min(ys),max(xs),max(ys)
def area(A,B):
    a=bb(A);b=bb(B);x0,y0,x1,y1=max(a[0],b[0]),max(a[1],b[1]),min(a[2],b[2]),min(a[3],b[3])
    if x1<=x0 or y1<=y0:return 0,None
    n=12;cnt=0;pt=None
    for i in range(n):
        for j in range(n):
            q=(x0+(i+.5)*(x1-x0)/n,y0+(j+.5)*(y1-y0)/n)
            if inside(q,A) and inside(q,B):cnt+=1;pt=q
    return cnt/(n*n)*(x1-x0)*(y1-y0),pt
out=[]
bk=collections.defaultdict(list)
for f in H:bk[(round(f[1]*1000),f[2])].append(f)
keys=list(bk)
seen=set()
for k in keys:
    grp=bk[k]+bk.get((k[0]+1,k[1]),[])
    for a in range(len(grp)):
        for b in range(a+1,len(grp)):
            A,B=grp[a],grp[b]
            if A[0]==B[0] or abs(A[1]-B[1])>0.000015:continue
            ar,pt=area(A[3],B[3])
            if ar>2e-5:
                key=(min(A[0],B[0]),max(A[0],B[0]),'h')
                if key in seen:continue
                seen.add(key);out.append(('H',R[A[0]]['fn'],R[A[0]]['m'],R[B[0]]['fn'],R[B[0]]['m'],round(A[1],3),round(ar,4),round(pt[0]*K+OX),round(pt[1]*K+OY)))
bv=collections.defaultdict(list)
for f in V:
    ang=round(math.degrees(math.atan2(f[1][1],f[1][0])))%360;bv[(ang,round(f[2]*500))].append(f)
for k,grp in bv.items():
    grp=grp+bv.get((k[0],k[1]+1),[])+bv.get(((k[0]+1)%360,k[1]),[])
    for a in range(len(grp)):
        for b in range(a+1,len(grp)):
            A,B=grp[a],grp[b]
            if A[0]==B[0]:continue
            if A[1][0]*B[1][0]+A[1][1]*B[1][1]<0.9999 or abs(A[2]-B[2])>0.000015:continue
            s=A[3][0]*B[3][0]+A[3][1]*B[3][1];b0,b1=(B[4],B[5]) if s>0 else (-B[5],-B[4])
            ov=min(A[5],b1)-max(A[4],b0);oy=min(A[7],B[7])-max(A[6],B[6])
            if ov>0.003 and oy>0.003:
                key=(min(A[0],B[0]),max(A[0],B[0]),'v')
                if key in seen:continue
                seen.add(key);tm=(min(A[5],b1)+max(A[4],b0))/2;P=(A[1][0]*A[2]+A[3][0]*tm,A[1][1]*A[2]+A[3][1]*tm)
                out.append(('V',R[A[0]]['fn'],R[A[0]]['m'],R[B[0]]['fn'],R[B[0]]['m'],round(max(A[6],B[6]),3),round(ov*oy,4),round(P[0]*K+OX),round(P[1]*K+OY)))
def bad(o):
    if o[0]=='H' and o[5]<=0.0005 : return True
    if o[0]=='H' and o[5]>=2.99 and 'wallmats' in (o[2]+o[4]): return True
    if o[0]=='V' and o[1]=='-' and o[3]=='-' and all(x=='wallmats' or x.endswith('8f4523') for x in (o[2],o[4])): return True
    return False
for o in sorted(out,key=lambda o:(o[1],o[3])):
    if not bad(o):print(*o)
