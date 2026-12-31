import * as T from 'three'

const widths={motorway:18,trunk:14,secondary:11,tertiary:8,residential:6,
  unclassified:5.5,service:4.2,living_street:4.5}
function roadWidth(road) {
  const measured=parseFloat(road.width),lanes=parseFloat(road.lanes)
  if(Number.isFinite(measured)&&measured>=2&&measured<=40)return measured
  if(Number.isFinite(lanes)&&lanes>=1&&lanes<=10)return Math.max(3,lanes*3.1)
  return widths[road.highway]||widths[road.highway.replace('_link','')]||5
}

export function streetSegments(roads) {
  const segments=[]
  for(const road of roads)for(let i=1;i<road.points.length;i++) {
    const [x,z]=road.points[i-1],[ex,ez]=road.points[i],length=Math.hypot(ex-x,ez-z)
    if(length<.35||length>250)continue
    segments.push({x,z,dx:(ex-x)/length,dz:(ez-z)/length,length,width:roadWidth(road),road})
  }
  return segments
}
export function nearestRoad(segments,point) {
  let best=null
  for(const s of segments) {
    const t=Math.max(0,Math.min(s.length,(point[0]-s.x)*s.dx+(point[1]-s.z)*s.dz))
    const x=s.x+t*s.dx,z=s.z+t*s.dz,distance=Math.hypot(point[0]-x,point[1]-z)
    if(!best||distance<best.distance)best={segment:s,t,x,z,distance}
  }
  return best
}
export function createStreets(data) {
  const group=new T.Group(),segments=streetSegments(data.roads)
  const batches=new Map(),obj=new T.Object3D()
  function box(color,x,y,z,w,h,d,angle=0) {
    if(w<=0||h<=0||d<=0)return
    if(!batches.has(color))batches.set(color,[])
    obj.position.set(x,y,z);obj.rotation.set(0,angle,0);obj.scale.set(w,h,d);obj.updateMatrix()
    batches.get(color).push(obj.matrix.clone())
  }
  const asphalt=0x515557,curb=0xb0aaa0,paving=0xbdb7a8,white=0xe3dfcf,yellow=0xd1aa48
  const mapped=data.features.map(f=>({...f,road:nearestRoad(segments,f.point)}))
    .filter(f=>f.road&&f.road.distance<f.road.segment.width/2+5)
  const nodes=new Map()
  for(const s of segments)for(const [x,z,t] of [[s.x,s.z,0],[s.x+s.dx*s.length,s.z+s.dz*s.length,s.length]]) {
    const key=x.toFixed(2)+','+z.toFixed(2)
    if(!nodes.has(key))nodes.set(key,[])
    nodes.get(key).push({s,t})
  }
  for(const s of segments) {
    const angle=-Math.atan2(s.dz,s.dx),nx=-s.dz,nz=s.dx
    const at=(t,v=0)=>[s.x+s.dx*t+nx*v,s.z+s.dz*t+nz*v]
    const [x,z]=at(s.length/2)
    box(asphalt,x,.027,z,s.length+.025,.05,s.width,angle)
    const gaps=[]
    for(const t of [0,s.length]) {
      const [px,pz]=at(t),neighbors=nodes.get(px.toFixed(2)+','+pz.toFixed(2))||[]
      if(neighbors.some(n=>n.s.road.id!==s.road.id&&Math.abs(n.s.dx*s.dx+n.s.dz*s.dz)<.88)) {
        const radius=Math.max(s.width/2,...neighbors.map(n=>n.s.width/2))+1.8
        gaps.push([Math.max(0,t-radius),Math.min(s.length,t+radius)])
      }
    }
    for(const f of mapped)if(f.kind==='crossing') {
      const [px,pz]=f.point,t=(px-s.x)*s.dx+(pz-s.z)*s.dz
      if(t>=0&&t<=s.length&&Math.abs((px-s.x)*nx+(pz-s.z)*nz)<s.width/2+1)
        gaps.push([Math.max(0,t-1.4),Math.min(s.length,t+1.4)])
    }
    const clear=t=>!gaps.some(([a,b])=>t>=a&&t<=b)
    const cuts=[0,s.length,...gaps.flat()].sort((a,b)=>a-b)
    const sidewalk=s.road.sidewalk
    const inferred=!sidewalk&&['secondary','tertiary','residential'].includes(s.road.highway)
    const left=inferred||['yes','both','left'].includes(sidewalk)
    const right=inferred||['yes','both','right'].includes(sidewalk)
    for(let i=1;i<cuts.length;i++) {
      const a=cuts[i-1],b=cuts[i],mid=(a+b)/2
      if(b-a<.08||!clear(mid))continue
      for(const side of [-1,1]) {
        if(side<0?!left:!right)continue
        const [cx,cz]=at(mid,side*(s.width/2+.09))
        box(curb,cx,.105,cz,b-a,.20,.18,angle)
        const [px,pz]=at(mid,side*(s.width/2+.18+.75))
        box(paving,px,.085,pz,b-a,.16,1.5,angle)
      }
    }
    if(s.width>=6)for(let t=1.4;t<s.length-1;t+=5)if(clear(t)) {
      const [px,pz]=at(t);box(yellow,px,.056,pz,1.9,.012,.10,angle)
    }
  }
  const bulbs=[],sites=[]
  function siteFor(x,z) {
    let i=sites.findIndex(p=>Math.hypot(x-p[0],z-p[1])<25)
    if(i<0){i=sites.length;sites.push([x,z])}
    return i
  }
  for(const f of mapped) {
    const {segment:s,x,z}=f.road,nx=-s.dz,nz=s.dx,angle=-Math.atan2(s.dz,s.dx)
    if(f.kind==='crossing'&&(f.markings==='yes'||f.markings==='zebra'||f.crossing==='marked'||f.crossing==='zebra')) {
      for(let offset=-s.width/2+.38;offset<s.width/2-.18;offset+=.72)
        box(white,x+nx*offset,.061,z+nz*offset,1.85,.014,.38,angle)
    }
    if(f.kind!=='traffic_signals')continue
    const side=((f.point[0]-x)*nx+(f.point[1]-z)*nz)>=0?1:-1
    const sx=x+nx*side*(s.width/2+.7),sz=z+nz*side*(s.width/2+.7)
    const face=Math.atan2(-s.dx,-s.dz),site=siteFor(x,z)
    const axis=Math.abs(s.dx)>Math.abs(s.dz)?0:1
    box(0x62675f,sx,.10,sz,.3,.2,.3)
    box(0x62675f,sx,1.55,sz,.10,2.9,.10)
    box(0x252a28,sx,2.65,sz,.32,.92,.24,face)
    for(let k=0;k<3;k++)bulbs.push({x:sx+Math.sin(face)*.135,y:2.94-k*.29,
      z:sz+Math.cos(face)*.135,face,site,axis,k})
  }
  for(const [color,matrices] of batches) {
    const mesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),
      new T.MeshStandardMaterial({color,roughness:.93}),matrices.length)
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.receiveShadow=true;group.add(mesh)
  }
  const lenses=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial(),bulbs.length)
  const active=[0xf04b35,0xffbe35,0x39d889].map(c=>new T.Color(c))
  const dark=[0x48201a,0x493716,0x173c28].map(c=>new T.Color(c))
  bulbs.forEach((b,i)=>{
    obj.position.set(b.x,b.y,b.z);obj.rotation.set(0,b.face,0);obj.scale.set(.10,.10,.055)
    obj.updateMatrix();lenses.setMatrixAt(i,obj.matrix)
  })
  group.add(lenses)
  let previous=-1
  function update(seconds) {
    const phase=Math.floor(seconds)%24
    if(phase===previous)return
    previous=phase
    bulbs.forEach((b,i)=>{
      const cycle=(phase+b.site%3*2)%24
      const green=cycle<10?0:cycle>=12&&cycle<22?1:-1
      const amber=cycle>=10&&cycle<12?0:cycle>=22?1:-1
      const lit=b.axis===green?2:b.axis===amber?1:0
      lenses.setColorAt(i,(b.k===lit?active:dark)[b.k])
    })
    if(lenses.instanceColor)lenses.instanceColor.needsUpdate=true
  }
  update(0)
  return {group,update}
}
