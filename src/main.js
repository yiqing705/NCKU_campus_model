import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import campus from '../data/ncku-campus.json'
import streetData from '../data/streets.json'
import indoorData from '../data/indoor.json'
import {createAvatar} from './avatar.js'
import {createPlanInterior,planSources} from './plan-interior.js'
import {createStreets} from './streets.js'
import {createOutdoors,outdoorSurface,outdoorObstacle} from './outdoors.js'
import {createTrees} from './trees.js'
import {shellFor,createDoorSystem} from './doors.js'

const scene=new T.Scene()
scene.background=new T.Color(0xaecbd0)
scene.fog=new T.Fog(0xaecbd0,1250,2800)
const overviewFov=52,walkFov=44
const camera=new T.PerspectiveCamera(overviewFov,innerWidth/innerHeight,.5,5000)
scene.add(camera)
const avatar=createAvatar(camera)
camera.position.set(0,820,680)
const renderer=new T.WebGLRenderer({antialias:true,alpha:false})
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))
renderer.setSize(innerWidth,innerHeight)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.outputColorSpace=T.SRGBColorSpace
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=1.12
document.body.append(renderer.domElement)

scene.add(new T.HemisphereLight(0xe6f2f0,0x747064,2.0))
const sun=new T.DirectionalLight(0xfff0d8,3.2)
sun.position.set(-420,720,-300)
sun.castShadow=true
sun.shadow.mapSize.set(2048,2048)
sun.shadow.camera.left=-900;sun.shadow.camera.right=900
sun.shadow.camera.top=900;sun.shadow.camera.bottom=-900
sun.shadow.bias=-.00025
scene.add(sun)

const controls=new OrbitControls(camera,renderer.domElement)
controls.target.set(0,0,80)
controls.enableDamping=true
controls.dampingFactor=.065
controls.minDistance=55
controls.maxDistance=1800
controls.maxPolarAngle=Math.PI*.49

const ground=new T.Mesh(new T.PlaneGeometry(2200,2200),new T.MeshStandardMaterial({color:0x668167,roughness:1}))
ground.rotation.x=-Math.PI/2
ground.position.y=-.15
ground.receiveShadow=true
scene.add(ground)

const colors={
  university:0xbab5a9, school:0xc7c0b2, dormitory:0xc4ae92,
  apartments:0xb8b0a4, yes:0xaaa99f, industrial:0xaaa99a,
  concrete:0xb7b4ab, stone:0xb9b2a0, brick:0xa98777,
  glass:0x718684, metal:0x92928b, wood:0xa08060,
}
function masonryTexture(roof=false) {
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512
  const ctx=canvas.getContext('2d')
  let seed=427
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  ctx.fillStyle=roof?'#e6e6e6':'#dedede';ctx.fillRect(0,0,512,512)
  const rows=roof?8:24,cols=roof?8:12,h=512/rows,w=512/cols
  for(let row=0;row<rows;row++)for(let col=-1;col<cols;col++) {
    const x=(col+(row%2)*.5)*w,y=row*h,g=239+Math.floor(random()*13)
    ctx.fillStyle=`rgb(${g},${g},${g})`;ctx.fillRect(x+1,y+1,w-1.5,h-1.5)
    for(let n=0;n<18;n++) {
      const shade=210+Math.floor(random()*40)
      ctx.fillStyle=`rgba(${shade},${shade},${shade},.23)`
      ctx.fillRect(x+random()*w,y+random()*h,1+random()*2,1)
    }
  }
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(roof ? .2 : .25,roof ? .2 : .3125)
  tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
  return tex
}
const wallTexture=masonryTexture(),roofTexture=masonryTexture(true)
const sideMats=new Map(),roofMats=new Map()
const windowMatrices=[]
const facadeDetails=[]
function detail(x,y,z,w,h,d,rotation,color) {
  const obj=new T.Object3D()
  obj.position.set(x,y,z);obj.rotation.y=rotation;obj.scale.set(w,h,d);obj.updateMatrix()
  facadeDetails.push({matrix:obj.matrix.clone(),color})
}
function material(cache,color,roughness){
  if(!cache.has(color))cache.set(color,new T.MeshStandardMaterial({
    color,roughness,map:cache===roofMats?roofTexture:wallTexture}))
  return cache.get(color)
}
function localShape(points){
  const shape=new T.Shape()
  shape.moveTo(points[0][0],-points[0][1])
  for(const [x,z] of points.slice(1))shape.lineTo(x,-z)
  shape.closePath()
  return shape
}
function center(points){
  const p=points.slice(0,-1)
  return p.reduce((out,q)=>[out[0]+q[0]/p.length,out[1]+q[1]/p.length],[0,0])
}
function addLabel(text,x,z,scale=1){
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#16352fe8';ctx.beginPath();ctx.roundRect(8,8,1008,176,28);ctx.fill()
  ctx.strokeStyle='#d8cfaa';ctx.lineWidth=5;ctx.stroke()
  ctx.fillStyle='#fff7dd';ctx.font='600 82px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,512,96,970)
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
  const sprite=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthTest:false}))
  sprite.position.set(x,Math.max(11,scale*1.3),z)
  sprite.scale.set(Math.max(30,Math.min(115,text.length*5.5)),Math.max(6,Math.min(22,text.length*1.05)),1)
  sprite.userData.campusLabel=true;scene.add(sprite)
}

