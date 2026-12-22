import {sampleMotion,timelines} from '../../mini/keyframes.js'
// Positions are in the model's world coordinates. One period is one tap or
// one slide, even when alternating limbs.
const {sin,cos,PI}=Math
const pair=fn=>[fn(-1),fn(1)]
const ease=x=>.5-.5*cos(PI*Math.min(1,Math.max(0,x)))
// Roll the shoe around the rear of its outsole with the heel on the floor.
const heel=a=>.137*cos(a)+.078*sin(a)

function seated(id,t,state){
 const {u}=state
 const p={
  hip:[0,.59,0],chair:[0,.478,.055,0],rot:-.025,head:.018,
  feet:pair(s=>[s*.113,.137,-.345]),shoes:pair(s=>[0,-s*.035,0]),
  knees:pair(s=>[s*.114,.55,-.354]),
  wrists:pair(s=>[s*.116,.633,-.175]),elbows:pair(s=>[s*.213,.724,.087]),
  hands:pair(s=>[-s*.045,-.115,-1]),palms:pair(()=>[0,-1,0]),curl:.07,
  target:[0,.652,-.095],radius:.78,width:.59,pitch:.165,yaw:.6
 }
 if(id==='5063'||id==='9201'||id==='9202'||id==='9203'){
  p.target=[0,1.085,-.025]
  p.radius=.295;p.width=.318;p.pitch=.045
  p.yaw=id==='9203'?.16:id==='5063'?1.52:.82
  p.rot=0;p.head=0;p.closeup=true
  if(id==='5063')p.neckShift=-.018+.028*u
  else p.chest=.009*state.breath
 }else if(id==='5481'){
  p.chair[2]=.123
  p.yaw=1.04
  p.target[2]=-.16
  for(const [i,s] of [-1,1].entries()){
   const u=s===state.side?state.u:0,a=.59*u
   p.feet[i]=[s*.113,heel(a),-.345-.241*u]
   p.shoes[i]=a
   // The knee and resting palm descend slightly as the lower leg extends.
   p.wrists[i][1]-=.021*u*u
   p.hands[i][1]-=.13*u*u
  }
 }else if(id==='10462'){
  // Static stretch with a gentle hinge into the hold and a quiet breath.
  p.rot=-.115-.255*u-.007*sin(t*PI/3.6)
  p.head=.075
  p.chair[2]=.177
  p.feet[1]=[.113,heel(.958),-.617]
  p.shoes[1]=.958
  p.wrists=[[-.114,.632,-.174-.025*u],[.114,.559-.015*u,-.204-.029*u]]
  p.hands[1]=[0,-.47,-1]
  p.elbows=pair(s=>[s*.252,.726,.019])
  p.target[2]=-.143
  p.yaw=1.14
 }else if(id==='5128'){
  p.shoulders=pair(s=>[-s*.013*u,-.007*u,-.018+.057*u])
  p.wrists=pair(s=>[s*(.268-.005*u),.57-.006*u,-.099+.116*u])
  p.elbows=pair(s=>[s*.272,.742,.057+.104*u])
  p.hands=pair(s=>[-s*.04,-1,-.21])
  p.palms=pair(s=>[-s,0,0])
  p.curl=.18
  p.chest=.035*u
  p.head=.018-.035*u
  p.yaw=2.5
  p.pitch=.255
 }else if(id==='8617'){
  const a=state.forearm
  // Fix the elbows by the ribs and turn each forearm about the upper arm.
  p.elbows=pair(s=>[s*.166,.743,-.019])
  p.wrists=pair(s=>[s*(.166+.214*sin(a)),.743,-.019-.214*cos(a)])
  p.hands=pair(s=>[s*sin(a),0,-cos(a)])
  p.palms=pair(s=>[-s*cos(a),0,-sin(a)])
  p.curl=.88
  p.yaw=2.62
  p.pitch=.37
 }else if(id==='8652'){
  p.yaw=.33
  for(const [i,s] of [-1,1].entries()){
   const u=s===state.side?state.u:0,sweep=sin(PI*u)
   // Sweep in front of the chest, then place the fingers across the
   // opposite shoulder. The inactive hand stays flat on its own thigh.
   p.wrists[i]=[s*(.116-.155*u),.633+.281*u,-.175+.059*u-.118*sweep]
   p.elbows[i]=[s*(.213-.127*u),.724+.049*u,.087-.255*u-.103*sweep]
   p.hands[i]=[-s*(.045+.68*u),-.115+.481*u,-1+1.61*u-.62*sweep]
   p.palms[i]=[-s*.55*sweep,-1+.92*u,u]
  }
 }
 return p
}

