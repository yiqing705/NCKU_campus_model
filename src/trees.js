import * as T from 'three'

function inside(p,ring) {
  let yes=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const [a,b]=[ring[i],ring[j]]
    if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])yes=!yes
  }
  return yes
}
export function createTrees(campus) {
  const park=campus.grounds.find(g=>g.name==='榕園')?.outline
  const group=new T.Group(),batches=new Map(),obj=new T.Object3D()
  const trunkGeo=new T.CylinderGeometry(.66,1,1,9)
  const crownGeo=new T.IcosahedronGeometry(1,1)
  const leafGeo=new T.BufferGeometry()
  leafGeo.setAttribute('position',new T.Float32BufferAttribute([
    0,0,-1,-.42,0,0,0,.12,0, 0,0,-1,0,.12,0,.42,0,0,
    -.42,0,0,0,0,1,0,.12,0, .42,0,0,0,.12,0,0,0,1
  ],3))
  leafGeo.computeVertexNormals()
  const geos={trunk:trunkGeo,crown:crownGeo,leaf:leafGeo}
  const materials={
    trunk:new T.MeshStandardMaterial({color:0xffffff,roughness:1}),
    crown:new T.MeshStandardMaterial({color:0xffffff,roughness:.95,flatShading:true}),
    leaf:new T.MeshStandardMaterial({color:0xffffff,roughness:.82,side:T.DoubleSide})
  }
  let seed=75331
  function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  function put(kind,color,p,scale,rotation) {
    if(!batches.has(kind))batches.set(kind,[])
    obj.position.copy(p);obj.scale.set(...scale);obj.quaternion.identity()
    if(rotation?.isQuaternion)obj.quaternion.copy(rotation)
    else if(rotation)obj.rotation.set(...rotation)
    obj.updateMatrix();batches.get(kind).push({matrix:obj.matrix.clone(),color:new T.Color(color)})
  }
  const V=(x,y,z)=>new T.Vector3(x,y,z)
  function branch(a,b,r,color=0x756653) {
    const d=b.clone().sub(a),len=d.length()
    if(len<.01)return
    const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())
    put('trunk',color,a.clone().lerp(b,.5),[r,len,r],q)
  }
  const greens=[0x466b38,0x547b3c,0x638847,0x728f4d,0x3e6235]
  const parkTrees=campus.trees.filter(t=>park&&inside(t.point,park))
  const banyans=new Set(parkTrees.filter(t=>/ficus/i.test(t.species||'')).map(t=>t.id))
  const unknown=parkTrees.filter(t=>!banyans.has(t.id))
  const remaining=Math.max(0,12-banyans.size)
  for(let i=0;i<Math.min(remaining,unknown.length);i++)
    banyans.add(unknown[Math.floor(i*unknown.length/remaining)].id)
  for(const tree of campus.trees) {
    const [x,z]=tree.point,banyan=banyans.has(tree.id)
    const h=tree.height||(banyan?11+rand()*5:6+rand()*4)
    const radius=banyan?h*(.72+rand()*.13):h*.34
    const root=V(x,0,z),fork=V(x+(rand()-.5)*.6,h*.30,z+(rand()-.5)*.6)
    const thick=banyan?h*.052:.20
    branch(root,fork,thick)
    if(banyan) {
      // Fused stems and spreading buttress roots.
      for(let k=0;k<7;k++) {
        const a=k*Math.PI*2/7,ux=Math.cos(a),uz=Math.sin(a)
        const base=V(x+ux*thick*.8,.06,z+uz*thick*.8)
        branch(base,fork.clone().add(V(ux*.25,0,uz*.25)),thick*.43,0x80725e)
        branch(V(x+ux*thick*2.8,.08,z+uz*thick*2.8),base,thick*.3,0x786953)
      }
    }
    const arms=banyan?8:5
    for(let k=0;k<arms;k++) {
      const a=k*Math.PI*2/arms+rand()*.24,ux=Math.cos(a),uz=Math.sin(a)
      const elbow=V(x+ux*radius*.36,h*(.48+rand()*.08),z+uz*radius*.36)
      const tip=V(x+ux*radius*.72,h*(.67+rand()*.09),z+uz*radius*.72)
      const bend=fork.clone().lerp(elbow,.52).add(V(-uz*.32,h*.025,ux*.32))
      branch(fork,bend,thick*.61);branch(bend,elbow,thick*.44);branch(elbow,tip,thick*.30)
      if(banyan)for(let j=0;j<3;j++) {
        const p=elbow.clone().lerp(tip,(j+1)/4)
        const bottom=V(p.x+(rand()-.5)*.35,j===0?0:rand()*h*.25,p.z+(rand()-.5)*.35)
        branch(p,bottom,.045+rand()*.085,0x92785c)
      }
      for(let j=0;j<4;j++) {
        const aa=a+(j-1.5)*.38,rr=radius*(.72+rand()*.30)
        const end=V(x+Math.cos(aa)*rr,h*(.76+rand()*.12),z+Math.sin(aa)*rr)
        branch(tip,end,thick*.13)
        const size=radius*(.19+rand()*.09)
        put('crown',greens[Math.floor(rand()*greens.length)],end,[size,size*.50,size],[0,rand()*6,0])
        for(let m=0;m<(banyan?48:9);m++) {
          const ang=rand()*Math.PI*2,dist=Math.sqrt(rand())*size
          const p=end.clone().add(V(Math.cos(ang)*dist,(rand()-.35)*size*.75,Math.sin(ang)*dist))
          const l=banyan ? .20+rand()*.16 : .18+rand()*.12
          put('leaf',greens[Math.floor(rand()*greens.length)],p,[l,l,l],
            [(rand()-.5)*1.5,rand()*6.28,(rand()-.5)*1.3])
        }
      }
    }
    const top=V(x,h*.91,z)
    branch(fork,top,thick*.37)
    for(let i=0;i<9;i++) {
      const a=i*2.4,r=radius*.39*Math.sqrt(i/9)
      const p=top.clone().add(V(Math.cos(a)*r,-r*.16,Math.sin(a)*r))
      put('crown',greens[i%greens.length],p,[radius*.19,h*.085,radius*.19],[0,a,0])
    }
  }
  for(const [kind,items] of batches) {
    const mesh=new T.InstancedMesh(geos[kind],materials[kind],items.length)
    items.forEach(({matrix,color},i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
    mesh.castShadow=kind!=='leaf';mesh.receiveShadow=true;group.add(mesh)
  }
  return group
}
