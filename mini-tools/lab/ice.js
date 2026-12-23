// PMX rest-space Y up, facing -Z. Solve both control legs and the
// deforming D chains. Animation targets are expressed in metres.
import * as T from 'three'
import {sampleMotion} from '../../mini/keyframes.js'
import {solve,frame} from './two-link.js'
import {phainonHands,phainonCloth,boxingPose,boxingArm,stepPose,stepArm} from './phainon.js'

import {makeIceCloth} from './ice-cloth.js'
import {iceContacts} from './ice-contacts.js'
import {packCloth,packBody} from './pack-rig.js'
import {iceSurface} from './ice-surface.js'
const {sin,cos,PI,max}=Math
const V=(...p)=>new T.Vector3(...p),Q=()=>new T.Quaternion()
const front=V(0,0,-1)
const rot=a=>Q().setFromEuler(new T.Euler(...(Array.isArray(a)?a:[a||0,0,0])))
const clamp=T.MathUtils.clamp
const pair=f=>[-1,1].map(f)
const seatedMoves=new Set(['8423','8424','8744'])
// Fixed wall distances for this skeleton. Leave a little flex in the
// elbows even at the farthest point of each exercise.
const frontWalls={'3120':-.377,'0659':-.51,'1377':-.425,'2941':-.208}
// Only free reaches may ease out. Supports stay fixed in world space.
const reaches=new Set(['9101','0313','0333','4063','3848','3413','3414','9108','5048'])
export function iceRig(glb,unis,kit){
 const pack=packBody[kit],ph=kit==='phainon',modern=ph||!!pack,robin=kit==='robin'
 const body=pack||(ph?{count:437,legs:[237,233],arms:[63,21],lower:11,spine:12}:{count:772,legs:[202,197],arms:[36,157],lower:5,spine:6})
 const root=glb.scene,scale=robin?.078:modern?.071:.068,nodes=[]
 root.scale.setScalar(scale);root.updateMatrixWorld(true)
 root.traverse(o=>{
  const i=glb.parser.associations.get(o)?.nodes
  if(i!=null)nodes[i]=o
 })
 if(nodes[body.legs[0]]?.name!=='左足D'||!nodes[body.count-1]?.isBone)throw Error('Unknown PMX skeleton')
 const pos=i=>nodes[i].getWorldPosition(V())
 const rest=nodes.map(n=>({p:n.getWorldPosition(V()),q:n.getWorldQuaternion(Q()),local:n.quaternion.clone(),localP:n.position.clone(),localS:n.scale.clone()}))
 const diff=(a,b)=>rest[a].p.clone().sub(rest[b].p)
 const set=(i,delta)=>{
  const n=nodes[i]
  n.quaternion.copy(n.parent.getWorldQuaternion(Q())).invert().multiply(delta).multiply(rest[i].q).normalize()
 }
 const hip=V(),ctx={nodes,root,rest,set,pos,hip,scale}
 const cloth=pack?packCloth(ctx,kit):ph?phainonCloth(ctx):makeIceCloth(ctx)
 const pivot=rest[body.legs[0]].p.clone().lerp(rest[body.legs[1]].p,.5).add(V(0,modern?.017:.04,-.0035))
 const surface=iceSurface(ctx,unis,modern,kit)
 const limbs=pair(s=>{
  const i=s<0?0:1,a=body.arms[i],b=a+(ph&&i===1?10:5),w=pack?pack.wrists[i]:b+5,l=body.legs[i],k=l+1,f=l+2
  const [middle,index,ring,little,thumb]=pack?pack.digits:ph?[3,11,15,19,7]:[10,6,14,18,2]
  const shoulder=pack?pack.shoulders[i]:a-(ph?3:2)
  const A=diff(b,a),B=diff(w,b),F=diff(w+middle,w),R=diff(w+index,w+little),L=diff(k,l),S=diff(f,k)
  const al=A.length(),bl=B.length(),th=L.length(),sh=S.length()
  function leg(goal,knee,shoe,pelvis){
   const base=pos(l),hint=front.clone().applyQuaternion(pelvis)
   const [u,v,pole]=solve(th,sh,base,goal,knee||base.clone().add(hint),hint)
   const thigh=frame(L,front,u,pole),shin=frame(S,front,v,pole)
   for(const j of [l,pack?pack.controls[i]:ph?(s<0?100:96):(s<0?18:23)]){set(j,thigh);set(j+1,shin);set(j+2,shoe)}
   if(!modern)set(l+4,thigh.clone().slerp(shin,.5))
   return pos(f)
  }
  function arm(goal,elbow,hand,palm,chest,curl,press,jack){
   const start=pos(a),hint=V(.24*s,-.5,.56).applyQuaternion(chest)
   const [u,v,pole]=solve(al,bl,start,goal,elbow||start.clone().add(hint),hint)
   const inElbow=pole.negate(),forward=hand?.clone().normalize()||v.clone().normalize()
   const side=V().crossVectors(forward,palm).multiplyScalar(s)
   if(side.lengthSq()<.0001)side.copy(inElbow)
   const wrist=frame(F,R,forward,side)
   // A nearly straight elbow is a poor reference for sleeve twist.
   const upper=frame(A,front,u,jack?front:inElbow)
   const aligned=frame(B,front,v,side),neutral=frame(B,front,v,inElbow)
   set(a,upper)
   set(b,neutral)
   set(b+1,aligned)
   for(let j=2;j<=4;j++)set(b+j,neutral.clone().slerp(aligned,(j-1)*.25))
   if(!modern)set(w+22,upper.clone().slerp(neutral,.5))
   set(w,wrist)
   // Curl each digit into the local palm plane, including the thumb.
   const axis=R.clone().normalize().multiplyScalar(s)
   for(const base of [index,middle,ring,little]){
    for(let j=0;j<3;j++)nodes[w+base+j].quaternion.setFromAxisAngle(axis,[1.23,1.59,1.11][j]*curl)
   }
   nodes[w+thumb+1].quaternion.setFromAxisAngle(axis,.49*curl)
   nodes[w+thumb+2].quaternion.setFromAxisAngle(axis,.66*curl)
   if(press){
    // Spread the thumb into the same contact plane as the fingers.
    nodes[w+thumb].quaternion.setFromAxisAngle(F.clone().normalize(),s*.84)
   }else if(curl>.38){
    // The PMX thumb shares neither its flexion axis nor its bind
    // orientation with the four fingers. Wrap it around the index.
    const dir=F.clone().normalize(),wid=R.clone().normalize()
    const face=dir.clone().cross(wid).normalize().multiplyScalar(-s)
    const flex=T.MathUtils.smoothstep(curl,.38,.99)
    let parent=Q()
    for(const [j,vec] of [[thumb,[.87,.66,.17]],[thumb+1,[.42,.90,-.63]],[thumb+2,[.08,.27,-1.05]]]){
     const target=dir.clone().multiplyScalar(vec[0]).addScaledVector(face,vec[1]).addScaledVector(wid,vec[2]).normalize()
     const q=Q().setFromUnitVectors(diff(pack&&j===thumb+2?pack.thumbTips[i]:w+j+1,w+j).normalize(),target)
     const orient=Q().slerp(q,flex)
     nodes[w+j].quaternion.copy(parent).invert().multiply(orient)
     parent=orient
    }
   }
   const point=pos(w)
   const grip=point.clone().addScaledVector(forward,.062).addScaledVector(palm,.019*curl)
   return {point,grip}
  }
  return {s,a,b,w,l,k,f,al,bl,arm,leg,shoulder,soleHeight:q=>robin?max(...[V(0,-.114,.03),V(0,-.108,-.139)].map(v=>-v.applyQuaternion(q).y)):modern?max(...[V(0,-.09,.052),V(0,-.09,-.16),V(0,-.075,-.195)].map(v=>-v.applyQuaternion(q).y)):max(...[V(0,-.135,.030),V(0,-.135,-.072),V(0,-.134,-.107),V(0,-.133,-.112),V(0,-.057,.061)].map(v=>-v.applyQuaternion(q).y))}
 })
 return function apply(p,id,t,d,flip,beat){
  for(let j=0;j<body.count;j++){
   const n=nodes[j],r=rest[j]
   n.quaternion.copy(r.local);n.position.copy(r.localP);n.scale.copy(r.localS)
  }
  const matHands=iceContacts(p,id)
  const seated=p.stool=!!(p.chair&&p.hip[1]<.7),mat=!!p.mat
  const special=seatedMoves.has(id),state=special?sampleMotion(id,t):null
  const phase=2*PI*t/(d||10)
  const offer=id==='8423',punch=id==='8424',knees=id==='8744'
  const active=state?.side*(flip?-1:1),effort=state?.u||0

  const boxing=modern&&id==='3531'?boxingPose(p,t,d,flip,beat):null
  const step=ph&&(id==='5537'||id==='9107')?stepPose(p,id,t,d,flip,beat):null
  const oldHip=V(...p.hip)
  const lean=offer?.38*effort:punch?-.065*effort:knees?.012+.023*effort:0
  const turn=punch?active*.222*effort:0
  const pelvis=seated?Q():rot(p.rot)
  const spine=special?rot([.94*lean,.59*turn,0]):(seated?rot(p.rot):pelvis.clone()).multiply(rot(p.spine))
  const chest=special?rot([lean,turn,0]):spine.clone().multiply(rot(p.chest))
  const neck=special?rot([lean*.65,turn*.65,0]):chest.clone()
  const head=special?rot([lean*.25-.022-.015*sin(phase)-(knees?.052*effort:0),turn*.25,0]):neck.clone().multiply(rot(p.head))
  hip.copy(oldHip)
  if(seated){
   hip.y=.58;p.chair=[0,.468,-.012,0]
   if(!p.closeup){
    p.target=[0,.667,knees?-.16:offer?.022:-.035];p.radius=max(p.radius||0,.842);p.width=max(p.width||0,.82)
   }else{p.target=[0,1.123,-.04];p.radius=.276;p.width=.28}
  }else if(!mat){
   hip.y+=robin?.006:modern?.027:.003
   p.radius=max(p.radius||0,1.065)
  }else{
   p.radius=max(p.radius||0,.68);p.width=max(p.width||0,1.13)
  }
  p.hip=hip.toArray()
  root.position.copy(hip).add(rest[body.lower].p.clone().sub(pivot).applyQuaternion(pelvis)).sub(rest[body.lower].p)
  const j=body.spine
  set(body.lower,pelvis);set(j,spine);set(j+1,spine);set(j+2,chest);set(j+3,neck)
  if(p.neckShift)nodes[j+3].position.z+=p.neckShift/scale
  set(j+4,head)
  if(frontWalls[id]!=null){
   p.wall=frontWalls[id]
   // Keep the near edge of the wall out of the coach's profile.
   p.yaw=Math.sign(p.yaw)*1.76
  }
  const slide=id==='2941'?sampleMotion(id,t,d,'world').upper:null
  const soft=(punch||id==='3531')?.038:reaches.has(id)?.021:0
  const grips=[]
  for(const [i,{s,a,l,al,bl,arm,leg,shoulder:collar,soleHeight}] of limbs.entries()){
   const r=active===s?effort:0
   let goal=V(...p.feet[i]),pole=p.knees?.[i]&&V(...p.knees[i]),shoe=rot(p.shoes?.[i])
   if(seated){
    const rise=goal.y-.137
    goal.set(s*.105,.137+rise,goal.z-.025)
    pole=V(s*.105,.54,-.85)
    if(knees){
     const k=r*1.458
     goal.set(s*.105,.137+.402*(1-cos(k)),-.370-.402*sin(k))
     shoe=rot([k*.91*T.MathUtils.smoothstep(k,0,.35),-s*.05,0])
    }
   }
   if(modern&&!mat)goal.y-=robin?.022:.046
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
   let curl=clamp((p.curl?.[i]??p.curl??.14)/1.03,0,1)
   if(step){
    const aim=stepArm(ctx,a,s,al,bl,step)
    wrist=aim.wrist;elbow=aim.elbow;hand=aim.hand;palm=aim.palm;curl=aim.curl
   }else if(boxing){
    const aim=boxingArm(ctx,a,s,boxing,chest,collar)
    wrist=aim.wrist;elbow=aim.elbow;palm=aim.palm
    hand=null
   }else if(matHands){
    wrist.y-=.002
    hand.y-=.146
   }else if(p.wall<0){
    wrist.z=p.wall+.025
    hand=V(0,1,-.146)
    if(slide!=null){
     // Slide the entire forearm on the wall. Reconstruct the shoulder
     // offset and the elbow arc with the actual upper/lower arm lengths.
     const shoulder=pos(a)
     const depth=Math.sqrt(al*al-(elbow.x-shoulder.x)**2)
     elbow.set(elbow.x,shoulder.y+depth*sin(slide),p.wall+.036)
     nodes[a].position.z+=(elbow.z+depth*cos(slide)-shoulder.z)/scale
     wrist.y=elbow.y+Math.sqrt(bl*bl-(wrist.z-elbow.z)**2)
    }
   }else if(punch){
    set(collar,chest.clone().multiply(rot([0,s*.22*r,0])))
    wrist=V(s*(.075+.0255*r),.2+.036*r,-.092-.193*r).multiplyScalar(1.58).applyQuaternion(chest).add(hip)
    elbow=pos(a).add(V(s*.52,-1,0))
    palm=V(-s*(1-r),-r,0).normalize()
    hand=null
   }else if(offer){
    wrist=pos(a).add(V(s*.003,-.034+.028*effort,-.398))
    elbow=pos(a).add(V(s*.45,-1,-.05));hand=null
   }else if(seated&&(knees||['5063','9201','9202','9203','11650','5481','10462','11095','8433'].includes(id))){
    wrist=V(s*.123,robin?.744:.663,-.2);elbow=pos(a).add(V(s*.67,-.47,1))
    hand=V(-s*.21,-.14,-1);palm=V(-s*.13,-1,0).normalize()
   }else if(!mat){
    const reference=V(s*.109,.363,.012).applyQuaternion(rot(p.rot)).add(oldHip)
    const delta=pos(a).sub(reference)
    if(p.shoulders?.[i])delta.sub(V(...p.shoulders[i]))
    if(!Number.isFinite(p.wall)&&!(p.chair&&!seated)){
     const fit=robin?.975:modern?1.02:.936
     wrist.sub(reference).multiplyScalar(fit).add(reference).add(delta)
     elbow?.sub(reference).multiplyScalar(fit).add(reference).add(delta)
    }
   }
   if(pack&&id==='5537'){
    const knee=pos(l+1),u=1-T.MathUtils.smoothstep(hip.y-knee.y,.14,.4)
    wrist=hip.clone().add(V(s*.145,robin?.125-.02*u:.042-.064*u,-.235))
    elbow=pos(a).add(V(s*.48,-1,.35))
    hand=V(-s*.06,-.19,-1);palm=V(0,-1,0)
   }
   if(modern&&(id==='4420'||id==='2258'||id==='3004')){
    const swing=clamp((hip.z-wrist.z-.13)/.22,-1,1)
    wrist=hip.clone().add(V(s*(.232-.035*swing),.142+.076*swing,-.184-.124*swing))
    elbow=pos(a).add(V(s*.48,-1,.81))
   }
   if(modern&&!step&&['9107','9106','1197','4395','4361','5128','8431','8311'].includes(id)){
    const low=1-T.MathUtils.smoothstep(wrist.y-hip.y,-.05,.2)
    wrist.x+=s*low*(id==='9107'?.135:.17)
   }
   // Keep weights clear of the full skirt at the low end of a rep.
   if(p.weight||p.footBand){
    const space=.096*(1-T.MathUtils.smoothstep(wrist.y,hip.y-.14,hip.y+.23))
    const gap=(modern?.283:.19)+space
    // Round the outer edge of the clearance zone over four centimetres.
    const x=s*wrist.x,blend=max(0,.04-Math.abs(gap-x))
    wrist.x=s*(max(gap,x)+blend*blend/.16)
    if(elbow)elbow.x=s*max(.175+space*.46,s*elbow.x)
   }
   // When the arms open wide, keep the bend axis behind the shoulder.
   // A pole in the arm's swing plane flips at full extension.
   if(!step&&(id==='9106'||id==='9107'||id==='8431'))elbow=pos(a).add(V(0,0,.35))
   if(id==='8431')palm=V(0,0,-1)
   if(id==='3905')palm=V(0,-1,0)
   if(soft){
    const shoulder=pos(a),ray=wrist.clone().sub(shoulder),reach=ray.length()
    const start=al+bl-soft-.001
    if(reach>start)wrist.copy(shoulder).addScaledVector(ray,(start+soft*Math.tanh((reach-start)/soft))/reach)
   }
   if(ph){
    const aim=phainonHands(ctx,id,s,l,{wrist,hand,palm,curl},chest)
    hand=aim.hand;palm=aim.palm;curl=aim.curl
   }
   const {point,grip}=arm(wrist,elbow,hand,palm,chest,curl,matHands||p.wall<0,step&&!step.knee)
   p.wrists[i]=point.toArray();grips.push(grip)
  }
  p.grips=grips
  cloth(p,id,t,phase,boxing)
  surface(p,id,t,phase)
  root.updateMatrixWorld(true)
 }
}
