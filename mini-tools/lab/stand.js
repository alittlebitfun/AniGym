import {movement} from '../../mini/movements.js'
import {chair} from './chair.js'
import {sampleMotion,timelines} from '../../mini/keyframes.js'
// Coordinates in metres. The coach faces -Z. Each side is s = -1 (L), +1 (R).
const {sin,cos,sqrt}=Math
const pair=f=>[f(-1),f(1)]
const add=(a,b,k=1)=>a.map((x,i)=>x+k*b[i])
const pitch=([x,y,z],a)=>[x,y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)]
const turn=([x,y,z],a)=>[x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a)]
const shoulder=(p,s)=>add(p.hip,pitch([s*.1086,.3634,.0117],p.rot||0))
const floor=(half=.1,z=.022)=>pair(s=>[s*half,.137,z])
const out=(a=.08)=>pair(s=>[0,-s*a,0])
const pole=(width=.11)=>pair(s=>[s*width,.52,-.65])

// Construct free arms as two segments; solving back to the given elbow pole
// keeps each elbow stable even when the wrist swings through the body plane.
function arm(origin,s,upper,fore,spread=.19,reach=.04){
 const dir=(angle,x)=>[s*x,-sqrt(1-x*x)*cos(angle),-sqrt(1-x*x)*sin(angle)]
 const elbow=add(origin,dir(upper,spread),.219)
 return [elbow,add(elbow,dir(fore,reach),.214)]
}
function swing(p,f){
 const arms=pair(f)
 p.elbows=arms.map(a=>a[0])
 p.wrists=arms.map(a=>a[1])
 return p
}

function walk(id,{sin:side,cos:stride}){
 const fast=id==='3004',march=id==='4420'
 // A period counts one footfall, so both feet repeat after two periods.
 const span=march?.016:fast?.165:.126
 const swingPhase=march?-side:stride
 const twist=(march?.05:fast?.12:.092)*swingPhase
 const lean=fast?-.072:-.035
 const height=march?.934-.009*stride**2:.939-(fast?.022:.015)*stride**2
 const p={
  hip:[-(march?.048:.033)*side,height,.016],rot:[lean,-twist,0],
  chest:[0,2*twist,0],head:[-lean,-twist,0],
  knees:pole(.088),yaw:march?.9:1.05,curl:fast?.58:.27
 }
 const lift=s=>Math.max(0,s*side)**2
 p.feet=pair(s=>[s*(march?.085:.072),.137+(march?.196:fast?.097:.076)*lift(s),
  .021+s*stride*span-(march?.076:0)*lift(s)])
 p.shoes=pair(s=>[-lift(s)*(march?.20:.31+.23*s*stride),-s*.046,0])
 return swing(p,s=>{
  // Shoulder girdle counter-rotates above the pelvis.
  const low=turn([0,.167,-.024],-twist)
  const high=turn([s*.1086,.1964,.0357],twist)
  const origin=add(p.hip,pitch(add(low,high),lean))
  const arc=(fast?.59:march?.48:.395)*s*swingPhase
  return arm(origin,s,arc-(fast?.156:.034),arc+(fast?1.05:march?.84:.34),.21,fast?-.095:-.032)
 })
}

function circles(id,{sin:sine,cos:cosine}){
 const p={hip:[0,.94,.014],feet:floor(),shoes:out(),knees:pole(),curl:.2}
 if(id==='4395'){
  // Clavicles rise, retract then depress. The head never follows the roll.
  const delta=[0,.023*(1-cosine),.038*(-sine)]
  p.shoulders=pair(s=>[.005*s*sine,delta[1],delta[2]])
  p.yaw=2.46
  return swing(p,s=>arm(add(shoulder(p,s),p.shoulders[s<0?0:1]),s,-.083,.198,.24,.031))
 }
 const x=.063*sine,z=.056*cosine
 p.hip=[x,.93-.003*sine**2,.014+z]
 // Tilt towards the centre above the hips to keep the shoulders steady.
 p.rot=[-z*2.14,0,x*2.17]
 p.head=[z*2.14,0,-x*2.17]
 p.feet=floor(.146)
 p.knees=pole(.159)
 p.wrists=pair(s=>add(p.hip,[s*.147,.088,-.026]))
 p.elbows=pair(s=>[x*.6+s*.47,1.105,z*.5+.115])
 p.hands=pair(s=>[-s*.31,-.68,-.68])
 p.palms=pair(s=>[-s,.05,.49])
 p.curl=.26
 p.yaw=.48
 p.pitch=.24
 return p
}

