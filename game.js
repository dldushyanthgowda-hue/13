(() => {
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=Math.random,money=n=>"₹"+Math.floor(n).toLocaleString("en-IN");
const CARS=[
  {n:"Kestrel R",type:"Canopy sports prototype",c:0xfa4622,v:64,a:22,p:0,h:1.24,brakes:43,looseGrip:0.55,model:"kestrel",visualModel:"kestrelR",bodyType:"coupe",scale:[1.02,.99,1],frontWidth:1,hoodHeight:1,wheelRadius:.405,wheelTrack:1,wheelBase:1.46,wheelStyle:"split5",wheelColor:0xc5a465,tireWidth:.35,tireProfile:.21,brakeColor:0xd52e3b,paintFinish:"metallic",lightStyle:"blade",tailStyle:"bar",grilleStyle:"mesh",interiorColor:0x20242a,seatCount:2,spoiler:true,wingWidth:1.78,raceSpec:true},
  {n:"Aravalli 110",type:"Five-door expedition SUV",c:0x667966,v:61,a:23,p:1800,h:1.34,brakes:44,looseGrip:.92,model:"aravalli",bodyType:"suv",scale:[1,1,1],wheelRadius:.465,wheelTrack:.90,wheelStyle:"offroad",wheelColor:0xb3ab90,tireWidth:.29,paintFinish:"metallic",interiorColor:0x9e7652,seatCount:4},
  {n:"C13 Summit X8",type:"Defender-style 110 4x4",c:0x175565,v:61,a:23,p:3900,h:1.38,brakes:42,looseGrip:0.9,model:"defender110",bodyType:"suv",scale:[1.06,1.08,1.04],frontWidth:1.02,hoodHeight:1.02,wheelRadius:.48,wheelTrack:1.08,wheelBase:1.42,wheelStyle:"offroad",wheelColor:0xc49e67,tireWidth:.34,tireProfile:.34,brakeColor:0xc43e35,paintFinish:"metallic",lightStyle:"round",tailStyle:"vertical",grilleStyle:"upright",interiorColor:0x332d27,seatCount:5,spoiler:false,grille:true},
  {n:"C13 Apex GT3",type:"Front-engine GT coupe",c:0xeee6cf,v:75,a:27,p:6000,h:1.53,brakes:52,looseGrip:0.53,model:"pearl",scale:[1.01,1.02,1.01],frontWidth:.91,hoodHeight:1.02,wheelRadius:.415,wheelTrack:.98,wheelBase:1.49,wheelStyle:"five",wheelColor:0x464e56,tireWidth:.38,tireProfile:.22,brakeColor:0xd52e3b,paintFinish:"gloss",lightStyle:"round",tailStyle:"ring",grilleStyle:"oval",interiorColor:0x22282c,seatCount:2,spoiler:false,wingWidth:1.65,stripe:0x191c20,roundLights:true},
  {n:"C13 Papaya 720",type:"Mid-engine supercar",c:0xfb6826,v:83,a:29,p:8200,h:1.56,brakes:50,looseGrip:0.47,model:"papaya",scale:[.98,.92,1.02],frontWidth:.78,hoodHeight:.95,wheelRadius:.405,wheelTrack:.96,wheelBase:1.42,wheelStyle:"turbine",wheelColor:0x4c555f,tireWidth:.39,tireProfile:.19,brakeColor:0xf0d65b,paintFinish:"metallic",lightStyle:"hook",tailStyle:"thin",grilleStyle:"split",interiorColor:0x252221,seatCount:2,spoiler:true,wingWidth:1.48,scoop:true},
  {n:"C13 Sunburst ZR",type:"Widebody muscle coupe",c:0xf4b72e,v:74,a:28,p:10600,h:1.37,brakes:46,looseGrip:0.55,model:"sunburst",bodyType:"muscle",scale:[1.12,1.02,1],frontWidth:1.12,hoodHeight:1.06,wheelRadius:.425,wheelTrack:1.03,wheelBase:1.58,wheelStyle:"five",wheelColor:0x535965,tireWidth:.43,tireProfile:.28,brakeColor:0xd35428,paintFinish:"gloss",lightStyle:"stacked",tailStyle:"fullwidth",grilleStyle:"open",interiorColor:0x403a31,seatCount:4,spoiler:false,wingWidth:1.8,stripe:0x171a1e,hoodVents:true},
  {n:"C13 Violet R",type:"Luxury grand tourer",c:0x782e86,v:80,a:26,p:13200,h:1.45,brakes:47,looseGrip:0.55,model:"violet",scale:[1.04,1.06,1.04],frontWidth:.98,hoodHeight:1.04,wheelRadius:.405,wheelTrack:.99,wheelBase:1.52,wheelStyle:"multi",wheelColor:0xd5c6ad,tireWidth:.38,tireProfile:.22,brakeColor:0xd3a33b,paintFinish:"pearl",lightStyle:"quad",tailStyle:"sweep",grilleStyle:"crest",interiorColor:0x35282c,seatCount:4,spoiler:false,quadLights:true},
  {n:"C13 Obsidian X",type:"Track hypercar",c:0x253239,v:92,a:32,p:16000,h:1.64,brakes:55,looseGrip:0.5,model:"obsidian",scale:[1.03,.91,1.08],frontWidth:.84,hoodHeight:.94,wheelRadius:.425,wheelTrack:1.01,wheelBase:1.43,wheelStyle:"forgedY",wheelColor:0xae9576,tireWidth:.42,tireProfile:.18,brakeColor:0xff6428,paintFinish:"matte",lightStyle:"laser",tailStyle:"segmented",grilleStyle:"split",interiorColor:0x363a3c,seatCount:2,spoiler:true,wingWidth:1.58,scoop:true},
  {n:"VORTEX S9",type:"Luxury performance sedan",c:0xc2d5de,v:78,a:25,accel:8.5,p:150000,h:1.34,handling:8,brakes:48,looseGrip:0.65,model:"vortex",bodyType:"sedan",scale:[1.04,1.02,1.04],frontWidth:1.1,hoodHeight:1.02,wheelRadius:.4,wheelTrack:.97,wheelBase:1.52,wheelStyle:"turbine",wheelColor:0x465460,tireWidth:.37,tireProfile:.23,brakeColor:0xc43039,paintFinish:"metallic",lightStyle:"blade",tailStyle:"bar",grilleStyle:"upright",interiorColor:0x292c2f,seatCount:5,spoiler:false,grille:true}
]
const PAINTS=[{n:"Gloss black",c:0x11151b},{n:"Pearl white",c:0xe9edf0},{n:"Metallic silver",c:0xb8c1ca},{n:"Deep red",c:0x8e1827},{n:"Racing blue",c:0x1266b0},{n:"Dark green",c:0x174c3c},{n:"Yellow",c:0xe3b72f},{n:"Orange",c:0xe96e27},{n:"Purple",c:0x71408f},{n:"Violet",c:0x48206d},{n:"Matte grey",c:0x545b61}];
const PAINT_FINISHES=[{id:"gloss",n:"Gloss"},{id:"metallic",n:"Metallic"},{id:"pearl",n:"Pearl"},{id:"matte",n:"Matte"}];
const WHEEL_COLORS=[{n:"Silver",c:0xb8c3ce},{n:"Graphite",c:0x343a40},{n:"Black",c:0x14171b},{n:"Gold",c:0xb78a43},{n:"Body color",c:"body"}];
const KESTREL_STRIPES=[{id:"none",n:"Clean"},{id:"racing",n:"Ivory nose stripe"}];
const GLASS_TINTS=[{v:.76,n:"Light"},{v:.52,n:"Factory"},{v:.38,n:"Privacy"},{v:.24,n:"Dark"}];
const INTERIOR_COLORS=[{n:"Charcoal",c:0x25292d},{n:"Black",c:0x151719},{n:"Tan",c:0x72563d},{n:"Ivory",c:0xc4bba5},{n:"Burgundy",c:0x48242a}];
const EXHAUST_LAYOUTS=["twin","center","none","quad","center","quad","twin","center","twin"];
CARS.forEach((c,i)=>{
  c.id=c.model;c.name=c.n;c.category=c.type;c.price=c.p;c.bodyColor=c.c;c.paintType=c.paintFinish;c.asset=null;
  c.performanceStats={topSpeed:c.v,acceleration:c.a,handling:c.h};c.exhaustLayout=EXHAUST_LAYOUTS[i];
});
const DECALS=[{id:"none",n:"Clean"},{id:"racing",n:"Racing stripes"},{id:"bolt",n:"Lightning"},{id:"flame",n:"Flames"}],TIRES=[{id:"street",n:"Street"},{id:"track",n:"Track slicks"},{id:"rally",n:"Rally"},{id:"whitewall",n:"Whitewall"}],MIRRORS=[{id:"classic",n:"Classic"},{id:"sport",n:"Sport"},{id:"carbon",n:"Carbon"},{id:"off",n:"Off"}],HEADLIGHTS=[{id:"standard",n:"Standard"},{id:"ice",n:"Ice blue"},{id:"off",n:"Off"}];
const VehicleCollision=C13VehicleSystem.Collision;
function applyVehicleCollider(vehicle,config,look={}){
  const scale=config.scale||[1,1,1],sx=Math.abs(scale[0]||1),sz=Math.abs(scale[2]||1),track=config.wheelTrack||1.055,tireWidth=look.tireWidth||config.tireWidth||.32;
  vehicle.userData.collisionHalfLength=config.model==="aravalli"?2.49:2.22*sz;
  vehicle.userData.collisionHalfWidth=Math.max(1.04,track+tireWidth/2+.015)*sx;
  return vehicle;
}
function vehicleBody(vehicle,x=vehicle.x,z=vehicle.z,angle=vehicle.ang){
  return{x,z,angle,halfLength:vehicle.userData.collisionHalfLength||2.22,halfWidth:vehicle.userData.collisionHalfWidth||1.22};
}
function vehiclePathLength(from,to){
  const turn=Math.abs(Math.atan2(Math.sin(to.angle-from.angle),Math.cos(to.angle-from.angle)));
  return Math.hypot(to.x-from.x,to.z-from.z)+Math.hypot(from.halfLength,from.halfWidth)*turn;
}
function safeImpactPose(from,to,t){
  const distance=vehiclePathLength(from,to),safeT=Math.max(0,t-Math.min(t,.018/Math.max(distance,.018)));
  return VehicleCollision.poseAt(from,to,safeT);
}
function nearVehicleSweep(from,to,x,z,radius){
  const dx=to.x-from.x,dz=to.z-from.z,len=dx*dx+dz*dz,t=len?clamp(((x-from.x)*dx+(z-from.z)*dz)/len,0,1):0;
  const qx=from.x+dx*t,qz=from.z+dz*t;return Math.hypot(x-qx,z-qz)<=radius+Math.hypot(from.halfLength,from.halfWidth)+.18;
}
const RACE_LEVELS=[
  {name:"Opening Lap",type:"Club sprint",laps:2,obstacles:"Cone gates",theme:0x263d39,sky:0x82909a,obstacle:"cones",rivals:4,reward:500},
  {name:"Tight Chicane",type:"Handling challenge",laps:2,obstacles:"Chicanes & barriers",theme:0x34373d,sky:0x82909a,obstacle:"chicane",rivals:4,reward:750},
  {name:"Monsoon Run",type:"Wet track race",laps:3,obstacles:"Barrels & slick turns",theme:0x263b49,sky:0x718b96,obstacle:"barrels",rivals:5,reward:1000,wet:true},
  {name:"Night Rally",type:"Night endurance",laps:3,obstacles:"Road blocks & cones",theme:0x232742,sky:0x131b2b,obstacle:"barriers",rivals:5,reward:1400},
  {name:"Championship Final",type:"Grand prix",laps:4,obstacles:"Full mixed course",theme:0x39302a,sky:0x463b31,obstacle:"mixed",rivals:6,reward:2200,paceMultiplier:1.04},
  {name:"Dockside Downpour",type:"Coastal sprint",laps:3,obstacles:"Wet chicanes & barrels",theme:0x24424b,sky:0x627e8b,obstacle:"dockside",rivals:5,reward:2600,wet:true,paceMultiplier:1.03},
  {name:"Midnight Express",type:"Night street race",laps:4,obstacles:"Barriers & cone gates",theme:0x20263b,sky:0x101629,obstacle:"barriers",rivals:6,reward:3100,paceMultiplier:1.06},
  {name:"Barrel Gauntlet",type:"Hazard challenge",laps:3,obstacles:"Dense barrels & road blocks",theme:0x4a3328,sky:0x8b7665,obstacle:"dense",rivals:5,reward:3600,paceMultiplier:1.07},
  {name:"Apex Invitational",type:"Pro circuit",laps:4,obstacles:"Mixed high-speed gates",theme:0x29394a,sky:0x73879a,obstacle:"apex",rivals:6,reward:4300,paceMultiplier:1.1},
  {name:"Legends Cup",type:"Endurance championship",laps:5,obstacles:"Full-course endurance",theme:0x44322c,sky:0x574435,obstacle:"finale",rivals:6,reward:5500,paceMultiplier:1.12}
];
let S={cash:0,owned:[0],best:0,unlockedRace:1};
try{Object.assign(S,JSON.parse(localStorage.getItem("cars13v14")||"{}"))}catch(e){}
S.custom=S.custom&&typeof S.custom==="object"?S.custom:{};
S.owned=[...new Set([0,...(Array.isArray(S.owned)?S.owned:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<CARS.length)])];
S.discovered=Array.isArray(S.discovered)?S.discovered:[];
S.cash=Math.max(0,Number(S.cash)||0);S.best=Math.max(0,Number(S.best)||0);
if(!S.owned.includes(S.lastCar))S.lastCar=0;
S.unlockedRace=clamp(Math.floor(Number(S.unlockedRace)||1),1,RACE_LEVELS.length);
if(!S.raceRecords || typeof S.raceRecords!=="object" || Array.isArray(S.raceRecords)) S.raceRecords={};
const save=()=>{try{localStorage.setItem("cars13v14",JSON.stringify(S))}catch(e){}};

/* ---------- renderer / scene ---------- */
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));document.body.prepend(R.domElement);
const SKY=0xc6d3cb,sc=new THREE.Scene();sc.background=new THREE.Color(SKY);sc.fog=new THREE.Fog(SKY,100,560);
const cam=new THREE.PerspectiveCamera(62,1,.5,900);
const skylight=new THREE.HemisphereLight(0xffe4bd,0x66523c,1.18);sc.add(skylight);
sc.matrixAutoUpdate=false;
const sun=new THREE.DirectionalLight(0xffd39b,1.18);sun.position.set(-40,60,-30);sc.add(sun);
const updateDaylight=C13WorldSystem.createDaylight(THREE,sc,sun,skylight);
const studioCanvas=document.createElement("canvas");studioCanvas.width=512;studioCanvas.height=256;
const studioCtx=studioCanvas.getContext("2d"),studioSky=studioCtx.createLinearGradient(0,0,0,256);
studioSky.addColorStop(0,"#182234");studioSky.addColorStop(.42,"#526274");studioSky.addColorStop(.55,"#a8b0b6");studioSky.addColorStop(.72,"#48515d");studioSky.addColorStop(1,"#171c27");
studioCtx.fillStyle=studioSky;studioCtx.fillRect(0,0,512,256);
for(const [x,w] of [[48,52],[167,25],[345,33],[424,54]]){const glow=studioCtx.createLinearGradient(x-w/2,0,x+w/2,0);glow.addColorStop(0,"rgba(255,255,255,0)");glow.addColorStop(.38,"rgba(255,255,255,.7)");glow.addColorStop(.62,"rgba(255,255,255,.82)");glow.addColorStop(1,"rgba(255,255,255,0)");studioCtx.fillStyle=glow;studioCtx.fillRect(x-w/2,24,w,176)}
const studioEnv=new THREE.CanvasTexture(studioCanvas);studioEnv.mapping=THREE.EquirectangularReflectionMapping;studioEnv.encoding=THREE.sRGBEncoding;studioEnv.needsUpdate=true;
const shadowCanvas=document.createElement("canvas");shadowCanvas.width=shadowCanvas.height=128;
const shadowCtx=shadowCanvas.getContext("2d"),shadowGradient=shadowCtx.createRadialGradient(64,64,8,64,64,62);
shadowGradient.addColorStop(0,"rgba(0,0,0,.42)");shadowGradient.addColorStop(.48,"rgba(0,0,0,.25)");shadowGradient.addColorStop(1,"rgba(0,0,0,0)");shadowCtx.fillStyle=shadowGradient;shadowCtx.fillRect(0,0,128,128);
const shadowTexture=new THREE.CanvasTexture(shadowCanvas);shadowTexture.encoding=THREE.sRGBEncoding;
const showroomShadow=new THREE.Mesh(new THREE.PlaneGeometry(2.9,5.25),new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,opacity:.72,depthWrite:false}));
showroomShadow.rotation.x=-Math.PI/2;showroomShadow.position.y=.006;showroomShadow.renderOrder=1;sc.add(showroomShadow);
const showroomStage=new THREE.Group();
const stageBase=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.38,.16,96),new THREE.MeshStandardMaterial({color:0x202631,metalness:.52,roughness:.34}));stageBase.position.y=-.085;showroomStage.add(stageBase);
const stageRim=new THREE.Mesh(new THREE.TorusGeometry(3.19,.025,8,96),new THREE.MeshStandardMaterial({color:0x39b9aa,emissive:0x103c38,emissiveIntensity:.75,metalness:.62,roughness:.28}));stageRim.rotation.x=Math.PI/2;stageRim.position.y=.003;showroomStage.add(stageRim);
const stageFloor=new THREE.Mesh(new THREE.CircleGeometry(3.10,96),new THREE.MeshStandardMaterial({color:0x151a23,metalness:.28,roughness:.52}));stageFloor.rotation.x=-Math.PI/2;stageFloor.position.y=.003;showroomStage.add(stageFloor);sc.add(showroomStage);
const showroomLights=new THREE.Group();
for(const [color,intensity,distance,x,y,z] of [[0xffe2bd,.82,16,-3.8,5.2,-3.2],[0x80c9ff,.66,15,3.6,4.3,-1.2],[0xffb76b,.52,14,0,4.6,4.0]]){
  const light=new THREE.PointLight(color,intensity,distance,1.65);light.position.set(x,y,z);showroomLights.add(light);
}
sc.add(showroomLights);
const lam=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e||0});
const vehicleModelLoader=new C13VehicleSystem.VehicleModelLoader(THREE);
const carLoftCache=new Map();
const raceTextureCache=new Map();
const softSphereGeometry=new THREE.SphereGeometry(1,24,16);
function raceTexture(kind){
  if(raceTextureCache.has(kind))return raceTextureCache.get(kind);
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=256;
  const ctx=canvas.getContext("2d"),roundRect=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath()};ctx.clearRect(0,0,512,256);
  if(kind==="side"){
    ctx.fillStyle="rgba(13,17,22,.92)";ctx.beginPath();ctx.moveTo(0,54);ctx.lineTo(334,54);ctx.lineTo(294,202);ctx.lineTo(0,202);ctx.closePath();ctx.fill();
    ctx.fillStyle="#f3f0e8";ctx.beginPath();ctx.moveTo(0,37);ctx.lineTo(351,37);ctx.lineTo(337,57);ctx.lineTo(0,57);ctx.closePath();ctx.fill();
    ctx.fillStyle="#d42135";ctx.beginPath();ctx.moveTo(0,202);ctx.lineTo(296,202);ctx.lineTo(286,218);ctx.lineTo(0,218);ctx.closePath();ctx.fill();
    ctx.fillStyle="#f3f0e8";ctx.beginPath();ctx.arc(397,128,105,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#15191e";ctx.lineWidth=9;ctx.beginPath();ctx.arc(397,128,99,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#c91f32";ctx.lineWidth=5;ctx.beginPath();ctx.arc(397,128,88,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle="#171b20";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="900 104px Arial Black, Arial";ctx.fillText("13",397,137);
    ctx.fillStyle="#ffffff";ctx.textAlign="left";ctx.textBaseline="alphabetic";ctx.font="900 24px Arial";ctx.fillText("C13 MOTORSPORT",22,111);
    ctx.font="700 15px Arial";ctx.fillStyle="#d9dce0";ctx.fillText("VELOCE RS  ·  TCR",23,143);
    ctx.fillStyle="#c91f32";ctx.fillRect(22,158,115,5);
  }else{
    ctx.fillStyle="#f3f0e8";roundRect(20,16,472,224,24);ctx.fill();
    ctx.strokeStyle="#171b20";ctx.lineWidth=10;roundRect(26,22,460,212,19);ctx.stroke();
    ctx.fillStyle="#c91f32";ctx.fillRect(42,206,428,11);
    ctx.fillStyle="#171b20";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="900 174px Arial Black, Arial";ctx.fillText("13",256,120);
  }
  const tex=new THREE.CanvasTexture(canvas);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=R.capabilities.getMaxAnisotropy();
  raceTextureCache.set(kind,tex);return tex;
}
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener("resize",resize);resize();

