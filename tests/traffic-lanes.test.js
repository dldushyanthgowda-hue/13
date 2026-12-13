const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const lanes=vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../traffic-lanes.js"),"utf8")+"\nC13TrafficLanes");
const route=lanes.lane({x:0,z:0},{x:110,z:0},20);

test("opposite traffic lanes join continuously and fit the bus footprint around both turns",()=>{
  const onRoad=b=>{
    for(const s of [-1,1])for(const f of [-1,1]){
      const z=b.z+b.halfWidth*s*Math.sin(b.angle)-b.halfLength*f*Math.cos(b.angle);
      if(Math.abs(z)>10)return false;
    }
    return true;
  };
  assert(lanes.validate(route,onRoad,()=>null));
  assert.deepEqual(route.pose(0),route.pose(route.length));
  for(let d=0;d<route.length;d+=.4){
    const a=route.pose(d),b=route.pose(d+.4);
    assert(Math.hypot(a.x-b.x,a.z-b.z)<=.401);
    assert(Math.cos(a.angle-b.angle)>.99);
  }
});

test("an obstructed or off-road segment disqualifies the entire traffic lane",()=>{
  assert.equal(lanes.validate(route,()=>true,(a,b)=>a.x<63&&b.x>=63?0.5:null),false);
  assert.equal(lanes.validate(route,b=>b.x<105,()=>null),false);
});
