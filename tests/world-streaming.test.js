const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const THREE=require("../vendor/three.min.js");
const noop=()=>{};
const paint=new Proxy({}, {get:()=>noop});
const context={window:{},document:{createElement:()=>({getContext:()=>paint})}};
for(const file of ["vehicle-system.js","crescent-bay.js","naral-harbour.js","island-plane.js","world-system.js","roadbook.js"]){
  const filename=path.join(__dirname,"..",file);
  vm.runInNewContext(fs.readFileSync(filename,"utf8"),context,{filename});
}
const scene=new THREE.Scene();
const systems=context.window;
const world=systems.C13WorldSystem.create(THREE,scene);
const collider=systems.C13VehicleSystem.Collision;

function contains(s,x,z,pad){
  if(s.passage)return false;
  const dx=x-s.x,dz=z-s.z;
  if(s.radius)return dx*dx+dz*dz<(s.radius+pad)**2;
  const angle=s.angle||0,cos=Math.cos(angle),sin=Math.sin(angle);
  return Math.abs(dx*cos-dz*sin)<s.w/2+pad&&Math.abs(dx*sin+dz*cos)<s.d/2+pad;
}

test("spatial queries match world solids across city, highway and bin boundaries",()=>{
  for(const [i,s] of world.solids.entries()){
    for(const pad of [0,1.5,21]){
      const x=s.x+Math.cos(i)*pad,z=s.z+Math.sin(i)*pad;
      assert.equal(world.solidAt(x,z,pad),world.solids.some(other=>contains(other,x,z,pad)));
    }
  }
  for(const s of world.solids.filter((_,i)=>i%93===0)){
    const from={x:s.x-74,z:s.z+12,angle:0.23,halfLength:2.3,halfWidth:1.2};
    const to={...from,x:s.x+38,z:s.z-6,angle:-0.17};
    let first=null;
    for(const other of world.solids){
      if(other.passage)continue;
      // Reject only solids whose bounding disk is outside the entire journey.
      const reach=120+(other.radius||Math.hypot(other.w,other.d)/2);
      if(Math.hypot(other.x-from.x,other.z-from.z)>reach)continue;
      let t;
      if(other.radius)t=collider.sweptCircle(from,to,other);
      else{
        const wall={x:other.x,z:other.z,halfLength:other.d/2,halfWidth:other.w/2,angle:-(other.angle||0)};
        t=collider.sweptBoxes(from,to,wall,wall);
      }
      if(t!==null&&(first===null||t<first))first=t;
    }
    assert.equal(world.vehicleSolidSweep(from,to),first);
  }
});

test("every region becomes visible on arrival and distant scenery drops out",()=>{
  for(const city of world.cities){
    world.setVisible(true,city.x,city.z,592);
    assert.ok(world.root.getObjectByName(city.name).visible);
    assert.ok(world.root.children.some(group=>!group.visible));
  }
  for(const [index,road] of world.highways.entries()){
    world.setVisible(true,(road.a.x+road.b.x)/2,(road.a.z+road.b.z)/2,592);
    assert.ok(world.root.getObjectByName("Highway "+(index+1)).visible);
  }
  world.setVisible(false);
  assert.equal(world.root.visible,false);
});

test("free-drive daylight follows the camera and restores showroom lights",()=>{
  const sun=new THREE.DirectionalLight(0xffd39b);
  const fill=new THREE.HemisphereLight(0xffe4bd,0x66523c);
  const camera=new THREE.PerspectiveCamera();
  scene.fog=new THREE.Fog(0xffffff,100,560);
  camera.position.set(952,4,1680);
  const original=sun.position.clone();
  const daylight=systems.C13WorldSystem.createDaylight(THREE,scene,sun,fill);
  daylight(true,1,camera,"coastal");
  const sky=scene.getObjectByName("Open road sky");
  assert.ok(sky.visible&&sky.position.equals(camera.position));
  const firstColor=sun.color.getHex();
  daylight(true,270,camera,"alpine");
  assert.notEqual(sun.color.getHex(),firstColor);
  daylight(false,0,camera);
  assert.equal(sky.visible,false);
  assert.ok(sun.position.equals(original));
  assert.equal(sun.color.getHex(),0xffd39b);
  assert.equal(fill.color.getHex(),0xffe4bd);
});

test("Crescent Bay can be reached by local roads after landing on Konkan Coast",()=>{
  const coast=world.cities.find(c=>c.id==="coast");
  const [bay]=coast.landmarks;
  assert.equal(coast.landmarks.length,1);
  assert.equal(coast.layout.buildingPlots.length,0);
  assert.ok(world.root.getObjectByName("Crescent Bay waterfront").children.length>0);
  assert.ok(world.waterAt(coast.x-570,coast.z));
  assert.equal(world.waterAt(coast.x+200,coast.z+200),false);
  const sites=[{id:"crescent-bay",name:bay.name,x:bay.worldX,z:bay.worldZ}];
  const routes=context.C13Roadbook.create(world,sites,(x,z)=>world.solidAt(x,z,2.8)||world.waterAt(x,z),null,coast);
  assert.ok(routes.destinations.some(d=>d.id==="crescent-bay"));
});

test("only Naral has a road crossing and all four transport terminals have local road access",()=>{
  assert.equal(world.lands.length,4);
  assert.equal(world.highways.length,1);
  const mainland=world.lands.find(l=>l.id==="metro");
  const coast=world.lands.find(l=>l.id==="coast");
  const small=world.lands.filter(l=>l.id==="naral"||l.id==="beacon");
  assert.ok(small.every(l=>l.rx*l.rz<coast.rx*coast.rz));
  assert.ok(coast.rx*coast.rz<mainland.rx*mainland.rz);
  assert.equal(world.waterAt(1520,80),false);
  assert.equal(world.waterAt(1520,115),true);
  const ports=world.lands.filter(l=>l.dock);
  assert.equal(ports.length,4);
  const sites=ports.map(l=>({...l.port,id:"port-"+l.id,name:l.name}));
  for(const l of ports){
    assert.equal(world.landAt(l.port.x,l.port.z).id,l.id);
    const routes=context.C13Roadbook.create(world,sites,(x,z)=>world.waterAt(x,z)||world.solidAt(x,z,2.8),null,l);
    assert.deepEqual(Array.from(routes.destinations.filter(d=>d.id.startsWith("port-")),d=>d.id),l.id==="metro"||l.id==="naral"?["port-metro","port-naral"]:["port-"+l.id]);
    assert.equal(routes.destinations.some(d=>d.id==="naral"),l.id==="metro"||l.id==="naral");
  }
});

test("Naral harbour has two liners, a passenger launch, a walkable quay and a market accessible from the bridge",()=>{
  const port=world.lands.find(l=>l.id==="naral").port;
  for(const name of ["Konkan Star cruise liner","Monsoon Pearl cruise liner","Naral passenger launch"])
    assert.ok(world.root.getObjectByName(name));
  assert.equal(world.waterAt(port.x+48,port.z+145),false);
  assert.equal(world.waterAt(port.x+66,port.z+145),true);
  const market=world.cities.find(c=>c.id==="naral").landmarks[0];
  const book=context.C13Roadbook.create(world,[{id:"market",name:market.name,x:market.worldX,z:market.worldZ}],(x,z)=>world.solidAt(x,z,2.8)||world.waterAt(x,z));
  assert.ok(book.destinations.some(d=>d.id==="market"));
});