function mk(col,opts={}){
  const g=new THREE.Group(),M=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  const model=opts.model||"",carStyle=CARS.find(c=>c.visualModel===model||c.model===model)||{},defender110=carStyle.model==="defender110",detailed=!opts.traffic;
  if(model==="aravalli")return buildAravalli(THREE,opts,studioEnv);
  if(model==="kestrelR"||model==="kestrel")return buildKestrel(THREE,opts,studioEnv);
  if(carStyle.scale)g.scale.set(...carStyle.scale);
  const finish=opts.paintFinish||carStyle.paintFinish||"metallic",finishMat={gloss:[.22,.14,1],metallic:[.58,.23,.9],pearl:[.44,.18,1],matte:[.06,.48,.08]}[finish]||[.48,.23,.8];
  const paint=new THREE.MeshPhysicalMaterial({color:opts.color??col,envMap:opts.traffic?null:studioEnv,envMapIntensity:.76,metalness:opts.traffic?.08:finishMat[0],roughness:opts.traffic?.52:finishMat[1],clearcoat:finishMat[2],clearcoatRoughness:finish==="matte"?.38:.12});
  const glass=new THREE.MeshPhysicalMaterial({color:0x52616a,envMap:opts.traffic?null:studioEnv,envMapIntensity:.82,metalness:.06,roughness:.11,clearcoat:1,clearcoatRoughness:.045,transparent:!opts.traffic,opacity:opts.traffic?1:(opts.glassTint??.78),depthWrite:!!opts.traffic,side:THREE.DoubleSide});
  const trim=new THREE.MeshStandardMaterial({color:0x171b20,metalness:.48,roughness:.29});
  const alloy=new THREE.MeshStandardMaterial({color:opts.wheelColor==="body"?(opts.color??col):(opts.wheelColor??carStyle.wheelColor??(carStyle.raceSpec?0x262b31:opts.tire==="rally"?0xc79b4b:0xb8c3ce)),metalness:.86,roughness:.20});
  const tireId=opts.tire||"street",V=THREE.Vector3;
  // A lofted, tapered shell gives the hood and haunches real volume instead of a box silhouette.
  const bodyProfiles={
    sedan:[[-2.18,.42,.58],[-2.08,.66,.68],[-1.9,.79,.78],[-1.68,.86,.86],[-1.42,.9,.91],[-1.12,.92,.94],[-.72,.93,.96],[-.3,.93,.97],[.25,.94,.98],[.72,.95,.98],[1.08,.94,.98],[1.38,.92,.97],[1.66,.87,.95],[1.92,.76,.89],[2.1,.59,.8],[2.18,.39,.68]],
    vortex:[[-2.18,.43,.58],[-2.1,.64,.66],[-1.91,.8,.76],[-1.68,.88,.84],[-1.42,.93,.9],[-1.12,.95,.94],[-.72,.96,.96],[-.3,.97,.98],[.25,.98,.99],[.72,.98,.99],[1.08,.97,.97],[1.38,.94,.94],[1.66,.89,.91],[1.92,.78,.86],[2.1,.6,.78],[2.18,.4,.68]],
    suv:[[-2.2,.42,.64],[-2.08,.68,.78],[-1.9,.82,.9],[-1.65,.91,1.02],[-1.35,.96,1.11],[-.9,.99,1.17],[-.3,1,1.2],[.35,1,1.21],[.9,.99,1.2],[1.35,.96,1.17],[1.68,.9,1.1],[1.94,.77,1],[2.12,.58,.86],[2.2,.39,.76]],
    verde:[[-2.18,.40,.46],[-2.08,.65,.53],[-1.9,.80,.60],[-1.66,.88,.66],[-1.4,.92,.70],[-1.1,.94,.75],[-.72,.95,.78],[-.3,.96,.80],[.25,.97,.81],[.72,.98,.83],[1.08,.96,.84],[1.4,.92,.80],[1.68,.84,.72],[1.94,.67,.62],[2.18,.39,.53]],
    pearl:[[-2.18,.40,.52],[-2.08,.66,.60],[-1.9,.82,.69],[-1.66,.90,.77],[-1.4,.94,.83],[-1.1,.96,.87],[-.72,.97,.89],[-.3,.98,.90],[.25,.99,.90],[.72,.99,.91],[1.08,.97,.90],[1.4,.93,.86],[1.68,.86,.79],[1.94,.69,.68],[2.18,.39,.57]],
    papaya:[[-2.18,.40,.43],[-2.08,.66,.50],[-1.9,.82,.56],[-1.66,.89,.61],[-1.4,.92,.65],[-1.1,.94,.69],[-.72,.96,.72],[-.3,.98,.75],[.25,1,.80],[.72,1,.87],[1.08,.99,.92],[1.4,.96,.91],[1.68,.88,.82],[1.94,.70,.67],[2.18,.39,.54]],
    sunburst:[[-2.18,.40,.63],[-2.08,.68,.71],[-1.9,.84,.80],[-1.66,.93,.88],[-1.4,.98,.94],[-1.1,1,.97],[-.72,1.01,.98],[-.3,1.02,.98],[.25,1.03,.97],[.72,1.03,.96],[1.08,1.01,.94],[1.4,.97,.90],[1.68,.90,.83],[1.94,.72,.71],[2.18,.40,.59]],
    violet:[[-2.18,.41,.51],[-2.08,.67,.59],[-1.9,.83,.67],[-1.66,.92,.75],[-1.4,.96,.81],[-1.1,.98,.86],[-.72,.99,.89],[-.3,1,.90],[.25,1,.91],[.72,.99,.91],[1.08,.98,.90],[1.4,.94,.87],[1.68,.87,.80],[1.94,.7,.68],[2.18,.4,.56]],
    obsidian:[[-2.18,.39,.38],[-2.08,.63,.45],[-1.9,.79,.51],[-1.66,.88,.56],[-1.4,.92,.60],[-1.1,.94,.64],[-.72,.96,.67],[-.3,.98,.70],[.25,1,.73],[.72,1,.77],[1.08,.98,.81],[1.4,.94,.78],[1.68,.85,.70],[1.94,.68,.59],[2.18,.39,.49]]
  };
  const bodyShape=(bodyProfiles[model]||bodyProfiles[carStyle.model==="vortex"?"vortex":carStyle.bodyType]||[[-2.18,.42,.56],[-2.08,.66,.64],[-1.9,.79,.73],[-1.68,.89,.81],[-1.42,.95,.84],[-1.12,.96,.85],[-.72,.93,.84],[-.3,.91,.82],[.25,.92,.8],[.72,.95,.79],[1.08,.99,.76],[1.38,1,.72],[1.66,.95,.67],[1.92,.81,.61],[2.1,.59,.55],[2.18,.39,.52]]).map(([z,w,h])=>{
    const front=1+((carStyle.frontWidth??1)-1)*clamp((-z-.9)/1.28,0,1),hood=1+((carStyle.hoodHeight??1)-1)*clamp((-z-.4)/1.78,0,1);
    return[z,w*front,h*hood];
  });
  const tireBaseRad=carStyle.wheelRadius||(tireId==="rally"?.43:.37),tireSize=Number(opts.wheelSize)||1;
  const bodyWheelRad=tireBaseRad*tireSize*(tireId==="rally"?1.035:tireId==="track"?.99:1);
  const wheelZ=[-(carStyle.wheelBase||(carStyle.bodyType==="suv"?1.4:1.38)),carStyle.wheelBase||(carStyle.bodyType==="suv"?1.4:1.38)];
  const archY=(z,rad)=>{let y=0;for(const wz of wheelZ){const dz=Math.abs(z-wz);if(dz<.52)y=Math.max(y,rad+.012+Math.sqrt(.52*.52-dz*dz))}return y};
  let defenderTreadMap=null;
  const rounded=(w,h,d,mat,x,y,z)=>{const o=new THREE.Mesh(softSphereGeometry,mat);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o};
  const link=(a,b,r,mat)=>{const dir=new V().subVectors(b,a),o=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r,dir.length(),9),mat);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new V(0,1,0),dir.normalize());g.add(o);return o};
  const makeInterior=(seatCount=4,baseColor=0x25292d,raised=false)=>{
    if(!detailed)return;
    const upholstery=new THREE.MeshStandardMaterial({color:baseColor,roughness:.84,metalness:.02}),seam=new THREE.MeshStandardMaterial({color:0x8b8a83,roughness:.65}),dark=new THREE.MeshStandardMaterial({color:0x15191d,roughness:.72}),screen=new THREE.MeshStandardMaterial({color:0x142832,emissive:0x0b1c22,roughness:.22});
    const floorY=raised?.72:.62,seatY=floorY+.11,seatZ=seatCount<=2?[-.40]:[-.43,.61];
    const floor=new THREE.Mesh(new THREE.BoxGeometry(1.38,.075,1.75),dark);floor.position.set(0,floorY,.06);g.add(floor);
    for(let row=0;row<seatZ.length;row++)for(const x of [-.39,.39]){
      rounded(.31,.105,.31,upholstery,x,seatY,seatZ[row]);
      const back=rounded(.27,.36,.14,upholstery,x,seatY+.27,seatZ[row]+.12);back.rotation.x=-.10;
      rounded(.13,.14,.11,upholstery,x,seatY+.53,seatZ[row]+.20);
      const stitch=rounded(.012,.24,.014,seam,x,seatY+.30,seatZ[row]+.018);stitch.rotation.x=-.10;
    }
    const dashY=floorY+.31,dash=rounded(.70,.085,.16,dark,0,dashY,-.72);dash.rotation.x=-.08;
    const instrument=rounded(.21,.055,.018,screen,-.40,dashY+.055,-.78);instrument.rotation.x=-.08;
    const wheel=new THREE.Mesh(new THREE.TorusGeometry(.135,.016,8,36),upholstery);wheel.position.set(-.41,dashY+.02,-.52);g.add(wheel);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.026,.026,.12,12),dark);hub.rotation.x=Math.PI/2;hub.position.set(-.41,dashY+.02,-.47);g.add(hub);
    const console=rounded(.16,.105,.46,dark,.12,floorY+.14,.08);console.rotation.x=.035;
    for(const z of [-.10,.02,.14]){const control=rounded(.045,.018,.026,seam,.12,floorY+.25,z);control.rotation.x=Math.PI/2}
    for(const side of [-1,1]){
      const doorCard=rounded(.075,.19,.64,upholstery,side*.60,floorY+.22,.20);doorCard.rotation.y=side*.06;
      const pull=rounded(.022,.018,.18,seam,side*.63,floorY+.31,.18);pull.rotation.y=Math.PI/2;
    }
  };
  function loft(stops,mat,arch=false){
    const key=(arch?"race-body-"+bodyWheelRad+"-":"")+JSON.stringify(stops),cached=carLoftCache.get(key);if(cached){const mesh=new THREE.Mesh(cached,mat);g.add(mesh);return mesh}
    const rings=[],step=.055,z0=stops[0][0],z1=stops[stops.length-1][0];
    const sample=z=>{let i=0;while(i<stops.length-2&&z>stops[i+1][0])i++;const a=stops[i],b=stops[i+1],t=(z-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return a.map((v,k)=>k===0?z:v+(b[k]-v)*s)};
    for(let z=z0;z<z1;z+=step){const [,w,top]=sample(z),wheelTop=arch?archY(z,bodyWheelRad):0,flare=arch&&wheelTop?wheelTop+.075:0;
      const shoulder=Math.max(top-.08,flare+.08),side=Math.max(top-.19,flare+.035,.48),low=Math.max(.42,arch&&wheelTop?wheelTop:0);
      const prof=[[0,top],[.48*w,top-.025],[.84*w,shoulder],[w,side],[.97*w,low],[.72*w,.34],[0,.315],[-.72*w,.34],[-.97*w,low],[-w,side],[-.84*w,shoulder],[-.48*w,top-.025]];
      rings.push(prof.map(([x,y])=>new V(x,y,z)));
    }
    rings.push(rings.at(-1).map(p=>new V(p.x,p.y,z1)));
    const n=rings[0].length,verts=[],idx=[];
    for(const ring of rings)for(const p of ring)verts.push(p.x,p.y,p.z);
    for(let r=0;r<rings.length-1;r++)for(let j=0;j<n;j++){const a=r*n+j,b=r*n+(j+1)%n,c=(r+1)*n+(j+1)%n,d=(r+1)*n+j;idx.push(a,d,b,b,d,c)}
    for(let end=0;end<2;end++){const r=end?rings.length-1:0,center=verts.length/3,cz=end?z1:z0,cy=(rings[r][0].y+rings[r][6].y)/2;verts.push(0,cy,cz);for(let j=0;j<n;j++)idx.push(center,r*n+(end?j+1:j),r*n+(end?j:j+1))}
    const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();carLoftCache.set(key,geo);const mesh=new THREE.Mesh(geo,mat);g.add(mesh);return mesh;
  }
  if(defender110){
    // One longitudinally sampled shell carries the bonnet, shoulder, doors, rear cabin and roof.
    // The cross sections are softly interpolated and crown outward, so the blue body reads as
    // formed sheet metal instead of stacked primitives.
    const stations=[
      [-2.34,.82,.70,.58,.52,.39],[-2.28,.88,.84,.70,.63,.39],[-2.12,.94,.99,.82,.76,.40],
      [-1.90,1.00,1.05,.89,.82,.41],[-1.55,1.02,1.07,.91,.84,.42],[-1.20,1.00,1.09,.92,.86,.41],
      [-1.02,.99,1.18,.92,.86,.40],[-.88,.98,1.47,.92,.86,.40],[-.68,.97,1.77,.93,.87,.40],
      [-.45,.95,1.83,.94,.87,.40],[.10,.94,1.84,.94,.87,.40],[1.00,.95,1.84,.94,.87,.40],
      [1.30,.94,1.79,.93,.86,.40],[1.52,.93,1.68,.91,.85,.41],[1.75,.92,1.61,.93,.87,.41],
      [1.98,.90,1.50,.90,.84,.43],[2.25,.81,1.44,.83,.77,.44],[2.31,.66,1.40,.75,.69,.43]
    ];
    const cat=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
    const sectionAt=z=>{
      let i=0;while(i<stations.length-2&&z>stations[i+1][0])i++;
      const a=stations[i],b=stations[i+1],t=clamp((z-a[0])/(b[0]-a[0]),0,1),out=[z];
      for(let k=1;k<a.length;k++)out.push(cat(stations[Math.max(0,i-1)][k],a[k],b[k],stations[Math.min(stations.length-1,i+2)][k],t));
      return out;
    };
    const wheelArchY=z=>{let y=0;for(const wz of wheelZ){const dz=Math.abs(z-wz);if(dz<.53)y=Math.max(y,bodyWheelRad+.05+Math.sqrt(Math.max(0,.53*.53-dz*dz)))}return y};
    const ringAt=z=>{
      const [,w,top,shoulder,side,base]=sectionAt(z),arch=wheelArchY(z),s=Math.max(side,arch?arch-.07:0),low=Math.max(base,arch);
      return [[0,top],[.42*w,top-.012],[.78*w,top-.065],[.93*w,shoulder],[w,s],[.985*w,Math.max(low-.10,s-.02)],[.97*w,low],[.74*w,low-.065],[0,Math.max(.30,low-.085)],[-.74*w,low-.065],[-.97*w,low],[-.985*w,Math.max(low-.10,s-.02)],[-w,s],[-.93*w,shoulder],[-.78*w,top-.065],[-.42*w,top-.012]];
    };
    const sideGlass=[
      [[-.68,1.69],[-.98,1.26],[.04,1.26],[.04,1.70]],
      [[.18,1.70],[.18,1.27],[1.00,1.27],[1.00,1.70]],
      [[1.13,1.68],[1.13,1.28],[1.45,1.34],[1.51,1.57],[1.36,1.68]]
    ];
    const pointInSuvWindow=(z,y)=>sideGlass.some(poly=>{let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>y)!==(b[1]>y))&&(z<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))inside=!inside}return inside});
    const pointInSuvScreen=p=>((p.z>=-1.20&&p.z<=-.62&&Math.abs(p.x)<=sectionAt(p.z)[1]*.88)||(p.z>=1.57&&p.z<=1.97&&Math.abs(p.x)<=sectionAt(p.z)[1]*.87));
    const rings=[],ringCount=164,z0=stations[0][0],z1=stations.at(-1)[0];
    for(let i=0;i<=ringCount;i++){const z=z0+(z1-z0)*i/ringCount;rings.push(ringAt(z).map(([x,y])=>new V(x,y,z)))}
    const nr=rings[0].length,verts=[],idx=[];
    for(const r of rings)for(const p of r)verts.push(p.x,p.y,p.z);
    for(let i=0;i<rings.length-1;i++)for(let j=0;j<nr;j++){
      const a=i*nr+j,b=i*nr+(j+1)%nr,c=(i+1)*nr+(j+1)%nr,d=(i+1)*nr+j,sideFace=(j>=2&&j<=4)||(j>=10&&j<=12),roofFace=j<=2||j>=13;
      const points=(ia,ib,ic)=>[rings[Math.floor(ia/nr)][ia%nr],rings[Math.floor(ib/nr)][ib%nr],rings[Math.floor(ic/nr)][ic%nr]];
      const cut=(ia,ib,ic)=>{const [pa,pb,pc]=points(ia,ib,ic),z=(pa.z+pb.z+pc.z)/3,y=(pa.y+pb.y+pc.y)/3,x=(pa.x+pb.x+pc.x)/3;return(sideFace&&pointInSuvWindow(z,y))||(roofFace&&pointInSuvScreen({x,y,z}))};
      if(!cut(a,d,b))idx.push(a,d,b);
      if(!cut(b,d,c))idx.push(b,d,c);
    }
    for(const end of [0,1]){const r=end?rings.length-1:0,center=verts.length/3,meanY=rings[r].reduce((sum,p)=>sum+p.y,0)/nr;verts.push(0,meanY,end?z1:z0);for(let j=0;j<nr;j++)idx.push(center,r*nr+(end?j+1:j),r*nr+(end?j:j+1))}
    const shellGeo=new THREE.BufferGeometry();shellGeo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));shellGeo.setIndex(idx);shellGeo.computeVertexNormals();g.add(new THREE.Mesh(shellGeo,paint));

    const darkWindow=glass.clone();darkWindow.color.set(0x354852);darkWindow.roughness=.2;darkWindow.metalness=.06;darkWindow.envMapIntensity=.34;darkWindow.side=THREE.DoubleSide;
    const gasket=new THREE.MeshStandardMaterial({color:0x10151a,metalness:.18,roughness:.42,side:THREE.DoubleSide});
    const chrome=new THREE.MeshStandardMaterial({color:0xc4d0d9,metalness:.88,roughness:.2});
    const lampOn=opts.headlight!=="off"&&opts.headlights!==false,lampWhite=new THREE.MeshStandardMaterial({color:opts.headlight==="ice"?0xbbeaff:0xe6f7ff,emissive:lampOn?(opts.headlight==="ice"?0x65bfff:0x70c9ff):0,emissiveIntensity:lampOn?1.35:0,metalness:.08,roughness:.16});
    const lensRed=new THREE.MeshStandardMaterial({color:0xd9242f,emissive:0x711018,emissiveIntensity:.65,roughness:.24});
    const curveTube=(points,r,mat,closed=false)=>{const curve=new THREE.CatmullRomCurve3(points.map(p=>new V(...p)),closed,"catmullrom",.22),mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(16,points.length*8),r,8,closed),mat);g.add(mesh);return mesh};
    const sideX=(z,y,offset=.012)=>{
      const section=ringAt(z);
      for(let i=1;i<6;i++){const a=section[i],b=section[i+1];if((a[1]>=y&&b[1]<=y)||(a[1]<=y&&b[1]>=y)){const t=clamp((y-a[1])/(b[1]-a[1]||1),0,1);return a[0]+(b[0]-a[0])*t+offset}}
      return section[4][0]+offset;
    };
    const roundPoly=(points,r=.035)=>{
      const shape=new THREE.Shape(),n=points.length,entry=[],exit=[];
      for(let i=0;i<n;i++){const p=points[i],a=points[(i+n-1)%n],b=points[(i+1)%n],da=Math.hypot(a[0]-p[0],a[1]-p[1]),db=Math.hypot(b[0]-p[0],b[1]-p[1]),d=Math.min(r,da*.35,db*.35);entry.push([p[0]+(a[0]-p[0])*d/da,p[1]+(a[1]-p[1])*d/da]);exit.push([p[0]+(b[0]-p[0])*d/db,p[1]+(b[1]-p[1])*d/db])}
      shape.moveTo(...entry[0]);for(let i=0;i<n;i++){shape.quadraticCurveTo(points[i][0],points[i][1],...exit[i]);shape.lineTo(...entry[(i+1)%n])}shape.closePath();return shape;
    };
    const sidePatch=(side,points,mat,expand=0)=>{
      const cx=points.reduce((s,p)=>s+p[0],0)/points.length,cy=points.reduce((s,p)=>s+p[1],0)/points.length,pts=points.map(p=>[cx+(p[0]-cx)*(1+expand),cy+(p[1]-cy)*(1+expand)]);
      const geo=new THREE.ShapeGeometry(roundPoly(pts,.045),12),pos=geo.attributes.position;
      for(let i=0;i<pos.count;i++){const z=pos.getX(i),y=pos.getY(i);pos.setXYZ(i,side*sideX(z,y,.018),y,z)}
      geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,mat);mesh.material.side=THREE.DoubleSide;g.add(mesh);return mesh;
    };
    const sideLine=(side,coords,r,mat,closed=false)=>curveTube(coords.map(([z,y])=>[side*sideX(z,y,.024),y,z]),r,mat,closed);
    const topAt=z=>sectionAt(z)[2],bodyWidthAt=z=>sectionAt(z)[1];
    const screen=(zA,zB,scale,mat,offset=.012)=>{
      const rows=24,cols=20,v=[],ix=[];
      for(let i=0;i<=rows;i++){const t=i/rows,z=zA+(zB-zA)*t,w=bodyWidthAt(z)*scale;for(let j=0;j<=cols;j++){const s=j/cols*2-1,x=s*w,y=topAt(z)-.085*s*s+offset;v.push(x,y,z)}}
      for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+1,c=b+cols+1,d=a+cols+1;ix.push(a,b,d,b,c,d)}
      const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat);m.material.side=THREE.DoubleSide;g.add(m);return m;
    };
    // Windscreens follow the sloped roof transitions; the roof itself remains part of the shell.
    screen(-1.20,-.62,.875,gasket,.006);screen(-1.165,-.655,.835,darkWindow,.017);
    const screenY=(z,x)=>topAt(z)-.085*Math.pow(x/bodyWidthAt(z),2)+.029;
    for(const s of [-1,1]){
      const pivot=[s*.105,screenY(-1.105,s*.105),-1.105],elbow=[s*.20,screenY(-1.125,s*.20),-1.125],tip=[s*.46,screenY(-1.075,s*.46),-1.075];
      curveTube([pivot,elbow,tip],.012,trim);
      curveTube([[s*.18,screenY(-1.126,s*.18),-1.126],[s*.34,screenY(-1.11,s*.34),-1.11],[s*.49,screenY(-1.078,s*.49),-1.078]],.009,gasket);
    }
    for(const s of [-1,1]){
      for(const pts of sideGlass){sidePatch(s,pts,gasket,.07);sidePatch(s,pts,darkWindow,-.035);sideLine(s,pts,.011,trim,true)}
      // Sculpted A, B and C pillars, door seams and pressed lower character lines.
       sideLine(s,[[-.68,1.76],[-.78,1.56],[-.90,1.35],[-1.03,1.16]],.036,paint);
      sideLine(s,[[.105,1.75],[.105,1.49],[.105,1.24]],.034,paint);
      sideLine(s,[[1.055,1.72],[1.055,1.48],[1.055,1.25]],.035,paint);
      sideLine(s,[[1.51,1.61],[1.55,1.34],[1.57,1.08]],.036,paint);
      for(const z of [-.47,.12,1.08,1.72])sideLine(s,[[z,.46],[z,.76],[z,1.04],[z,1.19]],.008,gasket);
      sideLine(s,[[-.43,.61],[-.05,.595],[.46,.59],[.92,.61],[1.32,.64]],.008,trim);
      for(const z of [-.30,.77]){
        const y=1.06,x=s*sideX(z,y,.034);curveTube([[x,y,z-.11],[x+s*.008,y+.022,z-.07],[x+s*.008,y+.022,z+.07],[x,y,z+.11]],.018,trim);
        curveTube([[x+s*.018,y+.025,z-.062],[x+s*.018,y+.025,z+.052]],.006,chrome);
      }
      // Front-quarter extractor and raised, rounded wheel-arch lips.
      sidePatch(s,[[-1.88,.84],[-1.52,.84],[-1.52,.94],[-1.88,.94]],trim,.01);
      for(let k=0;k<3;k++)sideLine(s,[[-1.83,.855+k*.033],[-1.57,.855+k*.033]],.008,chrome);
      for(const wz of wheelZ){const pts=[];for(let i=0;i<=40;i++){const a=-Math.PI/2+Math.PI*i/40;pts.push([s*1.035,bodyWheelRad+Math.cos(a)*.545,wz+Math.sin(a)*.545])}curveTube(pts,.028,paint)}
      // A chamfered running board, with a curved outer rail and fine grip ribs.
      const stepProfile=[[-.085,.30],[.085,.30],[.108,.325],[.108,.385],[.078,.415],[-.078,.415],[-.108,.385],[-.108,.325]],stepV=[],stepI=[],stepRings=42;
      for(let i=0;i<=stepRings;i++){const z=-1.00+1.98*i/stepRings;for(const [dx,y] of stepProfile)stepV.push(s*(1.035+dx),y,z)}
      for(let i=0;i<stepRings;i++)for(let j=0;j<stepProfile.length;j++){const a=i*stepProfile.length+j,b=i*stepProfile.length+(j+1)%stepProfile.length,c=(i+1)*stepProfile.length+(j+1)%stepProfile.length,d=(i+1)*stepProfile.length+j;stepI.push(a,b,d,b,c,d)}
      const stepGeo=new THREE.BufferGeometry();stepGeo.setAttribute("position",new THREE.Float32BufferAttribute(stepV,3));stepGeo.setIndex(stepI);stepGeo.computeVertexNormals();g.add(new THREE.Mesh(stepGeo,new THREE.MeshStandardMaterial({color:0x24292e,metalness:.58,roughness:.32})));
      for(let z=-.88;z<.90;z+=.15)curveTube([[s*1.0,.416,z-.025],[s*1.035,.423,z],[s*1.07,.416,z+.025]],.006,chrome);
      // Mirrors mount ahead of the front side glass and keep their silhouette rounded.
      curveTube([[s*sideX(-.73,1.28,.025),1.28,-.73],[s*1.09,1.39,-.67],[s*1.13,1.43,-.62]],.032,trim);
      if(opts.mirror!=="off"&&opts.mirrors!==false){const mirrorMat=opts.mirror==="carbon"?trim:paint,mirror=rounded(.13,.085,.19,mirrorMat,s*1.13,1.43,-.59);mirror.rotation.y=s*.08;rounded(.105,.055,.035,chrome,s*1.13,1.43,-.755)}
      // Roof rails follow the gently crowned roof instead of sitting on a rectangular cap.
      curveTube([[s*.70,1.83,-.39],[s*.735,1.855,.02],[s*.735,1.855,.77],[s*.71,1.79,1.43]],.026,trim);
      for(const z of [-.25,1.23])curveTube([[s*.71,1.82,z],[s*.77,1.88,z],[s*.84,1.86,z]],.018,chrome);
    }
    makeInterior(carStyle.seatCount||5,opts.interiorColor??carStyle.interiorColor??0x332d27,true);
    // Curved, bevelled front and rear bumpers are formed surfaces with recessed air openings.
    const roundedRect=(w,h,r)=>{const q=new THREE.Shape();q.moveTo(-w/2+r,-h/2);q.lineTo(w/2-r,-h/2);q.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);q.lineTo(w/2,h/2-r);q.quadraticCurveTo(w/2,h/2,w/2-r,h/2);q.lineTo(-w/2+r,h/2);q.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);q.lineTo(-w/2,-h/2+r);q.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);q.closePath();return q};
    const sculptBumperShape=()=>{const q=new THREE.Shape();q.moveTo(-.94,-.055);q.quadraticCurveTo(-1.00,-.045,-.985,.02);q.lineTo(-.91,.105);q.quadraticCurveTo(-.875,.15,-.80,.145);q.lineTo(.80,.145);q.quadraticCurveTo(.89,.15,.985,.025);q.quadraticCurveTo(1.005,-.045,.91,-.095);q.lineTo(.46,-.14);q.quadraticCurveTo(0,-.175,-.46,-.14);q.lineTo(-.91,-.095);q.closePath();return q};
    const sculptBumper=(mat,x,y,z,front=true)=>{const geo=new THREE.ExtrudeGeometry(sculptBumperShape(),{depth:.09,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.034,bevelThickness:.028});const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(front)m.rotation.y=Math.PI;g.add(m);return m};
    const faceShape=(shape,mat,z)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(shape,12),mat);m.material.side=THREE.DoubleSide;m.position.z=z;g.add(m);return m};
    const roundedLoop=(cx,cy,w,h,r,z)=>{const out=[],cs=[[cx+w/2-r,cy+h/2-r,0,Math.PI/2],[cx-w/2+r,cy+h/2-r,Math.PI/2,Math.PI],[cx-w/2+r,cy-h/2+r,Math.PI,Math.PI*1.5],[cx+w/2-r,cy-h/2+r,Math.PI*1.5,Math.PI*2]];for(const [x,y,a,b] of cs)for(let i=0;i<=6;i++){const t=a+(b-a)*i/6;out.push([x+r*Math.cos(t),y+r*Math.sin(t),z])}return out};
    const frontDark=new THREE.MeshStandardMaterial({color:0x10161b,metalness:.42,roughness:.32,side:THREE.DoubleSide}),bumperMat=new THREE.MeshStandardMaterial({color:0x20282e,metalness:.64,roughness:.31}),skidMat=new THREE.MeshStandardMaterial({color:0x84919a,metalness:.82,roughness:.26});
    sculptBumper(bumperMat,0,.37,-2.31,true);faceShape(roundedRect(.90,.075,.032),skidMat,-2.438).position.set(0,.225,-2.438);
    faceShape(roundedRect(.79,.39,.09),frontDark,-2.365);
    const grilleBorder=new THREE.MeshStandardMaterial({color:0x87949d,metalness:.82,roughness:.22});
    for(let i=0;i<7;i++){const y=.625+i*.047,pts=[[-.355,y,-2.378],[-.19,y+.007,-2.386],[0,y+.011,-2.39],[.19,y+.007,-2.386],[.355,y,-2.378]];curveTube(pts,.014,grilleBorder)}
    rounded(.052,.052,.028,chrome,0,.77,-2.402);
    for(const s of [-1,1]){
      faceShape(roundedRect(.28,.12,.035),frontDark,-2.37).position.x=s*.66;for(let i=0;i<3;i++)curveTube([[s*.79,.335+i*.029,-2.383],[s*.66,.34+i*.029,-2.389],[s*.53,.335+i*.029,-2.383]],.007,skidMat);
      const cx=s*.695,cy=.91;
      faceShape(roundedRect(.32,.285,.078),gasket,-2.371).position.set(cx,cy,-2.371);
      curveTube(roundedLoop(cx,cy,.34,.30,.085,-2.386),.016,chrome,true);
      const drl=curveTube(roundedLoop(cx,cy,.296,.256,.069,-2.399),.011,lampWhite,true);drl.visible=lampOn;
      const optic=new THREE.Mesh(new THREE.CircleGeometry(.079,32),new THREE.MeshPhysicalMaterial({color:0x9bc8e0,metalness:.26,roughness:.13,clearcoat:1,clearcoatRoughness:.04}));optic.position.set(cx,cy,-2.402);g.add(optic);
      const opticRing=new THREE.Mesh(new THREE.TorusGeometry(.086,.009,8,32),chrome);opticRing.position.set(cx,cy,-2.404);g.add(opticRing);
      const led=curveTube([[cx-s*.08,.69,-2.39],[cx-s*.04,.68,-2.4],[cx,.675,-2.401]],.012,lampWhite);led.visible=lampOn;
      const fog=new THREE.Mesh(new THREE.TorusGeometry(.057,.012,7,24),skidMat);fog.position.set(s*.66,.39,-2.397);g.add(fog);
      const fogGlass=new THREE.Mesh(new THREE.CircleGeometry(.045,20),lampWhite);fogGlass.position.set(s*.66,.39,-2.397);g.add(fogGlass);
    }
    // Rear glass, upright tail lamps, split-door details and a body-colour spare-wheel carrier.
    const rearFace=new THREE.MeshStandardMaterial({color:0x151c21,metalness:.38,roughness:.3,side:THREE.DoubleSide});
    faceShape(roundedRect(.98,.38,.075),rearFace,2.323).position.y=1.16;
    faceShape(roundedRect(.87,.28,.055),darkWindow,2.335).position.y=1.17;
    sculptBumper(bumperMat,0,.37,2.255,false);faceShape(roundedRect(.86,.075,.032),skidMat,2.392).position.set(0,.225,2.392);
    for(const s of [-1,1]){
      faceShape(roundedRect(.18,.48,.065),gasket,2.326).position.set(s*.81,1.17,2.326);
      const lamp=new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(.125,.39,.05),10),new THREE.MeshStandardMaterial({color:0x7e1017,emissive:0x37060a,roughness:.28,side:THREE.DoubleSide}));lamp.position.set(s*.81,1.17,2.337);g.add(lamp);
      for(const y of [1.04,1.17,1.30]){const light=new THREE.Mesh(new THREE.TorusGeometry(.039,.012,6,20),lensRed);light.position.set(s*.81,y,2.35);g.add(light)}
      curveTube([[s*.91,.92,2.36],[s*.96,.9,2.34],[s*.99,.82,2.32]],.027,lensRed);
    }
    // Rear door perimeter and the exposed hinge details remain visible around the spare.
    curveTube([[-.75,.52,2.326],[-.74,1.03,2.326],[-.72,1.46,2.326],[-.58,1.52,2.326],[.0,1.52,2.326],[.58,1.52,2.326],[.72,1.46,2.326],[.74,1.03,2.326],[.75,.52,2.326]],.009,gasket);
    for(const s of [-1,1])for(const y of [.78,1.53]){const h=rounded(.035,.07,.025,chrome,s*.74,y,2.35);h.rotation.z=.18}
    const plate=faceShape(roundedRect(.46,.105,.025),gasket,2.36);plate.position.y=.48;
    for(let x=-.15;x<=.16;x+=.03)curveTube([[x,.455,2.37],[x,.505,2.37]],.003,chrome);
    // Two sculpted tow eyes sit low in the rear bumper.
    for(const s of [-1,1]){const hook=new THREE.Mesh(new THREE.TorusGeometry(.075,.018,8,24),new THREE.MeshStandardMaterial({color:0xc32d34,metalness:.5,roughness:.3}));hook.position.set(s*.71,.28,2.39);hook.rotation.x=Math.PI/2;g.add(hook)}
    // High-mounted spare uses a bulged sidewall and a multi-spoke alloy face.
    const treadCanvas=document.createElement("canvas");treadCanvas.width=512;treadCanvas.height=256;const tc=treadCanvas.getContext("2d");
    tc.fillStyle="#111416";tc.fillRect(0,0,512,256);tc.strokeStyle="#292e31";tc.lineWidth=5;
    for(let x=-32;x<544;x+=40){tc.beginPath();tc.moveTo(x,62);tc.lineTo(x+22,105);tc.lineTo(x,148);tc.moveTo(x+20,62);tc.lineTo(x-2,105);tc.lineTo(x+20,148);tc.stroke()}
    tc.strokeStyle="#080a0b";tc.lineWidth=3;for(let y=66;y<=146;y+=20){tc.beginPath();tc.moveTo(0,y);tc.lineTo(512,y);tc.stroke()}
    const treadMap=new THREE.CanvasTexture(treadCanvas);treadMap.wrapS=THREE.RepeatWrapping;treadMap.wrapT=THREE.ClampToEdgeWrapping;treadMap.encoding=THREE.sRGBEncoding;treadMap.anisotropy=R.capabilities.getMaxAnisotropy();defenderTreadMap=treadMap;
    const spare=new THREE.Group();spare.position.set(0,.94,2.39);g.add(spare);
    const spareTireMat=new THREE.MeshStandardMaterial({color:0x151719,map:treadMap,roughness:.93});
    const spareTire=new THREE.Mesh(new THREE.LatheGeometry([new V(.29,-.15),new V(.38,-.135),new V(.438,-.105),new V(.462,-.06),new V(.462,.06),new V(.438,.105),new V(.38,.135),new V(.29,.15)],48),spareTireMat);spareTire.rotation.x=Math.PI/2;spare.add(spareTire);
    const spareFace=new THREE.Mesh(new THREE.CircleGeometry(.315,48),alloy);spareFace.position.z=.158;spare.add(spareFace);
    const spareRing=new THREE.Mesh(new THREE.TorusGeometry(.305,.018,8,48),chrome);spareRing.position.z=.164;spare.add(spareRing);
    for(let i=0;i<10;i++){const a=i*Math.PI/5,curve=new THREE.CatmullRomCurve3([new V(.07*Math.sin(a),.07*Math.cos(a),.17),new V(.19*Math.sin(a+.07),.19*Math.cos(a+.07),.17),new V(.29*Math.sin(a+.14),.29*Math.cos(a+.14),.17)]);spare.add(new THREE.Mesh(new THREE.TubeGeometry(curve,8,.018,6,false),chrome))}
    const spareCap=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.045,24),trim);spareCap.rotation.x=Math.PI/2;spareCap.position.z=.177;spare.add(spareCap);
  }else{
    // Shared sculpted chassis, with independent silhouettes and cabins for every road car.
    loft(bodyShape,paint,true);
    const cabinProfiles={
      rosso:[[-1.56,.64,.88,.33,1.40],[-1.29,.76,.94,.57,1.62],[-.92,.79,1.02,.68,1.73],[-.28,.79,1.02,.69,1.74],[.58,.77,1,.68,1.73],[1,.75,.96,.63,1.64],[1.46,.67,.88,.4,1.41]],
      verde:[[-1.30,.62,.74,.35,.98],[-1.02,.70,.79,.55,1.19],[-.66,.67,.81,.59,1.34],[.05,.66,.81,.59,1.35],[.51,.71,.80,.61,1.28],[.94,.75,.77,.50,1.08],[1.22,.68,.75,.33,.96]],
      pearl:[[-1.35,.67,.77,.36,.96],[-1.08,.74,.82,.58,1.25],[-.69,.70,.85,.64,1.46],[.17,.69,.84,.65,1.47],[.66,.74,.82,.62,1.34],[1.05,.77,.78,.50,1.08],[1.32,.68,.76,.34,.95]],
      papaya:[[-1.32,.62,.74,.34,.97],[-1.06,.68,.77,.53,1.18],[-.70,.63,.80,.58,1.32],[-.02,.62,.80,.58,1.31],[.50,.68,.78,.59,1.24],[.88,.75,.75,.48,1.04],[1.18,.68,.72,.32,.91]],
      sunburst:[[-1.26,.68,.82,.31,.95],[-1.02,.77,.86,.55,1.22],[-.62,.79,.90,.67,1.38],[.02,.78,.91,.68,1.39],[.74,.78,.88,.68,1.38],[1.12,.77,.82,.61,1.24],[1.52,.70,.78,.40,1.0]],
      violet:[[-1.43,.68,.79,.35,.95],[-1.16,.76,.83,.59,1.24],[-.79,.74,.88,.65,1.48],[-.13,.73,.89,.66,1.50],[.58,.74,.88,.66,1.48],[.98,.77,.84,.62,1.30],[1.42,.70,.78,.40,.97]],
      obsidian:[[-1.30,.59,.70,.34,.94],[-1.05,.67,.73,.53,1.10],[-.70,.63,.74,.57,1.29],[0,.62,.75,.57,1.30],[.48,.66,.73,.57,1.24],[.83,.72,.70,.46,1.02],[1.15,.66,.68,.32,.90]],
      vortex:[[-1.57,.67,.91,.36,1.43],[-1.30,.78,.98,.59,1.67],[-.94,.80,1.04,.70,1.77],[-.25,.80,1.04,.71,1.78],[.58,.79,1.03,.70,1.77],[1.02,.76,.98,.65,1.68],[1.48,.68,.91,.40,1.44]]
    };
    const cabin=cabinProfiles[model]||cabinProfiles.rosso;
    const sample=(stops,z)=>{
      let i=0;while(i<stops.length-2&&z>stops[i+1][0])i++;
      const a=stops[i],b=stops[i+1],t=clamp((z-a[0])/(b[0]-a[0]),0,1),s=t*t*(3-2*t);
      return a.map((v,k)=>k===0?z:v+(b[k]-v)*s);
    };
    const bodyAt=z=>sample(bodyShape,z),bodyWidthAt=z=>bodyAt(z)[1],hoodTop=z=>bodyAt(z)[2];
    const bodySideX=(z,y,offset=.012)=>{
      const [,w,h]=bodyAt(z),t=clamp((y-.38)/Math.max(.1,h-.38),0,1);
      return w*(.985-.055*t)+offset;
    };
    const cabinSideX=(z,y,offset=.014)=>{
      const [,baseW,baseY,roofW,roofY]=sample(cabin,z),blend=baseY+(roofY-baseY)*.38;
      const section=[[baseW,baseY],[baseW*.985,baseY+.12],[baseW*.72+roofW*.28,blend],[roofW*1.07,roofY-.14],[roofW*.88,roofY-.035],[roofW*.64,roofY+.014],[0,roofY+.035]];
      let i=0;while(i<section.length-2&&y>section[i+1][1])i++;
      const a=section[i],b=section[i+1],t=clamp((y-a[1])/Math.max(.001,b[1]-a[1]),0,1);
      return a[0]+(b[0]-a[0])*t+offset;
    };
    const hoodRibbon=(x,width,z0,z1,mat)=>{
      const verts=[],idx=[],segments=28;
      for(let i=0;i<=segments;i++){const t=i/segments,z=z0+(z1-z0)*t,y=hoodTop(z)+.008;verts.push(x-width/2,y,z,x+width/2,y,z)}
      for(let i=0;i<segments;i++){const a=i*2,b=a+2;idx.push(a,b,a+1,a+1,b,b+1)}
      const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();g.add(new THREE.Mesh(geo,mat));
    };
    const windowShapes={
      rosso:[[[ -.88,1.51],[-.72,1.16],[-.08,1.16],[-.08,1.61],[-.70,1.62]],[[.06,1.61],[.06,1.16],[.78,1.13],[1.11,1.40],[.98,1.59]]],
      verde:[[[-.87,1.24],[-.66,.98],[.46,.98],[.72,1.13],[.56,1.29],[-.48,1.32]]],
      pearl:[[[-.99,1.33],[-.77,1.00],[.55,.99],[.83,1.18],[.64,1.40],[-.61,1.41]]],
      papaya:[[[-.94,1.19],[-.67,.95],[.41,.95],[.67,1.10],[.49,1.27],[-.49,1.29]]],
      sunburst:[[[-1.03,1.29],[-.79,1.01],[-.08,1.01],[-.08,1.34],[-.75,1.36]],[[.06,1.34],[.06,1.01],[.70,.99],[1.00,1.20],[.84,1.34]]],
      violet:[[[-1.00,1.34],[-.79,1.00],[-.04,1.00],[-.04,1.41],[-.73,1.43]],[[.09,1.41],[.09,1.00],[.70,.99],[1.02,1.22],[.88,1.39]]],
      obsidian:[[[-.86,1.17],[-.65,.91],[.42,.91],[.68,1.06],[.51,1.24],[-.48,1.26]]],
      vortex:[[[-.90,1.56],[-.73,1.19],[-.08,1.19],[-.08,1.66],[-.71,1.67]],[[.06,1.66],[.06,1.18],[.80,1.16],[1.13,1.43],[.99,1.63]]]
    };
    const sideWindows=windowShapes[model]||windowShapes.rosso;
    const pointInPoly=(x,y,poly)=>{let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))inside=!inside}return inside};
    const inWindow=(z,y)=>sideWindows.some(poly=>pointInPoly(z,y,poly));
    const cabinRings=[],cabinRingSize=13,cabinStart=cabin[0][0],cabinEnd=cabin[cabin.length-1][0];
    const ringSteps=Math.ceil((cabinEnd-cabinStart)/.022);
    for(let i=0;i<=ringSteps;i++){
      const z=cabinStart+(cabinEnd-cabinStart)*i/ringSteps,[,bw,by,rw,ry]=sample(cabin,z),blend=by+(ry-by)*.38;
      const cross=[
        [-bw,by],[-bw*.985,by+.12],[-(bw*.72+rw*.28),blend],
        [-rw*1.07,ry-.14],[-rw*.88,ry-.035],[-rw*.64,ry+.014],[0,ry+.035],
        [rw*.64,ry+.014],[rw*.88,ry-.035],[rw*1.07,ry-.14],
        [bw*.72+rw*.28,blend],[bw*.985,by+.12],[bw,by]
      ];
      cabinRings.push(cross.map(([x,y])=>new V(x,y,z)));
    }
    const cabinVerts=[],cabinIndices=[];
    for(const ring of cabinRings)for(const p of ring)cabinVerts.push(p.x,p.y,p.z);
    for(let i=0;i<cabinRings.length-1;i++)for(let j=0;j<cabinRingSize;j++){
      const a=i*cabinRingSize+j,b=i*cabinRingSize+(j+1)%cabinRingSize,c=(i+1)*cabinRingSize+(j+1)%cabinRingSize,d=(i+1)*cabinRingSize+j;
      const windowSide=(j>=1&&j<=4)||(j>=7&&j<=10);
      const windowTriangle=(ia,ib,ic)=>{const pa=cabinRings[Math.floor(ia/cabinRingSize)][ia%cabinRingSize],pb=cabinRings[Math.floor(ib/cabinRingSize)][ib%cabinRingSize],pc=cabinRings[Math.floor(ic/cabinRingSize)][ic%cabinRingSize];return inWindow((pa.z+pb.z+pc.z)/3,(pa.y+pb.y+pc.y)/3)};
      if(!(windowSide&&windowTriangle(a,d,b)))cabinIndices.push(a,d,b);
      if(!(windowSide&&windowTriangle(b,d,c)))cabinIndices.push(b,d,c);
    }
    const cabinGeo=new THREE.BufferGeometry();cabinGeo.setAttribute("position",new THREE.Float32BufferAttribute(cabinVerts,3));cabinGeo.setIndex(cabinIndices);cabinGeo.computeVertexNormals();g.add(new THREE.Mesh(cabinGeo,paint));
    const darkWindow=glass.clone();darkWindow.color.set(0x49616b);darkWindow.roughness=.14;darkWindow.metalness=.08;darkWindow.envMapIntensity=.72;darkWindow.side=THREE.DoubleSide;
    const gasket=new THREE.MeshStandardMaterial({color:0x10151a,metalness:.20,roughness:.40,side:THREE.DoubleSide});
    const chrome=new THREE.MeshStandardMaterial({color:0xb9c5ce,metalness:.88,roughness:.20});
    const lampOn=opts.headlight!=="off"&&opts.headlights!==false;
    const lampWhite=new THREE.MeshStandardMaterial({color:opts.headlight==="ice"?0xbbeaff:0xf4f7f8,emissive:lampOn?(opts.headlight==="ice"?0x65bfff:0x9ccfff):0,emissiveIntensity:lampOn?1.25:0,roughness:.17});
    const lensRed=new THREE.MeshStandardMaterial({color:0xd51f2b,emissive:0x740912,emissiveIntensity:.55,roughness:.24});
    const curveTube=(points,r,mat,closed=false)=>{
      const curve=new THREE.CatmullRomCurve3(points.map(p=>new V(...p)),closed,"catmullrom",.22);
      const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(16,points.length*8),r,8,closed),mat);g.add(mesh);return mesh;
    };
    const roundedRect=(w,h,r)=>{
      const q=new THREE.Shape();q.moveTo(-w/2+r,-h/2);q.lineTo(w/2-r,-h/2);q.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);
      q.lineTo(w/2,h/2-r);q.quadraticCurveTo(w/2,h/2,w/2-r,h/2);q.lineTo(-w/2+r,h/2);
      q.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);q.lineTo(-w/2,-h/2+r);q.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);q.closePath();return q;
    };
    const addFace=(shape,mat,x,y,z)=>{
      const mesh=new THREE.Mesh(new THREE.ShapeGeometry(shape,12),mat);mesh.material.side=THREE.DoubleSide;mesh.position.set(x,y,z);g.add(mesh);return mesh;
    };
    const sidePatch=(side,points,mat,offset=.014)=>{
      const shape=new THREE.Shape();shape.moveTo(points[0][0],points[0][1]);
      for(let i=1;i<points.length;i++)shape.lineTo(points[i][0],points[i][1]);shape.closePath();
      const flat=new THREE.ShapeGeometry(shape,12),pos=flat.attributes.position,source=flat.index,verts=[],normals=[],indices=[],sub=opts.traffic?2:6,eps=.002;
      const vertex=(z,y)=>{
        const x=cabinSideX(z,y,offset),dxDz=(cabinSideX(z+eps,y,offset)-cabinSideX(z-eps,y,offset))/(2*eps),dxDy=(cabinSideX(z,y+eps,offset)-cabinSideX(z,y-eps,offset))/(2*eps);
        const n=new V(side,-dxDy,-dxDz).normalize(),i=verts.length/3;verts.push(side*x,y,z);normals.push(n.x,n.y,n.z);return i;
      };
      const count=source?source.count:pos.count,indexAt=i=>source?source.getX(i):i;
      for(let k=0;k<count;k+=3){
        const ia=indexAt(k),ib=indexAt(k+1),ic=indexAt(k+2),a=[pos.getX(ia),pos.getY(ia)],b=[pos.getX(ib),pos.getY(ib)],c=[pos.getX(ic),pos.getY(ic)],rows=[];
        for(let i=0;i<=sub;i++){rows[i]=[];for(let j=0;j<=sub-i;j++){const wa=1-(i+j)/sub,wb=i/sub,wc=j/sub;rows[i][j]=vertex(a[0]*wa+b[0]*wb+c[0]*wc,a[1]*wa+b[1]*wb+c[1]*wc)}}
        for(let i=0;i<sub;i++)for(let j=0;j<sub-i;j++){
          const a0=rows[i][j],b0=rows[i+1][j],c0=rows[i][j+1],winding=side>0?[a0,c0,b0]:[a0,b0,c0];indices.push(...winding);
          if(i+j<sub-1){const d0=rows[i+1][j+1];indices.push(...(side>0?[b0,c0,d0]:[b0,d0,c0]))}
        }
      }
      flat.dispose();const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));geo.setAttribute("normal",new THREE.Float32BufferAttribute(normals,3));geo.setIndex(indices);
      const mesh=new THREE.Mesh(geo,mat);mesh.material.side=THREE.DoubleSide;g.add(mesh);return mesh;
    };
    const glassPatch=(bottom,top)=>{
      const rows=18,cols=20,verts=[],indices=[];
      const point=(t,u)=>{
        const z=bottom.z+(top.z-bottom.z)*t,w=bottom.w+(top.w-bottom.w)*t,x=(u*2-1)*w;
        const crown=.022*(1-(u*2-1)*(u*2-1));
        return [x,bottom.y+(top.y-bottom.y)*t+crown,z+.012*(1-(u*2-1)*(u*2-1))];
      };
      for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++)verts.push(...point(i/rows,j/cols));
      for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+1,c=b+cols+1,d=a+cols+1;indices.push(a,b,d,b,c,d)}
      const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();const mesh=new THREE.Mesh(geo,darkWindow);g.add(mesh);
      const edge=[];for(let j=0;j<=cols;j++)edge.push(point(0,j/cols));for(let i=1;i<=rows;i++)edge.push(point(i/rows,1));for(let j=cols-1;j>=0;j--)edge.push(point(1,j/cols));for(let i=rows-1;i>0;i--)edge.push(point(i/rows,0));
      curveTube(edge,.012,gasket,true);
    };
    const cFront=cabin[0],cFrontTop=cabin[1],cRear=cabin[cabin.length-1],cRearTop=cabin[cabin.length-2];
    glassPatch({z:cFront[0]+.018,y:cFront[2]+.035,w:cFront[1]*.82},{z:cFrontTop[0],y:cFrontTop[4]-.105,w:cFrontTop[3]*.86});
    glassPatch({z:cRear[0]-.015,y:cRear[2]+.035,w:cRear[1]*.82},{z:cRearTop[0],y:cRearTop[4]-.10,w:cRearTop[3]*.86});
    for(const side of [-1,1]){
      const shapes=windowShapes[model]||windowShapes.rosso;
      for(const pts of shapes){
        sidePatch(side,pts,gasket,.023);sidePatch(side,pts,darkWindow,.031);
        const outline=pts.map(([z,y])=>[side*cabinSideX(z,y,.038),y,z]);curveTube(outline,.009,chrome,true);
      }
    }
    makeInterior(carStyle.seatCount||4,opts.interiorColor??carStyle.interiorColor??0x25292d,carStyle.bodyType==="suv");
    const archMat=new THREE.MeshStandardMaterial({color:0x242a30,metalness:.30,roughness:.42});
    const skidMat=new THREE.MeshStandardMaterial({color:0x7e8991,metalness:.78,roughness:.25});
    if(detailed){
      const frontWidth=bodyWidthAt(-1.92),rearWidth=bodyWidthAt(1.92),tailX=Math.min(.55,bodyWidthAt(2.03)*.68),tailY=Math.min(.67,hoodTop(2.04)-.10);
      const lowerFront=bodyWidthAt(-2.02)*.70,lowerRear=bodyWidthAt(2.02)*.70;
      curveTube([[-lowerFront,.335,-2.185],[-lowerFront*.72,.285,-2.198],[0,.26,-2.204],[lowerFront*.72,.285,-2.198],[lowerFront,.335,-2.185]],.022,trim);
      curveTube([[-lowerRear,.335,2.185],[-lowerRear*.72,.285,2.198],[0,.26,2.204],[lowerRear*.72,.285,2.198],[lowerRear,.335,2.185]],.026,trim);
      for(const z of [-1.48,1.56]){
        const w=bodyWidthAt(z)*.84,y=hoodTop(z)-.018,pts=[];
        for(let i=0;i<=20;i++){const u=-1+2*i/20;pts.push([u*w,y-.045*u*u,z])}
        curveTube(pts,.007,gasket);
      }
      const grilleStyle=carStyle.grilleStyle||"mesh",grilleMat=new THREE.MeshStandardMaterial({color:0x0a0e12,metalness:.42,roughness:.34});
      const grilleW=Math.min(grilleStyle==="open"?1.32:grilleStyle==="upright"?.72:1.04,frontWidth*(grilleStyle==="open"?1.66:1.42));
      const grilleH=grilleStyle==="upright"?.24:grilleStyle==="open"?.23:.19,grilleY=.47;
      const grilleShape=(w,h)=>{
        if(grilleStyle==="crest"){
          const s=new THREE.Shape();s.moveTo(-w*.34,h*.48);s.quadraticCurveTo(0,h*.64,w*.34,h*.48);s.lineTo(w*.43,-h*.08);s.quadraticCurveTo(0,-h*.62,-w*.43,-h*.08);s.closePath();return s;
        }
        if(grilleStyle==="oval"){
          const s=new THREE.Shape();s.absellipse(0,0,w*.48,h*.49,0,Math.PI*2,false,0);return s;
        }
        return roundedRect(w,h,Math.min(w,h)*(grilleStyle==="upright"?.12:.24));
      };
      const grilleCells=grilleStyle==="split"?[-1,1]:[0];
      for(const side of grilleCells){
        const cellW=grilleStyle==="split"?grilleW*.43:grilleW,cx=grilleStyle==="split"?side*grilleW*.265:0;
        addFace(roundedRect(cellW+.075,grilleH+.055,.055),trim,cx,grilleY,-2.205);
        addFace(grilleShape(cellW,grilleH),grilleMat,cx,grilleY,-2.221);
        const bars=grilleStyle==="upright"?7:grilleStyle==="mesh"?5:grilleStyle==="crest"?4:3;
        for(let i=0;i<bars;i++){
          const y=grilleY-grilleH*.34+i*grilleH*.68/Math.max(1,bars-1),w=cellW*.78;
          curveTube([[cx-w/2,y,-2.229],[cx-w*.2,y+.004,-2.233],[cx+w*.2,y+.004,-2.233],[cx+w/2,y,-2.229]],grilleStyle==="open"?.012:.007,grilleStyle==="open"?trim:chrome);
        }
      }
      if(grilleStyle==="open")for(const side of [-1,1]){
        const vent=addFace(roundedRect(.17,.15,.045),grilleMat,side*.70,.46,-2.222);
        for(let i=0;i<3;i++)curveTube([[side*.70-.06,.415+i*.045,-2.231],[side*.70+.06,.415+i*.045,-2.231]],.006,trim);
      }
      for(const side of [-1,1]){
        const lightStyle=carStyle.lightStyle||"blade",hx=side*Math.min(.48,Math.max(.28,bodyWidthAt(-2.13)*.67)),headY=Math.min(.57,hoodTop(-2.08)-.10),lampZ=-2.215,headW=lightStyle==="laser"?.29:lightStyle==="round"?.105:.24;
        const housing=rounded(headW*1.16,.052,.036,trim,hx,headY,lampZ);housing.rotation.z=side*.075;
        if(lightStyle==="round"||lightStyle==="quad"){
          const count=lightStyle==="quad"||carStyle.quadLights?2:1;
          for(let i=0;i<count;i++){
            const x=hx+(i-(count-1)/2)*.12,optic=new THREE.Mesh(new THREE.CircleGeometry(lightStyle==="round"?.059:.043,24),lampWhite);optic.position.set(x,headY,lampZ-.018);optic.visible=lampOn;g.add(optic);
            const ring=new THREE.Mesh(new THREE.TorusGeometry(lightStyle==="round"?.060:.044,.007,6,24),chrome);ring.position.set(x,headY,lampZ-.022);g.add(ring);
          }
        }else{
          const points=lightStyle==="hook"?[[hx-side*.12,headY+.018,lampZ-.006],[hx-side*.07,headY+.043,lampZ-.009],[hx+side*.035,headY+.040,lampZ-.009],[hx+side*.12,headY-.027,lampZ-.006],[hx+side*.10,headY-.066,lampZ-.003]]:
            lightStyle==="sweep"?[[hx-side*.12,headY-.030,lampZ-.005],[hx-side*.05,headY+.012,lampZ-.009],[hx+side*.05,headY+.035,lampZ-.010],[hx+side*.13,headY+.026,lampZ-.005]]:
            lightStyle==="stacked"?[[hx-side*.09,headY+.028,lampZ-.008],[hx+side*.09,headY+.028,lampZ-.008]]:
            lightStyle==="laser"?[[hx-side*.13,headY+.018,lampZ-.008],[hx+side*.13,headY+.018,lampZ-.008]]:
            [[hx-side*.12,headY-.010,lampZ-.008],[hx-side*.03,headY+.020,lampZ-.012],[hx+side*.12,headY+.012,lampZ-.008]];
          if(lightStyle==="stacked")for(const yOffset of [-.036,.036]){const lamp=rounded(headW*.82,.019,.016,lampWhite,hx,headY+yOffset,lampZ-.012);lamp.visible=lampOn}
          else{const lens=curveTube(points,lightStyle==="laser"?.018:.024,lampWhite);lens.visible=lampOn}
          const drl=curveTube([[hx-side*.12,headY-.046,lampZ-.006],[hx-side*.02,headY-.062,lampZ-.010],[hx+side*.11,headY-.050,lampZ-.006]],.007,lampWhite);drl.visible=lampOn;
        }
        const tailStyle=carStyle.tailStyle||"bar";
        if(tailStyle==="fullwidth"){
          if(side>0){rounded(tailX*2,.026,.03,trim,0,tailY,2.18);const bar=rounded(tailX*1.92,.018,.022,lensRed,0,tailY,2.205);bar.rotation.z=.02}
        }else if(tailStyle==="ring"){
          const ring=new THREE.Mesh(new THREE.TorusGeometry(.10,.018,7,30),lensRed);ring.position.set(side*tailX,tailY,2.20);g.add(ring);
        }else if(tailStyle==="vertical"){
          rounded(.105,.23,.035,trim,side*tailX,tailY,2.18);rounded(.078,.195,.025,lensRed,side*tailX,tailY,2.202);
          for(const y of [tailY-.065,tailY,tailY+.065])curveTube([[side*(tailX-.045),y,2.21],[side*(tailX+.045),y,2.21]],.006,chrome);
        }else if(tailStyle==="segmented"){
          for(let i=0;i<4;i++){const lamp=rounded(.044,.024,.022,lensRed,side*(tailX-.16+i*.105),tailY,2.205);lamp.rotation.z=side*.08}
        }else{
          const lensW=tailStyle==="thin"?.25:.31,lensH=tailStyle==="thin"?.025:.045;
          const lamp=rounded(lensW,lensH,.026,lensRed,side*tailX,tailY,2.195);lamp.rotation.z=side*(tailStyle==="sweep"||tailStyle==="blade"?.17:.035);
          if(tailStyle==="blade"||tailStyle==="sweep")curveTube([[side*(tailX-.16),tailY-.03,2.20],[side*(tailX-.04),tailY,2.206],[side*(tailX+.11),tailY+.06,2.20]],.013,lensRed);
        }
        const reflector=new THREE.MeshStandardMaterial({color:0xffc342,emissive:0x703000,emissiveIntensity:.35});
        rounded(.10,.014,.020,reflector,side*tailX,tailY-.075,2.195);
        const fog=rounded(.09,.035,.028,skidMat,side*Math.min(.68,rearWidth*.54),.39,2.205);
        if(carStyle.raceSpec)fog.material=lampWhite;
      }
      addFace(roundedRect(.52,.09,.025),trim,0,.48,2.20);
      for(let x=-.20;x<=.201;x+=.04)curveTube([[x,.45,2.212],[x,.51,2.212]],.003,chrome);
      const exhaustMat=new THREE.MeshStandardMaterial({color:0xaab5bc,metalness:.9,roughness:.19}),exhaustLayout=carStyle.exhaustLayout||"twin";
      if(exhaustLayout!=="none"){
        const exhaustX=exhaustLayout==="quad"?[-.62,-.48,.48,.62]:exhaustLayout==="center"?[-.18,.18]:[-.57,.57];
        for(const x of exhaustX){const exhaust=new THREE.Mesh(new THREE.CylinderGeometry(.064,.074,.14,20),exhaustMat);exhaust.rotation.x=Math.PI/2;exhaust.position.set(x,.34,2.22);g.add(exhaust);const inner=new THREE.Mesh(new THREE.CylinderGeometry(.045,.05,.145,18),trim);inner.rotation.x=Math.PI/2;inner.position.set(x,.34,2.225);g.add(inner)}
      }
      for(const side of [-1,1]){
        for(const wz of wheelZ){
          const pts=[];for(let i=0;i<=36;i++){const a=-Math.PI/2+Math.PI*i/36,z=wz+Math.sin(a)*.49,y=bodyWheelRad+.015+Math.cos(a)*.49;pts.push([side*bodySideX(z,y,.016),y,z])}
          curveTube(pts,.022,paint);
          const inner=[];for(let i=0;i<=32;i++){const a=-Math.PI/2+Math.PI*i/32,z=wz+Math.sin(a)*.465,y=bodyWheelRad+.02+Math.cos(a)*.465;inner.push([side*bodySideX(z,y,.012),y,z])}
          curveTube(inner,.010,archMat);
        }
        curveTube([[-.96,.42,-.99],[-.58,.40,-.58],[0,.39,.04],[.58,.40,.70],[.96,.42,1.02]].map(([x,y,z])=>[side*(bodySideX(z,y,.018)),y,z]),.025,trim);
        curveTube([[-.82,.59,-.80],[-.20,.56,-.55],[.40,.57,.54],[.92,.61,.85]].map(([x,y,z])=>[side*bodySideX(z,y,.018),y,z]),.012,chrome);
        const doorZ=carStyle.bodyType==="sedan"?[-.47,.60]:[-.22,.76],upperAt=z=>sample(cabin,clamp(z,cabinStart,cabinEnd))[2]+.13;
        for(const z of doorZ){
          const top=Math.min(upperAt(z),bodyAt(z)[2]-.025);
          curveTube([[side*bodySideX(z,.47,.018),.47,z],[side*bodySideX(z,.63,.018),.63,z],[side*bodySideX(z,(.63+top)/2,.018),(.63+top)/2,z],[side*bodySideX(z,top,.018),top,z]],.008,gasket);
        }
        const handleZ=carStyle.bodyType==="sedan"?.12:.31,handleY=Math.min(.88,bodyAt(handleZ)[2]-.12),handleX=side*bodySideX(handleZ,handleY,.026);
        const handle=rounded(.105,.025,.022,trim,handleX,handleY,handleZ);handle.rotation.x=Math.PI/2;
        const handleBright=rounded(.070,.009,.008,chrome,handleX+side*.005,handleY+.004,handleZ);handleBright.rotation.x=Math.PI/2;
        curveTube([[-.46,.49,-.76],[-.12,.47,-.30],[.22,.46,.34],[.55,.48,.92]].map(([x,y,z])=>[side*bodySideX(z,y,.02),y,z]),.014,paint);
      }
      const cabinFront=cabin[Math.min(2,cabin.length-1)];
      const mirrorY=Math.max(.88,cabinFront[2]+.18),mirrorZ=cabinFront[0]+.16;
      if(opts.mirror!=="off"&&opts.mirrors!==false)for(const side of [-1,1]){
        const mx=side*cabinSideX(mirrorZ,mirrorY,.035);
        curveTube([[side*bodySideX(mirrorZ+.08,mirrorY-.08,.02),mirrorY-.08,mirrorZ+.08],[side*(Math.abs(mx)+.10),mirrorY+.02,mirrorZ+.05],[side*(Math.abs(mx)+.13),mirrorY+.04,mirrorZ]],.022,trim);
        const mirrorMat=opts.mirror==="carbon"?trim:paint,mirror=rounded(.13,.075,.17,mirrorMat,side*(Math.abs(mx)+.14),mirrorY+.055,mirrorZ-.025);mirror.rotation.y=side*.12;
        rounded(.105,.046,.022,chrome,side*(Math.abs(mx)+.15),mirrorY+.055,mirrorZ-.112);
      }
      if(carStyle.spoiler===true){
        const wingZ=1.88,wingW=carStyle.wingWidth||1.65,wingY=carStyle.wingHeight||.99;
        for(const side of [-1,1])curveTube([[side*.52,.76,1.64],[side*.60,wingY-.08,1.83],[side*.60,wingY-.035,1.91]],.026,trim);
        const wingShape=roundedRect(wingW,.085,.035),wingGeo=new THREE.ExtrudeGeometry(wingShape,{depth:.24,bevelEnabled:true,bevelSegments:3,bevelSize:.02,bevelThickness:.015});
        const wing=new THREE.Mesh(wingGeo,paint);wing.position.set(0,wingY,wingZ);g.add(wing);
        const lip=new THREE.Mesh(new THREE.ExtrudeGeometry(roundedRect(wingW+.04,.035,.014),{depth:.26,bevelEnabled:true,bevelSegments:2,bevelSize:.009,bevelThickness:.008}),trim);lip.position.set(0,wingY+.045,wingZ-.01);g.add(lip);
      }
      if(carStyle.raceSpec){
        const sideMat=new THREE.MeshBasicMaterial({map:raceTexture("side"),transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
        const roofMat=new THREE.MeshBasicMaterial({map:raceTexture("roof"),side:THREE.DoubleSide,toneMapped:false});
        for(const side of [-1,1]){const number=new THREE.Mesh(new THREE.PlaneGeometry(1.12,.43),sideMat);number.rotation.y=side*Math.PI/2;number.position.set(side*bodyWidthAt(.02),.73,.02);g.add(number)}
        const roofNumber=new THREE.Mesh(new THREE.PlaneGeometry(.52,.68),roofMat);roofNumber.rotation.x=-Math.PI/2;roofNumber.position.set(0,1.743,-.08);g.add(roofNumber);
      }
      if(carStyle.stripe){
        const stripe=lam(carStyle.stripe),xs=carStyle.model==="obsidian"?[-.25,.25]:[-.21,.21];
        xs.forEach(x=>hoodRibbon(x,.075,-2.00,-1.22,stripe));
        if(carStyle.raceSpec)for(const x of xs)hoodRibbon(x,.055,-.26,1.22,stripe);
      }
      if(carStyle.hoodVents)for(const side of [-1,1])for(let i=0;i<3;i++){
        const z=-1.62+i*.085,y=hoodTop(z)+.012;
        curveTube([[side*.30,y,z-.024],[side*.33,y+.006,z],[side*.36,y,z+.024]],.009,trim);
      }
      if(carStyle.scoop)for(const side of [-1,1]){
        const z=.36,y=hoodTop(z)+.035;
        const scoop=rounded(.055,.055,.30,trim,side*.56,y,z);scoop.rotation.y=.12*side;
        for(let i=0;i<3;i++)curveTube([[side*.53,y+.025,z-.10+i*.07],[side*.59,y+.032,z-.10+i*.07]],.005,chrome);
      }
      if(opts.decal==="racing")[-.24,.24].forEach(x=>hoodRibbon(x,.07,-2.0,-1.05,lam(0xf6f4e9)));
      if(opts.decal==="bolt"||opts.decal==="flame"){
        const pts=opts.decal==="bolt"?[[-.56,.48],[-.10,.51],[-.31,.72],[.48,.79],[.10,.59],[-.08,.58],[-.42,.57]]:[[-.68,.47],[-.40,.61],[-.52,.83],[-.12,.65],[.08,.82],[.20,.61],[.59,.70],[.40,.47]];
        const shape=new THREE.Shape();shape.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)shape.lineTo(pts[i][0],pts[i][1]);shape.closePath();
        const geo=new THREE.ShapeGeometry(shape,8),pos=geo.attributes.position;
        for(let i=0;i<pos.count;i++){const z=pos.getX(i),y=pos.getY(i);pos.setXYZ(i,bodySideX(z,y,.023),y,z)}
        for(const side of [-1,1]){const copy=new THREE.Mesh(geo,lam(opts.decal==="bolt"?0xffcf39:0xff6c2e));copy.scale.x=side;copy.position.x=side*.006;copy.material.side=THREE.DoubleSide;g.add(copy)}
      }
    }
  }
  // Player visuals use the configurable shared wheel library; traffic keeps a light LOD.
  const rad=bodyWheelRad,wheelX=carStyle.wheelTrack||1.055;
  let tireWidth=carStyle.tireWidth||(carStyle.raceSpec?.37:.32),tireProfile=carStyle.tireProfile||.27;
  if(tireId==="track"){tireWidth*=1.08;tireProfile*=.78}
  else if(tireId==="rally"){tireWidth*=.92;tireProfile*=1.28}
  else if(tireId==="whitewall"){tireWidth*=.97;tireProfile*=1.08}
  if(detailed){
    C13VehicleSystem.WheelSystem.build(THREE,g,{positionsZ:wheelZ,radius:rad,width:tireWidth,profile:tireProfile,style:opts.wheelStyle||carStyle.wheelStyle||"five",rimColor:opts.wheelColor==="body"?(opts.color??col):(opts.wheelColor??carStyle.wheelColor??0xb8c3ce),brakeColor:opts.brakeColor??carStyle.brakeColor??0xc43e35,tire:tireId,track:wheelX,envMap:studioEnv,renderer:R});
  }else{
    g.userData.wheels=[];
    for(const z of wheelZ)for(const side of [-1,1]){
      const steering=new THREE.Group();steering.position.set(side*wheelX,rad,z);g.add(steering);
      const spin=new THREE.Group();steering.add(spin);g.userData.wheels.push({steering,spin,front:z<0,radius:rad});
      const tireMat=new THREE.MeshStandardMaterial({color:0x101214,roughness:.9});
      const tireGeo=new THREE.LatheGeometry([new V(rad*.64,-tireWidth*.5),new V(rad*.81,-tireWidth*.46),new V(rad*.94,-tireWidth*.35),new V(rad*.99,-tireWidth*.23),new V(rad,0),new V(rad*.99,tireWidth*.23),new V(rad*.94,tireWidth*.35),new V(rad*.81,tireWidth*.46),new V(rad*.64,tireWidth*.5)],32);tireGeo.rotateZ(Math.PI/2);spin.add(new THREE.Mesh(tireGeo,tireMat));
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(rad*.48,rad*.48,.025,12),alloy);hub.rotation.z=Math.PI/2;hub.position.x=side*.18;spin.add(hub);
    }
  }
  applyVehicleCollider(g,carStyle,opts);
  if(opts.traffic){g.userData.trafficLength=g.userData.collisionHalfLength*2;g.userData.trafficWidth=g.userData.collisionHalfWidth*2}
  if(defender110)window.__reviewCar=g;
  return g;
}

