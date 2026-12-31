const fs=require('node:fs'),path=require('node:path')
const campus=require('../data/ncku-campus.json')
const {origin}=campus.projection
const nodes=new Map(),ways=new Map()
const tiles=[
  [120.207,22.990,120.2185,22.9995],[120.2185,22.990,120.230,22.9995],
  [120.207,22.9995,120.2185,23.009],[120.2185,22.9995,120.230,23.009]]
function attrs(s) {
  return Object.fromEntries([...s.matchAll(/([\w:]+)="([^"]*)"/g)].map(m=>[m[1],m[2]
    .replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&apos;',"'")]))
}
function tags(s) {
  return Object.fromEntries([...s.matchAll(/<tag\b([^>]*?)\/>/g)].map(m=>{const a=attrs(m[1]);return [a.k,a.v]}))
}
function project(lat,lon) {
  return [Math.round((lon-origin.lon)*111320*Math.cos(origin.lat*Math.PI/180)*100)/100,
    Math.round((origin.lat-lat)*111320*100)/100]
}
function location(ring,p) {
  let inside=false,distance=Infinity,nearest=null
  for(let i=1;i<ring.length;i++) {
    const [a,b]=[ring[i-1],ring[i]],dx=b[0]-a[0],dz=b[1]-a[1],len=dx*dx+dz*dz
    if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<dx*(p[1]-a[1])/dz+a[0])inside=!inside
    const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(len||1)))
    const q=[a[0]+t*dx,a[1]+t*dz],d=Math.hypot(q[0]-p[0],q[1]-p[1])
    if(d<distance){distance=d;nearest={point:q,edge:i,t}}
  }
  return {inside,distance,nearest}
}
async function main() {
  for(const tile of tiles) {
    const res=await fetch('https://api.openstreetmap.org/api/0.6/map?bbox='+tile.join(','),
      {headers:{'User-Agent':'NCKU-campus-model/0.1 (educational mapping)'}})
    if(!res.ok)throw Error('OSM '+res.status)
    const xml=await res.text()
    for(const m of xml.matchAll(/<node\b([^>]*?)(?:\/>|>([\s\S]*?)<\/node>)/g)) {
      const a=attrs(m[1]),t=tags(m[2]||'')
      nodes.set(a.id,{point:project(+a.lat,+a.lon),tags:t})
    }
    for(const m of xml.matchAll(/<way\b([^>]*?)>([\s\S]*?)<\/way>/g)) {
      const a=attrs(m[1]),t=tags(m[2])
      if(t.indoor||t['building:part']||t.highway==='steps')
        ways.set(a.id,{tags:t,refs:[...m[2].matchAll(/<nd\b[^>]*?ref="(\d+)"[^>]*?\/>/g)].map(n=>n[1])})
    }
  }
  const records=Object.fromEntries(campus.buildings.map(b=>[b.id,{entrances:[],spaces:[]}]))
  for(const [id,n] of nodes) {
    if(!n.tags.entrance||n.tags.entrance==='no')continue
    let best=null
    for(const b of campus.buildings) {
      const l=location(b.footprint,n.point)
      if(l.distance<=2&&(!best||l.distance<best.l.distance))best={b,l}
    }
    if(best)records[best.b.id].entrances.push({id:'node/'+id,point:best.l.nearest.point,
      edge:best.l.nearest.edge,t:best.l.nearest.t,type:n.tags.entrance,
      width:parseFloat(n.tags.width)||null,access:n.tags.access||null})
  }
  for(const [id,w] of ways) {
    if(!['room','corridor','area','wall'].includes(w.tags.indoor))continue
    const points=w.refs.map(r=>nodes.get(r)?.point)
    if(points.length<2||points.some(p=>!p))continue
    let best=null
    for(const b of campus.buildings) {
      const count=points.filter(p=>{const l=location(b.footprint,p);return l.inside||l.distance<.5}).length
      if(count===points.length){best=b;break}
    }
    if(best)records[best.id].spaces.push({id:'way/'+id,type:w.tags.indoor,
      level:w.tags.level||null,points,name:w.tags.name||''})
  }
  const buildings=Object.fromEntries(Object.entries(records).filter(([,r])=>r.entrances.length||r.spaces.length))
  const result={source:'OpenStreetMap contributors',license:'ODbL 1.0',
    retrievedAt:new Date().toISOString(),buildings}
  fs.writeFileSync(path.join(__dirname,'../data/indoor.json'),JSON.stringify(result)+'\n')
  console.log('Mapped buildings',Object.keys(buildings).length,'entrances',
    Object.values(buildings).reduce((n,b)=>n+b.entrances.length,0),'indoor features',
    Object.values(buildings).reduce((n,b)=>n+b.spaces.length,0))
}
main().catch(e=>{console.error(e);process.exitCode=1})