const buildings=campus.buildings,buildingMeshes=new Map()
const doors=createDoorSystem(),shellBuildings=new Set()
for(const building of buildings){
  const height=building.height||building.levels*3.5||8
  const base=colors[building.facadeMaterial]||colors[building.building]||colors.yes
  const color=new T.Color(base)
  const seed=Number(building.id.match(/\d+$/)?.[0]||1)
  color.offsetHSL((seed%9-4)*.004,0,(seed%13-6)*.008)
  const buildingColor=color.getHex()
  const entrances=indoorData.buildings[building.id]?.entrances||[]
  const shell=shellFor(building,height,entrances,localShape)
  let geometry
  if(shell) {
    geometry=shell.geometry;shellBuildings.add(building.id)
    shell.doors.forEach(d=>doors.add(d))
  } else {
    geometry=new T.ExtrudeGeometry(localShape(building.footprint),{depth:height,bevelEnabled:false,curveSegments:1})
    geometry.rotateX(-Math.PI/2);geometry.computeVertexNormals()
  }
  const roofColor=colors[building.roofMaterial]||new T.Color(buildingColor).multiplyScalar(.79).getHex()
  const mesh=new T.Mesh(geometry,[material(sideMats,buildingColor,.82),material(roofMats,roofColor,.92)])
  mesh.position.y=.1;mesh.castShadow=true;mesh.receiveShadow=true
  mesh.userData={buildingId:building.id,name:building.name,height,levels:building.levels}
  scene.add(mesh)
  buildingMeshes.set(building.id,mesh)
  const floors=building.levels&&height/building.levels>=2.4&&height/building.levels<=4.5
    ?building.levels:Math.max(1,Math.round(height/3.4))
  const floorHeight=height/floors
  const footprintCenter=center(building.footprint)
  const [roofX,roofZ]=footprintCenter
  const roofRoom=footprintState(building.footprint,roofX,roofZ)
  if(height>6&&roofRoom.inside&&roofRoom.distance>3.5) {
    detail(roofX,height+1.1,roofZ,3.2,2,2.5,0,roofColor)
    detail(roofX,height+2.16,roofZ,3.5,.16,2.8,0,colors.metal)
    for(let k=0;k<4;k++)
      detail(roofX,height+.55+k*.25,roofZ+1.26,2.3,.075,.09,0,colors.metal)
  }
  for(let i=1;i<building.footprint.length;i++){
    const [x0,z0]=building.footprint[i-1],[x1,z1]=building.footprint[i]
    const dx=x1-x0,dz=z1-z0,length=Math.hypot(dx,dz)
    if(length<7)continue
    const tangent={x:dx/length,z:dz/length}
    let nx=dz/length,nz=-dx/length
    const mx=(x0+x1)/2,mz=(z0+z1)/2
    if((mx-footprintCenter[0])*nx+(mz-footprintCenter[1])*nz<0){nx=-nx;nz=-nz}
    const count=Math.floor(length/4.1)
    if(!count)continue
    const rotation=Math.atan2(-tangent.z,tangent.x)
    const width=Math.min(1.55,length/count*.55),windowHeight=Math.min(1.25,floorHeight*.48)
    detail(mx+nx*.06,height+.22,mz+nz*.06,length,.44,.24,rotation,roofColor)
    for(let floor=1;floor<floors;floor++)
      detail(mx+nx*.05,floor*floorHeight,mz+nz*.05,length,.12,.16,rotation,roofColor)
    for(let floor=0;floor<floors;floor++)for(let window=0;window<count;window++){
      const along=(window+.5)/count
      if((indoorData.buildings[building.id]?.entrances||[]).some(e=>
        e.edge===i&&floor===0&&Math.abs(along-e.t)*length<1.7))continue
      const object=new T.Object3D()
      object.position.set(x0+dx*along+nx*.045,floor*floorHeight+floorHeight*.55,z0+dz*along+nz*.045)
      object.rotation.y=rotation
      object.scale.set(width,windowHeight,.11)
      object.updateMatrix()
      windowMatrices.push(object.matrix.clone())
      detail(object.position.x+nx*.06,object.position.y-windowHeight/2-.05,
        object.position.z+nz*.06,width+.2,.10,.28,rotation,roofColor)
      detail(object.position.x+nx*.055,object.position.y,
        object.position.z+nz*.055,.045,windowHeight,.14,rotation,colors.metal)
    }
  }
  if(building.name){const [x,z]=center(building.footprint);addLabel(building.name,x,z,height)}
}
scene.add(doors.group)
const windows=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x607b7b,roughness:.3,metalness:.12}),windowMatrices.length)
windowMatrices.forEach((matrix,index)=>windows.setMatrixAt(index,matrix))
windows.castShadow=true;scene.add(windows)
const facadeMesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),
  new T.MeshStandardMaterial({color:0xffffff,roughness:.86}),facadeDetails.length)