/* ============================================================
   GRID CITY â€” wide roads on a repeating grid, so every road
   meets another at a crossing. The whole road+sidewalk pattern
   is one tiling texture on a single giant ground plane (cheap
   to render); buildings are real 3D boxes recycled around the
   player as they drive.
   ============================================================ */
const CELL=56,ROAD_W=18,SIDEWALK_W=24;
const cv=document.createElement("canvas");cv.width=cv.height=128;const c2=cv.getContext("2d");
  c2.fillStyle="#66714e";c2.fillRect(0,0,128,128);
  for(let i=0;i<1600;i++){c2.fillStyle=i%2?"rgba(211,177,115,.12)":"rgba(30,50,31,.13)";c2.fillRect(rnd()*128,rnd()*128,1+rnd()*3,1+rnd()*2)}
const tex=new THREE.CanvasTexture(cv);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
tex.anisotropy=R.capabilities.getMaxAnisotropy();
const GS=CELL*800;tex.repeat.set(700,700);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(GS,GS),new THREE.MeshLambertMaterial({map:tex}));
ground.rotation.x=-Math.PI/2;ground.position.y=-.02;sc.add(ground);
const raceArena=new THREE.Group();raceArena.visible=false;sc.add(raceArena);

function onRoad(x,z){
  return WorldManager.onRoad(x,z);
}

