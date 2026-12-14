const streetResidents=[
  {name:"Meera",height:1.62,look:"Indigo kurta and ochre dupatta",style:"kurta",skin:0xa96f50,hair:0x252025,shirt:0x364e86,pants:0xdac4a2,trim:0xd59939,build:.92,jaw:.88,eyes:1.08,nose:.90},
  {name:"Kabir",height:1.81,look:"Olive field jacket and dark denim",style:"field",skin:0x965e43,hair:0x312722,shirt:0x667252,pants:0x354451,trim:0xb59c74,build:1.08,jaw:1.11,eyes:.96,nose:1.13},
  {name:"Leela",height:1.57,look:"Terracotta sari with a woven border",style:"sari",skin:0xa57959,hair:0x6c6760,shirt:0x842f3b,pants:0xb35038,trim:0xe0b761,build:1.02,jaw:.92,eyes:1.02,nose:1.07},
  {name:"Dev",height:1.74,look:"Striped polo and sand chinos",style:"polo",skin:0x80513b,hair:0x27211e,shirt:0x326a70,pants:0xb49e7d,trim:0xe3dbc1,build:1.03,jaw:1.03,eyes:1.10,nose:1.12},
  {name:"Tara",height:1.68,look:"Plum hoodie and tapered joggers",style:"hood",skin:0xb17e62,hair:0x352623,shirt:0x764764,pants:0x4d4b59,trim:0xe4ccad,build:.91,jaw:.86,eyes:.96,nose:.89},
  {name:"Ravi",height:1.78,look:"Ivory band-collar shirt and charcoal trousers",style:"linen",skin:0x99694f,hair:0x847f75,shirt:0xe1d8bf,pants:0x494a47,trim:0x796647,build:.98,jaw:1.05,eyes:1.02,nose:1.18}
];

