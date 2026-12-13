/* Regional high-wing passenger plane. Model faces -Z, with the boarding door on the left. */
function createIslandPlane(T){
  const plane=new T.Group(),white=new T.MeshStandardMaterial({color:0xe9e8db}),blue=new T.MeshStandardMaterial({color:0x24607a}),glass=new T.MeshStandardMaterial({color:0x223947}),rubber=new T.MeshStandardMaterial({color:0x242626});
  const cube=new T.BoxGeometry(1,1,1),ball=new T.SphereGeometry(1,20,12);
  function part(geo,m,x,y,z,w,h,d,parent=plane){
    const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o;
  }
  part(ball,white,0,2.2,0,1.24,1.12,6.5);
  part(ball,glass,0,2.52,-3.94,.98,.82,1.56);
  part(ball,blue,0,1.7,-.1,1.23,.65,5.95);
  part(ball,white,0,3.15,-.34,8.1,.17,1.36);
  part(ball,blue,0,2.48,5.27,3.18,.12,.86);
  part(ball,blue,0,3.3,5.48,.13,1.44,1.02).rotation.x=.34;
  const propellers=[];
  for(const side of [-1,1]){
    for(let i=0;i<5;i++){
      const z=-2.1+i*.98,x=1.23*Math.sqrt(1-z*z/42.25);
      part(ball,glass,side*x,2.48,z,.047,.24,.31);
    }
    part(ball,blue,side*2.94,2.91,-.95,.52,.52,1.57);
    const rotor=new T.Group();rotor.position.set(side*2.94,2.91,-2.50);plane.add(rotor);
    part(cube,rubber,0,0,0,.14,2.47,.09,rotor);propellers.push(rotor);
    part(cube,blue,side*.98,.86,.6,.12,1.12,.13);
    part(ball,rubber,side*1.05,.45,.6,.22,.45,.45);
  }
  part(ball,rubber,0,.39,-3.7,.18,.39,.39);
  part(cube,blue,-1.20,2.10,-1.65,.08,1.53,.93);
  part(cube,glass,-1.25,2.51,-1.65,.05,.43,.60);
  return {plane,propellers};
}