const BC=[0x39456b,0x5a4a6b,0x2f5566,0x6b4a4a,0x46506b,0x44577a],BN=96,SBN=72,blds=[],suryaBlds=[],allBlds=[];
const AIRPORT_W=560,AIRPORT_D=420;
const PARKING={x:90,z:151,halfW:49,halfD:39,floorHeight:6,rampRun:82,rampWidth:10,baseY:.1};
const wc=document.createElement("canvas");wc.width=wc.height=64;const wctx=wc.getContext("2d");
wctx.fillStyle="#1c2027";wctx.fillRect(0,0,64,64);wctx.fillStyle="#ffd98a";
for(let gy=0;gy<8;gy++)for(let gx=0;gx<8;gx++)if(rnd()<.55)wctx.fillRect(gx*8+1,gy*8+1,5,5);
const winTex=new THREE.CanvasTexture(wc);winTex.wrapS=winTex.wrapT=THREE.RepeatWrapping;winTex.anisotropy=R.capabilities.getMaxAnisotropy();
const roofMat=lam(0x2b2e35);
const PLACES=[
  {name:"Chhatrapati International Airport",icon:"âœˆ",kind:"airport",x:0,z:-728,color:"#4fc3f7"},
  {name:"Suryanagar Local Station",icon:"ðŸš‰",kind:"station",x:0,z:210,color:"#ffd166"},
  {name:"Irani Chai House",icon:"â˜•",kind:"cafe",x:-112,z:0,color:"#f4a261"},
  {name:"Marine Drive Tapri",icon:"ðŸº",kind:"pub",x:112,z:0,color:"#d68cba"},
  {name:"Suryanagar General Hospital",icon:"âœš",kind:"hospital",x:-112,z:112,color:"#f27777"},
  {name:"Mumbai Traffic Police",icon:"â˜…",kind:"police",x:112,z:112,color:"#76a9fa"},
  {name:"Fire and Rescue Depot",icon:"â™¨",kind:"fire",x:-112,z:-112,color:"#fb923c"},
  {name:"Shopping Mall",icon:"â—†",kind:"mall",x:112,z:-112,color:"#c084fc"},
  {name:"BMC Civic Centre",icon:"â–°",kind:"civic",x:-112,z:224,color:"#a3b18a"},
  {name:"Taj Bay Palace Hotel",icon:"â–£",kind:"hotel",x:112,z:224,color:"#f0abfc"},
  {name:"Suryanagar Public School",icon:"âœŽ",kind:"school",x:-224,z:0,color:"#fde68a"},
  {name:"Mango Grove Maidan",icon:"â™£",kind:"park",x:224,z:0,color:"#4ade80"},
  {name:"Crawford Street Market",icon:"â–¤",kind:"market",x:-224,z:112,color:"#67e8f9"},
  {name:"Rajmandir Cinema",icon:"â–¶",kind:"cinema",x:224,z:112,color:"#f9a8d4"},
  {name:"Shivaji Sports Ground",icon:"â—Ž",kind:"arena",x:-224,z:-112,color:"#93c5fd"},
  {name:"Ferry Wharf",icon:"âš“",kind:"harbor",x:224,z:-112,color:"#60a5fa"},
  {name:"Dadar Fire Station",icon:"â™¨",kind:"fire",x:0,z:322,color:"#fb923c"},
  {name:"Hanging Garden",icon:"â™£",kind:"park",x:-112,z:-224,color:"#4ade80"},
  {name:"Bhuleshwar Bazaar",icon:"â–¤",kind:"market",x:112,z:-224,color:"#67e8f9"}
];
function insideAirport(x,z,pad=0){
  return PLACES.some(p=>p.kind==="airport"&&Math.abs(p.x-x)<AIRPORT_W/2+pad&&Math.abs(p.z-z)<AIRPORT_D/2+pad);
}
const bMat=(color)=>new THREE.MeshLambertMaterial({color}),bGeo=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const suryaMaterialCache=new Map(),suryaGeometryCache=new Map(),suryaSignGeoCache=new Map();
const suryaCanopyGeo=new THREE.IcosahedronGeometry(1,1);
const sharedBuildingGeometry=new WeakSet([suryaCanopyGeo]);
const suryaFacadeCanvas=document.createElement("canvas");suryaFacadeCanvas.width=suryaFacadeCanvas.height=256;const suryaFacadeCtx=suryaFacadeCanvas.getContext("2d");suryaFacadeCtx.fillStyle="#fffaf0";suryaFacadeCtx.fillRect(0,0,256,256);
for(let row=0;row<5;row++)for(let col=0;col<5;col++){const x=9+col*49,y=8+row*49;suryaFacadeCtx.fillStyle="#796f60";suryaFacadeCtx.fillRect(x-2,y-2,34,33);suryaFacadeCtx.fillStyle=["#b9d3d5","#91bfc7","#d9d4bc","#a8c8c8","#e3c995"][(row*3+col*2)%5];suryaFacadeCtx.fillRect(x,y,30,29);suryaFacadeCtx.fillStyle="rgba(255,250,225,.66)";suryaFacadeCtx.fillRect(x+3,y+3,9,20);suryaFacadeCtx.fillStyle="rgba(67,88,88,.48)";suryaFacadeCtx.fillRect(x+14,y+14,14,2)}
const suryaFacadeTexture=new THREE.CanvasTexture(suryaFacadeCanvas);suryaFacadeTexture.anisotropy=2;suryaFacadeTexture.wrapS=suryaFacadeTexture.wrapT=THREE.RepeatWrapping;
function suryaMat(color,windows=false,doubleSided=false){const key=(Number(color)>>>0)+":"+(windows?1:0)+":"+(doubleSided?1:0);if(!suryaMaterialCache.has(key))suryaMaterialCache.set(key,new THREE.MeshLambertMaterial({color,map:windows?suryaFacadeTexture:null,side:doubleSided?THREE.DoubleSide:THREE.FrontSide}));return suryaMaterialCache.get(key)}
function suryaFootprint(type,w,d){
  const x=w/2,z=d/2,shape=new THREE.Shape(),pts=type==="L"?[[-x,-z],[x,-z],[x,-z*.14],[x*.08,-z*.14],[x*.08,z],[-x,z]]:type==="U"?[[-x,-z],[-x,z],[x,z],[x,-z],[x*.35,-z],[x*.35,z*.42],[-x*.35,z*.42],[-x*.35,-z]]:type==="irregular"?[[-x*.76,-z],[x*.83,-z],[x,-z*.72],[x,z*.68],[x*.7,z],[-x*.86,z],[-x,z*.62],[-x,-z*.58]]:[[-x,-z],[x,-z],[x,z],[-x,z]];
  pts.forEach(([px,pz],i)=>i?shape.lineTo(px,pz):shape.moveTo(px,pz));shape.closePath();
  if(type==="courtyard"){const hole=new THREE.Path();hole.moveTo(-x*.24,-z*.24);hole.lineTo(-x*.24,z*.24);hole.lineTo(x*.24,z*.24);hole.lineTo(x*.24,-z*.24);hole.closePath();shape.holes.push(hole)}
  return shape;
}
function suryaExtrude(type,w,d,h){
  const q=v=>Math.max(1,Math.round(v/2)*2),qw=q(w),qd=q(d),qh=q(h),key="x:"+type+":"+qw+":"+qd+":"+qh;if(suryaGeometryCache.has(key))return suryaGeometryCache.get(key);
  const geo=new THREE.ExtrudeGeometry(suryaFootprint(type,qw,qd),{depth:qh,bevelEnabled:false,steps:1,curveSegments:2});geo.rotateX(-Math.PI/2);geo.computeVertexNormals();
  const {position,normal,uv}=geo.attributes;
  for(let i=0;i<position.count;i++){
    const across=Math.abs(normal.getX(i))>Math.abs(normal.getZ(i))?position.getZ(i):position.getX(i);
    uv.setXY(i,across/16,position.getY(i)/17);
  }
  suryaGeometryCache.set(key,geo);sharedBuildingGeometry.add(geo);return geo;
}
function suryaTop(type,w,d){
  const q=v=>Math.max(1,Math.round(v/2)*2),qw=q(w),qd=q(d),key="t:"+type+":"+qw+":"+qd;if(suryaGeometryCache.has(key))return suryaGeometryCache.get(key);
  const geo=new THREE.ShapeGeometry(suryaFootprint(type,qw,qd));geo.rotateX(-Math.PI/2);geo.computeVertexNormals();suryaGeometryCache.set(key,geo);sharedBuildingGeometry.add(geo);return geo;
}
function suryaGable(w,d,rise){
  const q=v=>Math.max(1,Math.round(v/2)*2),qw=q(w),qd=q(d),qr=q(rise),key="g:"+qw+":"+qd+":"+qr;if(suryaGeometryCache.has(key))return suryaGeometryCache.get(key);
  const a=[-qw/2,0,qd/2],b=[-qw/2,0,-qd/2],c=[0,qr,-qd/2],d0=[0,qr,qd/2],e=[qw/2,0,qd/2],f=[qw/2,0,-qd/2],v=[...a,...b,...c,...d0,...e,...f],ix=[0,1,2,0,2,3,3,2,5,3,5,4,0,3,4,1,5,2];
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();suryaGeometryCache.set(key,geo);sharedBuildingGeometry.add(geo);return geo;
}
const suryaShopNames=["DARSHINI","UDUPI CAFE","KIRANA","MEDICAL","FLOWERS","FILTER COFFEE","BAKERY","FRESH FRUITS","PAPER MART","TAILORS","MOBILE CARE","SWEETS","OPTICALS","CYCLE WORKS","HARDWARE","MILK & DAILY"];
const suryaShopColors=["#17614b","#9f4a32","#b07a2e","#285a72","#654c77","#146348","#934f3b","#36734f","#3f5c83","#7d4b3c","#285c61","#9e6432","#506b5d","#385876","#75603b","#295d48"];
const suryaSignCanvas=document.createElement("canvas");suryaSignCanvas.width=1024;suryaSignCanvas.height=512;const suryaSignCtx=suryaSignCanvas.getContext("2d");
for(let i=0;i<16;i++){const x=(i%4)*256,y=Math.floor(i/4)*128;suryaSignCtx.fillStyle=suryaShopColors[i];suryaSignCtx.fillRect(x,y,256,128);suryaSignCtx.strokeStyle="#f4e8ca";suryaSignCtx.lineWidth=6;suryaSignCtx.strokeRect(x+4,y+4,248,120);suryaSignCtx.fillStyle="#f1a14c";suryaSignCtx.fillRect(x+12,y+14,56,8);suryaSignCtx.fillStyle="#fff8e8";suryaSignCtx.fillRect(x+12,y+22,56,8);suryaSignCtx.fillStyle="#43865a";suryaSignCtx.fillRect(x+12,y+30,56,8);suryaSignCtx.fillStyle="#fff6e5";suryaSignCtx.font="bold 22px Arial";suryaSignCtx.textAlign="center";suryaSignCtx.textBaseline="middle";suryaSignCtx.fillText(suryaShopNames[i],x+145,y+75,220)}
const suryaSignTexture=new THREE.CanvasTexture(suryaSignCanvas);suryaSignTexture.anisotropy=2;const suryaSignMaterial=new THREE.MeshBasicMaterial({map:suryaSignTexture,side:THREE.DoubleSide,toneMapped:false});
function suryaSignGeometry(slot){if(suryaSignGeoCache.has(slot))return suryaSignGeoCache.get(slot);const geo=new THREE.PlaneGeometry(1,1),uv=geo.getAttribute("uv"),col=slot%4,row=Math.floor(slot/4);for(let i=0;i<uv.count;i++){uv.setXY(i,(uv.getX(i)+col)/4,(uv.getY(i)+3-row)/4)}uv.needsUpdate=true;suryaSignGeoCache.set(slot,geo);sharedBuildingGeometry.add(geo);return geo}
function buildingCollisionParts(b){
  const w=b.w,d=b.d,type=b.footprint;
  if(type==="courtyard"){
    const innerW=w*.48,innerD=d*.48,sideW=(w-innerW)/2,endD=(d-innerD)/2;
    return[{x:-(w/2-sideW/2),z:0,w:sideW,d},{x:w/2-sideW/2,z:0,w:sideW,d},{x:0,z:-(d/2-endD/2),w:innerW,d:endD},{x:0,z:d/2-endD/2,w:innerW,d:endD}];
  }
  if(type==="U"){
    const wing=w*.15,bar=d*.08;return[{x:-(w/2-wing/2),z:0,w:wing,d},{x:w/2-wing/2,z:0,w:wing,d},{x:0,z:-d/2+bar/2,w:w-wing*2,d:bar}];
  }
  if(type==="L")return[{x:-w*.21,z:-d*.18,w:w*.58,d:d*.64},{x:0,z:d*.32,w,d:d*.36}];
  return[{x:0,z:0,w,d}];
}
function createSuryanagarBuilding(b,city,plot){
  const district=plot.district,palettes={traditional:[0xe1c69f,0xd4ae82,0xb87957,0xd8d1b9,0x879179,0xc18a68],market:[0xc47b4e,0xd3a557,0x9e5744,0x4b745f,0xd1c2a4],business:[0x61777c,0x829391,0x52646b,0xa4b2af,0x47616a],apartments:[0xa99076,0xcbbca1,0x73868a,0x9d8d78,0x77916d],lakeside:[0xd2c49f,0xb4c5a0,0xa8c6c2,0xc6b49b],outskirts:[0xb99b74,0x9d765c,0xd3c19b,0x77826c]},palette=palettes[district]||palettes.outskirts,color=palette[Math.floor(plot.variant*palette.length)],roofColor=district==="traditional"||district==="outskirts"?0x925645:district==="market"?0x78614c:district==="business"?0x68767a:district==="lakeside"?0x65765c:0x6b6d62;
  const w=plot.w,d=plot.d,h=plot.h,angle=plot.angle,frontOffset=(plot.frontSetback-plot.rearSetback)*.5,cx=plot.x-Math.sin(angle)*frontOffset,cz=plot.z-Math.cos(angle)*frontOffset,group=new THREE.Group(),wall=suryaMat(color,true),trim=suryaMat(district==="business"?0xc3cecb:0xd8c8aa),roof=suryaMat(roofColor),ground=suryaMat(district==="traditional"||district==="outskirts"?0x7d8a59:0x788266),metal=suryaMat(0x4e514b);
  group.rotation.y=angle;
  const stepped=(district==="business"||district==="apartments")&&(plot.footprint==="stepped"||plot.variant>.62),baseH=stepped?h*.72:h,bodyType=plot.footprint;
  const base=new THREE.Mesh(suryaExtrude(bodyType,w,d,baseH),wall);base.position.y=.25;group.add(base);
  if(stepped){const upperW=w*(.68+plot.variant*.12),upperD=d*(.7+plot.roof*.12),upperType=bodyType==="U"||bodyType==="L"?bodyType:"rect",upper=new THREE.Mesh(suryaExtrude(upperType,upperW,upperD,h-baseH),suryaMat(color,true));upper.position.y=baseH+.25;group.add(upper)}
  if(district==="traditional"||district==="apartments"||district==="outskirts"){
    const yard=new THREE.Mesh(new THREE.PlaneGeometry(w+5,Math.max(2.6,plot.frontSetback+1)),ground);yard.rotation.x=-Math.PI/2;yard.position.set(0,.018,d/2+plot.frontSetback*.47);group.add(yard);
  }
  const pitch=(district==="traditional"||district==="outskirts"||district==="apartments")&&plot.roof<.34&&!['U','courtyard','L'].includes(bodyType);
  if(pitch){const rise=Math.max(2.2,Math.min(6,w*.12)),gable=new THREE.Mesh(suryaGable(w+1.2,d+1.2,rise),suryaMat(roofColor,false,true));gable.position.y=h+.25;group.add(gable)}
  else{const cap=new THREE.Mesh(suryaTop(bodyType,w+.8,d+.8),roof);cap.position.y=h+.28;group.add(cap);
    if(district==="traditional"||district==="outskirts")for(const side of [-1,1]){const parapet=new THREE.Mesh(bGeo(.42,1.25,d+.7),trim);parapet.position.set(side*(w/2-.21),h+.8,0);group.add(parapet)}
  }
  if(bodyType==="courtyard"){
    const court=new THREE.Mesh(new THREE.PlaneGeometry(w*.43,d*.43),ground);court.rotation.x=-Math.PI/2;court.position.set(0,.027,0);group.add(court);
    const treeTrunk=new THREE.Mesh(new THREE.CylinderGeometry(.17,.23,3.6,6),suryaMat(0x70563b));treeTrunk.position.set(0,1.8,0);group.add(treeTrunk);const canopy=new THREE.Mesh(suryaCanopyGeo,suryaMat(0x347449));canopy.scale.set(1.7,2,1.7);canopy.position.set(0,4,0);group.add(canopy);
  }
  const doorMat=suryaMat(0x4a382c),door=new THREE.Mesh(bGeo(Math.max(1.3,Math.min(2.2,w*.12)),2.5,.18),doorMat);door.position.set(0,1.52,d/2+.11);group.add(door);
  if(district==="market"){
    const awning=new THREE.Mesh(bGeo(w*.88,.42,1.65),suryaMat([0xc96c3c,0x336c5a,0xc5a043,0x47677d][Math.floor(plot.variant*4)]));awning.position.set(0,3.35,d/2+.75);group.add(awning);
    const slot=Math.floor(plot.variant*16)%16,backColor=parseInt(suryaShopColors[slot].slice(1),16),back=new THREE.Mesh(bGeo(Math.max(7,w*.82),1.45,.36),suryaMat(backColor));back.position.set(0,2.7,d/2+.3);group.add(back);
    const sign=new THREE.Mesh(suryaSignGeometry(slot),suryaSignMaterial);sign.scale.set(Math.min(17,w*.72),1.12,1);sign.position.set(0,2.7,d/2+.5);group.add(sign);
  }else if(district==="traditional"||district==="outskirts"){
    const porch=new THREE.Mesh(bGeo(w*.62,.3,2.5),trim);porch.position.set(0,3.1,d/2+1.1);group.add(porch);
    const pillars=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),trim,2),o=new THREE.Object3D();for(let i=0;i<2;i++){o.position.set((i?1:-1)*w*.26,1.55,d/2+2.1);o.scale.set(.32,3.1,.32);o.updateMatrix();pillars.setMatrixAt(i,o.matrix)}group.add(pillars);
  }
  if(district==="traditional"||district==="apartments"){
    const levels=Math.max(0,Math.floor((h-5)/6.8));if(levels){
      const slabs=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),suryaMat(0x968a76),levels),rails=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),metal,levels),o=new THREE.Object3D();
      for(let i=0;i<levels;i++){const y=5.1+i*6.8;o.position.set(0,y,d/2+.72);o.scale.set(Math.min(w*.72,18),.22,1.45);o.updateMatrix();slabs.setMatrixAt(i,o.matrix);o.position.set(0,y+.73,d/2+1.43);o.scale.set(Math.min(w*.7,17),.12,.12);o.updateMatrix();rails.setMatrixAt(i,o.matrix)}group.add(slabs,rails);
    }
  }
  if(district==="business"){
    const fins=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),trim,2),o=new THREE.Object3D();for(let i=0;i<2;i++){o.position.set((i?1:-1)*w*.34,h*.51,d/2+.13);o.scale.set(.42,h*.88,.36);o.updateMatrix();fins.setMatrixAt(i,o.matrix)}group.add(fins);
  }
  if(district==="apartments"&&plot.variant>.68){
    const fence=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),suryaMat(0x989587),5),o=new THREE.Object3D(),fw=w+7,fd=d+7;[[0,.8,-fd/2,fw,.12,1],[0,.8,fd/2,fw*.34,.12,1],[-fw/2,.8,0,1,.12,fd],[fw/2,.8,0,1,.12,fd]].forEach((p,i)=>{if(i===1){o.position.set(-fw*.34,.8,fd/2);o.scale.set(fw*.32,1.5,.8)}else{o.position.set(p[0],p[1],p[2]);o.scale.set(p[3],1.5,p[5])}o.updateMatrix();fence.setMatrixAt(i,o.matrix)});o.position.set(fw*.34,.8,fd/2);o.scale.set(fw*.32,1.5,.8);o.updateMatrix();fence.setMatrixAt(4,o.matrix);group.add(fence);
  }
  if(h>13&&plot.variant>.28){const tank=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.35,2.1,10),suryaMat(0x87928c));tank.position.set(w*.24,h+1.42,-d*.2);group.add(tank)}
  b.cx=cx;b.cz=cz;b.w=w;b.d=d;b.h=h;b.ang=angle;b.footprint=bodyType;b.district=district;b.parts=buildingCollisionParts(b);b.isSuryaBuilding=true;b.cityId=city.id;b.group=group;b.group.position.set(cx,0,cz);sc.add(group);
}
function buildingShape(kind,color){
  const g=new THREE.Group(),base=bMat(color),trim=bMat(0xd5d0c6),roof=bMat(0x343841),glass=bMat(0x8ad6e8);
  const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(bGeo(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  const tower=(w,h,d)=>{box(w,h,d,base,0,h/2,0);box(w+.6,.55,d+.6,trim,0,h+.2,0);box(w*.8,.3,d*.8,roof,0,h+.62,0);for(let y=3;y<h-1;y+=3.2){box(w+.08,.2,d+.08,glass,0,y,0)}};
  const aircraft=(x,z,scale=1)=>{
    const plane=new THREE.Group(),white=bMat(0xe8edf0),blue=bMat(0x2878a0),dark=bMat(0x25333b),wheel=bMat(0x17191b),metal=bMat(0x7b8588);
    const part=(geo,mat,px,py,pz,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,mat);o.position.set(px,py,pz);o.rotation.set(rx,ry,rz);o.scale.setScalar(scale);plane.add(o);return o};
    // Passenger jet facing the runway, with swept wings, tail, engines, windows and landing gear.
    part(new THREE.CylinderGeometry(1.8,2.25,29,14),white,0,3,0,Math.PI/2);
    part(new THREE.ConeGeometry(2.25,8,14),white,0,3,-17,-Math.PI/2);
    part(new THREE.ConeGeometry(1.8,6,14),white,0,3,16,Math.PI/2);
    part(new THREE.BoxGeometry(42,.42,9),white,0,2.1,-1,0,0,-.08);
    part(new THREE.BoxGeometry(13,.34,5),white,0,2.8,12,0,0,-.04);
    part(new THREE.BoxGeometry(1,7,6),blue,0,5,12);
    part(new THREE.BoxGeometry(.12,.42,23),blue,1.92,3.1,1);
    part(new THREE.BoxGeometry(.12,.42,23),blue,-1.92,3.1,1);
    part(new THREE.BoxGeometry(2.8,1,.35),dark,0,4.25,-12.1,-.25);
    for(const side of [-1,1]){
      for(let i=0;i<9;i++)part(new THREE.BoxGeometry(.13,.42,.8),dark,side*1.91,3.65,-8+i*2.1);
      part(new THREE.CylinderGeometry(1.05,1.05,4.4,12),metal,side*8,1.7,-1,Math.PI/2);
      part(new THREE.CylinderGeometry(.82,.82,.18,12),dark,side*8,1.7,-3.25,Math.PI/2);
      part(new THREE.CylinderGeometry(.42,.42,1.2,10),dark,side*7,.72,5);
      part(new THREE.CylinderGeometry(.52,.52,.38,10),wheel,side*7,.55,5,0,0,Math.PI/2);
    }
    part(new THREE.CylinderGeometry(.35,.35,1,10),dark,0,.7,15,0,0,Math.PI/2);
    part(new THREE.CylinderGeometry(.45,.45,.35,10),wheel,0,.45,15,0,0,Math.PI/2);
    plane.position.set(x,0,z);g.add(plane);return plane;
  };
  if(kind==="airport"){
    // Remote airfield with a marked runway, taxiways, apron, terminal and gate.
    const apron=bMat(0x777d80),asphalt=bMat(0x30363a),marking=bMat(0xe7e2cf),window=bMat(0x91d9e8),fence=bMat(0x737c7e),terminal=bMat(0xc7cdd0);
    const pavement=(w,d,material,x,y,z)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),material);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);g.add(o)};
    // Runway shoulders, centerline, threshold bars and blue edge lights.
    pavement(448,54,apron,0,.035,-128);pavement(432,40,asphalt,0,.05,-128);
    for(let x=-194;x<=194;x+=16)box(7,.08,.45,marking,x,.095,-128);
    for(const x of [-204,204])for(let z=-145;z<=-111;z+=6)box(2,.08,1.5,marking,x,.095,z);
    for(let x=-210;x<=210;x+=14)for(const z of [-153,-103])box(.7,.35,.7,bMat(0x9ce8ff),x,.22,z);
    // Parallel taxiway and two broad runway connectors.
    pavement(390,18,asphalt,0,.055,-82);
    pavement(30,42,asphalt,-166,.058,-104);pavement(30,42,asphalt,166,.058,-104);
    for(let x=-182;x<=182;x+=18)box(8,.08,.35,marking,x,.105,-82);
    for(let x=-190;x<=190;x+=14)for(const z of [-92,-72])box(.65,.3,.65,bMat(0xf1e1a0),x,.21,z);
    // Large concrete stand apron and glazed terminal with three passenger concourses.
    pavement(320,126,apron,0,.04,-8);
    box(202,19,44,terminal,0,9.5,82);box(194,7,.5,window,0,10,59.7);
    // Three glazed bands and floor plates show the terminal's stacked levels.
    for(const y of [4.2,9.3,14.4,18.1])box(194,.28,.7,window,0,y,59.55);
    for(const y of [6.4,12.7,18.6])box(202,.45,44,trim,0,y,82);
    box(212,1,47,trim,0,19.2,82);box(188,.7,40,roof,0,20,82);
    box(88,7,30,window,0,14,82);box(92,.7,34,roof,0,18,82);
    // High entrance canopy, terminal wing, and three boarding piers.
    box(174,1.2,12,trim,0,5.6,111);box(176,.45,13,roof,0,6.35,111);
    box(38,11,25,terminal,-127,5.5,86);box(40,.8,27,roof,-127,11.2,86);
    for(const x of [-94,0,94]){
      box(18,7,54,terminal,x,3.5,31);box(18.5,.65,55,roof,x,7.3,31);
      box(17,3,.35,window,x,4.8,4.2);
    }
    box(4.5,4,28,trim,-90,5,-2);box(5,.45,28,roof,-90,7.25,-2);
    aircraft(-94,-29);
    // Tall glazed air-traffic-control tower, hangar, and marked vehicle parking.
    box(12,28,12,trim,177,14,69);box(15,5,15,window,177,30.5,69);box(17,.8,17,roof,177,33.4,69);
    box(5,3,5,base,177,35.3,69);box(3,2,.5,marking,177,35.5,66.5);
    box(70,20,48,trim,214,10,-17);box(74,1,52,roof,214,20.5,-17);
    box(52,12,.6,asphalt,214,6,7);box(52,.4,.8,trim,214,12,7);
    pavement(92,58,asphalt,-194,.035,129);pavement(92,58,asphalt,194,.035,129);
    for(const side of [-1,1])for(let r=0;r<5;r++)for(let c=0;c<6;c++)box(.18,.08,7,marking,side*194+(c-2.5)*12,.09,108+r*10);
    // Three-level parking garage. Two broad switchback ramps connect all floors.
    const pgx=PARKING.x,pgz=PARKING.z,ph=PARKING.floorHeight;
    pavement(18,82,asphalt,pgx,.045,pgz);
    const deckMat=bMat(0x777d80),deckEdge=bMat(0x555d61),stall=bMat(0xf0dfaa);
    const cuts=[[],[[5,13],[19,29]],[[5,13]]];
    for(let floor=0;floor<3;floor++){
      const y=PARKING.baseY+floor*ph,excluded=floor===0?[[19,29]]:cuts[floor];
      let z0=-PARKING.halfD;
      for(const [a,b] of [...excluded,[PARKING.halfD,PARKING.halfD+1]]){
        const end=Math.min(b,PARKING.halfD);
        if(a>z0)box(PARKING.halfW*2,.5,a-z0,deckMat,pgx,y-.25,pgz+(z0+a)/2);
        z0=Math.max(z0,end);
      }
      if(z0<PARKING.halfD)box(PARKING.halfW*2,.5,PARKING.halfD-z0,deckMat,pgx,y-.25,pgz+(z0+PARKING.halfD)/2);
      // Painted parking bays on the open sides of the ramp lanes.
      for(const z of [-31,-17,-3,16,34])if(Math.abs(z-9)>5&&Math.abs(z-24)>5)
        for(let x=-39;x<=39;x+=13)box(.16,.045,8,stall,pgx+x,y+.025,pgz+z);
      // Perimeter beams and low safety rails keep cars on the decks.
      box(PARKING.halfW*2,.45,.55,deckEdge,pgx,y+.38,pgz-PARKING.halfD+.3);
      if(floor===0){
        box(PARKING.halfW-12,.45,.55,deckEdge,pgx-(PARKING.halfW+12)/2,y+.38,pgz+PARKING.halfD-.3);
        box(PARKING.halfW-12,.45,.55,deckEdge,pgx+(PARKING.halfW+12)/2,y+.38,pgz+PARKING.halfD-.3);
      }else box(PARKING.halfW*2,.45,.55,deckEdge,pgx,y+.38,pgz+PARKING.halfD-.3);
      box(.55,.45,PARKING.halfD*2,deckEdge,pgx-PARKING.halfW+.3,y+.38,pgz);
      box(.55,.45,PARKING.halfD*2,deckEdge,pgx+PARKING.halfW-.3,y+.38,pgz);
    }
    for(let x=-46;x<=46;x+=23)for(const z of [-36,36])if(z<0||Math.abs(x)>14)box(1.3,ph*3,1.3,deckEdge,pgx+x,ph*1.5,pgz+z);
    const rampA=new THREE.Mesh(new THREE.BoxGeometry(PARKING.rampRun,.36,PARKING.rampWidth),asphalt);
    rampA.position.set(pgx,PARKING.baseY+ph/2-.17,pgz+24);rampA.rotation.z=Math.atan(ph/PARKING.rampRun);g.add(rampA);
    const rampB=new THREE.Mesh(new THREE.BoxGeometry(PARKING.rampRun,.36,PARKING.rampWidth),asphalt);
    rampB.position.set(pgx,PARKING.baseY+ph*1.5-.17,pgz+9);rampB.rotation.z=-Math.atan(ph/PARKING.rampRun);g.add(rampB);
    // Parking sign and level labels make the multi-storey structure easy to spot.
    box(98,.7,1.2,trim,pgx,ph*3+.2,pgz-PARKING.halfD+1);
    box(3,5,.35,glass,pgx,ph*3+2.7,pgz-PARKING.halfD+1.7);
    const parkingSign=document.createElement("canvas");parkingSign.width=512;parkingSign.height=72;
    const parkingSignCtx=parkingSign.getContext("2d");parkingSignCtx.fillStyle="#17394b";parkingSignCtx.fillRect(0,0,512,72);
    parkingSignCtx.fillStyle="#f5f2df";parkingSignCtx.font="bold 34px Arial, sans-serif";parkingSignCtx.textAlign="center";parkingSignCtx.textBaseline="middle";parkingSignCtx.fillText("TERMINAL PARKING  |  LEVELS 1-3",256,37);
    const parkingSignMesh=new THREE.Mesh(new THREE.PlaneGeometry(46,4.2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(parkingSign)}));
    parkingSignMesh.position.set(pgx,ph*3+2.7,pgz-PARKING.halfD+1.9);g.add(parkingSignMesh);
    for(let floor=0;floor<3;floor++){
      const levelCanvas=document.createElement("canvas");levelCanvas.width=128;levelCanvas.height=64;
      const levelCtx=levelCanvas.getContext("2d");levelCtx.fillStyle="#17394b";levelCtx.fillRect(0,0,128,64);
      levelCtx.fillStyle="#f5f2df";levelCtx.font="bold 26px Arial, sans-serif";levelCtx.textAlign="center";levelCtx.textBaseline="middle";levelCtx.fillText("LEVEL "+(floor+1),64,33);
      const levelSign=new THREE.Mesh(new THREE.PlaneGeometry(8,3.2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(levelCanvas)}));
      levelSign.position.set(pgx-42,PARKING.baseY+floor*ph+2.2,pgz-PARKING.halfD+1.75);g.add(levelSign);
    }
    // A marked access road connects the city street through the front gate to the terminal.
    pavement(24,106,asphalt,-28,.04,157);pavement(250,26,asphalt,0,.045,113);
    for(let x=-112;x<=112;x+=16)box(.25,.08,9,marking,x,.1,113);
    for(let z=120;z<=190;z+=14)box(.3,.08,5,marking,-28,.1,z);
    // A perimeter fence separates the airport grounds from the repeating street grid.
    for(let x=-274;x<=274;x+=18){box(.45,1.7,.45,fence,x,.86,-205);if(Math.abs(x+28)>17)box(.45,1.7,.45,fence,x,.86,205)}
    for(let z=-187;z<=187;z+=18){box(.45,1.7,.45,fence,-275,.86,z);box(.45,1.7,.45,fence,275,.86,z)}
    // Replace the obstructive kiosk with an obvious, readable airport gateway.
    box(1,9,1,trim,-49,4.5,203);box(1,9,1,trim,-7,4.5,203);
    box(42,.8,1,roof,-28,9.1,203);
    const signCanvas=document.createElement("canvas");signCanvas.width=512;signCanvas.height=96;
    const signCtx=signCanvas.getContext("2d");signCtx.fillStyle="#17394b";signCtx.fillRect(0,0,512,96);
    signCtx.fillStyle="#f5f2df";signCtx.font="bold 40px Arial, sans-serif";signCtx.textAlign="center";signCtx.textBaseline="middle";signCtx.fillText("CHHATRAPATI AIRPORT",256,49);
    const entrySign=new THREE.Mesh(new THREE.PlaneGeometry(40,7.5),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(signCanvas)}));
    entrySign.position.set(-28,9.1,203.6);g.add(entrySign);
  }else if(kind==="station"){
    box(28,5,18,base,0,2.5,0);box(30,.8,20,roof,0,5.2,0);box(10,4,7,trim,0,7,0);box(11,.4,8,roof,0,9.2,0);
    for(let x=-10;x<=10;x+=5)box(1.3,2.8,.3,glass,x,1.8,9.2);
    const board=document.createElement("canvas");board.width=384;board.height=96;const ctx=board.getContext("2d");ctx.fillStyle="#17624b";ctx.fillRect(0,0,384,96);ctx.fillStyle="#fff4d6";ctx.font="bold 30px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("SURYANAGAR LOCAL",192,34);ctx.font="bold 19px Arial";ctx.fillText("WESTERN LINE  |  PLATFORM 1",192,69);const sign=new THREE.Mesh(new THREE.PlaneGeometry(18,4.5),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(board),side:THREE.DoubleSide}));sign.position.set(0,6.8,10.2);g.add(sign);
  }else if(kind==="cafe"||kind==="pub"){
    box(13,6,12,base,0,3,0);box(14,.55,13,roof,0,6.1,0);box(14,1.2,.4,trim,0,5.2,6.1);
    for(let x=-4;x<=4;x+=4)box(2.3,2.6,.28,glass,x,2.1,6.2);
    const signCanvas=document.createElement("canvas");signCanvas.width=384;signCanvas.height=96;const signCtx=signCanvas.getContext("2d");signCtx.fillStyle=kind==="cafe"?"#17634a":"#bd693e";signCtx.fillRect(0,0,384,96);signCtx.fillStyle="#fff0cf";signCtx.font="900 37px Arial";signCtx.textAlign="center";signCtx.textBaseline="middle";signCtx.fillText(kind==="cafe"?"IRANI CHAI":"CUTTING CHAI",192,39);signCtx.font="bold 17px Arial";signCtx.fillText(kind==="cafe"?"CHAI  |  BUN MASKA":"CHAI  |  VADA PAV",192,73);const shopSign=new THREE.Mesh(new THREE.PlaneGeometry(8.2,2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(signCanvas),side:THREE.DoubleSide}));shopSign.position.set(0,4.55,6.4);g.add(shopSign);
    const stripeColors=[0xe9873c,0xf4e8c7,0x337454];for(let i=0;i<9;i++){const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.55,.16,1.25),bMat(stripeColors[i%3]));stripe.position.set(-6.2+i*1.55,5.55,7.0);g.add(stripe)}
    box(4,.32,1,trim,0,.35,8);box(.3,1.4,.3,base,0,1.2,8);const urn=new THREE.Mesh(new THREE.CylinderGeometry(.38,.46,.78,12),bMat(0x8b6848));urn.position.set(-3.7,.85,8);g.add(urn);for(const x of [-2.4,2.4]){const stool=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.48,8),bMat(0xc77739));stool.position.set(x,.3,8.3);g.add(stool)}
  }else if(kind==="hospital"||kind==="civic"||kind==="hotel"||kind==="school"||kind==="mall"||kind==="cinema"||kind==="market"||kind==="police"||kind==="fire"||kind==="arena"){
    const h=kind==="hotel"?25:kind==="civic"?17:kind==="school"?10:kind==="mall"||kind==="arena"?10:kind==="fire"||kind==="police"?9:14;
    if(kind==="arena"){const shell=new THREE.Mesh(new THREE.CylinderGeometry(11,12,10,12),base);shell.position.y=5;g.add(shell);const cap=new THREE.Mesh(new THREE.CylinderGeometry(11,11,1,12),roof);cap.position.y=10.5;g.add(cap)}
    else if(kind==="mall"||kind==="cinema"||kind==="market"){box(25,h,18,base,0,h/2,0);box(26,.8,19,roof,0,h+.4,0);for(let x=-8;x<=8;x+=4)box(2.8,2.8,.3,glass,x,2,9.2)}
    else {tower(kind==="hotel"?15:20,h,kind==="hotel"?15:16);if(kind==="hospital"){box(5,5.2,.5,trim,0,h*.65,8.4);box(.65,3,.6,bMat(0xe85d63),0,h*.65,8.75);box(2.8,.65,.6,bMat(0xe85d63),0,h*.65,8.75)}if(kind==="fire")box(8,2,8,trim,0,1.2,11);if(kind==="police")box(5,2.2,.4,glass,0,2,8.3)}
  }else if(kind==="park"){
    box(25,.3,25,bMat(0x558b46),0,.12,0);
    for(const [x,z] of [[-8,-8],[7,-8],[-8,7],[7,7],[0,0]]){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.45,.7,3,7),bMat(0x765437));trunk.position.set(x,1.8,z);g.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(3,6,8),bMat(0x35804a));crown.position.set(x,6,z);g.add(crown)}
    box(4,.45,2,trim,2,.6,-3);
  }else{
    box(28,1,13,bMat(0x405866),0,.5,0);for(let x=-10;x<=10;x+=8){const hull=new THREE.Mesh(new THREE.ConeGeometry(2,8,4),bMat(0xd0e5e8));hull.rotation.z=Math.PI;hull.position.set(x,2,-5);g.add(hull)}
  }
  return g;
}
const lotCenter=v=>(Math.round(v/CELL-.5)+.5)*CELL;
const placeGroundGeo=new THREE.PlaneGeometry(30,30),airportGroundGeo=new THREE.PlaneGeometry(AIRPORT_W,AIRPORT_D),placeGroundMat=lam(0x9b8d76),airportGroundMat=lam(0x7b845e);
function createPlace(p){
  // Streets run along multiples of CELL, so landmarks belong in the middle of a block.
  p.x=lotCenter(p.x);p.z=lotCenter(p.z);
  if(p.kind!=="park"){
    const pad=new THREE.Mesh(p.kind==="airport"?airportGroundGeo:placeGroundGeo,p.kind==="airport"?airportGroundMat:placeGroundMat);pad.rotation.x=-Math.PI/2;pad.position.set(p.x,.005,p.z);sc.add(pad);p.pad=pad;
  }
  const group=buildingShape(p.kind,parseInt(p.color.slice(1),16));group.position.set(p.x,0,p.z);sc.add(group);p.mesh=group;
  group.updateMatrixWorld(true);
  group.traverse(object=>{object.matrixAutoUpdate=false});
  p.bounds=new THREE.Box3().setFromObject(group);
  if(p.pad)p.bounds.expandByObject(p.pad);
}
const WorldManager=window.C13WorldSystem.create(THREE,sc);
function placeSuryanagarSites(){
  const sizes={station:[30,20],cafe:[14,13],pub:[14,13],hotel:[16,16],mall:[26,19],cinema:[26,19],market:[26,19],arena:[24,24],harbor:[28,13],fire:[22,24],park:[25,25]},
    occupied=[];
  for(const p of PLACES){
    if(p.kind==="airport"||WorldManager.cityAt(p.x,p.z)?.id!=="metro")continue;
    const [w,d]=sizes[p.kind]||[20,16],originX=lotCenter(p.x),originZ=lotCenter(p.z),candidates=[];
    for(let dx=-6;dx<=6;dx++)for(let dz=-6;dz<=6;dz++){
      if(dx*dx+dz*dz>36)continue;
      const x=originX+dx*CELL,z=originZ+dz*CELL;
      if(Math.abs(x)>780||Math.abs(z)>780||WorldManager.cityAt(x,z)?.id!=="metro")continue;
      candidates.push({x,z,distance:dx*dx+dz*dz});
    }
    candidates.sort((a,b)=>a.distance-b.distance||a.x-b.x||a.z-b.z);
    const place=candidates.find(q=>
      !WorldManager.roadOverlap(q.x,q.z,w/2+2,d/2+2)&&
      !WorldManager.solidAt(q.x,q.z,Math.max(w,d)/2+5)&&
      !(Math.abs(q.x-28)<285&&Math.abs(q.z+700)<215)&&
      !occupied.some(o=>Math.abs(q.x-o.x)<(w+o.w)/2+22&&Math.abs(q.z-o.z)<(d+o.d)/2+22)
    );
    if(place){p.x=place.x;p.z=place.z;occupied.push({x:place.x,z:place.z,w,d})}
    else occupied.push({x:originX,z:originZ,w,d});
  }
}
placeSuryanagarSites();
PLACES.forEach(createPlace);
const LANDMARK_SIZE={gateway:[64,48],temple:[60,60],stepwell:[72,64],promenade:[190,55],spire:[48,44],glassTower:[48,44],wheel:[66,66],pier:[150,22],lookout:[62,62],lodge:[46,38],refinery:[78,134],cranes:[90,142],containerPort:[90,142],mesa:[124,124],solar:[80,68],lake:[236,236],arboretum:[50,40],fountain:[54,54],clock:[34,30],arch:[44,12],plaza:[42,42],circuit:[300,194],paddock:[132,60],cargoAirport:[260,246]};
const discoverables=[
  ...PLACES.map(p=>({id:"place:"+p.name,name:p.name,x:p.kind==="airport"?p.x-28:p.x,z:p.kind==="airport"?p.z+220:p.z,radius:p.kind==="airport"?34:30,reward:125,kind:"place"})),
  ...WorldManager.cities.flatMap(city=>city.landmarks.map(l=>{const size=LANDMARK_SIZE[l.type]||[48,42];return{id:"landmark:"+city.id+":"+l.name,name:l.name,x:l.worldX,z:l.worldZ,radius:Math.max(34,size[0]/2+14,size[1]/2+14),reward:175,kind:"landmark",city:city.name}}))
];
const discoverableIds=new Set(discoverables.map(p=>p.id)),discoveredSet=new Set(S.discovered.filter(id=>discoverableIds.has(id))),discoverableCount=discoverables.length;S.discovered=[...discoveredSet];
function discoverNearPlayer(){
  if(!P.onFoot)return;
  for(const poi of discoverables){if(discoveredSet.has(poi.id)||Math.hypot(P.x-poi.x,P.z-poi.z)>poi.radius)continue;discoveredSet.add(poi.id);S.discovered.push(poi.id);S.cash+=poi.reward;save();toast("DISCOVERED  "+poi.name+"  +₹"+poi.reward);break}
}
function cityBuildingPool(city){return city?.id==="coast"?[]:city?.id==="metro"?allBlds:blds}
function buildingExtents(w,d,angle=0){return{x:Math.abs(Math.cos(angle))*w/2+Math.abs(Math.sin(angle))*d/2,z:Math.abs(Math.sin(angle))*w/2+Math.abs(Math.cos(angle))*d/2}}
function buildingBoxesOverlap(cx,cz,w,d,angle,other,pad=4){
  const a=buildingExtents(w,d,angle),o=buildingExtents(other.w||0,other.d||0,other.ang||0);return Math.abs(cx-other.cx)<Math.max(20,a.x+o.x+pad)&&Math.abs(cz-other.cz)<Math.max(20,a.z+o.z+pad);
}
let availableSuryaPlots=null;
function placeSuryaBld(b,city){
  if(!availableSuryaPlots){
    // Roads, airport, places and world scenery are fixed across visits.
    availableSuryaPlots=WorldManager.buildingPlots(city.x,city.z).filter(plot=>{
      const offset=(plot.frontSetback-plot.rearSetback)*.5;
      const x=plot.x-Math.sin(plot.angle)*offset,z=plot.z-Math.cos(plot.angle)*offset;
      const clearance=Math.max(plot.w,plot.d)/2+7;
      return Math.abs(x-city.x)<=city.size*.43 && Math.abs(z-city.z)<=city.size*.43 &&
        !insideAirport(x,z,clearance) && !WorldManager.roadOverlap(x,z,plot.w/2+3,plot.d/2+3,plot.angle) &&
        !WorldManager.waterAt(x,z) && !WorldManager.solidAt(x,z,clearance) &&
        !PLACES.some(p=>p.kind!=="airport"&&Math.abs(p.x-x)<33+clearance&&Math.abs(p.z-z)<33+clearance);
    });
  }
  const plots=availableSuryaPlots,pool=cityBuildingPool(city),baseIndex=Math.max(0,pool.indexOf(b));
  let selected=null;
  for(let attempt=0;attempt<plots.length;attempt++){
    const plot=plots[(baseIndex+attempt)%plots.length],frontOffset=(plot.frontSetback-plot.rearSetback)*.5,cx=plot.x-Math.sin(plot.angle)*frontOffset,cz=plot.z-Math.cos(plot.angle)*frontOffset;
    if(allBlds.some(o=>o!==b&&o.group&&o.cityId===city.id&&buildingBoxesOverlap(cx,cz,plot.w,plot.d,plot.angle,o,5)))continue;
    selected=plot;break;
  }
  if(!selected){releaseBuildingGroup(b);b.cx=1e9;b.cz=1e9;b.cityId=city.id;return}
  releaseBuildingGroup(b);createSuryanagarBuilding(b,city,selected);
}
function buildingHitAt(b,x,z,pad=0){
  const dx=x-b.cx,dz=z-b.cz,ca=Math.cos(b.ang||0),sa=Math.sin(b.ang||0),lx=dx*ca-dz*sa,lz=dx*sa+dz*ca,parts=b.parts||[{x:0,z:0,w:b.w||0,d:b.d||0}];
  return parts.some(p=>Math.abs(lx-p.x)<p.w/2+pad&&Math.abs(lz-p.z)<p.d/2+pad);
}
function buildingActiveAt(b,x,z){return b.cityId===(WorldManager.cityAt(x,z)?.id||"")}
function placeBld(b){
  const city=WorldManager.cityAt(P.x,P.z)||WorldManager.cities[0],style=city.buildingStyle,space=city.blockSize;
  if(city.id==="metro"){placeSuryaBld(b,city);return}
  const industrial=style==="industrial"||style==="logistics",suburban=style==="garden"||style==="desert"||style==="mountain",historic=style==="oldtown";
  let cx,cz,tries=0;
  const maxFootprint=space-city.roadWidth-4;
  const w=Math.min(maxFootprint,industrial?23+rnd()*17:historic?12+rnd()*9:suburban?16+rnd()*12:18+rnd()*18);
  const d=Math.min(maxFootprint,industrial?24+rnd()*15:historic?13+rnd()*8:suburban?15+rnd()*13:18+rnd()*17);
  const h=industrial?7+rnd()*13:historic?8+rnd()*15:suburban?5+rnd()*13:style==="luxury"||style==="skyline"?25+rnd()*50:style==="waterfront"?12+rnd()*25:14+rnd()*31;
  const clearance=Math.max(w,d)/2+7;
  do{
    const radius=3+Math.floor(tries/55),kx=Math.floor((P.x-city.x)/space)+Math.floor(rnd()*(radius*2+1)-radius),kz=Math.floor((P.z-city.z)/space)+Math.floor(rnd()*(radius*2+1)-radius);
    cx=city.x+(kx+.5)*space;cz=city.z+(kz+.5)*space;tries++;
    const footprintOnRoad=WorldManager.roadOverlap(cx,cz,w/2+2,d/2+2);
    if(Math.abs(cx-city.x)>city.size*.43||Math.abs(cz-city.z)>city.size*.43||footprintOnRoad){cx=1e9;continue}
  }while(tries<900&&(cx===1e9||insideAirport(cx,cz,clearance)||WorldManager.solidAt(cx,cz,clearance)||PLACES.some(p=>p.kind!=="airport"&&Math.abs(p.x-cx)<33+clearance&&Math.abs(p.z-cz)<33+clearance)||allBlds.some(o=>o!==b&&o.group&&o.cityId===city.id&&buildingBoxesOverlap(cx,cz,w,d,0,o,4))));
  if(cx===1e9){b.cx=cx;b.cz=cz;releaseBuildingGroup(b);return}
  releaseBuildingGroup(b);
  b.cx=cx;b.cz=cz;b.ang=0;b.footprint="rect";b.district="";b.parts=null;b.isSuryaBuilding=false;b.cityId=city.id;
  b.w=w;b.d=d;
  b.group=new THREE.Group();
  const palette=city.colorTheme||BC,color=palette[Math.floor(rnd()*palette.length)],facade=new THREE.Mesh(bGeo(w,h,d),new THREE.MeshLambertMaterial({map:winTex,color}));facade.position.y=h/2;b.group.add(facade);
  const podium=new THREE.Mesh(bGeo(w+1,.8,d+1),bMat(industrial?0x595b58:historic?0x867b6b:0x747b7f));podium.position.y=.4;b.group.add(podium);
  if(industrial){
    const roof=new THREE.Mesh(bGeo(w+2,.6,d+2),roofMat);roof.position.y=h+.3;b.group.add(roof);
    if(style==="industrial"&&rnd()<.42){const stack=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.5,h*.68,8),bMat(0x68645f));stack.position.set(w*.28,h+h*.34,0);b.group.add(stack)}
    for(let z=-d*.25;z<=d*.25;z+=d*.5){const door=new THREE.Mesh(bGeo(w*.21,Math.min(4,h*.55),.16),bMat(0x3e4a4d));door.position.set(w*.16,Math.min(3,h*.25),d/2+.09);door.rotation.y=z?0:0;b.group.add(door)}
  }else if(suburban){
    if(city.country==="India"){const roof=new THREE.Mesh(bGeo(w+.7,.8,d+.7),bMat(historic?0x8f5747:0xb6a27b));roof.position.y=h+.4;b.group.add(roof);for(const x of [-w*.46,w*.46]){const parapet=new THREE.Mesh(bGeo(.38,1.15,d+.4),bMat(0xd8c49e));parapet.position.set(x,h+1,0);b.group.add(parapet)}}
    else{const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.68,Math.max(2,h*.34),4),bMat(historic?0x655348:0x785c4a));roof.position.y=h+h*.16;roof.rotation.y=Math.PI/4;b.group.add(roof)}
    const porch=new THREE.Mesh(bGeo(w*.64,.3,2.4),bMat(0xc6bba7));porch.position.set(0,.55,d/2+1);b.group.add(porch);
    for(const x of [-w*.28,w*.28]){const window=new THREE.Mesh(bGeo(2.5,2,.16),bMat(0x8dc7d1));window.position.set(x,h*.48,d/2+.1);b.group.add(window)}
  }else{
    const levels=h>18?Math.ceil(h/9):0;
    for(let j=0;j<levels;j++){const setback=new THREE.Mesh(bGeo(w*(1-j*.10),.8,d*(1-j*.10)),bMat(j%2?0x666a6d:0x77766f));setback.position.y=h*.30+j*7;b.group.add(setback)}
    const roof=new THREE.Mesh(bGeo(w*.82,.48,d*.82),style==="luxury"?bMat(0xaab7bc):roofMat);roof.position.y=h+.24;b.group.add(roof);
    if(style==="luxury"||style==="waterfront"){for(let x=-1;x<=1;x++)if(x!==0){const fin=new THREE.Mesh(bGeo(.32,h,d+.5),bMat(0xc8d0d2));fin.position.set(x*w*.27,h/2,0);b.group.add(fin)}}
    if(historic){const awning=new THREE.Mesh(bGeo(w*.76,1.1,.8),bMat([0xa95342,0x375e73,0x967449][Math.floor(rnd()*3)]));awning.position.set(0,h*.27,d/2+.35);b.group.add(awning)}
    if(style==="motorsport"){const stripe=new THREE.Mesh(bGeo(.45,h,d+.2),bMat(0xe25339));stripe.position.set(w*.32,h/2,0);b.group.add(stripe)}
  }
  if(city.country==="India"&&!industrial){
    const sunshade=bMat(style==="oldtown"?0xe4b388:0xd5c39d),rail=bMat(0x544b40);
    for(let y=4.2;y<h-1;y+=7.2){const awning=new THREE.Mesh(bGeo(w*.92,.2,.82),sunshade);awning.position.set(0,y,d/2+.34);b.group.add(awning);if(y<h-5&&rnd()<.62){const balcony=new THREE.Mesh(bGeo(w*.7,.22,1.25),bMat(0x958571));balcony.position.set(0,y+1.7,d/2+.64);b.group.add(balcony);const guard=new THREE.Mesh(bGeo(w*.67,.12,.12),rail);guard.position.set(0,y+2.25,d/2+1.21);b.group.add(guard)}}
    const signPanel=new THREE.Mesh(bGeo(Math.max(5,w*.42),.78,.16),bMat([0x1b6249,0xb76043,0xd6a23d][Math.floor(rnd()*3)]));signPanel.position.set(0,2.35,d/2+.17);b.group.add(signPanel);
    if(h>10&&rnd()<.74){const tank=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.2,1.9,10),bMat(0x87918c));tank.position.set(w*.27,h+1.75,d*.2);b.group.add(tank);const lid=new THREE.Mesh(new THREE.CylinderGeometry(1.06,1.06,.16,10),bMat(0x5b6864));lid.position.set(w*.27,h+2.78,d*.2);b.group.add(lid)}
    if(style==="oldtown"&&rnd()<.55){const jharokha=new THREE.Mesh(new THREE.SphereGeometry(2.1,12,8,0,Math.PI*2,0,Math.PI*.54),bMat(0xe9c29d));jharokha.scale.set(1.5,.7,.45);jharokha.position.set(0,h*.58,d/2+.3);b.group.add(jharokha)}
  }
  b.group.position.set(cx,0,cz);sc.add(b.group);
}
for(let i=0;i<BN;i++){const b={cx:1e9,cz:1e9,group:null};blds.push(b);allBlds.push(b)}
for(let i=0;i<SBN;i++){const b={cx:1e9,cz:1e9,group:null,isSuryaOnly:true};suryaBlds.push(b);allBlds.push(b)}
let buildingCityId="",buildingQueue=[],buildingQueueIndex=0,worldLoad=null;
function releaseBuildingGroup(b){
  if(!b.group)return;
  b.group.traverse(mesh=>{
    if(!mesh.isMesh)return;
    if(mesh.isInstancedMesh)mesh.dispose();
    if(mesh.geometry&&!sharedBuildingGeometry.has(mesh.geometry))mesh.geometry.dispose();
    // All Suryanagar materials and the regional roof material are shared.
    if(!b.isSuryaBuilding&&mesh.material!==roofMat)mesh.material.dispose();
  });
  sc.remove(b.group);b.group=null;
}

