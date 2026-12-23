import {Quaternion,Vector3} from 'three'

// VRMC_node_constraint 1.0. The driver already owns the humanoid chains.
// Constrain only auxiliary branches, so even a faulty file can't rotate a
// parent out from under a solved hand or foot.
export function importConstraints(glb,nodes,bones){
 const json=glb.parser.json?.nodes
 if(!json?.some(n=>n?.extensions?.VRMC_node_constraint))return null
 const driven=new Set(),rules=new Map()
 for(const bone of Object.values(bones)){
  for(let n=bone;n&&!driven.has(n);n=n.parent)driven.add(n)
 }
 json.forEach((node,i)=>{
  const ext=node?.extensions?.VRMC_node_constraint,c=ext?.constraint,dst=nodes[i]
  if(ext?.specVersion!=='1.0'||!c||!dst||driven.has(dst))return
  const types=['aim','roll','rotation'].filter(k=>c[k]!=null)
  if(types.length!==1)return
  const type=types[0],{source,weight=1,aimAxis,rollAxis}=c[type]
  if(!Number.isInteger(source)||source<0||source>=json.length||!Number.isFinite(weight)||weight<=0||weight>1)return
  const src=nodes[source]
  if(!src||src===dst)return
  const rest=dst.quaternion.clone(),inverse=src.quaternion.clone().invert()
  let axis
  if(type==='aim'){
   if(typeof aimAxis!=='string'||!/^(Positive|Negative)[XYZ]$/.test(aimAxis))return
   axis=new Vector3().setComponent('XYZ'.indexOf(aimAxis.slice(-1)),aimAxis[0]==='P'?1:-1)
   axis.applyQuaternion(rest)
  }else if(type==='roll'){
   if(!['X','Y','Z'].includes(rollAxis))return
   axis=rollAxis.toLowerCase()
  }
  rules.set(dst,{type,src,dst,rest,inverse,weight,axis,after:[],pending:0})
 })

 // Aim reads world positions and therefore depends on both parent chains.
 // Local copy and roll only read the rotation of the source itself.
 // A cycle leaves its rules pending while independent constraints still run.
 const order=[]
 for(const r of rules.values()){
  const waitFor=n=>{
   const dependency=rules.get(n)
   if(dependency){dependency.after.push(r);r.pending++}
  }
  waitFor(r.src)
  if(r.type==='aim'){
   for(const o of [r.dst,r.src])for(let n=o.parent;n;n=n.parent)waitFor(n)
  }
  if(!r.pending)order.push(r)
 }
 for(const r of order)for(const next of r.after)if(!--next.pending)order.push(next)
 if(!order.length)return null

 const to=new Vector3(),target=new Quaternion()
 return ()=>{
  for(const {type,src,dst,rest,inverse,weight,axis} of order){
   if(type==='aim'){
    // Work in the parent's current frame so changes in its pose or scale
    // cannot make the sleeve lag one frame behind the arm.
    src.getWorldPosition(to)
    dst.parent?.worldToLocal(to)
    to.sub(dst.position)
    if(to.lengthSq()<1e-12){dst.quaternion.copy(rest);continue}
    target.setFromUnitVectors(axis,to.normalize()).multiply(rest)
   }else if(type==='roll'){
    // Express the source delta in the destination's bind axes. Projecting
    // its vector part onto the specified axis extracts twist without swing.
    target.copy(rest).invert().multiply(src.quaternion).multiply(inverse).multiply(rest)
    const angle=target[axis],w=target.w
    target.set(0,0,0,w)
    target[axis]=angle
    if(target.lengthSq()<1e-12)target.identity()
    target.normalize().premultiply(rest)
   }else target.copy(rest).multiply(inverse).multiply(src.quaternion)
   dst.quaternion.copy(rest)
   if(Number.isFinite(target.lengthSq()))dst.quaternion.slerp(target,weight)
  }
 }
}