facadeDetails.forEach(({matrix,color},i)=>{facadeMesh.setMatrixAt(i,matrix);facadeMesh.setColorAt(i,new T.Color(color))})
scene.add(facadeMesh)

const groundColors={grass:0x719069,park:0x80966d,forest:0x72896b,recreation_ground:0x8a9473,
  reservoir:0x709ca0,water:0x709ca0,swimming_pool:0x638f99,pitch:0x778d66,meadow:0x84956c,
  construction:0x95836b,residential:0x8b897b}
for(const area of campus.grounds){
  const key=area.kind==='grassland'?'meadow':area.kind
  const shape=localShape(area.outline)
  const mesh=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:groundColors[key]||0x77886a,roughness:.96}))
  mesh.rotation.x=-Math.PI/2;mesh.position.y=.02;mesh.receiveShadow=true;scene.add(mesh)
  if(area.name){const [x,z]=center(area.outline);addLabel(area.name,x,z,2)}
}

const roadGroups=new Map()
for(const route of campus.routes){
  if(['primary','secondary','tertiary','residential','service','unclassified','living_street'].includes(route.highway))continue
  const width=route.highway==='service'?3.6:route.highway==='residential'?5.4:
    route.highway==='tertiary'?6.2:route.highway==='footway'||route.highway==='path'?1.65:
    route.highway==='steps'?1.3:2.6
  const isRoad=['primary','secondary','tertiary','residential','service','unclassified','living_street'].includes(route.highway)
  const color=isRoad?0x777972:route.highway==='steps'?0xb4a58c:0xc7bea6
  if(!roadGroups.has(color))roadGroups.set(color,{vertices:[],indices:[]})
  const group=roadGroups.get(color)
  for(let i=1;i<route.points.length;i++){
    const [x0,z0]=route.points[i-1],[x1,z1]=route.points[i]
    const dx=x1-x0,dz=z1-z0,length=Math.hypot(dx,dz)
    if(length<.35||length>170)continue
    const ox=-dz/length*width/2,oz=dx/length*width/2,base=group.vertices.length/3
    group.vertices.push(x0+ox,.035,z0+oz,x0-ox,.035,z0-oz,x1-ox,.035,z1-oz,x1+ox,.035,z1+oz)
    group.indices.push(base,base+1,base+2,base,base+2,base+3)
  }
}
for(const [color,group] of roadGroups){
  const roadGeometry=new T.BufferGeometry()
  roadGeometry.setAttribute('position',new T.Float32BufferAttribute(group.vertices,3))
  roadGeometry.setIndex(group.indices);roadGeometry.computeVertexNormals()
  const paths=new T.Mesh(roadGeometry,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:1}))
  paths.receiveShadow=true;scene.add(paths)
}
const streets=createStreets(streetData)
scene.add(streets.group)
const outdoors=createOutdoors(campus)
scene.add(outdoors.group)
const pondOutline=campus.grounds.find(g=>g.id==='way/376489312')?.outline