function makeAutoRickshaw(){
  const g=new THREE.Group(),green=lam(0x2b7651),yellow=lam(0xf0bd38),dark=lam(0x202523),glass=new THREE.MeshLambertMaterial({color:0x314b52,transparent:true,opacity:.78}),metal=lam(0xb5b0a0),lamp=lam(0xffe2a0),red=lam(0xd84c3f);
  const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  box(1.45,.42,1.9,green,0,.63,.05);box(1.31,.35,.44,yellow,0,.71,-.78);box(1.48,.16,.55,dark,0,1.02,.54);box(1.35,.12,1.45,yellow,0,1.57,.02);
  box(.94,.53,.07,glass,0,1.18,-.66);for(const side of [-1,1]){box(.08,.58,.09,dark,side*.57,1.2,-.68);box(.08,.5,.09,dark,side*.57,1.2,.36);box(.08,.08,1.02,dark,side*.57,1.48,-.12);box(.52,.56,.055,glass,side*.31,1.2,.37);box(.43,.3,.34,green,side*.72,.61,.02);box(.4,.12,.17,metal,side*.76,.72,-.7);box(.2,.17,.12,lamp,side*.48,.87,-.83);box(.22,.1,.12,red,side*.47,.59,.97)}
  box(.65,.24,.32,dark,0,.96,.57);box(.5,.28,.14,metal,0,1.73,.02);box(.52,.22,.12,green,0,1.71,.02);
  const wheels=[];function wheel(x,z,front){const steer=new THREE.Group();steer.position.set(x,.34,z);g.add(steer);const spin=new THREE.Group();steer.add(spin);const tire=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.18,14),dark);tire.rotation.z=Math.PI/2;spin.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.2,12),metal);hub.rotation.z=Math.PI/2;spin.add(hub);wheels.push({steering:steer,spin,front,radius:.34})}
  wheel(0,-.78,true);wheel(-.61,.66,false);wheel(.61,.66,false);g.userData.wheels=wheels;g.userData.rickshaw=true;g.userData.collisionHalfLength=1.12;g.userData.collisionHalfWidth=.78;g.userData.trafficLength=2.24;g.userData.trafficWidth=1.56;return g;
}
function makeMumbaiTaxi(){
  const g=mk(0x222725,{traffic:true}),yellow=lam(0xe9b931),black=lam(0x181b19),sign=new THREE.Mesh(new THREE.BoxGeometry(.72,.22,.38),yellow);sign.position.set(0,1.63,0);g.add(sign);const badge=new THREE.Mesh(new THREE.BoxGeometry(.46,.13,.12),black);badge.position.set(0,1.64,0);g.add(badge);
  for(const side of [-1,1]){const stripe=new THREE.Mesh(new THREE.BoxGeometry(.055,.24,1.38),yellow);stripe.position.set(side*1.015,.82,.08);g.add(stripe)}
  return g;
}
function makeScooter(){
  const g=new THREE.Group(),paint=lam([0x34785c,0x265978,0xc45b39,0xc5a43b][Math.floor(rnd()*4)]),dark=lam(0x222628),rubber=lam(0x17191a),metal=lam(0xb8b7ad),lamp=lam(0xffe7a4),glass=new THREE.MeshLambertMaterial({color:0x293a3e,transparent:true,opacity:.78});
  const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  box(.58,.48,1.28,paint,0,.72,.02);box(.7,.68,.18,paint,0,.92,-.53);box(.58,.11,.82,dark,0,1.01,.18);box(.26,.13,.44,metal,0,1.08,-.57);box(.43,.08,.48,glass,0,1.13,-.59);box(.73,.1,.12,dark,0,1.44,-.86);
  for(const side of [-1,1]){box(.07,.07,.42,dark,side*.34,1.43,-.85);const mirror=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),metal);mirror.position.set(side*.42,1.55,-.83);g.add(mirror);box(.12,.1,.1,lamp,side*.25,.93,-.65)}
  const wheels=[];function wheel(x,z,front){const steer=new THREE.Group();steer.position.set(x,.35,z);g.add(steer);const spin=new THREE.Group();steer.add(spin);const tire=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.14,14),rubber);tire.rotation.z=Math.PI/2;spin.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.16,12),metal);hub.rotation.z=Math.PI/2;spin.add(hub);wheels.push({steering:steer,spin,front,radius:.34})}
  wheel(0,-.82,true);wheel(0,.79,false);
  const rider=new THREE.Group(),shirt=lam([0xe5ddd0,0x315a72,0x9c5437,0x586b43][Math.floor(rnd()*4)]),skin=lam(0x946247),helmet=lam(0xd7bd45),trouser=lam(0x343638);
  const part=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);rider.add(o);return o};
  part(new THREE.CylinderGeometry(.22,.29,.57,9),shirt,0,1.38,.12,-.17);part(new THREE.SphereGeometry(.16,12,9),skin,0,1.77,-.02);part(new THREE.SphereGeometry(.19,12,8),helmet,0,1.85,-.02);part(new THREE.BoxGeometry(.24,.07,.08),dark,0,1.84,-.19);
  const limb=(a,b,r,m)=>{const d=new THREE.Vector3().subVectors(b,a),o=new THREE.Mesh(new THREE.CylinderGeometry(r*.82,r,d.length(),8),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());rider.add(o)};
  for(const side of [-1,1]){limb(new THREE.Vector3(side*.2,1.55,.02),new THREE.Vector3(side*.25,1.38,-.72),.075,shirt);limb(new THREE.Vector3(side*.25,1.38,-.72),new THREE.Vector3(side*.25,1.4,-.91),.06,skin);limb(new THREE.Vector3(side*.13,1.15,.28),new THREE.Vector3(side*.24,.68,.55),.105,trouser);limb(new THREE.Vector3(side*.24,.68,.55),new THREE.Vector3(side*.22,.43,.8),.09,trouser);part(new THREE.BoxGeometry(.2,.1,.3),dark,side*.22,.4,.84)}
  g.add(rider);g.userData.wheels=wheels;g.userData.trafficKind="scooter";g.userData.collisionHalfLength=1.16;g.userData.collisionHalfWidth=.48;g.userData.trafficLength=2.32;g.userData.trafficWidth=.96;g.userData.trafficSpeed=[11,18];return g;
}
function makeCityBus(){
  const g=new THREE.Group(),cream=lam(0xe4d6b7),red=lam(0xb64436),dark=lam(0x252a2c),glass=lam(0x34494e),rubber=lam(0x17191a),metal=lam(0xaeb0a8),lamp=lam(0xffe7a4);
  const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
  box(2.58,2.18,8.3,cream,0,1.75,.08);box(2.63,.42,8.36,red,0,.72,.08);box(2.62,.18,8.35,red,0,2.9,.08);box(2.24,.94,.09,glass,0,2.05,-4.12);box(2.28,.44,.12,dark,0,2.63,-4.18);box(2.26,.18,.16,metal,0,.89,-4.23);
  for(const side of [-1,1]){
    box(.08,1.12,5.82,red,side*1.3,2.02,.05);
    for(let i=0;i<5;i++)box(.06,.74,.82,glass,side*1.347,2.08,-2.75+i*1.18);
    box(.06,1.35,.73,glass,side*1.35,1.94,3.25);
    for(const z of [-3.35,3.7])box(.1,.2,.36,z<0?lamp:red,side*1.34,1.12,z);
  }
  const wheels=[];for(const side of [-1,1])for(const z of [-2.7,2.85]){const steer=new THREE.Group();steer.position.set(side*1.22,.5,z);g.add(steer);const spin=new THREE.Group();steer.add(spin);const tire=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.25,14),rubber);tire.rotation.z=Math.PI/2;spin.add(tire);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.27,12),metal);hub.rotation.z=Math.PI/2;spin.add(hub);wheels.push({steering:steer,spin,front:z<0,radius:.5})}
  const route=document.createElement("canvas");route.width=512;route.height=96;const ctx=route.getContext("2d");ctx.fillStyle="#164d3c";ctx.fillRect(0,0,512,96);ctx.strokeStyle="#f0e6cc";ctx.lineWidth=6;ctx.strokeRect(4,4,504,88);ctx.fillStyle="#fff5dc";ctx.font="bold 42px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("SURYANAGAR CITY BUS",256,49);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.72,.32),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(route),side:THREE.DoubleSide}));sign.position.set(0,2.62,-4.21);g.add(sign);
  g.userData.wheels=wheels;g.userData.trafficKind="bus";g.userData.collisionHalfLength=4.28;g.userData.collisionHalfWidth=1.36;g.userData.trafficLength=8.56;g.userData.trafficWidth=2.72;g.userData.trafficSpeed=[6,10];return g;
}
/* ---------- traffic: left-hand flow, with Mumbai taxis and auto-rickshaws ---------- */
const TN=14,T=[],TC=[0xf0bf3b,0xe9e7dc,0x286a4e,0xd65b46,0x91a4a8,0x272c30],trafficContactPairs=new Map();let trafficClock=0;
for(let i=0;i<TN;i++){const variety=i%7,m=variety===0?makeAutoRickshaw():variety===1?makeMumbaiTaxi():variety===2?makeScooter():variety===3?makeCityBus():mk(TC[i%TC.length],{traffic:true});m.visible=false;sc.add(m);T.push({id:i,m,x:0,z:0,ang:0,v:0,nm:0,active:false,retry:0,aiState:"DRIVING",waitingPairs:new Set(),recoveryPair:null,trafficRoute:null})}
function placeT(t){
  let lane=null;
  for(let tries=0;tries<72;tries++){
    const candidate=WorldManager.trafficLaneNear(P.x,P.z);if(!candidate||!onRoad(candidate.x,candidate.z))continue;
    if(Math.hypot(candidate.x-P.x,candidate.z-P.z)<34||trafficInParking(candidate.x,candidate.z)||airportTerminalAt(candidate.x,candidate.z,3)||solidBuildingAt(candidate.x,candidate.z))continue;
    const candidateBody=vehicleBody(t.m,candidate.x,candidate.z,candidate.ang);if(!trafficPoseOnRoad(candidateBody))continue;
    if(T.some(o=>{if(o===t||!o.active)return false;const otherBody=vehicleBody(o.m,o.x,o.z,o.ang);return VehicleCollision.boxIntersects({...candidateBody,halfLength:candidateBody.halfLength+.65,halfWidth:candidateBody.halfWidth+.45},{...otherBody,halfLength:otherBody.halfLength+.65,halfWidth:otherBody.halfWidth+.45})}))continue;
    lane=candidate;break;
  }
  if(!lane){t.active=false;t.m.visible=false;t.retry=1.25;t.v=0;t.trafficRoute=null;return false}
  t.x=lane.x;t.z=lane.z;t.ang=lane.ang;t.trafficRoute=lane.route||null;const range=t.m.userData.trafficSpeed||[9,17];t.cruiseV=range[0]+rnd()*(range[1]-range[0])+(t.m.userData.trafficKind==="bus"?0:level*.35);t.v=t.cruiseV;t.nm=0;t.active=true;t.retry=0;t.m.visible=state==="play"||state==="paused";return true;
}

