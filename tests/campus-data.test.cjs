const assert=require('node:assert/strict')
const campus=require('../data/ncku-campus.json')

assert.equal(campus.schemaVersion,1)
assert.match(campus.attribution,/OpenStreetMap contributors/)
assert.equal(campus.license,'Open Database License (ODbL) 1.0')
assert.equal(campus.campusBoundary.osmRelation,'relation/6038644')
assert.ok(campus.campusBoundary.outer.length>=2,'expected disjoint campus areas')
assert.ok(campus.buildings.length>=150,'expected university building coverage')
assert.ok(campus.grounds.length>10)
assert.ok(campus.routes.length>100)
assert.ok(campus.trees.length>0)
assert.equal(new Set(campus.buildings.map(x=>x.id)).size,campus.buildings.length,'building IDs must be unique')
for(const ring of [...campus.campusBoundary.outer,...campus.campusBoundary.inner]){
 assert.ok(ring.length>=4)
 assert.deepEqual(ring[0],ring.at(-1),'campus rings must be closed')
}
for(const building of campus.buildings){
 assert.match(building.id,/^way\//)
 assert.ok(building.footprint.length>=4)
 assert.deepEqual(building.footprint[0],building.footprint.at(-1),'building footprints must be closed')
 assert.ok(building.footprint.flat().every(Number.isFinite),'building coordinates must be finite')
 assert.ok(!building.height||building.height>0)
}
for(const route of campus.routes)assert.ok(route.points.length>=2)
console.log(`Validated ${campus.buildings.length} buildings, ${campus.routes.length} routes and ${campus.grounds.length} grounds.`)
