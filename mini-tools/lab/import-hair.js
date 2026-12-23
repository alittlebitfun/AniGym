import {Vector3,MathUtils} from 'three'

// Long front locks crossing the shoulders can run through the open end of
// a sleeve when reaching forward. Guide only the matching spring chains
// toward the chest. Leave bangs, back hair and non-hair springs alone.
export function importHair(glb,nodes,bones){
 const springs=glb.parser.json?.extensions?.VRMC_springBone?.springs
 if(!Array.isArray(springs)||springs.length>512||!bones.neck)return null
 const at=o=>o.getWorldPosition(new Vector3())
 const neck=at(bones.neck)
 const half=at(bones.leftUpperArm).distanceTo(at(bones.rightUpperArm))/2
 if(half<.04||half>.3)return null
 const guides=[],seen=new Set()
 for(const bone of Object.values(bones)){
  for(let o=bone;o&&!seen.has(o);o=o.parent)seen.add(o)
 }
 for(const spring of springs){
  const list=spring?.joints
  if(!Array.isArray(list)||list.length<3||list.length>32)continue
  const strand=list.map(j=>Number.isInteger(j?.node)?nodes[j.node]:null)
  if(!strand.every((o,i)=>o?.isBone&&/hair/i.test(o.name)&&(!i||o.parent===strand[i-1])))continue
  const start=at(strand[0]),end=at(strand.at(-1))
  if(start.y<neck.y||end.y>neck.y-.6*half||end.z>neck.z-.5*half)continue
  const pivot=strand.find(o=>at(o).y<neck.y+.52*half)
  if(!pivot||seen.has(pivot)||pivot===strand.at(-1))continue
  const x=(at(pivot).x-neck.x)/half
  if(Math.abs(x)<.56||Math.abs(x)>1.42)continue
  seen.add(pivot)
  const shift=new Vector3(-x*half*.73,0,-half*.32)
  const offset=pivot.parent.worldToLocal(at(pivot).add(shift)).sub(pivot.position)
  guides.push({pivot,rest:pivot.position.clone(),offset,arm:bones[x<0?'leftUpperArm':'rightUpperArm'],elbow:bones[x<0?'leftLowerArm':'rightLowerArm']})
 }
 if(!guides.length)return null
 return ()=>{
  for(const {pivot,rest,offset,arm,elbow} of guides){
   const reach=at(arm).sub(at(elbow)).normalize().z
   pivot.position.copy(rest).addScaledVector(offset,MathUtils.smoothstep(reach,.04,.78))
  }
 }
}
