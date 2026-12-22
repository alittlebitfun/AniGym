// The local PMX has a single shoulder cape, independent coat tails and
// separate shoulder armour. Pose them from the song clock, including seeks.
import * as T from 'three'
import {sampleMotion} from '../../mini/keyframes.js'
const {sin,PI}=Math
const smooth=T.MathUtils.smoothstep
const V=(...p)=>new T.Vector3(...p)

// Keep palms on the moving leg surface, including the resting hand
// during shoulder taps. Use the skinned knee, not the reference rig.
const lapMoves=new Set(['5063','9201','9202','9203','11650','5481','10462','11095','8433','8744','8652','7557'])
export function phainonHands({pos,hip},id,s,l,aim,chest){
 const {wrist}=aim
 if(lapMoves.has(id)){
  const thigh=pos(l),along=pos(l+1).sub(thigh).normalize()
  const up=V(0,-along.z,along.y).normalize()
  const reach=id==='8652'?smooth(wrist.y-hip.y,.04,.19):0
  const rest=thigh.addScaledVector(along,.19).addScaledVector(up,.134)
  rest.x+=s*.021
  if(id==='8652')wrist.z-=.132*reach
  wrist.lerp(rest,1-reach)
  aim.hand=along.addScaledVector(up,-.08).lerp(aim.hand||along,reach)
  aim.palm=up.negate().lerp(aim.palm,reach).normalize()
  aim.curl=.035
 }else if(id==='3411'){
  wrist.copy(hip).add(V(s*.196,.105,-.029))
  aim.hand=V(-s*.44,-.35,-1)
  aim.palm=V(-s,0,.25)
  aim.curl=.08
 }else if(id==='5555'){
  wrist.copy(hip).add(V(s*.078,.292,-.192).applyQuaternion(chest))
  aim.hand=V(-s*.48,.12,-.36).applyQuaternion(chest)
  aim.curl=.8
 }else if(id==='4366'){
  wrist.copy(pos(16)).add(V(s*.188,.025,-.04).applyQuaternion(chest))
  aim.hand=V(-s*.3,.85,-.1).applyQuaternion(chest)
  aim.palm=V(-s,0,0).applyQuaternion(chest)
 }else if(id==='2922'){
  wrist.z-=.075
 }else if(id==='8654'){
  wrist.x+=s*.05
 }else if(id==='9977'){
  wrist.y+=.075
  wrist.z+=.04
 }else if(id==='3848'||id==='0274'){
  wrist.x+=s*(id==='3848'?.124:.075)
 }else if(id==='0133'&&wrist.y>hip.y){
  wrist.y+=.112
 }
 return aim
}

export function boxingPose(p,t,d,flip,beat){
 const {side,u}=sampleMotion('3531',t,d,'world')
 const s=side*(flip?-1:1),phase=(t/d)%1
 const power=beat?.power||0
 // Load the rear leg, snap into extension on the downbeat, then recover.
 const strike=smooth(phase,.09,.5)*(1-smooth(phase,.51,.94))
 const drive=power?strike:u
 const load=power*sin(2*PI*phase)*sin(PI*phase)
 const twist=s*((.24+.24*power)*drive-.12*load)
 p.hip[0]-=s*(.014+.024*power)*drive
 p.hip[1]-=.025+.028*power*(1-drive)
 p.hip[2]-=(.012+.035*power)*drive
 p.rot=[-.045-.055*power*drive,twist*.32,0]
 p.spine=[-.026*drive,twist*.28,0]
 p.chest=[0,twist*.40,-s*.045*drive]
 p.head=[.08,-twist*.88,s*.045*drive]
 for(let i=0;i<2;i++)p.feet[i][0]+=(i?1:-1)*(.037+.03*power)
 return {s,drive,power,twist}
}

