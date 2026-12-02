const fs=require('fs');
const html=fs.readFileSync(process.argv[2],'utf8');
const style=process.argv[3]||'now';
let js=html.match(/<script>\n(function showErr[\s\S]*?)\n<\/script>/)[1].replace('__PLAN__','').replace('function showErr(m){','function showErr(m){console.error("SHOWERR",m);');
// stubs
const ctx2d=new Proxy({},{get:(t,k)=>k in t?t[k]:(()=>ctx2d),set:(t,k,v)=>{t[k]=v;return true}});
class El{constructor(){this.style={};this.children=[];this.dataset={};this.classList={toggle(){},add(){},remove(){},contains(){return false}}}get firstElementChild(){return this._f||(this._f=new El())}setAttribute(){}getBoundingClientRect(){return {left:0,top:0,width:100,height:100}}getContext(){return ctx2d}append(){}appendChild(){}addEventListener(){}set innerHTML(v){}set textContent(v){}}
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
 LineBasicMaterial:class{constructor(o){Object.assign(this,o||{})}},EdgesGeometry:class extends Geo{constructor(){super('edges',{})}},BufferGeometry:class extends Geo{constructor(){super('buf',{})}setFromPoints(){return this}},Line:class extends O3{},LineSegments:class extends O3{},
 MeshBasicMaterial:class{constructor(o){Object.assign(this,o||{});this.color={set(){}};this.userData={}}},
 Shape:Shape,MeshStandardMaterial:class{constructor(o){Object.assign(this,o);this.color=new Col();this.userData={}}},
 Texture:class{},CanvasTexture:class{constructor(){this.userData={};this.repeat={set(){}};this.center={set(){}}}dispose(){}clone(){return this}},
 HemisphereLight:class extends O3{},DirectionalLight:class extends O3{constructor(){super();this.target=new O3();this.shadow={mapSize:{set(){}},camera:{}}}},
 PointLight:class extends O3{constructor(){super();this.color=new Col()}},
 PerspectiveCamera:class extends O3{},WebGLRenderer:class{constructor(){this.shadowMap={};}setPixelRatio(){}setSize(){}render(){}},
 OrbitControls:class{constructor(){this.target=new V3()}update(){}},Clock:class{getDelta(){return 0.016}},
 CatmullRomCurve3:class{getPoint(){return new V3()}},
 Fog:class{constructor(){this.color=new Col()}},sRGBEncoding:1,ACESFilmicToneMapping:1,PCFSoftShadowMap:1,RepeatWrapping:1,BackSide:1,DoubleSide:2};
global.THREE=T;
js=js.replace("let st=STY.now;",`let st=STY['${style}'];`);
js=js.replace(/applyStatic\(\);buildFurniture\(\);applyEvening\(\);loop\(\);/,'applyStatic();buildFurniture();applyEvening();global.__OUT=[scene,furn,wfurn,fixed,walls,wing];');
eval(js);
if(els.err&&els.err.style.display==='grid'){console.error('ERR shown');}
const [scene]=global.__OUT;
const out=[];
const recs=[];
function nm(o){let q=o,path=[];while(q){if(q.userData&&q.userData.fn){return q.userData.fn}q=q.parent}return '-'}
function mid(m){if(Array.isArray(m))return 'wallmats';if(!m)return '?';if(!m.__id){m.__id='M'+(recs.mid=(recs.mid||0)+1)}return m.__id+(m.color&&m.color.getHexString?':'+m.color.getHexString():'')}
function walk(o,M,y0,tilt){
  const cy=Math.cos(o.rotation.y),sy=Math.sin(o.rotation.y),sx=o.scale.x,sz=o.scale.z;
  const L=[cy*sx,sy*sz,-sy*sx,cy*sz,o.position.x,o.position.z];
  const N=[M[0]*L[0]+M[1]*L[2],M[0]*L[1]+M[1]*L[3],M[2]*L[0]+M[3]*L[2],M[2]*L[1]+M[3]*L[3],M[0]*L[4]+M[1]*L[5]+M[4],M[2]*L[4]+M[3]*L[5]+M[5]];
  const y=y0+o.position.y*(o.parent?1:1);
  const rx=Math.abs(o.rotation.x)>1e-6,rz=Math.abs(o.rotation.z)>1e-6;
  if(o.isMesh&&o.visible!==false&&o.geometry){let g=o.geometry,p=g.p||{};if(g._ud&&g._ud.dims){p={w:g._ud.dims[0],h:g._ud.dims[1],d:g._ud.dims[2]};g={type:'box',p}}
    const r={t:g.type,N,y,sy:o.scale.y,fn:nm(o),m:mid(o.material),tilt:tilt||rz||(rx&&g.type!=='plane'),rx:o.rotation.x,p:{}};
    if(g.type==='shape')r.p={xs:p.s.xs,ys:p.s.ys};else r.p={w:p.w,h:p.h,d:p.d,r:p.r};
    recs.push(r)}
  o.children.forEach(c=>walk(c,N,y,tilt||rx||rz))}
walk(global.__OUT[0],[1,0,0,1,0,0],0,false);
require('fs').writeFileSync('dump_'+process.argv[3]+'.json',JSON.stringify(recs));console.log('recs',recs.length);
