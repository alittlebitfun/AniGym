import {movement,movements} from './movements.js'
import {sampleMotion,timelines} from './keyframes.js'
// Unit rig. Image-space angles turn clockwise, bone lengths in SVG units.
// 0 = far side in profile. Projected thigh/forearm lengths shorten in frontal views.
const rad = Math.PI/180, sin = a => Math.sin(a*rad), cos = a => Math.cos(a*rad)
const add = (a,x,y) => [a[0]+x,a[1]+y]
const to = (a,d,angle) => add(a,d*cos(angle),d*sin(angle))
const bearingForHand=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/rad
const mix = (a,b,t) => [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const pair = fn => [fn(-1,0),fn(1,1)]
const clamp = x => Math.min(1,Math.max(0,x))
const ease = x => .5-.5*cos(180*clamp(x))
const cycle = (t,d) => .5-.5*cos(t*360/d)
// Solve both bones of a planted limb together. q selects the bend direction.
function joint(a,b,l1,l2,q=1){
  const x=b[0]-a[0], y=b[1]-a[1], d=Math.max(.1,Math.hypot(x,y))
  const k=(l1*l1-l2*l2+d*d)/(2*d), h=q*Math.sqrt(Math.max(0,l1*l1-k*k))
  return add(a,(x*k-y*h)/d,(y*k+x*h)/d)
}
function rig(hip,rot=0,side=0){
  const neck=to(hip,128,rot-90)
  const leg=pair(s=>to(hip,s*(side?8:25),rot)),sh=pair(s=>to(to(hip,118,rot-90),s*(side?10:46),rot))
  return {hip,neck,sh,leg,side,headAngle:rot,feet:side?[0,0]:[180,0],
    el:[],wr:[],kn:[],an:[]}
}
// The illustrator pulls the shoulder/hip sockets slightly in from the rig.
// Use the illustrated joint centres for planted hands and feet as well.
function socket(p,i,shoulder){
  const a=bearingForHand(p.neck,p.hip)-90
  return to((shoulder?p.sh:p.leg)[i],(i?-1:1)*(shoulder?(p.side?6:11.5):5),a)
}
function reach(p,i,a,b,upper=76,lower=68){
  p.el[i]=to(socket(p,i,true),upper,a)
  p.wr[i]=to(p.el[i],lower,b)
}
function plant(p,x,y=218){
  p.an=x.map(v=>[v,y])
  p.kn=p.an.map((a,i)=>joint(socket(p,i),a,110,108,-1))
}
function support(p,x,angle=-90){
  p.wr=x
  p.el=x.map((w,i)=>joint(socket(p,i,true),w,76,68))
  p.hand=[angle,angle]
  p.hands=['flat','flat']
}
function upright(t,side=false){
  const p=rig([0,1.2+cycle(t,4)],0,+side)
  plant(p,side?[-12,12]:[-43,43])
  for(const i of [0,1]){
    const s=i?1:-1
    if(!side)p.kn[i]=mix(socket(p,i),p.an[i],.51)
    reach(p,i,90-s*11,90-s*2)
  }
  return p
}
function seated(t,profile=false){
  const p=rig([0,0],0,+profile)
  if(profile)plant(p,[87,114],137)
  else{
    p.kn=[[-41,30],[41,30]]; p.an=[[-43,137],[43,137]]
  }
  p.sh=p.sh.map(a=>add(a,0,-1.4*cycle(t,4)))
  for(const i of [0,1])reach(p,i,i?77:103,i?93:87)
  return p
}
function walk(id,t){
  const brisk=id==='3004',march=id==='4420',state=sampleMotion(id,t)
  const p=rig([0,5+3.5*(1-2*state.u)],brisk?4:2,1)
  for(const i of [0,1]){
    const sign=i?-1:1,u=Math.max(0,sign*state.sin),s=sign*state.cos
    const lift=u*u
    p.feet[i]=march?lift*12:lift*(17+s*13)
    p.an[i]=[(i?6:-6)-s*(march?13:brisk?47:35),218-lift*(march?55:brisk?38:30)]
    p.kn[i]=joint(socket(p,i),p.an[i],110,108,-1)
    const angle=91-s*(brisk?38:march?30:26)
    reach(p,i,angle,angle-(brisk?68:march?53:18))
  }
  p.headAngle=0
  p.hands=['open','open'];p.handFace=['palm','back']
  return p
}
function wall(id,t){
  const {u,upper,lean,heel}=sampleMotion(id,t)
  if(id==='2941'){
    // Glide the forearms vertically, letting the shoulder move a little with the ribcage.
    const a=upper,p=rig([0,1],0,1)
    plant(p,[-12,10])
    p.sh=pair(s=>[74-76*cos(a)+s*10,-118-4*u])
    for(const i of [0,1])reach(p,i,a,-90)
    p.hand=[-90,-90]; p.hands=['flat','flat']
    return p
  }
  if(id==='0659'){
    const a=lean,p=rig(to([0,218],216,a-90),a,1)
    plant(p,[-7,7]);p.kn=p.leg.map((pt,i)=>mix(socket(p,i),p.an[i],.51))
    support(p,[[176,-106],[179,-106]])
    return p
  }
  if(id==='3120'){
    const tilt=heel
    // Rotate the heel about the planted toe box, lifting the pelvis with it.
    const x=49*(1-cos(tilt))+15*sin(tilt), y=218-49*sin(tilt)+15*(1-cos(tilt))
    const p=rig([x+2,y-216],2,1)
    plant(p,[x-15,x+15],y)
    p.feet=[tilt,tilt]
    support(p,[[119,-102],[124,-102]],-90)
    return p
  }
  const v=u,p=rig([10+12*v,12+5*v],10+3*v,1)
  plant(p,[-61,85]); p.kn[0]=mix(socket(p,0),p.an[0],.51)
  support(p,[[156,-91],[161,-91]],-90)
  return p
}
function standingChair(id,t){
  const state=sampleMotion(id,t)
  if(id==='0795'){
    const p=upright(t,true)
    p.kn[1]=to(socket(p,1),110,94)
    p.an[1]=to(p.kn[1],106,90+state.leg)
    p.feet[1]=state.leg
    support(p,[[75,-13],[91,-13]],0)
    return p
  }
  // Shift the body over the support leg before lifting the opposite foot.
  const p=rig([-31,2])
  p.an=[[-37,218],[8,218]];p.kn=[mix(socket(p,0),p.an[0],.51),[8,108]]
  reach(p,1,81,92)
  p.wr[0]=[-125,-10];p.el[0]=joint(socket(p,0,true),p.wr[0],73,61,-1)
  p.hand=[180,90];p.hands=['flat','open']
  if(id==='8188'){
    p.kn[1]=[10,102]
    p.an[1]=[26+4*state.cos,194+3*state.sin]
    p.feet[1]=24*state.sin
  }else{
    const a=state.leg
    p.kn[1]=to(socket(p,1),109,a);p.an[1]=to(p.kn[1],106,a);p.feet[1]=a-84
    p.wr[1]=add(p.hip,40,-23);p.el[1]=joint(socket(p,1,true),p.wr[1],74,60,-1);p.hand[1]=140
  }
  return p
}
function front(id,t){
  const p=upright(t)
  if(id==='3411'){
    const state=sampleMotion(id,t), x=17*state.sin
    p.hip=[x,6+3*state.cos];p.leg=pair(s=>add(p.hip,s*(25+3*state.cos),0))
    p.kn=p.leg.map((a,i)=>mix(socket(p,i),p.an[i],.51))
    p.wr=pair(s=>[x+s*41,-23+3*state.cos])
    p.el=pair((s,i)=>joint(socket(p,i,true),p.wr[i],73,59,-s))
    p.hand=[34,146]
  }
  if(id==='4395'){
    p.hands=['relax','relax']
    const state=sampleMotion(id,t)
    for(const i of [0,1]){
      const s=i?1:-1
      p.sh[i]=add(p.sh[i],5*s*state.sin,-7+8*state.cos)
      reach(p,i,90-s*(12-3*state.sin),90)
    }
  }
  if(id==='2922'){
    // Active wrist and resisting palm travel together.
    const {u:k,forearm:a}=sampleMotion(id,t)
    p.el[0]=[-45,-42];p.wr[0]=to(p.el[0],55,a)
    // Prevent a singularity when the resisting hand passes the shoulder.
    p.wr[1]=add(p.wr[0],21,-12+23*k)
    p.el[1]=[54+25*sin(180*k),-47-10*k]
    p.hands=['fist','open'];p.handFace=['palm','back']
    p.hand=[a,145+62*k]
  }
  return p
}
// Chair views give the arms a little depth. Keep the same projected
// lengths for free reaches and for the two-bone solve on the lap.
const chairUpper=72,chairLower=63
function lapHands(p,shared=false){
  const slopes=p.kn.map((k,i)=>bearingForHand(socket(p,i),k))
  p.hands=['flat','flat'];p.hand=[];p.handLength=[.88,.88]
  for(const i of [0,1]){
    // Separate the palms in profile. Anchor them around mid-thigh, away
    // from the knees, so opening the chest never stretches either forearm.
    const near=i===(p.pinkOnTop?0:1)
    const a=shared?Math.min(...slopes):slopes[i]
    const x=near?41:56
    p.wr[i]=[x,x*Math.tan(a*rad)-(near?15:25)]
    p.hand[i]=a+(near?-1:4)
    p.el[i]=joint(socket(p,i,true),p.wr[i],chairUpper,chairLower)
  }
  return p
}
function chair(id,t){
  const state=sampleMotion(id,t)
  if(id==='5063'||id==='9201'||id==='9202'||id==='9203'){
    const p=id==='9203'?seated(t):chair('5481',0)
    p.closeup=true
    if(id==='9203')p.hands=['relax','relax']
    if(id==='5063')p.headShift=6-9*state.u
    else p.sh.forEach(a=>a[1]-=state.u)
    return p
  }
  if(id==='10462'){
    const u=state.u,p=rig([0,0],7+14*u,1)
    plant(p,[83,171],137)
    p.feet[1]=-49
    return lapHands(p,true)
  }
  if(id==='5481'){
    const p=seated(t,true)
    const travel=state.side===1?[state.u,0]:[0,state.u]
    p.an[0][0]+=67*travel[0];p.an[1][0]+=40*travel[1]
    p.feet=travel.map(x=>-25*x)
    p.an.forEach((pt,i)=>{pt[1]=153-16*cos(p.feet[i])+12*sin(p.feet[i])})
    p.kn=p.an.map((w,i)=>joint(socket(p,i),w,110,108,-1))
    p.pinkOnTop=true
    return lapHands(p,true)
  }
  const p=seated(t)
  // In the front view the knees project forwards. The wrists and
  // fingertips foreshorten with the forearms as they settle on the lap.
  p.handLength=[1,1]
  for(const i of [0,1]){
    const s=i?1:-1
    if(id==='5128'){
      p.hands=['relax','relax']
      const u=state.u
      p.sh[i]=add(p.sh[i],-s*7*u,3*u)
      reach(p,i,90-s*(13+9*u),90+s*(14+6*u),chairUpper,46)
      p.handLength[i]=.69
    }else if(id==='8617'){
      p.el[i]=[s*54,-49]
      // Look slightly down at the lap during the turn. Collapsing the
      // projected forearm here would make the fist flip through the cuff.
      const a=state.forearm
      p.wr[i]=[s*(54+58*sin(a)),-49+30*cos(a)]
      p.hands=['fist','fist'];p.handFace=['palm','palm']
    }else{
      const u=s===state.side?state.u:0
      p.pinkOnTop=state.beat<0
      p.el[i]=[s*(49-28*u),-48-4*u]
      p.wr[i]=[s*(38-60*u-18*sin(180*u)),-5-95*u]
      p.handLength[i]=.78+.22*u
      p.hands=['open','open'];p.handFace=['back','back']
      if(!p.hand)p.hand=[]
      p.hand[i]=bearingForHand(p.el[i],p.wr[i])+s*(8-12*u)
    }
  }
  return p
}
function squat({u:k,lean}){
  const p=rig([-53*k,3+85*k],lean,1)
  plant(p,[-14,14])
  for(const i of [0,1])reach(p,i,79-72*k,57-70*k)
  p.headAngle=16*k;p.hands=['open','open'];p.handFace=['edge','edge']
  return p
}
function strength(id,t){
 const state=sampleMotion(id,t),{u,upper,forearm}=state
 if(id==='9107'||id==='9108'){
  const tap=id==='9107'
  const {side,reach:r,lift}=state
  const p=tap?rig([-side*11*r,4+14*r]):upright(t)
  for(const i of [0,1]){
   const s=i?1:-1
   if(tap){
    p.an[i]=[s*(24+(s===side?67*r:0)),218-(s===side?9*lift:0)]
    p.kn[i]=add(mix(socket(p,i),p.an[i],.51),s*4*r,0)
   }
   reach(p,i,90-s*upper,90-s*forearm)
  }
  p.hands=['open','open'];p.handFace=['palm','palm']
  return p
 }
 if(id==='9106'){
  const {spread,lift,dip}=state
  const p=rig([0,3+15*spread+12*dip-32*lift])
  p.an=pair(s=>[s*(21+70*spread),218-32*lift])
  p.kn=p.an.map((a,i)=>add(mix(socket(p,i),a,.51),(i?1:-1)*(3+5*dip),0))
  for(const i of [0,1]){
   const s=i?1:-1
   reach(p,i,90-s*upper,90-s*forearm)
  }
  p.hands=['open','open'];p.handFace=['palm','palm']
  return p
 }
 const row=id==='9102',load=id==='9103'
 const p=load?squat(state):row?rig([-36,31],43,1):upright(t)
 p.hands=['fist','fist']
 if(row){plant(p,[-16,15]);p.headAngle=35}
 if(load||row){
  p.handFace=['palm','back']
  for(const i of [0,1]){
   const s=i?1:-1
   reach(p,i,row?upper+s*6:90+s*6,row?forearm+s*5:88+s*6)
  }
  p.dumbbell=true
  return p
 }
 if(id==='9101'){
  p.handFace=['palm','palm']
  p.dumbbell=true
  // Orthographic front view. The transverse axis of the wrist stays
  // parallel to the bar as the forearm swings towards the camera.
  p.curl=cos(forearm)
  for(const i of [0,1]){
   const s=i?1:-1
   p.el[i]=[s*58,-44]
   p.wr[i]=[s*(58+6*p.curl), -44+67*p.curl]
  }
 }else{
  p.band=true
  const pull=id==='9104'
  for(const i of [0,1]){
   const s=i?1:-1
   p.el[i]=pull?[s*(47+50*u),-86-16*u]:[s*51,-44]
   p.wr[i]=pull?[s*(76+83*u),-96-2*u]:[s*(36+54*u),-57-2*u]
  }
 }
 return p
}
function fourPoint(id,t){
  const state=sampleMotion(id,t),isCat=id==='4580'
  const u=state.side===-1?state.u:0,v=state.side===1?state.u:0
  const p=rig([0,19],90,1)
  p.seated=true;p.instepDown=true
  p.sh=pair(s=>[118+s*6,3+s*6]);p.leg=pair(s=>[s*6,19+s*5])
  p.neck=[128,4];p.headAngle=86
  p.hand=[];p.hands=[]
  for(const i of [0,1]){
    const q=i?v:u,r=i?u:v
    p.kn[i]=to(socket(p,i),110,90+95*r)
    // At rest the toe box and laces sit on the mat at y=143.
    // Keep the same ankle orientation while the opposite leg extends.
    p.an[i]=to(p.kn[i],108,182.25-.25*r-6*sin(180*r)**2)
    p.feet[i]=156+13*r
    reach(p,i,93-99*q,87-91*q,72,65)
    // Unload the heel of the palm before letting the fingers sweep forward.
    const clearance=Math.asin(clamp((140-p.wr[i][1])/36))/rad
    p.hand[i]=Math.min(87-91*q,clearance);p.hands[i]='flat'
  }
  if(isCat){
    // One breath per cycle. Keep wrists and knees grounded throughout.
    const wave=2*state.u-1
    p.arch=10*wave-3
    p.headAngle=86-17*wave
    p.neck=[128,4-5*wave]
    p.hand=[0,0]
  }
  return p
}
function supine(id,t){
  const state=sampleMotion(id,t),rot=state.hip??-90
  const pad=['5062','3413','9977'].includes(id)
  // Lift the pelvis about the planted shoulders, stopping at thigh alignment.
  const p=rig(to([-128,6],128,rot+90),rot,1)
  p.headAngle=-90;p.arch=0
  if(pad)p.neck=[-128,-6]
  plant(p,id==='2471'?[88,106]:[107,123],17)
  p.el=[[-46,24],[-52,26]];p.wr=[[21,27],[15,30]]
  p.hand=[0,0];p.hands=['flat','flat']
  if(id==='5062'){
    const tuck=state.u
    p.headAngle=-88+6*tuck
    p.neck=[-128+4*tuck,-7.5+5*tuck]
  }
  if(id==='9977'){
    const breathing=state.u
    p.arch=5*breathing
    p.el=[[-81,-4],[-73,-6]]
    p.wr=[[-35,-24-5*breathing],[-42,-23-5*breathing]]
    p.hand=[-5,-11]
  }
  if(id==='3413'){
    const u=state.u
    for(const i of [0,1]){
      const a=9-(143+5*i)*u
      reach(p,i,a,a-6)
      p.hand[i]=a-6
    }
    p.hands=['open','open'];p.handFace=['palm','back']
  }
  if(id==='0276'){
    for(const i of [0,1]){
      const active=(i?-1:1)===state.side
      const q=active?state.u:0,r=active?0:state.u
      reach(p,i,-89-56*q,-91-56*q);p.hand[i]=-91-56*q
      p.kn[i]=to(socket(p,i),110,-90+74*r)
      p.an[i]=to(p.kn[i],108,3+5*r)
      p.feet[i]=-79+17*r
    }
    p.hands=['open','open'];p.handFace=['palm','back']
  }
  return p
}
// Side lying, seen from slightly above the front edge of the mat.
// The lower side is planted. Positive screen Y is toward the viewer.
function lateral(id,t){
  const open=id==='3414',{u,forearm}=sampleMotion(id,t)
  const p=rig([0,0],-90)
  p.lateral=true
  p.kn=[[85,66],[85,34]]
  p.an=[[166,33],[166,1]]
  p.frontShoeAngles=[-111,-111]
  p.headAngle=-90
  p.hands=['open','open']
  p.handFace=['palm','back']
  if(open){
    // Both palms meet at the front. As the chest rolls, the arm first
    // points toward the viewer, then sweeps up and away from the body.
    p.roll=ease(u)
    p.handLength=[1,1-.32*sin(180*u)**2]
    p.gaze=1.6*u-.6
    p.sh[1]=[-118-6*p.roll,-46+8*p.roll]
    p.headAngle-=4*p.roll
    p.el[0]=[-77,62];p.wr[0]=[-41,91]
    const a=56-160*u
    const span=142-47*sin(180*u)**2
    reach(p,1,a+2,a-2,span*.53,span*.47)
  }else{
    // The upper elbow stays against the ribs. Only the forearm turns.
    p.el[0]=[-91,76];p.wr[0]=[-46,94]
    p.el[1]=[-46,-32]
    // Project a circular path around the upper arm, foreshortening
    // both the forearm and hand when they point toward the viewer.
    const a=forearm
    const dx=23*cos(a)+4*sin(a),dy=47*cos(a)-62*sin(a)
    p.wr[1]=add(p.el[1],dx,dy)
    p.handLength=[1,.5+.5*Math.hypot(dx,dy)/62]
  }
  // As the upper arm comes toward the camera, roll from the back
  // through the little-finger edge to the palm, returning on the same arc.
  const turn=open?ease((u-.18)/.64):ease((u-.16)/.56)
  p.handRoll=[null,cos(180*turn)]
  p.handFace[1]=turn<.5?'back':'palm'
  p.hand=p.el.map((el,i)=>bearingForHand(el,p.wr[i]))
  return p
}
function sidePlank(id,t){
  const u=sampleMotion(id,t).u,a=-51-15*u
  const p=rig([-121+118*cos(90+a)+34.5*cos(a),5+118*sin(90+a)+34.5*sin(a)],a,0)
  p.el[0]=[-121,80];p.wr[0]=add(p.el[0],-68,0)
  p.wr[1]=to(to(p.hip,35,a),24,a-90);p.el[1]=joint(socket(p,1,true),p.wr[1],74,64,-1)
  p.headAngle=Math.min(a,-54)
  p.hand=[180,bearingForHand(p.el[1],p.wr[1])-9];p.hands=['flat','open']
  p.kn=[[95,73],[104,44]]
  // In the bent-knee side plank both toes face the viewer. Rotate the
  // front shoe artwork with the projected shins, keeping the soles stacked.
  p.an=[[135,67],[141,34]]
  p.frontShoeAngles=[-83,-80]
  return p
}
function prone(id,t){
  const u=sampleMotion(id,t).u,w=timelines[id].bent
  const p=rig([0,0])
  p.back=true
  p.sh=pair(s=>[s*(46-6*u),-118-3*u])
  for(const i of [0,1]){
    const s=i?1:-1
    p.kn[i]=[s*27,110];p.an[i]=[s*30,218]
    const a=w?36+6*u:7-6*u,b=w?-62-4*u:1-6*u
    reach(p,i,i?a:180-a,i?b:180-b,76-3*u,68-2*u)
  }
  if(!w)p.edgeSign=[1,-1] // Both thumbs up in the prone T.
  p.hands=['open','open'];p.handFace=w?['back','back']:['edge','edge']
  return p
}
function row(id,t){
  const u=sampleMotion(id,t).u,p=rig([0,8],5-5*u,1)
  p.seated=true
  plant(p,[200,210],19);p.feet=[-68,-70]
  p.sh=pair(s=>[14-19*u+s*7,-109])
  p.wr=pair(s=>[117-44*u+s*5,-46-16*u])
  p.el=p.wr.map((w,i)=>joint(socket(p,i,true),w,76,68,1))
  p.hands=['fist','fist']
  return p
}
export function pose(exId,t=0){
  const id=String(exId).padStart(4,'0')
  switch(timelines[id]?.family){
    case 'extraBody':return extendedPose(id,t)
    case 'extraFloor':return extraFloorPose(id,t)
    case 'strength':return strength(id,t)
    case 'walk':return walk(id,t)
    case 'wall':return wall(id,t)
    case 'supported':return standingChair(id,t)
    case 'seated':return {...chair(id,t),seated:true}
    case 'squat':return squat(sampleMotion(id,t))
    case 'birdDog':case 'cat':return fourPoint(id,t)
    case 'breath':case 'tuck':case 'deadBug':case 'arc':case 'bridge':return supine(id,t)
    case 'openBook':case 'rotation':return lateral(id,t)
    case 'plank':return sidePlank(id,t)
    case 'prone':return prone(id,t)
    case 'row':return row(id,t)
    case 'circle':case 'curl':return front(id,t)
    default:return upright(t)
  }
}
const windows={
  '9101':[-144,-260,288,520],'9102':[-182,-240,370,500],'9103':[-165,-258,360,518],
  '9104':[-208,-258,416,518],'9105':[-153,-258,306,518],'9107':[-245,-279,490,544],'9108':[-192,-328,384,604],'9106':[-246,-304,492,568],
  '2258':[-138,-254,310,510],'3004':[-141,-257,345,513],'4420':[-135,-257,333,513],
  '3411':[-138,-256,276,515],'0791':[-231,-256,399,519],'0795':[-152,-257,376,517],
  '8188':[-230,-257,341,518],'0659':[-99,-262,331,522],'1377':[-104,-260,333,520],
  '3120':[-129,-278,319,537],'2941':[-126,-293,285,554],
  '5063':[-112,-255,224,193],'9201':[-93,-255,224,193],
  '9202':[-93,-255,224,193],'9203':[-112,-255,224,193],
  '10462':[-148,-271,375,450],'5481':[-148,-255,391,434],
  '8617':[-178,-255,356,434],'5128':[-129,-255,258,434],'8652':[-129,-255,258,434],
  '1197':[-152,-256,360,517],'1241':[-294,-106,622,292],'4580':[-178,-120,460,306],
  '3848':[-123,-254,375,329],'0276':[-324,-197,607,266],
  '3413':[-304,-201,541,270],'3414':[-275,-248,525,403],
  '6754':[-275,-145,525,300],'9977':[-270,-121,498,190],
  '5062':[-270,-139,498,208],'2471':[-267,-126,493,195],
  '0133':[-271,-199,505,319],'3225':[-241,-260,482,529],'5042':[-175,-260,350,529]
}
for(const {id,category} of movements.filter(m=>m.extended)){
 windows[id]=category==='坐姿'?(has('8431 8311 8633 8616',id)?[-218,-328,436,509]:[-153,-320,434,510]):
 category==='地面'?(id==='4702'?[-272,-109,609,195]:has('5822 5048',id)?[-223,-305,446,580]:has('0274 6002 1163 2474 3561',id)?[-265,-248,527,311]:[-268,-137,555,316]):
 id==='2737'?windows['0795']:has('3905 4410 0334 0383 0907',id)?[-245,-264,490,534]:
 has('0426 5066',id)?[-188,-348,413,614]:[-176,-268,397,538]
}
export function bounds(exId){
  return (windows[String(exId).padStart(4,'0')]||[-135,-257,270,517]).join(' ')
}
const plum='#4d416f', lilac='#aaa0e8', edge='#8178b8'
function rect(x,y,w,h,r,c,stroke='none'){
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="2.6"/>'
}
function shadow(x,y,w){
  return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="8" fill="#7659a3" opacity=".14"/>'
}
function chairArt(x,y,wide=true){
  return '<g transform="translate('+x+' '+y+')" stroke-linecap="round">'+
    '<path d="M-48 116L-42 0L-45 -109M48 116L42 0" stroke="'+plum+'" stroke-width="9" fill="none"/>'+
    (wide?'<path d="M42 0L45 -109" stroke="'+plum+'" stroke-width="9"/>':'')+
    rect(-58,-132,wide?116:31,70,13,lilac,plum)+
    rect(-51,-125,wide?102:15,9,4,'#dcd5ff')+
    rect(-61,-6,122,22,8,lilac,plum)+rect(-55,-3,110,6,3,'#dad4ff')+
    rect(-58,112,20,8,4,plum)+rect(38,112,20,8,4,plum)+'</g>'
}
function towel(p,i){
  const start=add(p.wr[i],4,0),end=add(p.an[i],20,-8)
  const d='M'+add(start,-9,21)+'L'+start+'L'+end+'l-4 25'
  return '<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+d+'" stroke="'+plum+'" stroke-width="12"/><path d="'+d+'" stroke="#6be2d1" stroke-width="7"/></g>'
}
const wallX={'2941':84,'0659':186,'3120':131,'1377':168}
export function props(exId,t=0,p=pose(exId,t)){
  const id=String(exId).padStart(4,'0')
  const [x,y,w]=bounds(id).split(' ').map(Number)
  if(timelines[id]?.family==='extraBody'){
    if(id==='2737')return props('0795',t,p)
    if(id==='7557')return shadow(46,237,140)+rect(-52,-218,19,456,6,'#c3baf2',edge)
    if(p.seated)return props(p.side?'5481':'5128',t,p)
    return shadow(0,236,144)
  }
  if(p.matY)return rect(x+9,p.matY-3,w-18,16,7,lilac,edge)+rect(x+14,p.matY-3,w-28,6,3,'#dbd5ff')
  const wall=wallX[id]
  if(wall){
    const top=id==='2941'?-274:-228
    return shadow(wall-96,236,106)+rect(wall,top,20,237-top,8,'#c3baf2',edge)+rect(wall+5,top+7,7,219-top,3,'#e7e0fe')+rect(wall-4,221,28,17,4,edge)
  }
  if(id==='0791'||id==='8188')return shadow(-146,238,77)+shadow(0,238,94)+chairArt(-146,118)
  if(id==='0795')return shadow(115,238,78)+shadow(-4,238,68)+chairArt(127,118,false)
  if(id==='10462'||id==='5481')return shadow(34,156,175)+chairArt(-22,36,false)
  if(id==='5128'||id==='8617'||id==='8652')return shadow(0,156,109)+chairArt(0,36)
  if(id==='5042'||id==='3225'||p.topMat){
    const height=sampleMotion(id,t).u
    const shade=p.sh.map((a,i)=>'<path d="M'+a+'L'+p.el[i]+'L'+p.wr[i]+'" transform="translate(0 '+(3+height*15)+')" fill="none" stroke="#493f73" stroke-width="23" stroke-linecap="round" stroke-linejoin="round" opacity=".17"/>').join('')
    return rect(-83,-237,166,487,21,'#aea5e5',edge)+rect(-79,-235,158,480,19,'#cec6f8')+shade
  }
  if(p.lateral){
    // The mat has a visible upper surface so the front arm can rest on it.
    return shadow(-14,137,234)+
      '<path d="M-266 -47 Q-268 -60 -254 -60 H175 Q187 -60 191 -47 L231 117 Q236 137 219 137 H-201 Q-217 137 -220 124Z" fill="#aba0df" stroke="#867abb" stroke-width="2"/>'+
      '<path d="M-265 -49 Q-267 -59 -253 -59 H175 Q186 -59 189 -47 L230 116 Q232 126 218 126 H-202 Q-215 126 -218 116Z" fill="#dcd7fa"/>'+
      shadow(-64,39,86)+shadow(85,78,28)+shadow(178,46,28)+
      '<path d="M-117 45L'+p.el[0]+'L'+p.wr[0]+'" fill="none" stroke="#695994" stroke-opacity=".14" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" transform="translate(2 6)"/>'+
      rect(-239,-16,110,69,16,'#e6e0f6','#a99ed6')+rect(-239,-24,110,67,16,'#fffcff','#afa5dd')
  }
  if(p.side&&Math.abs(p.headAngle)>44||id==='0133'||id==='3848'){
    const floor=id==='0133'?89:id==='1241'||id==='4580'?147:39
    const pillow=['5062','3413','9977'].includes(id)
    return shadow(x+w/2,floor+10,w/2-10)+rect(x+12,floor-3,w-24,15,7,lilac,edge)+
      rect(x+16,floor-4,w-32,6,3,'#dbd5ff')+
      (pillow?rect(-239,21,116,20,10,'#fdf8ff','#afa5dd'):'')+
      (id==='3848'?towel(p,0):'')
  }
  return shadow(0,236,Math.min(105,w*.4))
}
export function overlay(exId,t=0,p=pose(exId,t)){
  return String(exId)==='3848'?towel(p,1):''
}

// Additional catalogue movements. Profile poses use the near arm/leg last.
function has(ids,id){return ids.split(' ').includes(id)}
function extendedPose(id,t){
 const m=movement(id),f=sampleMotion(id,t),{u,side,upper:a,forearm:b}=f
 const seatedMove=m.category==='坐姿',front=has('8431 8311 8633 8616 4361 3905 1064 2972 0961 4410 4366 0406 0334 0426 0907 0383',id)
 const lean=({'8311':-17*u,'11095':-6+17*u,'8433':30*u,'8423':-11*u,
  '5555':48*u,'1459':48*u,'4618':38*(1-u),'0333':43,'3899':43,'4366':12*u})[id]||0
 const hinge=has('5555 1459 4618 0333 3899',id)
 const bend=hinge?(id==='4618'?1-u:lean/48):0
 const split=id==='0781'||id==='0336',step=id==='0781'?1:f.stride,depth=f.depth??u
 let p=rig(hinge?[-36*bend,3+(id==='4618'?51:27)*bend]:[0,seatedMove?0:3],lean,+!front)
 if(seatedMove){
  p.seated=true
  if(front){p.kn=[[-41,30],[41,30]];p.an=[[-43,137],[43,137]]}
  else plant(p,[87,114],137)
  if(id==='11095'){p.arch=(2*u-1)*9;p.headAngle=lean+24*u-8;p.neck[1]+=10*u}
 }else if(split){
  p=rig([0,4+14*step+47*depth],7*depth,1)
  p.an=[[-12-56*step,218-22*step],[12+65*step,218-12*sin(step*180)]]
  p.feet=[34*step,0];p.kn=p.an.map((w,i)=>joint(socket(p,i),w,110,108,-1))
 }else if(id==='7557'){
  p=rig([0,86],0,1);plant(p,[97,119])
 }else if(id==='5066'){
  p=rig([-43*f.squat,4+74*f.squat],30*f.squat,1);plant(p,[-16,16])
 }else if(has('1064 2972 4410',id)){
  const wide=id==='1064',warrior=id==='4410',s=warrior?1:side
  p=rig([wide?0:s*53*u,(wide?13:26)+(wide?68:27)*u])
  const w=wide?84:122
  p.an=pair(k=>[k*w,218])
  p.kn=pair((k,i)=>add(mix(socket(p,i),p.an[i],.5),k*(wide||s===k?34*u:0),0))
  if(warrior)p.feet=[180,0]
 }else if(front||id==='0417'){
  const h=id==='0417'?22*u:0
  if(h)p=rig([0,3-h],0,1)
  p.an=pair(s=>[s*(front?39:13),218-h]);p.kn=p.an.map((an,i)=>mix(socket(p,i),an,.51))
  if(h)p.feet=[32*u,32*u]
 }else plant(p,[-13,13])
 if(id==='2737'){
  p=standingChair('0795',0)
  p.kn[1]=to(socket(p,1),109,91+24*u);p.an[1]=to(p.kn[1],107,94+24*u);p.feet[1]=24*u
  return p
 }
 if(id==='0961'){p.an[1]=[39-44*u,218-84*u];p.kn[1]=[21+64*u,110-40*u];p.feet[1]=36*u}
 if(id==='4366'){p.kn[1]=[32+88*u,110-96*u];p.an[1]=add(p.kn[1],6,108)}
 if(id==='0383'){
  // Foreshortened rear view above the hinge, with the shoulder blades exposed.
  p.back=true;p.neck[1]=-94;p.sh=pair(s=>[46*s,-85]);p.headAngle=0
  p.hip[1]+=15
  p.kn=pair(s=>[s*54,111])
 }
 if(id==='4361'||id==='0406')p.sh.forEach(v=>v[1]-=13*u)
 if(m.equipment==='哑铃')p.dumbbell=true
 if(m.equipment==='弹力带'){p.band=true;p.footBand=true}
 if(p.dumbbell||p.band||has('3531 8424 8633 8618',id))p.hands=['fist','fist']
 if(!front)p.handFace=['palm','back']
 if(has('8744 11650 11095 8433',id)){
  if(id==='8744')for(const i of [0,1]){
   const r=(i?1:-1)===side?u:0
   p.an[i]=to(p.kn[i],107,90-79*r);p.feet[i]=-72*r
  }
  if(id==='11650'){p.an[1][1]-=20*u;p.kn[1][1]-=18*u;p.feet[1]=30*u}
  return lapHands(p)
 }
 const upper=seatedMove?chairUpper:76,lower=seatedMove?chairLower:68
 for(const i of [0,1]){
  const s=i?1:-1,r=s===side?u:0
  const spread=(a,b,l=upper,h=lower)=>reach(p,i,90-s*a,90-s*b,l,h)
  const forward=(a,b)=>reach(p,i,90-a+4*s,90-b+4*s,upper,lower)
  if(id==='5537'){
   p.kn[i]=to(socket(p,i),109,90-77*r);p.an[i]=to(p.kn[i],107,90+13*r);p.feet[i]=12*r
  }
  if(id==='7557'){
   p.wr[i]=add(p.kn[i],-40,-22);p.el[i]=joint(socket(p,i,true),p.wr[i],76,68,1)
   p.hands=['flat','flat'];p.hand=[7,7]
  }else if(id==='8311')i?spread(154+17*u,188+18*u):spread(18,-12,chairUpper,48)
  else if(id==='8618')forward(3+81*u,136-42*u)
  else if(id==='8423')forward(84-lean,91-lean)
  else if(id==='8616'){p.el[i]=[s*(102-82*u),-99];p.wr[i]=add(p.el[i],s*4,-62)}
  else if(id==='8424'||id==='3531'){forward(26+59*r,162-69*r);p.pinkOnTop=side===-1}
  else if(id==='3905')spread(90+9*f.sin,90+10*f.sin,74-4*f.cos,67-4*f.cos)
  else if(has('1064 2972 0961',id)){p.el[i]=add(p.sh[i],s*24,57);p.wr[i]=add(p.hip,s*8,-90);p.hand=[-90,-90]}
  else if(id==='4410')spread(90,90)
  else if(id==='4366'){p.el[i]=add(p.sh[i],s*60,i?9+31*u:8);p.wr[i]=add(p.neck,s*49,-26)}
  else if(id==='5537')forward(24,78)
  else if(id==='5555'||id==='0781')forward(14-lean,144-lean)
  else if(id==='0383')spread(17+64*u,9+61*u,67,63)
  else if(id==='5066')forward(54+104*f.press,161+16*f.press)
  else if(id==='8654')forward(a,360-b)
  else if(a!==undefined)front?spread(a,b):forward(a,b)
  else if(front)spread(13,5)
  else forward(4,7)
 }
 return p
}

function extraFloorPose(id,t){
 const {u,side}=sampleMotion(id,t)
 if(id==='4702'){
  const p=rig([0,8],90,1)
  p.headAngle=89;p.matY=46
  for(const i of [0,1]){
   const lift=((i?1:-1)===side?u:0),leg=u-lift
   reach(p,i,7-18*lift,5-17*lift)
   p.kn[i]=to(socket(p,i),109,178+10*leg)
   p.an[i]=to(p.kn[i],107,178+15*leg)
   p.feet[i]=151+17*leg
  }
  return p
 }
 if(has('5822 5048',id)){
  const p=prone('3225',0);p.topMat=true
  for(const i of [0,1]){
   const s=i?1:-1,k=id==='5048'?u:1,active=u
   const a=36-91*k-6*active,b=-62-3*k
   reach(p,i,i?a:180-a,i?b:180-b,75-4*active,67-4*active)

  }
  return p
 }
 if(has('0274 6002 1163 2474 3561',id)){
  const bridge=id==='2474'||id==='3561',rot=bridge?-90-21*(id==='2474'?u:1):-90
  const p=rig(to([-128,6],128,rot+90),rot,1)
  p.headAngle=-90;p.arch=0
  plant(p,bridge?[88,106]:[107,123],17)
  p.el=[[-46,24],[-52,26]];p.wr=[[21,27],[15,30]];p.hand=[0,0];p.hands=['flat','flat']
  if(id==='0274'){
   p.neck[1]-=40*u;p.neck[0]+=10*u;p.headAngle+=30*u
   p.sh.forEach(a=>{a[1]-=35*u;a[0]+=7*u})
  }
  for(const i of [0,1]){
   const r=(i?1:-1)===side?u:0
   if(id==='0274'){reach(p,i,-6-13*u,-9-11*u);p.hand[i]=-9-11*u}
   if(id==='6002'){p.kn[i]=to(socket(p,i),110,-90+43*r);p.an[i]=to(p.kn[i],108,43*r);p.feet[i]=-60+40*r}
   if(id==='1163'||id==='2474'&&i){
    const a=id==='2474'?-13-14*u:-22-61*u
    p.kn[i]=to(socket(p,i),110,a);p.an[i]=to(p.kn[i],107,a+4);p.feet[i]=a-78
   }
   if(id==='3561'){p.kn[i][0]-=31*r;p.kn[i][1]-=17*r;p.an[i]=add(p.an[i],-23*r,-49*r);p.feet[i]=12*r}
  }
  return p
 }
 const knees=id==='1182',press=knees||id==='0662',high=press||id==='5159'||id==='0630'
 const rise=high?137-(press?79*u:0):74
 const ang=Math.asin((rise-(knees?15:39))/(knees?228:336))/rad
 const p=rig([-8,143-rise+118*sin(ang)],90-ang,1)
 p.headAngle=87-ang;p.matY=147
 for(const i of [0,1]){
  const r=(i?1:-1)===side?u:0,s=i?1:-1
  p.kn[i]=to(socket(p,i),110,180-ang)
  p.an[i]=to(p.kn[i],108,180-ang);p.feet[i]=79
  if(knees){p.kn[i][1]=132;p.an[i]=to(p.kn[i],108,204);p.feet[i]=118}
  if(id==='3501'){p.kn[i][1]-=23*r;p.an[i][1]-=46*r;p.feet[i]+=35*r}
  if(id==='9999'){p.kn[i][1]+=24*u;p.an[i][0]+=6*u}
  if(id==='0630'){p.kn[i]=mix(p.kn[i],[57,118],r);p.an[i]=mix(p.an[i],[-49,97],r)}
  if(high){p.wr[i]=[104+s*12,140];p.el[i]=joint(socket(p,i,true),p.wr[i],75,68,1)}
  else{p.el[i]=[105+s*9,134];p.wr[i]=[170+s*9,138]}
 }
 p.hand=[0,0];p.hands=['flat','flat']
 return p
}
