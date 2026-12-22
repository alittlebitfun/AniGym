import * as T from 'three'
const {smoothstep,lerp}=T.MathUtils
const V=(...p)=>new T.Vector3(...p)
export const packBody={
 robin:{count:424,lower:11,spine:12,legs:[420,416],controls:[83,78],arms:[50,20],wrists:[60,30],shoulders:[48,18],digits:[2,8,11,14,5],thumbTips:[107,112]},
 boothill:{count:354,lower:11,spine:12,legs:[102,98],controls:[93,88],arms:[54,23],wrists:[68,33],shoulders:[52,18],digits:[3,9,12,15,6],thumbTips:[344,349]}
}

export function packCloth(ctx,kit){
 const {nodes,rest,pos,set,hip,scale}=ctx
 const identity=new T.Quaternion(),q=new T.Quaternion()
 if(kit==='boothill'){
  return (p,id,t,phase,boxing)=>{
   // The cape and long hair should not follow the punching arm.
   for(const i of [311,316,326,214]){
    const tilt=p.mat?-.48:p.stool?-.24:-.14
    set(i,q.setFromEuler(new T.Euler(tilt,(boxing?.twist||0)*.27,.035*Math.sin(phase))))
   }
  }
 }
 const origin=rest[420].p.clone().lerp(rest[416].p,.5).add(V(0,.017,-.0035))
 const seams=[],world=[]
 for(let j=239;j<=391;j++){
  const [,row,col]=nodes[j].name.split('_').map(Number)
  seams.push({j,col,row,edge:Math.min(col,16-col),parent:nodes[j].parent.userData.pmxBoneId,offset:rest[j].p.clone().sub(origin)})
  world[j]=V()
 }
 const bind=V(),target=V()
 return (p,id,t,phase,boxing)=>{
  // The front skirt follows each thigh to the knee. The asymmetric
  // train trails behind the hips and folds outward on a chair.
  const legs=[420,416].map(i=>{
   const base=pos(i),knee=pos(i+1)
   const dir=knee.clone().sub(base).normalize()
   return {base,knee,dir,angle:Math.atan2(-dir.z,-dir.y)}
  })
  const base=pos(11)
  nodes[11].getWorldQuaternion(q)
  for(const {j,col,row,edge,parent,offset:o} of seams){
   const side=col<=8?-1:1,leg=legs[side<0?0:1]
   const front=1-smoothstep(edge,2,6)
   const depth=-o.y,open=smoothstep(depth,-.095,.085)
   const angle=(edge===0?Math.max(legs[0].angle,legs[1].angle):leg.angle)
   const lift=Math.max(0,angle)*front
   const drop=Math.max(0,depth)
   const span=smoothstep(drop,0,.38)
   const splay=Math.max(0,side*leg.dir.x)*Math.min(.42,drop+.07)
   const width=Math.abs(o.x)+splay*(1-smoothstep(edge,4,8))+.038*span*Math.min(1,edge/2)
   const swing=(boxing?.twist||0)*.055
   const frontZ=Math.min(o.z,-.125)
   const tight=1-smoothstep(edge,2,4)
   const z=lerp(o.z,frontZ,tight)
   target.set(hip.x+side*width-swing*span,
    hip.y-drop*Math.cos(lift)-z*Math.sin(lift),
    hip.z+z*Math.cos(lift)-drop*Math.sin(lift))
   if(row>4){
    const tail=smoothstep(row,4,12)
    target.z+=tail*(.06+.38*(1-smoothstep(hip.y,.4,.91)))
    target.x+=tail*.018*Math.sin(phase-row*.18)
   }
   bind.subVectors(rest[j].p,rest[11].p).applyQuaternion(q).add(base)
   target.lerp(bind,1-open)
   if(p.mat)target.lerp(bind,.8)
   target.y=Math.max(.018,target.y)
   world[j].copy(target)
   const n=nodes[j]
   if(world[parent])n.position.subVectors(target,world[parent]).multiplyScalar(1/scale)
   else{n.position.copy(n.parent.worldToLocal(target));set(j,identity)}
  }
  set(123,identity)
  if(!p.mat)set(152,q.setFromEuler(new T.Euler(-.035,.04*Math.sin(phase),0)))
 }
}
