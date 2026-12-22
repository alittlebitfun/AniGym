import * as T from 'three'
// Original Q_ chains in clockwise order, starting at centre front.
const roots=[193,200,209,219,227,237,248,257,268,279,288,299,309,317,327,336]
// Seated paths from waistband to hem, in centimetres relative to the pelvis.
// Fold the trim around the knees, and let the side panels fall past the seat.
const paths=[
 [[0,6.21,8.93],[0,5,13.33],[0,4.43,16.1],[0,2.75,23.7],[0,1.3,29.15],[0,-3.3,31.6],[0,-8.36,31.73]],
 [[4.98,7.25,8],[5.69,5.84,11.93],[6.05,4.89,13.89],[6.41,4.23,15.83],[6.77,3.9,20.1],[7.12,3.05,24.5],[7.6,1.2,29.6],[8.25,-3.18,31.55],[8.8,-6.72,31.5]],
 [[9.09,6.05,5.36],[9.72,5.13,7.28],[10.34,4.52,9.2],[10.96,3.87,11.11],[11.45,3,13.1],[11.96,1.95,15.6],[12.35,-2.1,18.3],[12.62,-8.94,23.5],[12.95,-9.4,25.5],[12.8,-11.65,27.8]],
 [[11.64,4.55,1.5],[12.4,3.61,3.31],[13.93,1.35,6.9],[14.69,-.3,8.67],[15.25,-2.4,10.75],[15.62,-4.9,13.15],[16,-8.1,15.55],[16.34,-11.7,17.62]]
]
// The Q, PF, FB and CF chains belong to the 331-joint Sketchfab GLB.
// Positions in the fitted paths are in the original character's +Z frame.
// The player uses -Z forward, Y up and metres. All motion is seekable.
const {sin,cos,atan2,max,min,PI}=Math
const smooth=T.MathUtils.smoothstep
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion()
const flip=Q().setFromAxisAngle(V(0,1,0),PI)
const slope=(a,b)=>atan2(b.z-a.z,a.y-b.y)
// Per-panel coefficients mirror across the centre seam. The two longest
// rear panels taper towards the centre so they stay together in a lunge.
const hemWeight=[0,.23,.78,1,.8,.5,0,0]
const spreadWidth=[0,21,23,22,22,18,13,5]
const seatedFlex=1.527

