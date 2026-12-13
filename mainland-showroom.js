/* Street-level dealership on the mainland's bridge approach. */
function buildMainlandShowroom(T,scene,cars,createCar,seller){
  const x=982,z=119,group=new T.Group(),barriers=[];
  group.position.set(x,0,z);group.name="Suryanagar Motors";scene.add(group);
  const paint=c=>new T.MeshLambertMaterial({color:c});
  const frame=paint(0x263b3c),tile=paint(0xc7c1af),brass=paint(0xbb945e);
  const glass=new T.MeshStandardMaterial({color:0x86c5ca,transparent:true,opacity:.23,depthWrite:false});
  function box(px,py,pz,w,h,d,m,solid=false){
    const part=new T.Mesh(new T.BoxGeometry(w,h,d),m);part.position.set(px,py,pz);group.add(part);
    if(solid)barriers.push({x:x+px,z:z+pz,w,d});return part;
  }
  box(0,0,0,24,.12,16,tile);box(0,.01,-12,26,.06,9,tile);
  box(0,2.2,8,24,4.4,.35,frame,true);
  for(const s of [-1,1]){
    box(s*12,2.2,0,.23,4.4,16,glass,true);
    box(s*7.2,2.1,-8,9.6,4.2,.16,glass,true);
    for(const f of [-8,0,8])box(s*12,2.2,f,.25,4.4,.25,frame);
    box(s*2.35,2.05,-8,.22,4.1,.22,brass);
  }
  const roof=box(0,4.5,0,25,.26,17,frame);
  function sign(text,w,h,y,depth){
    const canvas=document.createElement("canvas");canvas.width=1024;canvas.height=128;
    const ctx=canvas.getContext("2d");ctx.fillStyle="#203536";ctx.fillRect(0,0,1024,128);
    ctx.fillStyle="#faeac6";ctx.font="bold 69px sans-serif";ctx.textAlign="center";ctx.fillText(text,512,89);
    const part=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas)}));
    part.position.set(0,y,depth);part.rotation.y=Math.PI;group.add(part);
  }
  sign("SURYANAGAR MOTORS",17,1.7,4.4,-8.6);sign("SALES",3,.6,2.4,7.75);
  box(0,.56,4.4,3.8,1.12,1.2,brass,true);
  seller.group.position.set(0,.08,2.5);group.add(seller.group);
  for(const [i,px] of [[0,-6.7],[1,6.7]]){
    const c=cars[i],vehicle=createCar(c,i);vehicle.rotation.y=Math.PI*.18;
    vehicle.position.set(px,.12,-.5);group.add(vehicle);barriers.push({x:x+px,z:z-.5,w:3.7,d:5});
  }
  return {x,z,group,roof,barriers,inside:(px,pz)=>Math.abs(px-x)<11.8&&pz>z-7.9&&pz<z+7.8,
    atSeller:(px,pz)=>Math.hypot(px-x,pz-z-2.5)<5.2};
}
