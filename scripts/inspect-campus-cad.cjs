const fs=require('node:fs')
const proj4=require('proj4')
const input=process.argv[2]||'references/source/ncku-campus-2012.geojson'
proj4.defs('EPSG:3826','+proj=tmerc +lat_0=0 +lon_0=121 +k=0.9999 +x_0=250000 +y_0=0 +ellps=GRS80 +units=m +no_defs')
const origin=proj4('EPSG:4326','EPSG:3826',[120.218,22.99884])
const source=JSON.parse(fs.readFileSync(input,'utf8'))
const layers=new Map(),types=new Map(),near=[]
function visitCoordinates(value,points){
 if(Array.isArray(value)&&typeof value[0]==='number'){points.push(value);return}
 if(Array.isArray(value))for(const child of value)visitCoordinates(child,points)
}
for(const feature of source.features){
 const points=[];visitCoordinates(feature.geometry?.coordinates,points)
 if(!points.length)continue
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
 const box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]
 const cx=(box[0]+box[2])/2,cy=(box[1]+box[3])/2
 const distance=Math.hypot(cx-origin[0],cy-origin[1])
 const layer=feature.properties?.Layer||'(none)',type=feature.geometry?.type||'(none)'
 const key=`${layer} | ${type}`
 types.set(key,(types.get(key)||0)+1)
 if(distance>2400)continue
 layers.set(key,(layers.get(key)||0)+1)
 if(type==='Polygon'||type==='MultiPolygon')near.push({id:feature.id,layer,type,box,distance,coordinateCount:points.length})
}
console.log(`Features total: ${source.features.length}; CAD units inferred as metres; EPSG:3826 origin: ${origin.map(n=>n.toFixed(2)).join(', ')}`)
console.log('\nNearby layer/type counts within 2.4 km:')
for(const [key,count] of [...layers].sort((a,b)=>b[1]-a[1]).slice(0,70))console.log(String(count).padStart(5),key)
console.log(`\nNearby polygon entities: ${near.length}`)
console.log('Largest candidate polygons:')
for(const item of near.filter(x=>x.box[2]-x.box[0]<100&&x.box[3]-x.box[1]<100).sort((a,b)=>(b.box[2]-b.box[0])*(b.box[3]-b.box[1])-(a.box[2]-a.box[0])*(a.box[3]-a.box[1])).slice(0,15))console.log(item)
