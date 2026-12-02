const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const style=process.argv[3]||'now';
let js=html.match(/<script>\n(function showErr[\s\S]*?)\n<\/script>/)[1].replace('__PLAN__','').replace('function showErr(m){','function showErr(m){console.error("SHOWERR",m);');
// stubs
const ctx2d=new Proxy({},{get:(t,k)=>k in t?t[k]:(()=>ctx2d),set:(t,k,v)=>{t[k]=v;return true}});
class El{constructor(){this.style={};this.children=[];this.dataset={};this.classList={toggle(){},add(){},remove(){},contains(){return false}}}get firstElementChild(){return this._f||(this._f=new El())}setAttribute(){}querySelectorAll(){return []}remove(){}getBoundingClientRect(){return {left:0,top:0,width:100,height:100}}getContext(){return ctx2d}append(){}appendChild(){}addEventListener(){}set innerHTML(v){}set textContent(v){}}
const els={};
global.document={body:new El(),addEventListener(){},getElementById:id=>els[id]||(els[id]=new El()),createElement:()=>new El(),querySelectorAll:()=>[],pointerLockElement:null};
global.window=global;global.location={hash:''};global.addEventListener=()=>{};global.innerWidth=1200;global.innerHeight=800;global.devicePixelRatio=1;
global.matchMedia=()=>({matches:false});global.requestAnimationFrame=()=>{};global.Image=class{set src(v){}};
// THREE mock
class V3{multiplyScalar(k){this.x*=k;this.y*=k;this.z*=k;return this}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z)}length(){return Math.hypot(this.x,this.y,this.z)}setLength(l){const k=l/(this.length()||1);this.x*=k;this.y*=k;this.z*=k;return this}normalize(){return this.setLength(1)}lerpVectors(a,b,t){this.x=a.x+(b.x-a.x)*t;this.y=a.y+(b.y-a.y)*t;this.z=a.z+(b.z-a.z)*t;return this}project(){return this}applyMatrix4(m){const e=m.e||m.elements,x=this.x,y=this.y,z=this.z;this.x=e[0]*x+e[4]*y+e[8]*z+e[12];this.y=e[1]*x+e[5]*y+e[9]*z+e[13];this.z=e[2]*x+e[6]*y+e[10]*z+e[14];return this}setFromMatrixPosition(m){const e=m.e||m.elements;return this.set(e[12],e[13],e[14])}constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}clone(){return new V3(this.x,this.y,this.z)}project(){return this}sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}setScalar(k){this.x=this.y=this.z=k;return this}}
class Col{constructor(){}set(){return this}clone(){return new Col()}multiplyScalar(){return this}getHexString(){return '888888'}copy(){return this}lerp(){return this}}
class O3{getWorldPosition(v){this.updateMatrixWorld();const e=this.matrixWorld.e;return v.set(e[12],e[13],e[14])}updateMatrixWorld(){const L=new M4().compose(this.position,this.rotation,this.scale);this.matrixWorld=this.parent&&this.parent.matrixWorld?new M4().multiplyMatrices(this.parent.matrixWorld,L):L;this.children.forEach(c=>c.updateMatrixWorld())}get quaternion(){const o=this;return {setFromUnitVectors(){return this},copy(q){o.rotation.set(q._o.rotation.x,q._o.rotation.y,q._o.rotation.z);return this},_o:o}}constructor(){this.matrixWorld=new M4();this.position=new V3();this.rotation=new V3();this.rotation.order='XYZ';this.scale=new V3(1,1,1);this.children=[];this.parent=null;this.visible=true;this.userData={}}
 add(...o){o.forEach(c=>{c.parent=this;this.children.push(c)});return this}remove(c){this.children=this.children.filter(x=>x!==c);c.parent=null}
 traverse(f){f(this);this.children.forEach(c=>c.traverse(f))}lookAt(){}rotateX(){}updateProjectionMatrix(){}}
class Geo{get userData(){return this._ud||(this._ud={})}set userData(v){this._ud=v}computeVertexNormals(){}computeBoundingBox(){const p=this.p||{},b=new B3();let w,h,d;if(this._ud&&this._ud.dims)[w,h,d]=this._ud.dims;else if(p.w!=null){w=p.w;h=p.h;d=p.d}else if(p.r!=null){w=d=2*p.r;h=p.h||2*p.r}else{w=h=d=0.01}b.min.set(-w/2,-h/2,-d/2);b.max.set(w/2,h/2,d/2);this.boundingBox=b}constructor(t,p){this.type=t;this.p=p;this.attributes={uv:{count:0,getX:()=>0,getY:()=>0,setXY(){}},position:{count:0,getX:()=>0,getY:()=>0,getZ:()=>0,setXYZ(){},setY(){}}};this.uuid=Math.random()}rotateX(){return this}rotateY(){return this}rotateZ(){return this}translate(){return this}dispose(){}}