scene.add(createTrees(campus))

const boundaryMat=new T.LineBasicMaterial({color:0xe6dcae,transparent:true,opacity:.9})
for(const ring of campus.campusBoundary.outer){
  const line=new T.LineLoop(new T.BufferGeometry().setFromPoints(ring.map(([x,z])=>new T.Vector3(x,.48,z))),boundaryMat)
  scene.add(line)
}

const labelToggle=document.querySelector('#labels')
labelToggle.onclick=()=>{
  const visible=labelToggle.dataset.visible!=='true'
  labelToggle.dataset.visible=String(visible)
  labelToggle.textContent=visible?'隱藏建物名':'顯示建物名'
  for(const item of scene.children)if(item.userData.campusLabel)item.visible=visible
}
labelToggle.dataset.visible='false'
for(const item of scene.children)if(item.userData.campusLabel)item.visible=false
let walking=false,flying=false,lastSpaceDown=0
const pressed=new Set(),up=new T.Vector3(0,1,0)
const walkButton=document.querySelector('#walk')
const enterButton=document.querySelector('#enter-building'),exitButton=document.querySelector('#exit-building')
let currentBuilding=null,exitPosition=null
let interior=null,feet=.13,yaw=0,pitch=0
let planOrigin=null
const floorPicker=document.querySelector('#plan-floor')
function disposePlan(planScene) {
  const mats=new Set()
  planScene.traverse(item=>{if(item.geometry)item.geometry.dispose();if(item.material)mats.add(item.material)})
  mats.forEach(mat=>mat.dispose())
}
function planStatus(plan,floor) {
  document.querySelector('#status').textContent=`${plan.title.split(' ')[0]} ${floor+1}F｜官方平面圖重建示意，尺度與外部定位為估算｜用樓層選單切換`
}
floorPicker.onchange=()=>{
  if(!currentBuilding||!interior)return
  const floor=Number(floorPicker.value),old=interior,plan=planSources[currentBuilding.id]
  interior=createPlanInterior(plan,planOrigin,floor)
  interior.scene.add(camera)
  camera.position.set(interior.spawn[0],.13+1.57,interior.spawn[1])
  resetLook();disposePlan(old.scene);planStatus(plan,floor)
}
const lookEuler=new T.Euler(0,0,0,'YXZ')
function updateLook() {
  camera.quaternion.setFromEuler(lookEuler.set(pitch,yaw,0,'YXZ'))
  controls.target.copy(camera.position).add(new T.Vector3(0,0,-1).applyQuaternion(camera.quaternion))
}
function resetLook() {yaw=0;pitch=0;updateLook()}
function footprintState(points,x,z){
  let inside=false,distance=Infinity
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [xi,zi]=points[i],[xj,zj]=points[j]
    if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)inside=!inside
    const dx=xj-xi,dz=zj-zi,lengthSq=dx*dx+dz*dz
    const t=lengthSq?T.MathUtils.clamp(((x-xi)*dx+(z-zi)*dz)/lengthSq,0,1):0
    distance=Math.min(distance,Math.hypot(x-(xi+dx*t),z-(zi+dz*t)))
  }
  return {inside,distance}
}
function interiorPoint(points){
  const [cx,cz]=center(points),middle=footprintState(points,cx,cz)
  if(middle.inside&&middle.distance>.8)return [cx,cz]
  const xs=points.map(point=>point[0]),zs=points.map(point=>point[1])
  const step=Math.max(.5,Math.min(2,Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...zs)-Math.min(...zs))/24))
  let best=null
  for(let x=Math.min(...xs)+step/2;x<Math.max(...xs);x+=step)for(let z=Math.min(...zs)+step/2;z<Math.max(...zs);z+=step){
    const state=footprintState(points,x,z)
    if(state.inside&&(!best||state.distance>best.distance))best={x,z,distance:state.distance}
  }
  return best?[best.x,best.z]:[cx,cz]
}
function nearestOutside(building,x,z){
  const points=building.footprint,[cx,cz]=center(points)
  let best=null
  for(let i=1;i<points.length;i++){
    const [x0,z0]=points[i-1],[x1,z1]=points[i],dx=x1-x0,dz=z1-z0,lengthSq=dx*dx+dz*dz
    const t=lengthSq?T.MathUtils.clamp(((x-x0)*dx+(z-z0)*dz)/lengthSq,0,1):0
    const px=x0+dx*t,pz=z0+dz*t,distance=Math.hypot(x-px,z-pz)
    if(!best||distance<best.distance){
      const nx=px-cx,nz=pz-cz,n=Math.hypot(nx,nz)||1
      best={distance,x:px+nx/n*2,z:pz+nz/n*2}
    }
  }
  return best?{x:best.x,z:best.z}:{x,z}
}
function blocked(x,z){
  if(currentBuilding){
    return interior.movement(x,z,feet)===null
  }
  if(outdoorObstacle(x,z)||Math.abs(outdoorSurface(x,z,outdoors.flights)-feet)>.38)return true
  if(pondOutline) {
    const pond=footprintState(pondOutline,x,z)
    if(pond.inside||pond.distance<.2)return true
  }
  return buildings.some(building=>{
    const state=footprintState(building.footprint,x,z)
    if(shellBuildings.has(building.id)) {
      if(state.inside&&state.distance>.34)return false
      if(doors.passage(building.id,x,z))return false
      return state.inside||state.distance<.85
    }
    return state.inside||state.distance<.85
  })
}
const doorButton=document.querySelector('#door-action')
let nearbyDoor=null,walkShell=null
function toggleDoor(door) {
  if(!door||!walking||flying||currentBuilding)return
  if(door.open&&Math.hypot(camera.position.x-door.x,camera.position.z-door.z)<1.1) {
    document.querySelector('#status').textContent='請先離開門口再關門'
    return
  }
  doors.toggle(door)
  document.querySelector('#status').textContent=door.open?'門已開啟｜可步行穿過入口':'門已關閉'
}
doorButton.onclick=()=>toggleDoor(nearbyDoor)
function enterBuilding(building){
  if(!walking||flying||currentBuilding)return
  const mesh=buildingMeshes.get(building.id)
  if(!mesh)return
  const plan=planSources[building.id],entrances=indoorData.buildings[building.id]?.entrances||[]
  if(!plan) {
    document.querySelector('#status').textContent=entrances.length
      ?'已標示地圖入口｜尚無可核對的室內平面圖'
      :'尚無已標記入口及可核對的室內平面圖'
    return
  }
  const door=entrances[0]?.point
  exitPosition=nearestOutside(building,door?.[0]??camera.position.x,door?.[1]??camera.position.z)
  currentBuilding=building
  const [x,z]=interiorPoint(building.footprint)
  planOrigin=[x,z]
  interior=createPlanInterior(plan,[x,z])
  interior.scene.add(camera)
  feet=.13;camera.position.set(interior.spawn[0],feet+1.57,interior.spawn[1]);resetLook()
  document.body.dataset.interior='true'
  enterButton.hidden=true;exitButton.hidden=false
  const sourceLink=document.querySelector('#plan-source')
  sourceLink.href=plan.source;sourceLink.hidden=false
  floorPicker.value='0';floorPicker.hidden=false
  planStatus(plan,0)
}
function exitBuilding(){
  if(!currentBuilding)return
  scene.add(camera)
  disposePlan(interior.scene);planOrigin=null;floorPicker.hidden=true
  currentBuilding=null;interior=null;feet=.13
  const x=exitPosition?.x??camera.position.x,z=exitPosition?.z??camera.position.z
  camera.position.set(x,1.7,z);resetLook()
  exitPosition=null;document.body.dataset.interior='false'
  document.querySelector('#plan-source').hidden=true
  exitButton.hidden=true;enterButton.hidden=walking
  document.querySelector('#status').textContent='步行漫遊｜WASD 移動，拖曳轉向，Shift 快走；雙擊空白鍵起飛'
}
walkButton.onclick=()=>{
  walking=!walking
  flying=false;lastSpaceDown=0
  if(!walking)exitBuilding()
  document.body.dataset.walking=String(walking)
  document.body.dataset.flying='false'
  walkButton.textContent=walking?'離開步行':'步行漫遊'
  enterButton.hidden=!walking;exitButton.hidden=true
  controls.enableZoom=!walking;controls.enablePan=!walking
  controls.enabled=!walking
  if(walking){
    camera.fov=walkFov;camera.near=.06;camera.updateProjectionMatrix();document.body.dataset.fov=String(walkFov)
    camera.position.set(0,1.7,0);resetLook()
    controls.minPolarAngle=Math.PI/2-.43;controls.maxPolarAngle=Math.PI/2+.43
    document.querySelector('#status').textContent='步行漫遊｜WASD 移動，拖曳轉向，Shift 快走；雙擊空白鍵起飛；點選建物進入'
  }else{
    camera.fov=overviewFov;camera.near=.5;camera.updateProjectionMatrix();document.body.dataset.fov=String(overviewFov)
    controls.minPolarAngle=0;controls.maxPolarAngle=Math.PI*.49
    controls.target.set(0,0,0);camera.position.set(0,480,390)
    document.querySelector('#status').textContent=`校本部範圍｜${buildings.length} 棟 OSM 建物｜${campus.routes.length} 條道路/步道｜${campus.trees.length} 筆樹木位置`
  }
  if(!walking)controls.update()
}
enterButton.onclick=()=>{
  const building=buildings.find(item=>item.id===picker.value)
  if(building)enterBuilding(building)
}
exitButton.onclick=exitBuilding
window.addEventListener('keydown',event=>{
  if(event.code==='KeyE'&&walking&&!event.repeat){event.preventDefault();toggleDoor(nearbyDoor);return}
  if(event.code==='Space'&&walking){
    event.preventDefault()
    if(currentBuilding)return
    if(event.repeat)return
    pressed.add('Space')
    const now=performance.now()
    if(now-lastSpaceDown<600){
      flying=!flying
      document.body.dataset.flying=String(flying)
      if(!flying){feet=.13;camera.position.y=1.7;controls.target.y=1.7}
      document.querySelector('#status').textContent=flying
        ?'創造模式｜WASD 飛行，空白鍵上升，Shift 下降；連按兩下空白鍵落地'
        :'步行漫遊｜WASD 移動，拖曳轉向，Shift 快走；連按兩下空白鍵起飛'
      lastSpaceDown=0
    }else lastSpaceDown=now
    return
  }
  if(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(event.code))event.preventDefault()
  pressed.add(event.code)
})
window.addEventListener('keyup',event=>pressed.delete(event.code))
window.addEventListener('blur',()=>pressed.clear())
const picker=document.querySelector('#places')
const named=buildings.filter(b=>b.name).slice(0,120)
for(const b of named){const option=new Option(b.name,b.id);picker.add(option)}
const outdoorPlaces={
  'spot:plaza':{name:'資訊大樓廣場與外梯',x:80,z:83,tx:67,tz:79},
  'spot:pond':{name:'資工系池塘',x:296,z:182,tx:290,tz:179},
  'spot:banyan':{name:'榕園大榕樹',x:-172,z:-133,tx:-185.51,tz:-144.78}
}
const outdoorOptions=document.createElement('optgroup')
outdoorOptions.label='戶外景點'
for(const [id,p] of Object.entries(outdoorPlaces))outdoorOptions.append(new Option(p.name,id))
picker.append(outdoorOptions)
picker.onchange=()=>{
  const spot=outdoorPlaces[picker.value]
  if(spot) {
    if(currentBuilding)exitBuilding()
    if(walking) {
      flying=false;document.body.dataset.flying='false'
      feet=outdoorSurface(spot.x,spot.z,outdoors.flights)
      camera.position.set(spot.x,feet+1.57,spot.z)
      yaw=Math.atan2(-(spot.tx-spot.x),-(spot.tz-spot.z));pitch=0;updateLook()
      document.querySelector('#status').textContent=spot.name+'｜WASD 移動，拖曳轉頭'
    } else {
      controls.target.set(spot.x,0,spot.z);camera.position.set(spot.x+35,40,spot.z+35)
      controls.update()
    }
    return
  }
  const b=buildings.find(item=>item.id===picker.value)
  if(!b)return
  if(walking){
    if(currentBuilding)exitBuilding()
    const door=indoorData.buildings[b.id]?.entrances[0]?.point||center(b.footprint)
    const entry=doors.doors.find(d=>d.building===b.id)
    const p=b.id==='way/251630468'?{x:80,z:83}:entry
      ?{x:entry.x+entry.nx*2.2,z:entry.z+entry.nz*2.2}:nearestOutside(b,door[0],door[1])
    const [tx,tz]=b.id==='way/251630468'?center(b.footprint):entry?[entry.x,entry.z]:door
    feet=outdoorSurface(p.x,p.z,outdoors.flights)
    camera.position.set(p.x,feet+1.57,p.z)
    yaw=Math.atan2(-(tx-p.x),-(tz-p.z));pitch=0;updateLook()
    enterButton.hidden=false
    document.querySelector('#status').textContent=`已移至 ${b.name||'建物'}｜${planSources[b.id]?'可查看官方平面圖重建':'室內平面圖尚未建立'}`;return
  }
  const [x,z]=center(b.footprint),height=b.height||b.levels*3.5||8
  controls.target.set(x,0,z);camera.position.set(x+height*1.8,Math.max(90,height*2.2),z+height*1.7)
  controls.update();picker.value=''
}
let pointerStart=null
let lookPointer=null
const raycaster=new T.Raycaster(),pointer=new T.Vector2()
renderer.domElement.addEventListener('pointerdown',event=>{
  pointerStart=[event.clientX,event.clientY]
  if(walking){lookPointer={id:event.pointerId,x:event.clientX,y:event.clientY};renderer.domElement.setPointerCapture(event.pointerId)}
})
renderer.domElement.addEventListener('pointermove',event=>{
  if(!walking||!lookPointer||lookPointer.id!==event.pointerId)return
  yaw-=(event.clientX-lookPointer.x)*.003
  pitch=T.MathUtils.clamp(pitch-(event.clientY-lookPointer.y)*.003,-1.35,1.35)
  lookPointer.x=event.clientX;lookPointer.y=event.clientY
  updateLook()
})
renderer.domElement.addEventListener('pointercancel',()=>{lookPointer=null;pointerStart=null})
renderer.domElement.addEventListener('pointerup',event=>{
  lookPointer=null
  if(!walking||flying||currentBuilding||!pointerStart||Math.hypot(event.clientX-pointerStart[0],event.clientY-pointerStart[1])>5){pointerStart=null;return}
  pointerStart=null
  const rect=renderer.domElement.getBoundingClientRect()
  pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1)
  raycaster.setFromCamera(pointer,camera)
  const doorHit=raycaster.intersectObjects(doors.targets,false)[0]
  if(doorHit&&doorHit.distance<4) {toggleDoor(doorHit.object.userData.door);return}
  const hit=raycaster.intersectObjects([...buildingMeshes.values()].filter(mesh=>mesh.visible),false)[0]
  const building=hit&&buildings.find(item=>item.id===hit.object.userData.buildingId)
  if(building)enterBuilding(building)
})