function makeResident(T,p){
  const rig=makeAarav(T),root=rig.group;
  const colors=new Map([["Warm umber",p.skin],["Espresso hair",p.hair],["Petrol twill",p.shirt],["Indigo denim",p.pants],["Topstitch",p.trim]]);
  root.traverse(mesh=>{if(mesh.isMesh&&colors.has(mesh.material.name))mesh.material.color.setHex(colors.get(mesh.material.name))});
  for(const mesh of [...root.children]){
    if(!mesh.isMesh)continue;
    if(/Cap |cap brim|Crown|Chest pocket welt|Smile|Nose bridge|Nose tip/.test(mesh.name)||(/Snap|Folded collar/.test(mesh.name)&&p.style!=="field"&&p.style!=="polo")){root.remove(mesh);continue}
    const pos=mesh.geometry.attributes.position;
    if(mesh.name==="Face"){
      const profile=aaravParts.find(part=>part[1]==="Face")[2];
      const curve=new T.CatmullRomCurve3(profile.map(r=>new T.Vector3(r[3],r[1],r[4])));
      const vertices=[],indices=[],segments=96,rings=72;
      const bump=(x,y,cx,cy,wx,wy)=>Math.exp(-(((x-cx)/wx)**2+((y-cy)/wy)**2));
      for(let j=0;j<=rings;j++){
        const t=j/rings,v=curve.getPoint(t),u=t*(profile.length-1),i=Math.min(profile.length-2,Math.floor(u)),z0=profile[i][2]+(profile[i+1][2]-profile[i][2])*(u-i);
        for(let k=0;k<segments;k++){
          const a=2*Math.PI*k/segments,y=v.y,x=v.x*Math.cos(a)*(1+(p.jaw-1)*Math.max(0,Math.min(1,(1.64-y)/.14))),front=Math.max(0,-Math.sin(a));
          const ax=Math.abs(x),nose=p.nose;
          const sculpt=.020*bump(x,y,0,1.618,.015*nose,.040)+.031*bump(x,y,0,1.591,.021*nose,.014)
            +.013*bump(ax,y,.016*nose,1.588,.009,.01)+.009*bump(ax,y,.069,1.605,.028,.026)
            +.008*bump(ax,y,.044,1.66,.035,.012)-.006*bump(ax,y,.046,1.637,.026,.014)
            +.009*bump(x,y,0,1.559,.042,.018)+.012*bump(x,y,0,1.505,.043,.021);
          vertices.push(x,y,z0+v.z*Math.sin(a)-front**4*sculpt);
          if(j){const b=j*segments+k,c=j*segments+(k+1)%segments;indices.push(b-segments,b,c-segments,c-segments,b,c)}
        }
      }
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();mesh.geometry=g;
    }
    if(/Eye|Iris|Pupil|Catchlight|Brow/.test(mesh.name))mesh.geometry.scale(p.eyes,1,1);
    if(/Nose/.test(mesh.name))mesh.geometry.scale(p.nose,1,1);
  }
  const parts=new Map();
  function add(geo,color){
    let mat=parts.get(color);
    if(!mat){mat=new T.MeshLambertMaterial({color});parts.set(color,mat)}
    root.add(new T.Mesh(geo,mat));
  }
  function oval(x,y,z,w,h,d,color){const g=new T.SphereGeometry(1,18,12);g.scale(w,h,d);g.translate(x,y,z);add(g,color)}
  function seam(points,r,color){
    const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    add(new T.TubeGeometry(curve,Math.max(10,points.length*3),r,7,false),color);
  }
  function cloth(rows,color,pleat=0){
    const vertices=[],indices=[],n=48;
    for(const [j,[y,w,d]] of rows.entries())for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n,k=1+pleat*Math.cos(12*a);
      vertices.push(w*k*Math.cos(a),y,d*k*Math.sin(a)+.006);
      if(j){const b=j*n+i,c=j*n+(i+1)%n;indices.push(b-n,b,c-n,c-n,b,c)}
    }
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();add(g,color);
  }
  // Trace locks over the sculpted scalp, following its changing radius and hairline.
  const scalp=aaravParts.find(part=>part[1]==="Side swept crop")[2];
  const strand=new T.Color(p.hair).lerp(new T.Color(0xa58d76),.16).getHex();
  for(let i=0;i<42;i++){
    const points=[];
    for(let ring=0;ring<18;ring+=2){
      const turn=i*56/42+ring*(.30+.18*Math.sin(i)),a=Math.floor(turn),v0=scalp[ring*56+a%56],v1=scalp[ring*56+(a+1)%56];
      const v=v0.map((value,k)=>value+(v1[k]-value)*(turn-a));
      points.push([v[0]*1.014,v[1]+.0015,v[2]*1.014]);
    }
    seam(points,p.style==="field"?.0015:.0009,i%3===0?strand:p.hair);
  }
  if(["kurta","sari","hood"].includes(p.style))for(const side of [-1,1]){
    seam([[side*.098,1.706,-.045],[side*.119,1.662,-.033],[side*.119,1.61,-.016],[side*.111,1.56,.022],[side*.084,1.52,.065]],.012,p.hair);
  }
  for(const side of [-1,1]){
    const leg=rig.legs[side<0?0:1];
    const line=new T.CatmullRomCurve3([[.162,.15,.004],[.174,.36,.006],[.18,.54,.003],[.183,.76,.015]].map(([x,y,z])=>new T.Vector3(side*x,y,z)));
    const g=new T.TubeGeometry(line,14,.0022,5,false);
    const stitch=new T.Mesh(g,new T.MeshLambertMaterial({color:new T.Color(p.pants).multiplyScalar(.73)}));
    stitch.position.copy(leg.position).multiplyScalar(-1);leg.add(stitch);
  }
  const shade=new T.Color(p.skin).multiplyScalar(.70).getHex(),lip=new T.Color(p.skin).lerp(new T.Color(0x9e4e4b),.55).getHex();
  for(const side of [-1,1]){
    const x=side*.046*p.eyes;
    seam([[x-.026,1.636,-.099],[x,1.649,-.108],[x+.026,1.636,-.099]],.0028,shade);
    seam([[x-.023,1.634,-.101],[x,1.626,-.106],[x+.023,1.634,-.101]],.0018,p.skin);
    oval(side*.015*p.nose,1.585,-.126,.005,.0027,.0027,shade);
    if(["sari","linen"].includes(p.style))seam([[x-.024,1.62,-.099],[x,1.615,-.104],[x+.022,1.62,-.098]],.0015,shade);
  }
  seam([[-.036,1.555,-.099],[-.012,1.557,-.108],[0,1.555,-.110],[.012,1.557,-.108],[.036,1.555,-.099]],.0034,lip);
  oval(0,1.549,-.106,.026,.0045,.004,lip);
  if(["kurta","sari","hood"].includes(p.style)){
    oval(0,1.64,.099,.084,.103,.063,p.hair);
    if(p.style==="hood")oval(0,1.49,.115,.043,.14,.036,p.hair);
    else oval(0,1.61,.144,.06,.057,.05,p.hair);
    for(const side of [-1,1])oval(side*.119,1.57,.000,.007,.009,.006,p.trim);
  }
  if(p.style==="sari")oval(0,1.672,-.103,.005,.005,.002,0x92373a);
  if(p.style==="linen"){
    for(const side of [-1,1]){
      const x=.047*side;seam(Array.from({length:17},(_,i)=>[x+.037*Math.cos(i*Math.PI/8),1.638+.022*Math.sin(i*Math.PI/8),-.118]),.0017,0x514942);
      seam([[side*.081,1.643,-.115],[side*.113,1.641,-.045],[side*.12,1.623,.013]],.0026,0x514942);
    }
    seam([[-.01,1.64,-.118],[0,1.646,-.122],[.01,1.64,-.118]],.0025,0x514942);
  }
  if(p.style==="field"||p.style==="linen")for(const side of [-1,1])
    seam([[side*.003,1.573,-.115],[side*.018,1.575,-.113],[side*.034,1.569,-.105]],.0048,p.hair);
  if(p.style==="kurta"||p.style==="sari"){
    const sari=p.style==="sari",hem=sari?.16:.66;
    cloth([[hem,.22,.163],[.78,.214,.152],[.94,.198,.135],[1.05,.188,.13]],sari?p.pants:p.shirt,.035);
    cloth([[hem+.01,.226,.169],[hem+.027,.226,.169]],p.trim,.035);
    const points=sari?[[-.17,1.397,-.066],[-.095,1.32,-.133],[.035,1.19,-.146],[.156,1.06,-.094],[.183,.94,-.066]]:[[-.14,1.40,-.067],[-.13,1.26,-.123],[-.13,1.06,-.11],[-.135,.81,-.126]];
    const verts=[],idx=[];for(const [i,[x,y,z]] of points.entries()){
      verts.push(x-.04,y,z-.008,x+.04,y,z-.018);if(i){const j=i*2;idx.push(j-2,j,j-1,j-1,j,j+1)}
    }
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();add(g,sari?p.pants:p.trim);
    seam(points.map(([x,y,z])=>[x+.039,y,z-.02]),.003,sari?p.trim:0xf1cf85);
  }else if(p.style==="hood"){
    oval(0,1.365,.092,.155,.095,.095,p.shirt);
    for(const side of [-1,1])seam([[side*.067,1.397,-.085],[side*.051,1.33,-.132],[side*.059,1.24,-.139]],.003,p.trim);
    seam([[-.12,1.035,-.104],[-.086,.982,-.119],[.086,.982,-.119],[.12,1.035,-.104]],.005,p.trim);
  }else if(p.style==="polo"){
    for(const y of [1.17,1.205,1.24])cloth([[y,.214,.144],[y+.009,.214,.144]],p.trim);
  }else if(p.style==="field"){
    seam([[0,1.38,-.103],[0,1.27,-.14],[0,1.06,-.124],[0,.90,-.116]],.005,p.trim);
    for(const side of [-1,1])seam([[side*.048,1.25,-.14],[side*.135,1.25,-.111],[side*.135,1.18,-.109],[side*.05,1.17,-.14],[side*.048,1.25,-.14]],.005,p.trim);
  }else cloth([[1.402,.098,.086],[1.435,.088,.08]],p.shirt);
  return rig;
}