function squat({u,lean}){
 const p={
  hip:[0,.934-.282*u,.028+.207*u],rot:lean,head:.31*u,
  feet:floor(.159),knees:pole(.265),shoes:out(.228),curl:.15,yaw:.96
 }
 return swing(p,s=>arm(shoulder(p,s),s,.144+1.26*u,.363+1.25*u,.175,-.068))
}

function curl({forearm:a}){
 const p={hip:[0,.94,.014],feet:floor(),shoes:out(),knees:pole(),yaw:-1.02}
 const [elbow,wrist]=arm(shoulder(p,-1),-1,.18,a,.184,-.28)
 const normal=[0,sin(a),-cos(a)]
 // The free hand tracks a point just below the working wrist. Its palm
 // opposes the tangent of the curl without pushing through the forearm.
 const contact=add(elbow,wrist.map((v,i)=>v-elbow[i]),.86)
 p.wrists=[wrist,add(add(contact,normal,.047),[.081,0,0])]
 p.elbows=[elbow,[.35,1.045,.006]]
 p.hands=[[.28,-.96*cos(a),-.96*sin(a)],[-1,0,0]]
 p.palms=[normal,normal.map(x=>-x)]
 p.curl=[.91,.17]
 return p
}

function wall(id,{u,upper,lean,heel}){
 const p={hip:[0,.94,.01],feet:floor(),knees:pole(),yaw:1.94,
  hands:pair(()=>[0,1,0]),palms:pair(()=>[0,0,-1]),curl:.01}
 let height=1.275,width=.143
 if(id==='2941'){
  // Solve the upper arm as an arc while the entire forearm stays vertical.
  const a=upper
  p.wall=-.219
  const z=p.wall+.025
  const depth=sqrt(.219**2-.028**2)
  const delta=z+depth*cos(a)-shoulder(p,1)[2]
  p.shoulders=pair(()=>[0,.014*u,delta])
  const y=shoulder(p,1)[1]+.014*u+depth*sin(a)
  p.elbows=pair(s=>[s*.1366,y,z])
  p.wrists=pair(s=>[s*.1366,y+.214,z])
  p.target=[0,.91,0]
  p.radius=1.08
  return p
 }
 if(id==='0659'){
  // Rotate from the ankles, keeping hips, chest and neck aligned.
  p.hip=[0,.137+.8057*cos(lean),.018-.8057*sin(lean)]
  p.rot=-lean
  p.wall=-.57
  width=.17
  p.target=[0,.84,-.19]
 }else if(id==='3120'){
  // A short hold at the top, then lower at the same controlled speed.
  const a=heel
  // Toe box in shoe space (0,-.135,-.158) is the fixed pivot.
  const dz=-.158*(1-cos(a))-.135*sin(a)
  const dy=.158*sin(a)-.135*(1-cos(a))
  p.feet=pair(s=>[s*.091,.137+dy,.022+dz])
  p.shoes=[-a,-a]
  p.hip=[0,.94+dy,.01+dz]
  p.rot=-.045
  p.wall=-.418
  p.yaw=1.96
 }else{
  // Static calf stretch: straight left leg behind, right knee soft.
  p.feet=pair(s=>[s*.102,.137,s<0?.35:-.17])
  p.hip=[0,.868,.012]
  p.rot=-.198
  p.head=.075
  p.wall=-.495
  height=1.17
  p.yaw=-1.90
 }
 p.wrists=pair(s=>[s*width,height,p.wall+.023])
 p.elbows=pair(s=>[s*.365,height-.36,-.154])
 return p
}

