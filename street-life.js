/* Home and street bicycles use the same world coordinates as the driving simulation. */
function buildPlayerHome(T,scene){
  const x=982,z=119,group=new T.Group(),roof=new T.Group(),barriers=[];
  group.position.set(x,0,z);group.add(roof);scene.add(group);
  function box(px,y,pz,w,h,d,color,solid=false,parent=group){
    const part=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}));
    part.position.set(px,y,pz);parent.add(part);
    if(solid)barriers.push({x:x+px,z:z+pz,w,d});
    return part;
  }
  box(0,.02,0,15,.1,12,0xd8bb91);box(0,.015,-15,26,.08,18,0xb5ada1);
  box(0,1.65,6,15,3.3,.25,0xf0d6ac,true,roof);
  for(const side of [-1,1]){
    box(side*7.5,1.65,0,.25,3.3,12,0xf1d7b1,true);
    box(side*4.5,.55,-6,6,1.1,.25,0xeee0c5,true);
    box(side*4.5,1.9,-6,6,1.6,.1,0x84a9af);
    box(side*4.5,2.97,-6,6,.58,.25,0xeee0c5);
    box(side*1.55,1.55,-6,.15,3.1,.35,0x775037,true);
  }
  box(0,3.38,0,16,.35,13,0xa94f35,false,roof);
  box(-5,.3,2,3.1,.6,4.8,0x794831,true);box(-5,.72,2,3.12,.3,4.8,0x398580);
  box(-5,.94,3.65,2.25,.16,.72,0xf2e8cd);
  box(5,.45,1,2,.85,3.8,0x346668,true);box(5.85,1,1,.3,1,3.8,0x285256);
  box(2.9,.4,1,1.2,.8,2,0x975f3f,true);box(0,.09,-.4,3.7,.04,5,0xbb7748);
  const paths=[[-49,-8],[9,50]].map(([start,end])=>{
    const center=(start+end)/2;
    box(center,.06,-21,end-start,.12,2.6,0xcdbba0);
    box(center,.08,-22.26,end-start,.16,.13,0xe4d8be);
    return {min:x+start,max:x+end,z:z-21};
  });
  return {x,z,group,roof,barriers,paths,inside:(px,pz)=>Math.abs(px-x)<8&&Math.abs(pz-z)<6.8};
}
function makeStreetBicycle(T){
  const bike=new T.Group(),wheels=[],up=new T.Vector3(0,1,0);
  function tube(a,b,r,color,parent=bike){
    const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start);
    const mesh=new T.Mesh(new T.CylinderGeometry(r,r,delta.length(),8),new T.MeshLambertMaterial({color}));
    mesh.position.copy(start).lerp(end,.5);mesh.quaternion.setFromUnitVectors(up,delta.normalize());parent.add(mesh);
  }
  for(const z of [-.76,.76]){
    const steering=new T.Group(),spin=new T.Group();steering.position.set(0,.36,z);bike.add(steering);steering.add(spin);
    const tire=new T.Mesh(new T.TorusGeometry(.33,.035,8,24),new T.MeshLambertMaterial({color:0x27282a}));tire.rotation.y=Math.PI/2;spin.add(tire);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;tube([0,0,0],[0,.32*Math.sin(a),.32*Math.cos(a)],.009,0xc1c6be,spin)}
    wheels.push({steering,spin,front:z<0,radius:.36});
  }
  const rear=[0,.36,.76],pedal=[0,.35,.06],seat=[0,.91,.21],head=[0,.94,-.48];
  for(const [a,b] of [[rear,pedal],[rear,seat],[pedal,seat],[seat,head],[pedal,head],[head,[0,.36,-.76]]])tube(a,b,.037,0xe98a28);
  tube(head,[0,1.11,-.54],.03,0x9caaaa);tube([-.32,1.11,-.54],[.32,1.11,-.54],.03,0x323537);
  tube([0,.94,.08],[0,.94,.36],.08,0x292929);tube([-.18,.35,.06],[.18,.35,.06],.027,0x383936);
  Object.assign(bike.userData,{wheels,trafficKind:"bicycle",collisionHalfWidth:.36,collisionHalfLength:1.13});return bike;
}
/* Batch the detailed character surfaces into one mesh per animated joint. */
function createStreetPeople(T){
  const cache=new Map(),material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  function bake(joint){
    const positions=[],normals=[],colors=[],indices=[];
    for(const part of joint.children){
      if(!part.isMesh)continue;
      const g=part.geometry,pos=g.attributes.position,n=g.attributes.normal,start=positions.length/3;
      for(let i=0;i<pos.count;i++){
        positions.push(pos.getX(i)+part.position.x,pos.getY(i)+part.position.y,pos.getZ(i)+part.position.z);
        normals.push(n.getX(i),n.getY(i),n.getZ(i));colors.push(part.material.color.r,part.material.color.g,part.material.color.b);
      }
      if(g.index)for(const i of g.index.array)indices.push(start+i);
      else for(let i=0;i<pos.count;i++)indices.push(start+i);
    }
    const geometry=new T.BufferGeometry();geometry.setIndex(indices);
    for(const [key,array] of [["position",positions],["normal",normals],["color",colors]])geometry.setAttribute(key,new T.Float32BufferAttribute(array,3));
    return new T.Mesh(geometry,material);
  }
  return function build(index){
    const p=streetResidents[index%streetResidents.length];
    if(!cache.has(p)){
      const rig=makeResident(T,p),group=new T.Group();group.name=p.name;group.add(bake(rig.group));
      for(const bone of [...rig.legs,...rig.arms]){const joint=new T.Group();joint.position.copy(bone.position);joint.add(bake(bone));group.add(joint)}
      const bounds=new T.Box3().setFromObject(group),scale=p.height/(bounds.max.y-bounds.min.y);
      for(const child of group.children)child.position.y-=bounds.min.y;
      group.scale.set(scale*p.build,scale,scale);cache.set(p,group);
    }
    const group=cache.get(p).clone();return {group,legs:group.children.slice(1,3),arms:group.children.slice(3,5)};
  };
}
