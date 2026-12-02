const CELL=0.05,RR=0.175;
function hull2(P){P=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
  for(const p of P){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=P.length-1;i>=0;i--){const p=P[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}
  up.pop();lo.pop();return lo.concat(up)}
function inConvex(x,z,H){let s=0;for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length],c=(b[0]-a[0])*(z-a[1])-(b[1]-a[1])*(x-a[0]);if(c<-1e-9)return false}return true}
function astar(G,s,t){const {nx,nz,blk}=G,N=nx*nz,g=new Float32Array(N).fill(1e9),came=new Int32Array(N).fill(-1),cl=new Uint8Array(N),heap=[],tx=t%nx,tz=(t/nx)|0;
  const h=k=>{const dx=Math.abs(k%nx-tx),dz=Math.abs(((k/nx)|0)-tz);return Math.max(dx,dz)+0.414*Math.min(dx,dz)};
  const push=(k,f)=>{heap.push([f,k]);let i=heap.length-1;while(i>0){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}};
  const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){const l=2*i+1,r=l+1;let m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return top};
  g[s]=0;push(s,h(s));let it=0;
  while(heap.length&&it++<120000){const [,k]=pop();if(cl[k])continue;if(k===t)break;cl[k]=1;const i=k%nx,j=(k/nx)|0;
    for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=nx||jj>=nz)continue;const q=jj*nx+ii;if(blk[q]||cl[q])continue;if(a&&b&&(blk[j*nx+ii]||blk[jj*nx+i]))continue;
      const ng=g[k]+(a&&b?1.414:1);if(ng<g[q]){g[q]=ng;came[q]=k;push(q,ng+h(q))}}}
  if(came[t]<0&&s!==t)return null;const path=[];for(let k=t;k>=0&&k!==s;k=came[k])path.push(k);path.push(s);return path.reverse()}
function nearestFree(G,k){const {nx,nz,blk}=G;if(!blk[k])return k;const i0=k%nx,j0=(k/nx)|0;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const i=i0+a,j=j0+b;if(i>=0&&j>=0&&i<nx&&j<nz&&!blk[j*nx+i])return j*nx+i}return -1}
function roboPlan(G,start){const {nx,nz,room,blk}=G,step=Math.round(0.32/CELL),segsBy={};
  for(let j=Math.floor(step/2);j<nz;j+=step){let run=null;for(let i=0;i<=nx;i++){const k=j*nx+i,ok=i<nx&&!blk[k]&&room[k]>=0,ri=ok?room[k]:-2;
      if(run&&(ri!==run.r)){(segsBy[run.r]=segsBy[run.r]||[]).push([run.a,j*nx+i-1]);run=null}if(ok&&!run)run={r:ri,a:k}}}
  let cur=start,cells=[start];const left=Object.keys(segsBy).map(Number);
  const cent=r=>{const S=segsBy[r];let a=0,b=0;S.forEach(([p])=>{a+=p%nx;b+=(p/nx)|0});return [a/S.length,b/S.length]};
  while(left.length){const ci=cur%nx,cj=(cur/nx)|0;left.sort((p,q)=>{const A=cent(p),B=cent(q);return Math.hypot(A[0]-ci,A[1]-cj)-Math.hypot(B[0]-ci,B[1]-cj)});
    const r=left.shift(),S=segsBy[r];let flip=false;
    // parte dalla fila più vicina
    const fj=(S[0][0]/nx)|0,lj=(S[S.length-1][0]/nx)|0;if(Math.abs(lj-cj)<Math.abs(fj-cj))S.reverse();
    for(const [a,b] of S){const [p,q]=flip?[b,a]:[a,b];flip=!flip;const P=astar(G,cur,p);if(!P)continue;for(let k=1;k<P.length;k++)cells.push(P[k]);
      const Q=astar(G,p,q);if(Q){for(let k=1;k<Q.length;k++)cells.push(Q[k]);cur=q}else cur=p}}
  const back=astar(G,cur,start);if(back)for(let k=1;k<back.length;k++)cells.push(back[k]);return cells}
// synthetic: two rooms 4x3 m and 3x3 m connected by 0.8 m door, sofa obstacle
const nx=160,nz=70,N=nx*nz,room=new Int8Array(N).fill(-1),cat=new Uint8Array(N),blk=new Uint8Array(N);
for(let j=2;j<62;j++)for(let i=2;i<82;i++){room[j*nx+i]=0;cat[j*nx+i]=1}
for(let j=2;j<62;j++)for(let i=86;i<146;i++){room[j*nx+i]=1;cat[j*nx+i]=1}
for(let j=25;j<41;j++)for(let i=82;i<86;i++){room[j*nx+i]=0;cat[j*nx+i]=1}
for(let j=20;j<35;j++)for(let i=20;i<60;i++)cat[j*nx+i]=3;
const rc=Math.ceil(RR/CELL);
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const c=cat[j*nx+i];if(c===1)continue;for(let a=-rc;a<=rc;a++)for(let b=-rc;b<=rc;b++){if(a*a+b*b>(RR/CELL)**2)continue;const ii=i+a,jj=j+b;if(ii>=0&&jj>=0&&ii<nx&&jj<nz)blk[jj*nx+ii]=1}}
const G={nx,nz,room,blk};const t0=Date.now();const start=nearestFree(G,45*nx+10);const cells=roboPlan(G,start);
let bad=0;cells.forEach(k=>{if(blk[k])bad++});
const vis=new Set(cells);let r1=0;cells.forEach(k=>{if(room[k]===1)r1++});
console.log('cells',cells.length,'blocked',bad,'room1 cells',r1,'ms',Date.now()-t0,'returns',cells[cells.length-1]===start);
console.log(hull2([[0,0],[1,0],[1,1],[0,1],[0.5,0.5]]).length, inConvex(0.5,0.5,hull2([[0,0],[1,0],[1,1],[0,1]])), inConvex(1.5,0.5,hull2([[0,0],[1,0],[1,1],[0,1]])));
