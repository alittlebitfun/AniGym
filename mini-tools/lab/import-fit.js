import * as T from 'three'

const world=o=>o.getWorldPosition(new T.Vector3())

// The pose library uses a common leg length. Use the *resting mesh* after
// that normalization for shot composition, including hair, helmets and shoes.
// Compute this once so movement, changing sides and a lifted leg never pump
// the zoom. GLTFLoader supplies mesh-local accessor bounds in the bind pose.
export function importFit(root,bones){
 const box=new T.Box3(),part=new T.Box3()
 root.traverseVisible(o=>{
  if(!o.isMesh)return
  const g=o.geometry
  if(!g.boundingBox)g.computeBoundingBox()
  part.copy(g.boundingBox).applyMatrix4(o.matrixWorld)
  if(!part.isEmpty()&&Number.isFinite(part.min.lengthSq()+part.max.lengthSq()))box.union(part)
 })
 const hip=world(bones.hips),head=world(bones.head)
 const halfShoulders=world(bones.leftUpperArm).distanceTo(world(bones.rightUpperArm))/2
 const legSpread=world(bones.leftUpperLeg).distanceTo(world(bones.rightUpperLeg))/2
 // Large head / short limbs. Blend out fixed adult hand targets as the
 // shoulder span and the torso grow relative to the legs.
 const broad=T.MathUtils.smoothstep(halfShoulders,.21,.50)
 const footOffset=Math.max(0,legSpread-.1)*broad
 const top=Math.max(head.y+.12,box.max.y)-hip.y
 const bottom=Math.min(-.94,box.min.y-hip.y)
 let halfWidth=box.isEmpty()?.69:Math.max(.69,Math.abs(box.min.x-hip.x),Math.abs(box.max.x-hip.x))
 for(const side of ['left','right']){
  const shoulder=world(bones[side+'UpperArm']),elbow=world(bones[side+'LowerArm']),hand=world(bones[side+'Hand'])
  const span=shoulder.distanceTo(elbow)+elbow.distanceTo(hand)
  halfWidth=Math.max(halfWidth,halfShoulders+span+Math.max(.14,span*.36))
 }
 const depth=box.isEmpty()?0:Math.max(Math.abs(box.min.z-hip.z),Math.abs(box.max.z-hip.z))
 const margin=Math.max(.09,.078*(top-bottom),depth*.26)
 const upper=Math.max(1.98,.94+top+margin),lower=.94+bottom-margin
 return {broad,footOffset,top:upper,lower,width:Math.max(halfWidth,depth)*1.045}
}

// Preserve deliberate detail and floor views. A standing routine has one
// fixed target, even between its rest, squat and overhead phases.
export function fitPose(p,fit){
 if(!fit||p.closeup||p.mat)return p
 const target=p.target||[0,.825,0],radius=p.radius||1.04
 const upper=Math.max(target[1]+radius,fit.top-(p.chair?.35:0))
 const lower=Math.min(target[1]-radius,fit.lower)
 p.target=[target[0],(upper+lower)/2,target[2]]
 p.radius=(upper-lower)/2
 p.width=Math.max(p.width||.69,fit.width)
 return p
}
