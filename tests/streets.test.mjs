import assert from 'node:assert/strict'
import {streetSegments,nearestRoad,createStreets} from '../src/streets.js'
import {readFileSync} from 'node:fs'

const data=JSON.parse(readFileSync(new URL('../data/streets.json',import.meta.url)))
assert.ok(data.roads.length>100)
assert.ok(data.features.some(f=>f.kind==='traffic_signals'))
assert.ok(data.features.some(f=>f.kind==='crossing'))
const segments=streetSegments([{id:'a',highway:'tertiary',lanes:'2',points:[[-20,0],[20,0]]}])
assert.equal(segments[0].width,6.2)
assert.equal(nearestRoad(segments,[3,2]).distance,2)
assert.equal(nearestRoad(segments,[3,2]).x,3)
const streets=createStreets({roads:[{id:'a',highway:'tertiary',points:[[-20,0],[20,0]]}],
  features:[{kind:'traffic_signals',point:[0,0]},{kind:'crossing',markings:'yes',point:[4,0]}]})
assert.ok(streets.group.children.length>0)
streets.update(12)
console.log('Mapped streets and junction features validated.')