class M4{get elements(){return this.e}constructor(){this.e=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}copy(m){this.e=m.e.slice();return this}clone(){return new M4().copy(this)}
 multiplyMatrices(a,b){const A=a.e,B=b.e,r=new Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=A[k*4+i]*B[j*4+k];r[j*4+i]=s}this.e=r;return this}
 invert(){const m=this.e,inv=new Array(16);
  inv[0]=m[5]*m[10]*m[15]-m[5]*m[11]*m[14]-m[9]*m[6]*m[15]+m[9]*m[7]*m[14]+m[13]*m[6]*m[11]-m[13]*m[7]*m[10];
  inv[4]=-m[4]*m[10]*m[15]+m[4]*m[11]*m[14]+m[8]*m[6]*m[15]-m[8]*m[7]*m[14]-m[12]*m[6]*m[11]+m[12]*m[7]*m[10];
  inv[8]=m[4]*m[9]*m[15]-m[4]*m[11]*m[13]-m[8]*m[5]*m[15]+m[8]*m[7]*m[13]+m[12]*m[5]*m[11]-m[12]*m[7]*m[9];
  inv[12]=-m[4]*m[9]*m[14]+m[4]*m[10]*m[13]+m[8]*m[5]*m[14]-m[8]*m[6]*m[13]-m[12]*m[5]*m[10]+m[12]*m[6]*m[9];
  inv[1]=-m[1]*m[10]*m[15]+m[1]*m[11]*m[14]+m[9]*m[2]*m[15]-m[9]*m[3]*m[14]-m[13]*m[2]*m[11]+m[13]*m[3]*m[10];
  inv[5]=m[0]*m[10]*m[15]-m[0]*m[11]*m[14]-m[8]*m[2]*m[15]+m[8]*m[3]*m[14]+m[12]*m[2]*m[11]-m[12]*m[3]*m[10];
  inv[9]=-m[0]*m[9]*m[15]+m[0]*m[11]*m[13]+m[8]*m[1]*m[15]-m[8]*m[3]*m[13]-m[12]*m[1]*m[11]+m[12]*m[3]*m[9];
  inv[13]=m[0]*m[9]*m[14]-m[0]*m[10]*m[13]-m[8]*m[1]*m[14]+m[8]*m[2]*m[13]+m[12]*m[1]*m[10]-m[12]*m[2]*m[9];
  inv[2]=m[1]*m[6]*m[15]-m[1]*m[7]*m[14]-m[5]*m[2]*m[15]+m[5]*m[3]*m[14]+m[13]*m[2]*m[7]-m[13]*m[3]*m[6];
  inv[6]=-m[0]*m[6]*m[15]+m[0]*m[7]*m[14]+m[4]*m[2]*m[15]-m[4]*m[3]*m[14]-m[12]*m[2]*m[7]+m[12]*m[3]*m[6];
  inv[10]=m[0]*m[5]*m[15]-m[0]*m[7]*m[13]-m[4]*m[1]*m[15]+m[4]*m[3]*m[13]+m[12]*m[1]*m[7]-m[12]*m[3]*m[5];
  inv[14]=-m[0]*m[5]*m[14]+m[0]*m[6]*m[13]+m[4]*m[1]*m[14]-m[4]*m[2]*m[13]-m[12]*m[1]*m[6]+m[12]*m[2]*m[5];
  inv[3]=-m[1]*m[6]*m[11]+m[1]*m[7]*m[10]+m[5]*m[2]*m[11]-m[5]*m[3]*m[10]-m[9]*m[2]*m[7]+m[9]*m[3]*m[6];
  inv[7]=m[0]*m[6]*m[11]-m[0]*m[7]*m[10]-m[4]*m[2]*m[11]+m[4]*m[3]*m[10]+m[8]*m[2]*m[7]-m[8]*m[3]*m[6];
  inv[11]=-m[0]*m[5]*m[11]+m[0]*m[7]*m[9]+m[4]*m[1]*m[11]-m[4]*m[3]*m[9]-m[8]*m[1]*m[7]+m[8]*m[3]*m[5];
  inv[15]=m[0]*m[5]*m[10]-m[0]*m[6]*m[9]-m[4]*m[1]*m[10]+m[4]*m[2]*m[9]+m[8]*m[1]*m[6]-m[8]*m[2]*m[5];
  let det=m[0]*inv[0]+m[1]*inv[4]+m[2]*inv[8]+m[3]*inv[12];det=1/det;this.e=inv.map(x=>x*det);return this}
 compose(p,r,s){const cx=Math.cos(r.x),sx=Math.sin(r.x),cy=Math.cos(r.y),sy=Math.sin(r.y),cz=Math.cos(r.z),sz=Math.sin(r.z);
  // XYZ euler
  const a=cx*cz,b=cx*sz,c=sx*cz,d=sx*sz;const te=new Array(16);
  te[0]=cy*cz;te[4]=-cy*sz;te[8]=sy;te[1]=b+c*sy;te[5]=a-d*sy;te[9]=-sx*cy;te[2]=d-a*sy;te[6]=c+b*sy;te[10]=cx*cy;
  te[0]*=s.x;te[1]*=s.x;te[2]*=s.x;te[4]*=s.y;te[5]*=s.y;te[6]*=s.y;te[8]*=s.z;te[9]*=s.z;te[10]*=s.z;te[3]=te[7]=te[11]=0;te[12]=p.x;te[13]=p.y;te[14]=p.z;te[15]=1;this.e=te;return this}}
