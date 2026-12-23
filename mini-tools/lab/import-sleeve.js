import {Matrix4,Vector3,MathUtils} from 'three'

const world=o=>o.getWorldPosition(new Vector3())
const smooth=MathUtils.smoothstep

// Work in the neutral pose, before the first IK pass. Restrict the adjustment
// to a separate coat / shirt primitive, never a combined skin + outfit mesh.
export function importSleeve(glb,bones){
 const tops=[],used=new Set(),shared=new Set()
 let body=false
 glb.scene.traverse(m=>{
  if(!m.isMesh)return
  if(used.has(m.geometry))shared.add(m.geometry)
  used.add(m.geometry)
  if(!m.isSkinnedMesh||Array.isArray(m.material))return
  const name=m.material?.name||''
  if(/body|skin/i.test(name)&&!/face|head/i.test(name))body=true
  else if(/\btops?\b|_tops?_|shirt|jacket|sleeve|suit\d*$/i.test(name))tops.push(m)
 })
 if(!body||!tops.length)return null
 const neck=bones.neck&&world(bones.neck)
 const span=world(bones.leftUpperArm).distanceTo(world(bones.rightUpperArm))
 const arms=[]
 for(const side of ['left','right']){
  const fore=bones[side+'LowerArm'],hand=bones[side+'Hand'],knuckle=bones[side+'MiddleProximal']
  if(!knuckle)continue
  const wrist=world(hand),axis=wrist.clone().sub(world(fore))
  const length=axis.length(),palm=wrist.distanceTo(world(knuckle))
  if(!(length>0&&palm>.12*length&&palm<.55*length))continue
  const distal=new Set([hand])
  for(const [key,bone] of Object.entries(bones)){
   if(key.startsWith(side)&&/Thumb|Index|Middle|Ring|Little/.test(key))distal.add(bone)
  }
  arms.push({fore,hand,wrist,axis:axis.normalize(),length,palm,distal})
 }
 // Limit both walking indices and copying shared glTF attributes. A group
 // of small primitives can each refer to the same large vertex buffer.
 let budget=1000000
 for(const mesh of tops){
  const g=mesh.geometry,{position,skinIndex,skinWeight}=g.attributes
  if(shared.has(g)||!position||!skinIndex||!skinWeight||position.count>150000||
     position.count!==skinIndex.count||position.count!==skinWeight.count||
     position.itemSize!==3||skinIndex.itemSize!==4||skinWeight.itemSize!==4||
     g.morphAttributes.position?.length||!mesh.skeleton||!mesh.matrixWorld.determinant())continue
  const cost=position.count*3+(g.index?.count||0)+mesh.skeleton.bones.length
  if(cost>budget)continue
  budget-=cost
  const vertices=g.index?new Set(g.index.array):Array.from({length:position.count},(_,i)=>i)
  const inverse=new Matrix4().copy(mesh.matrixWorld).invert(),point=new Vector3(),delta=new Vector3()
  let copy,joints
  function move(i,offset){
   // glTF primitives often share vertex buffers. Only change this primitive.
   copy??=position.clone()
   point.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld).add(offset).applyMatrix4(inverse)
   copy.setXYZ(i,point.x,point.y,point.z)
  }
  // Maintain a small clearance between the neckline and the upper chest
  // as the shoulder rolls forward. Fade to zero well below the chin.
  if(neck&&span>.1&&span<.7){
   for(const i of vertices){
    point.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld).sub(neck).divideScalar(span)
    const falloff=1-smooth(Math.hypot(point.x,(point.y+.14)*1.1,point.z+.21),.135,.32)
    if(falloff>0&&point.z<-.03)move(i,delta.set(0,0,-.013*span*falloff*smooth(-point.z,.03,.13)))
   }
  }
  for(const {fore,hand,wrist,axis,length,palm,distal} of arms){
   const fi=mesh.skeleton.bones.indexOf(fore),hi=mesh.skeleton.bones.indexOf(hand)
   if(fi<0||hi<0)continue
   // A sleeve can borrow the hand and thumb weights around the opening.
   // Transfer those influences to the forearm so a closing thumb cannot
   // drag individual triangles across the fist.
   const attached=mesh.skeleton.bones.map(o=>distal.has(o))
   const cuff=[]
   let end=0,over=0
   for(const i of vertices){
    point.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld).sub(wrist)
    const t=point.dot(axis)
    if(t<-.8*length||point.addScaledVector(axis,-t).lengthSq()>(.47*length)**2)continue
    let weight=0
    for(let j=0;j<4;j++){
     const bone=skinIndex.getComponent(i,j)
     if(bone===fi||attached[bone])weight+=skinWeight.getComponent(i,j)
    }
    if(weight<.25)continue
    end=Math.max(t,end)
    if(t>.18*palm)over++
    cuff.push([i,t])
   }
   if(over<6||end<.32*palm||end>1.55*palm)continue
   // Distribute excess length over the forearm, retaining the cuff's shape.
   const trim=Math.min(end-.05*palm,.37*length)
   for(const [i,t] of cuff){
    for(let j=0;j<4;j++){
     if(!attached[skinIndex.getComponent(i,j)]||!skinWeight.getComponent(i,j))continue
     joints??=skinIndex.clone()
     joints.setComponent(i,j,fi)
    }
    move(i,delta.copy(axis).multiplyScalar(-trim*smooth(t,-.8*length,end-.12*palm)))
   }
  }
  if(copy)g.setAttribute('position',copy)
  if(joints)g.setAttribute('skinIndex',joints)
 }
 return null
}
