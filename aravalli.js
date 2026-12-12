/* Metres, with the front axle towards negative Z. Moving panels own their trim and glazing. */
function buildAravalli(T,look,env){
  const root=new T.Group(), hinges={}, targets={}, openness={};
  const material=(color,metalness=.1,roughness=.45)=>new T.MeshStandardMaterial({color,metalness,roughness,envMap:env,envMapIntensity:.5,side:T.DoubleSide});
  const paint=material(look.color??0x667966,.3,({gloss:.15,pearl:.21,matte:.7})[look.paintFinish]??.35);
  const cream=material(look.roof==="body"?paint.color:look.roof==="black"?0x272d30:0xe6dfc7);
  const trim=material(0x323634),dark=material(0x191e20),upholstery=material(look.interiorColor??0x9e7652,0,.84);
  const metal=material(look.wheelColor==="body"?paint.color:look.wheelColor??0xb3ab90,.62,.29),silver=material(0xa6adb0,.6);
  const glass=material(0x526f75,.1,.16);glass.transparent=true;glass.opacity=look.glassTint??.38;glass.depthWrite=false;
  const white=new T.MeshBasicMaterial({color:0xfff3cc}),amber=material(0xffaa40),red=material(0xa62d28),screen=material(0x315866);
  const cube=new T.BoxGeometry(1,1,1);
  function box(p,m,x,y,z,w,h,d,rx=0){
    const o=new T.Mesh(cube,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.x=rx;p.add(o);return o;
  }
  function cyl(p,m,x,y,z,r,d,axis,n=24){
    const o=new T.Mesh(new T.CylinderGeometry(r,r,d,n),m);o.position.set(x,y,z);
    if(axis==="x")o.rotation.z=Math.PI/2;if(axis==="z")o.rotation.x=Math.PI/2;p.add(o);return o;
  }
  function bar(p,m,a,b,w){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),o=box(p,m,0,0,0,w,A.distanceTo(B),w);
    o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o;
  }
  function panel(p,m,pts){
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pts.flat(),3));geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals();p.add(new T.Mesh(geo,m));
  }
  function hinge(id,x,y,z,angle){
    const g=new T.Group();g.position.set(x,y,z);root.add(g);hinges[id]={g,angle};openness[id]=0;targets[id]=false;return g;
  }
  // Clip the lower edges around both tyres so the rear doors clear the wheel housings.
  function sill(z){
    const dz=Math.min(Math.abs(z+1.38),Math.abs(z-1.36));
    return dz<.55?.49+Math.sqrt(.55*.55-dz*dz):.52;
  }
  function sideSkin(p,s,x,z0,z1,origin){
    const points=[new T.Vector2(z0-origin,1.35),new T.Vector2(z1-origin,1.35)];
    for(let i=0;i<=26;i++){const z=z1+(z0-z1)*i/26;points.push(new T.Vector2(z-origin,sill(z)))}
    const shape=new T.Shape(points),geo=new T.ExtrudeGeometry(shape,{depth:.05,bevelEnabled:false});
    geo.rotateY(-Math.PI/2);const mesh=new T.Mesh(geo,paint);mesh.position.x=x+(s<0?.05:0);p.add(mesh);
  }
  box(root,dark,0,.49,0,1.45,.18,3.55);box(root,trim,0,.62,.60,1.78,.13,2.98);
  box(root,paint,0,1.33,-1.54,1.84,.14,1.34);box(root,paint,0,1.09,-2.14,1.83,.43,.12);
  box(root,trim,0,.67,-2.19,1.98,.18,.22);box(root,silver,0,.55,-2.20,.84,.10,.12);
  // Overlap the lamp panel and bumper with a recessed, solid lower valance.
  box(root,paint,0,.821,-2.136,1.86,.174,.146);
  box(root,dark,0,.81,-2.216,.96,.085,.024);
  for(const s of [-1,1]){
    box(root,paint,s*.903,.84,-2.065,.091,.21,.235);
    box(root,trim,s*.88,.69,-2.058,.16,.15,.24);
  }
  box(root,dark,0,1.13,-2.215,1.12,.28,.032);
  for(let j=0;j<4;j++)box(root,trim,0,1.02+j*.07,-2.24,1.08,.022,.025);
  box(root,cream,0,2.045,.78,1.80,.10,2.70);
  panel(root,glass,[[-.87,1.39,-.90],[.87,1.39,-.90],[.84,2,-.54],[-.84,2,-.54]]);
  const rack=new T.Group();root.add(rack);rack.visible=look.rack!==false;
  for(const s of [-1,1]){
    box(rack,trim,s*.67,2.18,.76,.045,.045,2.24);
    for(const z of [-.25,1.72])box(rack,trim,s*.67,2.13,z,.074,.088,.12);
  }
  for(const z of [-.22,1.68])box(rack,trim,0,2.18,z,1.38,.035,.055);
  root.userData.wheels=[];
  function wheel(p){
    const m=new T.Mesh(new T.TorusGeometry(.353,.106,10,40),dark);m.rotation.y=Math.PI/2;p.add(m);
    cyl(p,dark,0,0,0,.38,.21,"x");cyl(p,metal,0,0,0,.283,.25,"x");
    for(let i=0;i<8;i++){const a=i*Math.PI/4;cyl(p,trim,.131,.202*Math.cos(a),.202*Math.sin(a),.043,.016,"x",12)}
    cyl(p,metal,.143,0,0,.098,.035,"x");
    const lug=new T.InstancedMesh(cube,trim,32),dummy=new T.Object3D();
    for(let i=0;i<32;i++){const a=i*Math.PI/16;dummy.position.set(0,.448*Math.cos(a),.448*Math.sin(a));dummy.rotation.x=a;dummy.scale.set(.218,.032,.062);dummy.updateMatrix();lug.setMatrixAt(i,dummy.matrix)}
    p.add(lug);
  }
  for(const s of [-1,1]){
    sideSkin(root,s,s*.95,-2.16,-.89,0);sideSkin(root,s,s*.95,1.31,2.13,0);
    for(const z of [-1.38,1.36]){
      const steer=new T.Group(),spin=new T.Group();steer.position.set(s*.90,.465,z);root.add(steer);steer.add(spin);
      const face=new T.Group();face.rotation.y=s<0?Math.PI:0;spin.add(face);wheel(face);
      root.userData.wheels.push({steering:steer,spin,front:z<0,radius:.465});
      const arch=new T.Mesh(new T.TorusGeometry(.544,.042,6,24,Math.PI),trim);
      arch.rotation.y=Math.PI/2;arch.position.set(s*.954,.49,z);root.add(arch);
    }
    // The fixed threshold and B-pillar close the body behind the moving door seams.
    box(root,paint,s*.905,.565,-.01,.108,.145,1.76);
    box(root,trim,s*.96,.505,-.01,.16,.085,1.68);
    for(const z of [-.883,.295,1.296]){
      const bottom=sill(z)-.025;
      box(root,paint,s*.916,(bottom+1.36)/2,z,.075,1.36-bottom,.085);
    }
    for(const z of [-1.38,1.36]){
      const liner=new T.Mesh(new T.CylinderGeometry(.515,.515,.15,40),dark);
      liner.rotation.z=Math.PI/2;liner.position.set(s*.746,.465,z);root.add(liner);
    }
    box(root,dark,s*.73,1.15,-2.218,.37,.32,.07);
    cyl(root,white,s*.73,1.15,-2.26,.126,.018,"z");cyl(root,screen,s*.73,1.15,-2.272,.093,.012,"z");
    box(root,amber,s*.73,.94,-2.215,.22,.032,.025);
    bar(root,paint,[s*.90,1.36,-.89],[s*.85,2.01,-.54],.069);
    for(const z of [.29,1.30,2.08])bar(root,z===2.08?paint:trim,[s*.90,1.34,z],[s*.85,2.01,z],.069);
    panel(root,glass,[[s*.90,1.37,1.33],[s*.90,1.37,2.05],[s*.85,1.99,2.05],[s*.85,1.99,1.33]]);
    for(const front of [true,false]){
      const start=front?-.875:.325,end=front?.265:1.284,len=end-start;
      const p=hinge((front?"front":"rear")+(s<0?"Left":"Right"),s*.94,0,start,s*1.29);
      sideSkin(p,s,s*.014,start,end,start);
      const xa=-s*.045,xb=-s*.09,topStart=front?.346:.012;
      panel(p,glass,[[xa,1.36,.015],[xa,1.36,len-.02],[xb,1.99,len-.02],[xb,1.99,topStart]]);
      bar(p,trim,[xb,1.99,topStart],[xb,1.99,len],.042);
      bar(p,trim,[xa,1.35,len-.018],[xb,2,len-.018],.035);
      box(p,trim,-s*.035,1.35,len/2,.085,.052,len);
      box(p,trim,s*.045,1.25,len-.18,.042,.05,.17);
      box(p,upholstery,-s*.065,1.16,len*.5,.055,.23,len*.87);
      box(p,trim,-s*.103,1.10,len*.50,.10,.062,len*.62);
      box(p,silver,-s*.11,1.21,len*.30,.025,.024,.115);
      if(front){box(p,trim,s*.08,1.45,.22,.18,.055,.07);box(p,paint,s*.177,1.50,.22,.17,.12,.19)}
    }
    for(const z of [-.20,.83]) {
      const x=s*.43;box(root,upholstery,x,.84,z,.59,.15,.56);box(root,upholstery,x,1.13,z+.26,.57,.57,.13,.11);
      box(root,upholstery,x,1.53,z+.30,.32,.19,.13);
      for(const edge of [-1,1])box(root,upholstery,x+edge*.265,.92,z,.06,.10,.53);
      for(let k=0;k<4;k++)box(root,trim,x,1.00+k*.084,z+.174+(k*.009),.33,.009,.018);
    }
    box(root,paint,s*.86,1.05,2.10,.19,.59,.10);
    for(const y of [.99,1.17])box(root,red,s*.86,y,2.17,.12,.12,.03);
  }
  box(root,trim,0,1.17,-.70,1.68,.19,.31);box(root,screen,0,1.27,-.57,.29,.17,.028);
  for(const x of [-.72,-.20,.20,.72])box(root,dark,x,1.18,-.535,.13,.055,.025);
  const sw=new T.Mesh(new T.TorusGeometry(.155,.024,8,24),trim);sw.position.set(.43,1.21,-.415);sw.rotation.x=-.29;root.add(sw);
  bar(root,trim,[.43,1.20,-.415],[.43,1.13,-.65],.055);
  box(root,dark,0,.84,-.12,.20,.29,.66);box(root,silver,0,1.02,-.29,.034,.12,.035);
  box(root,trim,0,.73,1.62,1.67,.09,.94);
  for(let j=-4;j<=4;j++)box(root,dark,j*.16,.782,1.66,.026,.015,.72);
  box(root,trim,0,.66,2.16,1.94,.17,.20);
  for(const s of [-1,1]){
    box(root,trim,s*.78,.89,1.66,.17,.25,.71);
    box(root,silver,s*.66,.807,1.99,.09,.019,.052);
  }
  const gate=hinge("tailgate",-.78,0,2.12,-1.66);
  // Fixed D-pillars taper from the rear quarters to the tailgate aperture.
  for(const s of [-1,1]){
    const outer=[s*.94,1.34,2.137],upper=[s*.881,2.012,2.121];
    panel(root,paint,[outer,upper,[s*.764,2.012,2.121],[s*.764,1.34,2.137]]);
    panel(root,paint,[[s*.90,1.34,2.047],[s*.85,2.012,2.047],upper,outer]);
    box(root,dark,s*.768,1.65,2.082,.036,.68,.045);
  }
  box(root,paint,0,2.014,2.087,1.76,.056,.092);
  box(root,trim,0,.757,2.09,1.62,.074,.12);
  for(const s of [-1,1])box(root,paint,s*.862,.754,2.09,.184,.095,.12);
  box(gate,paint,.78,1.08,0,1.54,.61,.084);box(gate,trim,.78,1.10,-.055,1.46,.46,.032);
  box(gate,trim,.78,1.36,0,1.53,.045,.075);box(gate,trim,.78,1.985,0,1.54,.042,.07);
  for(const x of [.04,1.52])box(gate,paint,x,1.66,0,.064,.65,.08);
  box(gate,glass,.78,1.67,0,1.46,.608,.024);
  for(const x of [.073,1.487])box(gate,dark,x,1.67,.014,.026,.616,.028);
  for(const y of [1.374,1.968])box(gate,dark,.78,y,.014,1.44,.024,.028);
  box(gate,trim,1.39,1.23,.058,.158,.041,.045);
  const rubber=material(0x212222,0,.94),tread=material(0x2a2b29,0,.91);
  box(gate,dark,.78,1.22,.074,.23,.31,.085);
  cyl(gate,trim,.78,1.24,.128,.128,.13,"z");
  const spare=new T.Group();spare.position.set(.78,1.24,.225);gate.add(spare);
  // Revolve a rounded all-terrain casing around the rear-facing axle.
  function revolved(profile,m){
    const geometry=new T.LatheGeometry(profile.map(([r,z])=>new T.Vector2(r,z)),56);
    const part=new T.Mesh(geometry,m);part.rotation.x=Math.PI/2;spare.add(part);
  }
  revolved([[.253,-.096],[.308,-.119],[.381,-.115],[.432,-.089],
    [.452,-.058],[.453,.058],[.432,.089],[.381,.115],[.308,.119],
    [.253,.096],[.253,-.096]],rubber);
  const blocks=new T.InstancedMesh(cube,tread,44*4),stamp=new T.Object3D();
  for(let row=0;row<4;row++){
    const shoulder=row===0||row===3;
    for(let i=0;i<44;i++){
      const a=(i+(row%2)*.48)*Math.PI/22,r=shoulder?.445:.454;
      stamp.position.set(-r*Math.sin(a),r*Math.cos(a),(row-1.5)*.046);
      stamp.rotation.set(0,0,a);stamp.rotateY(row<2?.32:-.32);
      stamp.scale.set(.047,shoulder?.022:.016,.046);stamp.updateMatrix();
      blocks.setMatrixAt(row*44+i,stamp.matrix);
    }
  }
  spare.add(blocks);
  revolved([[.263,.087],[.269,.111],[.263,.125],[.247,.125],[.226,.074],[.216,.062]],metal);
  const dish=new T.Shape();dish.absarc(0,0,.228,0,Math.PI*2,false);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,hole=new T.Path();
    hole.absellipse(.165*Math.cos(a),.165*Math.sin(a),.033,.047,0,Math.PI*2,true,a);
    dish.holes.push(hole);
  }
  const centre=new T.Mesh(new T.ExtrudeGeometry(dish,{depth:.012,bevelEnabled:false,curveSegments:12}),metal);
  centre.position.z=.057;spare.add(centre);
  cyl(spare,dark,0,0,.027,.228,.024,"z",48);
  cyl(spare,trim,0,0,.081,.069,.036,"z");
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5;
    cyl(spare,silver,.093*Math.cos(a),.093*Math.sin(a),.082,.015,.025,"z",6);
  }
  root.userData.setDoor=fraction=>{hinges.frontRight.g.rotation.y=hinges.frontRight.angle*fraction};
  root.userData.inspect=(id,open)=>{if(id in targets)targets[id]=open};
  root.userData.animatePanels=(dt,garage)=>{
    for(const [id,{g,angle}] of Object.entries(hinges)){
      if(!garage){targets[id]=false;openness[id]=0}
      const delta=Number(targets[id])-openness[id];
      openness[id]+=Math.sign(delta)*Math.min(Math.abs(delta),dt*1.7);
      const t=openness[id];g.rotation.y=angle*t*t*(3-2*t);
    }
  };
  return root;
}