class B3{constructor(){this.min=new V3(1e9,1e9,1e9);this.max=new V3(-1e9,-1e9,-1e9)}expandByPoint(p){['x','y','z'].forEach(a=>{this.min[a]=Math.min(this.min[a],p[a]);this.max[a]=Math.max(this.max[a],p[a])});return this}
 isEmpty(){return this.max.x<this.min.x}getSize(v){v=v||new V3();return v.set(this.max.x-this.min.x,this.max.y-this.min.y,this.max.z-this.min.z)}getCenter(v){v=v||new V3();return v.set((this.max.x+this.min.x)/2,(this.max.y+this.min.y)/2,(this.max.z+this.min.z)/2)}union(){return this}}
V3.prototype.applyMatrix4=function(m){const e=m.e,x=this.x,y=this.y,z=this.z;this.x=e[0]*x+e[4]*y+e[8]*z+e[12];this.y=e[1]*x+e[5]*y+e[9]*z+e[13];this.z=e[2]*x+e[6]*y+e[10]*z+e[14];return this};
class Shape{constructor(pts){this.holes=[];this.xs=[];this.ys=[];if(pts)pts.forEach(p=>{this.xs.push(p.x);this.ys.push(p.y)})}moveTo(x,y){this.xs.push(x);this.ys.push(y)}lineTo(x,y){this.moveTo(x,y)}quadraticCurveTo(a,b,x,y){this.moveTo(x,y)}bezierCurveTo(a,b,c,d,x,y){this.moveTo(x,y)}absarc(cx,cy,r,a0,a1,cw){for(let k=0;k<=8;k++){const a=a0+(a1-a0)*k/8;this.moveTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}}}
const T={Raycaster:class{setFromCamera(){}intersectObjects(){return[]}intersectObject(){return[]}},Box3:B3,Matrix4:M4,Box3Helper:O3,Vector3:V3,Vector2:class{constructor(x,y){this.x=x;this.y=y}},Color:Col,Group:O3,Object3D:O3,Scene:O3,
 Mesh:class extends O3{constructor(g,m){super();this.geometry=g;this.material=m;this.isMesh=true}},
 BoxGeometry:class extends Geo{constructor(w,h,d){super('box',{w,h,d})}},
 CylinderGeometry:class extends Geo{constructor(rt,rb,h){super('cyl',{r:Math.max(rt,rb),h})}},
 SphereGeometry:class extends Geo{constructor(r){super('sph',{r})}},
 ConeGeometry:class extends Geo{constructor(r,h){super('cyl',{r,h})}},
 TorusGeometry:class extends Geo{constructor(r){super('sph',{r})}},
 PlaneGeometry:class extends Geo{constructor(w,h){super('plane',{w,h})}},
 ShapeGeometry:class extends Geo{constructor(s){super('shape',{s})}},
 ExtrudeGeometry:class extends Geo{constructor(s,o){const b=o.bevelSize;super('box',{w:Math.max(...s.xs)-Math.min(...s.xs)+2*b,d:Math.max(...s.ys)-Math.min(...s.ys)+2*b,h:o.depth+2*b,ex:1})}},
 LineBasicMaterial:class{constructor(o){Object.assign(this,o||{})}},EdgesGeometry:class extends Geo{constructor(){super('edges',{})}},BufferGeometry:class extends Geo{constructor(){super('buf',{})}setFromPoints(){return this}},Line:class extends O3{},LineSegments:class extends O3{},
 MeshBasicMaterial:class{constructor(o){Object.assign(this,o||{});this.color={set(){}};this.userData={}}dispose(){}},
 TubeGeometry:class extends Geo{constructor(){super('tube',{})}},RingGeometry:class extends Geo{constructor(a,r){super('sph',{r:r||0.01})}},CircleGeometry:class extends Geo{constructor(r){super('sph',{r})}},LatheGeometry:class extends Geo{constructor(){super('sph',{r:0.12})}},Vector2:class{constructor(x,y){this.x=x;this.y=y}},
 Path:class{constructor(){this.pts=[]}absellipse(){}moveTo(x,y){this.pts.push({x,y})}lineTo(x,y){this.pts.push({x,y})}quadraticCurveTo(a,b,x,y){this.pts.push({x,y})}getPoints(){return this.pts}},
 MeshPhysicalMaterial:class{constructor(o){Object.assign(this,o);this.color={set(){},getHexString(){return '888888'}};this.userData={}}clone(){return Object.assign(Object.create(Object.getPrototypeOf(this)),this)}},
 Shape:Shape,MeshStandardMaterial:class{constructor(o){Object.assign(this,o);this.color=new Col();this.userData={}}clone(){return Object.assign(Object.create(Object.getPrototypeOf(this)),this)}},
 Texture:class{},CanvasTexture:class{constructor(){this.userData={};this.repeat={set(){}};this.center={set(){}}}dispose(){}clone(){return this}},
 HemisphereLight:class extends O3{},DirectionalLight:class extends O3{constructor(){super();this.target=new O3();this.shadow={mapSize:{set(){}},camera:{}}}},
 PointLight:class extends O3{constructor(){super();this.color=new Col()}},
 PerspectiveCamera:class extends O3{},WebGLRenderer:class{getPixelRatio(){return 1}constructor(){this.shadowMap={};}setPixelRatio(){}setSize(){}render(){}},
 OrbitControls:class{constructor(){this.target=new V3()}update(){}},Clock:class{getDelta(){return 0.016}},
 CatmullRomCurve3:class{getPoint(){return new V3()}},
 Fog:class{constructor(){this.color=new Col()}},sRGBEncoding:1,ACESFilmicToneMapping:1,PCFSoftShadowMap:1,RepeatWrapping:1,BackSide:1,DoubleSide:2};
