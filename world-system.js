/* Cars 13 procedural open world: shared generators, data-driven regions. */
(() => {
  "use strict";
  const SURYA_LAYOUT = {
    districts:[
      {id:"traditional",name:"Basavanagudi Homes",fill:"#a58c69",buildable:true,spacing:[58,72],outline:[[-760,-390],[-520,-430],[-330,-360],[-315,-115],[-430,-42],[-690,-62],[-790,-214]]},
      {id:"market",name:"Pete Market",fill:"#b08463",buildable:true,spacing:[44,52],outline:[[-300,-240],[110,-255],[286,-150],[275,122],[175,230],[-190,212],[-315,73]]},
      {id:"business",name:"Outer Ring Business Park",fill:"#738481",buildable:true,spacing:[92,104],outline:[[300,-435],[605,-474],[790,-315],[762,-67],[545,-32],[350,-130]]},
      {id:"apartments",name:"South Garden Apartments",fill:"#87916d",buildable:true,spacing:[82,78],outline:[[-155,272],[130,252],[475,305],[580,514],[438,735],[78,710],[-190,533]]},
      {id:"lakeside",name:"Kere Lakeside Park",fill:"#6c8b5d",buildable:true,spacing:[112,104],outline:[[-820,340],[-650,280],[-360,340],[-310,520],[-385,770],[-680,790],[-850,650]]},
      {id:"outskirts",name:"Outer Neighbourhoods",fill:"#8a8a65",buildable:true,spacing:[108,116],outline:[[-870,-870],[870,-870],[870,870],[-870,870]]}
    ],
    lake:[[-710,520],[-684,462],[-624,431],[-561,439],[-510,411],[-452,442],[-414,487],[-420,540],[-454,584],[-505,615],[-562,607],[-615,630],[-670,599],[-703,559]],
    roads:[
      {id:"ring-northwest",name:"Outer Ring Road",class:"arterial",width:25,sidewalk:2.6,traffic:true,points:[[-720,-250],[-700,-350],[-670,-410],[-500,-480],[-320,-475]]},
      {id:"ring-north",name:"Airport Bypass",class:"arterial",width:28,sidewalk:2.7,traffic:true,points:[[-320,-475],[0,-475],[320,-475],[560,-410],[720,-180]]},
      {id:"ring-east",name:"Outer Ring Road",class:"arterial",width:25,sidewalk:2.6,traffic:true,points:[[720,-180],[755,80],[730,350],[570,590]]},
      {id:"ring-south",name:"Outer Ring Road",class:"arterial",width:24,sidewalk:2.5,traffic:true,points:[[570,590],[300,760],[-160,790],[-500,760],[-760,650],[-810,510]]},
      {id:"ring-west",name:"Outer Ring Road",class:"arterial",width:24,sidewalk:2.5,traffic:true,points:[[-810,510],[-790,250],[-760,-20],[-720,-250]]},
      {id:"arterial-west-east",name:"Mysuru Road Connector",class:"arterial",width:29,sidewalk:3,traffic:true,points:[[-760,-20],[-500,-8],[-260,-8],[0,0],[270,25],[520,45],[755,80]]},
      {id:"arterial-northwest-southeast",name:"Market Street Boulevard",class:"arterial",width:27,sidewalk:2.8,traffic:true,points:[[-720,-250],[-480,-185],[-240,-70],[0,0],[280,160],[510,280],[730,350]]},
      {id:"arterial-southwest-northeast",name:"Garden City Avenue",class:"arterial",width:27,sidewalk:2.8,traffic:true,points:[[-790,250],[-520,190],[-260,90],[0,0],[280,-130],[520,-260],[720,-180]]},
      {id:"arterial-central-south",name:"Lalbagh Link",class:"arterial",width:24,sidewalk:2.6,traffic:true,points:[[-320,-475],[-200,-300],[-80,-120],[0,0],[80,190],[180,410],[300,760]]},
      {id:"traditional-loop",name:"Basavanagudi Cross Streets",class:"local",width:16,sidewalk:2,traffic:false,points:[[-720,-250],[-640,-295],[-520,-320],[-410,-248],[-365,-130],[-465,-48],[-620,-34],[-760,-20]]},
      {id:"traditional-east",name:"Temple Road",class:"local",width:14,sidewalk:1.8,traffic:false,points:[[-520,-320],[-500,-225],[-530,-115],[-465,-48]]},
      {id:"traditional-north",name:"Rose Garden Lane",class:"local",width:14,sidewalk:1.8,traffic:false,points:[[-640,-295],[-620,-205],[-620,-34]]},
      {id:"traditional-south",name:"Courtyard Road",class:"local",width:14,sidewalk:1.8,traffic:false,points:[[-410,-248],[-420,-140],[-365,-130]]},
      {id:"market-north",name:"Chickpet Market Lane",class:"market",width:11,sidewalk:1.2,traffic:false,points:[[-285,-190],[-160,-215],[-25,-200],[120,-225],[265,-164]]},
      {id:"market-south",name:"Avenue Market Lane",class:"market",width:12,sidewalk:1.25,traffic:false,points:[[-300,125],[-160,158],[-15,144],[125,172],[270,112]]},
      {id:"market-west",name:"Kumbarpet Lane",class:"market",width:11,sidewalk:1.2,traffic:false,points:[[-265,-210],[-225,-100],[-240,18],[-210,130]]},
      {id:"market-east",name:"Cottonpet Lane",class:"market",width:12,sidewalk:1.2,traffic:false,points:[[205,-210],[175,-90],[198,20],[225,142]]},
      {id:"market-cross",name:"Flower Market Street",class:"market",width:13,sidewalk:1.3,traffic:false,points:[[-255,-72],[-130,-47],[0,-55],[135,-32],[255,-60]]},
      {id:"business-upper",name:"Tech Park Access",class:"secondary",width:20,sidewalk:2.2,traffic:true,points:[[720,-180],[635,-235],[565,-275],[520,-260]]},
      {id:"business-loop",name:"Whitefield Business Loop",class:"secondary",width:18,sidewalk:2,traffic:false,points:[[370,-390],[515,-395],[670,-350],[690,-230],[635,-116],[495,-93],[365,-150],[335,-270],[370,-390]]},
      {id:"business-north",name:"Campus North Road",class:"local",width:15,sidewalk:1.8,traffic:false,points:[[390,-405],[405,-285],[390,-170],[365,-115]]},
      {id:"business-south",name:"Campus South Road",class:"local",width:15,sidewalk:1.8,traffic:false,points:[[545,-390],[535,-285],[550,-160],[495,-93]]},
      {id:"apartment-loop",name:"South Garden Drive",class:"secondary",width:18,sidewalk:2,traffic:false,points:[[80,190],[12,300],[-25,438],[72,568],[215,605],[390,590],[520,510],[540,375],[455,292],[275,305],[80,190]]},
      {id:"apartment-west",name:"Malleshwaram Extension",class:"local",width:15,sidewalk:1.8,traffic:false,points:[[12,300],[150,330],[275,305]]},
      {id:"apartment-east",name:"Garden Apartment Road",class:"local",width:15,sidewalk:1.8,traffic:false,points:[[215,605],[240,470],[275,305]]},
      {id:"apartment-south",name:"Park View Road",class:"local",width:16,sidewalk:1.8,traffic:false,points:[[72,568],[180,500],[390,480],[520,510]]},
      {id:"lake-north",name:"Kere Bank Road",class:"secondary",width:17,sidewalk:2,traffic:false,points:[[-810,510],[-780,430],[-710,392],[-600,385],[-470,390],[-365,420]]},
      {id:"lake-east",name:"Lake View Road",class:"secondary",width:16,sidewalk:2,traffic:false,points:[[-365,420],[-340,475],[-345,565],[-390,675],[-500,710],[-650,704],[-760,650],[-810,510]]},
      {id:"lake-connector",name:"Botanical Garden Link",class:"local",width:16,sidewalk:1.8,traffic:false,points:[[-500,710],[-330,650],[-130,590],[60,615],[300,760]]}
    ]
  };
  const CITY_CONFIGS = [
    { id:"metro", name:"Suryanagar", biome:"temperate", x:0, z:0, size:1792, blockSize:56, roadWidth:20, buildingStyle:"skyline", density:1.15, terrainStyle:"urban", colorTheme:[0xc98b57,0xb8674f,0x788b85,0xd2b36d], fixture:"double", parkStyle:"civic", layout:SURYA_LAYOUT, landmarks:[{type:"gateway",name:"Gateway of Suryanagar",x:252,z:252},{type:"plaza",name:"Chowpatty Promenade",x:-252,z:252}] },
    { id:"coast", name:"Konkan Coast", biome:"coastal", x:3500, z:1950, size:1344, blockSize:56, roadWidth:22, buildingStyle:"waterfront", density:.82, terrainStyle:"coastal", colorTheme:[0xd0a271,0xb97056,0x71949a,0xe2c594], fixture:"marine", parkStyle:"promenade", feature:"bridge", landmarks:[{type:"bay",name:"Crescent Bay",x:-395,z:55}] },
    { id:"naral", name:"Naral Isle", biome:"green", x:1900,z:80,size:280,blockSize:56,roadWidth:16,buildingStyle:"garden",terrainStyle:"plain",colorTheme:[0xd8ac78,0x94a67b],fixture:"marine",parkStyle:null,landmarks:[{type:"fishMarket",name:"Naral Fish Market",x:201,z:21}] },
    { id:"beacon", name:"Beacon Cay", biome:"temperate", x:3110,z:-1730,size:280,blockSize:56,roadWidth:16,buildingStyle:"garden",terrainStyle:"plain",colorTheme:[0xd0b380,0x74959a],fixture:"marine",parkStyle:null,landmarks:[] }
  ];
  const CITY_CHARACTER={metro:{roadStyle:"left-side urban arterial",airport:"international",landmarkStyle:"Mumbai civic",country:"India"},coast:{roadStyle:"coastal promenade",landmarkStyle:"Konkan coast",country:"India"},mountain:{roadStyle:"ghat road",landmarkStyle:"Sahyadri",country:"India"},industry:{roadStyle:"Deccan freight grid",landmarkStyle:"industrial",country:"India"},desert:{roadStyle:"Rann highway",landmarkStyle:"Kutch desert",country:"India"},green:{roadStyle:"backwater garden road",landmarkStyle:"Kerala",country:"India"},luxury:{roadStyle:"boulevard grid",landmarkStyle:"Bengaluru modern",country:"India"},old:{roadStyle:"pink city lanes",landmarkStyle:"Rajasthani heritage",country:"India"},racing:{roadStyle:"coastal race district",racingStyle:"grand circuit",landmarkStyle:"Tamil motorsport",country:"India"},logistics:{roadStyle:"port access road",airport:"cargo",landmarkStyle:"Kutch logistics",country:"India"}};
  CITY_CONFIGS.forEach(c=>Object.assign(c,CITY_CHARACTER[c.id]));

  function create(THREE, scene) {
    const root = new THREE.Group(); root.name = "Procedural Open World"; scene.add(root);
    const regions = new Map();
    let region;
    function selectRegion(name) {
      if (!regions.has(name)) {
        const group = new THREE.Group();
        group.name = name;
        regions.set(name, group);
        root.add(group);
      }
      region = regions.get(name);
    }

    const materialCache = new Map(), seedFor = s => { let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)} return h>>>0 };
    const rngFor = seed => () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 };
    const mat = (key, color, opts={}) => { if(!materialCache.has(key))materialCache.set(key,new THREE.MeshStandardMaterial({color,roughness:.92,...opts})); return materialCache.get(key) };
    const mesh = (geo, material, x=0,y=0,z=0) => { const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);region.add(m);return m };
    const cities = CITY_CONFIGS.map(c=>({...c,landmarks:c.landmarks.map(l=>({...l,worldX:c.x+l.x,worldZ:c.z+l.z}))}));
    const highways=[]; const solids=[]; const waterSurfaces=[]; const waterRects=[];
    const localSolid=(x,z,angle,ox,oz,w,d)=>solids.push({x:x+Math.cos(angle)*ox+Math.sin(angle)*oz,z:z-Math.sin(angle)*ox+Math.cos(angle)*oz,w,d,angle});

    function cityAt(x,z) { return cities.find(c=>Math.abs(x-c.x)<c.size*.5&&Math.abs(z-c.z)<c.size*.5)||null; }
    const roadCellSize=64,roadCellKey=(x,z)=>x+":"+z;
    function setupSuryanagar(c){
      if(!c.layout)return;
      const layout=c.layout,bins=new Map();
      layout.runtimeRoads=layout.roads.map((road,index)=>{
        const points=road.points.map(([x,z])=>new THREE.Vector3(c.x+x,0,c.z+z)),closed=points.length>3&&points[0].distanceTo(points[points.length-1])<.1;
        if(closed)points.pop();
        const curve=new THREE.CatmullRomCurve3(points,closed,"centripetal",.38),length=curve.getLength(),samples=curve.getSpacedPoints(Math.max(3,Math.ceil(length/9))),segments=[];
        for(let i=0;i<samples.length-1;i++){
          const a=samples[i],b=samples[i+1],pad=road.width/2+road.sidewalk+2,segment={road,index:i,a:{x:a.x,z:a.z},b:{x:b.x,z:b.z},width:road.width,roadIndex:index};segments.push(segment);
          const minX=Math.floor((Math.min(a.x,b.x)-pad-c.x)/roadCellSize),maxX=Math.floor((Math.max(a.x,b.x)+pad-c.x)/roadCellSize),minZ=Math.floor((Math.min(a.z,b.z)-pad-c.z)/roadCellSize),maxZ=Math.floor((Math.max(a.z,b.z)+pad-c.z)/roadCellSize);
          for(let gx=minX;gx<=maxX;gx++)for(let gz=minZ;gz<=maxZ;gz++){const key=roadCellKey(gx,gz);if(!bins.has(key))bins.set(key,[]);bins.get(key).push(segment)}
        }
        return {...road,index,curve,length,closed,samples,segments,worldPoints:points};
      });
      layout.roadBins=bins;
    }
    const bayOrigin = -590, bayScale = 2.4;
    const bayPoint = (angle, radius) => [
      bayOrigin + bayScale * radius * Math.sin(angle),
      -bayScale * radius * Math.cos(angle)
    ];
    const bayArc = (start,end,radius) => Array.from({length:65}, (_,i) =>
      bayPoint(start+(end-start)*i/64,radius));
    const coast = cities.find(c=>c.id==="coast");
    const bayRoad = (id,name,width,points) => ({id:"bay-"+id,name,width,points,
      class:"local",sidewalk:1.6,traffic:true});
    const marketGates = [.32,1.07,1.85,2.32,2.77];
    coast.layout = {
      districts:[],
      lake:[[-672,-170],...bayArc(-.22,3.32,69),[-672,170]],
      roads:[
        bayRoad("approach","Crescent Bay Road",15,[[0,0],[-115,30],bayPoint(1.85,145),bayPoint(1.85,105.5)]),
        bayRoad("boulevard","Crescent Boulevard",14.4,bayArc(-.22,3.32,83)),
        bayRoad("market","Fish Market Lane",12,bayArc(.32,2.77,105.5)),
        ...marketGates.map((a,i)=>bayRoad("cross-"+i,"Market Crossing",7,[bayPoint(a,83),bayPoint(a,105.5)]))
      ]
    };
    function buildCrescentBay(c){
      const model = new THREE.Group();
      model.name = "Crescent Bay waterfront";
      model.position.set(c.x+bayOrigin,0,c.z);
      model.rotation.y = Math.PI/2;
      model.scale.setScalar(bayScale);
      for(const part of window.C13CrescentBay.meshes){
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position",new THREE.Float32BufferAttribute(part.positions,3));
        geometry.setIndex(part.indices);
        geometry.computeVertexNormals();
        model.add(new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({
          color:new THREE.Color(...part.color),side:THREE.DoubleSide,roughness:.85
        })));
      }
      region.add(model);
      for(const [x,z,w,d,a] of window.C13CrescentBay.boxes){
        solids.push({x:c.x+bayOrigin+z*bayScale,z:c.z-x*bayScale,w:w*bayScale,d:d*bayScale,angle:Math.PI/2-a});
      }
      signBoard(c,c.x-32,c.z+20,-Math.PI/2,"Crescent Bay");
    }
    // The shoreline is shared by terrain, movement, and both map views.
    const dimensions={metro:[1440,1420],naral:[300,250],coast:[1000,970],beacon:[270,320]};
    const coastShape=[[-1,-.38],[-.86,-.74],[-.58,-.94],[-.18,-.91],[.12,-1],[.55,-.90],[.84,-.72],[.93,-.42],[1,-.16],[1,.18],[.88,.39],[.95,.57],[.63,.79],[.32,.86],[.12,1],[-.24,.91],[-.52,.96],[-.72,.76],[-.9,.60],[-1,.33],[-.94,.04]];
    const lands=cities.map(c=>{
      const [rx,rz]=dimensions[c.id];
      const outline=coastShape.map(([x,z])=>[c.x+x*rx,c.z+z*rz*(c.id==="beacon"||c.id==="coast"?-1:1)]);
      return {id:c.id,name:c.id==="metro"?"Suryanagar Mainland":c.name,x:c.x,z:c.z,rx,rz,outline,
        port:{x:c.x+rx-24,z:c.z},dock:true};
    });
    const naral=lands.find(l=>l.id==="naral");
    const quay=window.C13NaralHarbour.quay;
    function onQuay(x,z){
      const dx=x-naral.port.x,dz=z-naral.port.z;
      return dx>=quay.left&&dx<=quay.right&&dz>=quay.north&&dz<=quay.south;
    }
    const landAt=(x,z)=>onQuay(x,z)?naral:lands.find(l=>Math.abs(x-l.x)<=l.rx&&Math.abs(z-l.z)<=l.rz&&pointInPolygon(x,z,l.outline));
    const bridgeStart={x:755,z:80,name:"Outer Ring Road"};
    const bridgeEnd=cities.find(c=>c.id==="naral");
    const bridgeDeck=(x,z)=>x>=bridgeStart.x&&x<=bridgeEnd.x&&Math.abs(z-80)<=14;
    const portRoads=[];
    for(const land of lands.filter(l=>l.dock)){
      const start=land.id==="metro"?bridgeStart:land;
      const road={id:"port-"+land.id,name:land.name+" terminal road",width:15,sidewalk:1.5,class:"local",traffic:false,
        points:[[start.x-land.x,start.z-land.z],[land.port.x-land.x,0]]};
      const c=cities.find(c=>c.id===land.id);
      if(c.layout)c.layout={...c.layout,roads:[...c.layout.roads,road]};
      else portRoads.push({id:road.id,name:road.name,a:start,b:land.port});
    }
    cities.forEach(setupSuryanagar);
    function roadSegmentsNear(c,x,z,reach=0){
      if(!c?.layout?.roadBins)return[];
      const bins=c.layout.roadBins,minX=Math.floor((x-reach-c.x)/roadCellSize),maxX=Math.floor((x+reach-c.x)/roadCellSize),minZ=Math.floor((z-reach-c.z)/roadCellSize),maxZ=Math.floor((z+reach-c.z)/roadCellSize),found=new Set();
      for(let gx=minX;gx<=maxX;gx++)for(let gz=minZ;gz<=maxZ;gz++){const list=bins.get(roadCellKey(gx,gz));if(list)list.forEach(s=>found.add(s))}
      return [...found];
    }
    function distanceToSegment(x,z,a,b){
      const dx=b.x-a.x,dz=b.z-a.z,len2=dx*dx+dz*dz,t=len2?Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/len2)):0,px=a.x+dx*t,pz=a.z+dz*t;
      return {distance:Math.hypot(x-px,z-pz),x:px,z:pz,t,dx,dz};
    }
    function pointInPolygon(x,z,poly){
      let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
        const [xi,zi]=poly[i],[xj,zj]=poly[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)inside=!inside;
      }return inside;
    }
    function districtAt(c,x,z){
      if(!c?.layout)return null;const lx=x-c.x,lz=z-c.z;
      return c.layout.districts.find(d=>d.buildable!==false&&pointInPolygon(lx,lz,d.outline))||c.layout.districts.find(d=>d.id==="outskirts")||null;
    }
    function roadFacingAngle(c,x,z){const p=nearestSuryaRoad(c,x,z,110);return p?Math.atan2(p.x-x,p.z-z):0}
    function localPoint(x,z,cx,cz,angle){const dx=x-cx,dz=z-cz,ca=Math.cos(angle),sa=Math.sin(angle);return{x:dx*ca-dz*sa,z:dx*sa+dz*ca}}
    function segmentHitsRect(a,b,hw,hd){
      let lo=0,hi=1,dx=b.x-a.x,dz=b.z-a.z;
      const clip=(p,q)=>{if(Math.abs(p)<1e-9)return q>=0;const r=q/p;if(p<0){if(r>hi)return false;if(r>lo)lo=r}else{if(r<lo)return false;if(r<hi)hi=r}return true};
      return clip(-dx,a.x+hw)&&clip(dx,hw-a.x)&&clip(-dz,a.z+hd)&&clip(dz,hd-a.z)&&lo<=hi;
    }
    function roadOverlapsSurya(c,x,z,halfW,halfD,angle=0){
      const ca=Math.cos(angle),sa=Math.sin(angle),extentX=Math.abs(ca)*halfW+Math.abs(sa)*halfD,extentZ=Math.abs(sa)*halfW+Math.abs(ca)*halfD;
      const segments=roadSegmentsNear(c,x,z,Math.hypot(extentX,extentZ)+36);
      for(const segment of segments){const pad=segment.width/2+segment.road.sidewalk+2,a0=localPoint(segment.a.x,segment.a.z,x,z,angle),b0=localPoint(segment.b.x,segment.b.z,x,z,angle);if(segmentHitsRect(a0,b0,halfW+pad,halfD+pad))return true}
      const corners=[[-halfW,-halfD],[halfW,-halfD],[halfW,halfD],[-halfW,halfD]].map(([lx,lz])=>({x:x+lx*ca+lz*sa,z:z-lx*sa+lz*ca}));
      if(corners.some(p=>pointInPolygon(p.x-c.x,p.z-c.z,c.layout.lake)))return true;
      if(c.layout.lake.some(([lx,lz])=>{const p=localPoint(c.x+lx,c.z+lz,x,z,angle);return Math.abs(p.x)<=halfW&&Math.abs(p.z)<=halfD}))return true;
      for(let i=0;i<corners.length;i++){
        const a=corners[i],b=corners[(i+1)%corners.length],localA={x:a.x-c.x,z:a.z-c.z},localB={x:b.x-c.x,z:b.z-c.z};
        for(let j=0;j<c.layout.lake.length;j++){const [x1,z1]=c.layout.lake[j],[x2,z2]=c.layout.lake[(j+1)%c.layout.lake.length];const lakeA={x:x1,z:z1},lakeB={x:x2,z:z2};
          const orient=(p,q,r)=>(q.x-p.x)*(r.z-p.z)-(q.z-p.z)*(r.x-p.x),o1=orient(localA,localB,lakeA),o2=orient(localA,localB,lakeB),o3=orient(lakeA,lakeB,localA),o4=orient(lakeA,lakeB,localB);if(o1*o2<=0&&o3*o4<=0)return true;
        }
      }
      return false;
    }
    function buildSuryanagarPlots(c){
      const random=rngFor(seedFor("Suryanagar-plots-v1")),plots=[],weights={traditional:54,market:70,business:30,apartments:58,lakeside:12,outskirts:86},choices={traditional:["narrow","wide","row","L","courtyard","irregular"],market:["narrow","wide","L","stepped"],business:["rect","stepped","L","irregular"],apartments:["long","stepped","U","rect","L"],lakeside:["wide","L","courtyard","stepped"],outskirts:["rect","wide","L","courtyard"]};
      for(const district of c.layout.districts){if(!district.buildable)continue;
        const xs=district.outline.map(p=>p[0]),zs=district.outline.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs),[sx,sz]=district.spacing,target=weights[district.id]||40;let tries=0;
        while(plots.filter(p=>p.district===district.id).length<target&&tries++<target*45){
          const lx=minX+random()*(maxX-minX),lz=minZ+random()*(maxZ-minZ);if(!pointInPolygon(lx,lz,district.outline)||districtAt(c,c.x+lx,c.z+lz)?.id!==district.id)continue;
          const width=district.id==="traditional"?15+random()*17:district.id==="market"?10+random()*13:district.id==="business"?31+random()*35:district.id==="apartments"?23+random()*38:district.id==="lakeside"?16+random()*16:20+random()*31;
          const depth=district.id==="traditional"?23+random()*26:district.id==="market"?15+random()*18:district.id==="business"?34+random()*42:district.id==="apartments"?30+random()*42:district.id==="lakeside"?21+random()*20:20+random()*34;
          const angle=roadFacingAngle(c,c.x+lx,c.z+lz)+(random()-.5)*.12,hw=width/2+4,hd=depth/2+4,ca=Math.cos(angle),sa=Math.sin(angle),corners=[[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([x,z])=>[lx+x*ca+z*sa,lz-x*sa+z*ca]);
          if(corners.some(([x,z])=>!pointInPolygon(x,z,district.outline)))continue;
          const x=c.x+lx,z=c.z+lz;if(roadOverlapsSurya(c,x,z,width/2+3,depth/2+3,angle))continue;
          const radius=Math.hypot(width,depth)/2+5;if(nearbySolids(x-radius,z-radius,x+radius,z+radius).some(s=>{const dx=x-s.x,dz=z-s.z;if(s.radius)return dx*dx+dz*dz<(s.radius+radius)*(s.radius+radius);return Math.abs(dx)<s.w/2+radius&&Math.abs(dz)<s.d/2+radius}))continue;
          const extX=Math.abs(ca)*width/2+Math.abs(sa)*depth/2,extZ=Math.abs(sa)*width/2+Math.abs(ca)*depth/2;
          if(plots.some(p=>Math.abs(p.x-x)<Math.max(29,p.extX+extX+4)&&Math.abs(p.z-z)<Math.max(29,p.extZ+extZ+4)))continue;
          const footprint=choices[district.id][Math.floor(random()*choices[district.id].length)],height=district.id==="traditional"?5.5+random()*9:district.id==="market"?5.5+random()*12:district.id==="business"?24+random()*42:district.id==="apartments"?14+random()*27:district.id==="lakeside"?(random()<.16?16+random()*12:5.5+random()*8):5.5+random()*17;
          plots.push({district:district.id,districtName:district.name,x,z,w:width,d:depth,h:height,angle,footprint,frontSetback:1+random()*5,rearSetback:random()*5,roof:random(),variant:random(),spacing:[sx,sz],extX,extZ});
        }
      }
      const ordered=[],byDistrict=new Map();for(const p of plots){if(!byDistrict.has(p.district))byDistrict.set(p.district,[]);byDistrict.get(p.district).push(p)}
      const ids=["traditional","market","business","apartments","lakeside","outskirts"];for(let i=0;i<Math.max(...[...byDistrict.values()].map(list=>list.length));i++)for(const id of ids){const p=byDistrict.get(id)?.[i];if(p)ordered.push(p)}
      return ordered;
    }
    function nearestSuryaRoad(c,x,z,reach=96){
      let best=null;for(const s of roadSegmentsNear(c,x,z,reach)){const p=distanceToSegment(x,z,s.a,s.b);if(!best||p.distance<best.distance)best={...p,segment:s,road:s.road}}
      return best;
    }
    function pedestrianLaneNear(x,z){
      const c=cityAt(x,z);if(!c?.layout)return null;
      const candidates=roadSegmentsNear(c,x,z,260).map(segment=>({segment,near:distanceToSegment(x,z,segment.a,segment.b)})).filter(v=>v.near.distance<230&&v.segment.road.sidewalk>=1.2&&Math.hypot(v.segment.b.x-v.segment.a.x,v.segment.b.z-v.segment.a.z)>8);
      if(!candidates.length)return null;
      candidates.sort((a,b)=>a.near.distance-b.near.distance);
      const s=candidates[Math.floor(Math.random()*Math.min(20,candidates.length))].segment;
      const length=Math.hypot(s.b.x-s.a.x,s.b.z-s.a.z),tx=(s.b.x-s.a.x)/length,tz=(s.b.z-s.a.z)/length;
      const offset=(Math.random()<.5?-1:1)*(s.width+s.road.sidewalk)/2;
      const progress=2+Math.random()*(length-4);
      const px=s.a.x+tx*progress-tz*offset,pz=s.a.z+tz*progress+tx*offset;
      return sidewalkAt(px,pz)?{x:px,z:pz,tx,tz,progress,min:2,max:length-2}:null;
    }
    function sidewalkAt(x,z){
      const city=cityAt(x,z);
      if(!city)return false;
      if(city.layout)return roadSegmentsNear(city,x,z).some(s=>
        distanceToSegment(x,z,s.a,s.b).distance<=s.width/2+s.road.sidewalk)&&!onRoad(x,z)&&!waterAtPoint(x,z);
      const block=city.blockSize,dx=x-city.x,dz=z-city.z;
      const edge=Math.min(Math.abs(dx-Math.round(dx/block)*block),Math.abs(dz-Math.round(dz/block)*block));
      return edge>city.roadWidth/2&&edge<=city.roadWidth/2+Math.min(15*block/256,city.roadWidth*.42)&&!onRoad(x,z)&&!waterAtPoint(x,z);
    }
    function nearestSegment(x,z) {
      let best=null;
      for(const r of highways){const vx=r.b.x-r.a.x,vz=r.b.z-r.a.z,len2=vx*vx+vz*vz,t=Math.max(0,Math.min(1,((x-r.a.x)*vx+(z-r.a.z)*vz)/len2)),px=r.a.x+vx*t,pz=r.a.z+vz*t,d=Math.hypot(x-px,z-pz);if(!best||d<best.distance)best={route:r,t,x:px,z:pz,distance:d,vx,vz,len:Math.sqrt(len2)}}
      return best;
    }
    function onRoad(x,z) {
      if(waterAtPoint(x,z))return false;
      if(distanceToSegment(x,z,bridgeStart,lands[0].port).distance<7.5)return true;
      if(lands.some(l=>l.dock&&x>=l.x&&x<=l.port.x&&Math.abs(z-l.z)<7.5&&l.id!=="metro"))return true;
      const c=cityAt(x,z);
      if(c?.layout){const near=roadSegmentsNear(c,x,z);if(near.some(s=>distanceToSegment(x,z,s.a,s.b).distance<=s.width/2))return true;const p=nearestSegment(x,z);return !!p&&p.distance<15;}
      if(c){const dx=((x-c.x+c.blockSize/2)%c.blockSize+c.blockSize)%c.blockSize-c.blockSize/2,dz=((z-c.z+c.blockSize/2)%c.blockSize+c.blockSize)%c.blockSize-c.blockSize/2;if(Math.abs(dx)<c.roadWidth/2||Math.abs(dz)<c.roadWidth/2)return true;}
      const p=nearestSegment(x,z); return !!p&&p.distance<15;
    }
    function trafficPathPose(c,state){
      const road=c?.layout?.runtimeRoads?.[state.roadIndex];if(!road)return null;
      const progress=Math.max(0,Math.min(road.length,state.progress)),t=road.length?progress/road.length:0,curveT=state.direction>0?t:1-t,p=road.curve.getPointAt(curveT),tan=road.curve.getTangentAt(curveT),fx=tan.x*state.direction,fz=tan.z*state.direction,angle=Math.atan2(fx,-fz),sideX=Math.cos(angle),sideZ=Math.sin(angle),offset=state.lane*(road.width*.13);
      return{x:p.x+sideX*offset,z:p.z+sideZ*offset,ang:angle,route:{roadIndex:state.roadIndex,direction:state.direction,progress,lane:state.lane}};
    }
    function advanceTraffic(c,state,distance){
      if(!state||!c?.layout)return null;
      let route={...state},remaining=Math.max(0,distance),guard=0;
      while(guard++<8){
        const road=c.layout.runtimeRoads[route.roadIndex];if(!road)return null;
        const available=Math.max(0,road.length-route.progress),advance=Math.min(remaining,available);route.progress+=advance;remaining-=advance;
        if(remaining<.001&&route.progress<road.length-.001)return trafficPathPose(c,route);
        if(route.progress<road.length-.001&&remaining<.001)return trafficPathPose(c,route);
        const node=route.direction>0?road.worldPoints[road.worldPoints.length-1]:road.worldPoints[0],current=trafficPathPose(c,{...route,progress:Math.max(0,road.length-.2)}),heading=current?.ang??0,choices=[];
        for(const candidate of c.layout.runtimeRoads){if(!candidate.traffic||candidate.index===road.index)continue;
          let projection=null;for(const segment of candidate.segments){const p=distanceToSegment(node.x,node.z,segment.a,segment.b);if(!projection||p.distance<projection.distance)projection={...p,segment}}
          if(!projection||projection.distance>3.5)continue;
          const canonical=(projection.segment.index+projection.t)*candidate.length/Math.max(1,candidate.samples.length-1),t=canonical/candidate.length,tan=candidate.curve.getTangentAt(Math.max(0,Math.min(1,t))),forward=Math.atan2(tan.x,-tan.z),reverse=Math.atan2(-tan.x,tan.z),direction=Math.cos(heading-forward)>=Math.cos(heading-reverse)?1:-1,dot=Math.cos(heading-(direction>0?forward:reverse));
          choices.push({candidate,direction,dot,progress:direction>0?canonical:candidate.length-canonical});
        }
        if(choices.length){choices.sort((a,b)=>b.dot-a.dot);const best=choices[0].dot,near=choices.filter(v=>v.dot>=best-.35),next=near[Math.floor(Math.random()*near.length)];route={roadIndex:next.candidate.index,direction:next.direction,progress:next.progress,lane:route.lane}}
        else{route.direction*=-1;route.progress=0}
        if(remaining<.001)return trafficPathPose(c,route);
      }
      return trafficPathPose(c,route);
    }
    function rebindTrafficPath(c,x,z,angle){
      if(!c?.layout)return null;let best=null;
      for(const s of roadSegmentsNear(c,x,z,70)){if(!s.road.traffic)continue;const p=distanceToSegment(x,z,s.a,s.b),road=c.layout.runtimeRoads[s.roadIndex];if(!road)continue;
        const progress=(s.index+p.t)*road.length/Math.max(1,road.samples.length-1),t=progress/road.length,tan=road.curve.getTangentAt(Math.max(0,Math.min(1,t))),forwardAngle=Math.atan2(tan.x,-tan.z),reverseAngle=Math.atan2(-tan.x,tan.z),direction=Math.cos(angle-forwardAngle)>=Math.cos(angle-reverseAngle)?1:-1,score=p.distance+Math.abs(Math.atan2(Math.sin(angle-(direction>0?forwardAngle:reverseAngle)),Math.cos(angle-(direction>0?forwardAngle:reverseAngle))))*5;
        if(!best||score<best.score)best={score,roadIndex:road.index,direction,progress:direction>0?progress:road.length-progress,lane:-1};
      }return best;
    }
    function trafficLaneNear(x,z) {
      const c=cityAt(x,z),rand=Math.random;
      if(c?.layout){
        const local=roadSegmentsNear(c,x,z,260).filter(s=>s.road.traffic).map(s=>({segment:s,near:distanceToSegment(x,z,s.a,s.b)})).filter(v=>v.near.distance<235);
        if(!local.length)return null;
        local.sort((a,b)=>a.near.distance-b.near.distance);const shortlist=local.slice(0,Math.min(14,local.length)),picked=shortlist[Math.floor(rand()*shortlist.length)],road=c.layout.runtimeRoads[picked.segment.roadIndex],canonical=(picked.segment.index+picked.near.t)*road.length/Math.max(1,road.samples.length-1),direction=rand()<.5?1:-1,progress=Math.max(9,Math.min(road.length-9,direction>0?canonical+(rand()-.5)*150:road.length-canonical+(rand()-.5)*150)),route={roadIndex:road.index,direction,progress,lane:-1};return trafficPathPose(c,route);
      }
      if(c){const alongX=rand()<.5,dir=rand()<.5?1:-1,lane=dir>0?-1:1,spacing=c.blockSize,k=Math.round((alongX?x-c.x:z-c.z)/spacing),offset=(Math.floor(rand()*5)-2)*spacing;return alongX?{x:c.x+k*spacing+lane*(c.roadWidth*.28),z:z+offset,ang:dir>0?0:Math.PI}:{x:x+offset,z:c.z+k*spacing+lane*(c.roadWidth*.28),ang:dir>0?Math.PI/2:-Math.PI/2};}
      const p=nearestSegment(x,z);if(!p)return null;const direction=rand()<.5?1:-1,side=direction,along=(rand()-.5)*250,px=p.route.a.x+p.vx*(p.t+along/p.len),pz=p.route.a.z+p.vz*(p.t+along/p.len),nx=-p.vz/p.len,nz=p.vx/p.len;return{x:px+nx*side*5.5,z:pz+nz*side*5.5,ang:Math.atan2(p.vx,-p.vz)+(direction<0?Math.PI:0)};
    }

    function cityTexture(c) {
      const canvas=document.createElement("canvas");canvas.width=canvas.height=c.layout?1024:256;const ctx=canvas.getContext("2d"),road=c.roadWidth/ c.blockSize*256,side=Math.min(15,road*.42);
      const grass=c.biome==="desert"?"#b89a6b":c.biome==="coastal"?"#82916f":c.biome==="industrial"?"#777962":c.biome==="green"?"#527b52":"#65744d";
      ctx.fillStyle=grass;ctx.fillRect(0,0,256,256);
      if(c.layout){
        ctx.fillStyle="#788568";ctx.fillRect(0,0,canvas.width,canvas.height);
        for(let i=0;i<2600;i++){const n=(i*73+seedFor(c.id)*.001)%canvas.width;ctx.fillStyle=i%3?"rgba(226,219,183,.045)":"rgba(24,48,35,.085)";ctx.fillRect(n,(i*139)%canvas.height,2+(i%4),2+(i%4))}
        const px=x=>canvas.width/2+x/c.size*canvas.width,py=z=>canvas.height/2+z/c.size*canvas.height;
        for(const d of c.layout.districts){ctx.beginPath();d.outline.forEach(([x,z],i)=>i?ctx.lineTo(px(x),py(z)):ctx.moveTo(px(x),py(z)));ctx.closePath();ctx.fillStyle=d.fill;ctx.globalAlpha=d.id==="outskirts"?.12:.34;ctx.fill();ctx.globalAlpha=1}
        ctx.beginPath();c.layout.lake.forEach(([x,z],i)=>i?ctx.lineTo(px(x),py(z)):ctx.moveTo(px(x),py(z)));ctx.closePath();ctx.fillStyle="#438fa1";ctx.fill();ctx.strokeStyle="#c7b999";ctx.lineWidth=8;ctx.stroke();
        for(const r of c.layout.runtimeRoads){ctx.beginPath();r.samples.forEach((p,i)=>i?ctx.lineTo(px(p.x-c.x),py(p.z-c.z)):ctx.moveTo(px(p.x-c.x),py(p.z-c.z)));ctx.strokeStyle="#5a5a51";ctx.lineWidth=r.width/c.size*canvas.width;ctx.lineCap=ctx.lineJoin="round";ctx.stroke()}
        const texture=new THREE.CanvasTexture(canvas);texture.wrapS=texture.wrapT=THREE.ClampToEdgeWrapping;texture.anisotropy=2;return texture;
      }
      for(let i=0;i<720;i++){const n=(i*73+seedFor(c.id)*.001)%255;ctx.fillStyle=i%3?"rgba(220,218,169,.045)":"rgba(18,48,27,.09)";ctx.fillRect(n,(i*139)%256,2+(i%3),2+(i%3))}
      const pavement=c.id==="old"?"#aa8d73":"#b1aa94";ctx.fillStyle=pavement;ctx.fillRect(0,road/2,256,side);ctx.fillRect(0,256-road/2-side,256,side);ctx.fillRect(road/2,0,side,256);ctx.fillRect(256-road/2-side,0,side,256);
      ctx.fillStyle="#353837";ctx.fillRect(0,0,256,road/2);ctx.fillRect(0,256-road/2,256,road/2);ctx.fillRect(0,0,road/2,256);ctx.fillRect(256-road/2,0,road/2,256);
      ctx.fillStyle="rgba(235,221,193,.78)";ctx.fillRect(0,road/2-1.3,256,1.3);ctx.fillRect(0,256-road/2,256,1.3);ctx.fillRect(road/2-1.3,0,1.3,256);ctx.fillRect(256-road/2,0,1.3,256);
      ctx.fillStyle="#e4bd53";ctx.fillRect(.5,0,1.1,256);ctx.fillRect(254.4,0,1.1,256);ctx.fillRect(0,.5,256,1.1);ctx.fillRect(0,254.4,256,1.1);
      ctx.setLineDash([7,8]);ctx.strokeStyle="#eee7d8";ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(0,road*.25);ctx.lineTo(256,road*.25);ctx.moveTo(0,256-road*.25);ctx.lineTo(256,256-road*.25);ctx.moveTo(road*.25,0);ctx.lineTo(road*.25,256);ctx.moveTo(256-road*.25,0);ctx.lineTo(256-road*.25,256);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle="rgba(247,239,220,.9)";for(let i=0;i<7;i++){const k=4+i*4,bar=2.2;ctx.fillRect(road*.04,k,road*.42,bar);ctx.fillRect(256-road*.46,k,road*.42,bar);ctx.fillRect(k,road*.04,bar,road*.42);ctx.fillRect(k,256-road*.46,bar,road*.42)}
      const texture=new THREE.CanvasTexture(canvas);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(c.size/c.blockSize,c.size/c.blockSize);texture.offset.set(.5*(Math.round(c.size/c.blockSize)%2),.5*(Math.round(c.size/c.blockSize)%2));texture.anisotropy=2;return texture;
    }
    function createCityGround(c) {
      const m=new THREE.Mesh(new THREE.PlaneGeometry(c.size,c.size),new THREE.MeshLambertMaterial({map:cityTexture(c)}));m.rotation.x=-Math.PI/2;m.position.set(c.x,-.008,c.z);m.name=c.name+" road grid";region.add(m);
    }
    function ribbonGeometry(points,width,y,sideOffset=0){
      const positions=[],indices=[];
      for(let i=0;i<points.length;i++){
        const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)||1,nx=-dz/len,nz=dx/len,p=points[i],cx=p.x+nx*sideOffset,cz=p.z+nz*sideOffset;
        positions.push(cx+nx*width/2,y,cz+nz*width/2,cx-nx*width/2,y,cz-nz*width/2);
      }
      for(let i=0;i<points.length-1;i++){const a=i*2,b=a+1,c=a+2,d=a+3;indices.push(a,c,b,b,c,d)}
      const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();return geo;
    }
    function createSuryanagarLake(c){
      const pts=c.layout.lake,shape=new THREE.Shape();pts.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();const waterGeo=new THREE.ShapeGeometry(shape);waterGeo.rotateX(-Math.PI/2);
      const water=new THREE.Mesh(waterGeo,mat("Suryanagar lake water",0x397f91,{roughness:.27,metalness:.08}));water.position.set(c.x,.018,c.z);water.name=c.id==="coast"?"Crescent Bay inlet":"Suryanagar Kere Lake";region.add(water);waterSurfaces.push(water);waterRects.push({poly:pts.map(([x,z])=>({x:c.x+x,z:c.z+z}))});
      if(c.id==="coast"){
        const beach=bayArc(-.22,3.32,73.8).map(([x,z])=>({x:c.x+x,z:c.z+z}));
        region.add(new THREE.Mesh(ribbonGeometry(beach,24,.024),mat("Konkan sand",0xe3cd98,{side:THREE.DoubleSide})));
        return;
      }
      const shoreShape=new THREE.Shape();const outer=pts.map(([x,z])=>{const k=1.045;return[x*k,-z*k]});outer.forEach(([x,z],i)=>i?shoreShape.lineTo(x,z):shoreShape.moveTo(x,z));shoreShape.closePath();
      const hole=new THREE.Path();pts.slice().reverse().forEach(([x,z],i)=>i?hole.lineTo(x,-z):hole.moveTo(x,-z));hole.closePath();shoreShape.holes.push(hole);const shore=new THREE.Mesh(new THREE.ShapeGeometry(shoreShape),mat("Suryanagar lake shore",0xb7aa87));shore.geometry.rotateX(-Math.PI/2);shore.position.set(c.x,.006,c.z);region.add(shore);
    }
    function createSuryanagarRoads(c){
      const yellow=[],white=[],dummy=new THREE.Object3D(),asphalt=mat("Suryanagar asphalt",0x393c3c),sidewalk=mat("Suryanagar sidewalk",0xb2a994),markYellow=mat("Suryanagar lane yellow",0xe8c04d,{roughness:.58}),markWhite=mat("Suryanagar lane white",0xeeeae0,{roughness:.58});
      function segDist(x,z,a,b){
        const dx=b.x-a.x,dz=b.z-a.z,lenSq=dx*dx+dz*dz||1;
        const t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/lenSq));
        return Math.hypot(x-(a.x+dx*t),z-(a.z+dz*t));
      }
      function inIntersection(road,x,z,pad=0.6){
        const near=roadSegmentsNear(c,x,z,pad+18);
        for(const seg of near){
          if(seg.road.id===road.id)continue;
          if(segDist(x,z,seg.a,seg.b)<seg.width*.5+pad)return true;
        }
        return false;
      }
      function addTrimmedRibbon(group,road,samples,lineWidth,y,sideOffset,material,name,pad=0.5){
        let run=[];
        const flush=()=>{
          if(run.length>=2){
            const mesh=new THREE.Mesh(ribbonGeometry(run,lineWidth,y,sideOffset),material);
            mesh.name=name;group.add(mesh);
          }
          run=[];
        };
        for(let i=0;i<samples.length;i++){
          const p=samples[i];
          if(inIntersection(road,p.x,p.z,pad)){flush();continue}
          run.push(p);
        }
        flush();
      }
      for(const road of c.layout.runtimeRoads){
        const group=new THREE.Group();group.name=c.name+" road: "+road.name;region.add(group);
        for(const side of [-1,1]){const geo=ribbonGeometry(road.samples,road.sidewalk,.023,side*(road.width/2+road.sidewalk/2)),walk=new THREE.Mesh(geo,sidewalk);walk.name=road.name+" sidewalk";group.add(walk)}
        const deck=new THREE.Mesh(ribbonGeometry(road.samples,road.width,.045),asphalt);deck.name=road.name+" asphalt";group.add(deck);
        // Fine ~3m samples so lines hug curves and stop right at crossing edges with no big gaps
        const fineSamples=road.curve.getSpacedPoints(Math.max(4,Math.ceil(road.length/3)));
        if(road.width>=23){
          // Wide arterials: continuous double yellow center + inset white edges + dashed white lane dividers
          for(const side of [-.42,.42]){
            addTrimmedRibbon(group,road,fineSamples,.18,.062,side,markYellow,road.name+" yellow center",0.5);
          }
          for(const side of [-(road.width/2-.8),road.width/2-.8]){
            addTrimmedRibbon(group,road,fineSamples,.16,.060,side,markWhite,road.name+" white edge",0.5);
          }
          for(let d=6;d<road.length-6;d+=12){
            const t=d/road.length,p=road.curve.getPointAt(t),tan=road.curve.getTangentAt(t);
            const angle=Math.atan2(tan.x,tan.z),sx=Math.cos(angle),sz=-Math.sin(angle);
            if(inIntersection(road,p.x,p.z,1.2))continue;
            for(const side of [-road.width*.24,road.width*.24]){
              dummy.position.set(p.x+sx*side,.062,p.z+sz*side);
              dummy.rotation.set(0,angle,0);dummy.updateMatrix();
              white.push(dummy.matrix.clone());
            }
          }
        }else if(road.width>=16){
          // Secondary roads: inset white edges + broken yellow center line right up to junctions
          for(const side of [-(road.width/2-.72),road.width/2-.72]){
            addTrimmedRibbon(group,road,fineSamples,.14,.058,side,markWhite,road.name+" white edge",0.5);
          }
          for(let d=5;d<road.length-5;d+=10){
            const t=d/road.length,p=road.curve.getPointAt(t),tan=road.curve.getTangentAt(t);
            if(inIntersection(road,p.x,p.z,0.9))continue;
            const angle=Math.atan2(tan.x,tan.z);
            dummy.position.set(p.x,.061,p.z);
            dummy.rotation.set(0,angle,0);dummy.updateMatrix();
            yellow.push(dummy.matrix.clone());
          }
        }else if(road.width>=10){
          // Local, market, and terminal roads: clean white edges + subtle broken yellow center
          for(const side of [-(road.width/2-.62),road.width/2-.62]){
            addTrimmedRibbon(group,road,fineSamples,.12,.057,side,markWhite,road.name+" white edge",0.4);
          }
          for(let d=4;d<road.length-4;d+=8.5){
            const t=d/road.length,p=road.curve.getPointAt(t),tan=road.curve.getTangentAt(t);
            if(inIntersection(road,p.x,p.z,0.8))continue;
            const angle=Math.atan2(tan.x,tan.z);
            dummy.position.set(p.x,.060,p.z);
            dummy.rotation.set(0,angle,0);dummy.updateMatrix();
            yellow.push(dummy.matrix.clone());
          }
        }
      }
      if(yellow.length){const lines=new THREE.InstancedMesh(new THREE.BoxGeometry(.16,.016,4.0),markYellow,yellow.length);yellow.forEach((m,i)=>lines.setMatrixAt(i,m));lines.name="Suryanagar broken center lines";region.add(lines)}
      if(white.length){const lines=new THREE.InstancedMesh(new THREE.BoxGeometry(.15,.016,4.6),markWhite,white.length);white.forEach((m,i)=>lines.setMatrixAt(i,m));lines.name="Suryanagar lane dividers";region.add(lines)}
    }
    function highwayStrip(a,b,index) {
      const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz),angle=Math.atan2(dx,dz),mx=(a.x+b.x)/2,mz=(a.z+b.z)/2,group=new THREE.Group();group.position.set(mx,.035,mz);group.rotation.y=angle;region.add(group);
      const roadMat=mat("highway",0x30343a),edgeMat=mat("shoulder",0x717674),paint=mat("lane paint",0xe6e0ce),yellow=mat("center paint",0xe2c76b);
      const deck=new THREE.Mesh(new THREE.BoxGeometry(28,.18,len+3),roadMat);group.add(deck);
      for(const x of [-15.2,15.2]){const edge=new THREE.Mesh(new THREE.BoxGeometry(2.4,.13,len+3),edgeMat);edge.position.set(x,-.015,0);group.add(edge)}
      for(const x of [-.42,.42]){const line=new THREE.Mesh(new THREE.BoxGeometry(.13,.025,len),yellow);line.position.set(x,.105,0);group.add(line)}
      const dashes=[];for(let z=-len/2+9;z<len/2-3;z+=24)for(const x of [-7.2,7.2]){const o=new THREE.Object3D();o.position.set(x,.11,z);o.updateMatrix();dashes.push(o.matrix.clone())}
      if(dashes.length){const inst=new THREE.InstancedMesh(new THREE.BoxGeometry(.14,.035,9),paint,dashes.length);dashes.forEach((m,i)=>inst.setMatrixAt(i,m));group.add(inst)}
      const route={a,b,len,angle,group,feature:index===0?"bridge":index===1?"tunnel":null};highways.push(route);return route;
    }
    function signBoard(c, x,z, angle, label) {
      const group=new THREE.Group();group.position.set(x,0,z);group.rotation.y=angle;region.add(group);
      const postMat=mat("sign steel",0x565e60),boardMat=mat("sign green",0x164c3b),txt=document.createElement("canvas");txt.width=512;txt.height=128;const ctx=txt.getContext("2d");ctx.fillStyle="#164c3b";ctx.fillRect(0,0,512,128);ctx.strokeStyle="#e9e3ce";ctx.lineWidth=8;ctx.strokeRect(5,5,502,118);ctx.fillStyle="#f49b43";ctx.fillRect(20,29,62,14);ctx.fillStyle="#fffaf0";ctx.fillRect(20,43,62,14);ctx.fillStyle="#43865e";ctx.fillRect(20,57,62,14);ctx.strokeStyle="#315d82";ctx.lineWidth=2;ctx.beginPath();ctx.arc(51,50,6,0,Math.PI*2);ctx.stroke();ctx.fillStyle="#fbf4dc";ctx.font="bold 26px Arial";ctx.textAlign="left";ctx.textBaseline="middle";ctx.fillText(label.slice(0,29),100,64);
      const postGeo=new THREE.CylinderGeometry(.13,.19,6,8),post=new THREE.Mesh(postGeo,postMat);post.position.set(0,3,0);group.add(post);const board=new THREE.Mesh(new THREE.PlaneGeometry(18,4.5),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(txt),side:THREE.DoubleSide}));board.position.set(0,6.6,0);group.add(board);
    }
    function routeFurniture(r, i) {
      for(const t of [.28,.72]){const direction=t<.5?1:-1,signX=direction*30*Math.cos(r.angle),signZ=-direction*30*Math.sin(r.angle),x=r.a.x+(r.b.x-r.a.x)*t+signX,z=r.a.z+(r.b.z-r.a.z)*t+signZ;signBoard(cities[Math.min(i+1,cities.length-1)],x,z,r.angle,"BHARAT "+String(i+1).padStart(2,"0")+"  ->  "+(t<.5?cities[i+1]:cities[i]).name);}
      // Shallow rural interchanges: a short exit lane meets the local grid before the city centre.
      for(const t of [.17,.83]){const px=r.a.x+(r.b.x-r.a.x)*t,pz=r.a.z+(r.b.z-r.a.z)*t;for(const side of [-1,1]){const branch=new THREE.Mesh(new THREE.BoxGeometry(10,.13,56),mat("ramp asphalt",0x45494b));branch.position.set(px+side*31,.12,pz);branch.rotation.y=r.angle;region.add(branch)}}
    }
    function createBridge(r) {
      const g=new THREE.Group();g.position.set((r.a.x+r.b.x)/2,-.28,(r.a.z+r.b.z)/2);g.rotation.y=r.angle;region.add(g);

      const railMat=mat("bridge rail",0xb4bbb8),pierMat=mat("bridge pier",0x777e7b);
      for(const x of [-16,16]){const rail=new THREE.Mesh(new THREE.BoxGeometry(.7,1.2,350),railMat);rail.position.set(x,.82,0);g.add(rail);localSolid(g.position.x,g.position.z,r.angle,x,0,.9,350)}
      for(let z=-160;z<=160;z+=64)for(const x of [-12,12]){const p=new THREE.Mesh(new THREE.BoxGeometry(2.5,5,3.5),pierMat);p.position.set(x,-2.5,z);g.add(p)}
      const deck=new THREE.Mesh(new THREE.BoxGeometry(32,.2,350),mat("bridge deck",0x383c40));deck.position.y=.02;g.add(deck);
      const cableMat=mat("bridge cable",0xd2d2c5);for(const x of [-12,12])for(let z=-145;z<=145;z+=48){const post=new THREE.Mesh(new THREE.BoxGeometry(.35,5,.35),railMat);post.position.set(x,3,z);g.add(post)}
      for(const z of [-175,175]){const mast=new THREE.Mesh(new THREE.BoxGeometry(1,15,1),cableMat);mast.position.set(0,7.5,z);g.add(mast)}
    }
    function createTunnel(r) {
      const t=.50,x=r.a.x+(r.b.x-r.a.x)*t,z=r.a.z+(r.b.z-r.a.z)*t,angle=r.angle;
      for(const side of [-1,1]){
        const portal=new THREE.Group();portal.position.set(x+Math.sin(angle)*side*18,0,z+Math.cos(angle)*side*18);portal.rotation.y=angle;region.add(portal);
        for(const edge of [-1,1])localSolid(portal.position.x,portal.position.z,angle,edge*17.5,1.5,4,3);
        const outer=new THREE.Shape();outer.moveTo(-21,0);outer.lineTo(-21,14);outer.quadraticCurveTo(0,22,21,14);outer.lineTo(21,0);outer.closePath();const hole=new THREE.Path();hole.moveTo(-14,0);hole.lineTo(-14,10);hole.quadraticCurveTo(0,17,14,10);hole.lineTo(14,0);hole.closePath();outer.holes.push(hole);
        const geo=new THREE.ExtrudeGeometry(outer,{depth:3,bevelEnabled:false,curveSegments:8}),rock=new THREE.Mesh(geo,mat("tunnel stone",0x646c67));portal.add(rock);
        const dark=new THREE.Mesh(new THREE.BoxGeometry(28,9,1),mat("tunnel dark",0x171d20));dark.position.set(0,5,3.1);portal.add(dark);
        for(const s of [-1,1]){const lamp=new THREE.Mesh(new THREE.BoxGeometry(.45,.3,.45),mat("tunnel marker",0xffcd70,{emissive:0xb77823,emissiveIntensity:.6}));lamp.position.set(s*17,13,.2);portal.add(lamp)}
      }
    }

    const sharedTreeGeo=new THREE.IcosahedronGeometry(1,1),trunkGeo=new THREE.CylinderGeometry(.16,.24,1,6);
    function addTrees(c, count, margin=30) {
      const random=rngFor(seedFor(c.id+"trees")),positions=[];let guard=0;
      while(positions.length<count&&guard++<count*36){
        let x,z;
        if(c.layout){
          const zones=c.layout.districts.filter(d=>["traditional","apartments","lakeside","outskirts"].includes(d.id)),weights=[.29,.2,.37,.14],roll=random();let zone=zones[0],acc=0;
          for(let i=0;i<zones.length;i++){acc+=weights[i];if(roll<=acc){zone=zones[i];break}}
          const xs=zone.outline.map(p=>p[0]),zs=zone.outline.map(p=>p[1]),lx=Math.min(...xs)+random()*(Math.max(...xs)-Math.min(...xs)),lz=Math.min(...zs)+random()*(Math.max(...zs)-Math.min(...zs));
          if(!pointInPolygon(lx,lz,zone.outline))continue;x=c.x+lx;z=c.z+lz;if(districtAt(c,x,z)?.id!==zone.id)continue;
        }else{x=c.x+(random()-.5)*(c.size-2*margin);z=c.z+(random()-.5)*(c.size-2*margin)}
        if(Math.abs(x-c.x)<35||Math.abs(z-c.z)<35||onRoad(x,z))continue;
        if(c.id==="naral"){
          if(!pointInPolygon(x,z,naral.outline))continue;
          if(x>=naral.port.x-96||bridgeDeck(x,z))continue;
          if(window.C13NaralLuxury?.PLOTS.some(pl=>Math.abs(x-pl.x)<pl.w/2+11&&Math.abs(z-pl.z)<pl.d/2+11))continue;
        }
        if(c.layout&&(roadOverlapsSurya(c,x,z,3.1,3.1,0)||waterAtPoint(x,z)))continue;
        if(c.id==="metro"&&Math.abs(z+728)<240&&Math.abs(x)<300)continue;
        if(positions.some(p=>Math.hypot(p.x-x,p.z-z)<(c.id==="naral"?14:4)))continue;
        positions.push({x,z,s:.72+random()*1.15,yaw:random()*Math.PI*2})
      }
      if(!positions.length)return;
      const tropical=c.biome==="green"||c.biome==="coastal",fronds=tropical?8:1;
      const barkGeo=tropical?new THREE.CylinderGeometry(.15,.27,1,7):trunkGeo;
      const canopyGeo=tropical?new THREE.ConeGeometry(.48,3.6,5):sharedTreeGeo;
      if(tropical)canopyGeo.translate(0,1.8,0);
      const trunk=new THREE.InstancedMesh(barkGeo,mat("tree bark "+c.biome,0x70573d),positions.length),leaf=new THREE.InstancedMesh(canopyGeo,mat("tree canopy "+c.biome,c.biome==="desert"?0x777347:c.biome==="alpine"?0x466b4e:c.biome==="coastal"?0x497b63:c.biome==="green"?0x2e6d45:0x347347),positions.length*fronds),o=new THREE.Object3D();
      o.rotation.order="YXZ";
      const coconutGeo=tropical?new THREE.SphereGeometry(.22,6,5):null;
      const coconuts=tropical?new THREE.InstancedMesh(coconutGeo,mat("palm coconuts "+c.biome,0x5e492c),positions.length*3):null;
      positions.forEach((p,i)=>{
        const trunkH=tropical?p.s*7.6:p.s*1.1;
        o.position.set(p.x,trunkH*.5,p.z);
        o.scale.set(tropical?p.s*.68:p.s,trunkH,tropical?p.s*.68:p.s);
        o.rotation.set(0,0,0);
        o.updateMatrix();trunk.setMatrixAt(i,o.matrix);
        for(let f=0;f<fronds;f++){
          const a=p.yaw+f*Math.PI*2/fronds;
          if(tropical){
            o.position.set(p.x,trunkH-.15,p.z);
            o.scale.set(p.s*.95,p.s*1.12,p.s*.32);
            o.rotation.set(0,-a,Math.PI/2+.28+(f%2)*.14);
          }else{
            o.position.set(p.x,p.s*2.0,p.z);
            o.scale.set(p.s*2.3,p.s*2.8,p.s*2.3);
            o.rotation.set(0,0,0);
          }
          o.updateMatrix();leaf.setMatrixAt(i*fronds+f,o.matrix);
        }
        if(coconuts){
          for(let k=0;k<3;k++){
            const ca=p.yaw+k*Math.PI*2/3;
            o.position.set(p.x+Math.cos(ca)*p.s*.22,trunkH-.42,p.z+Math.sin(ca)*p.s*.22);
            o.scale.setScalar(p.s);
            o.rotation.set(0,0,0);
            o.updateMatrix();coconuts.setMatrixAt(i*3+k,o.matrix);
          }
        }
        solids.push({x:p.x,z:p.z,radius:(c.id==="metro"?.52:.32)*p.s});
      });
      region.add(trunk,leaf);
      if(coconuts)region.add(coconuts);
    }
    function createHills(c,count,scale=1) {
      const random=rngFor(seedFor(c.id+"terrain")),rock=mat("terrain "+c.terrainStyle,c.biome==="desert"?0xad895c:c.biome==="alpine"?0x68776c:c.biome==="coastal"?0x697d68:0x657d65,{flatShading:true});
      for(let h=0;h<count;h++){
        let a,dist,radius,height,cx,cz,tries=0;do{a=random()*Math.PI*2;dist=c.size*.68+random()*300;radius=(100+random()*155)*scale;height=(55+random()*115)*scale;cx=c.x+Math.cos(a)*dist;cz=c.z+Math.sin(a)*dist;tries++}while(tries<32&&nearestSegment(cx,cz)?.distance<radius+36);
        const rings=9,sides=24,verts=[],indices=[];
        for(let ring=0;ring<=rings;ring++){const u=ring/rings,fall=(1-u)*(1-u)*(1+2*u);for(let j=0;j<sides;j++){const ang=j*Math.PI*2/sides,noise=1+.11*Math.sin(ang*3+h)*Math.cos(u*5+h),rad=radius*u*noise,y=height*fall*(.87+.13*Math.sin(ang*4+h));verts.push(cx+Math.cos(ang)*rad,y,cz+Math.sin(ang)*rad)}}
        for(let ring=0;ring<rings;ring++)for(let j=0;j<sides;j++){const a0=ring*sides+j,b0=ring*sides+(j+1)%sides,c0=(ring+1)*sides+j,d0=(ring+1)*sides+(j+1)%sides;indices.push(a0,c0,b0,b0,c0,d0)}
        const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();region.add(new THREE.Mesh(geo,rock));
        if(c.terrainStyle==="mountain"&&h%2===0){const cap=new THREE.Mesh(new THREE.ConeGeometry(radius*.19,height*.13,7),mat("snow cap",0xd6d7d2));cap.position.set(cx,height*.87,cz);cap.scale.set(1,.55,1);region.add(cap)}
      }
    }
    function createCoastline(c) {
      if(c.biome!=="coastal")return;
      const waterX=c.x-c.size*.48,halfW=c.size*.23,halfD=c.size*.31;
      waterRects.push({x:waterX,z:c.z,hw:halfW,hd:halfD});
      const water=mesh(new THREE.PlaneGeometry(halfW*2,halfD*2),mat("regional sea",0x367f9a,{roughness:.31,metalness:.1}));water.rotation.x=-Math.PI/2;water.position.set(waterX,.012,c.z);
      const sand=mesh(new THREE.PlaneGeometry(25,halfD*2),mat("coastal sand",0xd0b881));sand.rotation.x=-Math.PI/2;sand.position.set(waterX+halfW+12,-.001,c.z);
      for(let i=0;i<6;i++){const foam=new THREE.Mesh(new THREE.BoxGeometry(2,.025,halfD*1.7),mat("shore foam",0xc6e5df));foam.position.set(waterX+halfW-1-i*2,.017,c.z);region.add(foam)}
    }
    function waterAtPoint(x,z){
      if(!bridgeDeck(x,z)&&!landAt(x,z))return true;
      const dx=(x-coast.x-bayOrigin)/bayScale,dz=(z-coast.z)/bayScale;
      const along=dx*Math.sin(.19)-dz*Math.cos(.19),across=dx*Math.cos(.19)+dz*Math.sin(.19);
      if(along>=52.45&&along<=78.5&&Math.abs(across)<=1.85)return false;
      return waterRects.some(w=>w.poly?pointInPolygon(x,z,w.poly.map(p=>[p.x,p.z])):Math.abs(x-w.x)<w.hw&&Math.abs(z-w.z)<w.hd)}
    function createSuryanagarPark(c){
      const zone=c.layout.districts.find(d=>d.id==="lakeside"),shape=new THREE.Shape();zone.outline.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));shape.closePath();const lawn=new THREE.Mesh(new THREE.ShapeGeometry(shape),mat("Suryanagar lakeside lawns",0x587b50));lawn.geometry.rotateX(-Math.PI/2);lawn.position.set(c.x,-.004,c.z);lawn.name="Kere lakeside park grounds";region.add(lawn);
      const lake=c.layout.lake,center=lake.reduce((a,p)=>[a[0]+p[0]/lake.length,a[1]+p[1]/lake.length],[0,0]),pathPoints=lake.map(([x,z])=>({x:c.x+center[0]+(x-center[0])*1.11,z:c.z+center[1]+(z-center[1])*1.11}));pathPoints.push(pathPoints[0]);const path=new THREE.Mesh(ribbonGeometry(pathPoints,4,.032),mat("Suryanagar lakeside walk",0xd2c4a3));path.name="Kere Lake walking path";region.add(path);
      const benchMat=mat("Suryanagar park benches",0x76573b),legMat=mat("Suryanagar bench iron",0x343b3d);
      for(let i=0;i<8;i++){const j=Math.floor(i/8*lake.length),p=lake[j],q=lake[(j+1)%lake.length],x=(p[0]+q[0])/2,z=(p[1]+q[1])/2,angle=Math.atan2(q[0]-p[0],q[1]-p[1]),g=new THREE.Group();g.position.set(c.x+center[0]+(x-center[0])*1.1,.035,c.z+center[1]+(z-center[1])*1.1);g.rotation.y=angle;const seat=new THREE.Mesh(new THREE.BoxGeometry(4,.28,.72),benchMat);seat.position.y=.62;g.add(seat);for(const sx of [-1.55,1.55]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.16,.62,.62),legMat);leg.position.set(sx,.31,0);g.add(leg)}region.add(g);solids.push({x:g.position.x,z:g.position.z,w:4.5,d:1.4,angle})}
    }
    function createPark(c) {
      if(c.layout){createSuryanagarPark(c);return}
      if(!c.parkStyle)return;
      const off=c.parkStyle==="lookout"?{x:c.blockSize*.5,z:-c.blockSize*4.5}:c.parkStyle==="yard"?{x:-c.blockSize*4.5,z:c.blockSize*4.5}:{x:-c.blockSize*4.5,z:-c.blockSize*4.5},size=c.blockSize-14,x=c.x+off.x,z=c.z+off.z,g=new THREE.Group();g.position.set(x,.025,z);region.add(g);
      const ground=new THREE.Mesh(new THREE.PlaneGeometry(size,size),mat("park grass",0x497b4a));ground.rotation.x=-Math.PI/2;g.add(ground);
      const pathMat=mat("park path",0xc2b99f),path1=new THREE.Mesh(new THREE.PlaneGeometry(size*.75,5),pathMat),path2=new THREE.Mesh(new THREE.PlaneGeometry(5,size*.75),pathMat);path1.rotation.x=path2.rotation.x=-Math.PI/2;path1.position.y=path2.position.y=.012;g.add(path1,path2);
      if(c.parkStyle==="lake"||c.parkStyle==="oasis"||c.parkStyle==="promenade"){const pond=new THREE.Mesh(new THREE.CircleGeometry(size*.19,32),mat("park pond",0x3888a0,{roughness:.26}));pond.rotation.x=-Math.PI/2;pond.position.set(size*.14,.025,-size*.12);pond.scale.set(1.45,.8,1);g.add(pond)}
      const benchMat=mat("park benches",0x76573b);for(const [bx,bz] of [[-size*.3,0],[size*.3,0],[0,size*.3],[0,-size*.3]]){const seat=new THREE.Mesh(new THREE.BoxGeometry(6,.35,1.3),benchMat);seat.position.set(bx,.7,bz);g.add(seat);const leg=new THREE.Mesh(new THREE.BoxGeometry(.3,.8,.3),benchMat);leg.position.set(bx-2,.35,bz);g.add(leg);const leg2=leg.clone();leg2.position.x=bx+2;g.add(leg2);localSolid(x,z,0,bx,bz,6,1.5)}
      const trees=new THREE.InstancedMesh(sharedTreeGeo,mat("park canopy",0x347b4c),8),o=new THREE.Object3D();for(let i=0;i<8;i++){const a=i*Math.PI/4,tx=Math.cos(a)*size*.39,tz=Math.sin(a)*size*.39;o.position.set(tx,4.5,tz);o.scale.set(2.7,4,2.7);o.updateMatrix();trees.setMatrixAt(i,o.matrix);solids.push({x:x+tx,z:z+tz,radius:1.15})}g.add(trees);
      const posts=new THREE.InstancedMesh(new THREE.CylinderGeometry(.09,.14,4.5,7),mat("park lamp posts",0x51585a),2),heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.34,8,6),mat("park lamp glow",0xffd893,{emissive:0xffb84a,emissiveIntensity:.62}),2);for(let i=0;i<2;i++){const lx=(i?1:-1)*size*.27;o.position.set(lx,2.25,0);o.scale.set(1,1,1);o.updateMatrix();posts.setMatrixAt(i,o.matrix);o.position.y=4.7;o.updateMatrix();heads.setMatrixAt(i,o.matrix);solids.push({x:x+lx,z,radius:.14})}g.add(posts,heads);
    }
    function landmark(c,l) {
      const g=new THREE.Group();g.position.set(l.worldX,0,l.worldZ);region.add(g);const stone=mat("landmark stone "+c.id,c.colorTheme[0]),trim=mat("landmark trim",0xe0d8c5),glass=mat("landmark glass",0x79c8d9,{metalness:.24,roughness:.3}),dark=mat("landmark dark",0x273137),green=mat("landmark green",0x327d4e),water=mat("landmark water",0x438ba1,{roughness:.25});
      const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
      if(l.type==="gateway"){
        box(60,3,44,stone,0,1.5,0);for(const x of [-22,22]){box(7,27,8,trim,x,15,0);const cap=new THREE.Mesh(new THREE.SphereGeometry(5,12,8),trim);cap.scale.y=.48;cap.position.set(x,31,0);g.add(cap);const fin=new THREE.Mesh(new THREE.ConeGeometry(2.1,8,8),stone);fin.position.set(x,37,0);g.add(fin)}
        box(53,5,9,stone,0,27,0);const arch=new THREE.Mesh(new THREE.TorusGeometry(16,2.4,8,32,Math.PI),trim);arch.position.set(0,28,4.8);g.add(arch);box(30,4,2,glass,0,17,4.5);
      }else if(l.type==="temple"){
        box(55,3,48,stone,0,1.5,0);box(34,13,30,trim,0,9.5,0);for(let i=0;i<5;i++){const w=29-i*4,d=26-i*3,y=18+i*5;box(w,3,d,stone,0,y,0);for(const x of [-w*.36,w*.36]){const pil=new THREE.Mesh(new THREE.CylinderGeometry(.8,.95,4,8),trim);pil.position.set(x,y+3.2,d*.46);g.add(pil)}}const shikhara=new THREE.Mesh(new THREE.ConeGeometry(11,22,8),trim);shikhara.position.y=48;g.add(shikhara);const flag=new THREE.Mesh(new THREE.ConeGeometry(1.5,5,3),mat("temple saffron flag",0xe98535));flag.position.set(0,61,0);g.add(flag);
      }else if(l.type==="stepwell"){
        const basin=mat("stepwell water",0x355f66,{roughness:.35});for(let tier=0;tier<6;tier++){const w=68-tier*9,d=60-tier*8,y=.5+tier*1.6;box(w,.65,d,stone,0,y,0);box(w-5,.34,2.4,trim,0,y+.48,d*.5-2);box(w-5,.34,2.4,trim,0,y+.48,-d*.5+2);box(2.4,.34,d-7,trim,w*.5-2,y+.48,0);box(2.4,.34,d-7,trim,-w*.5+2,y+.48,0)}const well=new THREE.Mesh(new THREE.PlaneGeometry(19,16),basin);well.rotation.x=-Math.PI/2;well.position.y=.2;g.add(well);for(const x of [-25,25])for(const z of [-21,21])box(4,10,4,trim,x,7,z);
      }else if(l.type==="promenade"){
        const path=new THREE.Mesh(new THREE.PlaneGeometry(185,50),mat("seafront paving",0xb5a58d));path.rotation.x=-Math.PI/2;path.position.y=.08;g.add(path);box(185,.6,2,trim,0,.45,22);box(185,.4,2,glass,0,.7,24);for(let i=0;i<9;i++){const x=-80+i*20;const palm=new THREE.Group();palm.position.set(x,0,-12);g.add(palm);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.45,.7,10,7),mat("promenade palm trunk",0x80613f));trunk.position.y=5;palm.add(trunk);for(let a=0;a<7;a++){const frond=new THREE.Mesh(new THREE.ConeGeometry(1,8,5),green);frond.position.set(Math.cos(a*Math.PI*2/7)*2,10+Math.sin(a*Math.PI*2/7)*.8,Math.sin(a*Math.PI*2/7)*2);frond.rotation.z=.65;frond.rotation.y=a*Math.PI*2/7;palm.add(frond)}if(i%2===0){box(5,1,1.5,stone,x,.65,5);for(const z of [4,6]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.7,6),dark);leg.position.set(x,.35,z);g.add(leg)}}}
      }else if(l.type==="spire"||l.type==="glassTower"){box(42,8,36,trim,0,4,0);box(26,94,26,glass,0,55,0);box(34,14,34,stone,0,111,0);const tip=new THREE.Mesh(new THREE.ConeGeometry(6,44,8),trim);tip.position.y=140;g.add(tip);for(let y=24;y<98;y+=12)box(29,.7,29,trim,0,y,0)}
      else if(l.type==="wheel"){const wheel=new THREE.Mesh(new THREE.TorusGeometry(28,2.2,8,48),trim);wheel.position.y=36;g.add(wheel);for(const side of [-1,1])box(2,38,2,stone,side*30,19,0);box(2,60,2,stone,-30,30,0);box(2,60,2,stone,30,30,0)}
      else if(l.type==="pier"){g.rotation.y=-Math.PI/2;box(20,1,150,trim,0,1,0);for(let z=-60;z<=60;z+=20){box(1,9,1,stone,-8,-3,z);box(1,9,1,stone,8,-3,z)}for(let x=-5;x<=5;x+=5)box(1,.2,138,glass,x,1.7,0)}
      else if(l.type==="lookout"){const deck=new THREE.Mesh(new THREE.CylinderGeometry(26,30,2,16),trim);deck.position.y=25;g.add(deck);for(let i=0;i<12;i++){const a=i*Math.PI/6;box(.55,6,.55,stone,Math.cos(a)*25,29,Math.sin(a)*25)}for(const side of [-1,1]){const ramp=new THREE.Mesh(new THREE.BoxGeometry(38,.6,5),stone);ramp.position.set(side*20,13,0);ramp.rotation.z=side*.46;g.add(ramp)}}
      else if(l.type==="lodge"){box(42,16,34,stone,0,8,0);for(const x of [-16,-8,0,8,16])box(2,6,.4,glass,x,8,17.2);const roof=new THREE.ConeGeometry(30,16,4);const r=new THREE.Mesh(roof,trim);r.position.y=24;r.rotation.y=Math.PI/4;g.add(r)}
      else if(l.type==="refinery"){for(let i=0;i<4;i++){const tank=new THREE.Mesh(new THREE.CylinderGeometry(14,14,20+i%2*9,12),trim);tank.position.set((i%2)*38-19,10+(i%2)*4,Math.floor(i/2)*38-19);g.add(tank);box(8,50,8,dark,(i%2)*38-19,25,Math.floor(i/2)*38-19)}for(const x of [-30,30])box(8,68,8,stone,x,34,-62)}
      else if(l.type==="cranes"||l.type==="containerPort"){for(let i=0;i<5;i++){const x=i*17-34;box(15,8,13,mat("freight container "+i,[0xc8533d,0x295e79,0xd49a38,0x4d775b][i%4]),x,4,0);box(15,8,13,mat("freight stack "+i,[0x315a70,0xc46a38,0x68724b][i%3]),x,12,17)}for(const x of [-35,35]){box(2,52,2,trim,x,26,-44);box(2,2,85,trim,x,51,-4);box(2,38,2,trim,x+17,32,13)}}
      else if(l.type==="mesa"){for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(48-i*8,64-i*9,13,7),mat("mesa strata "+i,0xa57b50));m.position.set(i*22-25,6+i*12,0);g.add(m)}}
      else if(l.type==="solar"){for(let row=0;row<5;row++)for(let col=0;col<7;col++){const panel=new THREE.Mesh(new THREE.BoxGeometry(8,.3,5),mat("solar panel "+row,0x233f56,{metalness:.5,roughness:.25}));panel.position.set(col*10-30,3,row*9-18);panel.rotation.x=-.18;g.add(panel)}}
      else if(l.type==="lake"){const lake=new THREE.Mesh(new THREE.CircleGeometry(76,36),water);lake.rotation.x=-Math.PI/2;lake.scale.set(1.5,.8,1);lake.position.y=.12;g.add(lake);for(let i=0;i<7;i++){const t=i*Math.PI*2/7,tree=new THREE.Mesh(sharedTreeGeo,green);tree.position.set(Math.cos(t)*105,5,Math.sin(t)*76);tree.scale.set(9,13,9);g.add(tree)}}
      else if(l.type==="arboretum"){for(let i=0;i<5;i++){const tree=new THREE.Mesh(sharedTreeGeo,green);tree.position.set((i-2)*24,7,(i%2)*28);tree.scale.set(10,15,10);g.add(tree)}const sign=box(44,8,2,trim,0,5,32);box(4,7,4,stone,-17,3,32);box(4,7,4,stone,17,3,32)}
      else if(l.type==="fountain"){const base=new THREE.Mesh(new THREE.CylinderGeometry(23,25,2,32),trim);base.position.y=1;g.add(base);const pool=new THREE.Mesh(new THREE.CircleGeometry(21,32),water);pool.rotation.x=-Math.PI/2;pool.position.y=2.1;g.add(pool);for(let i=0;i<4;i++){const jet=new THREE.Mesh(new THREE.CylinderGeometry(.3,.6,12,8),glass);jet.position.set(Math.cos(i*Math.PI/2)*12,8,Math.sin(i*Math.PI/2)*12);g.add(jet)}}
      else if(l.type==="clock"){box(30,9,25,stone,0,4.5,0);box(15,62,15,trim,0,39,0);for(const z of [-8,8]){const dial=new THREE.Mesh(new THREE.CircleGeometry(4.5,24),trim);dial.position.set(0,52,z);if(z<0)dial.rotation.y=Math.PI;g.add(dial)}const roof=new THREE.Mesh(new THREE.ConeGeometry(12,18,4),dark);roof.position.y=79;g.add(roof)}
      else if(l.type==="arch"){for(const x of [-17,17])box(6,24,7,stone,x,12,0);box(40,6,9,stone,0,23,0);for(const x of [-12,-6,0,6,12])box(2,4,7,trim,x,19,0)}
      else if(l.type==="circuit"){const shape=new THREE.Shape();shape.moveTo(-145,-90);shape.lineTo(145,-90);shape.lineTo(145,90);shape.lineTo(-145,90);shape.closePath();const hole=new THREE.Path();hole.moveTo(-128,-73);hole.lineTo(-128,73);hole.lineTo(128,73);hole.lineTo(128,-73);hole.closePath();shape.holes.push(hole);const track=new THREE.Mesh(new THREE.ShapeGeometry(shape),mat("race asphalt",0x303338));track.rotation.x=-Math.PI/2;track.position.y=.08;g.add(track);for(let i=0;i<28;i++){const line=box(2,.06,9,trim,-125+i*9,.14,-82)}for(let i=0;i<18;i++){const seat=box(20,3,12,stone,-75+i*9,5,-111);seat.position.x=-78+i*9;box(20,3,12,trim,-78+i*9,8,-111)}box(18,28,15,glass,0,14,-102);solids.push({x:l.worldX,z:l.worldZ,w:300,d:194,passage:true},{x:l.worldX,z:l.worldZ-111,w:160,d:13},{x:l.worldX,z:l.worldZ-102,w:18,d:15})}
      else if(l.type==="paddock"){for(let i=0;i<5;i++){const x=i*22-44;box(20,9,24,stone,x,4.5,0);box(16,4,.35,glass,x,4,12.2);box(21,.55,25,trim,x,9.2,0)}box(12,28,12,glass,55,14,-28);box(20,2,18,trim,55,29,-28)}
      else if(l.type==="plaza"){const court=new THREE.Mesh(new THREE.PlaneGeometry(42,42),mat("civic plaza",0xafa995));court.rotation.x=-Math.PI/2;court.position.y=.08;g.add(court);const fountain=new THREE.Mesh(new THREE.CylinderGeometry(8,9,1.5,24),mat("plaza fountain",0x6098a5));fountain.position.set(0,.8,0);g.add(fountain);for(let i=0;i<6;i++){const tree=new THREE.Mesh(sharedTreeGeo,green);tree.position.set(-16+i*6.4,5,15);tree.scale.set(2,3.5,2);g.add(tree)}}
      else if(l.type==="cargoAirport"){const runway=new THREE.Mesh(new THREE.PlaneGeometry(360,58),mat("logistics runway",0x373d40));runway.rotation.x=-Math.PI/2;runway.position.set(0,.04,-86);g.add(runway);for(let x=-155;x<155;x+=18)box(8,.1,.6,trim,x,.11,-86);box(116,18,30,glass,0,9,58);box(126,1,34,trim,0,18.5,58);box(20,42,20,stone,86,21,-5);for(const x of [-76,-38,38,76]){box(42,15,34,stone,x,7,145);box(42,1,36,trim,x,15,145)}}
      if(l.type!=="circuit"){const sizes={spire:[48,44],glassTower:[48,44],gateway:[64,48],temple:[60,60],stepwell:[72,64],promenade:[190,55],wheel:[66,66],pier:[150,22],lookout:[62,62],lodge:[46,38],refinery:[78,134],cranes:[90,142],containerPort:[90,142],mesa:[124,124],solar:[80,68],lake:[236,236],arboretum:[50,40],fountain:[54,54],clock:[34,30],arch:[44,12],plaza:[42,42],paddock:[132,60],cargoAirport:[260,246]};const [w,d]=sizes[l.type]||[40,36];solids.push({x:l.worldX,z:l.worldZ,w,d})}
    }
    function accident(c1,c2,kind) {
      const x=(c1.x+c2.x)/2,z=(c1.z+c2.z)/2,dx=c2.x-c1.x,dz=c2.z-c1.z,len=Math.hypot(dx,dz),nx=-dz/len,nz=dx/len,g=new THREE.Group();g.position.set(x+nx*21,0,z+nz*21);g.rotation.y=Math.atan2(dx,dz);region.add(g);
      const body=mat("incident vehicle",kind==="rescue"?0xe4e7e7:0x6c7477),glass=mat("incident glass",0x425965),tire=mat("incident tires",0x17191a),amber=mat("hazard lamps",0xffaa30,{emissive:0xff7a10,emissiveIntensity:.8}),red=mat("incident beacon",0xe53137,{emissive:0xa91620,emissiveIntensity:.8});
      const car=new THREE.Group();car.position.set(-2,.72,0);g.add(car);const shell=new THREE.Mesh(new THREE.BoxGeometry(4.8,1.15,2.05),body);car.add(shell);const cabin=new THREE.Mesh(new THREE.BoxGeometry(2.5,.88,1.75),glass);cabin.position.set(-.15,.83,0);car.add(cabin);for(const wx of [-1.55,1.55])for(const wz of [-1.08,1.08]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.25,10),tire);w.rotation.x=Math.PI/2;w.position.set(wx,-.55,wz);car.add(w)}
      if(kind==="rescue"){const beacon=new THREE.Mesh(new THREE.BoxGeometry(.72,.24,.3),red);beacon.position.set(-.15,1.4,0);car.add(beacon)}else{const light=new THREE.Mesh(new THREE.BoxGeometry(.55,.24,.3),amber);light.position.set(-.15,1.4,0);car.add(light);car.rotation.y=.16}
      const coneMat=mat("incident cones",0xf28b38),coneBand=mat("incident cone bands",0xe8dfca);for(let i=0;i<5;i++){const cone=new THREE.Mesh(new THREE.ConeGeometry(.48,1.25,6),coneMat);cone.position.set(5+i*3,.62,(i%2)*3.5-1.7);g.add(cone);const band=new THREE.Mesh(new THREE.CylinderGeometry(.29,.35,.12,6),coneBand);band.position.set(5+i*3,.8,(i%2)*3.5-1.7);g.add(band)}
      const barrier=new THREE.Mesh(new THREE.BoxGeometry(1.1,1,13),mat("incident barrier",0xe8e0cf));barrier.position.set(20,.5,7);g.add(barrier);localSolid(g.position.x,g.position.z,g.rotation.y,-2,0,5,2.4);localSolid(g.position.x,g.position.z,g.rotation.y,20,7,1.4,13);for(let i=0;i<4;i++){const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.15,.24,2),mat("barrier stripe "+i,i%2?0x292d30:0xef763d));stripe.position.set(19.45,.7,2+i*3.2);g.add(stripe)}
    }

    cities.forEach(c=>{selectRegion(c.name);createCityGround(c);if(c.layout){createSuryanagarLake(c);createSuryanagarRoads(c)}});
    for(const land of lands){
      selectRegion(land.name+" shore");
      const coastline=new THREE.Shape();
      land.outline.forEach(([x,z],i)=>i?coastline.lineTo(x,-z):coastline.moveTo(x,-z));
      const terrain=mesh(new THREE.ShapeGeometry(coastline),mat("island grass",0x84946d));
      terrain.rotation.x=-Math.PI/2;terrain.position.y=-.10;
      const beach=mesh(terrain.geometry,mat("tidal sand",0xdcc399));
      beach.rotation.x=-Math.PI/2;beach.scale.set(1.01,1.01,1);
      beach.position.set(-land.x*.01,-.16,-land.z*.01);
      if(!land.dock)continue;
      const {x,z}=land.port;
      if(!cities.find(c=>c.id===land.id).layout){
        mesh(new THREE.BoxGeometry(x-land.x,.1,15),mat("port pavement",0x42464a),(land.x+x)/2,.015,z);
      }
      if(land===naral){
        window.C13NaralHarbour.build(THREE,region,land.port,solids);
        signBoard(null,x-63,z+8,Math.PI/2,"Naral Fish Market");
        signBoard(null,x-18,z+10,Math.PI/2,"Naral Cruise Terminal");
        continue;
      }
      mesh(new THREE.BoxGeometry(58,.22,48),mat("terminal apron",0x888279),x,.01,z);
      mesh(new THREE.BoxGeometry(44,.6,10),mat("pier timber",0x956f50),x+24,.18,z+16);
      mesh(new THREE.BoxGeometry(10,.9,3),mat("gangway ramp",0xc4b89c),x+42,.7,z+16);
      for(let bx=10;bx<=42;bx+=10){
        mesh(new THREE.BoxGeometry(.85,1.15,.85),mat("pier bollard",0x343d40),x+bx,.75,z+12.2);
        mesh(new THREE.BoxGeometry(.85,1.15,.85),mat("pier bollard",0x343d40),x+bx,.75,z+19.8);
      }
      if(window.createCruiseShip){
        const berth=window.createCruiseShip(THREE,{name:land.name+" Cruise Liner",scale:.56,accent:land.id==="coast"?0x2f8f9d:land.id==="beacon"?0xd99b26:0xdf782f});
        berth.ship.position.set(x+55,0,z+20);
        berth.update(0,0,0,0);
        region.add(berth.ship);
        land.cruiseBerth=berth;
      }else{
        mesh(new THREE.BoxGeometry(22,2,8),mat("ferry hull",0x244c61),x+40,.8,z+24);
        mesh(new THREE.BoxGeometry(14,3,6),mat("ferry cabin",0xf1d9ae),x+40,3,z+24);
      }
      // Apron and coastal runway sit beside the road terminal.
      mesh(new THREE.BoxGeometry(18,.14,130),mat("airstrip asphalt",0x586167),x,.12,z-66);
      for(let k=0;k<10;k++)mesh(new THREE.BoxGeometry(.42,.04,4),mat("runway white",0xffedc9),x,.22,z-10-k*12);
      land.aircraft=createIslandPlane(THREE);
      land.aircraft.plane.position.set(x,.23,z-17);
      region.add(land.aircraft.plane);
      land.gate={x:x-3.2,z:z-18.65};
      mesh(new THREE.BoxGeometry(2.4,.10,2),mat("boarding mark",0xf0ba54),land.gate.x,.23,land.gate.z);
      signBoard(null,x-9,z+10,Math.PI/2,"Cruise terminal / flights");
    }
    selectRegion("Highway 1");
    highwayStrip(bridgeStart,bridgeEnd,0);
    createBridge({a:{x:1440,z:80},b:{x:1600,z:80},angle:Math.PI/2});
    for(const c of cities){
      selectRegion(c.name);
      if(c.id==="coast"){buildCrescentBay(c);continue}
      if(c.terrainStyle==="mountain")createHills(c,8,1.15);else if(c.terrainStyle==="desert")createHills(c,8,.8);else if(c.terrainStyle==="coastal")createHills(c,3,.63);else if(c.terrainStyle==="forest")createHills(c,8,.82);else if(c.terrainStyle==="rolling")createHills(c,4,.66);

      const treeCount=c.layout?138:c.id==="naral"?28:c.biome==="green"?170:c.biome==="coastal"?45:c.biome==="alpine"?90:c.biome==="desert"?8:c.biome==="industrial"?14:35;addTrees(c,treeCount,c.size*.07);createPark(c);c.landmarks.filter(l=>l.type!=="fishMarket").forEach(l=>landmark(c,l));
    }
    function createStreetlights(c) {
      selectRegion(c.name);
      const fixtures=[],step=Math.max(112,c.blockSize*2),half=c.size*.34;
      if(c.layout){
        for(const road of c.layout.runtimeRoads){if(road.width<15)continue;const spacing=road.class==="arterial"?106:82;
          for(let d=35;d<road.length-20;d+=spacing){const t=d/road.length,p=road.curve.getPointAt(t),tan=road.curve.getTangentAt(t),len=Math.hypot(tan.x,tan.z)||1,nx=-tan.z/len,nz=tan.x/len;
            for(const side of [-1,1])fixtures.push({x:p.x+nx*side*(road.width/2+road.sidewalk+1.25),z:p.z+nz*side*(road.width/2+road.sidewalk+1.25),rot:Math.atan2(tan.x,-tan.z)})
          }
        }
      }else for(let v=-half;v<=half;v+=step){for(const s of [-1,1]){fixtures.push({x:c.x+v,z:c.z+s*(c.roadWidth/2+5),rot:0});fixtures.push({x:c.x+s*(c.roadWidth/2+5),z:c.z+v,rot:Math.PI/2})}}
      if(!fixtures.length)return;
      const fixture=c.fixture,shape=fixture==="heritage"?new THREE.SphereGeometry(.39,8,6):fixture==="utility"?new THREE.BoxGeometry(.62,.42,.66):fixture==="marine"?new THREE.SphereGeometry(.34,10,8):fixture==="solar"?new THREE.BoxGeometry(1.12,.14,.64):fixture==="race"?new THREE.BoxGeometry(1.3,.18,.34):fixture==="modern"?new THREE.BoxGeometry(1.4,.16,.3):fixture==="double"?new THREE.BoxGeometry(1.55,.22,.44):new THREE.BoxGeometry(.92,.32,.68),glow=fixture==="race"?0xff7754:fixture==="marine"?0xaadff0:fixture==="modern"?0xc6e6ff:fixture==="heritage"?0xffc978:0xffd893;
      const poleColor=fixture==="heritage"||fixture==="timber"?0x453d32:0x515b60,poleMat=mat("streetlight pole "+fixture,poleColor),lampMat=mat("streetlight emitter "+fixture,glow,{emissive:glow,emissiveIntensity:.72,roughness:.36}),pole=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.2,7.6,7),poleMat,fixtures.length),head=new THREE.InstancedMesh(shape,lampMat,fixtures.length),arm=new THREE.InstancedMesh(new THREE.BoxGeometry(fixture==="double"?1.35:.9,.1,.14),poleMat,fixtures.length),o=new THREE.Object3D();
      fixtures.forEach((p,i)=>{o.position.set(p.x,3.8,p.z);o.updateMatrix();pole.setMatrixAt(i,o.matrix);o.position.set(p.x,7.25,p.z);o.rotation.y=p.rot;o.updateMatrix();head.setMatrixAt(i,o.matrix);o.position.set(p.x,7.0,p.z);o.rotation.y=p.rot;o.updateMatrix();arm.setMatrixAt(i,o.matrix);solids.push({x:p.x,z:p.z,radius:.2})});region.add(pole,head,arm);
    }
    function createHighwayLights(r, index) {
      selectRegion("Highway "+(index+1));
      const fixtures=[];
      for(let d=110;d<r.len-90;d+=196){if(r.feature==="bridge"&&Math.abs(d-r.len/2)<220)continue;if(r.feature==="tunnel"&&Math.abs(d-r.len/2)<62)continue;const t=d/r.len,x=r.a.x+(r.b.x-r.a.x)*t,z=r.a.z+(r.b.z-r.a.z)*t,nx=Math.cos(r.angle),nz=-Math.sin(r.angle);for(const side of [-1,1])fixtures.push({x:x+nx*19*side,z:z+nz*19*side,rot:r.angle})}
      if(!fixtures.length)return;
      const steel=mat("highway lamp poles",0x4d5558),glow=mat("highway lamp glow",0xffd18a,{emissive:0xffb84a,emissiveIntensity:.7}),poles=new THREE.InstancedMesh(new THREE.CylinderGeometry(.14,.24,8,7),steel,fixtures.length),heads=new THREE.InstancedMesh(new THREE.BoxGeometry(1.25,.2,.44),glow,fixtures.length),arms=new THREE.InstancedMesh(new THREE.BoxGeometry(1.15,.1,.14),steel,fixtures.length),o=new THREE.Object3D();
      fixtures.forEach((p,i)=>{o.position.set(p.x,4,p.z);o.updateMatrix();poles.setMatrixAt(i,o.matrix);o.position.set(p.x,7.65,p.z);o.rotation.y=p.rot;o.updateMatrix();heads.setMatrixAt(i,o.matrix);o.position.set(p.x,7.35,p.z);o.updateMatrix();arms.setMatrixAt(i,o.matrix);solids.push({x:p.x,z:p.z,radius:.24})});region.add(poles,heads,arms);
    }
    cities.forEach(createStreetlights);
    highways.forEach(createHighwayLights);

    // r128 skips per-instance frustum culling. Bound each static region using its
    // actual geometry, including instance transforms for trees and streetlights.
    root.updateMatrixWorld(true);
    const localBox = new THREE.Box3(), instance = new THREE.Matrix4(), transform = new THREE.Matrix4();
    for (const group of regions.values()) {
      const bounds = new THREE.Box3();
      group.traverse(object => {
        object.matrixAutoUpdate = false;
        if (!object.isMesh) return;
        const geometry = object.geometry;
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        if (object.isInstancedMesh) {
          for (let i = 0; i < object.count; i++) {
            object.getMatrixAt(i, instance);
            transform.multiplyMatrices(object.matrixWorld, instance);
            bounds.union(localBox.copy(geometry.boundingBox).applyMatrix4(transform));
          }
        } else {
          bounds.union(localBox.copy(geometry.boundingBox).applyMatrix4(object.matrixWorld));
        }
      });
      group.userData.bounds = bounds;
    }

    const solidBins = new Map(), binSize = 64, emptyBin = [];
    const bin = position => Math.floor(position / binSize);
    for (const solid of solids) {
      if (solid.passage) continue;
      const radius = solid.radius || Math.hypot(solid.w / 2, solid.d / 2);
      for (let x = bin(solid.x-radius); x <= bin(solid.x+radius); x++) {
        for (let z = bin(solid.z-radius); z <= bin(solid.z+radius); z++) {
          const key = roadCellKey(x,z);
          if (!solidBins.has(key)) solidBins.set(key, []);
          solidBins.get(key).push(solid);
        }
      }
    }
    function nearbySolids(left, top, right, bottom) {
      const x0=bin(left), x1=bin(right), z0=bin(top), z1=bin(bottom);
      if (x0===x1 && z0===z1) return solidBins.get(roadCellKey(x0,z0)) || emptyBin;
      const found = new Set();
      for (let x=x0; x<=x1; x++) for (let z=z0; z<=z1; z++) {
        const entries=solidBins.get(roadCellKey(x,z));
        if (entries) for (const solid of entries) found.add(solid);
      }
      return [...found];
    }
    cities.filter(c=>c.layout).forEach(c=>c.layout.buildingPlots=buildSuryanagarPlots(c));
    return {
      root, cities, highways, lands, landAt, portRoads, solids, cityAt, onRoad, trafficLaneNear,
      districtAt(x,z){return districtAt(cityAt(x,z),x,z)},
      roadFacingAngle(x,z){return roadFacingAngle(cityAt(x,z),x,z)},
      buildingPlots(x,z){return cityAt(x,z)?.layout?.buildingPlots||[]},
      pedestrianLaneNear,sidewalkAt,
      advanceTraffic(x,z,state,distance){return advanceTraffic(cityAt(x,z),state,distance)},
      rebindTrafficPath(x,z,angle){return rebindTrafficPath(cityAt(x,z),x,z,angle)},
      roadOverlap(x,z,halfW,halfD,angle=0){
        const c=cityAt(x,z);
        if(c?.layout&&roadOverlapsSurya(c,x,z,halfW,halfD,angle))return true;
        if(c&&!c.layout){const dx=((x-c.x+c.blockSize/2)%c.blockSize+c.blockSize)%c.blockSize-c.blockSize/2,dz=((z-c.z+c.blockSize/2)%c.blockSize+c.blockSize)%c.blockSize-c.blockSize/2;if(Math.abs(dx)<c.roadWidth/2+halfW||Math.abs(dz)<c.roadWidth/2+halfD)return true;}
        return highways.some(r=>{
          const dx=x-(r.a.x+r.b.x)/2,dz=z-(r.a.z+r.b.z)/2,co=Math.cos(r.angle),si=Math.sin(r.angle);
          const localX=co*dx-si*dz,localZ=si*dx+co*dz;
          const extentX=Math.abs(co)*halfW+Math.abs(si)*halfD,extentZ=Math.abs(si)*halfW+Math.abs(co)*halfD;
          return Math.abs(localX)<16.5+extentX&&Math.abs(localZ)<r.len/2+extentZ;
        });
      },
      initialHeading:Math.PI/2,
      nearestSegment,
      solidAt(x,z,pad=0){const span=pad*Math.SQRT2;return nearbySolids(x-span,z-span,x+span,z+span).some(s=>{const dx=x-s.x,dz=z-s.z;if(s.radius)return dx*dx+dz*dz<(s.radius+pad)*(s.radius+pad);const a=s.angle||0,lx=dx*Math.cos(a)-dz*Math.sin(a),lz=dx*Math.sin(a)+dz*Math.cos(a);return Math.abs(lx)<s.w/2+pad&&Math.abs(lz)<s.d/2+pad})},
      vehicleSolidSweep(from,to){
        const collision=window.C13VehicleSystem?.Collision;if(!collision)return null;
        let first=null;const vx=to.x-from.x,vz=to.z-from.z,len=vx*vx+vz*vz,bodyRadius=Math.hypot(from.halfLength,from.halfWidth);
        const pad=bodyRadius+.18;
        const candidates=nearbySolids(Math.min(from.x,to.x)-pad,Math.min(from.z,to.z)-pad,Math.max(from.x,to.x)+pad,Math.max(from.z,to.z)+pad);
        for(const s of candidates){
          const u=len?Math.max(0,Math.min(1,((s.x-from.x)*vx+(s.z-from.z)*vz)/len)):0,qx=from.x+vx*u,qz=from.z+vz*u,objectRadius=s.radius||Math.hypot(s.w/2,s.d/2);
          if(Math.hypot(s.x-qx,s.z-qz)>bodyRadius+objectRadius+.18)continue;
          const t=s.radius?collision.sweptCircle(from,to,{x:s.x,z:s.z,radius:s.radius}):collision.sweptBoxes(from,to,
            {x:s.x,z:s.z,angle:-(s.angle||0),halfLength:s.d/2,halfWidth:s.w/2},
            {x:s.x,z:s.z,angle:-(s.angle||0),halfLength:s.d/2,halfWidth:s.w/2});
          if(t!==null&&(first===null||t<first))first=t;
        }
        return first;
      },
      waterAt(x,z){return waterAtPoint(x,z)},
      setVisible(value, x, z, range=Infinity) {
        root.visible=value;
        if (!value) return;
        for (const group of regions.values()) {
          const bounds=group.userData.bounds;
          group.visible=x===undefined || (x+range>=bounds.min.x && x-range<=bounds.max.x && z+range>=bounds.min.z && z-range<=bounds.max.z);
        }
      },
      drawMap(ctx,w,h,scale,viewX,viewZ,playerX,playerZ,overview=false){
        const sx=x=>w/2+(x-viewX)*scale,sy=z=>h/2+(z-viewZ)*scale;
        ctx.fillStyle="#417d91";ctx.fillRect(0,0,w,h);
        for(const land of lands){
          ctx.beginPath();land.outline.forEach(([x,z],i)=>i?ctx.lineTo(sx(x),sy(z)):ctx.moveTo(sx(x),sy(z)));
          ctx.closePath();ctx.fillStyle="#9ca882";ctx.fill();ctx.strokeStyle="#dfc797";ctx.lineWidth=Math.max(1,8*scale);ctx.stroke();
          if(land===naral){ctx.fillStyle="#c6ba9c";ctx.fillRect(sx(land.port.x+quay.left),sy(land.port.z+quay.north),(quay.right-quay.left)*scale,(quay.south-quay.north)*scale)}
          if(land.dock){ctx.fillStyle="#ffce73";ctx.fillRect(sx(land.port.x)-3,sy(land.port.z)-3,6,6)}
        }
        const drawSurya=(c,showDistricts)=>{
          if(showDistricts)for(const d of c.layout.districts){ctx.beginPath();d.outline.forEach(([x,z],i)=>i?ctx.lineTo(sx(c.x+x),sy(c.z+z)):ctx.moveTo(sx(c.x+x),sy(c.z+z)));ctx.closePath();ctx.fillStyle=d.fill;ctx.globalAlpha=d.id==="outskirts" ? .16 : .32;ctx.fill();ctx.globalAlpha=1}
          const lake=c.layout.lake;ctx.beginPath();lake.forEach(([x,z],i)=>i?ctx.lineTo(sx(c.x+x),sy(c.z+z)):ctx.moveTo(sx(c.x+x),sy(c.z+z)));ctx.closePath();ctx.fillStyle="#3f8294";ctx.fill();ctx.strokeStyle="#c6b99a";ctx.lineWidth=Math.max(.7,5*scale);ctx.stroke();
          ctx.lineCap=ctx.lineJoin="round";
          for(const r of c.layout.runtimeRoads){ctx.beginPath();r.samples.forEach((p,i)=>i?ctx.lineTo(sx(p.x),sy(p.z)):ctx.moveTo(sx(p.x),sy(p.z)));ctx.strokeStyle="rgba(220,207,179,.9)";ctx.lineWidth=Math.max(.75,(r.width+4)*scale);ctx.stroke();ctx.strokeStyle=r.class==="market"?"#544c44":"#353b3e";ctx.lineWidth=Math.max(.65,r.width*scale);ctx.stroke()}
        };
        ctx.lineCap="round";ctx.strokeStyle="#353b3e";ctx.lineWidth=Math.max(2,28*scale);
        for(const r of highways){ctx.beginPath();ctx.moveTo(sx(r.a.x),sy(r.a.z));ctx.lineTo(sx(r.b.x),sy(r.b.z));ctx.stroke()}
        const active=cityAt(playerX,playerZ);
        if(overview){
          for(const c of cities){const left=sx(c.x-c.size/2),right=sx(c.x+c.size/2),top=sy(c.z-c.size/2),bottom=sy(c.z+c.size/2);ctx.fillStyle=c.biome==="coastal"?"rgba(93,153,170,.3)":c.biome==="desert"?"rgba(177,145,92,.24)":c.biome==="green"?"rgba(92,153,88,.28)":"rgba(99,116,105,.24)";ctx.fillRect(left,top,right-left,bottom-top);ctx.strokeStyle="rgba(233,227,205,.72)";ctx.lineWidth=1.5;ctx.strokeRect(left,top,right-left,bottom-top);ctx.save();ctx.beginPath();ctx.rect(left,top,right-left,bottom-top);ctx.clip();
            if(c.layout)drawSurya(c,true);else{ctx.strokeStyle="rgba(60,65,64,.8)";ctx.lineWidth=Math.max(.55,c.roadWidth*scale);const bx=Math.ceil((c.x-c.size/2)/c.blockSize)*c.blockSize,bz=Math.ceil((c.z-c.size/2)/c.blockSize)*c.blockSize;for(let x=bx;x<c.x+c.size/2;x+=c.blockSize){ctx.beginPath();ctx.moveTo(sx(x),top);ctx.lineTo(sx(x),bottom);ctx.stroke()}for(let z=bz;z<c.z+c.size/2;z+=c.blockSize){ctx.beginPath();ctx.moveTo(left,sy(z));ctx.lineTo(right,sy(z));ctx.stroke()}}
            ctx.restore();if(scale<.1)continue;ctx.fillStyle="#fff4d4";ctx.font="bold 10px system-ui";ctx.textAlign="left";ctx.textBaseline="middle";ctx.lineWidth=3;ctx.strokeStyle="#1c2426";ctx.strokeText(c.name,sx(c.x)+9,sy(c.z));ctx.fillText(c.name,sx(c.x)+9,sy(c.z))}
        }else if(active){ctx.save();const leftBound=sx(active.x-active.size/2),topBound=sy(active.z-active.size/2);ctx.beginPath();ctx.rect(leftBound,topBound,active.size*scale,active.size*scale);ctx.clip();
          if(active.layout)drawSurya(active,false);else{ctx.strokeStyle="#9c9a8b";ctx.lineWidth=Math.max(2,(active.roadWidth+10)*scale);const left=Math.ceil((playerX-w/(2*scale)-active.x)/active.blockSize)*active.blockSize+active.x,right=playerX+w/(2*scale);for(let x=left;x<=right;x+=active.blockSize){ctx.beginPath();ctx.moveTo(sx(x),0);ctx.lineTo(sx(x),h);ctx.stroke()}const top=Math.ceil((playerZ-h/(2*scale)-active.z)/active.blockSize)*active.blockSize+active.z,bottom=playerZ+h/(2*scale);for(let z=top;z<=bottom;z+=active.blockSize){ctx.beginPath();ctx.moveTo(0,sy(z));ctx.lineTo(w,sy(z));ctx.stroke()}ctx.strokeStyle="#41474a";ctx.lineWidth=Math.max(1,active.roadWidth*scale);for(let x=left;x<=right;x+=active.blockSize){ctx.beginPath();ctx.moveTo(sx(x),0);ctx.lineTo(sx(x),h);ctx.stroke()}for(let z=top;z<=bottom;z+=active.blockSize){ctx.beginPath();ctx.moveTo(0,sy(z));ctx.lineTo(w,sy(z));ctx.stroke()}}
          ctx.restore()}
        if(w>=400&&!overview){for(const c of cities){const x=sx(c.x),y=sy(c.z);if(x<-100||x>w+100||y<-40||y>h+40)continue;ctx.fillStyle=c.id===active?.id?"#3fe0c5":"#f3d27a";ctx.beginPath();ctx.arc(x,y,Math.max(4,8*scale),0,Math.PI*2);ctx.fill();ctx.font="bold 12px system-ui";ctx.textAlign="center";ctx.textBaseline="bottom";ctx.lineWidth=3;ctx.strokeStyle="#1c2426";ctx.strokeText(c.name,x,y-8);ctx.fillStyle="#fff4d4";ctx.fillText(c.name,x,y-8)}}
      }
    };
  }
  function createDaylight(THREE, scene, sun, fill) {
    // Bake four bands of periodic noise once. The sky then needs a single
    // texture sample per pixel and no downloads, even in a file:// session.
    let seed=469;
    const size=128, pixels=new Uint8Array(size*size*4);
    const layers=[4,8,16,32].map(count=>{
      const values=Float32Array.from({length:count*count},()=>{
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        return seed/4294967296;
      });
      return (u,v)=>{
        const x=u*count, y=v*count, ix=Math.floor(x), iy=Math.floor(y);
        const at=(dx,dy)=>values[((iy+dy)%count)*count+(ix+dx)%count];
        const ease=t=>t*t*(3-2*t), fx=ease(x-ix), fy=ease(y-iy);
        return (at(0,0)*(1-fx)+at(1,0)*fx)*(1-fy)+(at(0,1)*(1-fx)+at(1,1)*fx)*fy;
      };
    });
    for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
      const n=layers.reduce((v,sample,i)=>v+sample(x/size,y/size)*(8>>i),0)/15;
      const i=4*(y*size+x);
      pixels[i]=pixels[i+1]=pixels[i+2]=Math.round(n*255);
      pixels[i+3]=255;
    }
    const cloudMap=new THREE.DataTexture(pixels,size,size,THREE.RGBAFormat);
    cloudMap.wrapS=cloudMap.wrapT=THREE.RepeatWrapping;
    cloudMap.magFilter=THREE.LinearFilter;
    cloudMap.minFilter=THREE.LinearMipMapLinearFilter;
    cloudMap.generateMipmaps=true;
    cloudMap.needsUpdate=true;
    const uniforms={
      horizon:{value:new THREE.Color()}, zenith:{value:new THREE.Color()},
      sunward:{value:new THREE.Vector3()}, clouds:{value:cloudMap}, drift:{value:0}
    };
    const sky=new THREE.Mesh(new THREE.SphereGeometry(640,32,16),new THREE.ShaderMaterial({
      uniforms,side:THREE.BackSide,depthWrite:false,depthTest:false,
      vertexShader:`varying vec3 direction;
        void main() {
          direction=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }`,
      fragmentShader:`varying vec3 direction;
        uniform vec3 horizon,zenith,sunward;
        uniform sampler2D clouds;
        uniform float drift;
        void main() {
          vec3 ray=normalize(direction);
          float up=max(ray.y,0.0);
          vec3 color=mix(horizon,zenith,pow(up,0.50));
          float angle=max(dot(ray,sunward),0.0);
          color+=vec3(0.28,0.15,0.055)*pow(angle,22.0);
          color=mix(color,vec3(1.0,0.96,0.79),smoothstep(0.9994,0.99975,angle));
          vec2 uv=ray.xz*vec2(0.11,0.22)/max(up,0.055)+vec2(drift,0.0);
          float mist=smoothstep(0.51,0.68,texture2D(clouds,uv).r)*smoothstep(0.035,0.18,up);
          color=mix(color,mix(horizon,vec3(1.0),0.66),mist*0.64);
          gl_FragColor=vec4(color,1.0);
        }`
    }));
    sky.name="Open road sky";
    sky.frustumCulled=false;
    sky.renderOrder=-1000;
    sky.visible=false;
    scene.add(sky);

    const colors={dawn:0xf4c5a1,midday:0xbdd7e0,highDawn:0x6392b8,highDay:0x377eb0,
      warmSun:0xffc78b,daySun:0xffedcc,warmFill:0xffe3c6,dayFill:0xd7e9fa};
    for (const key of Object.keys(colors)) colors[key]=new THREE.Color(colors[key]);
    const air={coastal:0xabcfd4,alpine:0xbacada,desert:0xe0bf92,green:0xb1cfbd};
    const tint=new THREE.Color(), target=new THREE.Color();
    const studio={sun:sun.color.clone(),fill:fill.color.clone(),position:sun.position.clone()};
    let elapsed=0, initialized=false;
    return function update(visible,dt,camera,biome) {
      if (!visible) {
        if (sky.visible) {
          sun.color.copy(studio.sun);
          fill.color.copy(studio.fill);
          sun.position.copy(studio.position);
          sky.visible=false;
        }
        return;
      }
      sky.visible=true;
      elapsed=(elapsed+dt)%540;
      const phase=elapsed*Math.PI*2/540+0.24, light=(1-Math.cos(phase))/2;
      const azimuth=phase+0.32;
      uniforms.sunward.value.set(Math.sin(azimuth),0.16+light*0.9,Math.cos(azimuth)).normalize();
      sun.position.copy(uniforms.sunward.value).multiplyScalar(80);
      sun.color.copy(colors.warmSun).lerp(colors.daySun,light);
      fill.color.copy(colors.warmFill).lerp(colors.dayFill,light);
      target.copy(colors.dawn).lerp(colors.midday,light);
      if (air[biome]) target.lerp(tint.setHex(air[biome]),0.34);
      if (!initialized) uniforms.horizon.value.copy(target);
      else uniforms.horizon.value.lerp(target,1-Math.exp(-dt*0.8));
      initialized=true;
      uniforms.zenith.value.copy(colors.highDawn).lerp(colors.highDay,light);
      uniforms.drift.value=elapsed/540;
      sky.position.copy(camera.position);
      scene.fog.color.copy(uniforms.horizon.value);
    };
  }
  window.C13WorldSystem={CITY_CONFIGS,create,createDaylight};
})();