export function boxingArm({pos,set},a,s,{s:side,drive,power},chest,collar){
 const hit=side===s?drive:0
 const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),s*(.13+.19*power)*hit)
 set(collar,chest.clone().multiply(q))
 const shoulder=pos(a)
 const wrist=shoulder.clone().add(V(-s*(.035+.036*hit),.035-.014*hit,-.202-(.232+.032*power)*hit))
 const elbow=shoulder.clone().add(V(s*(.28+.33*hit),-1,.06))
 const palm=V(-s*(1-hit),-hit,0).normalize()
 return {wrist,elbow,palm}
}

// Transfer weight before toe-off, then return through a shared two-foot
// stance. Both the workout and BEAT sample the same alternating timeline.
export function stepPose(p,id,t,d,flip,beat){
 const {side,u}=sampleMotion(id,t,d,'world')
 const active=flip?-side:side,knee=id==='5537'
 const shift=active*smooth(u,0,.8)
 if(!knee&&!beat?.interval)p.target=[0,.86,0]
 p.hip=[-shift*(knee?.069:.058),knee?.931+.006*u:.932-.056*u,.024]
 p.rot=[-.035,active*(knee?.085:.04)*u,0]
 p.chest=[0,-active*(knee?.16:.04)*u,shift*(knee?.038:.035)]
 p.head=[.04,active*(knee?.075:0)*u,-shift*.035]
 for(const [i,s] of [-1,1].entries()){
  const r=s===active?u:0
  const lift=4*r*(1-r)
  p.feet[i]=knee?[s*(.091-.023*r),.137+.395*r,.037-.303*r+.038*lift]:
   [s*(.091+.27*r),.137+.027*r+.04*lift,.037-.028*r]
  p.knees[i]=[s*(.103+(knee?.002:.24)*r),.5,-.68]
  p.shoes[i]=[-(knee?.32:.14)*r,-s*(.08+(knee?0:.18)*r),0]
 }
 return {knee,active,u}
}

export function stepArm({pos,hip},a,s,al,bl,{knee,active,u}){
 const start=pos(a)
 if(knee){
  const touch=s===active?u:0,guard=s!==active?u:0
  const wrist=hip.clone().add(V(s*(.134-.003*touch+.035*guard),
   .173-.091*touch+.084*guard,-.212-.052*touch+.069*guard))
  const elbow=start.clone().add(V(s*.31,-1,.32))
  const hand=V(-s*(.16+.20*guard),.21-.28*touch+.58*guard,-1)
  const palm=V(-s*(.34+.68*guard),-1+.84*guard,0).normalize()
  return {wrist,elbow,hand,palm,curl:.2+.48*guard-.14*touch}
 }
 // Open on an arc with a soft elbow. A straight-line wrist target can
 // reach full extension and flip the pole halfway through a step jack.
 const upper=.27+1.75*u,lower=-.26+2.62*u
 const elbow=start.clone().addScaledVector(V(s*sin(upper),-Math.cos(upper),-.25+.29*u).normalize(),al)
 const fore=V(s*sin(lower),-Math.cos(lower),-1.45+1.25*u).normalize()
 const wrist=elbow.clone().addScaledVector(fore,bl)
 const palm=V(-s*(1-u),-.36,-.42-u).normalize()
 return {wrist,elbow,hand:fore,palm,curl:.29-.21*u}
}

