const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const style=process.argv[3]||'now';
let js=html.match(/<script>\n(function showErr[\s\S]*?)\n<\/script>/)[1].replace('__PLAN__','').replace('function showErr(m){','function showErr(m){console.error("SHOWERR",m);');
// stubs
const ctx2d=new Proxy({},{get:(t,k)=>k in t?t[k]:(()=>ctx2d),set:(t,k,v)=>{t[k]=v;return true}});
class El{constructor(){this.style={};this.children=[];this.dataset={};this.classList={toggle(){},add(){},remove(){},contains(){return /wall\(-\) \/ wall|skirt\(-\) \/ skirt/.test(h[0]+' / '+h[1])}}}get firstElementChild(){return this._f||(this._f=new El())}setAttribute(){}getBoundingClientRect(){return {left:0,top:0,width:100,height:100}}getContext(){return ctx2d}append(){}appendChild(){}addEventListener(){}set innerHTML(v){}set textContent(v){}}
const els={};
global.document={addEventListener(){},getElementById:id=>els[id]||(els[id]=new El()),createElement:()=>new El(),querySelectorAll:()=>[],pointerLockElement:null};
global.window=global;global.location={hash:''};global.addEventListener=()=>{};global.innerWidth=1200;global.innerHeight=800;global.devicePixelRatio=1;
global.matchMedia=()=>({matches:false});global.requestAnimationFrame=()=>{};global.Image=class{set src(v){}};
// THREE mock
class V3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}clone(){return new V3(this.x,this.y,this.z)}project(){return this}sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}setScalar(k){this.x=this.y=this.z=k;return this}}
class Col{constructor(){}set(){return this}clone(){return new Col()}multiplyScalar(){return this}getHexString(){return '888888'}copy(){return this}lerp(){return this}}
class O3{constructor(){this.position=new V3();this.rotation=new V3();this.rotation.order='XYZ';this.scale=new V3(1,1,1);this.children=[];this.parent=null;this.visible=true;this.userData={}}
 add(...o){o.forEach(c=>{c.parent=this;this.children.push(c)});return this}remove(c){this.children=this.children.filter(x=>x!==c);c.parent=null}
 traverse(f){f(this);this.children.forEach(c=>c.traverse(f))}lookAt(){}rotateX(){}updateProjectionMatrix(){}}
class Geo{constructor(t,p){this.type=t;this.p=p;this.attributes={uv:{count:0,getX:()=>0,getY:()=>0,setXY(){}}};this.uuid=Math.random()}rotateX(){return this}rotateZ(){return this}translate(){return this}dispose(){}}
class Shape{constructor(pts){this.xs=[];this.ys=[];if(pts)pts.forEach(p=>{this.xs.push(p.x);this.ys.push(p.y)})}moveTo(x,y){this.xs.push(x);this.ys.push(y)}lineTo(x,y){this.moveTo(x,y)}quadraticCurveTo(a,b,x,y){this.moveTo(x,y)}absarc(cx,cy,r,a0,a1,cw){for(let k=0;k<=8;k++){const a=a0+(a1-a0)*k/8;this.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}}}
const T={Raycaster:class{setFromCamera(){}intersectObjects(){return[]}intersectObject(){return[]}},Box3:class{union(){return this}getSize(v){return v}},Matrix4:class{copy(){return this}invert(){return this}multiplyMatrices(){return this}},Box3Helper:O3,Vector3:V3,Vector2:class{constructor(x,y){this.x=x;this.y=y}},Color:Col,Group:O3,Object3D:O3,Scene:O3,
 Mesh:class extends O3{constructor(g,m){super();this.geometry=g;this.material=m;this.isMesh=true}},
 BoxGeometry:class extends Geo{constructor(w,h,d){super('box',{w,h,d})}},
 CylinderGeometry:class extends Geo{constructor(rt,rb,h){super('cyl',{r:Math.max(rt,rb),h})}},
 SphereGeometry:class extends Geo{constructor(r){super('sph',{r})}},
 ConeGeometry:class extends Geo{constructor(r,h){super('cyl',{r,h})}},
 TorusGeometry:class extends Geo{constructor(r){super('sph',{r})}},
 PlaneGeometry:class extends Geo{constructor(w,h){super('plane',{w,h})}},
 ShapeGeometry:class extends Geo{constructor(s){super('shape',{s})}},
 ExtrudeGeometry:class extends Geo{constructor(s,o){const b=o.bevelSize;super('box',{w:Math.max(...s.xs)-Math.min(...s.xs)+2*b,d:Math.max(...s.ys)-Math.min(...s.ys)+2*b,h:o.depth+2*b,ex:1})}},
 Shape:Shape,MeshStandardMaterial:class{constructor(o){Object.assign(this,o);this.color=new Col();this.userData={}}},
 Texture:class{},CanvasTexture:class{constructor(){this.repeat={set(){}};this.center={set(){}}}dispose(){}clone(){return this}},
 HemisphereLight:class extends O3{},DirectionalLight:class extends O3{constructor(){super();this.target=new O3();this.shadow={mapSize:{set(){}},camera:{}}}},
 PointLight:class extends O3{constructor(){super();this.color=new Col()}},
 PerspectiveCamera:class extends O3{},WebGLRenderer:class{constructor(){this.shadowMap={};}setPixelRatio(){}setSize(){}render(){}},
 OrbitControls:class{constructor(){this.target=new V3()}update(){}},Clock:class{getDelta(){return 0.016}},
 CatmullRomCurve3:class{getPoint(){return new V3()}},
 Fog:class{constructor(){this.color=new Col()}},sRGBEncoding:1,ACESFilmicToneMapping:1,PCFSoftShadowMap:1,RepeatWrapping:1,BackSide:1,DoubleSide:2};
