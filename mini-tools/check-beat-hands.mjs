import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {importModel} from '../mini/beat-import.js'
import {importedRig} from './lab/import-rig.js'
import {pose} from './lab/viewer.js'
import {profiles} from '../mini/rhythm-auto.js'

// Exercise the actual bind transforms with no renderer or image decoder.
const at=o=>o.getWorldPosition(new T.Vector3())
const direction=(a,b)=>at(a).sub(at(b)).normalize()
const rotation=o=>o.getWorldQuaternion(new T.Quaternion())
for(const file of [new URL('../mini/lab/coach.glb',import.meta.url),new URL('../mini/lab/coach-male.glb',import.meta.url),...process.argv.slice(2)]){
 const raw=await readFile(file)
 const {bones,template}=await importModel(new Blob([raw]))
 const json=JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)))
 if(file instanceof URL)assert.equal(template,file.pathname.endsWith('male.glb')?'male':'female')
 const scene=new T.Group(),associations=new Map()
 const nodes=json.nodes.map((n,i)=>{
  const o=new T.Bone()
  if(n.translation)o.position.fromArray(n.translation)
  if(n.rotation)o.quaternion.fromArray(n.rotation)
  if(n.scale)o.scale.fromArray(n.scale)
  if(n.matrix)o.applyMatrix4(new T.Matrix4().fromArray(n.matrix))
  associations.set(o,{nodes:i})
  return o
 })
 json.nodes.forEach((n,i)=>n.children?.forEach(c=>nodes[i].add(nodes[c])))
 scene.add(...nodes.filter(o=>!o.parent))
 const show=importedRig({scene,parser:{associations}},bones)
 let maxAngle=0
 for(const side of ['left','right']){
  const sign=side==='left'?-1:1
  const bone=key=>nodes[bones[side+key]]
  const hand=bone('Hand'),fore=bone('LowerArm'),upper=bone('UpperArm')
  const reach=at(hand).distanceTo(at(fore))+at(fore).distanceTo(at(upper))
  const fingers=['Index','Middle','Ring','Little'].map(name=>[
   bone(name+'Proximal'),bone(name+'Intermediate'),bone(name+'Distal')])
  const thumb=bone('ThumbDistal')
  const check=(id,time,mirror)=>{
   const p=pose(id,time,1,mirror)
   show(p)
   const forward=direction(hand,fore)
   const palm=direction(fingers[0][0],fingers[3][0]).cross(forward).multiplyScalar(sign).normalize()
   const dir=direction(fingers[1][0],hand)
   const extension=at(upper).distanceTo(at(hand))/reach
   assert.ok(forward.dot(dir)>.98,'straight wrist')
   for(const [first,mid,last] of fingers){
    assert.ok(direction(mid,first).dot(palm)>.92,'first phalanx bends into palm')
    assert.ok(direction(last,mid).dot(forward)<-.92,'second phalanx folds back')
   }
   assert.ok(at(thumb).distanceTo(at(fingers[0][1]))<.042,'thumb wraps across index')
   if(p.punch[sign<0?0:1]>.99){
    assert.ok(extension>.96&&extension<1&&palm.y<-.95,'rolling straight punch')
   }else assert.ok(extension<.6&&palm.x*sign<-.88,'closed guard')
  }
  for(const id of ['3531','8424']){
   for(const flip of [false,true])for(const time of [.5,1.5])check(id,time,flip)
   let prev
   for(let i=0;i<=120;i++){
    show(pose(id,i/60,1))
    const now=[fore,hand,thumb].map(rotation)
    if(prev)now.forEach((q,j)=>{maxAngle=Math.max(maxAngle,q.angleTo(prev[j]))})
    prev=now
   }
   assert.ok(maxAngle<.35,'unexpected wrist or elbow flip '+maxAngle)
  }
  show(pose('9107',.5,1))
  const [base,mid]=fingers[1]
  assert.ok(direction(base,hand).dot(direction(mid,base))>.95,'fingers extend again')
  check('3531',.5,false)
 }
 if(file instanceof URL){
  // In particular: reaching across the chest and passing shoulder height
  // used to flip the wrist plane from one frame to the next.
  const watch=['left','right'].flatMap(s=>['Hand','LowerArm'].map(k=>nodes[bones[s+k]]))
  for(const {m:{id}} of profiles){
   let prev
   for(let i=0;i<=120;i++){
    show(pose(id,i/60,1))
    const next=watch.map(rotation)
    if(prev)next.forEach((q,j)=>assert.ok(q.angleTo(prev[j])<.35,'arm jump in '+id))
    prev=next
   }
  }
 }
 console.log('Standing, seated, mirror, guard, open hands. Peak radians per frame',maxAngle.toFixed(3))
}
