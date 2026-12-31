import * as T from 'three'

export const outdoorSources=[
  'https://cc.ncku.edu.tw/var/file/213/1213/img/244/770573727.pdf',
  'https://ciis.cc.ncku.edu.tw/%E4%BD%8D%E7%BD%AE%E8%B3%87%E8%A8%8A',
  'https://www.openstreetmap.org/way/376489312'
]

// The plaza drawing is schematic and has no survey scale.
export const plazaStair={x:69.9,z:68.2,dx:0,dz:1,run:9.3,width:2.8,rise:3.5}
const landing={minX:68.1,maxX:71.4,minZ:77.5,maxZ:81.5}
const beds=[
  [72,60.8,2.1,11.5],[82,90.7,12,2.1],[92,67.5,2.2,22],
  [74,51.7,5.5,2.1],[73.2,86.2,2.1,4.2]
]
const machine={x:70.4,z:84.1}

function inRect(x,z,a,b,w,d) {return Math.abs(x-a)<w/2&&Math.abs(z-b)<d/2}
export function outdoorSurface(x,z,flights=[]) {
  const s=plazaStair,t=(x-s.x)*s.dx+(z-s.z)*s.dz,v=(x-s.x)*-s.dz+(z-s.z)*s.dx
  if(x>=landing.minX&&x<=landing.maxX&&z>=landing.minZ&&z<=landing.maxZ)return 3.63
  if(t>=0&&t<s.run&&Math.abs(v)<s.width/2)
    return .13+Math.ceil(t/s.run*20)*s.rise/20
  let height=.13
  for(const f of flights) {
    const t=((x-f.x)*f.dx+(z-f.z)*f.dz)/f.run
    const v=Math.abs((x-f.x)*-f.dz+(z-f.z)*f.dx)
    if(t>=0&&t<1&&v<f.width/2)
      height=Math.max(height,.13+Math.ceil(t*f.steps)*f.rise/f.steps)
  }
  return height
}
export function outdoorObstacle(x,z) {
  return beds.some(([a,b,w,d])=>inRect(x,z,a,b,w+.35,d+.35))||
    inRect(x,z,machine.x,machine.z,1.35,1.0)
}
export function createOutdoors(campus) {
  const group=new T.Group(),batches=new Map(),obj=new T.Object3D()
  const flights=[]
  const boxGeo=new T.BoxGeometry(1,1,1),sphereGeo=new T.IcosahedronGeometry(1,1)
  function instance(kind,color,x,y,z,w,h,d,angle=0) {
    const key=kind+':'+color
    if(!batches.has(key))batches.set(key,{kind,color,matrices:[]})
    obj.position.set(x,y,z);obj.rotation.set(0,angle,0);obj.scale.set(w,h,d);obj.updateMatrix()
    batches.get(key).matrices.push(obj.matrix.clone())
  }
  const box=(c,x,y,z,w,h,d,a=0)=>instance('box',c,x,y,z,w,h,d,a)
  const bush=(c,x,y,z,w,h,d)=>instance('sphere',c,x,y,z,w,h,d)
  const concrete=0xb4ada0,edge=0x918c80,metal=0x69716d,soil=0x665443
  // Paved plaza and its perimeter joints.
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#888278';ctx.fillRect(0,0,256,256)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++) {
    const g=172+((i*17+j*11)%11)
    ctx.fillStyle=`rgb(${g+5},${g+1},${g-8})`;ctx.fillRect(i*32+1,j*32+1,30.6,30.6)
  }
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
  texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(3,5)
  const plaza=new T.Mesh(new T.PlaneGeometry(21,35),new T.MeshStandardMaterial({map:texture,roughness:.95}))
  plaza.rotation.x=-Math.PI/2;plaza.position.set(81.5,.075,72);plaza.receiveShadow=true;group.add(plaza)
  const s=plazaStair
  for(let i=0;i<20;i++) {
    const h=(i+1)*s.rise/20
    box(concrete,s.x,h/2+.09,s.z+(i+.5)*s.run/20,s.width,h,s.run/20+.012)
    box(edge,s.x,h+.095,s.z+(i+.12)*s.run/20,s.width,.035,.055)
  }
  box(concrete,69.75,1.84,79.5,3.3,3.5,4)
  box(concrete,67.5,1.84,79.7,1.25,3.5,2.3)
  function rail(a,b,r=.055) {
    const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start)
    const mesh=new T.Mesh(new T.CylinderGeometry(r,r,delta.length(),8),new T.MeshStandardMaterial({color:metal,metalness:.35,roughness:.55}))
    mesh.position.copy(start).addScaledVector(delta,.5)
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());group.add(mesh)
  }
  function distanceToBuilding(p) {
    let best=Infinity
    for(const b of campus.buildings)for(let i=1;i<b.footprint.length;i++) {
      const [a,c]=[b.footprint[i-1],b.footprint[i]],dx=c[0]-a[0],dz=c[1]-a[1]
      const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)))
      best=Math.min(best,Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz))
    }
    return best
  }
  // OSM step routes near buildings. Rise and direction are estimated from
  // proximity to the building; mapped routes do not provide surveyed heights.
  for(const route of campus.routes.filter(r=>r.highway==='steps')) {
    let a=route.points[0],b=route.points.at(-1)
    const da=distanceToBuilding(a),db=distanceToBuilding(b)
    if(Math.min(da,db)>3||Math.abs(da-db)<1)continue
    if(da<db)[a,b]=[b,a]
    const run=Math.hypot(b[0]-a[0],b[1]-a[1])
    if(run<1||run>22||Math.hypot(a[0]-s.x,a[1]-s.z)<18)continue
    const dx=(b[0]-a[0])/run,dz=(b[1]-a[1])/run
    const rise=Math.min(3.5,run*.32),steps=Math.max(3,Math.ceil(rise/.18))
    const f={x:a[0],z:a[1],dx,dz,run,rise,steps,width:1.15}
    flights.push(f)
    const angle=-Math.atan2(dz,dx)
    for(let i=0;i<steps;i++) {
      const t=(i+.5)*run/steps,h=(i+1)*rise/steps
      box(concrete,a[0]+dx*t,.09+h/2,a[1]+dz*t,run/steps+.01,h,f.width,angle)
    }
    if(rise>1.2)for(const side of [-1,1]) {
      const ox=-dz*side*f.width/2,oz=dx*side*f.width/2
      rail([a[0]+ox,1.08,a[1]+oz],[b[0]+ox,rise+1.08,b[1]+oz],.04)
      for(const t of [0,.5,1]) {
        const x=a[0]+dx*run*t+ox,z=a[1]+dz*run*t+oz,y=.13+rise*t
        rail([x,y,z],[x,y+.95,z],.03)
      }
    }
  }
  for(const x of [s.x-s.width/2+.06,s.x+s.width/2-.06]) {
    for(let j=0;j<=5;j++) {
      const t=j/5,y=.13+t*s.rise,z=s.z+t*s.run
      rail([x,y,z],[x,y+.95,z],.038)
    }
    rail([x,1.08,s.z],[x,4.58,s.z+s.run])
    rail([x,.62,s.z],[x,4.12,s.z+s.run],.03)
  }
  rail([71.35,4.58,77.5],[71.35,4.58,81.45])
  for(const z of [77.5,79.5,81.45])rail([71.35,3.6,z],[71.35,4.58,z],.038)
  rail([68.1,4.58,81.45],[71.35,4.58,81.45])
  // Upper glass door at the landing is an estimated facade detail.
  box(metal,67.05,4.9,79.7,.17,2.55,2.05)
  box(0x668887,67.16,4.9,79.7,.13,2.32,1.82)
  box(metal,67.25,4.9,79.7,.10,2.32,.055)
  for(const [x,z,w,d] of beds) {
    box(edge,x,.25,z,w+.2,.42,d+.2)
    box(soil,x,.46,z,w-.22,.10,d-.22)
    const count=Math.max(2,Math.floor(w*d/1.05))
    for(let i=0;i<count;i++) {
      const u=((i*73)%101)/101,v=((i*47+19)%103)/103
      const px=x+(u-.5)*(w-.4),pz=z+(v-.5)*(d-.4)
      bush([0x52764a,0x65824d,0x718c52][i%3],px,.65,pz,.34,.28+(i%3)*.06,.34)
      if(i%3===0)bush([0xd89a9e,0xe6b961,0xd2a8c5][i%3],px,.91,pz,.14,.13,.14)
    }
  }
  for(const [x,z] of [[71.5,78],[87,78],[87,60],[71.5,60]]) {
    box(edge,x,.13,z,.42,.25,.42)
    rail([x,.2,z],[x,3.8,z],.065)
    box(metal,x,3.83,z,.64,.18,.46)
    box(0xe3d9ad,x,3.72,z,.5,.06,.34)
  }
  // Vending machine placement is illustrative until field verified.
  const {x:mx,z:mz}=machine
  box(0x426875,mx,1.18,mz,1.08,2.12,.72)
  box(0x263d43,mx,.27,mz,1.12,.2,.76)
  box(0x9db8b1,mx-.13,1.48,mz+.37,.68,1.25,.045)
  for(let row=0;row<3;row++)for(let col=0;col<4;col++)
    box([0xd1ad6b,0x7a9c83,0xb37662,0x9da8bb][(row+col)%4],
      mx-.39+col*.17,1.08+row*.37,mz+.402,.105,.24,.035)
  box(0x303e40,mx+.36,1.34,mz+.38,.16,.48,.05)
  box(0x303e40,mx,.63,mz+.39,.65,.20,.06)
  const pond=campus.grounds.find(g=>g.id==='way/376489312')
  if(pond) {
    const p=pond.outline,shape=new T.Shape()
    shape.moveTo(p[0][0],-p[0][1]);for(const [x,z] of p.slice(1))shape.lineTo(x,-z)
    const water=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({
      color:0x548b89,roughness:.24,metalness:.18,transparent:true,opacity:.93,side:T.DoubleSide}))
    water.rotation.x=-Math.PI/2;water.position.y=.16;group.add(water)
    for(let i=1;i<p.length;i++) {
      const [a,b]=[p[i-1],p[i]],dx=b[0]-a[0],dz=b[1]-a[1]
      box(concrete,(a[0]+b[0])/2,.18,(a[1]+b[1])/2,Math.hypot(dx,dz)+.08,.32,.26,-Math.atan2(dz,dx))
    }
  }
  for(const {kind,color,matrices} of batches.values()) {
    const mesh=new T.InstancedMesh(kind==='box'?boxGeo:sphereGeo,
      new T.MeshStandardMaterial({color,roughness:.88}),matrices.length)
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.receiveShadow=true;group.add(mesh)
  }
  return {group,flights}
}
