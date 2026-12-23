import * as T from 'three'
import {solve} from './two-link.js'
import {importFit} from './import-fit.js'
import {importConstraints} from './import-constraints.js'
import {importSkirt} from './import-skirt.js'
import {importSleeve} from './import-sleeve.js'
import {importHair} from './import-hair.js'
import {importHem} from './import-hem.js'
import {importHand} from './import-hand.js'

const V=(...args)=>new T.Vector3(...args),Q=()=>new T.Quaternion()
const world=o=>o.getWorldPosition(V())
const rotation=o=>o.getWorldQuaternion(Q())
const angles=r=>Q().setFromEuler(new T.Euler(...(Array.isArray(r)?r:[r||0,0,0])))
const orient=(o,q)=>o.quaternion.copy(rotation(o.parent).invert().multiply(q))

// Imported rigs may have arbitrary bone axes and twist joints. Map by node
// index, preserve the bind rotations, and solve each chain in world space.
export function importedRig(glb,ids){
 const root=glb.scene,nodes=[],bones={}
 root.traverse(o=>{
  const index=glb.parser.associations.get(o)?.nodes
  if(index!=null)nodes[index]=o
  if(o.isSkinnedMesh)o.frustumCulled=false
 })
 for(const [key,i] of Object.entries(ids)){
  if(!nodes[i])throw Error('missing joint '+key)
  bones[key]=nodes[i]
 }
 const {hips,spine,head,chest}=bones
 const across=world(bones.rightUpperLeg).sub(world(bones.leftUpperLeg))
 const legLength=world(hips).y-(world(bones.leftFoot).y+world(bones.rightFoot).y)/2
 if(!(legLength>1e-5&&world(head).y>world(hips).y&&Math.hypot(across.x,across.z)>1e-6))throw Error('expected an upright humanoid')
 root.rotateY(Math.atan2(across.z,across.x))
 root.scale.multiplyScalar(.803/legLength)
 root.updateMatrixWorld(true)
 const fit=importFit(root,bones)
 const {broad,footOffset}=fit
 const constrain=importConstraints(glb,nodes,bones)
 const skirt=importSkirt(glb,bones)
 const hair=importHair(glb,nodes,bones)
 const hem=importHem(glb,bones)
 importSleeve(glb,bones)
 const bind=new Map(Object.values(bones).map(o=>[o,rotation(o)]))
 const rest=new Map(Object.values(bones).map(o=>[o,o.quaternion.clone()]))
 const limb=(a,b,c)=>{
  const one=world(b).sub(world(a)),two=world(c).sub(world(b))
  const l1=one.length(),l2=two.length()
  if(!(l1>.015&&l2>.015&&l1+l2<2))throw Error('invalid limb')
  one.normalize();two.normalize()
  return (goal,bend,fallback)=>{
   const [u,v]=solve(l1,l2,world(a),V(...goal),bend,fallback)
   orient(a,Q().setFromUnitVectors(one,u.normalize()).multiply(bind.get(a)))
   orient(b,Q().setFromUnitVectors(two,v.normalize()).multiply(bind.get(b)))
   return v
  }
 }
 const sides=['left','right'].map((side,i)=>{
  const bone=k=>bones[side+k]
  const s=i?1:-1,thigh=bone('UpperLeg'),upper=bone('UpperArm'),foot=bone('Foot')
  const leg=limb(thigh,bone('LowerLeg'),foot)
  const fore=bone('LowerArm'),hand=bone('Hand')
  const arm=limb(upper,fore,hand),grasp=importHand(bone,s)
  const span=world(upper).distanceTo(world(fore))+world(fore).distanceTo(world(hand))
  return p=>{
   const footGoal=V(...p.feet[i]),pole=p.knees?.[i]?V(...p.knees[i]):world(thigh).add(V(s*.12,0,-1))
   footGoal.x+=s*footOffset
   pole.x+=s*footOffset
   leg(footGoal.toArray(),pole,V(0,0,-1))
   orient(foot,angles(p.shoes?.[i]).multiply(bind.get(foot)))
   const start=world(upper)
   let goal=p.wrists[i],elbow=p.elbows?.[i]?V(...p.elbows[i]):start.clone().add(V(s*.2,-.3,.5))
   let palm=p.palms?.[i]?V(...p.palms[i]):V(-s,0,0)
   if(p.punch){
    // Reach from this avatar's shoulder. Guard the opposite cheek and
    // roll the striking palm down in the last half of the extension.
    const hit=p.punch[i],turn=T.MathUtils.smoothstep(hit,.27,.97)
    const width=.075+(p.chair?.19:.075)*hit
    const reach=.46+(.991-.46)*hit
    goal=start.clone().addScaledVector(V(-s*width,.105-.075*hit,-1).normalize(),span*reach).toArray()
    elbow=start.clone().add(V(s*(.23+.35*hit),-1,.04))
    palm.set(-s*(1-turn),-turn,0)
    if(broad){
     // Bring the guard outside an oversized chin and punch below its rim.
     const direction=V(s*(.46-.14*hit),-.72+.43*hit,-1).normalize()
     const target=start.clone().addScaledVector(direction,span*(.69+.30*hit))
     goal=V(...goal).lerp(target,broad).toArray()
    }
   }else if(broad){
    // Retarget the shoulder-relative arc, instead of reaching through a
    // wide torso toward the narrow reference coach's absolute wrists.
    const from=V(...p.hip).add(V(s*.109,.363,0))
    const delta=V(...goal).sub(from).multiplyScalar(span/.433)
    delta.x=s*Math.max(.12*span,1.12*s*delta.x)
    delta.y=Math.min(delta.y,.08*span)
    goal=V(...goal).lerp(start.clone().add(delta),broad).toArray()
    elbow.lerp(start.clone().add(V(s*.35,-.75,.23)),broad)
   }
   const axis=arm(goal,elbow,V(0,-1,0))
   if(grasp){
    const aim=p.hands?.[i]?V(...p.hands[i]).normalize():axis
    grasp(axis,aim,palm,p.curl?.[i]??p.curl??.14)
   }
  }
 })
 function tilt(o,r){
  if(!o)return
  const parent=rotation(o.parent)
  const local=parent.clone().invert().multiply(angles(r)).multiply(parent)
  o.quaternion.copy(local.multiply(rest.get(o)))
 }
 function show(p){
  hips.position.copy(hips.parent.worldToLocal(V(...p.hip)))
  orient(hips,angles(p.rot).multiply(bind.get(hips)))
  tilt(spine,p.spine);tilt(chest,p.chest);tilt(head,p.head)
  for(const show of sides)show(p)
  constrain?.()
  skirt?.(p)
  hem?.()
  hair?.()
 }
 show.fit=fit
 return show
}
