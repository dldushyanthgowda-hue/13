// Build the character synchronously so free drive also works from a local HTML file.
function makeAarav(T){
  const group=new T.Group();group.name="Aarav";
  const materials=aaravPalette.map(([name,color,metalness,roughness])=>new T.MeshStandardMaterial({name,color:parseInt(color,16),metalness,roughness,side:T.DoubleSide}));
  function joints(x,y){return [-1,1].map(side=>{const p=new T.Group();p.position.set(side*x,y,0);group.add(p);return p})}
  const legs=joints(.09,.86),arms=joints(.194,1.36);
  function indexed(points,faces){
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(points.flat(),3));geo.setIndex(faces);geo.computeVertexNormals();return geo;
  }
  function sections(rows,n=32){
    const points=[],faces=[];
    rows.forEach(([x,y,z,w,d],j)=>{for(let i=0;i<n;i++){
      const angle=i*2*Math.PI/n;points.push([x+w*Math.cos(angle),y,z+d*Math.sin(angle)]);
      if(j){const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;faces.push(a,a+n,b,b,a+n,b+n)}
    }});
    const end=points.length-n;
    for(let i=1;i<n-1;i++)faces.push(0,i,i+1,end,end+i+1,end+i);
    return indexed(points,faces);
  }
  for(const [type,name,...args] of aaravParts){
    let geo,material;
    if(type==="rings"){const [rows,m,n]=args;geo=sections(rows,n);material=m}
    else if(type==="oval"){
      const [x,y,z,w,h,d,m]=args;geo=new T.SphereGeometry(1,16,12);geo.scale(w,h,d);geo.translate(x,y,z);material=m;
    }else if(type==="stroke"){
      const [points,r,m]=args;geo=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(4,points.length*2),r,7,false);material=m;
    }else{const [points,faces,m]=args;geo=indexed(points,faces);material=m}
    geo.computeBoundingBox();
    const side=geo.boundingBox.min.x+geo.boundingBox.max.x<0?0:1;
    let joint=group;
    if(/Sneaker|sneaker|Cotton lace|Trouser leg/.test(name))joint=legs[side];
    if(/Rolled sleeve|Turned cuff|Forearm|Palm|Finger|Thumb/.test(name))joint=arms[side];
    const mesh=new T.Mesh(geo,materials[material]);mesh.name=name;mesh.position.copy(joint.position).multiplyScalar(-1);joint.add(mesh);
  }
  return {group,legs,arms};
}
