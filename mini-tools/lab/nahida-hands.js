import * as T from 'three'

// Three phalanges per digit. The bent targets lie in the anatomical plane
// defined by the middle finger and the line across the knuckles. Build local
// rotations once, so the two hands keep their shape through forearm rotation.
export function makeHands({nodes,rest}) {
 const V=(...v)=>new T.Vector3(...v), Q=()=>new T.Quaternion()
 const p=i=>rest[i].p, q=i=>rest[i].q
 const records=[]
 for(const w of [95,116]){
  const sign=w===95?1:-1
  const front=p(w+8).clone().sub(p(w+7)).normalize()
  const palm=front.clone().cross(p(w+4).clone().sub(p(w+13))).normalize().multiplyScalar(sign)
  const inside=palm.clone().cross(front).normalize().multiplyScalar(sign)
  const vector=(r,f,h)=>V().addScaledVector(inside,r).addScaledVector(front,f).addScaledVector(palm,h).normalize()
  const patterns=[
    [[71,158,214],[76,157,214],[75,157,218],[76,166,223]],
    [[3,11,18],[3,12,19],[4,14,22],[5,17,25]],
    [[3,10,15],[4,12,17],[5,14,21],[7,18,27]]
  ]
  for(let digit=0;digit<5;digit++){
   const base=w+1+digit*3
   for(let j=0;j<3;j++)records.push({bone:nodes[base+j],poses:[]})
   patterns.forEach((angles,idx)=>{
    let parent=q(w)
    for(let j=0;j<3;j++){
     const key=base+j
     const axis=V(0,1,0).applyQuaternion(q(key))
     let dir
     if(digit===0){
      const bend=[
       [[.58,.42,1.29],[-.76,.83,.72],[-1.25,.53,-.11]],
       [[.6,1.14,.69],[.04,1.29,.46],[-.17,1.13,.14]],
       [[.58,1.14,.69],[.02,1.29,.46],[-.25,1.26,.2]]
      ]
      dir=vector(...bend[idx][j])
     }else{
      const radians=T.MathUtils.degToRad(angles[digit-1][j])
      const spread=(idx===0?(j===0?[-.06,-.023,.061,-.11]:[-.06,-.023,.045,.089]):[.085,0,-.048,-.145])[digit-1]
      dir=vector(spread,Math.cos(radians),Math.sin(radians))
     }
     const delta=Q().setFromUnitVectors(axis,dir)
     // Let the two outer knuckles roll inward with the fist.
     if(idx===0 && j===0 && digit>=3){
      delta.premultiply(Q().setFromAxisAngle(dir,sign*(digit===3?-.12:-.18)))
     }
     const world=delta.multiply(q(key))
     const local=parent.clone().invert().multiply(world).normalize()
     records[records.length-3+j].poses.push(local)
     parent=world
    }
   })
  }
 }
 return (grips)=>{
  for(const [j,r] of records.entries())r.bone.quaternion.copy(r.poses[2]).slerp(r.poses[0],grips[j<15?0:1])
 }
}