global.THREE=T;
js=js.replace('const railMat=','global.__SKP=1;const railMat=');js=js.replace("let st=STY.now;",`let st=STY['${style}'];`);
js=js.replace(/applyStatic\(\);buildFurniture\(\);applyEvening\(\);loop\(\);/,'applyStatic();buildFurniture();applyEvening();global.__OUT=[scene,furn,wfurn,fixed,walls,wing];global.__SK=skirtMat;doorFrameMat.__n="frame";frameMat.__n="wframe";doorMat.__n="door";');
eval(js);
if(els.err&&els.err.style.display==='grid'){console.error('ERR shown');}
const [scene]=global.__OUT;
const out=[];
const [,furn,wfurn,fixed,walls,wing]=global.__OUT;
const boxes=[];
function W2(o,M){const cy=Math.cos(o.rotation.y),sy=Math.sin(o.rotation.y);
  const L=[cy,sy,-sy,cy,o.position.x,o.position.z];
  const N=[M[0]*L[0]+M[1]*L[2],M[0]*L[1]+M[1]*L[3],M[2]*L[0]+M[3]*L[2],M[2]*L[1]+M[3]*L[3],M[0]*L[4]+M[1]*L[5]+M[4],M[2]*L[4]+M[3]*L[5]+M[5]];
  o.__y=(o.parent&&o.parent.__y||0)+o.position.y;
  if(o.isMesh&&o.visible&&o.geometry&&o.geometry.type==='box'&&Math.abs(o.rotation.x)<1e-6&&Math.abs(o.rotation.z)<1e-6){const p=o.geometry.p;
    const m=Array.isArray(o.material)?'wall'+(o.parent===walls?'':'X'):(o.material===global.__SK?'skirt':(o.material.__n||('m'+(o.material.color&&o.material.color.hex||''))));
    boxes.push({ux:[N[0],N[2]],uz:[N[1],N[3]],cx:N[4],cz:N[5],w:p.w,d:p.d,y0:o.__y-p.h/2,y1:o.__y+p.h/2,m,tag:o.__tag,fn:(()=>{let q=o;while(q&&!(q.userData&&q.userData.fn))q=q.parent;return q?q.userData.fn:'-'})()+(o.userData&&o.userData.swing?':swing':'')})}
  o.children.forEach(c=>{c.__tag=c.__tag||o.__tag;W2(c,N)})}
walls.__tag='walls';fixed.__tag='fixed';
W2(walls,[1,0,0,1,0,0]);W2(fixed,[1,0,0,1,0,0]);
// vertical faces: for each box 4 faces: normal n, offset, extent along tangent [t0,t1], y range
const F=[];
boxes.forEach((b,i)=>{[[b.ux,b.w/2,b.uz,b.d/2],[[-b.ux[0],-b.ux[1]],b.w/2,b.uz,b.d/2],[b.uz,b.d/2,b.ux,b.w/2],[[-b.uz[0],-b.uz[1]],b.d/2,b.ux,b.w/2]].forEach(([n,h,t,e])=>{
  const off=n[0]*b.cx+n[1]*b.cz+h;const tc=t[0]*b.cx+t[1]*b.cz;F.push({i,fn:b.fn,n,off,t,t0:tc-e,t1:tc+e,y0:b.y0,y1:b.y1,m:b.m})})});
let hits=[];
for(let a=0;a<F.length;a++)for(let c=a+1;c<F.length;c++){const A=F[a],B=F[c];if(A.i===B.i)continue;
  const dot=A.n[0]*B.n[0]+A.n[1]*B.n[1];if(dot<0.9999)continue;if(Math.abs(A.off-B.off)>0.002)continue;
  // tangent in same frame
  const s=A.t[0]*B.t[0]+A.t[1]*B.t[1];let b0=B.t0,b1=B.t1;if(s<0){b0=-B.t1;b1=-B.t0}
  const ov=Math.min(A.t1,b1)-Math.max(A.t0,b0),oy=Math.min(A.y1,B.y1)-Math.max(A.y0,B.y0);
  if(ov>0.003&&oy>0.003){const tm=(Math.min(A.t1,b1)+Math.max(A.t0,b0))/2;var P=[A.n[0]*A.off+A.t[0]*tm,A.n[1]*A.off+A.t[1]*tm];}if(ov>0.003&&oy>0.003)hits.push([A.m+'('+A.fn+')',B.m+'('+B.fn+')',+ov.toFixed(3),+oy.toFixed(3),Math.round(P[0]*83.4+800),Math.round(P[1]*83.4+590),Math.max(A.y0,B.y0).toFixed(2),A.n.map(v=>v.toFixed(2)).join(','),A.off.toFixed(4),A.t0.toFixed(3),A.t1.toFixed(3),B.t0.toFixed(3),B.t1.toFixed(3)])}
// horizontal faces (tops) coplanar overlap, rough via AABB
const key={};hits.forEach(h=>{const k=h[0]+' / '+h[1];key[k]=(key[k]||0)+1});
console.log(Object.entries(key).map(e=>e[1]+'  '+e[0]).join('\n'));const seen={};console.log(hits.filter(h=>{const k=h[0]+h[1];seen[k]=(seen[k]||0)+1;return /wall\(-\) \/ wall|skirt\(-\) \/ skirt/.test(h[0]+' / '+h[1])}).map(h=>h.join(' ')).join('\n'));