/* ---------- player ---------- */
const P={x:0,z:0,y:0,garageFloor:0,ramp:null,ang:0,v:0,car:null,onFoot:false,parked:null,footYaw:0,footPitch:.2,walkPhase:0},K={l:0,r:0,g:0,b:0};
function makePlayerAvatar(look={}){
  const root=new THREE.Group(),skin=new THREE.MeshLambertMaterial({color:look.skin||0x9b6244}),hair=new THREE.MeshLambertMaterial({color:look.hair||0x1e201e}),shirt=new THREE.MeshLambertMaterial({color:look.shirt||0x2c7f78}),trouser=new THREE.MeshLambertMaterial({color:look.trouser||0x303d50}),shoe=new THREE.MeshLambertMaterial({color:0x242629}),saffron=new THREE.MeshLambertMaterial({color:look.sash||0xe78638}),eye=new THREE.MeshLambertMaterial({color:0x1b1d20});
  const part=(geo,mat,x,y,z,rx=0,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);root.add(m);return m};
  part(new THREE.CylinderGeometry(.23,.3,.68,10),shirt,0,1.13,0);part(new THREE.CylinderGeometry(.085,.09,.15,8),skin,0,1.54,0);
  part(new THREE.SphereGeometry(.17,14,12),skin,0,1.73,-.015);const cap=part(new THREE.SphereGeometry(.176,12,8,0,Math.PI*2,0,Math.PI*.57),hair,0,1.79,.004);cap.scale.set(1.02,.92,1.05);
  for(const side of [-1,1])part(new THREE.SphereGeometry(.022,8,6),eye,side*.061,1.75,-.157);
  const legs=[-1,1].map(side=>{const pivot=new THREE.Group();pivot.position.set(side*.135,.76,0);root.add(pivot);const thigh=new THREE.Mesh(new THREE.CylinderGeometry(.115,.105,.38,9),trouser);thigh.position.y=-.19;pivot.add(thigh);const calf=new THREE.Mesh(new THREE.CylinderGeometry(.09,.105,.34,9),trouser);calf.position.y=-.52;pivot.add(calf);const foot=new THREE.Mesh(new THREE.BoxGeometry(.19,.12,.34),shoe);foot.position.set(0,-.68,-.055);pivot.add(foot);return pivot});
  const arms=[-1,1].map(side=>{const pivot=new THREE.Group();pivot.position.set(side*.285,1.37,0);root.add(pivot);const upper=new THREE.Mesh(new THREE.CylinderGeometry(.085,.105,.39,9),shirt);upper.position.y=-.19;upper.rotation.z=side*.12;pivot.add(upper);const forearm=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,.31,9),skin);forearm.position.set(side*.035,-.49,-.005);forearm.rotation.z=side*.1;pivot.add(forearm);const hand=new THREE.Mesh(new THREE.SphereGeometry(.075,9,7),skin);hand.position.set(side*.065,-.65,-.005);pivot.add(hand);return pivot});
  part(new THREE.BoxGeometry(.4,.43,.14),hair,0,1.14,.205);const sash=part(new THREE.BoxGeometry(.11,.57,.035),saffron,.095,1.15,-.225,0,0,-.42);sash.material.side=THREE.DoubleSide;
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.72),new THREE.MeshBasicMaterial({map:shadowTexture,transparent:true,opacity:.48,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.012;root.add(shadow);
  return{group:root,legs,arms};
}
const playerAvatar=makeAarav(THREE);sc.add(playerAvatar.group);
const reviewParams=new URLSearchParams(location.search),reviewView=reviewParams.get("view"),reviewCar=reviewParams.has("car")?Number(reviewParams.get("car")):null;
let mode="free",garageSection="garage",state="menu",sel=0,level=1,distTotal=0,lvStart=0,run=0,cd=0,toastT=0,last=0,orbit=({front45:-Math.PI*.75,front:Math.PI,side:-Math.PI/2,rear:0,rear45:-Math.PI/4}[reviewView]??-Math.PI*.72),orbitPitch=reviewView==="top"?1.48:.22,orbitAuto=!reviewView&&!matchMedia("(prefers-reduced-motion: reduce)").matches,curTurn=0,AC,osc,gn,engineFilter;
const driveViews=["Chase","Wide","Bumper"];
if(!driveViews.includes(S.driveView))S.driveView=driveViews[0];
let careerLevel=S.unlockedRace,race={active:false,countdown:0,timing:null,rank:1,rivals:[],obstacles:[],obstacleCooldown:0,wet:false};
let garageReturn=false,dragX=null,dragY=null,returnMode="career",returnCar=0,garageMessage="",driveCamOrbit=0,lookDrag=null;
let mapDrawTimer=0;
S.soundEnabled=S.soundEnabled!==false;S.volume=Number.isFinite(S.volume)?clamp(S.volume,0,1):.35;
let roadbook=null, selectedRoute=null, regionalMap=false, routeTab="tour";
let routeMarker=null;
function localParking(x,z){const a=PLACES.find(p=>p.kind==="airport");return{x:x-a.x-PARKING.x,z:z-a.z-PARKING.z}}
function inParking(x,z){const q=localParking(x,z);return Math.abs(q.x)<PARKING.halfW-2.5&&Math.abs(q.z)<PARKING.halfD-2.5}
function trafficInParking(x,z){const q=localParking(x,z);return Math.abs(q.x)<PARKING.halfW+3&&Math.abs(q.z)<PARKING.halfD+3}
function airportTerminalAt(x,z,pad=0){
  const a=PLACES.find(p=>p.kind==="airport"),lx=x-a.x,lz=z-a.z;
  const blocks=[[-101,60,101,104],[-147,73,-107,99],[-103,4,-85,58],[-9,4,9,58],[85,4,103,58],[168,60,186,78],[177,-43,251,9]];
  return blocks.some(([x1,z1,x2,z2])=>lx>x1-pad&&lx<x2+pad&&lz>z1-pad&&lz<z2+pad);
}
function parkingColumnAt(x,z){
  const q=localParking(x,z);
  for(let cx=-46;cx<=46;cx+=23)for(const cz of [-36,36])if((cz<0||Math.abs(cx)>14)&&Math.abs(q.x-cx)<2.6&&Math.abs(q.z-cz)<2.6)return true;
  return false;
}
function landmarkWallAt(x,z){
  if(WorldManager.solidAt(x,z,2.8)||WorldManager.waterAt(x,z))return true;
  for(const p of PLACES){
    if(p.kind==="airport"||p.kind==="park")continue;
    let w=20,d=16;
    if(p.kind==="station"){w=30;d=20}
    else if(p.kind==="cafe"||p.kind==="pub"){w=14;d=13}
    else if(p.kind==="hotel"){w=16;d=16}
    else if(p.kind==="mall"||p.kind==="cinema"||p.kind==="market"){w=26;d=19}
    else if(p.kind==="arena"){w=24;d=24}
    else if(p.kind==="harbor"){w=28;d=13}
    else if(p.kind==="fire"){w=22;d=24}
    if(Math.abs(x-p.x)<w/2+2.8&&Math.abs(z-p.z)<d/2+2.8)return true;
  }
  return false;
}
function solidBuildingAt(x,z){
  if(parkingColumnAt(x,z)||airportTerminalAt(x,z,2.8)||landmarkWallAt(x,z))return true;
  return allBlds.some(b=>b.group&&buildingActiveAt(b,x,z)&&buildingHitAt(b,x,z,2.8));
}
function vehicleWorldHit(from,to){
  let first=WorldManager.vehicleSolidSweep(from,to);
  const testBox=(x,z,halfWidth,halfLength,angle=0)=>{
    if(!nearVehicleSweep(from,to,x,z,Math.hypot(halfWidth,halfLength)))return;
    const staticBox={x,z,angle,halfWidth,halfLength};
    const hit=VehicleCollision.sweptBoxes(from,to,staticBox,staticBox);
    if(hit!==null&&(first===null||hit<first))first=hit;
  };
  const airport=PLACES.find(p=>p.kind==="airport");
  if(airport){
    const blocks=[[-101,60,101,104],[-147,73,-107,99],[-103,4,-85,58],[-9,4,9,58],[85,4,103,58],[168,60,186,78],[177,-43,251,9]];
    for(const [x1,z1,x2,z2] of blocks)testBox(airport.x+(x1+x2)/2,airport.z+(z1+z2)/2,(x2-x1)/2,(z2-z1)/2);
    const centers=[];
    for(let cx=-46;cx<=46;cx+=23)for(const cz of [-36,36])if(cz<0||Math.abs(cx)>14)centers.push({x:airport.x+PARKING.x+cx,z:airport.z+PARKING.z+cz});
    for(const c of centers)testBox(c.x,c.z,2.6,2.6);
  }
  const placeSize={station:[30,20],cafe:[14,13],pub:[14,13],hotel:[16,16],mall:[26,19],cinema:[26,19],market:[26,19],arena:[24,24],harbor:[28,13],hospital:[20,16],police:[20,16],fire:[20,16]};
  for(const place of PLACES){
    if(place.kind==="airport"||place.kind==="park")continue;
    const [w,d]=placeSize[place.kind]||[20,16];testBox(place.x,place.z,w/2,d/2);
    if(place.kind==="fire")testBox(place.x,place.z+11,4,4);
    if(place.kind==="police")testBox(place.x,place.z+8.3,2.5,.2);
  }
  const collisionCity=WorldManager.cityAt(from.x,from.z)?.id||"";
  for(const b of allBlds)if(b.group&&b.group.visible&&b.cityId===collisionCity&&Number.isFinite(b.w)&&Number.isFinite(b.d)){
    const ca=Math.cos(b.ang||0),sa=Math.sin(b.ang||0),parts=b.parts||[{x:0,z:0,w:b.w,d:b.d}];
    for(const p of parts)testBox(b.cx+p.x*ca+p.z*sa,b.cz-p.x*sa+p.z*ca,p.w/2+.45,p.d/2+.45,Math.PI-(b.ang||0));
  }
  return first;
}
function parkedVehicleAt(x,z){
  if(!P.onFoot||!P.parked)return false;
  const dx=x-P.parked.x,dz=z-P.parked.z,a=P.parked.ang,lx=Math.cos(a)*dx+Math.sin(a)*dz,lz=-Math.sin(a)*dx+Math.cos(a)*dz;
  return Math.abs(lx)<1.42&&Math.abs(lz)<2.45;
}
function solidFootAt(x,z,ignorePerson=null){
  if(WorldManager.solidAt(x,z,.42)||WorldManager.waterAt(x,z)||airportTerminalAt(x,z,.42)||parkingColumnAt(x,z)||parkedVehicleAt(x,z))return true;
  if(PLACES.some(p=>p.kind!=="park"&&Math.abs(x-p.x)<({airport:280,station:16,cafe:8,pub:8,hospital:13,police:13,fire:12,civic:13,hotel:12,school:13,mall:15,market:15,cinema:15,arena:14,harbor:16}[p.kind]||12)+.42&&Math.abs(z-p.z)<({airport:210,station:11,cafe:7,pub:7,hospital:10,police:10,fire:12,civic:10,hotel:11,school:11,mall:10,market:10,cinema:10,arena:14,harbor:8}[p.kind]||10)+.42))return true;
  if(allBlds.some(b=>b.group&&buildingActiveAt(b,x,z)&&buildingHitAt(b,x,z,.42)))return true;
  if(pedestrians.some(person=>person!==ignorePerson&&person.active&&Math.hypot(x-person.x,z-person.z)<.82))return true;
  return T.some(t=>t.active&&Math.hypot(x-t.x,z-t.z)<1.65);
}
let boarding=null,garageDoor=false,garageDoorAngle=0;
function doorLanding(car){
  return {x:car.x+2.1*Math.cos(car.ang),z:car.z+2.1*Math.sin(car.ang)};
}
function nearBoardingDoor(car){
  const spot=doorLanding(car);return Math.hypot(P.x-spot.x,P.z-spot.z)<1.25;
}
function animateBoarding(dt){
  const b=boarding, car=b.car;
  b.time=Math.min(2.8,b.time+dt);
  const phase=b.enter?2.8-b.time:b.time;
  const ease=(a,b)=>{const t=clamp((phase-a)/(b-a),0,1);return t*t*(3-2*t)};
  const open=ease(.05,.80)*(1-ease(2.05,2.75)),travel=ease(.72,2.02);
  const a=car.ang,dx=b.spot.x-car.x,dz=b.spot.z-car.z;
  const actor=playerAvatar.group;
  actor.position.set(car.x+dx*travel,car.y-.75*(1-travel)+.18*Math.sin(travel*Math.PI),car.z+dz*travel);
  if(sel===1){
    const seated=1-travel;
    actor.position.x+=seated*(.43*Math.cos(a)+.2*Math.sin(a));
    actor.position.z+=seated*(.43*Math.sin(a)-.2*Math.cos(a));
    actor.position.y+=.80*seated;
  }
  actor.rotation.set(-.28*(1-travel),-a-travel*Math.PI*.45,0);
  playerAvatar.legs.forEach((leg,i)=>leg.rotation.x=-1.1*(1-travel)+(i?1:-1)*.54*Math.sin(2*Math.PI*travel));
  playerAvatar.arms[1].rotation.x=-1.6*(ease(0,.22)-ease(.85,1.2)+ease(1.92,2.14)-ease(2.55,2.8));
  P.car.userData.visual.userData.setDoor(open);
  cam.position.set(car.x+4.5*Math.cos(a)+2.5*Math.sin(a),car.y+2.15,car.z+4.5*Math.sin(a)-2.5*Math.cos(a));cam.lookAt(car.x,car.y+.85,car.z);cam.fov=54;cam.updateProjectionMatrix();
  if(b.time<2.8)return;
  P.onFoot=!b.enter;P.parked=b.enter?null:car;P.x=b.enter?car.x:b.spot.x;P.z=b.enter?car.z:b.spot.z;P.ang=a;P.footYaw=a;P.footPitch=.2;
  actor.rotation.x=0;playerAvatar.legs.concat(playerAvatar.arms).forEach(l=>l.rotation.x=0);
  boarding=null;clearDriveInput();updateInteractionUI();
}
function startBoarding(car,spot,enter){
  boarding={car,spot,enter,time:0};P.v=0;clearDriveInput();silenceEngine();
  $("interactButton").disabled=true;$("worldHint").textContent=(enter?"Entering ":"Exiting ")+CARS[sel].n;
}
$("inspectDoor").onclick=()=>{garageDoor=!garageDoor;$("inspectDoor").textContent=garageDoor?"Close canopy":"Open canopy";$("inspectDoor").setAttribute("aria-pressed",String(garageDoor))};
function tryInteract(){
  if(boarding)return;
  if(state!=="play"||mode==="career"||!$("mapOv").classList.contains("hide"))return;
  if(P.onFoot){
    if(!P.parked)return;
    const car=P.parked;if(Math.hypot(P.x-car.x,P.z-car.z)>5.2){toast("Your car is "+Math.round(Math.hypot(P.x-car.x,P.z-car.z))+" m away");return}
    if(sel===0||sel===1){
      if(!nearBoardingDoor(car)){toast("Walk to the right-side entry");return}
      startBoarding(car,{x:P.x,z:P.z},true);return;
    }
    clearDriveInput();P.x=car.x;P.z=car.z;P.y=car.y;P.ang=car.ang;P.v=0;P.garageFloor=car.garageFloor;P.ramp=car.ramp;curTurn=car.turn||0;P.parked=null;P.onFoot=false;toast("Back in the car");return;
  }
  if(P.garageFloor>0){toast("Return to street level before getting out");return}
  if(Math.abs(P.v)>1.2||P.ramp){toast("Stop safely before getting out");return}
  const car={x:P.x,z:P.z,y:P.y,ang:P.ang,garageFloor:P.garageFloor,ramp:P.ramp,turn:curTurn},rightX=Math.cos(car.ang),rightZ=Math.sin(car.ang),forwardX=Math.sin(car.ang),forwardZ=-Math.cos(car.ang);
  if(sel===0||sel===1){
    const spot=doorLanding(car);
    if(solidFootAt(spot.x,spot.z)){toast("The right side is blocked");return}
    startBoarding(car,spot,false);return;
  }
  const candidates=[[rightX, rightZ,2.35],[-rightX,-rightZ,2.35],[forwardX,forwardZ,3.15],[-forwardX,-forwardZ,3.15]];
  const exit=candidates.map(([x,z,d])=>({x:car.x+x*d,z:car.z+z*d})).find(p=>!solidFootAt(p.x,p.z));
  if(!exit){toast("No clear space to exit here");return}
  clearDriveInput();P.parked=car;P.onFoot=true;P.x=exit.x;P.z=exit.z;P.y=car.y;P.v=0;P.footYaw=car.ang;P.footPitch=.2;toast("WALK MODE  |  E to return to your car");
}
function updateInteractionUI(){
  const hint=$("worldHint"),button=$("interactButton"),runButton=$("runButton");if(!hint||!button||!runButton)return;
  let hintText,buttonText,disabled;
  if(P.onFoot){const distance=P.parked?Math.hypot(P.x-P.parked.x,P.z-P.parked.z):0,near=(sel===0||sel===1)&&P.parked?nearBoardingDoor(P.parked):distance<=5.2;hintText=near?"WASD walk  |  Shift / JOG  |  Visit nearby landmarks  |  E enter car  |  Drag to look":"WASD walk  |  Shift / JOG  |  Find car: "+Math.round(distance)+" m  |  Explore nearby landmarks  |  Drag to look";buttonText=near?"ENTER CAR":(sel===0||sel===1)?"RIGHT-SIDE ENTRY":"FIND CAR";disabled=!near}
  else{hintText="WASD to drive  |  E to exit at street level when stopped  |  Keep left  |  Drag to look";buttonText="EXIT CAR";disabled=Math.abs(P.v)>1.2||!!P.ramp||P.garageFloor>0}
  const backPad=$("padR").querySelector('[data-k="b"]'),forwardPad=$("padR").querySelector('[data-k="g"]'),backLabel=P.onFoot?"Back":"Brake",forwardLabel=P.onFoot?"Walk":"Gas";
  if(backPad.textContent!==backLabel)backPad.textContent=backLabel;if(forwardPad.textContent!==forwardLabel)forwardPad.textContent=forwardLabel;
  if(hint.textContent!==hintText)hint.textContent=hintText;if(button.textContent!==buttonText)button.textContent=buttonText;button.disabled=disabled;button.setAttribute("aria-label",buttonText.toLowerCase());runButton.classList.toggle("hide",!P.onFoot);
}
const pedestrians=[];
const crowdClothes=[0x2d7f78,0xb9573f,0x355b87,0x9b713c,0x76558e,0x3f7851,0xd0a13c,0x9a5360,0x547f91,0x76784e];
for(let i=0;i<10;i++){const look={shirt:crowdClothes[i],trouser:i%3===0?0x433a34:0x303d50,skin:[0x925c40,0xa86f4d,0x754a35,0xb17a55][i%4],sash:crowdClothes[(i+3)%crowdClothes.length]},figure=makePlayerAvatar(look);figure.group.visible=false;sc.add(figure.group);pedestrians.push({...figure,active:false,x:0,z:0,axis:"z",dir:1,speed:1,city:"",min:0,max:0,phase:0})}
function placePedestrian(person,city){
  person.active=false;person.group.visible=false;const space=city.blockSize,offset=city.roadWidth*.5+2.2;
  if(city.layout){
    for(let tries=0;tries<40;tries++){
      const lane=WorldManager.pedestrianLaneNear(P.x,P.z);if(!lane||Math.hypot(lane.x-P.x,lane.z-P.z)<18||solidFootAt(lane.x,lane.z,person))continue;
      person.x=lane.x;person.z=lane.z;person.min=lane.min;person.max=lane.max;person.axis=lane.axis;person.dir=rnd()<.5?-1:1;person.speed=.72+rnd()*.58;person.city=city.id;person.phase=rnd()*Math.PI*2;person.active=true;return true;
    }
    return false;
  }
  for(let tries=0;tries<32;tries++){
    const kx=Math.round((P.x-city.x)/space)+Math.floor(rnd()*5)-2,kz=Math.round((P.z-city.z)/space)+Math.floor(rnd()*5)-2,side=rnd()<.5?-1:1,axis=rnd()<.5?"x":"z";
    if(axis==="z"){const mid=city.z+(kz+(rnd()<.5?-.5:.5))*space;person.x=city.x+kx*space+side*offset;person.z=mid+(rnd()-.5)*space*.48;person.min=mid-space*.36;person.max=mid+space*.36}
    else{const mid=city.x+(kx+(rnd()<.5?-.5:.5))*space;person.z=city.z+kz*space+side*offset;person.x=mid+(rnd()-.5)*space*.48;person.min=mid-space*.36;person.max=mid+space*.36}
    if(Math.hypot(person.x-P.x,person.z-P.z)<18||solidFootAt(person.x,person.z,person))continue;
    person.axis=axis;person.dir=rnd()<.5?-1:1;person.speed=.72+rnd()*.58;person.city=city.id;person.phase=rnd()*Math.PI*2;person.active=true;return true;
  }
  return false;
}
function updatePedestrians(dt,city){
  let placementBudget=2;
  for(const person of pedestrians){
    if(!city){person.active=false;person.group.visible=false;continue}
    if(!person.active||person.city!==city.id||Math.hypot(person.x-P.x,person.z-P.z)>155){
      if(placementBudget<=0){person.active=false;person.group.visible=false;continue}
      placementBudget--;placePedestrian(person,city);
    }
    if(!person.active)continue;
    const amount=person.dir*person.speed*dt,nx=person.x+(person.axis==="x"?amount:0),nz=person.z+(person.axis==="z"?amount:0);
    const along=person.axis==="x"?nx:nz;if(along<person.min||along>person.max||solidFootAt(nx,nz,person)){person.dir*=-1}
    else{person.x=nx;person.z=nz;person.phase+=amount*2.1}
    const ang=person.axis==="x"?(person.dir>0?Math.PI/2:-Math.PI/2):(person.dir>0?Math.PI:0),swing=Math.sin(person.phase)*.28;person.group.position.set(person.x,0,person.z);person.group.rotation.y=-ang;person.legs[0].rotation.x=swing;person.legs[1].rotation.x=-swing;person.arms[0].rotation.x=-swing*.6;person.arms[1].rotation.x=swing*.6;
  }
}
function streamCityBuildings(city,budget=4){
  if(!city)return;
  if(buildingCityId!==city.id){buildingCityId=city.id;buildingQueue=cityBuildingPool(city);buildingQueueIndex=0}
  let built=0;
  while(buildingQueueIndex<buildingQueue.length&&built<budget){placeBld(buildingQueue[buildingQueueIndex++]);built++}
  if(buildingQueueIndex>=buildingQueue.length){buildingQueue=[];buildingQueueIndex=0}
}
function updateTrafficFollowing(t,dt){
  const forwardX=Math.sin(t.ang),forwardZ=-Math.cos(t.ang),sideX=Math.cos(t.ang),sideZ=Math.sin(t.ang);
  let target=t.cruiseV??t.v;
  for(const other of T){
    if(other===t||!other.active||Math.cos(t.ang-other.ang)<.75)continue;
    const dx=other.x-t.x,dz=other.z-t.z,gap=dx*forwardX+dz*forwardZ,lateral=Math.abs(dx*sideX+dz*sideZ);
    const width=(t.m.userData.trafficWidth||2.4)/2+(other.m.userData.trafficWidth||2.4)/2+1.5;
    if(gap<=0||lateral>width)continue;
    const clearance=((t.m.userData.trafficLength||4.4)+(other.m.userData.trafficLength||4.4))/2+2.5;
    target=Math.min(target,other.v+Math.max(0,gap-clearance)*.72);
  }
  t.v+=clamp(target-t.v,-18*dt,6*dt);
}
function updateParkingDrive(oldX,oldZ,nextX,nextZ,dx){
  const airport=PLACES.find(p=>p.kind==="airport"),old=localParking(oldX,oldZ),q=localParking(nextX,nextZ),insideOld=inParking(oldX,oldZ),insideNew=inParking(nextX,nextZ),gate=Math.abs(q.x)<PARKING.rampWidth+2;
  const run=PARKING.rampRun/2,near=(z,center)=>Math.abs(z-center)<PARKING.rampWidth/2+1;
  const nearLane=center=>near(q.z,center)||near(old.z,center);
  const enter= !insideOld&&insideNew&&old.z>=PARKING.halfD-2.5&&gate;
  const exit=insideOld&&!insideNew&&P.garageFloor===0&&!P.ramp&&q.z>=PARKING.halfD-2.5&&gate;
  if((!insideOld&&insideNew&&!enter)||(insideOld&&!insideNew&&!exit))return{ok:false,x:oldX,z:oldZ};
  if(!insideNew){P.garageFloor=0;P.ramp=null;P.y=0;return{ok:true,x:nextX,z:nextZ};}
  if(enter){P.garageFloor=0;P.ramp=null;}
  let ramp=P.ramp;
  if(!ramp){
    // Check the previous position too: a fast frame can cross the ramp lip
    // and leave the new position just outside its narrow activation window.
    if(P.garageFloor===0&&nearLane(24)&&(old.x<=-run+5||q.x<=-run+5)&&dx>0)ramp={id:"a",from:0,to:1};
    else if(P.garageFloor===1&&nearLane(24)&&(old.x>=run-5||q.x>=run-5)&&dx<0)ramp={id:"a",from:1,to:0};
    else if(P.garageFloor===1&&nearLane(9)&&(old.x>=run-5||q.x>=run-5)&&dx<0)ramp={id:"b",from:1,to:2};
    else if(P.garageFloor===2&&nearLane(9)&&(old.x<=-run+5||q.x<=-run+5)&&dx>0)ramp={id:"b",from:2,to:1};
  }
  if(ramp){
    const lane=ramp.id==="a"?24:9,clampedZ=Math.max(-PARKING.rampWidth/2+2,Math.min(PARKING.rampWidth/2-2,q.z-lane));
    q.z=lane+clampedZ;
    const t=clamp((q.x+run)/PARKING.rampRun,0,1);
    P.y=PARKING.baseY+(ramp.id==="a"?t:2-t)*PARKING.floorHeight;
    const reached=ramp.id==="a"?(ramp.to===1?q.x>=run-1:q.x<=-run+1):(ramp.to===2?q.x<=-run+1:q.x>=run-1);
    const returned=ramp.id==="a"?(ramp.from===0?q.x<=-run+1:q.x>=run-1):(ramp.from===1?q.x>=run-1:q.x<=-run+1);
    if(reached){P.garageFloor=ramp.to;P.ramp=null;P.y=PARKING.baseY+P.garageFloor*PARKING.floorHeight;}
    else if(returned){P.garageFloor=ramp.from;P.ramp=null;P.y=PARKING.baseY+P.garageFloor*PARKING.floorHeight;}
    else P.ramp=ramp;
  }else{
    // Keep cars on the deck around the two ramp openings.
    const a=near(q.z,24),b=near(q.z,9),atEnd=Math.abs(q.x)>=run-6;
    if((P.garageFloor===1&&a&&q.x<run-6)||(P.garageFloor===1&&b&&!atEnd)||(P.garageFloor===2&&b&&q.x>-run+6))return{ok:false,x:oldX,z:oldZ};
    P.y=PARKING.baseY+P.garageFloor*PARKING.floorHeight;
  }
  return{ok:true,x:nextX,z:airport.z+PARKING.z+q.z};
}
function appearance(i=sel){const c=CARS[i],base={color:c.c,paintFinish:c.paintFinish||"metallic",wheelStyle:c.wheelStyle||"five",wheelColor:c.wheelColor??0xb8c3ce,tireWidth:c.tireWidth||.32,tireProfile:c.tireProfile||.27,brakeColor:c.brakeColor||0xc43e35,interiorColor:c.interiorColor||0x25292d,glassTint:.52,decal:i===0?"racing":"none",tire:i===0?"performance":"street",mirror:i===0?"sport":"classic",headlight:"standard"},look={...base,...(i===0?S.kestrelLook:i===1?S.aravalliLook:S.custom[i])};return look}
const suvPanels=new Set();
let cargoZoom=false;
function setCar(i){
  if(i!==sel){suvPanels.clear();cargoZoom=false}
  sel=i;if(P.car){C13VehicleSystem.disposeVehicle(P.car,[...carLoftCache.values(),softSphereGeometry]);sc.remove(P.car)}
  const config=CARS[i],look=appearance(i);
  P.car=C13VehicleSystem.createVehicleAdapter(THREE,vehicleModelLoader,config,look,()=>mk(config.c,{...look,model:config.visualModel||config.model}));
  applyVehicleCollider(P.car,config,look);
  sc.add(P.car);
  for(const id of suvPanels)P.car.userData.visual.userData.inspect?.(id,true);
}
const RACE_RX=100,RACE_RZ=70,RACE_CIRCUIT=2*Math.PI*85,RIVAL_COLORS=[0xf27624,0x2874ad,0xede7d7,0x9e3d57,0x82b841,0x3c3744];
let soloTrial=false;
function eventRecord(n){
  const entry=S.raceRecords[n];
  return entry && typeof entry==="object" && !Array.isArray(entry) ? entry : {};
}
function validTime(time){return Number.isFinite(time)&&time>0}
function makeLapGhost(){
  const ghost=new THREE.Group();
  const shell=new THREE.MeshBasicMaterial({color:0x8defff,transparent:true,opacity:.45,depthWrite:false});
  function part(width,height,depth,x,y,z){
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,height,depth),shell);
    mesh.position.set(x,y,z);ghost.add(mesh);
  }
  part(1.95,.62,4.35,0,.58,0);part(1.55,.5,1.95,0,1.1,.08);
  part(2.15,.12,.45,0,1.08,1.72);
  for(const side of [-1,1])for(const end of [-1,1])part(.32,.60,.68,side*.92,.34,end*1.3);
  ghost.visible=false;raceArena.add(ghost);return ghost;
}
function clearRaceArena(){
  for(const child of [...raceArena.children]){raceArena.remove(child);child.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())})}
  race.obstacles=[];race.rain=null;
}
function raceMat(color,opts={}){return new THREE.MeshStandardMaterial({color,roughness:opts.roughness??.78,metalness:opts.metalness??.04,emissive:opts.emissive??0x000000,side:opts.side??THREE.DoubleSide})}
function raceBox(parent,w,h,d,color,x,y,z,rotation=0,material=null){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material||raceMat(color));mesh.position.set(x,y,z);mesh.rotation.y=rotation;parent.add(mesh);return mesh}
function addRaceRing(ro,ri,y,material){
  const segments=220,positions=[],indices=[];
  for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,c=Math.cos(a),s=Math.sin(a);positions.push(ro[0]*c,y,ro[1]*s,ri[0]*c,y,ri[1]*s)}
  for(let i=0;i<segments;i++){const a=i*2,b=a+1,c=a+2,d=a+3;indices.push(a,b,c,b,d,c)}
  const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();const mesh=new THREE.Mesh(geometry,material);raceArena.add(mesh);
}
function addRaceObstacle(theta,offset,type){
  const group=new THREE.Group(),x=(RACE_RX+offset)*Math.cos(theta),z=(RACE_RZ+offset)*Math.sin(theta),heading=Math.atan2(-RACE_RX*Math.sin(theta),-RACE_RZ*Math.cos(theta));
  if(type==="barrier"){
    raceBox(group,13,1.15,.75,0xd84c34,0,.68,0,0,raceMat(0xd84c34));
    for(let i=-5;i<=5;i+=2){raceBox(group,.75,1.16,.79,0xf4e2b7,i,.68,0,0,raceMat(0xf4e2b7))}
  }else if(type==="barrel"){
    const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.62,.66,1.25,14),raceMat(0xe66b35));barrel.position.y=.64;group.add(barrel);
    for(const y of [.36,.83]){const band=new THREE.Mesh(new THREE.CylinderGeometry(.67,.67,.11,14),raceMat(0xf1d59a));band.position.y=y;group.add(band)}
  }else{
    const base=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.17,12),raceMat(0x303b40));base.position.y=.09;group.add(base);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(.58,1.35,12),raceMat(0xf27a32));cone.position.y=.83;group.add(cone);
    const band=new THREE.Mesh(new THREE.CylinderGeometry(.41,.49,.16,12),raceMat(0xfff0cb));band.position.y=.74;group.add(band);
  }
  group.position.set(x,0,z);group.rotation.y=-heading;raceArena.add(group);
  race.obstacles.push(type==="barrier"
    ?{x,z,type,theta,lane:offset,mesh:group,box:{x,z,angle:heading,halfWidth:6.5,halfLength:.4}}
    :{x,z,type,theta,lane:offset,mesh:group,circle:{x,z,radius:type==="barrel" ? .67 : .7}});
}
function buildRaceArena(levelIndex){
  clearRaceArena();const event=RACE_LEVELS[levelIndex-1]||RACE_LEVELS[0];
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(460,420),raceMat(event.theme));floor.rotation.x=-Math.PI/2;floor.position.y=-.13;raceArena.add(floor);
  const island=new THREE.Mesh(new THREE.CircleGeometry(1,100),raceMat(0x557249));island.rotation.x=-Math.PI/2;island.scale.set(85,56,1);island.position.y=-.075;raceArena.add(island);
  addRaceRing([112,82],[88,58],-.035,raceMat(event.wet?0x263945:0x30363c,{roughness:event.wet?.32:.45,metalness:event.wet?.18:.04}));
  addRaceRing([110,80],[108,78],.14,raceMat(0xeee3c5,{roughness:.5}));
  addRaceRing([90,60],[88,58],.14,raceMat(0xeee3c5,{roughness:.5}));
  const dashMat=raceMat(0xe8dfc8,{roughness:.6});
  for(let i=0;i<60;i+=2){const a=i/60*Math.PI*2,x=RACE_RX*Math.cos(a),z=RACE_RZ*Math.sin(a),heading=Math.atan2(-RACE_RX*Math.sin(a),-RACE_RZ*Math.cos(a));raceBox(raceArena,1.1,.035,2.8,0xffffff,x,.018,z,-heading,dashMat)}
  const startPaint=[raceMat(0xf3eee0),raceMat(0x20252a)];
  for(let row=0;row<2;row++)for(let i=0;i<12;i++){
    raceBox(raceArena,1,.055,2,0xffffff,row-.5,.035,-RACE_RZ-11+i*2,0,startPaint[(row+i)%2]);
  }
  for(const side of [-1,1])raceBox(raceArena,.75,7,.75,0xffdfa1,0,3.5,-RACE_RZ+side*13.5);
  raceBox(raceArena,1.2,.75,27.6,0x316760,0,7,-RACE_RZ);
  for(let i=0;i<40;i++){const a=i/40*Math.PI*2;for(const [rx,rz] of [[114,84],[86,56]]){const x=rx*Math.cos(a),z=rz*Math.sin(a),heading=Math.atan2(-RACE_RX*Math.sin(a),-RACE_RZ*Math.cos(a));raceBox(raceArena,2.2,1.2,1.25,i%2?0xf0e8d3:0xd54e39,x,.61,z,-heading,raceMat(i%2?0xf0e8d3:0xd54e39,{roughness:.6}))}}
  for(const side of [-1,1]){
    const x=side*146;
    for(let row=0;row<4;row++){raceBox(raceArena,12+row*5,1.1,72,0x444b57,x,.6+row*1.05,0,0,raceMat(row%2?0x66717a:0x384451));raceBox(raceArena,12+row*5,.18,72,0xe0a246,x,1.18+row*1.05,0,0,raceMat(row%2?0xe0a246:0x8dc5bf))}
  }
  for(const x of [-154,154])for(const z of [-72,72]){
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.45,.65,16,10),raceMat(0x323d4a,{metalness:.25}));post.position.set(x,8,z);raceArena.add(post);
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(1.35,10,8),raceMat(0xffdf91,{emissive:0xffbd43}));lamp.position.set(x,16,z);raceArena.add(lamp);
  }
  if(event.wet){const positions=new Float32Array(900*3);for(let i=0;i<positions.length;i+=3){positions[i]=(rnd()-.5)*360;positions[i+1]=2+rnd()*62;positions[i+2]=(rnd()-.5)*300}const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.BufferAttribute(positions,3));race.rain=new THREE.Points(geometry,new THREE.PointsMaterial({color:0xb9d8e8,size:.58,transparent:true,opacity:.52,depthWrite:false}));raceArena.add(race.rain)}
  const counts={cones:8,chicane:10,dockside:12,barrels:10,barriers:7,mixed:14,apex:18,dense:20,finale:24}[event.obstacle]||14;
  for(let i=0;i<counts;i++){
    // Reserve the starting grid and the braking zone before the line.
    const theta=-Math.PI/2+.30+i*(Math.PI*2-1.35)/counts,lane=i%2===0?-7.2:7.2;
    if(event.obstacle==="cones")addRaceObstacle(theta,lane,"cone");
    else if(event.obstacle==="chicane"){
      addRaceObstacle(theta,lane,"cone");if(i%2===0)addRaceObstacle(theta+.095,-lane,"cone");
    }else if(event.obstacle==="dockside"){
      addRaceObstacle(theta,lane,"cone");if(i%3===0)addRaceObstacle(theta+.06,-lane,"barrel");
    }else if(event.obstacle==="barrels")addRaceObstacle(theta,lane,i%3===0?"barrier":"barrel");
    else if(event.obstacle==="barriers")addRaceObstacle(theta,lane,i%2===0?"barrier":"cone");
    else if(event.obstacle==="dense"){
      if(i%4===0)addRaceObstacle(theta,lane,"barrier");
      else if(i%4===1)addRaceObstacle(theta,lane,"barrel");
      else if(i%4===2)addRaceObstacle(theta,lane,"cone");
      else{addRaceObstacle(theta,lane,"barrel");addRaceObstacle(theta+.055,-lane,"cone")}
    }else if(event.obstacle==="apex"){
      if(i%5===0)addRaceObstacle(theta,lane,"barrier");
      else if(i%3===0){addRaceObstacle(theta,lane,"cone");addRaceObstacle(theta+.055,-lane,"barrel")}
      else addRaceObstacle(theta,lane,["barrel","cone"][i%2]);
    }else if(event.obstacle==="finale"){
      if(i%4===0)addRaceObstacle(theta,lane,"barrier");
      else if(i%4===1){addRaceObstacle(theta,lane,"barrel");addRaceObstacle(theta+.05,-lane,"cone")}
      else addRaceObstacle(theta,lane,i%2===0?"barrel":"cone");
    }else addRaceObstacle(theta,lane,["cone","barrel","barrier"][i%3]);
  }
}
function raceTrackValue(x,z){return Math.hypot(x/RACE_RX,z/RACE_RZ)}
function onRaceRoad(x,z){
  return Math.hypot(x/(RACE_RX+12),z/(RACE_RZ+12))<=1 && Math.hypot(x/(RACE_RX-12),z/(RACE_RZ-12))>=1;
}
function raceHeading(theta){return Math.atan2(-RACE_RX*Math.sin(theta),-RACE_RZ*Math.cos(theta))}
function rivalLaneAt(theta,gridLane){
  let inside=-9,outside=9;
  for(const hazard of race.obstacles){
    const distance=Math.abs(Math.atan2(Math.sin(theta-hazard.theta),Math.cos(theta-hazard.theta)));
    if(distance>.34)continue;
    const blend=clamp((.34-distance)/.23,0,1),weight=blend*blend*(3-2*blend);
    const clearance=hazard.type==="barrier"?9.4:3.3;
    if(hazard.lane<0)inside=Math.max(inside,-9+(hazard.lane+clearance+9)*weight);
    else outside=Math.min(outside,9+(hazard.lane-clearance-9)*weight);
  }
  return clamp(gridLane,inside,outside);
}
function setRacerPosition(racer,theta,lane){const x=(RACE_RX+lane)*Math.cos(theta),z=(RACE_RZ+lane)*Math.sin(theta);racer.x=x;racer.z=z;racer.ang=raceHeading(theta);racer.m.position.set(x,0,z);racer.m.rotation.y=-racer.ang;(racer.m.userData.wheels||[]).forEach(w=>{if(w.front)w.steering.rotation.y=0})}
function createRaceRivals(event){
  race.rivals.forEach(r=>{C13VehicleSystem.disposeVehicle(r.m,[...carLoftCache.values(),softSphereGeometry]);sc.remove(r.m)});race.rivals=[];
  for(let i=0;i<(soloTrial?0:event.rivals);i++){
    const modelIndex=[3,4,5,6,7,2][i],config=CARS[modelIndex],color=RIVAL_COLORS[i],look={...appearance(modelIndex),color,paintFinish:"gloss",decal:"racing",wheelColor:0x24282d};
    const m=C13VehicleSystem.createVehicleAdapter(THREE,vehicleModelLoader,config,look,()=>mk(color,{...look,model:config.visualModel||config.model,spoiler:true,traffic:true}));
    applyVehicleCollider(m,config,look);sc.add(m);const behind=.20+i*.12,lane=[-6,5,-2,7,-5,2][i];race.rivals.push({m,theta:-Math.PI/2-behind,startTheta:-Math.PI/2-behind,lane,progress:-behind,speed:28+i%3*2.4,launchSpeed:0,contactSlow:0,x:0,z:0,ang:Math.PI/2});
  }
}
function arrangeRaceStartingGrid(startTheta){
  const player=vehicleBody(P.car,P.x,P.z,P.ang),lanes=[-7,-3,3,7,0],placed=[];
  for(let i=0;i<race.rivals.length;i++){
    const rival=race.rivals[i],initialTheta=rival.theta,initialLane=rival.lane;
    for(let attempt=0;attempt<36;attempt++){
      const theta=attempt===0?initialTheta:startTheta-.12*(i+1+attempt),lane=attempt===0?initialLane:lanes[(i+attempt)%lanes.length];
      setRacerPosition(rival,theta,lane);
      const body=vehicleBody(rival.m,rival.x,rival.z,rival.ang);
      if(!VehicleCollision.boxIntersects(player,body)&&placed.every(other=>!VehicleCollision.boxIntersects(body,vehicleBody(other.m,other.x,other.z,other.ang)))){
        rival.theta=theta;rival.lane=lane;rival.gridLane=lane;rival.startTheta=theta;rival.progress=theta-startTheta;placed.push(rival);break;
      }
    }
  }
}
function drawRaceLevels(){
  if(!$('raceLevels'))return;
  $('raceLevels').innerHTML=RACE_LEVELS.map((event,i)=>{
    const n=i+1,unlocked=n<=S.unlockedRace,selected=n===careerLevel,entry=eventRecord(n);
    const best=soloTrial?entry.trial:entry.total,cleared=n<S.unlockedRace||validTime(entry.total);
    const status=!unlocked?"LOCKED":!soloTrial&&cleared?"CLEARED":selected?"READY":"OPEN";
    const details=soloTrial?"1 timed lap · "+event.obstacles:event.laps+" laps · "+event.rivals+" rivals · "+money(event.reward);
    const record=validTime(best)?`<small class="event-record">Best ${C13RaceTiming.clock(best)}</small>`:"";
    return `<button type="button" class="race-level${selected?" selected":""}" data-race-level="${n}" ${unlocked?"":"disabled"} aria-pressed="${selected}"><span class="race-level-number">${String(n).padStart(2,"0")}</span><span class="race-level-copy"><b>${event.name}</b><small>${details}</small>${record}</span><span class="race-level-state">${status}</span></button>`;
  }).join("");
  $('raceLevels').querySelectorAll("[data-race-level]").forEach(button=>button.onclick=()=>{careerLevel=Number(button.dataset.raceLevel);drawGarage()});
}
function updateCareerPanel(){
  const inCareer=mode==="career"&&!garageReturn;$('garage').classList.toggle("career-selection",inCareer);$('raceSelect').classList.toggle("hide",!inCareer);
  if(inCareer){
    careerLevel=Math.min(Math.max(1,careerLevel),S.unlockedRace);
    $('raceCarName').textContent=CARS[sel].n;
    $('circuitFormat').setAttribute("aria-pressed",String(!soloTrial));
    $('trialFormat').setAttribute("aria-pressed",String(soloTrial));
    $('raceFormatHelp').textContent=soloTrial?"Set a one-lap time, then race your best ghost.":"Finish to unlock the next circuit. First and second earn a podium bonus.";
    drawRaceLevels();
  }
}
$('circuitFormat').onclick=()=>{soloTrial=false;drawGarage()};
$('trialFormat').onclick=()=>{soloTrial=true;drawGarage()};
function updateRaceHud(){
  const timing=race.timing,lap=Math.min(timing.laps,timing.lapTimes.length+1);
  race.rank=1+race.rivals.filter(r=>r.progress>timing.progress).length;
  $('lvl').textContent=soloTrial?"TIME TRIAL":`LAP ${lap}/${timing.laps} · P${race.rank}/${race.rivals.length+1}`;
  $('fill').style.width=clamp(timing.progress/(timing.laps*C13RaceTiming.turn)*100,0,100)+"%";
  $('raceClockValue').textContent=C13RaceTiming.clock(timing.elapsed-timing.lapStart);
  const split=$('raceSplit'),wrongWay=timing.wrongWay>.45;
  split.classList.toggle("wrong-way",wrongWay);
  if(wrongWay)split.textContent="Wrong way · Turn around";
  else if(timing.lapTimes.length)split.textContent="Last lap "+C13RaceTiming.clock(timing.lapTimes[timing.lapTimes.length-1]);
  else {
    const best=soloTrial?eventRecord(level).trial:eventRecord(level).lap;
    split.textContent=validTime(best)?"Best "+C13RaceTiming.clock(best):"";
  }
}
function showRaceCallout(text,go=false){const callout=$('raceCallout');callout.textContent=text;callout.classList.toggle("go",go);callout.classList.remove("hide");callout.style.animation="none";void callout.offsetWidth;callout.style.animation=""}
function showRaceUI(){
  $('hud').classList.remove("hide");$('menuButton').classList.remove("hide");$('padL').classList.remove("hide");$('padR').classList.remove("hide");$('worldHint').classList.remove("hide");$('worldHint').textContent=soloTrial?"Solo time trial · One lap from a standing start":RACE_LEVELS[level-1].name+" · Follow the circuit clockwise";
  $('raceClock').classList.remove("hide");$('raceClockLabel').textContent=soloTrial?"Trial time":"Lap time";
  $('interactButton').classList.add("hide");$('runButton').classList.add("hide");$('miniButton').classList.add("hide");$('mapOv').classList.add("hide");$('exploration').classList.add("hide");$('bar').classList.remove("hide");updateRaceHud();
}
function beginRace(){
  if(!S.owned.includes(sel)){garageMessage="Buy the "+CARS[sel].n+" before racing.";drawGarage();return}
  clearTrafficContactPairs();
  snd();if(AC&&AC.state==="suspended")AC.resume();
  mode="career";level=careerLevel;const event=RACE_LEVELS[level-1];buildRaceArena(level);createRaceRivals(event);
  const startTheta=-Math.PI/2;race.active=true;race.countdown=3;race.countShown=3;race.calloutTimer=0;race.obstacleCooldown=0;race.vehicleCooldown=0;race.wet=!!event.wet;
  driveCamOrbit=0;race.timing=C13RaceTiming.newSession(soloTrial?1:event.laps,startTheta);
  race.recording=soloTrial?C13RaceTiming.newRecording():null;
  race.ghostSamples=soloTrial&&C13RaceTiming.validGhost(eventRecord(level).ghost)?eventRecord(level).ghost:null;
  race.ghost=race.ghostSamples?makeLapGhost():null;
  P.x=(RACE_RX-5)*Math.cos(startTheta);P.z=(RACE_RZ-5)*Math.sin(startTheta);P.y=0;P.ang=raceHeading(startTheta);P.v=0;P.onFoot=false;P.parked=null;P.ramp=null;curTurn=0;run=0;distTotal=0;clearDriveInput();arrangeRaceStartingGrid(startTheta);
  if(race.recording)C13RaceTiming.record(race.recording,0,P);
  state="play";garageReturn=false;document.body.classList.remove("ui-open");$('garage').classList.add("hide");$('over').classList.add("hide");$('raceComplete').classList.add("hide");$('pauseOv').classList.add("hide");showRaceUI();showRaceCallout("3");
  cam.position.set(P.x-Math.sin(P.ang)*9,4,P.z+Math.cos(P.ang)*9);cam.lookAt(P.x,1.2,P.z);cam.fov=62;cam.updateProjectionMatrix();
}
function finishRace(){
  if(state!=="play"||!race.active)return;
  const event=RACE_LEVELS[level-1],entry=eventRecord(level),timing=race.timing;
  const total=timing.lapStart,fastest=Math.min(...timing.lapTimes);
  const recordKey=soloTrial?"trial":"total",oldBest=entry[recordKey];
  const improved=!validTime(oldBest)||total<oldBest;
  state="racecomplete";P.v=0;clearDriveInput();if(gn)gn.gain.value=0;
  if(improved){
    entry[recordKey]=total;
    if(soloTrial)entry.ghost=race.recording.samples;
  }
  if(!soloTrial){
    if(!validTime(entry.lap)||fastest<entry.lap)entry.lap=fastest;
    S.unlockedRace=Math.max(S.unlockedRace,Math.min(RACE_LEVELS.length,level+1));
    careerLevel=S.unlockedRace;
    run+=event.reward+(race.rank===1?250:race.rank===2?100:0);
  }
  S.raceRecords[level]=entry;
  const earned=soloTrial?0:bankRun();
  if(soloTrial)save();
  $('menuButton').classList.add("hide");$('padL').classList.add("hide");$('padR').classList.add("hide");$('hud').classList.add("hide");$('worldHint').classList.add("hide");$('raceCallout').classList.add("hide");
  $('raceCompleteTitle').textContent=event.name;
  $('raceCompleteKicker').textContent=soloTrial?"TIME TRIAL COMPLETE":race.rank===1?"RACE WINNER":"FINISH LINE CROSSED";
  const result=soloTrial?"Solo time trial":"Position "+race.rank+" of "+(race.rivals.length+1);
  $('raceCompleteMessage').textContent=result+(improved?(validTime(oldBest)?" · New personal best":" · First time recorded"):"");
  $('raceTotal').textContent=C13RaceTiming.clock(total);
  $('raceFastest').textContent=C13RaceTiming.clock(fastest);
  $('racePersonal').textContent=C13RaceTiming.clock(entry[recordKey]);
  $('raceReward').parentElement.classList.toggle("hide",soloTrial);
  $('raceReward').textContent="+"+money(earned);
  $('raceNext').classList.toggle("hide",soloTrial||level>=RACE_LEVELS.length);
  $('raceComplete').classList.remove("hide");
  (soloTrial||level>=RACE_LEVELS.length?$('raceReplay'):$('raceNext')).focus();
}
function toast(s){const e=$("toast");e.textContent=s;e.style.opacity=1;toastT=1.1}
function snd(){
  if(AC)return;
  try{
    AC=new(window.AudioContext||window.webkitAudioContext)();
    osc=AC.createOscillator();osc.type="sawtooth";
    engineFilter=AC.createBiquadFilter();engineFilter.type="lowpass";engineFilter.Q.value=.6;
    gn=AC.createGain();gn.gain.value=0;
    osc.connect(engineFilter);engineFilter.connect(gn);gn.connect(AC.destination);osc.start();
  }catch(e){AC=null;gn=null}
}
function engineReading(){
  const speed=Math.abs(P.v)/CARS[sel].v;
  const gear=P.v<-.15?1:Math.min(6,1+Math.floor(speed*6));
  const revs=speed<1/6?.12+speed*4.8:clamp(.39+(speed*6-gear+1)*.57,.3,1);
  return {gear,revs};
}
function silenceEngine(){if(gn)gn.gain.setTargetAtTime(0,AC.currentTime,.025)}
function updateEngine(revs){
  if(!gn)return;
  if(!S.soundEnabled||P.onFoot){silenceEngine();return}
  const now=AC.currentTime,load=K.g?.95:.5;
  osc.frequency.setTargetAtTime(34+revs*113,now,.055);
  engineFilter.frequency.setTargetAtTime(210+load*revs*1000,now,.09);
  gn.gain.setTargetAtTime(S.volume*(.021+.026*load),now,.06);
}

