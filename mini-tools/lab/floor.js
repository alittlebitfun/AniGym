import {sampleMotion,timelines} from '../../mini/keyframes.js'
// Floor exercises use world-space contacts. The horizontal mat follows the
// local long axis of the body, including the variants lying on one side.
const {PI,cos,sin}=Math, half=PI/2
const pair=f=>[-1,1].map(f)
const down=()=>[0,-1,0]
const forward=()=>[0,0,-1]
const supine=()=>({
 mat:true,rot:1.52,hip:[0,.096,0],head:-.103,target:[0,.24,.035],radius:.59,width:.95,yaw:1.24,pitch:.37,
 feet:pair(s=>[s*.113,.137,-.487]),knees:pair(s=>[s*.116,.6,-.22]),
 wrists:pair(s=>[s*.215,.027,-.039]),elbows:pair(s=>[s*.24,-.005,.16]),
 hands:pair(forward),palms:pair(down),curl:.065
})
const side=()=>({
 mat:true,matYaw:half,rot:[0,0,1.485],head:[0,0,-.008],hip:[0,.162,0],pillow:[-.567,.075,0,half],
 target:[0,.247,-.075],radius:.61,width:.95,yaw:.38,pitch:.41,
 feet:pair(s=>[.599,.141+s*.078,-.181]),knees:pair(s=>[.21,.141+s*.078,-.54]),
 shoes:pair(()=>[0,0,half]),wrists:[[-.36,.029,-.417],[-.36,.112,-.389]],
 elbows:[[-.23,.052,-.19],[-.21,.135,-.19]],hands:pair(forward),palms:pair(down),curl:.05
})
function plank(){
 // With bent knees, the supporting elbow and knee are the fixed contacts.
 return {mat:true,matYaw:half,rot:[0,0,1.19],hip:[0,.218,0],
  target:[-.11,.302,.036],radius:.62,width:.94,yaw:.28,pitch:.28,
  feet:[[.367,.053,.403],[.423,.194,.403]],knees:[[.417,.014,-.08],[.47,.16,-.08]],
  shoes:pair(()=>[0,-1.37,half]),wrists:[[-.378,.029,-.201],[.048,.346,-.051]],
  elbows:[[-.378,.034,.013],[-.12,.655,.02]],hands:[forward(),[.91,-.41,-.03]],
  palms:pair(down),curl:[.055,.21]}
}
function lyingRotation({u,forearm},book){
 const p=side()
 if(book){
  // Around the chest's long axis, then add horizontal shoulder abduction.
  const r=.93*u, a=2.43*u-.487*(1-u)
  const y=.189+.109*cos(r)-.036*sin(r),z=-.024+.109*sin(r)+.036*cos(r)
  p.chest=[0,-r,-.044*u];p.head=[0,-.32*u,-.008]
  p.wrists[1]=[-.364,y+.427*sin(a),z-.427*cos(a)]
  p.elbows[1]=[-.199,y+.21*sin(a),z-.21*cos(a)]
  const handAngle=Math.max(-.154,a)
  p.hands[1]=[0,sin(handAngle),-cos(handAngle)]
  p.palms[1]=[0,-cos(a),-sin(a)]
  p.palms[0]=[0,1,0]
  p.pitch=.63;p.radius=.815;p.yaw=.56
 }else{
  const a=forearm
  p.elbows[1]=[-.147,.313,.01]
  p.wrists[1]=[-.147,.313+.214*sin(a),.01-.214*cos(a)]
  p.hands[1]=[0,sin(a),-cos(a)]
  p.palms[1]=[0,-cos(a),-sin(a)]
  p.yaw=2.58;p.pitch=.61
 }
 return p
}
function bridge({u,hip:a}){
 const p=supine(),b=a-.209*u
 // Reconstruct hips from the shoulder contact point and two spine segments.
 const y=.102+.034*u-.167*cos(a)-.024*sin(a)-.196*cos(b)+.036*sin(b)
 const z=.363-.167*sin(a)+.024*cos(a)-.196*sin(b)-.036*cos(b)
 p.hip=[0,y,z];p.rot=a;p.chest=b-a;p.head=-.109-.532*u
 p.feet=pair(s=>[s*.116,.137,-.445]);p.pitch=.236;p.yaw=1.32
 return p
}
function deadBug(arm){
 const p=supine()
 p.target=[0,.337,.069];p.radius=.715;p.width=1.15;p.yaw=1.23;p.pitch=.334
 p.knees=pair(s=>{
  const a=1.257*arm(-s)
  return [s*.098,.09+.353*cos(a),-.04-.353*sin(a)]
 })
 p.feet=p.knees.map(([x,y,z])=>[x,y-.036,z-.413])
 p.shoes=pair(s=>1.65+.17*arm(-s))
 p.wrists=pair(s=>[s*.124,.102+.431*cos(1.296*arm(s)),.364+.431*sin(1.296*arm(s))])
 p.elbows=pair(s=>[s*.308,.102+.21*cos(1.296*arm(s)),.364+.21*sin(1.296*arm(s))])
 p.hands=pair(s=>[0,cos(1.296*arm(s)),sin(1.296*arm(s))])
 p.palms=pair(s=>[-s,0,0])
 return p
}
function birdDog(arm){
 // Start with the shoulder vertically over the wrist and the pelvis over
 // the supporting knee. Opposite limbs reach along the spine together.
 const p={mat:true,hip:[0,.387,0],rot:-1.408,head:-.122,
  target:[0,.328,-.061],radius:.656,width:1.15,yaw:1.22,pitch:.298,curl:.036}
 p.knees=pair(s=>{
  const a=1.531*arm(-s)
  return [s*.093,.384-.353*cos(a),.041+.353*sin(a)]
 })
 // The trainer's upper at local (y=-.077,z=-.156) contacts the mat.
 p.feet=p.knees.map(([x,y,z])=>[x,y+.004,z+.414])
 p.shoes=pair(s=>-2.48+.545*arm(-s))
 p.wrists=pair(s=>[s*.131,.457-.43*cos(1.58*arm(s)),-.359-.43*sin(1.58*arm(s))])
 p.elbows=pair(s=>[s*.219,.263,-.185])
 p.hands=pair(s=>[0,-.57*sin(PI*arm(s))**2,-1]);p.palms=pair(down)
 return p
}
function prone(u,w){
 const h=.034+.1*u
 return {mat:true,hip:[0,.106,0],rot:-1.505,head:-.119,
  target:[0,.119,.038],radius:.92,width:1.01,yaw:.386,pitch:.811,
  feet:pair(s=>[s*.101,.05,.8021]),knees:pair(s=>[s*.096,-.15,.399]),
  shoes:pair(()=>-2.392),shoulders:pair(()=>[0,0,.016*u]),
  wrists:pair(s=>w?[s*.421,h+.012,-.433]:[s*(.524+.015*u),h+.013,-.363]),
  elbows:pair(s=>w?[s*.285,h,-.246]:[s*.311,h,-.25]),
  hands:pair(s=>w?[s*.545,0,-.838]:[s,0,0]),
  palms:pair(()=>w?down():forward()),curl:.089}
}
export function floor(id,t,d){
 const code=String(id).padStart(4,'0')
 const frame=()=>sampleMotion(code,t,d,'world')
 const alternating=({side,u})=>s=>s===side?u:0
 switch(timelines[code]?.family){
 case 'extraFloor':return additionalFloor(code,frame())
 case 'plank':return plank()
 case 'cat':{
  // Counter-rotate the pelvis and rib cage over fixed knee and wrist contacts.
  const p=birdDog(()=>0),wave=2*frame().u-1
  const bend=.235*wave-.143
  p.rot-=bend
  p.spine=.25*bend
  p.chest=1.52*bend
  p.head+=.16*wave
  p.yaw=1.38;p.width=.87;p.radius=.60
  return p
 }
 case 'birdDog':return birdDog(alternating(frame()))
 case 'deadBug':return deadBug(alternating(frame()))
 case 'bridge':return bridge(frame())
 case 'rotation':return lyingRotation(frame(),false)
 case 'openBook':return lyingRotation(frame(),true)
 case 'prone':return prone(frame().u,timelines[code].bent)
 case 'breath':{
  const p=supine(),b=frame().u
  p.chest=-.024*b
  p.wrists=pair(s=>[s*.135,.198+.019*b,.126+s*.029])
  p.elbows=pair(s=>[s*.38,.088,.119])
  p.hands=pair(s=>[-s,.094,-.235]);p.curl=.14;p.pitch=.596;p.yaw=.958
  return p
 }
 case 'tuck':{
  const p=supine()
  p.chest=-.075;p.head=-.123-.161*frame().u
  p.pillow=[0,.038,.579,0];p.yaw=1.41;p.pitch=.235
  return p
 }
 case 'arc':{
  const p=supine(),a=.273+2.312*frame().u
  p.wrists=pair(s=>[s*(.109+.419*sin(a)),.044,.363-.419*cos(a)])
  p.elbows=pair(s=>[s*(.109+.207*sin(a)-.041*cos(a)),.021,.363-.207*cos(a)-.041*sin(a)])
  p.hands=pair(s=>[s*sin(a+.089),0,-cos(a+.089)])
  p.palms=pair(()=>[0,1,0])
  p.pitch=1.191;p.yaw=.17;p.radius=1.014;p.width=.949;p.target=[0,.15,.105]
  return p
 }
 default:return null
 }
}