global.THREE=T;
js=js.replace('PASS.rows=rows;','PASS.rows=rows;global.__ROWS=rows;');js=js.replace('&&AX.filter(a=>a!==best.ax).every(a=>ob.min[a]>=b.min[a]-0.01&&ob.max[a]<=b.max[a]+0.01))o.visible=false','&&AX.filter(a=>a!==best.ax).every(a=>ob.min[a]>=b.min[a]-0.01&&ob.max[a]<=b.max[a]+0.01)){o.visible=false;console.log("HIDE",top.userData.fn,os.x.toFixed(2),os.y.toFixed(2),os.z.toFixed(2))}');js=js.replace('if(!best)return;done.add(M);','if(!best)return;done.add(M);console.log("HOLLOW",top.userData.fn,best.ax+best.sg,sz.x.toFixed(2),sz.y.toFixed(2),sz.z.toFixed(2),"cov",best.cov.toFixed(2),best.hinge?"anta":"cass/scorr");');js=js.replace("let st=STY.now;",`let st=STY['${style}'];`);
js=js.replace(/applyStatic\(\);buildFurniture\(\);applyEvening\(\);loop\(\);/,'applyStatic();buildFurniture();applyEvening();global.__OUT=[scene,furn,wfurn,fixed,walls,wing];global.__H=hollowAll;try{fcolBuild();console.log("FCOL",FCOL.n,FCOL.grid.size);{const [x,z]=WALK0;const p=new THREE.Vector3(x,1.6,z);collide(p,0.24);console.log("START moved",Math.hypot(p.x-x,p.z-z).toFixed(3))}{const so=furn.children.find(o=>o.userData.fn==="sofaSet");if(so){const p=so.position.clone();collide(p,0.24);console.log("SOFA pushed",Math.hypot(p.x-so.position.x,p.z-so.position.z).toFixed(2))}}const t0=Date.now();for(let k=0;k<2000;k++){const p=new THREE.Vector3(Math.random()*6-1,1.6,Math.random()*4-2);collide(p,0.24)}console.log("2000 collide ms",Date.now()-t0);passStart();for(let i=0;i<global.__ROWS.length;i++)if(!global.__ROWS[i].sec)passFocus(i);PASS.filter="bad";passRender();global.__CSV=passCsv();global.__MD=passMd();global.__PL=$("pList").innerHTML}catch(e){global.__PE=e.stack}');
eval(js);
if(els.err&&els.err.style.display==='grid'){console.error('ERR shown');}
const [scene]=global.__OUT;
const out=[];
function walk(o,M){ // M: [a,b,c,d,tx,tz] 2D affine (x,z)
  const cy=Math.cos(o.rotation.y),sy=Math.sin(o.rotation.y),sx=o.scale.x,sz=o.scale.z;
  // local->parent: x'=cy*sx*x + sy*sz*z + px ; z'=-sy*sx*x + cy*sz*z + pz
  const L=[cy*sx,sy*sz,-sy*sx,cy*sz,o.position.x,o.position.z];
  const N=[M[0]*L[0]+M[1]*L[2],M[0]*L[1]+M[1]*L[3],M[2]*L[0]+M[3]*L[2],M[2]*L[1]+M[3]*L[3],M[0]*L[4]+M[1]*L[5]+M[4],M[2]*L[4]+M[3]*L[5]+M[5]];
  // y chain (approx): accumulate y
  o.__y=(o.parent&&o.parent.__y||0)+o.position.y;
  if(o.isMesh&&o.visible&&o.geometry){let g=o.geometry,p=g.p;if(g._ud&&g._ud.dims){p={w:g._ud.dims[0],h:g._ud.dims[1],d:g._ud.dims[2]};g={type:'box',p}}let pts=null,h=0;
    if(g.type==='box'){pts=[[-p.w/2,-p.d/2],[p.w/2,-p.d/2],[p.w/2,p.d/2],[-p.w/2,p.d/2]];h=p.h}
    else if(g.type==='cyl'||g.type==='sph'){pts=[];for(let i=0;i<12;i++)pts.push([Math.cos(i*Math.PI/6)*p.r,Math.sin(i*Math.PI/6)*p.r]);h=p.h||2*p.r}
    if(pts){const top=o.__y+h/2,bot=o.__y-h/2;out.push({pts:pts.map(([x,z])=>[N[0]*x+N[1]*z+N[4],N[2]*x+N[3]*z+N[5]]),bot,top,mat:(o.material&&o.material.color&&o.material.transparent)?'glass':'',grp:o.__grp})}}
  o.children.forEach(c=>{c.__grp=c.__grp||o.__grp;walk(c,N)})}
