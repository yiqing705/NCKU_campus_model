import assert from 'node:assert/strict'
import {outdoorSurface,outdoorObstacle,plazaStair} from '../src/outdoors.js'
assert.equal(outdoorSurface(0,0),.13)
assert.ok(outdoorSurface(plazaStair.x,plazaStair.z+1)>.13)
assert.equal(outdoorSurface(69.9,79.5),3.63)
assert.equal(outdoorObstacle(72,60.8),true)
assert.equal(outdoorObstacle(70.4,84.1),true)
assert.equal(outdoorObstacle(80,83),false)
const flight={x:0,z:0,dx:1,dz:0,run:4,rise:2,steps:12,width:1.2}
assert.ok(outdoorSurface(2,0,[flight])>1)
assert.equal(outdoorSurface(2,2,[flight]),.13)
console.log('Outdoor stair surfaces and obstacles validated.')
