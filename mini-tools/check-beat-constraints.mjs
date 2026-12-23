import assert from 'node:assert/strict'
import {Bone,Group,Vector3,Quaternion} from 'three'
import {importConstraints} from './lab/import-constraints.js'
import {importHem} from './lab/import-hem.js'

function model(constraints){
 const json={nodes:constraints.map(constraint=>({extensions:{VRMC_node_constraint:{specVersion:'1.0',constraint}}}))}
 const nodes=json.nodes.map(()=>new Bone()),scene=new Group()
 scene.add(...nodes)
 return {nodes,glb:{scene,parser:{json}}}
}
const close=(a,b)=>assert.ok(a.angleTo(b)<1e-6,'unexpected constrained rotation')
const aim=(source,aimAxis='PositiveX',weight=1)=>({aim:{source,aimAxis,weight}})
const rot=(source,weight)=>({rotation:{source,weight}})
const roll=(source,weight)=>({roll:{source,rollAxis:'X',weight}})
const x=new Vector3(1,0,0),y=new Vector3(0,1,0)
const turn=(axis,r)=>new Quaternion().setFromAxisAngle(axis,r)

// Reverse index order, animated parent, rotated rest axes and moving source.
{
 const {nodes,glb}=model([aim(1),null,rot(4),rot(4,.5),null,rot(3)])
 const [sleeve,elbow,shoulder,half,arm,copy]=nodes
 shoulder.add(sleeve)
 sleeve.position.set(.1,.2,0)
 elbow.position.set(-1,.2,1)
 sleeve.rotation.z=.52
 arm.rotation.y=.38
 const run=importConstraints(glb,nodes,{arm,elbow})
 for(const angle of [.9,-.7,.3]){
  arm.quaternion.copy(turn(y,.38)).multiply(turn(x,angle))
  run()
  close(shoulder.quaternion,turn(x,angle))
  close(copy.quaternion,turn(x,angle/2))
  const dir=elbow.getWorldPosition(new Vector3()).sub(sleeve.getWorldPosition(new Vector3())).normalize()
  assert.ok(dir.dot(x.clone().applyQuaternion(sleeve.getWorldQuaternion(new Quaternion())))>.999999)
 }
 elbow.position.copy(sleeve.getWorldPosition(new Vector3()))
 run()
 assert.ok(Math.abs(sleeve.rotation.z-.52)<1e-6)
}
// Twist after swing, half strength, no accumulation between frames.
{
 const {nodes,glb}=model([roll(1,.5),null,aim(1,'PositiveX',.5)])
 const [twist,src,half]=nodes
 src.position.copy(y)
 const run=importConstraints(glb,nodes,{})
 src.quaternion.copy(turn(y,.8)).multiply(turn(x,1.2))
 for(let i=0;i<5;i++)run()
 close(twist.quaternion,turn(x,.6))
 close(half.quaternion,turn(new Vector3(0,0,1),Math.PI/4))
}
// Malformed references, cycles and humanoid targets must leave the body intact.
{
 const {nodes,glb}=model([rot(1),rot(0),rot(8),aim(1,'X'),rot(0,2),rot(1),rot(1),null,aim(9),null,aim(11),aim(10),rot(1,{toString:0})])
 nodes[5].add(nodes[6])
 nodes[8].add(nodes[9])
 assert.equal(importConstraints(glb,nodes,{head:nodes[6]}),null)
 assert.equal(importConstraints({parser:{}},[],{}),null)
}
// Rear shirt clearance follows the hip even when the entire avatar turns.
// The constrained parent and the shorts stay untouched. Returning to idle
// restores the initial local offset exactly.
{
 const {glb,nodes}=model([null,null,null,null,aim(2,'NegativeY'),null,null])
 const [hips,leftUpperLeg,leftLowerLeg,rightUpperLeg,anchor,hem,shorts]=nodes
 glb.parser.associations=new Map(nodes.map((o,nodes)=>[o,{nodes}]))
 hips.add(anchor,leftUpperLeg,rightUpperLeg)
 leftUpperLeg.add(leftLowerLeg)
 anchor.add(hem,shorts)
 leftUpperLeg.position.x=anchor.position.x=-.1
 rightUpperLeg.position.x=.1
 leftLowerLeg.position.y=-.4
 hem.position.z=.11
 const bones={hips,leftUpperLeg,leftLowerLeg,rightUpperLeg}
 assert.equal(importHem(glb,bones),null)
 hem.name='J_Sec_L_TopsUpperLegBack'
 const rest=hem.position.clone()
 const run=importHem(glb,bones)
 const constrain=importConstraints(glb,nodes,bones)
 hips.rotation.y=1.5
 leftUpperLeg.rotation.x=Math.PI/2
 constrain()
 const at=o=>o.getWorldPosition(new Vector3())
 const before=at(hem),fixed=at(shorts)
 run()
 const step=at(hem).sub(before)
 assert.ok(step.length()>.01&&step.length()<.04)
 assert.ok(step.normalize().dot(new Vector3(0,0,1).applyQuaternion(hips.quaternion))>.99999)
 assert.ok(at(shorts).distanceTo(fixed)<1e-7)
 leftUpperLeg.rotation.x=0
 constrain();run()
 assert.deepEqual(hem.position,rest)
}
console.log('Imported rig constraints: aim, roll, rotation, dependency order, invalid inputs, rear hem')