const [,furn,wfurn,fixed,walls,wing]=global.__OUT;
furn.__grp='furn';wfurn.__grp='furn';fixed.__grp='fixed';walls.__grp='walls';
scene.children.forEach(c=>{if(c===wing){wing.children.forEach(w=>{if(w===wfurn)w.__grp='furn'})}});
walk(scene,[1,0,0,1,0,0]);
fs.writeFileSync('fp_'+style+'.json',JSON.stringify(out));console.log('items',out.length);
console.log('ROWS\n'+(global.__ROWS||[]).map(r=>r.sec?'## '+r.sec:[r.st.padEnd(4),r.id.padEnd(8),r.n,'=',r.v==null?'-':(r.deg?r.v+'°':r.pct?Math.round(r.v*100)+'%':r.ratio?r.v.toFixed(2)+'x':r.cnt?r.v:Math.round(r.v*100)+'cm'),'|',(r.adv||'').slice(0,90),'|',(r.h||'').slice(0,70)].join(' ')).join('\n'));console.log('PL',(global.__PL||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' '));console.log('PE',(global.__PE||'').split('\n').slice(0,4).join(' / '));
console.log('CSV',(global.__CSV||'').split('\r\n').slice(0,4).join('\n'));console.log('MD',(global.__MD||'').slice(0,500));