function supported(id,state){
 const {u}=state
 // Hips over the supporting foot. Both palms remain on the same rail.
 const p={
  hip:[-.067,.942,.018],rot:-.04,head:.03,chair:[-.067,.51,-.39,0],
  feet:[[-.125,.137,.027],[.064,.137,.026]],shoes:[0,0],
  knees:[[-.133,.542,-.33],[.085,.543,-.34]],
  wrists:pair(s=>[-.067+s*.142,.987,-.151]),
  elbows:pair(s=>[-.067+s*.23,1.084,.13]),
  hands:pair(()=>[0,-.123,-1]),palms:pair(()=>[0,-1,0]),curl:.39,
  target:[0,.834,-.082],radius:1.001,width:.678,yaw:.86,pitch:.175
 }
 if(id==='0791'){
  const a=state.leg
  p.feet[1]=[.01+.767*sin(a),.902-.767*cos(a),.024]
  p.knees[1]=[.01+.353*sin(a),.902-.353*cos(a),-.31]
  p.shoes[1]=[.025*u,0,.48*u]
  p.yaw=2.67
 }else if(id==='0795'){
  const a=state.leg
  p.feet[1]=[.034,.137+.415*(1-cos(a)),.054+.415*sin(a)]
  p.knees[1]=[.034,.552,-.296]
  // Delay toe rotation until the whole shoe clears the floor.
  p.shoes[1]=-a*(.035+.866*ease(a/.68))
  p.yaw=1.91
 }else{
  p.feet[1]=[.121,.237,.03]
  p.knees[1]=[.089,.532,-.337]
  p.shoes[1]=[.332*state.sin,.296*state.cos,-.127*state.cos]
  p.yaw=2.4
  p.pitch=.233
 }
 return p
}

function row({u}){
 return {
  hip:[0,.101,0],rot:-.098+.098*u,head:.055*(1-u),mat:true,towel:true,
  shoulders:pair(s=>[-s*.009*u,0,.016*u-.008]),
  feet:pair(s=>[s*.087,heel(1.21),-.742]),shoes:[1.21,1.21],
  knees:pair(s=>[s*.101,.306,-.329]),
  wrists:pair(s=>[s*.145,.289+.032*u,-.401+.211*u]),
  elbows:pair(s=>[s*.229,.213,.072+.224*u]),
  hands:pair(s=>[-s*.12,-.25,-1]),palms:pair(s=>[-s,0,0]),curl:.95,
  target:[0,.409,-.354],yaw:2.19,pitch:.315,radius:.65,width:.688
 }
}

export function chair(id,t=0,d=0){
 const frame=()=>sampleMotion(id,t,d,'world')
 switch(timelines[id]?.family){
  case 'seated':return seated(id,t,frame())
  case 'supported':return supported(id,frame())
  case 'row':return row(frame())
  default:return null
 }
}

// Independent chart envelopes, in screen order. The front camera looks
// along +Z, so the character's right limb appears on the left of the screen.
export function beatChair(fists,lifts){
 const p=seated('5481',0,{side:0,u:0})
 p.yaw=fists?.08:.36
 p.pitch=.12
 p.target=[0,fists?.81:.67,-.12]
 p.radius=fists?.92:.79
 p.width=.57
 for(const [i,s] of [-1,1].entries()){
  const u=lifts[1-i]
  if(fists){
   const a=1.04+1.52*u
   const elbow=[s*(.109+.207*Math.sin(a)),.953-.207*Math.cos(a),-.044]
   p.elbows[i]=elbow
   p.wrists[i]=[elbow[0]+s*(.028+.037*u),elbow[1]+.204,elbow[2]-.048]
   p.hands[i]=[s*.15,1,-.17]
   p.palms[i]=[-s,0,.18]
   p.curl=1
  }else{
   const a=.49*u
   p.shoes[i]=a
   p.feet[i]=[s*.113,heel(a),-.345+.137*Math.sin(a)+.078*(1-Math.cos(a))]
  }
 }
 return p
}
