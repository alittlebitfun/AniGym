// The supplied rig faces +Z and uses an A pose. The exercise contract faces
// -Z. Compute deltas in that world, retaining the source's local bind axes.
import * as T from 'three'
import {contacts,sole} from './nahida-contacts.js'
import {makeHands} from './nahida-hands.js'
import {makeCloth} from './nahida-cloth.js'
import {materials} from './nahida-surface.js'
import {sampleMotion} from '../../mini/keyframes.js'
const {sin,cos,PI,abs,sqrt,min,max}=Math
const V=(...p)=>new T.Vector3(...p),Q=()=>new T.Quaternion()
const X=V(1,0,0),up=V(0,1,0),front=V(0,0,-1)
const rot=a=>Q().setFromEuler(new T.Euler(...(Array.isArray(a)?a:[a||0,0,0])))
const clamp=T.MathUtils.clamp
function basis(a,b){
 const x=a.clone().normalize(),z=x.clone().cross(b)
 if(z.lengthSq()<1e-8)z.crossVectors(x,abs(x.x)<.83?X:up)
 z.normalize()
 return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,z.clone().cross(x),z))
}
const frame=(a,b,d,h)=>basis(d,h).multiply(basis(a,b).invert())
const pair=f=>[-1,1].map(f)
export function extraPose(id,u){
 const p={hip:[0,.94+(id===2?.055*u:0),0],feet:pair(s=>[s*.104,.137+(id===2?.055*u:0),0]),shoes:pair(s=>[id===2?-.36*u:0,-s*.09,0]),yaw:[0,.5,2.52,2.91,.15][id],width:id===4?.94:.72,curl:id===1?.95:.18}
 p.elbows=pair(s=>id===3?[s*.286,1.138,.092*u]:id===4?[s*(.109+.21*sin(1.48*u)),1.3-.21*cos(1.48*u),0]:[s*.15,1.085,-.02])
 p.wrists=p.elbows.map(([x,y,z],i)=>id===3?[x,y+.205,z-.03]:id===4?[2*x-.109*(i?1:-1),2*y-1.3,z]:[x,y-.21*cos(.2+(id===1?2.2*u:0)),z-.21*sin(.2+(id===1?2.2*u:0))])
 return p
}
function solve(a,b,start,goal,bend,fallback){
 const axis=goal.clone().sub(start),len=clamp(axis.length(),abs(a-b)+.0001,a+b-.00002)
 if(axis.lengthSq()<1e-9)axis.set(0,-1,0)
 axis.normalize()
 const pole=bend.clone().sub(start)
 pole.addScaledVector(axis,-pole.dot(axis))
 if(pole.lengthSq()<1e-6)pole.copy(fallback).addScaledVector(axis,-fallback.dot(axis))
 if(pole.lengthSq()<1e-8)pole.crossVectors(axis,abs(axis.x)<.9?X:up)
 pole.normalize()
 const x=(a*a-b*b+len*len)/(2*len)
 const first=axis.clone().multiplyScalar(x).addScaledVector(pole,sqrt(max(0,a*a-x*x)))
 return [first,axis.multiplyScalar(len).sub(first),pole]
}
const seatedMoves=new Set(['8423','8424','8744'])
export function nahidaRig(glb,unis){
 const root=glb.scene,scale=1.485,nodes=[]
 root.rotation.y=PI;root.scale.setScalar(scale);root.updateMatrixWorld(true)
 root.traverse(o=>{
  const i=glb.parser.associations.get(o)?.nodes
  if(i!=null)nodes[i]=o
 })
 if(nodes[6]?.name!=='Hips_03'||!nodes[335])throw Error('Missing Nahida joints')
 const pos=i=>nodes[i].getWorldPosition(V())
 const rest=nodes.map(n=>({p:n.getWorldPosition(V()),q:n.getWorldQuaternion(Q()),local:n.quaternion.clone(),localP:n.position.clone(),localS:n.scale.clone()}))
 const diff=(a,b)=>rest[a].p.clone().sub(rest[b].p)
 const set=(i,delta)=>{
  const n=nodes[i]
  n.quaternion.copy(n.parent.getWorldQuaternion(Q())).invert().multiply(delta).multiply(rest[i].q).normalize()
 }
 const hip=V(),ctx={nodes,root,rest,set,pos,hip,scale}
 const fingers=makeHands(ctx),cloth=makeCloth(ctx)
 const surface=materials(ctx,unis)
 const limbs=pair(s=>{
  const a=s<0?91:112,b=a+2,w=a+4,l=s<0?183:188,k=l+1,f=l+2
  const A=diff(b,a),B=diff(w,b),F=diff(w+8,w+7),R=diff(w+4,w+13),L=diff(k,l),S=diff(f,k)
  const al=A.length(),bl=B.length(),th=L.length(),sh=S.length()
  function leg(goal,knee,shoe,pelvis){
   const base=pos(l),hint=front.clone().applyQuaternion(pelvis)
   const [u,v,pole]=solve(th,sh,base,goal,knee||base.clone().add(hint),hint)
   set(l,frame(L,front,u,pole));set(k,frame(S,front,v,pole));set(f,shoe)
   return pos(f)
  }
  function arm(goal,elbow,hand,palm,chest,curl){
   const start=pos(a),hint=V(.24*s,-.5,.56).applyQuaternion(chest)
   const [u,v,pole]=solve(al,bl,start,goal,elbow||start.clone().add(hint),hint)
   const inElbow=pole.negate(),forward=hand?.clone().normalize()||v.clone().normalize()
   const side=V().crossVectors(forward,palm).multiplyScalar(s)
   if(side.lengthSq()<.0001)side.copy(inElbow)
   const wrist=frame(F,R,forward,side)
   const upper=frame(A,front,u,inElbow)
   const aligned=frame(B,front,v,side),neutral=frame(B,front,v,inElbow)
   set(a,upper)
   set(b,neutral.clone().slerp(aligned,.6))
   set(b+1,neutral.clone().slerp(aligned,.865))
   set(w,wrist)
   const point=pos(w)
   const grip=point.clone().addScaledVector(forward,.062).addScaledVector(palm,.019*curl)
   return {point,grip}
  }
  return {s,a,b,w,l,k,f,arm,leg,soleHeight:sole(ctx,f,s)}
 })
 return function apply(p,id,t,d,flip){
  for(let j=6;j<336;j++){
   const n=nodes[j],r=rest[j]
   n.quaternion.copy(r.local);n.position.copy(r.localP);n.scale.copy(r.localS)
  }
  const seated=p.stool=!!(p.chair&&p.hip[1]<.7),mat=!!p.mat
  const special=seatedMoves.has(id),state=special?sampleMotion(id,t):null
  const phase=2*PI*t/(d||10)
  const offer=id==='8423',punch=id==='8424',knees=id==='8744'
  const active=state?.side*(flip?-1:1),effort=state?.u||0
  contacts(p,id)
  const oldHip=V(...p.hip)
  let lean=offer?.38*effort:punch?-.065*effort:knees?.012+.023*effort:0
  const turn=punch?-active*.24*effort:0
  const pelvis=seated?Q():rot(p.rot)
  const spine=special?rot([.94*lean,.59*turn,0]):(seated?rot(p.rot):pelvis.clone()).multiply(rot(p.spine))
  const chest=special?rot([lean,turn,0]):spine.clone().multiply(rot(p.chest))
  const neck=special?rot([lean*.65,turn*.65,0]):chest.clone()
  let head=special?rot([lean*.25-.022-.015*sin(phase)-(knees?.052*effort:0),turn*.25,0]):neck.clone().multiply(rot(p.head))
  hip.copy(oldHip)
  if(seated){
   hip.y=.505;p.chair=[0,.367,-.059,0]
   if(!p.closeup){
    p.target=[0,.69,knees?-.16:offer?.022:-.035];p.radius=max(p.radius||0,.806);p.width=max(p.width||0,.82)
   }else{p.target=[0,1.075,.01];p.radius=.35;p.width=.36}
  }else if(!mat){
   hip.y-=.041
   p.radius=max(p.radius||0,1.065)
  }else{
   p.radius=max(p.radius||0,.68);p.width=max(p.width||0,1.13)
  }
  p.hip=hip.toArray()
  root.position.subVectors(hip,rest[6].p)
  set(6,pelvis);set(7,spine);set(8,chest);set(9,neck)
  if(id==='4580'||id==='1241'){
   // Rotate the spine about the pelvis-side end so the short forearms
   // can reach the mat without changing the curve of the back.
   const start=pos(7),v=pos(91).sub(start)
   const correction=Math.asin((.420-start.y)/Math.hypot(v.y,v.z))-Math.atan2(v.y,-v.z)
   const delta=rot(correction)
   for(const q of [spine,chest,neck,head])q.premultiply(delta)
   set(7,spine);set(8,chest);set(9,neck)
  }
  if(p.closeup&&id!=='5063'){
   // The source has lip bones, no independently movable tongue.
   const ease=(1-cos(phase*2))*.5
   const drop=id==='9201'?.0018+.0007*ease:id==='9202'?.0011:.0023*ease
   const n=nodes[13]
   n.position.add(V(0,-drop,0).applyQuaternion(head).applyQuaternion(n.parent.getWorldQuaternion(Q()).invert()).multiplyScalar(1/scale))
  }
  if(p.neckShift)nodes[9].position.z+=p.neckShift/scale
  set(10,head)
  const grips=[],grasp=[]
  for(const [i,{s,a,l,arm,leg,soleHeight}] of limbs.entries()){
   const r=active===s?effort:0
   let goal=V(...p.feet[i]),pole=p.knees?.[i]&&V(...p.knees[i]),shoe=rot(p.shoes?.[i])
   if(seated){
    const rise=goal.y-.137
    goal.set(s*.094,.0954+rise,goal.z-.049)
    pole=V(s*.094,.44,-.85)
    if(knees){
     const k=r*1.458
     goal.set(s*.094,.0954+.35*(1-cos(k)),-.394-.35*sin(k))
     shoe=rot([k*.91*T.MathUtils.smoothstep(k,0,.35),-s*.05,0])
    }
   }else if(!mat)goal.y-=.0415
   if(['5481','10462','11650','3120','0417'].includes(id)){
    goal.y=soleHeight(shoe)
   }else if(goal.y<.19)goal.y=max(goal.y,soleHeight(shoe))
   const ankle=leg(goal,pole,shoe,pelvis)
   p.feet[i]=ankle.toArray()
   if(p.shoulders?.[i]){
    const d=V(...p.shoulders[i]).applyQuaternion(rest[a-1].q.clone().invert()).multiplyScalar(1/scale)
    nodes[a].position.add(d)
   }
   let wrist=V(...p.wrists[i]),elbow=p.elbows?.[i]&&V(...p.elbows[i]),hand=p.hands?.[i]&&V(...p.hands[i])
   let palm=p.palms?.[i]?V(...p.palms[i]).normalize():V(-s,0,0)
   const curl=clamp((p.curl?.[i]??p.curl??.14)/1.03,0,1)
   if(punch){
    set(a-1,chest.clone().multiply(rot([0,-s*.2*r,0])))
    wrist=V(s*(.075+.0255*r),.2+.036*r,-.092-.1469*r).multiplyScalar(scale).applyQuaternion(chest).add(hip)
    elbow=pos(a).add(V(s*.52,-1,0))
    palm=V(-s*(1-r),-r,0).normalize()
    hand=null
   }else if(offer){
    wrist=pos(a).add(V(s*.003,(-.02+.0165*effort)*scale,-.2604*scale))
    elbow=pos(a).add(V(s*.45,-1,-.05));hand=null
   }else if(seated&&(knees||['5063','9201','9202','9203','11650','5481','10462','11095','8433'].includes(id))){
    wrist=V(s*.137,.607,-.2);elbow=pos(a).add(V(s*.67,-.47,1))
    hand=V(-s*.21,-.14,-1);palm=V(-s*.13,-1,0).normalize()
   }else if(!mat){
    const reference=V(s*.109,.363,.012).applyQuaternion(rot(p.rot)).add(oldHip)
    const delta=pos(a).sub(reference)
    if(p.shoulders?.[i])delta.sub(V(...p.shoulders[i]))
    if(!Number.isFinite(p.wall)&&!(p.chair&&!seated)){
     wrist.add(delta);elbow?.add(delta)
    }
   }
   if(['9102','3899','1459','4618','0333','9103','0406','0336','0426','5066'].includes(id)){
    const gap=id==='9103'?.364:['0426','5066'].includes(id)?.318:.30
    wrist.x=s*max(gap,s*wrist.x)
    if(elbow)elbow.x=s*max(gap-.016,s*elbow.x)
   }
   const {point,grip}=arm(wrist,elbow,hand,palm,chest,curl)
   p.wrists[i]=point.toArray();grips.push(grip);grasp.push(curl)
  }
  p.grips=grips
  fingers(grasp)
  cloth(p,id,t,phase)
  surface(p,id)
  root.updateMatrixWorld(true)
 }
}
