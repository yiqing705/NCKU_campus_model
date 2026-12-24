const fs=require('node:fs')
const proj4=require('proj4')
proj4.defs('EPSG:3826','+proj=tmerc +lat_0=0 +lon_0=121 +k=0.9999 +x_0=250000 +y_0=0 +ellps=GRS80 +units=m +no_defs')
const cad=JSON.parse(fs.readFileSync('references/source/ncku-campus-2012.geojson','utf8'))
const osm=JSON.parse(fs.readFileSync('data/ncku-campus.json','utf8'))
const origin=proj4('EPSG:4326','EPSG:3826',[120.218,22.99884])
const lat0=22.99884,lon0=120.218
const width=1700,height=1700,minX=-520,minZ=-650,scale=1
function local([e,n]){
 const [lon,lat]=proj4('EPSG:3826','EPSG:4326',[e,n])
 return [(lon-lon0)*111320*Math.cos(lat0*Math.PI/180),(lat0-lat)*111320]
}
function path(points,close=false){
 const d=points.map(([x,z],i)=>`${i?'L':'M'}${(x-minX)*scale+20},${(z-minZ)*scale+20}`).join(' ')
 return d+(close?' Z':'')
}
const parts=[]
parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#c5d4bd"/><g fill="#35443d" fill-opacity=".78" stroke="#34453e" stroke-width="1">`)
for(const building of osm.buildings)parts.push(`<path d="${path(building.footprint,true)}"><title>OSM ${building.name||building.id}</title></path>`)
parts.push('</g><g fill="none" stroke="#d95e45" stroke-width="1.25" opacity=".82">')
const cadCounts=new Map()
for(const feature of cad.features){
 if(feature.geometry?.type!=='Polygon')continue
 const layer=feature.properties?.Layer||'(none)'
 const polygons=feature.geometry.coordinates||[]
 for(const ring of polygons){
  const points=ring.map(local),center=points.reduce((p,q)=>[p[0]+q[0]/points.length,p[1]+q[1]/points.length],[0,0])
  if(center[0]<minX||center[0]>minX+width-40||center[1]<minZ||center[1]>minZ+height-40)continue
  cadCounts.set(layer,(cadCounts.get(layer)||0)+1)
  parts.push(`<path d="${path(points,true)}"><title>CAD layer ${layer}</title></path>`)
 }
}
parts.push('</g><g fill="none" stroke="#305b89" stroke-width="3" opacity=".9">')
for(const ring of osm.campusBoundary.outer)parts.push(`<path d="${path(ring,true)}"/>`)
parts.push('</g><g fill="#151e1a" font-family="sans-serif" font-size="12">')
for(const b of osm.buildings.filter(x=>x.name&&x.name.length<16).slice(0,50)){
 const p=b.footprint,center=p.slice(0,-1).reduce((v,q)=>[v[0]+q[0]/(p.length-1),v[1]+q[1]/(p.length-1)],[0,0])
 parts.push(`<text x="${(center[0]-minX)*scale+22}" y="${(center[1]-minZ)*scale+17}">${b.name}</text>`)
}
parts.push('</g></svg>')
fs.writeFileSync('references/source/osm-cad-overlay.svg',parts.join('\n'))
console.log('CAD polygon layers in view:')
for(const [layer,count] of [...cadCounts].sort((a,b)=>b[1]-a[1]).slice(0,35))console.log(count,layer)