/* ---------- garage ---------- */
function customize(key,value){const look={...appearance(),[key]:value};if(sel===0)S.kestrelLook=look;else if(sel===1)S.aravalliLook=look;else S.custom[sel]=look;save();setCar(sel);drawGarage()}
const panelButtons=[...document.querySelectorAll("[data-panel]")];
function pressed(button,value){button.classList.toggle("selected",value);button.setAttribute("aria-pressed",String(value))}
function refreshSuvControls(){
  const look=appearance();
  panelButtons.forEach(b=>pressed(b,suvPanels.has(b.dataset.panel)));
  $("allPanels").textContent=suvPanels.size===panelButtons.length?"Close all doors":"Open all doors";
  document.querySelectorAll("[data-roof]").forEach(b=>pressed(b,(look.roof||"limestone")===b.dataset.roof));
  pressed($("rackSwitch"),look.rack!==false);
  $("cargoView").textContent=cargoZoom?"Whole vehicle":"Inspect cargo bay";
}
function inspectPanel(id,open){
  if(open)suvPanels.add(id);else suvPanels.delete(id);
  P.car.userData.visual.userData.inspect(id,open);
}
function inspectFrom(view){
  setGarageView(view);$("showroomView").value=view;
}
panelButtons.forEach(b=>b.onclick=()=>{
  const id=b.dataset.panel,open=!suvPanels.has(id);inspectPanel(id,open);
  if(open){inspectFrom(id==="tailgate"?"rear-right":id.endsWith("Left")?"left":"right")}
  cargoZoom=false;refreshSuvControls();
});
$("allPanels").onclick=()=>{const open=suvPanels.size!==panelButtons.length;panelButtons.forEach(b=>inspectPanel(b.dataset.panel,open));cargoZoom=false;refreshSuvControls()};
$("cargoView").onclick=()=>{const zoom=!cargoZoom;inspectFrom("rear");cargoZoom=zoom;if(zoom)inspectPanel("tailgate",true);refreshSuvControls()};
$("rackSwitch").onclick=()=>customize("rack",appearance().rack===false);
document.querySelectorAll("[data-roof]").forEach(b=>b.onclick=()=>customize("roof",b.dataset.roof));
function browseCar(step){garageMessage="";setCar((sel+step+CARS.length)%CARS.length);drawGarage()}
function buySelectedCar(){
  const c=CARS[sel];
  if(S.owned.includes(sel)){garageMessage=c.n+" is already in your garage."}
  else if(S.cash<c.p){const short=c.p-Math.floor(S.cash);garageMessage="Not enough money. Earn "+money(short)+" more to buy the "+c.n+".";toast("Not enough money")}
  else{S.cash-=c.p;S.owned=[...new Set([...S.owned,sel])];garageMessage=c.n+" bought and added to your garage!";save()}
  drawGarage();
}
function drawGarage(){
  const c=CARS[sel],a=appearance();
  updateCareerPanel();
  const section=garageReturn?"garage":mode==="career"?"career":garageSection;
  const briefing=section==="drive";
  $("garage").classList.toggle("drive-selection",briefing);
  $("driveBrief").classList.toggle("hide",!briefing);
  $("tripCar").textContent=c.n;
  $("tripPlaces").textContent=S.discovered.length+" / "+discoverableCount;
  $("tripBest").textContent=Math.floor(S.best).toLocaleString("en-IN")+" m";
  const isVeloce=c.visualModel==="kestrelR";
  $("veloceCustomization").classList.toggle("hide",!isVeloce);
  $("aravalliSetup").classList.toggle("hide",sel!==1);
  document.querySelectorAll(".shared-custom-section").forEach(section=>{
    const suvOption=section.querySelector("#paintOptions,#paintFinishOptions,#glassTintOptions,#wheelColorOptions,#interiorColorOptions");
    section.classList.toggle("hide",isVeloce||(sel===1&&!suvOption));
  });
  if(sel===1)refreshSuvControls();
  $("best").textContent=Math.floor(S.best);$("garageCash").textContent=money(S.cash);
  const own=S.owned.includes(sel);
  const speed=Math.round(c.v*3.6),accel=c.a/3.2,handling=c.h/1.64*10,price=money(c.p);
  $("carName").textContent=c.n;$("panelCarName").textContent=c.n;$("carStats").textContent=c.type;
  for(const [id,value,fraction] of [["statSpeed",speed+" km/h",speed/332],["statAccel",accel.toFixed(1)+" / 10",accel/10],["statHandling",handling.toFixed(1)+" / 10",handling/10]]){
    const stat=$(id);stat.textContent=value;stat.parentElement.style.setProperty("--rating",clamp(fraction*100,0,100)+"%");
  }
  const carStep=String(sel+1).padStart(2,"0")+" / "+String(CARS.length).padStart(2,"0");
  $("catalogName").textContent=c.n;$("catalogType").textContent=c.type;$("catalogStep").textContent=carStep;$("panelStep").textContent=carStep;
  $("buyCar").textContent=own?"OWNED · READY TO DRIVE":"BUY CAR · "+price;$("buyCar").disabled=own;
  $("note").textContent=garageMessage||(own?"In your garage · Cash available: "+money(S.cash):"Cash: "+money(S.cash)+" · Price: "+price);
  for(const [id,name] of [["mCareer","career"],["mFree","drive"],["tabGarage","garage"]]){
    const tab=$(id),current=section===name;tab.className="tab"+(current?" active":"");tab.setAttribute("aria-pressed",String(current));
  }
  $("modeLabel").textContent=mode==="career"?(soloTrial?"TIME TRIAL · LEVEL ":"CAREER RACE · LEVEL ")+careerLevel:"FREE DRIVE";
  $("start").innerHTML=garageReturn?'Return to journey <span aria-hidden="true">→</span>':own?(mode==="career"?(soloTrial?"Start time trial":"Race level "+careerLevel):"Start free drive")+' <span aria-hidden="true">→</span>':"Buy this car to drive";
  $("start").disabled=!own&&!garageReturn;
  $("start").title=$("start").disabled?"Buy this car before driving it":"";
  $("paintOptions").innerHTML=PAINTS.map(p=>`<button class="swatch${a.color===p.c?" selected":""}" title="${p.n}" aria-label="${p.n}" aria-pressed="${a.color===p.c}" style="background:#${p.c.toString(16).padStart(6,"0")}" data-color="${p.c}"></button>`).join("");
  $("paintFinishOptions").innerHTML=PAINT_FINISHES.map(p=>`<button class="option-chip${a.paintFinish===p.id?" selected":""}" data-finish="${p.id}" aria-pressed="${a.paintFinish===p.id}">${p.n}</button>`).join("");
  $("glassTintOptions").innerHTML=GLASS_TINTS.map(t=>`<button class="option-chip${a.glassTint===t.v?" selected":""}" data-tint="${t.v}" aria-pressed="${a.glassTint===t.v}">${t.n}</button>`).join("");
  $("decalOptions").innerHTML=DECALS.map(d=>`<button class="option-chip${a.decal===d.id?" selected":""}" data-decal="${d.id}" aria-pressed="${a.decal===d.id}">${d.n}</button>`).join("");
  $("wheelStyleOptions").innerHTML=Object.entries(C13VehicleSystem.WHEEL_DESIGNS).map(([id,w])=>`<button class="option-chip${a.wheelStyle===id?" selected":""}" data-wheel-style="${id}" aria-pressed="${a.wheelStyle===id}">${w.label}</button>`).join("");
  $("wheelColorOptions").innerHTML=WHEEL_COLORS.map(w=>{const color=w.c==="body"?a.color:w.c,selected=w.c==="body"?a.wheelColor==="body":a.wheelColor===w.c;return`<button class="swatch${selected?" selected":""}" title="${w.n}" aria-label="${w.n}" aria-pressed="${selected}" style="background:#${color.toString(16).padStart(6,"0")}" data-wheel-color="${w.c===null?"body":w.c}"></button>`}).join("");
  $("tireOptions").innerHTML=TIRES.map(t=>`<button class="option-chip${a.tire===t.id?" selected":""}" data-tire="${t.id}" aria-pressed="${a.tire===t.id}">${t.n}</button>`).join("");
  $("interiorColorOptions").innerHTML=INTERIOR_COLORS.map(c=>`<button class="swatch${a.interiorColor===c.c?" selected":""}" title="${c.n}" aria-label="${c.n}" aria-pressed="${a.interiorColor===c.c}" style="background:#${c.c.toString(16).padStart(6,"0")}" data-interior-color="${c.c}"></button>`).join("");
  $("mirrorOptions").innerHTML=MIRRORS.map(m=>`<button class="option-chip${(a.mirror||"classic")===m.id?" selected":""}" data-mirror="${m.id}" aria-pressed="${(a.mirror||"classic")===m.id}">${m.n}</button>`).join("");
  $("headlightOptions").innerHTML=HEADLIGHTS.map(h=>`<button class="option-chip${(a.headlight||"standard")===h.id?" selected":""}" data-headlight="${h.id}" aria-pressed="${(a.headlight||"standard")===h.id}">${h.n}</button>`).join("");
  $("paintOptions").querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>customize("color",Number(b.dataset.color)));
  $("paintFinishOptions").querySelectorAll("[data-finish]").forEach(b=>b.onclick=()=>customize("paintFinish",b.dataset.finish));
  $("glassTintOptions").querySelectorAll("[data-tint]").forEach(b=>b.onclick=()=>customize("glassTint",Number(b.dataset.tint)));
  $("decalOptions").querySelectorAll("[data-decal]").forEach(b=>b.onclick=()=>customize("decal",b.dataset.decal));
  $("wheelStyleOptions").querySelectorAll("[data-wheel-style]").forEach(b=>b.onclick=()=>customize("wheelStyle",b.dataset.wheelStyle));
  $("wheelColorOptions").querySelectorAll("[data-wheel-color]").forEach(b=>b.onclick=()=>customize("wheelColor",b.dataset.wheelColor==="body"?"body":Number(b.dataset.wheelColor)));
  $("tireOptions").querySelectorAll("[data-tire]").forEach(b=>b.onclick=()=>customize("tire",b.dataset.tire));
  $("interiorColorOptions").querySelectorAll("[data-interior-color]").forEach(b=>b.onclick=()=>customize("interiorColor",Number(b.dataset.interiorColor)));
  $("mirrorOptions").querySelectorAll("[data-mirror]").forEach(b=>b.onclick=()=>customize("mirror",b.dataset.mirror));
  $("headlightOptions").querySelectorAll("[data-headlight]").forEach(b=>b.onclick=()=>customize("headlight",b.dataset.headlight));
  $("velocePaintOptions").innerHTML=[{n:"Factory vermilion",c:0xfa4622},...PAINTS].map(p=>`<button class="swatch${a.color===p.c?" selected":""}" title="${p.n}" aria-label="${p.n}" aria-pressed="${a.color===p.c}" style="background:#${p.c.toString(16).padStart(6,"0")}" data-color="${p.c}"></button>`).join("");
  $("veloceFinishOptions").innerHTML=PAINT_FINISHES.map(p=>`<button class="option-chip${a.paintFinish===p.id?" selected":""}" data-finish="${p.id}" aria-pressed="${a.paintFinish===p.id}">${p.n}</button>`).join("");
  $("veloceDecalOptions").innerHTML=KESTREL_STRIPES.map(d=>`<button class="option-chip${a.decal===d.id?" selected":""}" data-decal="${d.id}" aria-pressed="${a.decal===d.id}">${d.n}</button>`).join("");
  $("veloceWheelColorOptions").innerHTML=[{n:"Factory champagne",c:0xc5a465},...WHEEL_COLORS].map(w=>{const color=w.c==="body"?a.color:w.c,selected=w.c==="body"?a.wheelColor==="body":a.wheelColor===w.c;return`<button class="swatch${selected?" selected":""}" title="${w.n}" aria-label="${w.n}" aria-pressed="${selected}" style="background:#${color.toString(16).padStart(6,"0")}" data-wheel-color="${w.c===null?"body":w.c}"></button>`}).join("");
  const customizeVeloce=(key,value)=>{if(sel===0)customize(key,value)};
  $("velocePaintOptions").querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>customizeVeloce("color",Number(b.dataset.color)));
  $("veloceFinishOptions").querySelectorAll("[data-finish]").forEach(b=>b.onclick=()=>customizeVeloce("paintFinish",b.dataset.finish));
  $("veloceDecalOptions").querySelectorAll("[data-decal]").forEach(b=>b.onclick=()=>customizeVeloce("decal",b.dataset.decal));
  $("veloceWheelColorOptions").querySelectorAll("[data-wheel-color]").forEach(b=>b.onclick=()=>customizeVeloce("wheelColor",b.dataset.wheelColor==="body"?"body":Number(b.dataset.wheelColor)));
}
$("prevCar").onclick=()=>browseCar(-1);$("nextCar").onclick=()=>browseCar(1);$("buyCar").onclick=buySelectedCar;
 function showDriveUI(){$("raceClock").classList.add("hide");$("hud").classList.remove("hide");$("menuButton").classList.remove("hide");$("miniButton").classList.remove("hide");$("padL").classList.remove("hide");$("padR").classList.remove("hide");$("worldHint").classList.remove("hide");$("interactButton").classList.remove("hide");$("exploration").classList.remove("hide");$("bar").classList.add("hide");$("lvl").textContent="Free drive";updateInteractionUI()}
function clearDriveInput(){Object.keys(K).forEach(k=>K[k]=0);document.querySelectorAll(".pad button").forEach(b=>b.classList.remove("on"));$("runButton").classList.remove("on")}
function processWorldLoad(){
  if(!worldLoad)return;
  let budget=4;
  while(budget>0&&worldLoad){
    const stage=worldLoad.stages[worldLoad.stageIndex];
    if(!stage){
      worldLoad=null;$("loadingProgress").setAttribute("aria-valuenow","100");$("loadingFill").style.width="100%";$("loadingPercent").textContent="100%";
      $("loadingOv").classList.add("hide");$("loadingOv").setAttribute("aria-busy","false");state="play";showDriveUI();return;
    }
    if(worldLoad.itemIndex>=stage.items.length){worldLoad.stageIndex++;worldLoad.itemIndex=0;continue}
    stage.run(stage.items[worldLoad.itemIndex++]);worldLoad.done++;budget--;
  }
  const stage=worldLoad.stages[worldLoad.stageIndex];
  if(!stage)return;
  const percent=Math.floor(worldLoad.done/worldLoad.total*100);
  $("loadingTitle").textContent=stage.title;
  $("loadingDetail").textContent=stage.label+" "+worldLoad.itemIndex+" / "+stage.items.length;
  $("loadingProgress").setAttribute("aria-valuenow",String(percent));
  $("loadingFill").style.width=percent+"%";$("loadingPercent").textContent=percent+"%";
}
function togglePause(){
  if(state==="play"){const racing=mode==="career"&&race.active;state="paused";document.body.classList.add("ui-open");clearDriveInput();$("pauseOv").querySelector(".eyebrow").textContent=racing?"RACE PAUSED":"WORLD PAUSED";$("pauseOv").querySelector("h1").textContent=racing?"Catch your breath.":"Take a breather.";$("pauseOv").querySelector(".pause-actions .go").textContent=racing?"Resume race":"Resume journey";$("pauseOv").classList.remove("hide");$("padL").classList.add("hide");$("padR").classList.add("hide");$("worldHint").classList.add("hide");$("interactButton").classList.add("hide");$("runButton").classList.add("hide");$("raceCallout").classList.add("hide")}
  else if(state==="paused"){state="play";document.body.classList.remove("ui-open");$("pauseOv").classList.add("hide");if(mode==="career"&&race.active){showRaceUI();if(race.countdown>0)showRaceCallout(String(Math.max(1,Math.ceil(race.countdown))))}else{$("padL").classList.remove("hide");$("padR").classList.remove("hide");$("worldHint").classList.remove("hide");$("interactButton").classList.remove("hide");updateInteractionUI()}}
}
function selectGarageSection(section){
  if(section!=="garage")garageReturn=false;
  mode=section==="career"?"career":"free";garageSection=section;
  if(section==="career")careerLevel=Math.min(careerLevel,S.unlockedRace);
  if(section!=="garage"&&!S.owned.includes(sel))setCar(S.lastCar);
  garageMessage="";document.querySelector(".garage-panel").scrollTop=0;drawGarage();
}
$("mCareer").onclick=()=>selectGarageSection("career");
$("mFree").onclick=()=>selectGarageSection("drive");
$("tabGarage").onclick=$("tripGarage").onclick=()=>selectGarageSection("garage");
function begin(){if(mode==="career"){beginRace();return}beginWorld()}
function beginWorld(){
  if(!S.owned.includes(sel)){garageMessage="Buy the "+CARS[sel].n+" before driving it.";drawGarage();return}
  clearTrafficContactPairs();
  snd();if(AC&&AC.state==="suspended")AC.resume();
  race.active=false;raceArena.visible=false;level=1;run=0;distTotal=0;lvStart=0;P.x=0;P.z=0;P.y=0;P.garageFloor=0;P.ramp=null;P.ang=WorldManager.initialHeading;P.v=0;P.onFoot=false;P.parked=null;P.footYaw=P.ang;P.walkPhase=0;driveCamOrbit=0;curTurn=0;
  if(S.roadbook?.active)loadRoadbook();
  const city=WorldManager.cityAt(P.x,P.z)||WorldManager.cities[0],cityBuildings=cityBuildingPool(city),needsBuildings=buildingCityId!==city.id||cityBuildings.some(b=>b.cityId!==city.id);
  if(needsBuildings){buildingCityId=city.id;buildingQueue=[];buildingQueueIndex=0}
  const stages=[
    {title:"Generating city buildings",label:"Buildings",items:needsBuildings?cityBuildings:[],run:placeBld},
    {title:"Placing people around the city",label:"People",items:pedestrians,run:person=>placePedestrian(person,city)},
    {title:"Bringing traffic onto the roads",label:"Vehicles",items:T,run:placeT},
    {title:"Preparing your car",label:"Player vehicle",items:[P.car],run:()=>{}}
  ];
  worldLoad={stages,stageIndex:0,itemIndex:0,done:0,total:stages.reduce((sum,stage)=>sum+stage.items.length,0)};
  WorldManager.activeCity=null;garageReturn=false;clearDriveInput();document.body.classList.remove("ui-open");state="loading";
  $("garage").classList.add("hide");$("over").classList.add("hide");$("raceComplete").classList.add("hide");$("pauseOv").classList.add("hide");$("miniButton").classList.add("hide");$("loadingRegion").textContent="PREPARING "+city.name.toUpperCase();
  $("loadingTitle").textContent="Building your world";$("loadingDetail").textContent="Getting roads, people and traffic ready";
  $("loadingProgress").setAttribute("aria-valuenow","0");$("loadingFill").style.width="0%";$("loadingPercent").textContent="0%";$("loadingOv").setAttribute("aria-busy","true");$("loadingOv").classList.remove("hide");
  cam.position.set(P.x-Math.sin(P.ang)*9,P.y+4,P.z+Math.cos(P.ang)*9);cam.lookAt(P.x,P.y+1.2,P.z);cam.fov=62;cam.updateProjectionMatrix();
}
function bankRun(){const earned=run;S.cash+=earned;S.best=Math.max(S.best,distTotal);save();run=0;return earned}
function end(){
  const earned=bankRun();state="over";
  $("miniButton").classList.add("hide");$("mapOv").classList.add("hide");$("menuButton").classList.add("hide");$("padL").classList.add("hide");$("padR").classList.add("hide");$("hud").classList.add("hide");$("worldHint").classList.add("hide");$("interactButton").classList.add("hide");$("runButton").classList.add("hide");
  $("ot").textContent="Crashed";
  $("os").textContent=Math.floor(distTotal)+" m driven Â· level "+level+" Â· +₹"+Math.floor(earned)+" earned";
  $("over").classList.remove("hide");
}
$("start").onclick=()=>{
  if(S.owned.includes(sel)){S.lastCar=sel;save()}
  if(garageReturn){if(!S.owned.includes(sel)){sel=returnCar;setCar(sel)}garageReturn=false;mode=returnMode;document.body.classList.remove("ui-open");state="play";$("garage").classList.add("hide");if(mode==="career"&&race.active){showRaceUI();if(race.countdown>0)showRaceCallout(String(Math.max(1,Math.ceil(race.countdown))))}else{$("miniButton").classList.remove("hide");showDriveUI()}drawGarage()}
  else begin();
};
$("again").onclick=begin;
$("toGarage").onclick=()=>{$("over").classList.add("hide");$("garage").classList.remove("hide");garageReturn=false;document.body.classList.add("ui-open");state="menu";drawGarage()};
$("menuButton").onclick=togglePause;$("resume").onclick=togglePause;
$("pauseGarage").onclick=()=>{if(state!=="paused")return;if(boarding)animateBoarding(3);bankRun();garageReturn=true;returnCar=sel;returnMode=mode;state="menu";$("pauseOv").classList.add("hide");$("garage").classList.remove("hide");$("miniButton").classList.add("hide");$("hud").classList.add("hide");$("menuButton").classList.add("hide");$("worldHint").classList.add("hide");$("interactButton").classList.add("hide");$("runButton").classList.add("hide");drawGarage()};
$("raceNext").onclick=()=>{if(level>=RACE_LEVELS.length)return;careerLevel=level+1;race.active=false;raceArena.visible=false;state="menu";mode="career";garageReturn=false;$("raceComplete").classList.add("hide");$("garage").classList.remove("hide");document.body.classList.add("ui-open");drawGarage()};
$("raceReplay").onclick=()=>{$("raceComplete").classList.add("hide");careerLevel=level;beginRace()};
$("raceToGarage").onclick=()=>{race.active=false;raceArena.visible=false;state="menu";mode="career";garageReturn=false;$("raceComplete").classList.add("hide");$("garage").classList.remove("hide");document.body.classList.add("ui-open");drawGarage()};
$("soundToggle").onclick=()=>{S.soundEnabled=!S.soundEnabled;$("soundToggle").textContent=S.soundEnabled?"On":"Off";$("soundToggle").setAttribute("aria-pressed",String(S.soundEnabled));save()};
$("volume").value=Math.round(S.volume*100);$("volumeValue").textContent=Math.round(S.volume*100)+"%";$("soundToggle").textContent=S.soundEnabled?"On":"Off";$("soundToggle").setAttribute("aria-pressed",String(S.soundEnabled));
$("volume").oninput=()=>{S.volume=Number($("volume").value)/100;$("volumeValue").textContent=$("volume").value+"%";save()};
const garageAngles={"front":Math.PI,"front-left":-Math.PI*.75,"left":-Math.PI/2,"rear-left":-Math.PI/4,"rear":0,"rear-right":Math.PI/4,"right":Math.PI/2,"front-right":Math.PI*.75};
function setGarageView(name){
  cargoZoom=false;
  orbitAuto=name==="orbit";
  if(name==="top")orbitPitch=1.48;
  else{orbit=garageAngles[name]??orbit;orbitPitch=.22}
}
$("showroomView").value=orbitAuto?"orbit":"manual";
$("showroomView").onchange=e=>setGarageView(e.target.value);
$("vehicleStage").addEventListener("pointerdown",e=>{if(e.target.closest("label"))return;dragX=e.clientX;dragY=e.clientY;orbitAuto=false;$("showroomView").value="manual";$("vehicleStage").setPointerCapture(e.pointerId);e.preventDefault()});
$("vehicleStage").addEventListener("pointermove",e=>{if(dragX===null)return;orbit-=(e.clientX-dragX)*.012;orbitPitch=clamp(orbitPitch-(e.clientY-dragY)*.009,.06,1.5);dragX=e.clientX;dragY=e.clientY});
["pointerup","pointercancel","lostpointercapture"].forEach(ev=>$("vehicleStage").addEventListener(ev,()=>{dragX=null;dragY=null}));
function loadRoadbook(){
  if(!roadbook)roadbook=C13Roadbook.create(WorldManager,discoverables,(x,z)=>landmarkWallAt(x,z)||airportTerminalAt(x,z,2.8)||parkingColumnAt(x,z),S.roadbook);
  return roadbook;
}
function saveRoute(){S.roadbook=roadbook.snapshot();save()}
function renderRouteChoice(){
  const list=routeTab==="tour"?roadbook.tours:roadbook.destinations;
  selectedRoute=list.find(item=>item.id===$("navChoice").value)||list[0];
  if(!selectedRoute)return;
  const entry=selectedRoute,active=roadbook.active===entry,tour=!!entry.reward;
  $("navName").textContent=entry.name;
  $("navDescription").textContent=tour?entry.road+" · Pass the gates in order by car.":"Follow the highlighted roads to the nearest street access.";
  $("navPlan").textContent=tour?entry.stops.length+" checkpoints · "+money(roadbook.reward(entry))+(roadbook.completed.has(entry.id)?" replay reward":" reward"):entry.group;
  $("navStart").textContent=active?"Resume route":tour?"Start checkpoint drive":"Set waypoint";
  $("navCancel").hidden=!roadbook.active;
  if(roadbook.active)$("navCancel").textContent="Clear route · "+roadbook.active.name;
  drawMap($("bigmap"),17000,true);
}
function showRouteTab(tab,preferred){
  routeTab=tab;
  const tour=tab==="tour",list=tour?roadbook.tours:roadbook.destinations,select=$("navChoice");
  $("navLabel").textContent=tour?"Choose a drive":"Choose a destination";
  $("tourTab").setAttribute("aria-pressed",String(tour));$("placeTab").setAttribute("aria-pressed",String(!tour));
  select.replaceChildren();
  const groups=new Map();
  for(const entry of list){
    let parent=select;
    if(!tour){
      if(!groups.has(entry.group)){const group=document.createElement("optgroup");group.label=entry.group;groups.set(entry.group,group);select.appendChild(group)}
      parent=groups.get(entry.group);
    }
    const option=document.createElement("option");option.value=entry.id;option.textContent=entry.name+(roadbook.completed.has(entry.id)?" ✓":"");parent.appendChild(option);
  }
  if(preferred&&list.includes(preferred))select.value=preferred.id;
  renderRouteChoice();
}
function setMapOpen(open){
  clearDriveInput();
  $("mapOv").classList.toggle("hide",!open);
  $("miniButton").classList.toggle("hide",open||state!=="play");
  if(open){
    loadRoadbook();document.body.classList.add("ui-open");regionalMap=false;
    $("mapScale").textContent="Regional map";
    const selected=roadbook.active||selectedRoute;
    showRouteTab(selected?(selected.reward?"tour":"place"):routeTab,selected);
    $("closeMap").focus();
    if(gn)gn.gain.value=0;
  }else if(state==="play"){
    document.body.classList.remove("ui-open");$("miniButton").focus();
  }
}
function toggleMap(){if(!boarding&&state==="play"&&mode==="free")setMapOpen($("mapOv").classList.contains("hide"))}
$("miniButton").onclick=toggleMap;
$("closeMap").onclick=()=>setMapOpen(false);
$("tourTab").onclick=()=>showRouteTab("tour",roadbook.active);
$("placeTab").onclick=()=>showRouteTab("place",roadbook.active);
$("navChoice").onchange=renderRouteChoice;
$("navStart").onclick=()=>{if(selectedRoute&&roadbook.select(selectedRoute.id)){saveRoute();setMapOpen(false)}};
$("navCancel").onclick=()=>{roadbook.clear();saveRoute();renderRouteChoice()};
$("mapScale").onclick=()=>{regionalMap=!regionalMap;$("mapScale").textContent=regionalMap?"Route map":"Regional map";drawMap($("bigmap"),17000,true)};
 $("interactButton").onclick=tryInteract;
  const runButton=$("runButton"),startJog=e=>{e.preventDefault();K.sprint=1;runButton.classList.add("on");if(e.pointerId!==undefined)runButton.setPointerCapture(e.pointerId)},stopJog=e=>{if(e)e.preventDefault();K.sprint=0;runButton.classList.remove("on")};runButton.addEventListener("pointerdown",startJog);["pointerup","pointerleave","pointercancel","lostpointercapture"].forEach(ev=>runButton.addEventListener(ev,stopJog));
 R.domElement.addEventListener("contextmenu",e=>e.preventDefault());
 R.domElement.addEventListener("pointerdown",e=>{if(state!=="play"||e.target!==R.domElement)return;lookDrag={id:e.pointerId,x:e.clientX,y:e.clientY};R.domElement.setPointerCapture(e.pointerId);e.preventDefault()});
 R.domElement.addEventListener("pointermove",e=>{if(!lookDrag||lookDrag.id!==e.pointerId)return;const dx=e.clientX-lookDrag.x,dy=e.clientY-lookDrag.y;lookDrag.x=e.clientX;lookDrag.y=e.clientY;if(P.onFoot){P.footYaw-=dx*.008;P.footPitch=clamp(P.footPitch-dy*.004,.04,.72)}else driveCamOrbit=clamp(driveCamOrbit-dx*.008,-Math.PI*2,Math.PI*2)});
 ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>R.domElement.addEventListener(ev,()=>{lookDrag=null}));

/* ---------- input ---------- */
document.querySelectorAll(".pad button").forEach(b=>{
  const k=b.dataset.k,on=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);K[k]=1;b.classList.add("on")},off=()=>{K[k]=0;b.classList.remove("on")};
  b.addEventListener("pointerdown",on);["pointerup","lostpointercapture","pointercancel"].forEach(ev=>b.addEventListener(ev,off));
});
const km={ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r",ArrowUp:"g",w:"g",W:"g",ArrowDown:"b",s:"b",S:"b"};
function cycleCamera(){
  if(state!=="play"||P.onFoot||!$("mapOv").classList.contains("hide"))return;
  S.driveView=driveViews[(driveViews.indexOf(S.driveView)+1)%driveViews.length];
  driveCamOrbit=0;$("cameraButton").textContent=S.driveView+" cam";save();
}
$("cameraButton").onclick=cycleCamera;$("cameraButton").textContent=S.driveView+" cam";
addEventListener("keydown",e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const key=e.key.toLowerCase(),mapOpen=!$("mapOv").classList.contains("hide");
  if(key==="escape"){e.preventDefault();if(!e.repeat){if(mapOpen)setMapOpen(false);else togglePause()}return}
  if(state!=="play")return;
  if(key==="m"&&mode==="free"&&!e.target.closest("input,textarea,select")){e.preventDefault();if(!e.repeat)toggleMap();return}
  if(mapOpen)return;
  if(key==="e"||key==="c"){if(!e.repeat){if(key==="e")tryInteract();else cycleCamera()}return}
  if(e.key==="Shift")K.sprint=1;
  if(km[e.key]){e.preventDefault();K[km[e.key]]=1}
});
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden)return;
  clearDriveInput();silenceEngine();
  if(state==="play"&&$("mapOv").classList.contains("hide"))togglePause();
  if(mode==="free"&&(state==="play"||state==="paused"))bankRun();
});
addEventListener("pagehide",()=>{if(mode==="free"&&(state==="play"||state==="paused"))bankRun()});
addEventListener("keyup",e=>{if(km[e.key])K[km[e.key]]=0;if(e.key==="Shift")K.sprint=0});addEventListener("blur",clearDriveInput);

/* ---------- map (used for both the small always-on minimap and the full overlay) ---------- */
function drawMap(canvas,range,overview=false){
  if(overview&&!regionalMap)range=1600;
  const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,scale=w/range,half=range/2;
  const viewX=overview&&regionalMap?224:P.x,viewZ=overview&&regionalMap?7532:P.z,projectX=x=>w/2+(x-viewX)*scale,projectZ=z=>h/2+(z-viewZ)*scale;
  ctx.clearRect(0,0,w,h);
  {
     ctx.fillStyle="#cdbf9e";ctx.fillRect(0,0,w,h);
    // Parks and city blocks give the map a physical street-map appearance.
    PLACES.filter(p=>p.kind==="park").forEach(p=>{const x=projectX(p.x),y=projectZ(p.z);ctx.fillStyle="#76a76b";ctx.fillRect(x-13*scale,y-13*scale,26*scale,26*scale)});
    WorldManager.drawMap(ctx,w,h,scale,viewX,viewZ,P.x,P.z,overview);
    WorldManager.cities.forEach(city=>city.landmarks.forEach(l=>{const x=projectX(l.worldX),y=projectZ(l.worldZ);if(x<-4||x>w+4||y<-4||y>h+4)return;ctx.fillStyle=discoveredSet.has("landmark:"+city.id+":"+l.name)?"#49d8a5":"#f2c66c";ctx.strokeStyle="#27342e";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y-3.5);ctx.lineTo(x+3.5,y);ctx.lineTo(x,y+3.5);ctx.lineTo(x-3.5,y);ctx.closePath();ctx.fill();ctx.stroke()}));
    PLACES.forEach(p=>{const x=projectX(p.x),y=projectZ(p.z),bound=p.kind==="airport"?300:40;if(x<-bound||x>w+bound||y<-bound||y>h+bound)return;
      if(p.kind==="airport"){
        ctx.fillStyle="#617a52";ctx.strokeStyle=discoveredSet.has("place:"+p.name)?"#49d8a5":p.color;ctx.lineWidth=2;ctx.fillRect(x-280*scale,y-210*scale,560*scale,420*scale);ctx.strokeRect(x-280*scale,y-210*scale,560*scale,420*scale);
        ctx.fillStyle="#777d80";ctx.fillRect(x-224*scale,y-155*scale,448*scale,54*scale);
        ctx.fillStyle="#30363a";ctx.fillRect(x-216*scale,y-148*scale,432*scale,40*scale);
        ctx.save();ctx.setLineDash([8,6]);ctx.strokeStyle="#eee9d9";ctx.lineWidth=Math.max(1,2*scale);ctx.beginPath();ctx.moveTo(x-194*scale,y-128*scale);ctx.lineTo(x+194*scale,y-128*scale);ctx.stroke();ctx.restore();
        ctx.fillStyle="#30363a";ctx.fillRect(x-195*scale,y-91*scale,390*scale,18*scale);
        ctx.fillStyle="#777d80";ctx.fillRect(x-160*scale,y-71*scale,320*scale,126*scale);
        ctx.fillStyle="#44515a";ctx.fillRect(x-101*scale,y+60*scale,202*scale,44*scale);
        ctx.fillStyle="#69b9c9";ctx.fillRect(x-97*scale,y+60*scale,194*scale,5*scale);
        for(const gateX of [-94,0,94])ctx.fillRect(x+(gateX-9)*scale,y+4*scale,18*scale,58*scale);
        ctx.fillStyle="#30363a";ctx.fillRect(x-40*scale,y+114*scale,24*scale,96*scale);
        ctx.fillRect(x-125*scale,y+100*scale,250*scale,26*scale);
        ctx.fillStyle="#e3bd63";ctx.fillRect(x+(PARKING.x-9)*scale,y+(PARKING.z-7)*scale,18*scale,14*scale);
        ctx.fillStyle="#f2ce56";ctx.beginPath();ctx.arc(x-28*scale,y+202*scale,Math.max(2,4*scale),0,Math.PI*2);ctx.fill();
        if(w>=400){ctx.font="bold 14px system-ui, sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.lineWidth=3;ctx.strokeStyle="#fff";ctx.strokeText("CSMIA",x,y-184*scale);ctx.fillStyle="#183647";ctx.fillText("CSMIA",x,y-184*scale);ctx.strokeStyle="#1c2c20";ctx.strokeText("ENTRY",x-28*scale,y+196*scale);ctx.fillStyle="#f5e8a6";ctx.fillText("ENTRY",x-28*scale,y+196*scale);ctx.strokeStyle="#fff";ctx.strokeText("PARKING 3F",x+PARKING.x*scale,y+(PARKING.z+17)*scale);ctx.fillStyle="#674e1b";ctx.fillText("PARKING 3F",x+PARKING.x*scale,y+(PARKING.z+17)*scale)}
      }else{
        const pw=p.kind==="park"?23:p.kind==="harbor"?28:14,ph=p.kind==="park"?23:p.kind==="harbor"?13:14;
        ctx.fillStyle=discoveredSet.has("place:"+p.name)?"#49d8a5":p.color;ctx.strokeStyle="rgba(10,15,26,.85)";ctx.lineWidth=2;ctx.fillRect(x-pw*scale/2,y-ph*scale/2,pw*scale,ph*scale);ctx.strokeRect(x-pw*scale/2,y-ph*scale/2,pw*scale,ph*scale);
      }
    });
    const guide=roadbook?.guidance;
    if(guide){ctx.beginPath();ctx.moveTo(projectX(P.x),projectZ(P.z));for(const node of guide.path)ctx.lineTo(projectX(node.x),projectZ(node.z));ctx.strokeStyle="#007459";ctx.lineWidth=3;ctx.stroke()}
    ctx.fillStyle="#ff8a3d";
  T.forEach(t=>{if(!t.active)return;const sx=projectX(t.x),sz=projectZ(t.z);if(sx>-6&&sx<w+6&&sz>-6&&sz<h+6){ctx.beginPath();ctx.arc(sx,sz,3,0,7);ctx.fill()}});
   if(P.onFoot&&P.parked){const cx=projectX(P.parked.x),cz=projectZ(P.parked.z);ctx.fillStyle="#efbd49";ctx.strokeStyle="#263328";ctx.lineWidth=1.5;ctx.fillRect(cx-4,cz-4,8,8);ctx.strokeRect(cx-4,cz-4,8,8)}
   ctx.save();ctx.translate(projectX(P.x),projectZ(P.z));ctx.rotate(P.ang);ctx.fillStyle=P.onFoot?"#f2c28a":"#3fe0c5";
  ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(6,7);ctx.lineTo(-6,7);ctx.closePath();ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
  }
}

