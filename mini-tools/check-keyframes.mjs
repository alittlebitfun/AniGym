// Run from the workspace root. No browser or generated bundle required.
import assert from 'node:assert/strict'
import {movements} from '../mini/movements.js'
import {timelines,interpolate,sampleMotion,activeSide} from '../mini/keyframes.js'
import {pose} from '../mini/poses.js'
import {stand} from './lab/stand.js'
import {chair} from './lab/chair.js'
import {floor} from './lab/floor.js'

const approx=(a,b,where)=>assert.ok(Math.abs(a-b)<1e-9,where+' '+a+' vs '+b)
function finite(node,id){
 if(typeof node==='number')assert.ok(Number.isFinite(node),id)
 else if(node&&typeof node==='object')Object.values(node).forEach(v=>finite(v,id))
}
assert.deepEqual(Object.keys(timelines).sort(),movements.map(m=>m.id).sort())
const ids=new Set(),families=new Set()
let calibrated=0,joints=0
for(const {id,period,side} of movements){
 const track=timelines[id]
 assert.ok(track.family&&Object.isFrozen(track),id)
 families.add(track.family)
 assert.equal(!!track.seconds,!period,id)
 assert.equal(side==='alternate',!!(track.tap||track.stride||track.alternate),id)
 for(const keys of [track.keys,track.world].filter(Boolean)){
  assert.equal(keys[0][0],0,id)
  assert.equal(keys.at(-1)[0],1,id)
  for(const [i,[t,u]] of keys.entries()){
   assert.ok(i===0||keys[i-1][0]<t,id)
   assert.ok(u>=0&&u<=1,id)
   approx(interpolate(keys,t),u,id)
  }
 }
 if(track.world)calibrated++
 if(track.joints)joints++
 const d=period||track.seconds
 for(const part of [0,.125,.25,.4,.5,.65,.75,1,1.5,2]){
  const t=part*d,svg=sampleMotion(id,t),rig=sampleMotion(id,t,period,'world')
  const poses=[stand,chair,floor].map(fn=>fn(id,t,period)).filter(Boolean)
  assert.equal(poses.length,1,id+' must have exactly one 3D adapter')
  finite([svg,rig,pose(id,t),...poses],id)
  assert.ok(svg.u>=0&&svg.u<=1&&rig.u>=0&&rig.u<=1,id)
  if(!track.world)approx(svg.u,rig.u,id)
  assert.equal(svg.side,rig.side,id)
  if(track.active==='alternate')assert.equal(activeSide(id,t,d),rig.side,id)
  if(track.alternate||track.tap)assert.equal(svg.side,-sampleMotion(id,t+d).side,id)
  for(const [name,ranges] of Object.entries(track.joints||{})){
   for(const [i,state] of [svg,rig].entries()){
    const [a,b]=ranges[i]
    if(a===b)approx(state[name],a,id+'/'+name)
    else approx((state[name]-a)/(b-a),state.arms??state.reach??state.u,id+'/'+name)
   }
  }
  ids.add(id)
 }
}
// Non-symmetric intermediate key, plateau, then return.
const custom=[[0,0],[.25,.4],[.6,1],[.8,1],[1,0]]
for(const [t,u] of [[.125,.2],[.425,.7],[.75,1],[.9,.5]])approx(interpolate(custom,t),u,'custom')
console.log({motions:ids.size,families:families.size,shared:ids.size-calibrated,calibrated,joints})
