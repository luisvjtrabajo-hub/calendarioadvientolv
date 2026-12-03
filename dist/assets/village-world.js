import * as T from './three.module.min.js';

const PI=Math.PI, TAU=PI*2, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t), ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
const road=z=>3.6*Math.sin(z*.108)+1.35*Math.sin(z*.041);
const chapters=4;
const v3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let randomState=317531;
const rand=()=>((randomState=(1664525*randomState+1013904223)>>>0)/4294967296);

const cabinsData=Array.from({length:24},(_,i)=>{
 const pair=i>>1, side=i%2?1:-1, z=4.2+pair*6.25+(i%2?.72:-.32)+Math.sin(i*2.6)*.48;
 const x=road(z)+side*(4.4+rand()*1.35+(pair===3?.8:0));
 return {n:i+1,x,z,side,yaw:-side*(1.7+rand()*.28)+.06,sz:.81+rand()*.33,
  type:i%5,paint:[0x996b5b,0x7d9d97,0x9b7c60,0x6b7d9a,0x966668,0xad906c][(i*5+(i/5|0))%6]};
});
const materials=new Map();
const material=(color,em=0,strength=1)=>{
 const key=color+'/'+em+'/'+strength;
 if(!materials.has(key))materials.set(key,new T.MeshStandardMaterial({color,roughness:.88,emissive:em,emissiveIntensity:strength}));
 return materials.get(key);
};
const bodies={box:new T.BoxGeometry(1,1,1),sphere:new T.IcosahedronGeometry(1,0),cone:new T.ConeGeometry(1,1,7,1),cyl:new T.CylinderGeometry(1,1,1,8),plane:new T.PlaneGeometry(1,1)};
const root=new T.Object3D(), dummy=new T.Object3D(), transform=new T.Matrix4();
const WINDOW=material(0xffcb78,0xff9640,1.24), HOT=material(0xffebaa,0xffbb4d,2.7),
 WARM=material(0xe9a55b,0xff901c,1.3),SNOW=material(0xe5edf5),SHADE_SNOW=material(0xb2c8da),
 WOOD=material(0x5b443f),DARK=material(0x302421),TRIM=material(0xb3a091),STONE=material(0x7d8288),
 RIBBON=material(0xcfa86d);
function canvasTexture(paint,size=128){
 const c=document.createElement('canvas');c.width=c.height=size;paint(c.getContext('2d'),size);const tx=new T.CanvasTexture(c);
 tx.colorSpace=T.SRGBColorSpace;return tx;
}
function makeHalo(color){
 return canvasTexture((c,n)=>{const g=c.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
 g.addColorStop(0,`rgba(${color},0.88)`);g.addColorStop(.15,`rgba(${color},0.4)`);g.addColorStop(.48,`rgba(${color},0.14)`);g.addColorStop(1,`rgba(${color},0)`);
 c.fillStyle=g;c.fillRect(0,0,n,n);});
}
const flare=()=>makeHalo('255,174,71');
const orbit={yaw:0,pitch:0,dolly:0};
function cameraFor(i){
 // An oblique, elevated miniature view: fit each group around its own roofs, not around the street axis.
 const chapter=cabinsData.slice(i*6,i*6+6),xs=chapter.map(h=>h.x);
 const x=(Math.min(...xs)+Math.max(...xs))*.5+[0,.82,0,1.15][i];
 const z=(chapter[0].z+chapter[5].z)*.5;
 const y=[27.8,34.5,27.8,28.7][i];
 return {x:x-7.4,y,z:z-11,tx:x,ty:.35,tz:z+1};
}
const waypoints=Array.from({length:chapters},(_,i)=>cameraFor(i));
const WALK_START=waypoints[0].z,WALK_END=waypoints.at(-1).z;
function pathPose(z){
 let i=0;while(i<chapters-2&&waypoints[i+1].z<z)i++;
 const a=waypoints[i],b=waypoints[i+1],t=clamp((z-a.z)/(b.z-a.z),0,1), eased=smooth(t);
 const tz=mix(a.tz,b.tz,t), along=(k,r)=>road(r)+mix(a[k]-road(k==='x'?a.z:a.tz),b[k]-road(k==='x'?b.z:b.tz),t);
 return {x:along('x',z),y:mix(a.y,b.y,eased),z,tx:along('tx',tz),ty:mix(a.ty,b.ty,eased),tz};
}
function lookFromHouse(h){
 const d=5.2*h.sz,fx=Math.sin(h.yaw),fz=Math.cos(h.yaw);
 return {x:h.x+fx*d,y:1.86*h.sz,z:h.z+fz*d,tx:h.x+fx*.92,ty:1.51*h.sz,tz:h.z+fz*.92};
}
const clonePose=p=>({...p});

