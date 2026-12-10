/* The Kestrel R uses a front-hinged canopy to clear its wide side sills. */
function buildKestrel(T,look,environment){
  const root=new T.Group(), canopy=new T.Group();
  canopy.name="Hinged canopy";canopy.position.set(0,.48,-.94); root.add(canopy);
  const metal=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness,envMap:environment,envMapIntensity:.62,side:T.DoubleSide});
  const body=metal(look.color??0xfa4622,.36,({matte:.64,gloss:.15,pearl:.19,metallic:.24})[look.paintFinish]??.24);
  const carbon=metal(0x22272c,.24,.45),glass=metal(0x304953,.53,.16),ivory=metal(0xfff3d1,.12,.28);
  const rim=metal(look.wheelColor==="body"?body.color:look.wheelColor??0xc5a465,.66,.28),rubber=metal(0x16191b,0,.85),rotor=metal(0x555c60,.55,.37);
  const lamp=new T.MeshBasicMaterial({color:0xe7ffff}),tail=new T.MeshBasicMaterial({color:0xff3026});
  function loft(rows,material,parent=root,omit=()=>false){
    const n=rows[0].length,indices=[],geo=new T.BufferGeometry();
    for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){
      if(omit(j,i))continue;
      const a=j*n+i,b=j*n+(i+1)%n;indices.push(a,b,b+n,a,b+n,a+n);
    }
    const last=(rows.length-1)*n;
    for(let i=1;i<n-1;i++)indices.push(0,i+1,i,last,last+i,last+i+1);
    geo.setAttribute("position",new T.Float32BufferAttribute(rows.flat(2),3));geo.setIndex(indices);geo.computeVertexNormals();
    const mesh=new T.Mesh(geo,material);parent.add(mesh);
    if(parent===canopy)mesh.position.copy(canopy.position).multiplyScalar(-1);
    return mesh;
  }
  function hull(rows,m,x=0,parent=root,omit){
    return loft(rows.map(([z,w,b,t])=>[[1,.27],[.91,.73],[.66,.96],[0,1],[-.66,.96],[-.91,.73],[-1,.27],[-.87,0],[.87,0]].map(([a,y])=>[x+w*a,b+(t-b)*y,z])),m,parent,omit);
  }
  function box(x,y,z,w,h,d,m,parent=root){
    const part=new T.Mesh(new T.BoxGeometry(w,h,d),m);part.position.set(x,y,z);parent.add(part);return part;
  }
  hull([[-2.39,.93,.11,.16],[-1.85,.99,.10,.23],[-.6,.91,.09,.23],[.7,.92,.09,.22],[2.16,1.02,.13,.32]],carbon);
  hull([[-2.3,.48,.17,.27],[-2.05,.61,.16,.35],[-1.46,.67,.20,.45],[-.85,.74,.21,.54],[-.3,.84,.22,.61],[.64,.86,.20,.67],[1.3,.78,.25,.66],[2.11,.76,.33,.52]],body,0,root,(j,i)=>j>=3&&j<=4&&(i===2||i===3));
  hull([[-.95,.22,.47,.52],[-.74,.50,.48,.65],[-.33,.57,.51,.89],[.04,.55,.55,1.03],[.39,.48,.55,1.04],[.70,.37,.55,.91],[1.09,.16,.55,.66]],glass,0,canopy,(j,i)=>i===7);
  hull([[-.30,.034,.885,.905],[.04,.05,1.022,1.045],[.39,.05,1.035,1.057],[.76,.07,.865,.90],[1.06,.09,.65,.68]],body,0,canopy);
  const stripe=hull([[-2.30,.06,.266,.274],[-2.05,.072,.348,.358],[-1.46,.09,.448,.46],[-.90,.10,.528,.54]],ivory);stripe.visible=look.decal!=="none";
  box(0,.28,0,1.02,.08,1.45,carbon);box(0,.36,.06,.44,.10,.48,carbon);
  box(0,.54,.33,.46,.46,.10,carbon).rotation.x=.25;
  const steeringWheel=new T.Mesh(new T.TorusGeometry(.13,.023,8,24),carbon);steeringWheel.position.set(0,.59,-.34);root.add(steeringWheel);
  root.userData.wheels=[];
  for(const s of [-1,1]){
    for(const z of [-1.4,1.34]){
      const steering=new T.Group(),spin=new T.Group();steering.position.set(s*.88,.39,z);root.add(steering);steering.add(spin);
      root.userData.wheels.push({steering,spin,front:z<0,radius:.39});
      function disc(radius,depth,x,m){const part=new T.Mesh(new T.CylinderGeometry(radius,radius,depth,48),m);part.rotation.z=Math.PI/2;part.position.x=x;spin.add(part)}
      disc(.39,.285,0,rubber);disc(.296,.023,s*.151,rotor);disc(.068,.045,s*.187,carbon);
      for(let k=0;k<10;k++){const a=k*Math.PI/5;box(s*.177,.175*Math.cos(a),.175*Math.sin(a),.023,.24,.031,rim,spin).rotation.x=a+.08}
      const arch=[];for(let i=0;i<=26;i++){const a=-.30+(Math.PI+.6)*i/26;arch.push([[.62,.404],[1.045,.404],[1.052,.437],[.989,.468],[.79,.482],[.60,.428]].map(([x,r])=>[s*x,.39+r*Math.sin(a),z+r*Math.cos(a)]))}
      loft(arch,body);
    }
    hull([[-.87,.08,.17,.38],[-.64,.14,.16,.48],[-.17,.16,.16,.43],[.38,.145,.15,.34],[.87,.12,.20,.54]],body,s*.82);
    hull([[.37,.105,.20,.33],[.62,.145,.21,.46],[.85,.12,.23,.51]],carbon,s*.82);
    hull([[-2.24,.095,.17,.30],[-2.04,.145,.19,.42],[-1.72,.18,.30,.64],[-1.48,.16,.49,.80]],body,s*.80);
    for(const dx of [.79,.85])hull([[-2.15,.011,.35,.365],[-2.03,.014,.43,.445],[-1.79,.011,.593,.609]],lamp,s*dx);
    box(s*.53,.69,1.9,.046,.56,.14,carbon);box(s*1.08,.965,1.96,.032,.19,.46,body);
    box(s*.64,.53,2.115,.39,.035,.025,tail);box(s*.635,.71,-.32,.24,.027,.052,carbon);
    hull([[-.44,.05,.69,.73],[-.39,.095,.68,.76],[-.26,.075,.69,.75]],body,s*.77);
  }
  for(const x of [-.68,-.34,0,.34,.68])box(x,.18,1.9,.027,.18,.58,carbon);
  hull([[1.74,1.07,.92,.945],[1.85,1.07,.91,.96],[2.16,1.07,.97,.99]],carbon);
  root.userData.setDoor=fraction=>{canopy.rotation.x=-1.35*fraction};
  return root;
}
