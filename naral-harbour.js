/* Naral's public quay and passenger fleet. Coordinates are metres from the terminal arrival point. */
(() => {
  const quay={left:-45,right:55,north:-183,south:184};
  function build(T,group,port,solids){
    const root=new T.Group();root.name="Naral Harbour";root.position.set(port.x,0,port.z);group.add(root);
    const colors=new Map(),boxes=new Map(),stamp=new T.Object3D();
    function material(color){
      if(!colors.has(color))colors.set(color,new T.MeshStandardMaterial({color,roughness:.74,side:T.DoubleSide}));
      return colors.get(color);
    }
    function box(x,y,z,w,h,d,color){
      if(!boxes.has(color))boxes.set(color,[]);
      stamp.position.set(x,y,z);stamp.scale.set(w,h,d);stamp.updateMatrix();boxes.get(color).push(stamp.matrix.clone());
    }
    function building(x,z,w,h,d,color){
      box(x,h/2,z,w,h,d,color);
      solids.push({x:port.x+x,z:port.z+z,w,d});
    }
    const cream=0xeee5ca,glass=0x35596a,blue=0x235b78,wood=0xab8259,orange=0xdf782f;
    box(5,-.18,.5,100,.65,367,0xb1aa98);
    box(39,.18,0,25,.12,358,wood);
    building(-14,-68,34,8,77,glass);
    box(-14,8.3,-68,39,.7,84,cream);
    for(let z=-100;z<=-35;z+=8)box(3.2,4,z,.6,8,.55,cream);
    for(let z=-172;z<180;z+=12){
      box(54,.75,z,1.6,1.45,2,0x343d40);
      if((z+172)%36===0){box(26,4,z,.36,8,.36,blue);box(26,8,z,1.8,.35,1.8,cream)}
    }
    // Fish market stalls on the approach, with an open central pedestrian aisle.
    for(let i=0;i<6;i++){
      const x=-66-(i%3)*10,z=16+Math.floor(i/3)*13;
      building(x,z,6.5,1.3,3.1,wood);
      for(const side of [-1,1])box(x+side*3,2.05,z,.15,2,.15,blue);
      box(x,3.15,z,7.7,.35,4.3,i%2?orange:cream);
    }
    function vessel(name,x,z,length,beam,cruise,accent){
      const ship=new T.Group();ship.name=name;ship.position.set(x,0,z);root.add(ship);
      const height=cruise?5.8:1.6,rows=[[-.5,.07],[-.43,.69],[-.31,1],[.32,1],[.46,.78],[.5,.48]];
      const vertices=[],indices=[];
      for(const [f,width] of rows){
        for(const [k,y] of [[-.66,-1],[-1,.35],[-.94,height],[.94,height],[1,.35],[.66,-1]]){
          vertices.push(k*beam*.5*width,y,f*length);
        }
      }
      for(let r=0;r<rows.length-1;r++)for(let j=0;j<6;j++){
        const a=r*6+j,b=r*6+(j+1)%6;indices.push(a,b,a+6,b,b+6,a+6);
      }
      for(const start of [0,(rows.length-1)*6])for(let i=1;i<5;i++)indices.push(start,start+i,start+i+1);
      const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();
      ship.add(new T.Mesh(geo,material(blue)));
      const decks=cruise?5:1,step=cruise?2.45:1.85;
      for(let i=0;i<decks;i++){
        const width=beam*(.81-i*.055),depth=length*(.78-i*.067),y=height+i*step;
        box(x,y+step*.48,z,width,step,depth,cream);
        for(const side of [-1,1])box(x+side*(width/2+.02),y+step*.63,z,.11,step*.43,depth*.94,glass);
        box(x,y+step,z,width+.7,.24,depth+.9,wood);
      }
      const top=height+decks*step;
      if(cruise){
        box(x,top+2,z+length*.12,beam*.30,4.5,8,accent);
        box(x,top+4.5,z+length*.12,beam*.31,.55,8.2,glass);
        box(x,top+.16,z-length*.09,beam*.32,.35,length*.09,0x58b2bd);
        for(const side of [-1,1])for(let i=-2;i<=2;i++)box(x+side*beam*.438,height+3.1,z+i*length*.10,1.55,1.4,length*.069,orange);
      }else{box(x,top+.15,z,beam*.9,.3,length*.78,accent)}
    }
    vessel("Konkan Star cruise liner",72,-91,144,24,true,orange);
    vessel("Monsoon Pearl cruise liner",73,103,129,22,true,blue);
    vessel("Naral passenger launch",62,8,22,5.1,false,orange);
    const unit=new T.BoxGeometry(1,1,1);
    for(const [color,list] of boxes){
      const batch=new T.InstancedMesh(unit,material(color),list.length);
      list.forEach((m,i)=>batch.setMatrixAt(i,m));root.add(batch);
    }
  }
  window.C13NaralHarbour={build,quay};
})();