// On the mat and in long lunges use the short jacket. Separate whole
// stitched pieces once, keeping the collar, pauldrons and shoulder lining.
// Switching back restores the original triangles without reloading the GLB.
const shortJacket=new Set(['0336','0659','0791','0795','1377','0781','2737','0961','4410','4366'])
const bentOver=new Set(['9102','0383','0333','1459','4618','3899','5555'])
function tailor(nodes){
 const pieces=[]
 for(const mesh of nodes){
  if(!mesh?.isMesh)continue
  const i=mesh.userData.pmxMaterialId
  if(![13,16,17,18,19,24,25,27,28,31].includes(i))continue
  const g=mesh.geometry,idx=g.index.array,heights=g.attributes.position
  const mantle=i>=24&&i<=28
  const trim=i===13||i===31||i===24||i===25
  let count=0
  if(trim){
   const root=Array.from({length:heights.count},(_,v)=>v)
   function find(v){
    while(root[v]!==v){root[v]=root[root[v]];v=root[v]}
    return v
   }
   for(let k=0;k<idx.length;k+=3){
    const a=find(idx[k])
    root[find(idx[k+1])]=a
    root[find(idx[k+2])]=a
   }
   const long=new Set()
   for(let v=0;v<root.length;v++)if(heights.getY(v)<(mantle?15:14.1))long.add(find(v))
   const keep=[],tail=[]
   for(let k=0;k<idx.length;k+=3){
    const part=long.has(find(idx[k]))?tail:keep
    part.push(idx[k],idx[k+1],idx[k+2])
   }
   idx.set(keep);idx.set(tail,keep.length);count=keep.length
  }
  pieces.push({mesh,mantle,count})
 }
 return (short,fold)=>{
  for(const {mesh,mantle,count} of pieces){
   const n=(mantle?fold:short)?count:Infinity
   mesh.visible=n>0
   mesh.geometry.setDrawRange(0,n)
  }
 }
}

// Float the pauldrons above the sleeve during abduction. The separate
// plates pivot around the humeral head, independently of the elbow roll.
function stepArmour({nodes,rest,pos,set},a,s,chest){
 const shoulder=pos(a),elbow=pos(a+(s>0?10:5))
 const axis=elbow.sub(shoulder).normalize().applyQuaternion(chest.clone().invert())
 const angle=Math.atan2(axis.y,s*axis.x)+.67
 const open=smooth(angle,-1.03,.19)
 const swing=new T.Quaternion().setFromAxisAngle(V(0,0,1),s*angle*.82*open)
 const q=chest.clone().multiply(swing)
 for(const j of s>0?[110]:[124,125,127,128,130]){
  const p=rest[j].p.clone().sub(rest[a].p).applyQuaternion(q).add(shoulder)
  p.y+=.037*open
  p.x+=s*.018*open
  nodes[j].position.copy(nodes[j].parent.worldToLocal(p))
  set(j,q)
 }
}