window.addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight)
})
let last=performance.now()
function animate(now=performance.now()){
  requestAnimationFrame(animate)
  const dt=Math.min(.05,(now-last)/1000);last=now
  streets.update(now/1000)
  doors.update(dt)
  nearbyDoor=walking&&!flying&&!currentBuilding&&camera.position.y<3.2
    ?doors.nearest(camera.position.x,camera.position.z):null
  doorButton.hidden=!nearbyDoor
  if(nearbyDoor)doorButton.textContent=nearbyDoor.open?'關門（E）':'開門（E）'
  let moving=false
  if(walking){
    const forward=new T.Vector3().subVectors(controls.target,camera.position).setY(0).normalize()
    const right=new T.Vector3().crossVectors(forward,up).normalize()
    const direction=new T.Vector3()
    if(pressed.has('KeyW'))direction.add(forward)
    if(pressed.has('KeyS'))direction.sub(forward)
    if(pressed.has('KeyD'))direction.add(right)
    if(pressed.has('KeyA'))direction.sub(right)
    if(direction.lengthSq()){
      direction.normalize().multiplyScalar(dt*(flying?18:(pressed.has('ShiftLeft')||pressed.has('ShiftRight')?8:4.5)))
      const oldX=camera.position.x,oldZ=camera.position.z
      for(const [dx,dz] of [[direction.x,0],[0,direction.z]]) {
        const x=camera.position.x+dx,z=camera.position.z+dz
        if(flying||!blocked(x,z)) {
          camera.position.x=x;camera.position.z=z
          if(interior){feet=interior.movement(x,z,feet)??feet;camera.position.y=feet+1.57}
          else if(!flying){feet=outdoorSurface(x,z,outdoors.flights);camera.position.y=feet+1.57}
        }
      }
      moving=Math.hypot(camera.position.x-oldX,camera.position.z-oldZ)>.0001
      if(!flying&&!currentBuilding&&moving) {
        const shell=buildings.find(b=>shellBuildings.has(b.id)&&
          footprintState(b.footprint,camera.position.x,camera.position.z).inside)?.id||null
        if(shell!==walkShell) {
          walkShell=shell;document.body.dataset.walkInterior=String(!!shell)
          document.querySelector('#status').textContent=shell
            ?'已進入建物｜此處僅有外殼與地板，室內配置尚待核對'
            :'已離開建物｜WASD 移動，靠近門按 E 開關'
        }
      }
      if(!flying&&!currentBuilding&&moving) {
        const nearby=buildings.find(b=>planSources[b.id]&&
          indoorData.buildings[b.id]?.entrances.some(e=>
            Math.hypot(e.point[0]-camera.position.x,e.point[1]-camera.position.z)<1.4))
        if(nearby)enterBuilding(nearby)
      }
    }
    if(flying){
      const vertical=(pressed.has('Space')?1:0)-((pressed.has('ShiftLeft')||pressed.has('ShiftRight'))?1:0)
      if(vertical){
        const rise=vertical*dt*14
        camera.position.y=Math.max(1.7,camera.position.y+rise)
        controls.target.y=Math.max(1.7,controls.target.y+rise)
      }
    }
    updateLook()
  }
  avatar.update(dt,walking,flying,moving,pressed.has('ShiftLeft')||pressed.has('ShiftRight'))
  if(!walking)controls.update()
  renderer.render(interior?.scene||scene,camera)
}
animate()

const status=document.querySelector('#status')
status.textContent=`校本部範圍｜${buildings.length} 棟 OSM 建物｜${campus.routes.length} 條道路/步道｜${campus.trees.length} 筆樹木位置`