export function makeCloth(ctx){
 const {nodes,rest,pos,scale}=ctx,unit=scale/100
 const relative=i=>nodes[i].getWorldQuaternion(Q()).multiply(rest[i].q.clone().invert()).normalize()
 const original=i=>rest[i].p.clone().sub(rest[6].p).applyQuaternion(flip).multiplyScalar(1/unit)
 const panels=roots.slice(0,-1).map((start,r)=>{
  const side=r>7?-1:1,idx=min(r,15-r),count=roots[r+1]-start
  const restPoints=Array.from({length:count},(_,k)=>original(start+k))
  const folded=paths[idx]?.map(([x,y,z])=>V(x*side,y,z))
  const angles=restPoints.map((_,k)=>slope(restPoints[min(k,count-2)],restPoints[min(k+1,count-1)]))
  return {start,side,idx,count,restPoints,folded,angles,points:restPoints.map(v=>v.clone())}
 })
 const yAxis=V(0,1,0),euler=new T.Euler()
 const orientation=Q(),delta=Q(),pp=V(),pq=Q(),inv=Q(),point=V(),goal=Q(),move=V()
 // Walk each chain once. Cache the parent frame instead of recursively
 // updating the skeleton after moving each of the 257 links.
 function startChain(i){
  nodes[i].parent.getWorldPosition(pp)
  nodes[i].parent.getWorldQuaternion(pq).normalize()
 }
 function apply(i,x,q){
  const n=nodes[i]
  inv.copy(pq).invert()
  n.position.subVectors(x,pp).multiplyScalar(1/scale).applyQuaternion(inv)
  pq.copy(q).multiply(rest[i].q).normalize()
  n.quaternion.multiplyQuaternions(inv,pq).normalize()
  pp.copy(x)
 }
 function aboveGround(v,p,margin){
  if(v.y<margin)v.y=margin
  if(p.wall>0)v.z=min(v.z,p.wall+.028)
 }
 const leg=(i,s,local)=>{
  const a=pos(i),b=pos(i+1),c=pos(i+2)
  const thigh=b.clone().sub(a).normalize(),shin=c.sub(b).normalize()
  const straight=thigh.dot(shin)
  thigh.applyQuaternion(local)
  // As the leg opens to the side, its forward projection goes to zero.
  // Suppress the ambiguous sagittal angle instead of rolling the hem over.
  const angle=atan2(thigh.z,-thigh.y)*smooth(1-thigh.x*thigh.x,.025,.21)
  return {flex:T.MathUtils.clamp(angle,-1.5,2.36),
   spread:max(0,s*thigh.x-.042),extended:smooth(straight,.14,.987)}
 }
 // In the climber the knees reach the waistband. Its upper seam is
 // bound to the spine, beyond the reach of the skirt bones. Cache only
 // the affected cloth vertices and restore their exact bind coordinates
 // on release or when switching exercises in the middle of a tuck.
 let waist
 function foldWaist(left,right){
  if(!waist)waist=[337,353,357].map(i=>{
   const a=nodes[i].geometry.attributes.position,entries=[]
   for(let k=0;k<a.count;k++){
    const x=a.getX(k),y=a.getY(k),z=a.getZ(k)
    if(y<.666||y>.735||z<-.04||Math.abs(x)>.148)continue
    const w=(1-smooth(y,.68,.733))*smooth(z,-.036,.026)
    if(w>0)entries.push([k,x,y,z,w*smooth(x,-.049,.02),w*smooth(-x,-.049,.02)])
   }
   return {a,entries}
  })
  for(const {a,entries} of waist){
   for(const [k,x,y,z,l,r] of entries){
    const q=max(left*l,right*r)
    a.setXYZ(k,x,y+q*.052,z-q*.026)
   }
   if(entries.length){
    const first=entries[0][0],last=entries[entries.length-1][0]
    a.clearUpdateRanges()
    a.addUpdateRange(first*3,(last-first+1)*3)
    a.needsUpdate=true
   }
  }
 }
 let tucked=false
 function dress(p,phase,seated,id){
  const hip=pos(6),pelvis=relative(6),basis=pelvis.clone().multiply(flip),local=basis.clone().invert()
  const left=leg(183,1,local),right=leg(188,-1,local)
  if(id==='0630'||tucked){
   const l=id==='0630'?smooth(left.flex,1.695,2.37):0
   const r=id==='0630'?smooth(right.flex,1.695,2.37):0
   if(l||r||tucked)foldWaist(l,r)
   tucked=!!(l||r)
  }
  const front=max(left.flex,right.flex,0),lift=max(left.extended,right.extended)
  const split=left.extended-right.extended
  const up=V(0,1,0).applyQuaternion(pelvis)
  const mat=p.mat?1:0,sideDown=mat*smooth(Math.abs(up.x),.62,.97)
  const supine=mat*smooth(up.z,.44,.89)
  const squat=mat?.36*smooth(-up.z,.865,.99):max(0,-up.z)*smooth(up.y,.16,.62)
  const drop=smooth(max(left.spread,right.spread),.32,.78)
  const recline=max(supine,sideDown)
  const bridge=supine*smooth(-up.y,.1,.48)
  for(const panel of panels){
   const {start,side,idx,count,restPoints,folded,points,angles}=panel
   const active=side>0?left:right
   // The centre seam must clear the higher knee even in a one-leg pose.
   const flex=max(seated?seatedFlex:0,idx===0?front:active.flex)
   const extra=max(0,flex-seatedFlex),seatMix=smooth(flex,.035,seatedFlex)
   const spread=seated?0:active.spread
   const trailing=seated?0:max(0,-active.flex)
   const rise=idx===0?lift*1.35:idx===1?active.extended*7.45:idx===2?active.extended*2.65:0
   const wave=sin(phase*2-start*.01)
   const stretch=smooth(flex,.36,1.24),tension=smooth(flex,1.05,1.66)
   const lateral=smooth(spread,.39,.73)*smooth(flex,.29,1.21)
   const hem=hemWeight[idx]
   for(let k=0;k<count;k++){
    const f=k/(count-1),w=smooth(f,0,.92),edge=smooth(f,.53,.96)
    const v=points[k].copy(restPoints[k])
    if(folded){
     const target=move.copy(folded[k])
     target.y+=edge*rise
     target.z+=edge*.20*rise
     if(idx===0)target.x-=split*1.2*edge
     v.lerp(target,seatMix)
     // Follow a raised thigh before the long panels have reached the seated fit.
     const between=sin(PI*seatMix)*w
     v.z+=between*(idx<2?4:2)
     v.y+=between*1.7
     if(extra>0){
      const a=extra*smooth(f,-.15,.49)*(idx===3?.65:1.1)
      const y=v.y+2.8,z=v.z+1.27
      v.y=cos(a)*y+sin(a)*z-2.8
      v.z=cos(a)*z-sin(a)*y-1.27
     }
     v.y+=tension*(idx===3?.38:1.27)*smooth(f,-.15,.24)
     v.y+=extra*13*smooth(f,-.24,.16)*(1-smooth(f,.24,.59))
     if(idx>0)v.x+=side*extra*6*smooth(f,-.14,.1)*(1-w)
     if(idx===2||idx===3)v.x+=side*tension*.92*w
     if(id==='0630'){
      const thigh=smooth(flex,1.72,2.33)*(1-smooth(f,.03,.44))
      v.y+=thigh*4
      v.z-=thigh*2
     }
     if(idx<=1){
      v.y-=drop*w*(idx===0?6.2:3.8)*(1-stretch)
      v.z+=drop*w*(idx===0?1.9:3.8)
      v.y-=drop*stretch*w*(idx===0?5.4:1.7)
     }
     if(idx>0){
      v.y+=spread*spread*w*3
      v.z+=spread*seatMix*w*(idx===3?8:3)
      v.z+=lateral*w*(idx===2?1:idx===3?-6:0)
      v.y+=lateral*w*(idx===3?5:3)
     }
    }else{
     const swing=trailing*smooth(f,0,.83)*(idx>=6?.88:.56)
     const tucked=idx===4?.34*seatMix:idx===5?-.048*seatMix:0
     const foldBack=w*(squat*.85+(id==='0630'?.37:0)+supine*smooth(flex,.2,1.3)*.36)
     const a=swing-tucked+.016*f*wave-foldBack
     const y=v.y+2.8,z=v.z+1.27
     v.y=cos(a)*y-sin(a)*z-2.8
     v.z=cos(a)*z+sin(a)*y-1.27
     v.x+=side*lateral*smooth(f,0,.59)*(idx===4?6:idx===5?4:0)
     if(idx>4)v.y+=recline*smooth(f,.35,1)*10.5
    }
    v.x+=side*spread*w*spreadWidth[idx]
    // Leave room around the outer hip when lifting a bent leg sideways.
    if(lateral&&idx>=2&&idx<=5){
     const fan=lateral*(idx===2||idx===5?.55:1)
     v.y+=fan*(4.9-1.4*w)
     v.x+=side*fan*(3.5-2.6*w)
    }
    if(bridge&&idx<=3){
     // When the pelvis lifts into a bridge, settle the front onto the
     // thighs and let the hem follow the longer of the two strides.
     const lower=idx===0?max(0,-max(left.flex,right.flex)):trailing
     v.z-=bridge*edge*(4.9+lower*12)*(idx>=2?.38:1)
     v.y-=bridge*w*1.6
    }
    if(recline){
     const lower=recline*w
     v.y-=lower*(hem*7.9+(idx<2?9.3-3.9*stretch:0))*(1-smooth(flex,1.04,1.7)*.7)
     v.z+=lower*(hem*12*stretch+(idx<2?2.7+3.9*stretch:0))
     v.x+=side*lower*hem*1.9
     // Draw the long sides around the outside of the legs in a floor pose.
     const wrap=lower*smooth(flex,-.3,.68)
     if(idx<=2){
      v.y-=wrap*(idx===2?5.8:7.8*(1-smooth(flex,1.1,1.4)*active.extended))
      v.z+=wrap*(idx===2?1.2:2.1)
     }else if(idx<6){
      v.z+=wrap*(idx===3?1.8:idx===4?7.6:9.6)
      v.y-=wrap*(idx===3?5.6:idx===4?3:1.2)
     }
    }
   }
   startChain(start)
   for(let k=0;k<count;k++){
    const f=k/(count-1),a=points[max(0,k-1)],b=points[min(count-1,k+1)]
    const roll=side*smooth(f,.05,.85)*spread*.46
    const angle=T.MathUtils.euclideanModulo(angles[k]-slope(a,b)+PI,2*PI)-PI
    orientation.setFromEuler(euler.set(-angle,0,-roll,'YXZ'))
    delta.multiplyQuaternions(pelvis,orientation)
    point.copy(points[k]).multiplyScalar(unit).applyQuaternion(basis).add(hip)
    // Keep the hem underneath legs on the mat. The material projects
    // individual vertices back to the mat after skinning.
    aboveGround(point,p,p.mat?-.017:.014)
    apply(start+k,point,delta)
   }
  }
 }
 // [first joint, link count, side] for the three cape seams, the two
 // ponytail locks, cheek locks and the long lock in front of the shoulder.
 const chainData=[[133,18,0],[151,16,1],[167,16,-1],[55,19,0],[74,16,1],[26,6,1],[32,6,-1],[38,17,0]]
 const localOffsets=nodes.map(n=>n.position.clone().multiplyScalar(scale))
 const neutral=Q()
 return (p,idx,t,phase=0)=>{
  const seated=!!p.chair&&p.hip[1]<.7
  dress(p,phase,seated,idx)
  const chest=relative(8),head=relative(10),up=yAxis.clone().applyQuaternion(chest)
  const upright=smooth(up.y,.15,.84)
  const prone=p.mat?smooth(-up.z,.72,.99):0
  // On all fours the chest can pitch past vertical. Let the cape curve
  // back towards horizontal across the spine, even in the deepest arch.
  const arch=p.mat?smooth(-up.z,.48,.78)*max(0,-atan2(up.z,up.y)-PI/2):0
  const lean=atan2(up.z,max(.16,up.y))*upright
  const turn=euler.setFromQuaternion(chest,'YXZ').y
  const punch=idx==='8424'||idx==='3531',extend=idx==='8744'
  const swing=punch?.95:extend?.26:.54
  const beat=(punch?2:1)*phase
  const drift=punch?cos(phase)*.047:extend?sin(phase)*.018:0
  for(const [start,count,side] of chainData){
   startChain(start)
   for(let j=0;j<count;j++){
    const i=start+j,f=j/(count-1)
    const direction=goal.copy(start>=133?chest:head)
    let pitch=0,roll=0,yaw=0,margin=.028
    if(start>=133){
     const w=smooth(f,.04,.55),h=smooth(f,.26,1),bend=beat-1.35*f
     const wind=w*swing*(.026*sin(bend-.28)+.013*sin(2*bend))
     direction.slerp(neutral,w*.89*upright)
     pitch=(w*(.066+.53*max(0,lean)-.23*min(0,lean))-.114*h+wind)*upright-prone*w*.39-arch*smooth(f,.01,.41)*1.58-prone*h*.19
     roll=w*(drift*.56-.027*side-.04*side*h+.012*sin(phase-1.9*f))
     yaw=turn*.18*w*upright
     margin=.022+.012*f
    }else if(start===55||start===74){
     const w=smooth(f,.015,.42),end=smooth(f,.53,1),shift=phase-1.45*f
     const drag=punch?.102*cos(shift-.44):.024*sin(shift)
     const sway=swing*(.043*sin(beat-1.45*f-.65)+.029*sin(2*beat-1.45*f))
     direction.slerp(neutral,w*.86*upright)
     pitch=(w*(.19+.022*side+.08*lean-.84*min(0,lean)+sway)-.172*end)*upright-prone*w*.28-arch*smooth(f,.34,.76)*1.7
     roll=(w*(.142+.038*side+drag)+.056*end*sin(shift-.6))*upright
     yaw=w*(-.043*side+turn*.27)*upright
     margin=.054
    }else if(start===38){
     const guard=extend?0:idx==='8423'?1:.32+max(0,turn)*.94*upright
     const w=smooth(f,.13,.61),end=smooth(f,.31,.74)
     direction.slerp(chest,end*.55)
     pitch=w*(-.13-.155*guard+.024*sin(beat-f))+.095*(w-end)*guard
     roll=end*(.071+.125*guard+.024*sin(2*beat-f))
     yaw=end*(.236+.262*guard-.18*max(0,lean))
    }else{
     pitch=f*(.012*sin(2*beat-1.1*f)-.024*lean)
     roll=f*(.013*side+.016*sin(phase-.5*f))
    }
    direction.premultiply(orientation.setFromEuler(euler.set(-pitch,yaw,-roll,'YXZ')))
    point.copy(localOffsets[i]).applyQuaternion(pq).add(pp)
    aboveGround(point,p,margin)
    apply(i,point,direction)
   }
  }
 }
}
