import * as T from 'three'

// Camera-space meshes keep the body visible while looking down or turning.
export function createAvatar(camera) {
  const root=new T.Group()
  camera.add(root)
  const skin=new T.MeshStandardMaterial({color:0xb97e5d,roughness:.85})
  const sleeve=new T.MeshStandardMaterial({color:0x385d63,roughness:.92})
  const cuff=new T.MeshStandardMaterial({color:0x243e45,roughness:.9})
  const trousers=new T.MeshStandardMaterial({color:0x303943,roughness:1})
  const shoe=new T.MeshStandardMaterial({color:0x302e2b,roughness:.85})
  function part(parent,geometry,material,x,y,z) {
    const mesh=new T.Mesh(geometry,material)
    mesh.position.set(x,y,z);parent.add(mesh);return mesh
  }
  function limb(parent,a,b,r1,r2,mat) {
    const start=new T.Vector3(...a),end=new T.Vector3(...b),delta=end.clone().sub(start)
    const mesh=part(parent,new T.CylinderGeometry(r2,r1,delta.length(),10),mat,0,0,0)
    mesh.position.copy(start).addScaledVector(delta,.5)
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
    return mesh
  }
  const arms=[],legs=[]
  for(const side of [-1,1]) {
    const arm=new T.Group();root.add(arm);arm.position.set(side*.23,-.09,-.06)
    const shoulder=part(arm,new T.SphereGeometry(.071,12,8),sleeve,0,0,0)
    limb(arm,[0,0,0],[side*.055,-.16,-.20],.071,.056,sleeve)
    const elbow=new T.Group();arm.add(elbow);elbow.position.set(side*.055,-.16,-.20)
    part(elbow,new T.SphereGeometry(.055,12,8),sleeve,0,0,0)
    limb(elbow,[0,0,0],[-side*.035,-.045,-.27],.055,.038,sleeve)
    limb(elbow,[-side*.035,-.045,-.27],[-side*.038,-.05,-.294],.041,.039,cuff)
    const hand=new T.Group();elbow.add(hand);hand.position.set(-side*.038,-.05,-.294)
    const palm=part(hand,new T.SphereGeometry(1,12,8),skin,0,-.005,-.046)
    palm.scale.set(.043,.023,.067)
    for(let i=0;i<4;i++) {
      const x=(i-1.5)*.018
      const tip=-.125+Math.abs(i-1)*.008
      limb(hand,[x,-.006,-.076],[x,-.013,tip+.012],.009,.008,skin)
      limb(hand,[x,-.013,tip+.012],[x,-.025,tip],.008,.006,skin)
    }
    limb(hand,[-side*.034,-.004,-.032],[-side*.056,-.012,-.075],.013,.009,skin)
    arms.push({arm,elbow,hand,side})
    const leg=new T.Group();root.add(leg);leg.position.set(side*.105,-.79,.015)
    limb(leg,[0,0,0],[0,-.39,0],.095,.07,trousers)
    const knee=new T.Group();leg.add(knee);knee.position.y=-.39
    limb(knee,[0,0,0],[0,-.36,.015],.073,.05,trousers)
    const foot=part(knee,new T.SphereGeometry(1,12,8),shoe,0,-.37,-.065)
    foot.scale.set(.063,.047,.14)
    legs.push({leg,knee,side})
  }
  const torso=part(root,new T.CylinderGeometry(.19,.145,.39,12),sleeve,0,-.62,.025)
  torso.scale.z=.65
  let phase=0,amplitude=0,cadence=5.4
  root.visible=false
  return {update(dt,walking,flying,moving,fast) {
    root.visible=walking&&!flying
    amplitude=T.MathUtils.damp(amplitude,moving?1:0,6,dt)
    cadence=T.MathUtils.damp(cadence,fast?8.2:5.4,4,dt)
    if(moving)phase=(phase+dt*cadence)%(Math.PI*2)
    const swing=Math.sin(phase)*amplitude
    for(const {arm,elbow,hand,side} of arms) {
      arm.rotation.x=side*swing*.34
      arm.rotation.z=side*(.025+Math.abs(swing)*.025)
      elbow.rotation.x=-.035+side*Math.sin(phase-.65)*amplitude*.075
      hand.rotation.x=.10+side*Math.sin(phase-1.1)*amplitude*.06
      hand.rotation.z=side*.55
    }
    for(const {leg,knee,side} of legs) {
      leg.rotation.x=-side*swing*.38
      knee.rotation.x=Math.max(0,side*swing)*.35
    }
    root.position.y=-Math.cos(phase*2)*amplitude*.004
  }}
}
