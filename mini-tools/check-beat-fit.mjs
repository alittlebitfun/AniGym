import assert from 'node:assert/strict'
import * as T from 'three'
import {importFit,fitPose} from './lab/import-fit.js'
import {importToon} from './lab/import-toon.js'

const root=new T.Group(),bones={}
function joint(name,x,y){
 const o=bones[name]=new T.Bone()
 o.position.set(x,y,0)
 root.add(o)
}
joint('hips',0,.94)
joint('head',0,2.1)
for(const [side,s] of [['left',-1],['right',1]]){
 joint(side+'UpperArm',s*.8,1.75)
 joint(side+'LowerArm',s*.8,1.34)
 joint(side+'Hand',s*.8,1.08)
 joint(side+'UpperLeg',s*.33,.9)
}
const helmet=new T.Mesh(new T.BoxGeometry(2.2,2.5,2.1))
helmet.position.y=3.25
root.add(helmet)
root.updateMatrixWorld(true)
const fit=importFit(root,bones)
assert.equal(fit.broad,1)
assert.ok(fit.footOffset>.2)
const standing=()=>({target:[0,.94,0],radius:1.125,width:.8})
const p=fitPose(standing(),fit)
assert.ok(p.target[1]+p.radius>4.5&&p.target[1]-p.radius<0)
assert.ok(p.width>1.6)
for(const aspect of [.46,.69,.79,1.6]){
 const r=Math.max(p.radius,p.width/aspect)
 assert.ok(r*aspect>1.6)
 assert.ok(p.target[1]+r>4.5&&p.target[1]-r<0)
}
// A lifted foot must not move the camera, and floor/close-up crops are deliberate.
assert.deepEqual(fitPose({...standing(),hip:[0,.5,0]},fit).target,p.target)
for(const flag of ['closeup','mat']){
 const keep={...standing(),[flag]:true}
 assert.deepEqual(fitPose({...keep},fit),keep)
}
helmet.visible=false
bones.head.position.y=1.42
for(const side of ['left','right']){
 for(const [i,k] of ['UpperArm','LowerArm','Hand'].entries()){
  bones[side+k].position.x*=.135
  bones[side+k].position.y=1.30-.21*i
 }
}
root.updateMatrixWorld(true)
const normal=importFit(root,bones)
assert.equal(normal.broad,0)
assert.equal(normal.footOffset,0)
assert.deepEqual(fitPose(standing(),normal),standing())

// Unlit glTF is an artistic choice. Apply a shading ramp only if MToon
// was explicitly requested and keep map sampling / alpha tests intact.
const m=new T.MeshBasicMaterial()
const cloth=new T.SkinnedMesh(new T.BoxGeometry(),m)
const glb={scene:cloth,parser:{associations:new Map([[m,{materials:0}]]),json:{materials:[{}]}}}
const previous=m.onBeforeCompile
importToon(glb)
assert.equal(m.onBeforeCompile,previous)
glb.parser.json.materials[0].extensions={VRMC_materials_mtoon:{}}
importToon(glb)
const shader={...T.ShaderLib.basic}
m.onBeforeCompile(shader)
assert.ok(shader.vertexShader.includes('vToonNormal = transformedNormal'))
for(const s of ['#include <map_fragment>','#include <alphatest_fragment>','smoothstep'])assert.ok(shader.fragmentShader.includes(s))
console.log('Imported framing, aspect ratios, view stability and MToon fallback passed.')

// Only front strands below the shoulder should move. Seeking back to
// the same pose must reproduce the same clearance without accumulating.
const {importHair}=await import('./lab/import-hair.js')
joint('neck',0,1.31)
const nodes=[new T.Bone(),new T.Bone(),new T.Bone()]
nodes.forEach((o,i)=>{o.name='Hair_'+i})
nodes[0].position.set(.10,1.45,-.03)
nodes[1].position.set(0,-.1,-.015)
nodes[2].position.set(0,-.22,-.08)
root.add(nodes[0]);nodes[0].add(nodes[1]);nodes[1].add(nodes[2])
const hair={parser:{json:{extensions:{VRMC_springBone:{springs:[{joints:[0,1,2].map(node=>({node}))}]}}}}}
const neutral=nodes[1].position.clone()
const guide=importHair(hair,nodes,bones)
bones.rightLowerArm.position.z=-.24
guide()
const clear=nodes[1].position.clone()
assert.ok(clear.x<neutral.x)
guide()
assert.deepEqual(nodes[1].position,clear)
bones.rightLowerArm.position.z=0
guide()
assert.deepEqual(nodes[1].position,neutral)
assert.equal(importHair(hair,nodes,{...bones,head:nodes[1]}),null)
console.log('Front strand clearance, rest position and protected joint checks passed.')
