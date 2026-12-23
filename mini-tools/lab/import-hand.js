import * as T from 'three'
import {frame} from './two-link.js'

const V=(...a)=>new T.Vector3(...a),Q=()=>new T.Quaternion()
const pos=o=>o.getWorldPosition(V()),rot=o=>o.getWorldQuaternion(Q())
const diff=(a,b)=>pos(a).sub(pos(b))
const digits=['Index','Middle','Ring','Little']

// Calibrate from the actual knuckles, not an assumed local X/Y axis.
// Build a closed pose once in the bind pose, then blend from each joint's
// original quaternion. No incremental rotations, even on seek or mirror.
export function importHand(bone,s){
 const hand=bone('Hand'),fore=bone('LowerArm')
 const knuckles=digits.map(d=>bone(d+'Proximal')).filter(Boolean)
 if(knuckles.length<2)return null
 const across=diff(knuckles[0],knuckles.at(-1)).normalize()
 const forward=knuckles.reduce((sum,o)=>sum.add(diff(o,hand)),V()).normalize()
 const normal=across.clone().cross(forward).multiplyScalar(s)
 if(normal.lengthSq()<1e-6)return null
 normal.normalize()
 across.crossVectors(forward,normal).multiplyScalar(s)
 const wristBind=rot(hand),lowerBind=rot(fore),lower=diff(hand,fore).normalize()
 const poses=[]
 // The thumb crosses over the folded index and middle fingers.
 const thumb=[[.75,.56,.43],[.59,.36,-.73],[.16,-.19,-1]]
 for(const [i,name] of [...digits,'Thumb'].entries()){
  const keys=i===4?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal']
  const chain=keys.map(k=>bone(name+k))
  const delta=Q()
  for(const [j,o] of chain.entries()){
   if(!o)break
   const tip=chain[j+1]||o.children.find(c=>c.position.lengthSq()>1e-9)
   const from=tip?diff(tip,o):diff(o,chain[j-1]||hand)
   if(from.lengthSq()<1e-10)break
   // Cumulative flexion measured from the palm plane. Each successive
   // knuckle bends toward the palm even if the tip has no end node.
   const angle=T.MathUtils.degToRad([87,180,243][j]+i*1.6)
   const [x,y,z]=i===4?thumb[j]:[Math.cos(angle),Math.sin(angle),(i-1.5)*(j===0?.09:.03)]
   const target=forward.clone().multiplyScalar(x).addScaledVector(normal,y).addScaledVector(across,z).normalize()
   const swing=Q().setFromUnitVectors(from.normalize(),target.applyQuaternion(delta.clone().invert()))
   const closed=rot(o.parent).invert().multiply(swing).multiply(rot(o)).normalize()
   const open=o.quaternion.clone()
   // Some GLB bind poses start with half-curled fingers. Keep the natural
   // lateral fan but limit resting flexion when opening a hand after a hit.
   if(i<4&&j===0&&tip&&from.dot(normal)>.15){
    const straight=from.clone().addScaledVector(normal,.12-from.dot(normal)).normalize()
    const relax=Q().setFromUnitVectors(from,straight)
    open.copy(rot(o.parent).invert().multiply(relax).multiply(rot(o))).normalize()
   }
   poses.push({o,open,closed,thumb:i===4})
   delta.multiply(swing)
  }
 }
 return (axis,aim,palm,curl)=>{
  // Share pronation with the forearm, keeping its endpoint fixed.
  // When raising the arms laterally, an inward palm can become parallel
  // to the arm. Turn it forward before the reference plane collapses.
  if(Math.abs(palm.x)===1&&palm.y===0&&palm.z===0)
   palm.z-=T.MathUtils.smoothstep(Math.abs(aim.x),.18,.96)
  const desired=frame(forward,normal,aim,palm)
  const roll=Q().setFromUnitVectors(aim,axis).multiply(desired)
   .multiply(Q().setFromUnitVectors(lower,forward)).multiply(lowerBind)
  fore.quaternion.copy(rot(fore.parent).invert().multiply(roll))
  hand.quaternion.copy(rot(hand.parent).invert().multiply(desired).multiply(wristBind))
  const grip=T.MathUtils.clamp(curl/1.1,0,1)
  for(const p of poses)p.o.quaternion.copy(p.open).slerp(p.closed,p.thumb?grip*grip:grip)
 }
}
