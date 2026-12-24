import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import campus from '../data/ncku-campus.json'

const scene=new T.Scene()
scene.background=new T.Color(0xaecbd0)
scene.fog=new T.Fog(0xaecbd0,1250,2800)
const overviewFov=52,walkFov=44
const camera=new T.PerspectiveCamera(overviewFov,innerWidth/innerHeight,.5,5000)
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
const sideMats=new Map(),roofMats=new Map()
const windowMatrices=[]
function material(cache,color,roughness){
  if(!cache.has(color))cache.set(color,new T.MeshStandardMaterial({color,roughness}))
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
for(const building of buildings){
  const height=building.height||building.levels*3.5||8
  const base=colors[building.facadeMaterial]||colors[building.building]||colors.yes
  const color=new T.Color(base)
  const seed=Number(building.id.match(/\d+$/)?.[0]||1)
  color.offsetHSL((seed%9-4)*.004,0,(seed%13-6)*.008)
  const buildingColor=color.getHex()
  const geometry=new T.ExtrudeGeometry(localShape(building.footprint),{depth:height,bevelEnabled:false,curveSegments:1})
  geometry.rotateX(-Math.PI/2)
  geometry.computeVertexNormals()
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
    for(let floor=0;floor<floors;floor++)for(let window=0;window<count;window++){
      const along=(window+.5)/count
      const object=new T.Object3D()
      object.position.set(x0+dx*along+nx*.045,floor*floorHeight+floorHeight*.55,z0+dz*along+nz*.045)
      object.rotation.y=rotation
      object.scale.set(width,windowHeight,.11)
      object.updateMatrix()
      windowMatrices.push(object.matrix.clone())
    }
  }
  if(building.name){const [x,z]=center(building.footprint);addLabel(building.name,x,z,height)}
}
const windows=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x607b7b,roughness:.3,metalness:.12}),windowMatrices.length)
windowMatrices.forEach((matrix,index)=>windows.setMatrixAt(index,matrix))
windows.castShadow=true;scene.add(windows)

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

