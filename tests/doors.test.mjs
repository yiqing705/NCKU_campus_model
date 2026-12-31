import assert from 'node:assert/strict'
import * as T from 'three'
import {shellFor,createDoorSystem} from '../src/doors.js'
import {createTrees} from '../src/trees.js'
const building={id:'test',footprint:[[0,0],[10,0],[10,10],[0,10],[0,0]]}
function shape(points) {
  const s=new T.Shape();s.moveTo(points[0][0],-points[0][1])
  for(const [x,z] of points.slice(1))s.lineTo(x,-z)
  return s
}
const shell=shellFor(building,6,[{id:'door',edge:1,t:.5}],shape)
assert.ok(shell.geometry)
const system=createDoorSystem(),door=shell.doors[0]
system.add(door)
assert.equal(system.passage('test',5,0),false)
system.toggle(door);system.update(1)
assert.equal(system.passage('test',5,0),true)
system.toggle(door);system.update(1)
assert.equal(system.passage('test',5,0),false)
const trees=createTrees({grounds:[],trees:[{point:[0,0]}]})
assert.ok(trees.children.length>0)
console.log('Hinged doors and tree geometry validated.')