export function phainonCloth(ctx){
 const {nodes,rest,set,pos,hip,scale}=ctx
 // Sixteen columns at the belt. Columns 0, 1 and 15 form the short
 // lining, the long tails start at columns 2 and 14 on either side.
 const origin=rest[237].p.clone().lerp(rest[233].p,.5).add(V(0,.017,-.0035))
 const dress=tailor(nodes)
 const coat=[]
 for(let j=241;j<425;j++){
  const col=Number(nodes[j].name.split('_').pop())
  const offset=rest[j].p.clone().sub(origin)
  coat.push({j,col,edge:Math.min(col,16-col),offset,parent:nodes[j].parent.userData.pmxBoneId})
 }
 // The narrow blue ribbon is a separate chain sewn onto the right
 // outer seam. Its links and the coat rings are at different heights.
 const seam=coat.filter(c=>c.col===12)
 const ribbon=[]
 for(let j=425;j<437;j++){
  const p=rest[j].p
  // Ribbon vertices are skinned a little lower than the adjacent
  // coat ring, especially just under the belt buckle.
  const y=p.y-.022*smooth(j,425,426)*(1-smooth(j,427,430))
  const i=seam.findIndex(c=>rest[c.j].p.y<=y)
  const a=seam[i-1].j,b=seam[i].j
  const u=(y-rest[a].p.y)/(rest[b].p.y-rest[a].p.y)
  const offset=p.clone().sub(rest[a].p.clone().lerp(rest[b].p,u))
  ribbon.push({j,a,b,u,offset,parent:nodes[j].parent.userData.pmxBoneId})
 }
 const cape=[]
 for(let j=139;j<=180;j++)cape.push({j,offset:rest[j].p.clone().sub(origin),parent:nodes[j].parent.userData.pmxBoneId})
 const points=[],identity=new T.Quaternion()
 const point=V(),bind=V(),rotation=new T.Quaternion()
 // Place linked controls in world space. The first link inherits the
 // animated belt/shoulder frame, subsequent links share the world axes.
 function place(j,parent,v){
  const n=nodes[j]
  if(points[parent])n.position.subVectors(v,points[parent]).multiplyScalar(1/scale)
  else{
   n.position.copy(n.parent.worldToLocal(v.clone()))
   set(j,identity)
  }
  points[j]??=V()
  points[j].copy(v)
 }
 return (p,id,t,phase,boxing)=>{
  const short=p.mat||shortJacket.has(id),fold=short||bentOver.has(id)
  dress(short,fold)
  if(short)return
  if(id==='9107'){
   const chest=nodes[14].getWorldQuaternion(new T.Quaternion())
   stepArmour(ctx,21,1,chest)
   stepArmour(ctx,63,-1,chest)
  }
  const turn=boxing?.twist||0
  const standing=smooth(hip.y,.78,.92)
  const march=id==='4420'||id==='5537'
  const legs=[237,233].map(k=>{
   const thigh=pos(k),knee=pos(k+1),ankle=pos(k+2)
   const flexion=thigh.z-knee.z,lift=smooth(flexion,.035,.34)
   const spread=smooth((k===237?-1:1)*(ankle.x-thigh.x),.035,.3)
   const stride=march?smooth(flexion,.08,.205):0
   const drape=march||boxing||id==='9107'?1:standing*(1-smooth(flexion,.12,.245))
   // Start with the relaxed marching drape. Only uncouple the upper
   // seam from the belt as the thigh approaches horizontal.
   const rise=id==='5537'?smooth(knee.y-thigh.y,-.22,-.025):0
   return {thigh,knee,ankle,lift,flexion,spread,stride,drape,rise}
  })
  const drop=smooth(hip.y,.38,.98)
  nodes[11].getWorldQuaternion(rotation)
  const base=pos(11)
  for(const {j,col,edge,offset,parent} of coat){
   const sign=col<=8?-1:1,leg=legs[col<=8?0:1]
   const {thigh,knee,ankle,lift}=leg
   const depth=-offset.y
   const high=leg.rise*(1-smooth(edge,2,5))
   const open=smooth(depth,-.112,.055-.082*high)
   const tail=smooth(depth,.04,.8)
   const side=1-smooth(edge,4,8)
   // Fan each front edge around the outer thigh, then return to a
   // vertical drape below the knee. Never rotate a whole tail with a leg.
   const y=hip.y-depth*(1-(1-drop)*.57*tail)
   const along=smooth(thigh.y-y,-.07,Math.max(.11,thigh.y-knee.y))
   const below=smooth(knee.y-y,-.045,Math.max(.12,knee.y-ankle.y))
   const x=T.MathUtils.lerp(T.MathUtils.lerp(thigh.x,knee.x,along),ankle.x,below)
   const width=Math.max(0,sign*(x-hip.x))+.117-.04*below
   const hem=.015*tail*sin(phase-depth*3)
   const lateral=Math.max(Math.abs(offset.x),width+lift*.032)*side
   const gap=Math.max(Math.abs(offset.x),lateral+(edge===2?0:.03*side))
   point.set(hip.x+sign*gap+hem-turn*tail*.04,y,
    hip.z+offset.z+.085*lift*side+.17*(1-drop)*tail)
   if(edge>=2&&edge<=6){
    // Follow the thigh with the front seam. A straight leg needs
    // clearance in front of the knee, not a rigid gap at the hip.
    const {flexion,spread,stride,drape}=leg
    const outer=Math.max(0,sign*(x-hip.x))
    // Reserve space for the boot near the hem without pushing out the belt.
    const boot=stride*(edge===2?.075:.046)*(.65+.63*smooth(depth,.04,.4))
    const clearance=(edge===2?.042:edge===3?.079:.091)+.061*spread+boot
    const seam=Math.max(Math.abs(offset.x)*(1-.09*tail),outer+clearance-.01*below)
    const flex=flexion*smooth(thigh.y-y,-.09,.35)*(.76-.44*below)*(march?.81-.52*stride:1)
    point.x=T.MathUtils.lerp(point.x,hip.x+sign*seam+hem-turn*tail*.04,side*drape)
    point.z-=((.085*lift)+Math.max(0,flex))*(1-smooth(edge,3,5))*drape
    // In hip circles, the hands rest just behind the front of the belt.
    if(id==='3411')point.z-=.025*(1-smooth(depth,.05,.2))*side
   }
   if(id==='5537'&&edge>=2){
    const swing=smooth(leg.flexion,.11,.35)*side
    const outer=smooth(edge,2,4)
    const width=.19+.022*outer+.049*tail+.015*high*(1-smooth(depth,-.055,.06))
    const back=.017+.021*outer+.014*high*(1-smooth(depth,-.035,.085))
    point.x=T.MathUtils.lerp(point.x,hip.x+sign*width+hem*.38,swing)
    point.z=T.MathUtils.lerp(point.z,hip.z+offset.z+back,swing)
   }
   if(edge<2){
    point.x=hip.x+offset.x*(1+.48*lift)
    point.y+=lift*.085*open
    point.z=hip.z+offset.z-.095*lift
   }
   // The inner corner of the leading panel sweeps across the boot
   // during ankle rolls and lateral lunges. Keep the waist fitted.
   if(edge===2){
    if(id==='8188'||id==='2972')point.x+=sign*.018*smooth(depth,.44,.69)
    if(id==='1064')point.z+=.023*lift*(1-smooth(depth,.06,.18))
   }
   bind.subVectors(rest[j].p,rest[11].p).applyQuaternion(rotation).add(base)
   place(j,parent,point.lerp(bind,1-open))
  }
  // Follow the actual deformed seam, including the boot clearance on
  // a raised leg. Only the loose tip can swing away from the fabric.
  for(const {j,a,b,u,offset,parent} of ribbon){
   const loose=smooth(j,429,436)
   point.lerpVectors(points[a],points[b],u).add(offset)
   point.x+=.014+.008*loose+(.014*(1-drop)+.025*legs[1].spread)*(1-smooth(j,427,430))
   if(id==='5537'){
    // Limit the free tip to the outer edge when the side panel opens.
    point.x-=.047*smooth(j,427,436)
    point.z+=.014*loose
   }
   point.z+=.012*loose*sin(phase-1.4)
   place(j,parent,point)
  }
  // The cape hangs behind the coat. Let its free end trail the torso
  // while the shoulder seam remains attached to the rotating chest.
  if(fold)return
  nodes[14].getWorldQuaternion(rotation)
  const chest=pos(14)
  for(const {j,offset,parent} of cape){
   const free=1-smooth(offset.y,-.14,.32)
   const tail=smooth(-offset.y,0,.93)
   bind.subVectors(rest[j].p,rest[14].p).applyQuaternion(rotation).add(chest)
   // Tuck the free edge toward the back as it falls from the shoulder.
   const tuck=standing*smooth(-offset.x,.11,.28)*smooth(-offset.y,-.23,.34)
   // A lifting thigh pushes the rear of the coat toward the mantle.
   const clearance=(.07*legs[0].lift+.11*(1-drop))*smooth(-offset.y,-.21,.02)*(1-tail)
   point.set(hip.x+offset.x+.08*tuck-.12*turn*tail+.018*sin(phase-3*tail)*tail,
    hip.y+offset.y*(1-(1-drop)*.62*tail),
    hip.z+Math.max(.175+.165*tail,offset.z)+.07*tail+.22*(1-drop)*tail+.035*tuck+clearance)
   if(id==='5537'){
    point.z-=.045*tail
    point.x+=.022*tuck
   }
   place(j,parent,point.lerp(bind,1-free))
  }
 }
}
