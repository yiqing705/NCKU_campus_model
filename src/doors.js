import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

function placements(building,entrances) {
  const p=building.footprint
  let area=0
  for(let i=1;i<p.length;i++)area+=p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1]
  return entrances.flatMap(e=>{
    const a=p[e.edge-1],b=p[e.edge]
    if(!a||!b)return []
    const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
    const width=Math.min(2.6,Math.max(.95,e.width||1.6))
    if(length<width+.3)return []
    const tx=dx/length,tz=dz/length
    const t=T.MathUtils.clamp(e.t,width/2/length+.04,1-width/2/length-.04)
    const x=a[0]+dx*t,z=a[1]+dz*t
    const sign=area>0?-1:1,nx=-tz*sign,nz=tx*sign
    return [{id:e.id,building:building.id,edge:e.edge,x,z,tx,tz,nx,nz,width,
      angle:-Math.atan2(tz,tx),open:false}]
  })
}
export function shellFor(building,height,entrances,shapeFor) {
  const doors=placements(building,entrances)
  if(!doors.length)return null
  const walls=[],p=building.footprint
  function addBox(x,y,z,w,h,d,angle) {
    if(w<.01||h<.01)return
    const g=new T.BoxGeometry(w,h,d).toNonIndexed()
    g.rotateY(angle);g.translate(x,y,z);walls.push(g)
  }
  for(let i=1;i<p.length;i++) {
    const [a,b]=[p[i-1],p[i]],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
    if(len<.01)continue
    const tx=dx/len,tz=dz/len,angle=-Math.atan2(dz,dx)
    const holes=doors.filter(d=>d.edge===i).map(d=>{
      const t=(d.x-a[0])*tx+(d.z-a[1])*tz
      return [Math.max(0,t-d.width/2),Math.min(len,t+d.width/2)]
    }).sort((u,v)=>u[0]-v[0])
    let cursor=0
    for(const [lo,hi] of holes) {
      if(lo>cursor){const t=(lo+cursor)/2;addBox(a[0]+tx*t,height/2,a[1]+tz*t,lo-cursor,height,.24,angle)}
      const t=(lo+hi)/2
      addBox(a[0]+tx*t,(height+Math.min(2.45,height))/2,a[1]+tz*t,
        hi-lo,Math.max(0,height-2.45),.24,angle)
      cursor=Math.max(cursor,hi)
    }
    if(cursor<len){const t=(len+cursor)/2;addBox(a[0]+tx*t,height/2,a[1]+tz*t,len-cursor,height,.24,angle)}
  }
  const floor=new T.ShapeGeometry(shapeFor(p)).toNonIndexed()
  floor.rotateX(-Math.PI/2);floor.translate(0,.02,0);walls.push(floor)
  const wall=mergeGeometries(walls,false)
  const roof=new T.ShapeGeometry(shapeFor(p)).toNonIndexed()
  roof.rotateX(-Math.PI/2);roof.translate(0,height,0)
  const geometry=mergeGeometries([wall,roof],true)
  walls.forEach(g=>g.dispose());wall.dispose();roof.dispose()
  return {geometry,doors}
}
export function createDoorSystem() {
  const group=new T.Group(),doors=[],targets=[]
  const frame=new T.MeshStandardMaterial({color:0x6d7775,metalness:.45,roughness:.42})
  const glass=new T.MeshStandardMaterial({color:0x83aaa6,transparent:true,opacity:.48,roughness:.18,metalness:.1,side:T.DoubleSide,depthWrite:false})
  function box(parent,mat,x,y,z,w,h,d) {
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat)
    m.position.set(x,y,z);parent.add(m);return m
  }
  function add(door) {
    const mount=new T.Group()
    mount.position.set(door.x,.1,door.z);mount.rotation.y=door.angle;group.add(mount)
    const w=door.width,h=2.45
    box(mount,frame,-w/2, h/2,0,.09,h,.25)
    box(mount,frame,w/2,h/2,0,.09,h,.25)
    box(mount,frame,0,h,0,w+.1,.10,.25)
    const hinges=[]
    const outward=Math.sign((-door.tz)*door.nx+door.tx*door.nz)||1
    for(const side of [-1,1]) {
      const hinge=new T.Group();mount.add(hinge);hinge.position.x=side*w/2
      const cx=-side*w/4,leafW=w/2-.025
      box(hinge,glass,cx,h/2,0,leafW,h-.1,.045)
      for(const x of [cx-leafW/2,cx+leafW/2])box(hinge,frame,x,h/2,0,.035,h-.06,.065)
      for(const y of [.07,h-.06])box(hinge,frame,cx,y,0,leafW,.045,.065)
      box(hinge,frame,-side*(leafW-.12),1.1,.09,.035,.38,.09)
      hinges.push({hinge,sign:-side*outward})
    }
    mount.traverse(o=>{if(o.isMesh){o.userData.door=door;targets.push(o)}})
    door.hinges=hinges;door.angleNow=0;doors.push(door)
  }
  function update(dt) {
    for(const d of doors) {
      d.angleNow=T.MathUtils.damp(d.angleNow,d.open?1.48:0,8,dt)
      for(const {hinge,sign} of d.hinges)hinge.rotation.y=sign*d.angleNow
    }
  }
  function passage(building,x,z) {
    return doors.some(d=>d.building===building&&d.open&&d.angleNow>1.05&&
      Math.abs((x-d.x)*d.tx+(z-d.z)*d.tz)<d.width/2-.12&&
      Math.abs((x-d.x)*d.nx+(z-d.z)*d.nz)<1.25)
  }
  function nearest(x,z,max=3.2) {
    let best=null,dist=max
    for(const d of doors){const n=Math.hypot(d.x-x,d.z-z);if(n<dist){best=d;dist=n}}
    return best
  }
  return {group,doors,targets,add,update,passage,nearest,toggle:d=>{d.open=!d.open}}
}
