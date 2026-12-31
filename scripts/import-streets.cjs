const fs=require('node:fs')
const path=require('node:path')
const campus=require('../data/ncku-campus.json')
const {origin}=campus.projection
const nodes=new Map(),ways=new Map()
const tiles=[
  [120.207,22.990,120.2185,22.9995],[120.2185,22.990,120.230,22.9995],
  [120.207,22.9995,120.2185,23.009],[120.2185,22.9995,120.230,23.009]
]
function attrs(s) {
  return Object.fromEntries([...s.matchAll(/([\w:]+)="([^"]*)"/g)].map(m=>[m[1],m[2]
    .replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&apos;',"'")
    .replaceAll('&lt;','<').replaceAll('&gt;','>')]))
}
function tags(s) {
  return Object.fromEntries([...s.matchAll(/<tag\b([^>]*?)\/>/g)].map(m=>{const a=attrs(m[1]);return [a.k,a.v]}))
}
function project(lat,lon) {
  return [Math.round((lon-origin.lon)*111320*Math.cos(origin.lat*Math.PI/180)*100)/100,
    Math.round((origin.lat-lat)*111320*100)/100]
}
function near([x,z]) {
  for(const ring of campus.campusBoundary.outer) {
    let inside=false
    for(let i=1;i<ring.length;i++) {
      const [ax,az]=ring[i-1],[bx,bz]=ring[i],dx=bx-ax,dz=bz-az
      if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside
      const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)))
      if(Math.hypot(x-ax-t*dx,z-az-t*dz)<55)return true
    }
    if(inside)return true
  }
  return false
}
async function main() {
  for(const tile of tiles) {
    const response=await fetch('https://api.openstreetmap.org/api/0.6/map?bbox='+tile.join(','),
      {headers:{'User-Agent':'NCKU-campus-model/0.1 (educational mapping)'}})
    if(!response.ok)throw Error('OSM '+response.status)
    const xml=await response.text()
    for(const m of xml.matchAll(/<node\b([^>]*?)(?:\/>|>([\s\S]*?)<\/node>)/g)) {
      const a=attrs(m[1]);nodes.set(a.id,{point:project(+a.lat,+a.lon),tags:tags(m[2]||'')})
    }
    for(const m of xml.matchAll(/<way\b([^>]*?)>([\s\S]*?)<\/way>/g)) {
      const a=attrs(m[1]),body=m[2],t=tags(body)
      if(!['motorway','trunk','primary','secondary','tertiary','residential','unclassified','service','living_street',
        'primary_link','secondary_link','tertiary_link','trunk_link'].includes(t.highway))continue
      ways.set(a.id,{tags:t,refs:[...body.matchAll(/<nd\b[^>]*?ref="(\d+)"[^>]*?\/>/g)].map(n=>n[1])})
    }
    console.log('Downloaded',tile.join(','))
  }
  const roads=[],features=[],used=new Set()
  for(const [id,way] of ways) {
    let part=[],index=0
    function flush() {
      if(part.length>=2)roads.push({id:'way/'+id+'/'+index++,highway:way.tags.highway,
        name:way.tags['name:zh']||way.tags.name||'',width:way.tags.width||null,
        lanes:way.tags.lanes||null,sidewalk:way.tags.sidewalk||null,points:part})
      part=[]
    }
    for(let i=1;i<way.refs.length;i++) {
      const a=nodes.get(way.refs[i-1]),b=nodes.get(way.refs[i])
      if(!a||!b){flush();continue}
      const mid=[(a.point[0]+b.point[0])/2,(a.point[1]+b.point[1])/2]
      if(!near(mid)&&!near(a.point)&&!near(b.point)){flush();continue}
      if(!part.length)part.push(a.point)
      part.push(b.point);used.add(way.refs[i-1]);used.add(way.refs[i])
    }
    flush()
  }
  for(const id of used) {
    const n=nodes.get(id),t=n.tags
    if(t.highway==='traffic_signals'||t.highway==='crossing')
      features.push({id:'node/'+id,point:n.point,kind:t.highway,
        crossing:t.crossing||null,markings:t['crossing:markings']||null})
  }
  const output={source:'OpenStreetMap contributors',license:'ODbL 1.0',
    retrievedAt:new Date().toISOString(),roads,features}
  fs.writeFileSync(path.join(__dirname,'../data/streets.json'),JSON.stringify(output)+'\n')
  console.log('Saved',roads.length,'roads and',features.length,'mapped features')
}
main().catch(e=>{console.error(e);process.exitCode=1})