const foliageMaterials=[0x507451,0x5b7952,0x687f56,0x46694a].map(color=>new T.MeshStandardMaterial({color,roughness:1}))
for(const tree of campus.trees){
  const [x,z]=tree.point,r=tree.height?Math.max(2.1,tree.height*.12):2.6,h=tree.height||8
  const trunk=new T.Mesh(new T.CylinderGeometry(.18,.28,h*.68,7),new T.MeshStandardMaterial({color:0x685445,roughness:1}))
  trunk.position.set(x,h*.34,z);trunk.castShadow=true;scene.add(trunk)
  const seed=Number(tree.id.match(/\d+$/)?.[0]||0)
  for(let i=0;i<4;i++){
    const crown=new T.Mesh(new T.IcosahedronGeometry(r*(.72+(seed+i*7)%5*.055),1),foliageMaterials[(seed+i)%foliageMaterials.length])
    crown.position.set(x+Math.sin(seed+i*4)*r*.36,h*(.78+(i%2)*.09),z+Math.cos(seed+i*5)*r*.36)
    crown.scale.set(1.08,.78,.98);crown.castShadow=true;scene.add(crown)
  }
}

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
let currentBuilding=null,interiorGroup=null,exitPosition=null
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
    const state=footprintState(currentBuilding.footprint,x,z)
    return !state.inside||state.distance<.7
  }
  return buildings.some(building=>{
    const state=footprintState(building.footprint,x,z)
    return state.inside||state.distance<.85
  })
}
function enterBuilding(building){
  if(!walking||flying||currentBuilding)return
  const mesh=buildingMeshes.get(building.id)
  if(!mesh)return
  exitPosition=nearestOutside(building,camera.position.x,camera.position.z)
  currentBuilding=building
  const [x,z]=interiorPoint(building.footprint)
  const height=building.height||building.levels*3.5||8
  const wallHeight=Math.max(2.8,Math.min(4.2,height))
  interiorGroup=new T.Group()
  const floor=new T.Mesh(new T.ShapeGeometry(localShape(building.footprint)),new T.MeshStandardMaterial({color:0xb7b09f,roughness:.95}))
  floor.rotation.x=-Math.PI/2;floor.position.y=.12;interiorGroup.add(floor)
  const wallColor=new T.Color(colors[building.facadeMaterial]||colors[building.building]||colors.yes).multiplyScalar(.82).getHex()
  const wallMaterial=new T.MeshStandardMaterial({color:wallColor,roughness:.9,side:T.DoubleSide})
  for(let i=1;i<building.footprint.length;i++){
    const [x0,z0]=building.footprint[i-1],[x1,z1]=building.footprint[i]
    const dx=x1-x0,dz=z1-z0,length=Math.hypot(dx,dz)
    if(length<1.2)continue
    const wall=new T.Mesh(new T.BoxGeometry(length,wallHeight,.24),wallMaterial)
    wall.position.set((x0+x1)/2,wallHeight/2,(z0+z1)/2)
    wall.rotation.y=-Math.atan2(dz,dx);interiorGroup.add(wall)
  }
  scene.add(interiorGroup);mesh.visible=false;windows.visible=false
  camera.position.set(x,1.7,z);controls.target.set(x,1.7,z-4)
  document.body.dataset.interior='true'
  enterButton.hidden=true;exitButton.hidden=false
  document.querySelector('#status').textContent=`${building.name||'建物'}｜室內粗模，僅有地板與外牆｜WASD 移動，按「離開建物」返回`
  controls.update()
}
function exitBuilding(){
  if(!currentBuilding)return
  buildingMeshes.get(currentBuilding.id).visible=true
  scene.remove(interiorGroup)
  interiorGroup.traverse(item=>{if(item.geometry)item.geometry.dispose()})
  interiorGroup=null;currentBuilding=null;windows.visible=true
  const x=exitPosition?.x??camera.position.x,z=exitPosition?.z??camera.position.z
  camera.position.set(x,1.7,z);controls.target.set(x,1.7,z-4)
  exitPosition=null;document.body.dataset.interior='false'
  exitButton.hidden=true;enterButton.hidden=walking
  document.querySelector('#status').textContent='步行漫遊｜WASD 移動，拖曳轉向，Shift 快走；雙擊空白鍵起飛；點選建物可進入粗略室內'
  controls.update()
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
  if(walking){
    camera.fov=walkFov;camera.updateProjectionMatrix();document.body.dataset.fov=String(walkFov)
    camera.position.set(0,1.7,0);controls.target.set(0,1.7,-24)
    controls.minPolarAngle=Math.PI/2-.43;controls.maxPolarAngle=Math.PI/2+.43
    document.querySelector('#status').textContent='步行漫遊｜WASD 移動，拖曳轉向，Shift 快走；雙擊空白鍵起飛；點選建物可進入粗略室內'
  }else{
    camera.fov=overviewFov;camera.updateProjectionMatrix();document.body.dataset.fov=String(overviewFov)
    controls.minPolarAngle=0;controls.maxPolarAngle=Math.PI*.49
    controls.target.set(0,0,0);camera.position.set(0,480,390)
    document.querySelector('#status').textContent=`校本部範圍｜${buildings.length} 棟 OSM 建物｜${campus.routes.length} 條道路/步道｜${campus.trees.length} 筆樹木位置`
  }
  controls.update()
}
enterButton.onclick=()=>{
  const building=buildings.find(item=>item.id===picker.value)
  if(building)enterBuilding(building)
}
exitButton.onclick=exitBuilding
window.addEventListener('keydown',event=>{
  if(event.code==='Space'&&walking){
    event.preventDefault()
    if(event.repeat)return
    pressed.add('Space')
    const now=performance.now()
    if(now-lastSpaceDown<600){
      flying=!flying
      document.body.dataset.flying=String(flying)
      if(!flying){camera.position.y=1.7;controls.target.y=1.7}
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
picker.onchange=()=>{
  const b=buildings.find(item=>item.id===picker.value)
  if(!b)return
  if(walking){enterButton.hidden=false;document.querySelector('#status').textContent=`已選取 ${b.name||'建物'}｜按「進入建物」查看室內粗模`;return}
  const [x,z]=center(b.footprint),height=b.height||b.levels*3.5||8
  controls.target.set(x,0,z);camera.position.set(x+height*1.8,Math.max(90,height*2.2),z+height*1.7)
  controls.update();picker.value=''
}
let pointerStart=null
const raycaster=new T.Raycaster(),pointer=new T.Vector2()
renderer.domElement.addEventListener('pointerdown',event=>{pointerStart=[event.clientX,event.clientY]})
renderer.domElement.addEventListener('pointerup',event=>{
  if(!walking||flying||currentBuilding||!pointerStart||Math.hypot(event.clientX-pointerStart[0],event.clientY-pointerStart[1])>5){pointerStart=null;return}
  pointerStart=null
  const rect=renderer.domElement.getBoundingClientRect()
  pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1)
  raycaster.setFromCamera(pointer,camera)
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
  if(walking){
    const forward=new T.Vector3().subVectors(controls.target,camera.position).setY(0).normalize()
    const right=new T.Vector3().crossVectors(forward,up).normalize()
    const direction=new T.Vector3()
    if(pressed.has('KeyW'))direction.add(forward)
    if(pressed.has('KeyS'))direction.sub(forward)
    if(pressed.has('KeyD'))direction.add(right)
    if(pressed.has('KeyA'))direction.sub(right)
    if(direction.lengthSq()){
      direction.normalize().multiplyScalar(dt*(flying?18:(pressed.has('ShiftLeft')||pressed.has('ShiftRight')?22:8)))
      const x=camera.position.x+direction.x,z=camera.position.z+direction.z
      if(flying||!blocked(x,z)){camera.position.x=x;camera.position.z=z;controls.target.x+=direction.x;controls.target.z+=direction.z}
    }
    if(flying){
      const vertical=(pressed.has('Space')?1:0)-((pressed.has('ShiftLeft')||pressed.has('ShiftRight'))?1:0)
      if(vertical){
        const rise=vertical*dt*14
        camera.position.y=Math.max(1.7,camera.position.y+rise)
        controls.target.y=Math.max(1.7,controls.target.y+rise)
      }
    }
  }
  controls.update();renderer.render(scene,camera)
}
animate()

const status=document.querySelector('#status')
status.textContent=`校本部範圍｜${buildings.length} 棟 OSM 建物｜${campus.routes.length} 條道路/步道｜${campus.trees.length} 筆樹木位置`
