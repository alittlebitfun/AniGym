import {Vector3,Matrix4,MathUtils} from 'three'

// On loose VRoid shirts the rear hem hangs from an aux bone aiming at
// the knee. A high knee folds that bone forward into the shorts. Keep a
// little space behind the hips without pushing the shorts or skirt out.
export function importHem(glb,bones){
 const {hips,leftUpperLeg,rightUpperLeg}=bones
 const at=o=>o.getWorldPosition(new Vector3())
 const panels=[]
 hips.traverse(hem=>{
  if(!hem.isBone||!/Tops?UpperLegBack$/i.test(hem.name))return
  if(hem.children.some(c=>!/_end$/i.test(c.name)))return
  for(let a=hem.parent;a&&a!==hips;a=a.parent){
   const i=glb.parser.associations.get(a)?.nodes
   const aim=glb.parser.json?.nodes?.[i]?.extensions?.VRMC_node_constraint?.constraint?.aim
   if(!Number.isInteger(aim?.source))continue
   for(const side of ['left','right']){
    const knee=bones[side+'LowerLeg'],thigh=bones[side+'UpperLeg']
    if(glb.parser.associations.get(knee)?.nodes!==aim.source)continue
    const width=at(leftUpperLeg).distanceTo(at(rightUpperLeg))
    const depth=at(hem).z-at(thigh).z
    if(depth<.22*width||depth>1.8*width)continue
    panels.push({knee,thigh,hem,rest:hem.position.clone(),space:Math.min(.18*width,.25*depth)})
   }
   break
  }
 })
 if(!panels.length)return null
 const bind=hips.matrixWorld.clone(),inverse=new Matrix4()
 const local=new Matrix4(),delta=new Vector3(),tmp=new Vector3()
 return ()=>{
  hips.updateWorldMatrix(true,false)
  local.copy(hips.matrixWorld).invert().premultiply(bind)
  for(const {knee,thigh,hem,rest,space} of panels){
   knee.getWorldPosition(delta).sub(thigh.getWorldPosition(tmp)).transformDirection(local)
   const lift=MathUtils.smoothstep(-delta.z,.32,.95)
   hem.position.copy(rest)
   if(!lift)continue
   hem.parent.updateWorldMatrix(true,false)
   // +Z is posterior in the canonical bind frame. Transfer just the offset.
   inverse.multiplyMatrices(local,hem.parent.matrixWorld).invert()
   delta.setFromMatrixColumn(inverse,2)
   hem.position.addScaledVector(delta,space*lift)
  }
 }
}
