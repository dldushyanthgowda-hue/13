/* Continuous left-hand traffic lanes with rounded turns at both ends. */
const C13TrafficLanes=(()=>{
  function lane(a,b,width){
    const dx=b.x-a.x,dz=b.z-a.z,straight=Math.hypot(dx,dz);
    const ux=dx/straight,uz=dz/straight,nx=uz,nz=-ux,r=Math.min(5.5,width*.24),arc=Math.PI*r;
    const length=2*(straight+arc);
    function pose(distance){
      let d=((distance%length)+length)%length;
      let along,side,heading;
      if(d<straight){along=d;side=r;heading=0}
      else if((d-=straight)<arc){heading=d/r;along=straight+r*Math.sin(heading);side=r*Math.cos(heading)}
      else if((d-=arc)<straight){along=straight-d;side=-r;heading=Math.PI}
      else{heading=Math.PI+(d-straight)/r;along=r*Math.sin(heading);side=r*Math.cos(heading)}
      const tx=ux*Math.cos(heading)-nx*Math.sin(heading),tz=uz*Math.cos(heading)-nz*Math.sin(heading);
      return{x:a.x+along*ux+side*nx,z:a.z+along*uz+side*nz,angle:Math.atan2(tx,-tz)};
    }
    return {pose,length,x:(a.x+b.x)/2,z:(a.z+b.z)/2,radius:straight/2+r};
  }
  function candidates(world){
    const result=[];
    function stretch(a,b,width){
      const len=Math.hypot(b.x-a.x,b.z-a.z),count=Math.ceil(len/145);
      const point=t=>({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t});
      for(let i=0;i<count;i++)if(len/count>=43)result.push(lane(point((i+.06)/count),point((i+.94)/count),width));
    }
    for(const city of world.cities){
      if(city.layout){
        for(const road of city.layout.runtimeRoads){
          if(road.width<12)continue;
          const points=road.samples;
          for(let i=0;i<points.length-1;i+=13)stretch(points[i],points[Math.min(i+13,points.length-1)],road.width);
        }
      }else{
        const lim=city.size/2-12;
        for(let k=-Math.floor(lim/city.blockSize);k<=Math.floor(lim/city.blockSize);k++){
          const x=city.x+k*city.blockSize,z=city.z+k*city.blockSize;
          stretch({x,z:city.z-lim},{x,z:city.z+lim},city.roadWidth);
          stretch({x:city.x-lim,z},{x:city.x+lim,z},city.roadWidth);
        }
      }
    }
    for(const road of world.highways)stretch(road.a,road.b,28);
    for(const road of world.portRoads)stretch(road.a,road.b,15);
    return result;
  }
  function validate(route,onRoad,hit){
    // Check a padded bus envelope so all smaller road vehicles can share the lane.
    const body=d=>({...route.pose(d),halfLength:4.55,halfWidth:1.62});
    let prev=body(0);
    for(let i=1,n=Math.ceil(route.length/2);i<=n;i++){
      const next=body(route.length*i/n);
      if(!onRoad(next)||hit(prev,next)!==null)return false;
      prev=next;
    }
    return true;
  }
  return {lane,candidates,validate};
})();