/* ---------- loop ---------- */
function stepOnFoot(dt){
  const forward=K.g?1:0,back=K.b?1:0,side=(K.r?1:0)-(K.l?1:0),throttle=forward-back,speed=K.sprint?7.2:4.8,yaw=P.footYaw;
  let mx=Math.sin(yaw)*throttle+Math.cos(yaw)*side,mz=-Math.cos(yaw)*throttle+Math.sin(yaw)*side,len=Math.hypot(mx,mz);
  if(len>1){mx/=len;mz/=len}const oldX=P.x,oldZ=P.z,dx=mx*speed*dt,dz=mz*speed*dt;
  if(!solidFootAt(oldX+dx,oldZ))P.x+=dx;
  if(!solidFootAt(P.x,oldZ+dz))P.z+=dz;
  const moved=Math.hypot(P.x-oldX,P.z-oldZ);P.v=dt>0?moved/dt:0;
  if(moved>.001){P.ang=Math.atan2(P.x-oldX,-(P.z-oldZ));P.walkPhase+=moved*2.2}
  const swing=moved>.001?Math.sin(P.walkPhase)*.58:0;playerAvatar.legs[0].rotation.x=swing;playerAvatar.legs[1].rotation.x=-swing;playerAvatar.arms[0].rotation.x=-swing*.62;playerAvatar.arms[1].rotation.x=swing*.62;
  playerAvatar.group.position.set(P.x,P.y+(moved>.001?Math.abs(Math.sin(P.walkPhase*2))*.035:0),P.z);playerAvatar.group.rotation.y=-P.ang;
  cd-=dt;discoverNearPlayer();
}
function advanceRace(dt,playerStart){
  const event=RACE_LEVELS[level-1];race.obstacleCooldown=Math.max(0,race.obstacleCooldown-dt);race.vehicleCooldown=Math.max(0,race.vehicleCooldown-dt);
  if(race.rain){const positions=race.rain.geometry.attributes.position;for(let i=0;i<positions.count;i++){let y=positions.getY(i)-52*dt;if(y<.15){y=55+rnd()*10;positions.setX(i,(rnd()-.5)*360);positions.setZ(i,(rnd()-.5)*300)}positions.setY(i,y)}positions.needsUpdate=true}
  if(race.countdown>0){
    race.countdown-=dt;const n=Math.ceil(race.countdown);
    if(n>0&&n<race.countShown){race.countShown=n;showRaceCallout(String(n))}
    if(race.countdown<=0){race.countdown=0;race.calloutTimer=.85;showRaceCallout("GO!",true)}
  }else{
    if(race.calloutTimer>0){race.calloutTimer-=dt;if(race.calloutTimer<=0)$('raceCallout').classList.add("hide")}
    const actors=[{rival:null,from:playerStart,to:vehicleBody(P.car,P.x,P.z,P.ang),fraction:1}];
    for(const rival of race.rivals){
      const oldTheta=rival.theta,oldProgress=rival.progress,from=vehicleBody(rival.m,rival.x,rival.z,rival.ang),wasSlowed=rival.contactSlow>0;
      rival.contactSlow=Math.max(0,rival.contactSlow-dt);
      const targetPace=rival.speed*(race.wet ? .91 : 1)*(event.paceMultiplier||1);rival.launchSpeed=Math.min(targetPace,rival.launchSpeed+12*dt);
      const pace=rival.launchSpeed*(wasSlowed ? .42 : 1),dTheta=pace/RACE_CIRCUIT*Math.PI*2*dt,nextTheta=oldTheta+dTheta;
      const lane=rivalLaneAt(nextTheta,rival.gridLane??rival.lane);
      const x=(RACE_RX+lane)*Math.cos(nextTheta),z=(RACE_RZ+lane)*Math.sin(nextTheta),to=vehicleBody(rival.m,x,z,raceHeading(nextTheta));
      actors.push({rival,oldTheta,oldProgress,dTheta,pace,lane,from,to,fraction:1});
    }
    for(let pass=0;pass<2;pass++)for(let i=0;i<actors.length;i++)for(let j=i+1;j<actors.length;j++){
      const a=actors[i],b=actors[j],impact=VehicleCollision.resolvePairAtFirstContact(a.from,a.to,b.from,b.to);if(!impact)continue;
      a.to=impact.a;b.to=impact.b;a.fraction*=impact.safeT;b.fraction*=impact.safeT;
      for(const actor of [a,b])if(actor.rival)actor.rival.contactSlow=Math.max(actor.rival.contactSlow,.72);
      if(!a.rival||!b.rival){if(race.vehicleCooldown<=0){race.vehicleCooldown=.75;toast("Rival collision")}P.v*=.5}
    }
    const player=actors[0];P.x=player.to.x;P.z=player.to.z;P.ang=player.to.angle;
    for(const actor of actors.slice(1)){
      const rival=actor.rival;rival.theta=actor.oldTheta+actor.dTheta*actor.fraction;rival.progress=actor.oldProgress+actor.dTheta*actor.fraction;
      rival.lane+=(actor.lane-rival.lane)*actor.fraction;
      setRacerPosition(rival,rival.theta,rival.lane);(rival.m.userData.wheels||[]).forEach(w=>{w.spin.rotation.x+=actor.pace*dt*actor.fraction/w.radius});
    }
    const timing=race.timing;
    const crossed=C13RaceTiming.advance(timing,Math.atan2(P.z/RACE_RZ,P.x/RACE_RX),dt);
    const finished=crossed&&timing.lapTimes.length===timing.laps;
    if(race.recording){
      if(finished){
        const fraction=clamp(1-(timing.elapsed-timing.lapStart)/dt,0,1);
        const pose=VehicleCollision.poseAt(playerStart,player.to,fraction);
        C13RaceTiming.record(race.recording,timing.lapStart,{x:pose.x,z:pose.z,ang:pose.angle},true);
      }else C13RaceTiming.record(race.recording,timing.elapsed,P);
    }
    if(race.ghost){
      const ghost=C13RaceTiming.ghostPose(race.ghostSamples,timing.elapsed);
      race.ghost.visible=!!ghost&&Math.hypot(ghost.x-P.x,ghost.z-P.z)>1.7;
      if(ghost){race.ghost.position.set(ghost.x,.04,ghost.z);race.ghost.rotation.y=-ghost.ang}
    }
    if(finished){updateRaceHud();finishRace();return}
    if(crossed)toast("Lap "+timing.lapTimes.length+" · "+C13RaceTiming.clock(timing.lapTimes[timing.lapTimes.length-1]));
  }
}
function raceObstacleImpact(from,to){
  let first=null;
  for(const obstacle of race.obstacles){
    const t=obstacle.box?VehicleCollision.sweptBoxes(from,to,obstacle.box,obstacle.box):VehicleCollision.sweptCircle(from,to,obstacle.circle);
    if(t!==null&&(!first||t<first.t))first={t,obstacle};
  }
  return first;
}
function trafficRoadAt(x,z){
  const airport=PLACES.find(place=>place.kind==="airport"),lx=x-airport.x,lz=z-airport.z;
  if(Math.abs(lx)<AIRPORT_W/2&&Math.abs(lz)<AIRPORT_D/2){
    const airportAccess=Math.abs(lz-113)<11.5&&lx>-123&&lx<123;
    const airportGate=Math.abs(lx+28)<10.5&&lz>100&&lz<210;
    return airportAccess||airportGate;
  }
  return onRoad(x,z);
}
function trafficPoseOnRoad(body){
  if(!trafficRoadAt(body.x,body.z)||trafficInParking(body.x,body.z))return false;
  const axes=VehicleCollision.axes(body.angle);
  for(const side of [-1,1])for(const front of [-1,1]){
    const x=body.x+axes.side[0]*body.halfWidth*side+axes.forward[0]*body.halfLength*front;
    const z=body.z+axes.side[1]*body.halfWidth*side+axes.forward[1]*body.halfLength*front;
    if(!trafficRoadAt(x,z))return false;
  }
  return true;
}
function trafficRoadFraction(from,to){
  if(trafficPoseOnRoad(to))return 1;if(!trafficPoseOnRoad(from))return 0;
  let low=0,high=1;for(let i=0;i<16;i++){const mid=(low+high)*.5;if(trafficPoseOnRoad(VehicleCollision.poseAt(from,to,mid)))low=mid;else high=mid}return low;
}
function trafficPairKey(a,b){return[String(a),String(b)].sort().join("|")}
function trafficBodyFor(id){
  if(id==="player")return P.onFoot&&P.parked?vehicleBody(P.car,P.parked.x,P.parked.z,P.parked.ang):vehicleBody(P.car,P.x,P.z,P.ang);
  if(id==="parked")return P.parked?vehicleBody(P.car,P.parked.x,P.parked.z,P.parked.ang):null;
  const t=T[Number(id)];return t&&t.active?vehicleBody(t.m,t.x,t.z,t.ang):null;
}
function refreshTrafficState(t){
  let playerWait=false;for(const key of t.waitingPairs){const pair=trafficContactPairs.get(key);if(pair?.kind==="player")playerWait=true}
  t.aiState=playerWait?"WAIT_FOR_PLAYER":t.waitingPairs.size?"YIELD_TO_TRAFFIC":"DRIVING";
}
function rememberTrafficPair(a,b,kind,yieldingIds){
  const key=trafficPairKey(a,b);let pair=trafficContactPairs.get(key),created=false;
  if(!pair){pair={key,a,b,kind,yieldingIds:[...new Set(yieldingIds)],since:trafficClock,lastTouch:trafficClock,clearTime:0,recoveryId:null,recoverySign:-1};trafficContactPairs.set(key,pair);created=true}
  for(const id of pair.yieldingIds)if(typeof id==="number"&&T[id]){T[id].waitingPairs.add(key);refreshTrafficState(T[id])}
  return{pair,created};
}
function trafficPairTargetId(pair,id){return String(pair.a)===String(id)?pair.b:pair.a}
function trafficPairTargetClear(t,pair){
  const body=vehicleBody(t.m,t.x,t.z,t.ang),target=trafficBodyFor(trafficPairTargetId(pair,t.id));if(!target)return true;
  if(VehicleCollision.boxIntersects(body,target))return false;
  const axes=VehicleCollision.axes(t.ang),next={...body,x:body.x+axes.forward[0]*1.1,z:body.z+axes.forward[1]*1.1};
  const hit=VehicleCollision.sweptBoxes(body,next,target,target);if(hit===null)return true;
  const approach=VehicleCollision.contactApproach(body,next,target,target,hit);
  return hit===0&&approach.closing<-.01&&!VehicleCollision.boxIntersects(next,target,0);
}
function releaseTrafficPair(pair){
  trafficContactPairs.delete(pair.key);
  for(const id of pair.yieldingIds)if(typeof id==="number"&&T[id]){const t=T[id];t.waitingPairs.delete(pair.key);if(t.recoveryPair===pair.key)t.recoveryPair=null;refreshTrafficState(t)}
}
function clearTrafficContactPairs(){for(const pair of [...trafficContactPairs.values()])releaseTrafficPair(pair);trafficContactPairs.clear();for(const t of T){t.waitingPairs.clear();t.recoveryPair=null;t.aiState="DRIVING"}}
function updateTrafficContactStates(dt){
  trafficClock+=dt;
  for(const pair of trafficContactPairs.values()){
    const a=trafficBodyFor(pair.a),b=trafficBodyFor(pair.b);if(!a||!b){releaseTrafficPair(pair);continue}
    const touching=VehicleCollision.boxIntersects(a,b);if(touching){pair.lastTouch=trafficClock;pair.clearTime=0}
    if(pair.kind==="traffic"&&!pair.recoveryId&&trafficClock-pair.since>.8){
      const id=pair.yieldingIds[0],t=T[id];if(t){const other=trafficBodyFor(trafficPairTargetId(pair,id)),axes=VehicleCollision.axes(t.ang),toward=other?(other.x-t.x)*axes.forward[0]+(other.z-t.z)*axes.forward[1]:0;pair.recoveryId=id;pair.recoverySign=toward>=0?-1:1;if(!t.recoveryPair||!trafficContactPairs.has(t.recoveryPair))t.recoveryPair=pair.key}
    }
    if(!touching){const targetClear=pair.yieldingIds.every(id=>{const t=T[id];return !t||trafficPairTargetClear(t,pair)}),pathClear=targetClear&&pair.yieldingIds.every(id=>{const t=T[id];return !t||trafficForwardClear(t)});
      if(pathClear){pair.clearTime+=dt;if(pair.clearTime>=.08)releaseTrafficPair(pair)}else if(trafficClock-pair.since>8&&targetClear)releaseTrafficPair(pair)
    }
  }
}
function trafficRecoveryMove(t,pair,dt){
  const from=vehicleBody(t.m,t.x,t.z,t.ang),targetId=trafficPairTargetId(pair,t.id),target=trafficBodyFor(targetId),axes=VehicleCollision.axes(t.ang),step=3.2*dt;
  if(!target)return from;
  for(const sign of [pair.recoverySign||-1,-(pair.recoverySign||-1)]){
    const to={...from,x:from.x+axes.forward[0]*step*sign,z:from.z+axes.forward[1]*step*sign};
    if(!trafficPoseOnRoad(to)||vehicleWorldHit(from,to)!==null)continue;
    let blocked=false;
    for(const other of T){if(other===t||!other.active)continue;const body=vehicleBody(other.m,other.x,other.z,other.ang),hit=VehicleCollision.sweptBoxes(from,to,body,body);if(hit===null)continue;const approach=VehicleCollision.contactApproach(from,to,body,body,hit);if(hit!==0||approach.closing>=-.01){blocked=true;break}}
    if(blocked)continue;
    const targetHit=VehicleCollision.sweptBoxes(from,to,target,target);
    if(targetHit!==null){const approach=VehicleCollision.contactApproach(from,to,target,target,targetHit);if(targetHit!==0||approach.closing>=-.01)continue}
    return to;
  }
  return from;
}
function trafficRecoveryFor(t){
  const current=t.recoveryPair&&trafficContactPairs.get(t.recoveryPair);
  if(current?.recoveryId===t.id)return current;
  for(const key of t.waitingPairs){const pair=trafficContactPairs.get(key);if(pair?.recoveryId===t.id){t.recoveryPair=key;return pair}}
  t.recoveryPair=null;return null;
}
function trafficForwardClear(t){
  const from=vehicleBody(t.m,t.x,t.z,t.ang),axes=VehicleCollision.axes(t.ang),to={...from,x:from.x+axes.forward[0]*1.1,z:from.z+axes.forward[1]*1.1};
  return trafficPoseOnRoad(to)&&vehicleWorldHit(from,to)===null;
}
function updateTrafficPhysics(dt,playerStart){
  updateTrafficContactStates(dt);
  const movers=[];
  T.forEach(t=>{
    if(!t.active){t.retry-=dt;if(t.retry<=0)placeT(t);return}
    const from=vehicleBody(t.m,t.x,t.z,t.ang),pair=trafficRecoveryFor(t);
    if(pair){const to=trafficRecoveryMove(t,pair,dt);movers.push({t,from,to,teleported:false,recovering:true});return}
    if(t.waitingPairs.size){t.v=0;movers.push({t,from,to:from,teleported:false,waiting:true});return}
    updateTrafficFollowing(t,dt);
    const city=WorldManager.cityAt(t.x,t.z),path=city?.layout&&t.trafficRoute?WorldManager.advanceTraffic(t.x,t.z,t.trafficRoute,t.v*dt):null,tx=path?.x??(t.x+Math.sin(t.ang)*t.v*dt),tz=path?.z??(t.z-Math.cos(t.ang)*t.v*dt),nextAngle=path?.ang??t.ang,desired=vehicleBody(t.m,tx,tz,nextAngle);
    const roadFraction=trafficRoadFraction(from,desired);
    if(roadFraction<1){const travel=vehiclePathLength(from,desired),safeT=Math.max(0,roadFraction-Math.min(roadFraction,.025/Math.max(travel,.025)));t.v=0;movers.push({t,from,to:VehicleCollision.poseAt(from,desired,safeT),teleported:false,roadBlocked:true,routeState:null});return}
    const wallHit=vehicleWorldHit(from,desired);
    if(wallHit!==null){t.v=0;movers.push({t,from,to:safeImpactPose(from,desired,wallHit),teleported:false,worldBlocked:true,routeState:null});return}
    movers.push({t,from,to:desired,teleported:false,routeState:path?.route||null,routeTarget:path?{x:path.x,z:path.z}:null});
  });
  for(let pass=0;pass<2;pass++)for(let i=0;i<movers.length;i++)for(let j=i+1;j<movers.length;j++){
    const a=movers[i],b=movers[j];if(a.teleported||b.teleported)continue;
    const impact=VehicleCollision.resolvePairAtFirstContact(a.from,a.to,b.from,b.to);if(!impact)continue;
    let pair=trafficContactPairs.get(trafficPairKey(a.t.id,b.t.id));
    if(!pair){pair=rememberTrafficPair(a.t.id,b.t.id,"traffic",[a.t.id,b.t.id]).pair;a.t.v*=.72;b.t.v*=.72}
    if(pair.recoveryId===a.t.id){b.to=b.from;b.t.v=0;continue}
    if(pair.recoveryId===b.t.id){a.to=a.from;a.t.v=0;continue}
    a.to=impact.a;b.to=impact.b;
  }
  if(P.onFoot&&P.parked){
    const parked=vehicleBody(P.car,P.parked.x,P.parked.z,P.parked.ang);
    for(const mover of movers){
      if(mover.teleported)continue;
      const hit=VehicleCollision.sweptBoxes(parked,parked,mover.from,mover.to);if(hit===null)continue;
      const approach=VehicleCollision.contactApproach(parked,parked,mover.from,mover.to,hit);if(hit===0&&approach.closing<=.01)continue;
      const contact=rememberTrafficPair("parked",mover.t.id,"player",[mover.t.id]),travel=vehiclePathLength(mover.from,mover.to),safeT=Math.max(0,hit-Math.min(hit,.018/Math.max(travel,.018)));
      mover.to=VehicleCollision.poseAt(mover.from,mover.to,safeT);mover.t.v=0;
      if(contact.created&&cd<=0){cd=.8;toast("Parked car impact")}
    }
  }
  let playerEnd=vehicleBody(P.car,P.x,P.z,P.ang),playerImpact=false;
  if(!P.onFoot)for(const mover of movers){
    if(mover.teleported)continue;
    const impact=VehicleCollision.resolvePairAtFirstContact(playerStart,playerEnd,mover.from,mover.to);if(!impact)continue;
    const contact=rememberTrafficPair("player",mover.t.id,"player",[mover.t.id]),before=Math.hypot(P.x-playerStart.x,P.z-playerStart.z);
    mover.to=impact.b;mover.t.v=0;playerImpact=true;
    P.x=impact.a.x;P.z=impact.a.z;P.ang=impact.a.angle;playerEnd=vehicleBody(P.car,P.x,P.z,P.ang);P.v*=.5;
    const correction=Math.hypot(P.x-playerStart.x,P.z-playerStart.z)-before;distTotal+=correction;run+=correction*.05;
    if(contact.created&&cd<=0){cd=.8;toast("Crash!")}
  }
  for(const mover of movers){
    const {t,from,to}=mover;t.x=to.x;t.z=to.z;t.ang=to.angle;
    if(mover.routeState&&mover.routeTarget&&Math.hypot(to.x-mover.routeTarget.x,to.z-mover.routeTarget.z)<1.4)t.trafficRoute=mover.routeState;
    else if(WorldManager.cityAt(to.x,to.z)?.layout)t.trafficRoute=WorldManager.rebindTrafficPath(to.x,to.z,to.angle);
    else t.trafficRoute=null;
    const axes=VehicleCollision.axes(t.ang),signedTravel=(to.x-from.x)*axes.forward[0]+(to.z-from.z)*axes.forward[1];
    (t.m.userData.wheels||[]).forEach(w=>{w.spin.rotation.x+=signedTravel/w.radius});
    if(!playerImpact&&!P.onFoot&&P.v>t.v+2&&!t.nm&&Math.hypot(P.x-t.x,P.z-t.z)<5.8
      &&!VehicleCollision.boxIntersects(vehicleBody(P.car,P.x,P.z,P.ang),vehicleBody(t.m,t.x,t.z,t.ang))){t.nm=1;run+=20;toast("Near miss warning - +₹20")}
  }
}
function step(dt){
  if(boarding){animateBoarding(dt);return}
  const playerStart=vehicleBody(P.car,P.x,P.z,P.ang),racing=mode==="career"&&race.active,C=CARS[sel],onR=racing?onRaceRoad(P.x,P.z):onRoad(P.x,P.z);
  if(P.onFoot)stepOnFoot(dt);
  else if(!racing||race.countdown<=0){
    if(K.b){
      if(P.v>.15)P.v=Math.max(0,P.v-C.brakes*dt);
      else P.v=Math.max(-8,P.v-8*dt);
    }else if(K.g&&(!racing||race.countdown<=0))P.v+=C.a*(onR?1:C.looseGrip)*(1-Math.max(0,P.v)/C.v*.85)*(racing&&race.wet ? .88 : 1)*dt;
    else if(Math.abs(P.v)>.001){
      const drag=(Math.abs(P.v)*(onR?.02:.1)+.5)*dt;
      P.v=Math.sign(P.v)*Math.max(0,Math.abs(P.v)-drag);
    }
    P.v=clamp(P.v,-8,C.v);
    const reverse=P.v<-.15?-1:1;
    const targetTurn=(K.r-K.l)*1.5*C.h*clamp(Math.abs(P.v)/7,0,1)/(1+Math.abs(P.v)*.005)*reverse;
    curTurn+=(targetTurn-curTurn)*Math.min(1,6*dt);
    P.ang+=curTurn*dt;
    const dx=Math.sin(P.ang)*P.v*dt,dz=-Math.cos(P.ang)*P.v*dt,oldX=P.x,oldZ=P.z;
    let nextX=oldX+dx,nextZ=oldZ+dz,hitWall=false;
    const playerEnd={...playerStart,x:nextX,z:nextZ,angle:P.ang};
    if(racing){
      if(!onRaceRoad(nextX,nextZ)){
        // Let drivers steer back from the runoff while keeping the infield closed to shortcuts.
        P.v*=Math.exp(-1.5*dt);
        const radius=raceTrackValue(nextX,nextZ),limit=clamp(radius,.78,1.22);
        if(limit!==radius){nextX*=limit/radius;nextZ*=limit/radius}
        playerEnd.x=nextX;playerEnd.z=nextZ;
      }
      const impact=raceObstacleImpact(playerStart,playerEnd);if(impact){const contact=safeImpactPose(playerStart,playerEnd,impact.t);nextX=contact.x;nextZ=contact.z;P.ang=contact.angle;hitWall=true;P.v*=impact.obstacle.type==="barrier" ? .34 : .58;if(race.obstacleCooldown<=0){race.obstacleCooldown=.85;toast(impact.obstacle.type==="barrier"?"Barrier hit - slow down":impact.obstacle.type==="barrel"?"Barrel hit - slow down":"Cone hit - watch the racing line")}}
    }else{const wallHit=vehicleWorldHit(playerStart,playerEnd);if(wallHit!==null){const contact=safeImpactPose(playerStart,playerEnd,wallHit);nextX=contact.x;nextZ=contact.z;P.ang=contact.angle;hitWall=true}}
    let move={ok:true,x:nextX,z:nextZ};
    if(move.ok&&!racing)move=updateParkingDrive(oldX,oldZ,move.x,move.z,move.x-oldX);
    if(move.ok){P.x=move.x;P.z=move.z}else P.v*=.35;
    const moved=Math.hypot(P.x-oldX,P.z-oldZ);
    if(moved<.001&&(hitWall||!move.ok)&&!racing)P.v=0;
    distTotal+=moved;if(!racing||!soloTrial)run+=moved*.05;cd-=dt;
    if(mode==="career"&&!racing){
      const need=900+level*500,prog=(distTotal-lvStart)/need;$("fill").style.width=clamp(prog*100,0,100)+"%";
      if(prog>=1){run+=level*300;toast("Level "+level+" complete  +₹"+level*300);level++;lvStart=distTotal}
    }else if(!racing)$("fill").style.width="0";
  }
  if(!racing)updateTrafficPhysics(dt,playerStart);
  if(racing)advanceRace(dt,playerStart);
  else{const city=WorldManager.cityAt(P.x,P.z);streamCityBuildings(city);updatePedestrians(dt,city);
    if(city&&WorldManager.activeCity!==city.id){WorldManager.activeCity=city.id;toast(city.name)}else if(!city)WorldManager.activeCity=null}
  const engine=engineReading();
  $("spd").firstChild.textContent=Math.round(Math.abs(P.v)*3.6);
  $("gear").textContent=P.onFoot?(K.sprint?"Jogging":"On foot"):P.v<-.15?"Reverse":P.ramp?"Parking ramp "+(P.ramp.to>P.ramp.from?"↑":"↓"):!racing&&inParking(P.x,P.z)?"Parking level "+(P.garageFloor+1):"Gear "+engine.gear;
  $("revs").style.transform="scaleX("+(P.onFoot?0:engine.revs)+")";
  $("cameraButton").hidden=P.onFoot;
  $("cash").textContent=money(S.cash+run);if(racing)updateRaceHud();else{$("lvl").textContent="Free drive";$("exploration").textContent="Places "+S.discovered.length+" / "+discoverableCount;$('exploration').classList.remove("hide");$('bar').classList.add("hide")}
  if(!P.onFoot){P.car.rotation.y=-P.ang;P.car.rotation.z=-curTurn*.06;(P.car.userData.wheels||[]).forEach(w=>{if(w.front)w.steering.rotation.y=-curTurn*.3;w.spin.rotation.x+=P.v/w.radius*dt})}
  if(P.onFoot){const d=6.6,horizontal=Math.cos(P.footPitch)*d;cam.position.set(P.x-Math.sin(P.footYaw)*horizontal,P.y+1.15+Math.sin(P.footPitch)*d,P.z+Math.cos(P.footYaw)*horizontal);cam.lookAt(P.x,P.y+1.12,P.z);cam.fov=67}
  else if(S.driveView==="Bumper"){
    const fx=Math.sin(P.ang),fz=-Math.cos(P.ang),nose=P.car.userData.collisionHalfLength+.45;
    cam.position.set(P.x+fx*nose,P.y+.95,P.z+fz*nose);cam.lookAt(P.x+fx*40,P.y+.8,P.z+fz*40);cam.fov=72+Math.abs(P.v)*.12;
  }else{
    const wide=S.driveView==="Wide",yaw=P.ang+driveCamOrbit,distance=wide?14:9;
    cam.position.set(P.x-Math.sin(yaw)*distance,P.y+(wide?6.2:4)+Math.abs(P.v)*.01,P.z+Math.cos(yaw)*distance);
    cam.lookAt(P.x,P.y+1.2,P.z);cam.fov=62+Math.abs(P.v)*.25;
  }
  cam.updateProjectionMatrix();if(!racing)updateInteractionUI();
  updateEngine(engine.revs);
}
function idle(dt){
  garageDoorAngle+=clamp((garageDoor?1:0)-garageDoorAngle,-dt*1.5,dt*1.5);
  if(sel===0)P.car.userData.visual.userData.setDoor?.(garageDoorAngle);
  if(orbitAuto&&dragX===null)orbit+=dt*.12;if(!garageReturn)P.v=0;P.car.rotation.set(0,0,0);
  (P.car.userData.wheels||[]).forEach(w=>{if(w.front)w.steering.rotation.y=0});
  cam.fov=55;
  const cargo=sel===1&&cargoZoom;
  const showroomRadius=cargo?Math.max(3.85,3.6/cam.aspect):Math.max(6.5,6.8/(2*Math.tan(cam.fov*Math.PI/360)*Math.max(cam.aspect,.01))),horizontal=Math.cos(orbitPitch)*showroomRadius;
  const stageRect=$("vehicleStage").getBoundingClientRect(),unitsPerPixel=2*showroomRadius*Math.tan(cam.fov*Math.PI/360)/innerHeight,
    panelRect=document.querySelector(".garage-panel").getBoundingClientRect(),panelOverlaps=panelRect.left<stageRect.right&&panelRect.right>stageRect.left,
    previewTop=stageRect.top+(innerWidth<=720?36:0),previewBottom=panelOverlaps?Math.min(stageRect.bottom,panelRect.top):stageRect.bottom,
    previewCenterY=(previewTop+previewBottom)/2,stageShiftX=(innerWidth/2-(stageRect.left+stageRect.width/2))*unitsPerPixel,
    stageShiftY=innerWidth<=720?(previewCenterY-innerHeight/2)*unitsPerPixel:0,
    rightX=Math.cos(orbit),rightZ=-Math.sin(orbit),upX=-Math.sin(orbit)*Math.sin(orbitPitch),upY=Math.cos(orbitPitch),upZ=-Math.cos(orbit)*Math.sin(orbitPitch),
    shiftX=rightX*stageShiftX+upX*stageShiftY,shiftY=upY*stageShiftY,shiftZ=rightZ*stageShiftX+upZ*stageShiftY;
  cam.position.set(P.x+Math.sin(orbit)*horizontal+shiftX,P.y+(cargo?1.13:.8)+Math.sin(orbitPitch)*showroomRadius+shiftY,P.z+Math.cos(orbit)*horizontal+shiftZ);cam.lookAt(P.x+shiftX,P.y+(cargo?1.13:.8)+shiftY,P.z+shiftZ);
  cam.updateProjectionMatrix();
}
function world(dt){
  const inGarage=state==="menu",inRace=mode==="career"&&race.active&&!inGarage;
  const visual=P.car.userData.visual.userData;
  if(visual.animatePanels){
    if(!boarding)visual.animatePanels(dt,inGarage);
    if(!inGarage&&suvPanels.size){suvPanels.clear();cargoZoom=false}
  }
  const raceSky=(RACE_LEVELS[level-1]||RACE_LEVELS[0]).sky;
  sc.background.setHex(inGarage?0x111824:inRace?raceSky:SKY);sc.fog.color.setHex(inGarage?0x111824:inRace?raceSky:SKY);sc.fog.near=inGarage?28:inRace?190:100;sc.fog.far=inGarage?52:inRace?460:560;
  const freeWorld=!inGarage&&!inRace,activeCity=freeWorld?WorldManager.cityAt(P.x,P.z):null;
  updateDaylight(freeWorld,state==="play"?dt:0,cam,activeCity?.biome);
  ground.visible=freeWorld;WorldManager.setVisible(freeWorld,cam.position.x,cam.position.z,sc.fog.far+32);raceArena.visible=inRace;showroomStage.visible=inGarage;showroomLights.visible=inGarage;
  if(!inGarage&&!boarding)P.car.userData.visual.userData.setDoor?.(0);
  if(!inGarage&&P.onFoot&&P.parked){P.car.position.set(P.parked.x,P.parked.y,P.parked.z);P.car.rotation.y=-P.parked.ang;P.car.rotation.z=-(P.parked.turn||0)*.06}
  else P.car.position.set(P.x,P.y,P.z);
  P.car.visible=true;playerAvatar.group.visible=!inGarage&&!inRace&&(P.onFoot||!!boarding)&&(state==="play"||state==="paused");
  if(playerAvatar.group.visible&&!boarding){playerAvatar.group.position.set(P.x,P.y+(P.v>.1?Math.abs(Math.sin(P.walkPhase*2))*.035:0),P.z);playerAvatar.group.rotation.y=-P.ang}
  showroomStage.position.set(P.x,P.y,P.z);showroomLights.position.set(P.x,P.y,P.z);
  const shadowPose=freeWorld&&P.onFoot&&P.parked?P.parked:P;
  showroomShadow.position.set(shadowPose.x,shadowPose.y+(inGarage?.006:.18),shadowPose.z);
  showroomShadow.rotation.set(-Math.PI/2,0,inGarage?0:-shadowPose.ang);
   T.forEach(t=>{t.m.visible=!inRace&&(state==="play"||state==="paused")&&t.active;t.m.position.set(t.x,0,t.z);t.m.rotation.y=-t.ang});
   race.rivals.forEach(r=>{r.m.visible=inRace&&(state==="play"||state==="paused"||state==="racecomplete")});
   pedestrians.forEach(p=>{p.group.visible=!inRace&&(state==="play"||state==="paused")&&p.active});
  PLACES.forEach(p=>{
    const visible=freeWorld&&p.bounds.distanceToPoint(cam.position)<sc.fog.far+32;
    if(p.pad)p.pad.visible=visible;
    if(p.mesh)p.mesh.visible=visible;
  });
  allBlds.forEach(b=>{if(b.group){b.group.position.set(b.cx,0,b.cz);b.group.visible=!inGarage&&!inRace&&!!activeCity&&b.cityId===activeCity.id&&Math.hypot(b.cx-P.x,b.cz-P.z)<430}});
}
function frame(t){
  requestAnimationFrame(frame);
  if(state!=="play"||!$("mapOv").classList.contains("hide"))silenceEngine();
  const dt=Math.min(.25,(t-last)/1000||0);last=t;
  if(toastT>0){toastT-=dt;if(toastT<=0)$("toast").style.opacity=0}
  if(state==="loading")processWorldLoad();
  if(state==="play"&&$("mapOv").classList.contains("hide")){
    const steps=Math.max(1,Math.ceil(dt/.05)),stepDt=dt/steps;
    for(let i=0;i<steps&&state==="play";i++)step(stepDt);
    if(mode==="free"&&roadbook){
      const result=roadbook.update(P,dt);
      if(result){S.cash+=result.payout;saveRoute();toast(result.message)}
      const guide=roadbook.guidance;
      $("navHint").hidden=!guide;document.body.classList.toggle("road-guided",!!guide);
      if(guide){
        $("navStep").textContent=roadbook.active.name;
        $("navTarget").textContent=guide.road;
        $("navDistance").textContent=C13Roadbook.formatDistance(guide.metres);
        const angle=Math.atan2(guide.lookAhead.x-P.x,P.z-guide.lookAhead.z)-P.ang;
        $("navBearing").style.transform="rotate("+angle+"rad)";
      }
    }else{$("navHint").hidden=true;document.body.classList.remove("road-guided")}
  }else if(state==="menu")idle(dt);
  world(dt);R.render(sc,cam);
  mapDrawTimer-=dt;
  if(mapDrawTimer<=0){
    mapDrawTimer=.1;
    if(state==="play"&&!$("miniButton").classList.contains("hide"))drawMap($("mini"),240);
    if(state==="play"&&!$("mapOv").classList.contains("hide"))drawMap($("bigmap"),17000,true);
  }
}
setCar(Number.isInteger(reviewCar)&&reviewCar>=0&&reviewCar<CARS.length?reviewCar:reviewView?2:S.lastCar);drawGarage();requestAnimationFrame(frame);
})();