export function createVillage(view,markers,select){
 let camera, renderer, scene, rendererType='webgl', fallback, width=0,height=0,raf=0, previous=0, live=false, moving=false,
  pose=cameraFor(0), active=null, prior=null, drag=null, generation=0, walkZ=WALK_START, walkTarget=WALK_START;
 const rows=[], visible=[], softwareObjects=[], shadows=[], seen=new Set(), seenState=n=>seen.has(n);
 const lightDots=[], smoke=[], doorWindows=[];
 const closeRay=new T.Raycaster(), mouse=new T.Vector2();
 const markerPos=v3(), rightV=v3(), frontV=v3();
 let snow=[], localGlare, moonLight;
 const iconButtons=[], darkLight=new T.Vector3(0,0,0);
 const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function init(){
  camera=new T.PerspectiveCamera(innerWidth<560?63:54,1,.1,155);
  const surface=document.createElement('canvas');
  const gl=surface.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'default'});
  if(gl){
   try{
    renderer=new T.WebGLRenderer({canvas:surface,context:gl,antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.4));
    renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.91;
    renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();fallbackMode()});
   }catch{fallbackMode()}
  }else fallbackMode();
  scene=new T.Scene();scene.fog=new T.FogExp2(0x243946,.018);
  const am=new T.HemisphereLight(0xcde0f8,0x526372,1.85);scene.add(am);
  const key=new T.DirectionalLight(0xc4dcfd,1.75);key.position.set(-20,31,-32);scene.add(key);
  const bounce=new T.DirectionalLight(0xa7b1c7,.6);bounce.position.set(20,2,30);scene.add(bounce);
  buildWorld();
  view.append(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
  resize();mountMarkers();
 }
 function fallbackMode(){
  if(rendererType==='canvas'&&fallback)return;
  rendererType='canvas';view.parentElement.dataset.mode='canvas';
  const old=renderer?.domElement;
  fallback=document.createElement('canvas');const ctx=fallback.getContext('2d',{alpha:false});
  renderer={domElement:fallback,setSize(w,h){const d=Math.min(devicePixelRatio||1,1.25);fallback.width=w*d;fallback.height=h*d;ctx.setTransform(d,0,0,d,0,0)},render(){drawFallback(ctx)}};
  if(old?.parentNode){fallback.setAttribute('aria-hidden','true');old.replaceWith(fallback);renderer.setSize(width,height)}
 }
 function resize(){
  const r=view.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);
  camera.aspect=width/height;
  // Preserve horizontal room on tall phones without replacing the perspective used at the door.
  const portraitFov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(T.MathUtils.degToRad(19))/camera.aspect));
  camera.fov=width<600?clamp(portraitFov,63,86):53;camera.updateProjectionMatrix();renderer.setSize(width,height);
 }
 const observer=new ResizeObserver(()=>renderer&&resize());observer.observe(view);
 const layer=()=>new Map();
 function enqueue(queue,geometry,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,parent=null){
  dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
  const key=geometry.uuid+mat.uuid;
  let chunk=queue.get(key);if(!chunk){chunk={geometry,mat,items:[]};queue.set(key,chunk)}
  chunk.items.push(parent?new T.Matrix4().multiplyMatrices(parent,dummy.matrix):dummy.matrix.clone());
 }
 function flush(q){for(const {geometry,mat,items} of q.values()){
  if(geometry!==bodies.plane)for(const item of items)softwareObjects.push(softObject(geometry,mat,item));
  const m=new T.InstancedMesh(geometry,mat,items.length);items.forEach((mt,i)=>m.setMatrixAt(i,mt));m.computeBoundingSphere();scene.add(m);
 }}
 function box(x,y,z,w,h,d,mat,parent=null){const m=new T.Mesh(bodies.box,mat);m.position.set(x,y,z);m.scale.set(w,h,d);parent?.add(m);return m}
 function sky(){
  const texture=canvasTexture((ctx,n)=>{
   const g=ctx.createLinearGradient(0,0,0,n);g.addColorStop(0,'#050c20');g.addColorStop(.33,'#101a33');g.addColorStop(.56,'#324957');g.addColorStop(1,'#253743');
   ctx.fillStyle=g;ctx.fillRect(0,0,n,n);
   for(let i=0;i<235;i++){let x=rand()*n,y=rand()*n*.55;ctx.beginPath();ctx.arc(x,y,.2+rand()*.45,0,TAU);ctx.fillStyle='rgba(230,240,255,'+(.18+rand()*.48)+')';ctx.fill()}
  },512);
  const m=new T.Mesh(new T.SphereGeometry(132,24,16),new T.MeshBasicMaterial({map:texture,side:T.BackSide,fog:false,depthWrite:false}));
  m.renderOrder=-20;scene.add(m);
  const moonTx=canvasTexture((ctx,n)=>{const glow=ctx.createRadialGradient(n/2,n/2,n*.12,n/2,n/2,n*.48);glow.addColorStop(0,'rgba(169,211,250,.38)');glow.addColorStop(1,'rgba(169,211,250,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,n,n);
   ctx.fillStyle='#e2edfa';ctx.beginPath();ctx.arc(n/2,n/2,n*.107,0,TAU);ctx.fill();},128);
  moonLight=new T.Sprite(new T.SpriteMaterial({map:moonTx,transparent:true,depthWrite:false,fog:false}));moonLight.scale.setScalar(25);moonLight.position.set(25,29,96);scene.add(moonLight);
 }
 function pathMesh(y,width,mat,center=road,from=-26,to=83,segment=1.1){
  const verts=[],inds=[];
  for(let z=from,i=0;z<=to+segment;z+=segment,i+=2){
   const c=center(z), wob=(Math.sin(z*1.17)*.12+Math.cos(z*2.1)*.052);
   verts.push(c-width+wob,y,z,c+width-wob*.88,y,z);
   if(i>0)inds.push(i-2,i,i-1,i-1,i,i+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(inds);g.computeVertexNormals();
  scene.add(new T.Mesh(g,mat));
 }
 function ground(){
  const tex=canvasTexture((c,n)=>{c.fillStyle='#b8c6ce';c.fillRect(0,0,n,n);
   for(let i=0;i<1650;i++){let x=rand()*n,y=rand()*n,r=rand()*4+.3;let a=rand()*.17;
    c.fillStyle=rand()<.7?`rgba(246,251,255,${a})`:`rgba(109,139,156,${a})`;
    c.beginPath();c.ellipse(x,y,r,r*.56,0,0,TAU);c.fill()}
  },128);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(18,22);tex.anisotropy=2;
  const groundMat=new T.MeshStandardMaterial({map:tex,color:0xadb8c2,roughness:1});
  const ground=new T.Mesh(new T.PlaneGeometry(125,210),groundMat);
  ground.rotation.x=-PI/2;ground.position.z=28;scene.add(ground);
  pathMesh(.018,1.88,material(0xb6bec2));
  pathMesh(.023,1.54,material(0x9fa1a8));
  pathMesh(.027,.86,material(0xa8a7ac));
  const plaza=new T.Mesh(new T.CircleGeometry(5.3,24),material(0xa8a7ab));plaza.rotation.x=-PI/2;plaza.position.set(road(20)+2.5,.028,20);scene.add(plaza);
 }
 function buildWorld(){
  randomState=317531;sky();ground();
  const q=layer(), groundShade=layer();
  const darkTex=makeHalo('29,50,65'), warmTex=flare();
  const shade=new T.MeshBasicMaterial({map:darkTex,transparent:true,depthWrite:false,opacity:.58,polygonOffset:true,polygonOffsetFactor:-1});
  const colorsWarm=new T.MeshBasicMaterial({map:warmTex,transparent:true,depthWrite:false,opacity:.82,depthTest:true});
  const banks=[material(0xb3c4d1),material(0xc8d8e4),material(0x9aaebd),material(0xb2c3d3)];
  function blob(x,y,z,a,b,c,mat,qref=q,rx=0,rz=0){enqueue(qref,bodies.sphere,mat,x,y,z,a,b,c,rx,rand()*3,rz)}
  function shadeAt(x,z,w,d,op=shade){shadows.push({x,z,w,d,warm:op===colorsWarm});enqueue(groundShade,bodies.plane,op,x,.051,z,w,d,1,-PI/2)}
  function pine(x,z,s,rot,showfrost=true){
   shadeAt(x+.18,z-.15,2.9*s,2.3*s);
   const bark=material(0x50443e), lower=material(0x264548), middle=material(0x345559), snowA=material(0xbeced6),snowB=material(0xd9e4eb);
   enqueue(q,bodies.cyl,bark,x,s*.79,z,s*.15,s*1.5,s*.15,0,rot);
   for(let j=0;j<4;j++){
    const f=1-j*.195,h=(1.48+j*.78)*s, w=(1.1-j*.19)*s;
    enqueue(q,bodies.cone,j<2?lower:middle,x,h,z,w,1.68*f*s,w,0,rot+j*.63);
    if(showfrost)enqueue(q,bodies.cone,j%2?snowA:snowB,x+s*.035,h+s*.24,z,w*.83,1.45*f*s,w*.83,0,rot+j*.63);
   }
  }
  for(let i=0;i<91;i++){
   const z=-17+rand()*110,s=rand()<.5?-1:1,x=road(z)+s*(9+rand()*23);
   pine(x,z,.65+rand()*1.55,rand()*TAU,i%6!==1);
   if(i%3===0)blob(x,.14,z,1.6+rand()*1.8,.22+rand()*.47,1.4+rand()*1.15,banks[i%4]);
  }
  for(let i=0;i<28;i++){
   const x=-70+rand()*140,z=79+rand()*31,h=6.2+rand()*21;
   enqueue(q,bodies.cone,material([0x2b3e50,0x344755,0x43596b,0x4b616f][i%4]),x,h*.37,z,7+rand()*14,h,6+rand()*10,0,rand()*3);
   enqueue(q,bodies.cone,material([0x5d7586,0x6d8497,0x758c9b][i%3]),x,h*.67,z,4+rand()*6,h*.58,4+rand()*4,0,rand()*3);
  }
  for(let i=0;i<100;i++){
   const z=-18+rand()*100,side=rand()<.5?-1:1,x=road(z)+side*(2.14+rand()*1.06);const sz=.12+rand()*.48;
   blob(x,.04,z,sz,.075+rand()*.16,.4*sz+.17,banks[i%4]);
  }
  for(let i=0;i<170;i++){
   const z=-23+rand()*107, x=road(z)+(rand()-.5)*2.84;
   enqueue(q,bodies.sphere,material(i%3===0?0x9b9aa0:0xb1b0b5),x,.03,z,.058+rand()*.15,.019,.055+rand()*.19,.1,rand()*3);
  }
  const treeX=road(20)+2.65, treeZ=20;
  enqueue(q,bodies.cyl,WOOD,treeX,1.88,treeZ,.28,3.75,.28);
  // Overlapping faceted boughs, with irregular contours and frosted ends.
  const fir=[material(0x335c4f),material(0x365d53),material(0x466855),material(0x285345)];
  for(let band=0;band<12;band++){
   const y=.86+band*.59,r=2.72*(1-band/12)**1.17+.01;
   const count=band>7?9:14;
   enqueue(q,bodies.cone,fir[band%4],treeX,y+.41,treeZ,r*.75,2.10-band*.09,r*.75,0,band*.82);
   for(let j=0;j<count;j++){
    const a=j/count*TAU+band*2.01, k=r*(.48+rand()*.31),dy=(rand()-.5)*.27;
    const x=treeX+Math.cos(a)*k,z=treeZ+Math.sin(a)*k;
    enqueue(q,bodies.cone,fir[(j+band)%4],x,y+.17+dy,z,r*(.24+rand()*.19),1.30-band*.065,r*.32,.18*Math.cos(a),a,Math.sin(a)*.29);
    if((j+band)%3===1)enqueue(q,bodies.sphere,material(0x9db5b1),x,y+.26+dy,z,r*.26,.11+r*.018,r*.19,0,a);
   }
  }
  blob(treeX,.12,treeZ,2.22,.28,2.09,SHADE_SNOW);
  shadeAt(treeX,treeZ,11.2,9,colorsWarm);
  for(let band=0;band<6;band++) for(let j=0;j<26;j++){
   const a=j/26*TAU+band*.51, h=1.38+band*.94+j*.018;
   const r=2.55-band*.32+Math.sin(j*2.6)*.15;
   const x=treeX+r*Math.cos(a),z=treeZ+r*Math.sin(a);
   enqueue(q,bodies.sphere,j%7===0?WARM:HOT,x,h,z,.063,.063,.063);
   if((j+band)%4===0)lightDots.push([x,h,z]);
  }
  const starS=new T.Shape();
  for(let i=0;i<10;i++){const a=PI/2+i*PI/5,d=i%2?.17:.43,x=d*Math.cos(a),y=d*Math.sin(a);if(i)starS.lineTo(x,y);else starS.moveTo(x,y)}
  starS.closePath();const star=new T.Mesh(new T.ExtrudeGeometry(starS,{depth:.11,bevelEnabled:true,bevelSize:.035,bevelThickness:.032,bevelSegments:1}),HOT);star.position.set(treeX,8.22,treeZ);
  star.rotation.y=.2;scene.add(star);lightDots.push([treeX,8.22,treeZ]);
  for(let i=0;i<13;i++){
   const a=i/13*TAU,r=1.5+rand()*.8,x=treeX+Math.cos(a)*r,z=treeZ+Math.sin(a)*r;
   const sz=.23+rand()*.25;enqueue(q,bodies.box,material([0x8a5657,0xb79050,0x436660][i%3]),x,sz/2,z,sz,sz*.82,sz,0,a);
   enqueue(q,bodies.box,RIBBON,x,sz*.46,z,sz*.27,sz*.057,sz*1.04,0,a);
  }
  for(let j=0;j<12;j++){
   const z=.1+j*6.3,x=road(z)+(j%2?-2.35:2.35);
   enqueue(q,bodies.cyl,WOOD,x,.99,z,.063,2.0,.063);
   enqueue(q,bodies.box,DARK,x,2.03,z,.38,.09,.38);
   enqueue(q,bodies.box,HOT,x,2.22,z,.17,.30,.17);
   enqueue(q,bodies.box,DARK,x,2.40,z,.39,.11,.39);
   enqueue(q,bodies.cone,SNOW,x,2.54,z,.285,.22,.285,0,.7);
   shadeAt(x,z,3.9,4.25,colorsWarm);lightDots.push([x,2.22,z]);
  }
  for(const h of cabinsData){buildCabin(h,q);shadeAt(h.x-.36,h.z+.22,5.1*h.sz,4.35*h.sz);const fx=Math.sin(h.yaw),fz=Math.cos(h.yaw);
   shadeAt(h.x+fx*1.99,h.z+fz*1.99,3.8*h.sz,3.34*h.sz,colorsWarm);
  }
  flush(q);flush(groundShade);
  const glow=flare();const gmat=new T.PointsMaterial({map:glow,color:0xffc482,size:.55,transparent:true,opacity:.52,depthWrite:false,blending:T.AdditiveBlending,fog:true});
  const glows=new T.BufferGeometry();glows.setAttribute('position',new T.Float32BufferAttribute(lightDots.flat(),3));
  scene.add(new T.Points(glows,gmat));
  localGlare=new T.Sprite(new T.SpriteMaterial({map:glow,color:0xffc170,depthWrite:false,transparent:true,opacity:0,blending:T.AdditiveBlending}));
  scene.add(localGlare);localGlare.scale.setScalar(3.1);
  const arr=new Float32Array(174*3), jitter=new Float32Array(174);
  for(let j=0;j<174;j++){arr[j*3]=(rand()-.5)*28;arr[j*3+1]=.2+rand()*13;arr[j*3+2]=-10+rand()*40;jitter[j]=.48+rand()*1.2}
  const flakeTx=canvasTexture((c,n)=>{const g=c.createRadialGradient(n/2,n/2,n*.03,n/2,n/2,n*.48);g.addColorStop(0,'#fff');g.addColorStop(.34,'rgba(255,255,255,.88)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,n,n)},64);
  const particles=new T.BufferGeometry();particles.setAttribute('position',new T.BufferAttribute(arr,3));
  const snowLayer=new T.Points(particles,new T.PointsMaterial({map:flakeTx,color:0xfff2df,transparent:true,opacity:.8,size:.075,depthWrite:false}));snowLayer.frustumCulled=false;scene.add(snowLayer);snow={layer:snowLayer,arr,jitter,particles};
 }
 const roofPart=new T.Shape();roofPart.moveTo(-1.5,0);roofPart.lineTo(1.5,0);roofPart.lineTo(0,1.03);roofPart.closePath();
 const gable=new T.ExtrudeGeometry(roofPart,{depth:1,bevelEnabled:false,steps:1});gable.translate(0,0,-.5);
 function buildCabin(h,q){
  const sx=[1,.91,1.03,1.045,.94][h.type], sz=[1,.92,1.16,1.05,.98][h.type], Y=[0,.2,.15,-.035,.28][h.type];
  const matrix=new T.Matrix4().compose(v3(h.x,0,h.z),new T.Quaternion().setFromAxisAngle(v3(0,1,0),h.yaw),v3(h.sz,h.sz,h.sz));
  const color=material(h.paint), roof=material([0x604b49,0x4b5c68,0x514947,0x425456,0x654f54][h.type]), roofShade=material(0x8da3b3);
  const wood=material([0x62453d,0x435652,0x655344,0x425460,0x5d3f46][h.type]);
  const B=(x,y,z,w,hh,d,mat,rx=0,ry=0,rz=0)=>enqueue(q,bodies.box,mat,x,y,z,w,hh,d,rx,ry,rz,matrix);
  const m=(g,x,y,z,w,hh,d,mat,rx=0,ry=0,rz=0)=>enqueue(q,g,mat,x,y,z,w,hh,d,rx,ry,rz,matrix);
  const depth=2.52*sz, front=depth/2, width=2.94*sx, half=width/2, wallTop=2.08+Y;
  B(0,.138,0,width+.2,.23,depth+.17,STONE);
  B(0,wallTop*.5,0,width,wallTop,depth,color);
  m(gable,0,wallTop,0,width/3,1,depth,color);
  const roofA=Math.atan2(1.03,half), rwidth=Math.hypot(half,1.03)+.32;
  for(const side of [-1,1]){
   const rotation=-side*roofA, rcenter=side*(half*.5+.071);
   B(rcenter,wallTop+.45,0,rwidth,.18,depth+.62,roof,0,0,rotation);
   B(rcenter,wallTop+.565,0,rwidth-.09,.105,depth+.49,SNOW,0,0,rotation);
   B(side*(half*.69),wallTop+.375,.04,rwidth*.49,.057,depth+.53,roofShade,0,0,rotation);
   for(let j=0;j<10;j++){
    const z=-depth*.5+j*(depth+.33)/10, dx=rand()*.09;
    m(bodies.sphere,side*(half+dx+.04),wallTop-.025+rand()*.07,z,.13+rand()*.09,.078+rand()*.04,.14+rand()*.12, j%3?SNOW:SHADE_SNOW);
   }
   for(const z of [-front-.018,front+.018]){
    B(rcenter,wallTop+.43,z,rwidth,.087,.104,wood,0,0,rotation);
    B(side*half,wallTop*.5,z,.105,wallTop,.135,wood);
   }
  }
  B(0,wallTop-.035,front+.037,width+.09,.084,.12,wood);
  for(let j=1;j<8;j++){
   const y=j*(wallTop-.22)/8;
   B(0,y,front+.012,width,.016,.024,wood);
   B(-half-.014,y,0,.024,.016,depth,wood);B(half+.014,y,0,.024,.016,depth,wood);
  }
  const cx=(h.n%2?-1:1)*.74, cz=-front*.37;
  B(cx,wallTop+1.02,cz,.38,1.07,.4,material(0x675a54));
  for(let j=0;j<4;j++)B(cx,wallTop+.62+j*.20,cz+.202,.38,.028,.02,wood);
  B(cx,wallTop+1.6,cz,.49,.11,.49,material(0x625249));
  B(cx,wallTop+1.68,cz,.48,.07,.48,SNOW);
  B(cx,wallTop+1.724,cz,.24,.012,.25,DARK);
  if(h.n%3===0)smoke.push({p:v3(cx,wallTop+1.82,cz).applyMatrix4(matrix),o:rand()});
  function window(x,y,z,w,hh,ry=0){
   const fx=Math.sin(ry),fz=Math.cos(ry), frame=wood;
   const W=(a,b,c,wi,he,de,ma)=>B(x+a*fz+c*fx,y+b,z-a*fx+c*fz,wi,he,de,ma,0,ry);
   W(0,0,0,w+.125,hh+.13,.095,frame);W(0,0,.056,w,hh,.034,WINDOW);
   W(0,0,.081,.027,hh,.026,frame);W(0,-.018,.082,w,.027,.025,frame);
   W(0,-hh/2-.071,.073,w+.18,.073,.19,TRIM);
   W(0,-hh/2-.037,.083,w+.17,.026,.17,SNOW);
   W(0,hh/2+.067,.038,w+.18,.045,.135,frame);
   lightDots.push(v3(x+fx*.105,y,z+fz*.105).applyMatrix4(matrix).toArray());
  }
  window(-half*.57,1.14,front,.52,.61);window(half*.57,1.14,front,.52,.61);
  window(0,wallTop+.47,front,.37,.34);
  window(half,.97,.35,.58,.65,PI/2);window(-half,.97,.35,.58,.65,-PI/2);
  if(h.type===0||h.type===2){
   for(let j=0;j<14;j++){const i=j/13*2-1;
    m(bodies.sphere,i*half,wallTop-.12+.45*Math.sin(Math.abs(i)*1.51),front+.095,.027,.027,.027,j%4===0?HOT:WARM);
   }
  }
  if(h.type%2===0){
   for(const side of [-1,1]){
    B(side*(half-.17),.22,front+.24,.53,.31,.47,wood);
    m(bodies.sphere,side*(half-.17),.41,front+.24,.29,.12,.26,SNOW);
   }
  }
  // A real hinged leaf; the glowing interior is behind the leaf and occluded when closed.
  const dw=.71, dh=1.51, dz=front+.071;
  B(0,dh/2+.115,front+.017,dw+.19,dh+.11,.145,wood);
  B(0,dh/2+.115,front+.096,dw-.075,dh-.08,.054,WARM);
  B(-dw/2-.045,dh/2+.106,front+.116,.089,dh+.13,.115,TRIM);
  B(dw/2+.045,dh/2+.106,front+.116,.089,dh+.13,.115,TRIM);
  B(0,dh+.15,front+.111,dw+.17,.087,.14,TRIM);
  B(0,.08,dz+.18,1.08,.145,.52,STONE);B(0,.15,dz+.18,1.08,.037,.52,SNOW);
  B(0,.054,dz+.53,1.21,.105,.25,SHADE_SNOW);
  const home=new T.Group();home.position.set(h.x,0,h.z);home.rotation.y=h.yaw;home.scale.setScalar(h.sz);scene.add(home);
  const pivot=new T.Group();pivot.position.set(-dw/2,.138,dz+.08);home.add(pivot);
  box(dw/2,dh/2,0,dw,dh,.09,wood,pivot);
  box(dw/2,dh*.53,.055,dw*.84,dh*.83,.025,color,pivot);
  for(let j=1;j<5;j++)box(dw*j/5,dh*.5,.073,.015,dh*.9,.012,wood,pivot);
  const knob=new T.Mesh(bodies.sphere,RIBBON);knob.scale.setScalar(.048);knob.position.set(dw*.81,dh*.51,.097);pivot.add(knob);
  if(h.n%3!==0){const ring=new T.Mesh(new T.TorusGeometry(.13,.032,5,12),material(0x48644c));ring.position.set(dw/2,dh*.70,.083);pivot.add(ring)}
  const hit=new T.Mesh(new T.BoxGeometry(width+.22,wallTop+.85,depth+.33),new T.MeshBasicMaterial({visible:false}));hit.position.set(0,(wallTop+.85)/2,0);hit.userData.n=h.n;home.add(hit);
  const frontWorld=v3(0,1.2,front+.22).applyMatrix4(matrix), pole=v3(0,wallTop+1.08,.06).applyMatrix4(matrix);
  home.updateWorldMatrix(true,true);const closedDoor=[];pivot.traverse(o=>{if(o.isMesh)closedDoor.push(softObject(o.geometry,o.material,o.matrixWorld))});
  rows[h.n-1]={...h,pivot,hit,pole,frontWorld,home,closedDoor};
 }
 function mountMarkers(){
  cabinsData.forEach(h=>{
   if(!rows[h.n-1]){
    const f=v3(Math.sin(h.yaw),0,Math.cos(h.yaw));rows[h.n-1]={...h,pivot:{rotation:{y:0}},pole:v3(h.x,3.4*h.sz,h.z),frontWorld:v3(h.x,1.2*h.sz,h.z).addScaledVector(f,1.3*h.sz)};
   }
   const button=document.createElement('button');button.className='house-marker';button.type='button';button.tabIndex=-1;button.hidden=true;
   button.innerHTML='<span>'+String(h.n).padStart(2,'0')+'</span>';button.setAttribute('aria-label','Abrir casita '+h.n);
   button.dataset.day=h.n;button.addEventListener('click',e=>{if(e.detail===0&&!moving&&!active)select(h.n,button)});
   markers.append(button);iconButtons.push(button);
  });
 }
 function updateMarkers(){
  const rendered=[];
  rows.forEach((h,i)=>{
   const b=iconButtons[i];if(!b)return;
   const d=camera.position.distanceToSquared(h.pole);
   markerPos.copy(h.pole).project(camera);
   const camZ=markerPos.z<1&&markerPos.z>-1, nearby=Math.abs(h.z-pose.tz)<18;
   const left=(markerPos.x+1)*width/2,top=(1-markerPos.y)*height/2;
   if(!moving&&camZ&&nearby&&left>21&&left<width-21&&top>96&&top<height-105)rendered.push({i,b,d,left,top});
   else if(!b.hidden)b.hidden=true;
  });
  rendered.sort((a,b)=>a.d-b.d);
  visible.length=0;
  for(const c of rendered){
   if(visible.some(p=>(p.left-c.left)**2+(p.top-c.top)**2<28**2)){c.b.hidden=true;continue}
   visible.push(c);c.b.hidden=false;c.b.style.left=c.left+'px';c.b.style.top=c.top+'px';c.b.style.zIndex=String(2000-(c.d|0));c.b.classList.toggle('seen',seenState(c.i+1));
  }
 }
 function setCam(){const vx=pose.tx-pose.x,vz=pose.tz-pose.z,l=Math.hypot(vx,vz);
  const a=Math.atan2(vx,vz)+orbit.yaw;
  const tx=pose.x+Math.sin(a)*l,tz=pose.z+Math.cos(a)*l;
  camera.position.set(pose.x+Math.sin(a)*orbit.dolly,pose.y,pose.z+Math.cos(a)*orbit.dolly);
  camera.lookAt(tx,pose.ty+orbit.pitch,tz);camera.updateMatrixWorld();
 }
 function animate(start,now,duration,mutator){
  const t=duration?clamp((now-start)/duration,0,1):1;mutator(t);return t>=1;
 }
 let tween=null;
 function to(p,duration=1200,curve=ease,endOrbit={yaw:0,pitch:0,dolly:0},useRoad=false){
  const initial=clonePose(pose), turn={...orbit}, started=performance.now(), token=generation;
  if(reduce()||duration===0){pose=clonePose(p);Object.assign(orbit,endOrbit);setCam();return Promise.resolve(true)}
  if(tween)tween.resolve(false);
  return new Promise(resolve=>{
    tween={resolve,fn(now){if(token!==generation){resolve(false);return true}
    return animate(started,now,duration,t=>{
      const f=curve(t);for(const k in p)pose[k]=mix(initial[k],p[k],f);
      if(useRoad)pose.x=road(pose.z)+mix(initial.x-road(initial.z),p.x-road(p.z),f);
      for(const k of ['yaw','pitch','dolly'])orbit[k]=mix(turn[k],endOrbit[k],f);
      if(t===1)resolve(true);
    })}};
  });
 }
 let leaf=null;
 function swing(h,angle,duration){
  if(leaf)leaf.resolve(false);
  if(reduce()||!duration){h.pivot.rotation.y=angle;if(angle&&localGlare){localGlare.position.copy(h.frontWorld);localGlare.material.opacity=.71}return Promise.resolve(true)}
  const from=h.pivot.rotation.y,start=performance.now(),token=generation;
  if(localGlare)localGlare.position.copy(h.frontWorld);
  return new Promise(resolve=>{leaf={resolve,fn(now){if(token!==generation){resolve(false);return true}
   return animate(start,now,duration,t=>{
    h.pivot.rotation.y=mix(from,angle,1-(1-t)**3);
    if(localGlare)localGlare.material.opacity=Math.abs(h.pivot.rotation.y)*.41;
    if(t===1)resolve(true);
   });
  }}});
 }
 function frame(now){
  if(!live)return;
  const dt=clamp((now-(previous||now))/1000,0,.05);previous=now;
  if(tween?.fn(now))tween=null;
  if(leaf?.fn(now))leaf=null;
  if(!moving&&!active&&walkZ!==walkTarget){
   walkZ=reduce()?walkTarget:mix(walkZ,walkTarget,1-Math.exp(-27*dt));
   if(Math.abs(walkZ-walkTarget)<.015)walkZ=walkTarget;
   pose=pathPose(walkZ);
  }
  setCam();
  if(rendererType==='webgl'){
   if(!reduce()&&snow.layer){
    const arr=snow.arr;
    for(let j=0;j<snow.jitter.length;j++){
     const i=j*3;arr[i]+=.29*dt;arr[i+1]-=dt*snow.jitter[j];arr[i+2]+=.11*dt;
     if(arr[i+1]<.15){arr[i+1]=13;arr[i]=pose.x+(rand()-.5)*34;arr[i+2]=pose.z-5+rand()*31}
    }
    snow.particles.attributes.position.needsUpdate=true;snow.layer.visible=true;
   }else if(snow.layer)snow.layer.visible=false;
  }
  renderer.render(scene,camera);updateMarkers();raf=requestAnimationFrame(frame);
 }
 const swFaces=new Map();
 function meshFaces(g){
  if(swFaces.has(g))return swFaces.get(g);
  let faces;
  if(g===bodies.box){
   const P=[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]];
   faces=[[3,2,1,0],[4,5,6,7],[0,4,7,3],[2,6,5,1],[7,6,2,3],[0,1,5,4]].map(ids=>ids.map(n=>P[n]));
  }else if(g===bodies.cone||g===bodies.cyl){
   const n=7, bottom=Array.from({length:n},(_,i)=>[Math.sin(TAU*i/n),-.5,Math.cos(TAU*i/n)]),tip=[0,.5,0];
   faces=bottom.map((p,i)=>g===bodies.cone?[p,bottom[(i+1)%n],tip]:[p,bottom[(i+1)%n],[bottom[(i+1)%n][0],.5,bottom[(i+1)%n][2]],[p[0],.5,p[2]]]);
  }else{
   const p=g.attributes.position, idx=g.index;
   faces=[];
   const limit=idx?.count??p.count;
   for(let t=0;t<limit;t+=3){
    const a=idx?idx.getX(t):t,b=idx?idx.getX(t+1):t+1,c=idx?idx.getX(t+2):t+2;
    faces.push([[p.getX(a),p.getY(a),p.getZ(a)],[p.getX(b),p.getY(b),p.getZ(b)],[p.getX(c),p.getY(c),p.getZ(c)]]);
   }
  }
  swFaces.set(g,faces);return faces;
 }
 const sun=v3(-.52,.74,-.39).normalize(), pB=v3(),pC=v3(), tmpCol=new T.Color(), fogRGB=[81,103,119];
 function softObject(geometry,mat,matx){
  const mid=v3().setFromMatrixPosition(matx), mul=v3().setFromMatrixScale(matx), scale=Math.max(mul.x,mul.y,mul.z);
  const color=mat.color??new T.Color(0xffffff), light=mat.emissiveIntensity>0&&mat.emissive&&mat.emissive.getHex()!==0;
  const isSnow=[SNOW,SHADE_SNOW].includes(mat);
  const rgb=tmpCol.copy(color).convertLinearToSRGB();
  const tint=[rgb.r*255,rgb.g*255,rgb.b*255];
  const faces=meshFaces(geometry).map(f=>{
   const w=f.map(v=>v3(...v).applyMatrix4(matx)),a=w[0];
   const normal=pB.subVectors(w[1],a).cross(pC.subVectors(w[2],a)).normalize();
   const fshade=light?1.08:isSnow?.74+.29*Math.max(0,normal.dot(sun)):.51+.46*Math.max(0,normal.dot(sun))+.075*Math.max(0,normal.y);
   const c=tint.map((x,i)=>clamp(x*fshade+(light?(i===0?15:5):i*4),0,255));
   return {pts:w,c,n:normal.clone(),base:a};
  });
  return {x:mid.x,y:mid.y,z:mid.z,r:scale,faces,light};
 }
 let texturePattern;
 function drawFallback(ctx){
  const top=ctx.createLinearGradient(0,0,0,height*.72);top.addColorStop(0,'#081223');top.addColorStop(.46,'#1e324b');top.addColorStop(.82,'#516c7a');top.addColorStop(1,'#8a9da6');ctx.fillStyle=top;ctx.fillRect(0,0,width,height);
  const art=document.querySelector('.hero-art');
  if(art?.complete&&art.naturalWidth){
   const h=art.naturalHeight*.37, dw=width,dh=height*.53,w=Math.min(art.naturalWidth,h*dw/dh),x=clamp((art.naturalWidth-w)*(.51+orbit.yaw*.15),0,art.naturalWidth-w);
   ctx.globalAlpha=.38;ctx.drawImage(art,x,0,w,h,0,0,dw,dh);ctx.globalAlpha=1;
   const fade=ctx.createLinearGradient(0,dh*.57,0,dh);fade.addColorStop(0,'rgba(51,76,93,0)');fade.addColorStop(1,'#334c5d');ctx.fillStyle=fade;ctx.fillRect(0,dh*.57,width,dh*.43);
  }
  const mat=camera.matrixWorldInverse.elements, f=height/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)));
  const cx=width*.5,cy=height*.5;
  function project(x,y,z){
   const d=-(mat[2]*x+mat[6]*y+mat[10]*z+mat[14]);
   if(d<.07)return null;
   return [cx+f*(mat[0]*x+mat[4]*y+mat[8]*z+mat[12])/d,cy-f*(mat[1]*x+mat[5]*y+mat[9]*z+mat[13])/d,d];
  }
  function pathFill(points,c){
   if(points.some(p=>!p))return;ctx.fillStyle=c;ctx.beginPath();
   points.forEach((a,i)=>i?ctx.lineTo(a[0],a[1]):ctx.moveTo(a[0],a[1]));ctx.closePath();ctx.fill();
  }
  const pano=(pose.tx-pose.x)*18+orbit.yaw*205;
  for(let j=0;j<115;j++){
   const x=(((j*793.11+pano*(.4+(j%3)*.22))%613+613)%613)/613*width,y=((j*191.57)%257)/257*height*.52;
   ctx.fillStyle=j%7?'rgba(177,192,217,.52)':'rgba(230,238,247,.87)';ctx.fillRect(x,y,j%5?.67:1.45,j%5?.67:1.45);
  }
  const mx=(.77-orbit.yaw*.24)*width,my=height*.195+(pose.ty-2.15)*1.85;
  const moon=ctx.createRadialGradient(mx,my,5,mx,my,width*.17);moon.addColorStop(0,'rgba(200,224,246,.48)');moon.addColorStop(.29,'rgba(173,210,242,.14)');moon.addColorStop(1,'rgba(155,193,226,0)');ctx.fillStyle=moon;ctx.fillRect(0,0,width,height*.54);
  ctx.fillStyle='#dbe6ed';ctx.beginPath();ctx.arc(mx,my,Math.max(5,Math.min(13,width*.025)),0,TAU);ctx.fill();
  const hor=height*(.51+(pose.ty+orbit.pitch-pose.y)*.019);
  for(let band=0;band<3;band++){
   const pts=[],rocks=[],h=height*(.5+band*.036)+(hor-height*.5)*.8;
   for(let j=0;j<53;j++){
    const k=j/panoScale(), x=j*width/52,t=k+.014*pano/(band+1)+band;
    const y=h-(Math.abs(Math.sin(t*1.21)*.59+Math.sin(t*.34+.7)*.27+Math.sin(t*2.27+.4)*.14))*height*(.18-band*.034);
    pts.push([x,y]);if(band===0&&j%3===0)rocks.push([x,y]);
   }
   pathFill([[0,height],...pts,[width,height]],['#40596e','#324c5c','#2c4854'][band]);
   if(band===0)for(const [x,y] of rocks)if(y<h-height*.085)pathFill([[x-width*.026,y+height*.03],[x,y],[x+width*.039,y+height*.027],[x+width*.011,y+height*.021],[x-width*.004,y+height*.016]],'rgba(159,190,211,.3)');
  }
  const snowBg=ctx.createLinearGradient(0,hor,0,height);snowBg.addColorStop(0,'#738ca0');snowBg.addColorStop(.37,'#a9bbc9');snowBg.addColorStop(1,'#bdcbd2');
  ctx.fillStyle=snowBg;ctx.fillRect(0,hor,width,height-hor);
  for(let j=83;j>Math.floor(pose.z-15);j--){
   const a=road(j),b=road(j+1),w=1.58+Math.sin(j*1.8)*.065,w2=1.67+Math.sin(j*1.9)*.075;
   pathFill([project(a-w-.16,.006,j),project(a+w+.16,.006,j),project(b+w2+.16,.006,j+1),project(b-w2-.16,.006,j+1)],'#b2c1c9');
   pathFill([project(a-w,.01,j),project(a+w,.01,j),project(b+w2,.01,j+1),project(b-w2,.01,j+1)],j%5===0?'#9ca6ae':'#9aa5ad');
   pathFill([project(a-.74,.02,j),project(a+.74,.02,j),project(b+.73,.02,j+1),project(b-.73,.02,j+1)],j%6===0?'#a3adb5':'#a1abb3');
  }
  for(const o of shadows){
   const p=project(o.x,.02,o.z);
   if(!p||p[2]>39||p[0]<-90||p[0]>width+90||p[1]>height+80)continue;
   const a=o.w*f*.51/p[2], b=o.d*f*.32/p[2]*(.53+Math.max(0,p[1]-hor)/height);
   if(a<2||b<1)continue;
   ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,b/a);
   const grad=ctx.createRadialGradient(0,0,0,0,0,a);
   grad.addColorStop(0,o.warm?'rgba(251,187,103,.42)':'rgba(39,62,78,.28)');grad.addColorStop(.47,o.warm?'rgba(231,174,99,.19)':'rgba(39,62,78,.16)');grad.addColorStop(1,'rgba(70,85,104,0)');
   ctx.fillStyle=grad;ctx.fillRect(-a,-a,a*2,a*2);ctx.restore();
  }
  const entries=[];
  const cam=camera.position;
  function emit(o){
   const pc=project(o.x,o.y,o.z);
   if(!pc||pc[2]>82||pc[2]>37&&o.r<.11||pc[2]>23&&o.r<.055)return;
   const r=o.r*f/(pc[2])*.97; if(pc[0]+r<-3||pc[0]-r>width+3||pc[1]+r<-3||pc[1]-r>height+3)return;
   for(const face of o.faces){
    const {n,base}=face;if(n.x*(cam.x-base.x)+n.y*(cam.y-base.y)+n.z*(cam.z-base.z)<-.003)continue;
    const pts=face.pts.map(v=>project(v.x,v.y,v.z));
    if(pts.some(v=>!v))continue;
    entries.push({depth:pts.reduce((x,p)=>x+p[2],0)/pts.length,pts,c:face.c});
   }
  }
  for(const o of softwareObjects)emit(o);
  for(const row of rows){
   if(!row.home||Math.hypot(row.x-cam.x,row.z-cam.z)>39)continue;
   if(!row.pivot.rotation.y)for(const o of row.closedDoor)emit(o);
   else{row.home.updateWorldMatrix(true,true);row.pivot.traverse(o=>{if(o.isMesh)emit(softObject(o.geometry,o.material,o.matrixWorld))});}
  }
  const star=project(road(20)+2.65,8.22,20);
  for(const [x,y,z] of lightDots){
   const p=project(x,y,z);if(!p||p[2]>51||p[0]<-20||p[0]>width+20||p[1]<-20||p[1]>height+20)continue;
   entries.push({depth:p[2]-.08,glow:p,r:clamp(.23*f/p[2],2,32)});
  }
  entries.sort((a,b)=>b.depth-a.depth);
  for(const o of entries){
   if(o.glow){
    const [x,y]=o.glow,r=o.r, glow=ctx.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,'rgba(255,220,152,.46)');glow.addColorStop(.35,'rgba(251,185,93,.25)');glow.addColorStop(1,'rgba(251,185,93,0)');ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,r*2,r*2);
   }else{
    const d=1-Math.exp(-o.depth*o.depth*.00024),c=o.c.map((v,i)=>Math.round(mix(v,fogRGB[i],d)));
    pathFill(o.pts,`rgb(${c[0]},${c[1]},${c[2]})`);
   }
  }
  if(star&&star[2]<73){const [x,y]=star,r=clamp(.43*f/star[2],3,33);ctx.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,k=r*(i%2?.42:1);ctx.lineTo(x+k*Math.cos(a),y+k*Math.sin(a))}
   ctx.closePath();ctx.fillStyle='#ffdd95';ctx.fill();ctx.shadowColor='#fff1a9';ctx.shadowBlur=12;ctx.fill();ctx.shadowBlur=0;}
  if(!reduce()){
   const ts=performance.now()/1000;
   for(let j=0;j<65;j++){
    const x=((j*792.17+ts*(.45+(j%4)*.49)*8)%913)/913*width,y=(((j*177.57+ts*10*(1+(j%5)*.52))%677)/677)*height;
    const r=j%9===0?1.6:j%4===0?1.12:.56;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=j%9===0?'rgba(246,243,229,.65)':'rgba(237,244,255,.43)';ctx.fill();
   }
  }
  if(!texturePattern){const c=document.createElement('canvas');c.width=96;c.height=96;const t=c.getContext('2d'),data=t.createImageData(96,96);let s=3401;
    for(let i=0;i<data.data.length;i+=4){s=(s*1103515245+12345)>>>0;const v=(s>>>16)&255;data.data[i]=data.data[i+1]=data.data[i+2]=v;data.data[i+3]=v>128?24:16}t.putImageData(data,0,0);texturePattern=ctx.createPattern(c,'repeat');}
  ctx.fillStyle=texturePattern;ctx.globalAlpha=.3;ctx.fillRect(0,0,width,height);ctx.globalAlpha=1;
 }
 function panoScale(){return 2.93}
 function targetAt(x,y){
  const rect=view.getBoundingClientRect();mouse.set((x-rect.left)/width*2-1,1-(y-rect.top)/height*2);
  if(rendererType==='webgl'){closeRay.setFromCamera(mouse,camera);return closeRay.intersectObjects(rows.map(h=>h.hit).filter(Boolean),false)[0]?.object.userData.n}
  const sorted=[...visible].sort((a,b)=>(a.left-x)**2+(a.top-y)**2-((b.left-x)**2+(b.top-y)**2));
  if(sorted[0]&&Math.hypot(sorted[0].left-x,sorted[0].top-y)<88)return sorted[0].i+1;
 }
 // Follow the street as the pointer moves, not when the gesture ends.
 function advance(meters){
  if(!live||moving||active)return;
  walkTarget=clamp(walkTarget+meters,WALK_START,WALK_END);
 }
 view.addEventListener('pointerdown',e=>{
  if(!live||moving||active||e.button!==0||drag)return;
  drag={x:e.clientX,y:e.clientY,time:performance.now(),yaw:orbit.yaw,z:walkTarget,id:e.pointerId,
    pointerType:e.pointerType,marker:e.target.closest?.('.house-marker')};
  view.setPointerCapture(e.pointerId);
 });
 view.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.axis&&Math.hypot(x,y)<7)return;
  if(!drag.axis)drag.axis=Math.abs(y)>=Math.abs(x)*.85?'walk':'look';
  if(drag.axis==='walk'){
   const metersPerPixel=30/Math.max(365,height);
   const direction=drag.pointerType==='touch'?1:-1;
   walkTarget=clamp(drag.z+direction*y*metersPerPixel,WALK_START,WALK_END);
  }else orbit.yaw=clamp(drag.yaw+x*.0036,-.72,.72);
 });
 view.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const start=drag;drag=null;
  if(!start.axis&&!moving&&!active&&performance.now()-start.time<550){
   const n=Number(start.marker?.dataset.day)||targetAt(e.clientX,e.clientY);
   if(n)select(n,iconButtons[n-1]?.hidden?null:iconButtons[n-1]);
  }
 });
 const cancelDrag=e=>{if(drag?.id===e.pointerId)drag=null};
 view.addEventListener('pointercancel',cancelDrag);view.addEventListener('lostpointercapture',cancelDrag);
 view.addEventListener('wheel',e=>{
  if(!live||moving||active||e.ctrlKey)return;e.preventDefault();
  const pixels=e.deltaY*(e.deltaMode===1?17:e.deltaMode===2?height:1);
  advance(clamp(pixels,-height,height)*30/Math.max(365,height));
 },{passive:false});
 const world={
  get mode(){return rendererType},
  get moving(){return moving},
  get selectState(){return active?.n??null},
  get pose(){return {...pose,yaw:orbit.yaw,pitch:orbit.pitch,dolly:orbit.dolly}},
  enter(){
   if(!renderer)init();if(!live){live=true;raf=requestAnimationFrame(frame)}
   resize();generation++;walkZ=walkTarget=WALK_START;moving=true;active=null;prior=null;drag=null;orbit.yaw=orbit.pitch=orbit.dolly=0;
   pose={x:road(-14)-1.28,y:5.75,z:-14,tx:road(19)+2.6,ty:3.15,tz:19};
   setCam();renderer.render(scene,camera);
   return to(cameraFor(0),1170,t=>1-(1-t)**3).then(ok=>{if(ok)moving=false;return ok});
  },
  leave(){
   generation++;live=false;cancelAnimationFrame(raf);moving=false;drag=null;
   if(tween){tween.resolve(false);tween=null}
   if(leaf){leaf.resolve(false);leaf=null}
   if(active)active.pivot.rotation.y=0;active=null;prior=null;
   if(localGlare)localGlare.material.opacity=0;
  },
  advance,
  async open(n){
   if(!live||moving||active||!rows[n-1])return false;
   const h=rows[n-1],dest=(n-1)/6|0;walkTarget=walkZ;prior={...clonePose(pose),orbit:{...orbit}};active=h;moving=true;
   if(Math.abs(pose.z-h.z)>20){if(!await to(cameraFor(dest),790))return false}
   if(!await to(lookFromHouse(h),750))return false;
   if(!await swing(h,-1.65,440))return false;
   moving=false;return true;
  },
  async close(){
   if(!active||!prior)return;
   const h=active,r=prior;moving=true;
   await swing(h,0,250);
   const {orbit:savedOrbit,...cameraPose}=r;if(!await to(cameraPose,720,ease,savedOrbit))return;
   active=null;prior=null;moving=false;
  },
  setSeen(values){seen.clear();for(const n of values)seen.add(n)},
  rotate(d){if(!moving)orbit.yaw=clamp(orbit.yaw+d,-.72,.72)},
  focusMarker(n){const b=iconButtons[n-1];if(b&&!b.hidden)b.focus({preventScroll:true})}
 };
 return world;
}