function strength(id,state){
 const {u,upper,forearm}=state
 const p={hip:[0,.936,.012],feet:floor(),knees:pole(),shoes:out(),yaw:.57,curl:.97}
 if(id==='9107'||id==='9108'){
  const tap=id==='9107'
  p.yaw=tap?.13:2.84;p.width=.82;p.radius=1.1;p.target=[0,.97,0]
  p.curl=.06;p.palms=pair(()=>[0,0,-1])
  const {side,reach:r,lift}=state
  if(tap){
   p.hip=[-side*.04*r,.928-.041*r,.012]
   p.feet=pair(s=>[s*(.086+(s===side?.204*r:0)),.137+(s===side?.03*lift:0),.022])
   p.knees=pair(s=>[s*(.105+(s===side?.15*r:0)),.5,-.6])
  }
  const a=upper,b=forearm
  return swing(p,s=>{
   const elbow=add(shoulder(p,s),[s*sin(a)*.995,-cos(a)*.995,-.10],.219)
   return [elbow,add(elbow,[s*sin(b)*.995,-cos(b)*.995,-.1],.214)]
  })
 }
 if(id==='9106'){
  const {lift,dip,spread}=state
  const half=.08+.22*spread
  p.feet=pair(s=>[s*half,.137+.126*lift,.022])
  p.hip[1]=.177+Math.sqrt((.756-.04*dip)**2-(half-.077)**2)+.126*lift
  p.yaw=.17;p.width=.8;p.radius=1.125;p.target=[0,.94,0]
  p.curl=.05;p.knees=pole(half+.03);p.palms=pair(()=>[0,0,-1])
  const a=upper,b=forearm
  return swing(p,s=>{
   const elbow=add(shoulder(p,s),[s*sin(a),-cos(a),0],.219)
   return [elbow,add(elbow,[s*sin(b),-cos(b),0],.214)]
  })
 }
 if(id==='9104'||id==='9105'){
  const pull=id==='9104'
  p.band=true;p.yaw=pull?.65:.54
  p.pitch=pull?.16:.45;p.width=pull?.76:.58
  const a=pull?.48+.81*u:-.18+.84*u
  const b=pull?a-.12:a
  p.hands=pair(s=>[s*sin(b),pull?.035:0,-cos(b)])
  p.palms=pair(s=>pull?[0,-1,0]:[-s*cos(a),0,-sin(a)])
  return swing(p,s=>{
   const sh=shoulder(p,s)
   if(pull){
    const elbow=add(sh,[s*sin(a+.1),-.135,-cos(a+.1)].map(v=>v/Math.hypot(1,.135)),.219)
    const dir=[s*sin(a-.12),.035,-cos(a-.12)]
    return [elbow,add(elbow,dir,.2138)]
   }
   const elbow=add(sh,[s*.185,-.982,0],.219)
   return [elbow,add(elbow,[s*sin(a),0,-cos(a)],.214)]
  })
 }
 if(id==='9103'){
  Object.assign(p,squat(state))
  p.yaw=.69
 }else if(id==='9102'){
  p.hip=[0,.846,.117];p.rot=-.78;p.head=.25;p.yaw=2.12
  p.feet=floor(.13);p.knees=pole(.147)
 }
 p.weight=id==='9101'?'curl':'neutral'
 p.curl=1.2
 const curl=id==='9101',row=id==='9102'
 const a=curl?.12:row?upper:.045
 const b=forearm??.07
 const x=curl?.03:row?.055:.125
 p.palms=pair(s=>curl?[0,sin(b),-cos(b)]:[-s,0,0])
 return swing(p,s=>arm(shoulder(p,s),s,a,b,curl?.25:row?.29:.43,x))
}

export function stand(id,t,d){
 const frame=()=>sampleMotion(id,t,d,'world')
 switch(timelines[id]?.family){
  case 'extraBody':return extended(id,frame())
  case 'strength':return strength(id,frame())
  case 'walk':return walk(id,frame())
  case 'circle':return circles(id,frame())
  case 'squat':return squat(frame())
  case 'curl':return curl(frame())
  case 'wall':return wall(id,frame())
  default:return null
 }
}