function additionalFloor(id,{u,side}){
 const active=s=>s===side?u:0
 if(['4702','5822','5048'].includes(id)){
  const p=prone(u,false),w=id==='5048'?1-u:0
  p.wrists=pair(s=>[s*(.307+.074*w),.047+.102*(id==='4702'?active(s):u),-.733+.293*w])
  p.elbows=pair(s=>[s*.279,.04+.099*(id==='4702'?active(s):u),-.501+.227*w])
  p.hands=pair(s=>[s*.37,0,-1]);p.palms=pair(s=>[-s,0,0])
  if(id==='4702'){
   p.feet=pair(s=>[s*.099,.054+.153*active(-s),.79-.024*active(-s)])
   p.yaw=1.28;p.pitch=.39;p.width=1.18
  }
  return p
 }
 if(id==='2474'||id==='3561'){
  const k=id==='2474'?u:1,p=bridge({u:k,hip:1.52+.598*k})
  if(id==='2474'){
   p.feet[1]=[.105,p.hip[1]+.108+.249*u,p.hip[2]-.77+.071*u]
   p.shoes=[0,1.9];p.knees[1]=[.116,.86,-.21]
  }else{
   p.feet=pair(s=>[s*.116,.137+.168*active(s),-.445+.078*active(s)])
   p.yaw=.92
  }
  return p
 }
 if(['0274','6002','1163'].includes(id)){
  const p=supine()
  if(id==='0274'){
   p.spine=-.28*u;p.chest=-.306*u;p.head=-.16-.19*u
   p.wrists=pair(s=>[s*.16,.148+.206*u,-.065]);p.elbows=pair(s=>[s*.203,.135+.159*u,.139])
  }else{
   p.target=[0,.397,-.064];p.radius=.69;p.width=1.09
   p.knees=pair(s=>{
    const a=id==='6002'?.76*active(s):1.22-1.095*u
    return [s*.092,.104+.353*cos(a),-.034-.353*sin(a)]
   })
   p.feet=p.knees.map(([x,y,z])=>{
    const a=id==='6002'?.759*active(Math.sign(x)):-.29-1.11*u
    return [x,y-.411*sin(a),z-.411*cos(a)]
   })
   p.shoes=pair(s=>id==='6002'?1.26-.56*active(s):1.86+1.11*u)
  }
  return p
 }
 const kneel=id==='1182',press=kneel||id==='0662',high=press||id==='5159'||id==='0630'
 const h=high?.463-(press?.218*u:0):.268
 const slope=Math.asin((h-(kneel?.065:.191))/(kneel?.72:1.147))
 const p={mat:true,target:[0,.295,.105],yaw:1.25,pitch:.29,width:1.08,radius:.68,
  hip:[0,h-.365*sin(slope),0],rot:-half+slope,head:-.06,
  hands:pair(forward),palms:pair(down),curl:.05}
 p.feet=pair(s=>{
  if(kneel)return [s*.105,.221,.701]
  const lift=id==='3501'?active(s):0,climb=id==='0630'?active(s):0
  return [s*.104,.191+.163*lift+.046*climb,.818*cos(slope)-.002*lift-.61*climb-(id==='9999'?.083*u:0)]
 })
 p.shoes=pair(s=>kneel?-1.34:-.96-(id==='3501'?.35*active(s):0))
 p.knees=pair(s=>[s*.103,-.25,-.047])
 if(id==='9999')p.hip[1]-=.033*u
 p.wrists=pair(s=>[s*(press?.183:.14),.027,high?-.339:-.547])
 p.elbows=pair(s=>high?[s*.29,.16,.021]:[s*.146,.032,-.335])
 return p
}
