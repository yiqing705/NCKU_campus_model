import assert from 'node:assert/strict'
import {createPlanInterior,planSources} from '../src/plan-interior.js'
import {readFileSync} from 'node:fs'
const data=JSON.parse(readFileSync(new URL('../data/indoor.json',import.meta.url)))
const plan=planSources['way/251630484']
assert.ok(plan.source.startsWith('https://geomatics.ncku.edu.tw/'))
assert.ok(Object.values(data.buildings).some(b=>b.entrances.length))
const interior=createPlanInterior(plan,[0,0])
assert.equal(interior.movement(...interior.spawn),.13)
assert.equal(interior.movement(1000,1000),null)
assert.ok(interior.scene.children.length>10)
for(let floor=1;floor<=3;floor++) {
  const upper=createPlanInterior(plan,[0,0],floor)
  assert.equal(upper.movement(...upper.spawn),.13,`Floor ${floor+1} spawn`)
}
console.log('Published floor-plan reconstruction validated.')