// Extra standing and chair exercises share the free-arm solver. The shoulder
// target includes the seated pelvis offset and any lateral trunk inclination.
function extended(id,f){
 const {u,side,upper:a,forearm:b}=f
 const m=movement(id),db=m.equipment==='哑铃',band=m.equipment==='弹力带'
 const sitting=m.category==='坐姿'
 const p=sitting?chair('5481',0,5):{hip:[0,.94,.012],feet:floor(),shoes:out(),knees:pole(),yaw:.57}
 p.curl=db||band?1.2:.13
 if(db)p.weight=['0426','5066'].includes(id)?'curl':'neutral'
 if(band)p.band=p.footBand=true
 const active=s=>s===side?u:0
 if(sitting){
  p.rot=0;p.head=0;p.target=[0,.73,-.11];p.radius=.87;p.width=.77;p.yaw=.82
  if(id==='8744'||id==='11650'){
   p.feet=pair(s=>{
    const k=id==='8744'?active(s)*1.39:0
    return [s*.112,.137+.412*(1-cos(k))+(id==='11650'&&s>0?.064*u:0),-.345-.412*sin(k)]
   })
   p.shoes=pair(s=>id==='8744'?1.36*active(s):s>0?-.42*u:0)
   p.yaw=1.16;p.target[2]=-.24
   return p
  }
  if(id==='11095'||id==='8433'){
   p.rot=id==='8433'?-.48*u:.07-.13*u
   if(id==='11095'){p.chest=.13-.39*u;p.spine=.07-.19*u;p.head=.08-.34*u}
   else p.head=.14*u
   p.yaw=1.32
   return p
  }
  if(id==='8423'){p.rot=.17*u;p.head=-.12*u;p.chair[2]=.15}
  if(id==='8311'){p.rot=[0,0,.28*u];p.yaw=.14}
  delete p.hands
 }
 if(id==='2737'){
  const q=chair('0795',0,5)
  q.feet[1]=[.035,.137+.765*(1-cos(.43*u)),.049+.765*sin(.43*u)]
  q.shoes[1]=-.37*u;q.yaw=1.89
  return q
 }
 if(id==='4361'||id==='0406'){p.shoulders=pair(()=>[0,.043*u,0]);p.yaw=2.65}
 if(id==='3905'||id==='0907'||id==='0334'){p.width=.86;p.yaw=.18}
 if(id==='0383'||id==='0333'||id==='3899'||id==='1459'||id==='5555'||id==='4618'){
  const k=id==='4618'?1-u:['1459','5555'].includes(id)?u:1
  p.rot=-.81*k;p.head=.21*k;p.hip=[0,.94-(id==='4618'?.184:.102)*k,.012+.108*k]
  p.yaw=id==='0383'?2.72:id==='3899'?2.06:1.22
  if(id==='0383'){p.pitch=.48;p.width=.84}
 }
 if(id==='1064'||id==='2972'||id==='4410'){
  const wide=id==='1064',warrior=id==='4410',dir=warrior?1:side
  p.hip=[wide?0:.175*dir*u,(wide?.903:.852)-(wide?.245:.116)*u,.02+(warrior?0:.113*u)]
  p.rot=warrior?0:-.26*u;p.feet=floor(wide?.298:.414)
  p.shoes=warrior?[.0,[0,-1.44,0]]:out(wide?.48:.22)
  p.knees=pair(s=>[s*(warrior&&s===1?.78:.45),.51,warrior&&s===1?-.03:-.6])
  p.yaw=.2;p.width=.82
  if(warrior)p.head=[0,-1.13,0]
 }
 if(id==='0781'||id==='0336'){
  const k=f.stride??1,h=f.depth??u
  p.hip=[0,.937-.062*k-.188*h,.016-.041*h]
  p.feet=[[-.103,.137+.092*k,.022+.255*k],[.103,.137+.045*sin(Math.PI*k),.022-.295*k]]
  p.shoes=[-.79*k,0];p.rot=-.11*h;p.yaw=1.17
 }
 if(id==='7557'){
  p.hip=[0,.627,.01];p.wall=.123;p.feet=floor(.098,-.31);p.yaw=1.05
  p.wrists=pair(s=>[s*.113,.68,-.197]);p.elbows=pair(s=>[s*.226,.726,.08])
  return p
 }
 if(id==='0961'||id==='4366'||id==='5537'){
  const tree=id==='0961',tap=id==='5537'
  p.hip=[-.068*(tap?side:1)*u,.936,.016]
  p.yaw=tap?.93:.24
  p.feet=pair(s=>{
   const k=tap?active(s):s>0?u:0
   return [s*(.096+(tree?-.144:tap?0:.252)*k),.137+(tree?.204:.31)*k,.02-(tree?.03:tap?.297:.119)*k]
  })
  p.knees=pair(s=>[s*(tap?.11:.676),.52,-.41])
  if(id==='4366')p.rot=[0,0,-.21*u]
  if(tree)p.shoes=[0,[-.46*u,-.69*u,.36*u]]
 }
 if(id==='0417'){p.hip[1]+=.069*u;p.feet=pair(s=>[s*.106,.137+.069*u,.015]);p.shoes=pair(()=>-.43*u)}
 if(id==='5066')Object.assign(p,squat({u:f.squat,lean:-.484*f.squat}))
 if(['0426','5066','8431','8654','8311','8633'].includes(id)){
  p.target=[0,sitting?.845:1.03,0];p.radius=sitting?.94:1.14;p.width=.73
 }
 if(['8424','3531','8618','8633'].includes(id))p.curl=1.2
 if(id==='3531'||id==='8424')p.punch=pair(active)
 p.palms=pair(s=>[-s,0,0])
 return swing(p,s=>{
  const r=active(s),roll=Array.isArray(p.rot)?p.rot[2]:0
  const start=Array.isArray(p.rot)?add(p.hip,[s*.109*cos(roll)-.363*sin(roll),.363*cos(roll)+s*.109*sin(roll),0]):shoulder(p,s)
  const o=p.shoulders?add(start,p.shoulders[s<0?0:1]):start
  function spread(x,y,z=.11){
   const dir=v=>[s*sin(v)*sqrt(1-z*z),-cos(v)*sqrt(1-z*z),-z]
   const el=add(o,dir(x),.219)
   return [el,add(el,dir(y),.214)]
  }
  if(id==='3905')return spread(1.57+.16*f.sin,1.57+.16*f.sin,.16*f.cos)
  if(id==='8311')return s>0?spread(2.73+.28*u,3.27+.34*u):spread(.48,.09)
  if(id==='8618')return arm(o,s,.09+1.34*u,2.17-.54*u,.24,-.18)
  if(id==='8423')return arm(o,s,1.39+.17*u,1.52+.17*u)
  if(id==='8616'){
   const el=add(o,[s*.202*cos(1.81*u),-.064,-.202*sin(1.81*u)])
   return [el,add(el,[0,.212,-.022])]
  }
  if(id==='8424'||id==='3531'){
   p.chest=[0,side*.21*u,0]
   return arm(o,s,.45+1.05*r,2.73-1.08*r,.14-.39*r,-.27)
  }
  if(id==='0383'){
   const spread=.16+.82*u
   return arm(o,s,-.034,-.1,spread,spread-.072)
  }
  if(id==='4410')return spread(1.57,1.57,0)
  if(id==='4366')return [[s*.346,1.306-(s>0?.154*u:0),-.063],add(o,[s*.025,.102,-.076])]
  if(id==='5537')return arm(o,s,.32,1.28,.15,-.19)
  if(['0961','1064','2972','5555','0781'].includes(id))return [add(o,[s*.122,-.141,-.10]),add(o,[-s*.078,-.015,-.173])]
  if(id==='5066')return spread(1.22+1.48*f.press,2.94+.25*f.press,.28)
  if(['0426','0334','0907','8431','8633'].includes(id))return spread(a,b,.16)
  if(id==='8654')return arm(o,s,a,-b,.14,-.1)
  if(id==='0310'||id==='0978'||id==='0313'||id==='4063')p.yaw=1.05
  if(id==='4063')p.palms[s<0?0:1]=[0,sin(b),-cos(b)]
  return arm(o,s,a??.06,b??.12,.28,.065)
 })
}
