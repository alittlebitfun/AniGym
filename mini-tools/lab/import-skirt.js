import * as T from 'three'

const at=o=>o.getWorldPosition(new T.Vector3())
const {smoothstep,clamp}=T.MathUtils

// The glTF loader may share a single position and joint buffer across
// many primitives. Compact the skirt panel once and leave its neighbours
// alone. Updating a few hundred positions then uploads just this panel.
function panel(source,ids){
 const geo=new T.BufferGeometry()
 geo.setIndex(Array.from(source.index.array,i=>ids.get(i)))
 for(const [name,a] of Object.entries(source.attributes)){
  const buffer=new a.array.constructor(ids.size*a.itemSize)
  const out=new T.BufferAttribute(buffer,a.itemSize,a.normalized)
  for(const [old,i] of ids)for(let k=0;k<a.itemSize;k++){
   out.setComponent(i,k,a.getComponent(old,k))
  }
  geo.setAttribute(name,out)
 }
 geo.attributes.position.setUsage(T.DynamicDrawUsage)
 return geo
}

// A short pleated skirt spans both thighs. VRoid secondary skirt bones
// inherit the full leg swing, which flips half the hem up during knee lifts.
// Bend a continuous strip around the hips instead, in the avatar's rest
// coordinates. Use actual skin influences, never detached hair or coat bones.
export function importSkirt(glb,bones){
 const {hips}=bones
 const legs=[bones.leftUpperLeg,bones.rightUpperLeg]
 const knees=[bones.leftLowerLeg,bones.rightLowerLeg]
 const center=at(legs[0]).lerp(at(legs[1]),.5)
 const span=Math.abs(at(legs[0]).x-at(legs[1]).x)/2
 if(span<.005)return null
 let remaining=8192
 const strips=[]
 const point=new T.Vector3()
 glb.scene.traverse(mesh=>{
  if(!mesh.isSkinnedMesh||!remaining||!/(?:skirt|bottoms|スカート)/i.test(mesh.material?.name))return
  const {skeleton,geometry}=mesh
  if(!geometry.index||geometry.index.count>60000||geometry.groups.length||
     Object.keys(geometry.morphAttributes).length)return
  const hip=skeleton.bones.indexOf(hips)
  const {position,skinIndex,skinWeight}=geometry.attributes
  if(hip<0||!position||!skinIndex||!skinWeight)return
  // Only a separate skirt primitive with left AND right thigh-mounted
  // helpers qualifies. Ignore long coats, shorts, and merged body meshes.
  const tagged=skeleton.bones.map(b=>/(?:^|[_ .-])skirt(?:front|side|back|[_ .-]|$)/i.test(b.name)
   ?legs.indexOf(b.parent)+1:0)
  if(!tagged.includes(1)||!tagged.includes(2))return
  const coat=skeleton.bones.some(b=>/CoatSkirt/i.test(b.name))
  const ids=new Map()
  let count=0,sides=0
  for(const i of geometry.index.array){
   if(ids.has(i))continue
   if(ids.size>=remaining)return
   ids.set(i,ids.size)
   for(let k=0;k<4;k++){
    const side=tagged[skinIndex.getComponent(i,k)]
    if(side&&skinWeight.getComponent(i,k)>0){
     count++;sides|=side;break
    }
   }
  }
  if(sides!==3||count<12||count<ids.size*.25)return
  const bind=new T.Matrix4().multiplyMatrices(hips.matrixWorld,skeleton.boneInverses[hip]).multiply(mesh.bindMatrix)
  const toMesh=bind.clone().invert()
  const cloth=[]
  for(const [old,i] of ids){
   point.fromBufferAttribute(position,old).applyMatrix4(bind).sub(center).divideScalar(span)
   const {x,y,z}=point
   if(y< -5||Math.abs(x)>4.5)return
   if(y>.62)continue
   // Keep the waistband and the back under an overcoat on the original
   // skin. The front transitions from one thigh to the other at the seam.
   const blend=smoothstep(.62-y,0,.68)*(coat?smoothstep(-z,-.96,.04):1)
   if(blend<.001)continue
   cloth.push({
    i,x,y,z,blend,
    front:smoothstep(-z,-1.13,1.05),
    left:smoothstep(-x,-.46,.72),right:smoothstep(x,-.46,.72),
    outer:smoothstep(Math.abs(x),1.2,2.45),hem:smoothstep(-y,.08,1.86)
   })
  }
  if(!cloth.length)return
  remaining-=ids.size
  mesh.geometry=panel(geometry,ids)
  const attr=mesh.geometry.attributes
  for(const {i,blend} of cloth){
   // Blend the procedural panel into the original skin in four slots.
   const other=[]
   for(let k=0;k<4;k++){
    const b=attr.skinIndex.getComponent(i,k)
    const w=attr.skinWeight.getComponent(i,k)
    if(b!==hip&&w>0)other.push([b,w*(1-blend)])
   }
   other.sort((a,b)=>b[1]-a[1])
   let rest=1
   for(let k=1;k<4;k++){
    const [b,w]=other[k-1]||[0,0]
    attr.skinIndex.setComponent(i,k,b)
    attr.skinWeight.setComponent(i,k,w)
    rest-=w
   }
   attr.skinIndex.setComponent(i,0,hip)
   attr.skinWeight.setComponent(i,0,Math.max(0,rest))
  }
  strips.push({cloth,position:attr.position,toMesh})
 })
 if(!strips.length)return null

 const bind=hips.matrixWorld.clone()
 const local=new T.Matrix4()
 const tilt=i=>{
  const leg=at(knees[i]).sub(at(legs[i])).transformDirection(local)
  return {pitch:Math.atan2(-leg.z,-leg.y),side:leg.x}
 }
 const rest=[tilt(0),tilt(1)]
 return ()=>{
  hips.updateWorldMatrix(true,false)
  local.copy(hips.matrixWorld).invert().premultiply(bind)
  const [l,r]=rest.map((v,i)=>{
   const dir=tilt(i)
   return {pitch:clamp(dir.pitch-v.pitch,0,1.7),side:dir.side-v.side}
  })
  for(const {cloth,position,toMesh} of strips){
   // Lift the front over the most flexed thigh, let the sides drape
   // down and slide the centre pleat toward the raised knee.
   for(const {i,x,y,z,front,left,right,blend,outer,hem} of cloth){
    const toward=Math.max(l.pitch*left,r.pitch*right)
    const angle=toward*front*(1-.24*outer*hem)
    const drop=.95-y,swing=Math.sin(angle)
    const lift=drop*(1-Math.cos(angle))+.09*swing*Math.min(drop,1.5)-.20*swing*hem*hem
    const forward=drop*swing*(.80-.17*outer)+.27*swing*(1-front)
    const side=(x<0?l.side:r.side)*smoothstep(Math.abs(x),0,1.55)*Math.max(0,-y)
    const fold=.37*hem*front*(r.pitch-l.pitch)*(1-smoothstep(Math.abs(x),0,.82))
    const draw=x*Math.sin(toward)*(.08*smoothstep(y,-1.75,-.08)-.14*outer*hem)
    point.set(x+(side+draw+fold)*blend,y+lift*blend,z-forward*blend*(.17+.83*smoothstep(Math.abs(x),0,1.04)))
     .multiplyScalar(span).add(center).applyMatrix4(toMesh)
    position.setXYZ(i,point.x,point.y,point.z)
   }
   position.needsUpdate=true
  }
 }
}
