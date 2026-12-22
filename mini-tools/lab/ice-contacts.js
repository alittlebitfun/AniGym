// Lengths in metres, measured in the converted PMX bind pose.
const {cos,sin,sqrt,max,min,asin,PI}=Math
const high=new Set(['5159','0662','1182','0630'])
const low=new Set(['0463','3501','9999'])
const ease=x=>x*x*(3-2*x)
const reach=(l,y,x=0)=>sqrt(max(0,l*l-y*y-x*x))

// The toe box is shorter than the reference trainer. Pivot the ankle
// around a fixed toe and lift the hips only by the actual rise.
export function iceContacts(p,id){
 if(id==='3120'||id==='0417'){
  const pitch=p.shoes[0],toe=.112,sole=.133
  const dz=sole*sin(pitch)-toe*(1-cos(pitch))
  const rise=-toe*sin(pitch)-sole*(1-cos(pitch))
  p.hip[1]=.94+rise
  for(const f of p.feet)f[2]=.022+dz
  return false
 }
 if(!p.mat)return false
 if(p.towel){
  for(const f of p.feet){f[1]=.077;f[2]=-.756}
  return false
 }
 if(id==='4580'||id==='1241'){
  // Keep the knees and planted hands on the mat while the back arches.
  p.rot-=id==='4580'?.368:.324
  p.head+=.19
  p.hip[1]=.412+.04*cos(p.rot)
  for(let i=0;i<2;i++){
   const f=p.feet[i],w=p.wrists[i]
   const planted=1-min(1,max(0,(f[1]-.035)/.31))
   f[1]-=.009*planted
   w[2]+=.042
  }
  return true
 }
 const straight=high.has(id),kneel=id==='1182'
 if(!straight&&!low.has(id))return false
 // Arm length determines shoulder height. Recompute the body's slope
 // and translate the pelvis as the coach pivots around the toes.
 const tap=id==='9999'?min(1,max(0,(.268-p.hip[1]-.365*cos(p.rot))/.033)):0
 const push=max(0,(.463-p.hip[1]-.365*cos(p.rot))/.218)
 const height=straight?.415-.166*push:.234
 let angle=asin((height-(kneel?.046:.168))/(kneel?.68:1.072))
 p.rot=angle-PI/2
 p.hip[1]=height-.296*sin(angle)-.046*cos(angle)
 // In a mountain climber the advancing knee passes below the hip.
 // Raise the pelvis through that arc, keeping the shoulders over the hands.
 const climbs=id==='0630'?p.feet.map(f=>min(1,max(0,(f[1]-.191)/.046))):null
 if(climbs){
  const u=min(1,max(...climbs)/.52)
  p.hip[1]+=.15*ease(u)
  const delta=angle
  angle=asin((height-.012-p.hip[1])/Math.hypot(.296,.034))-Math.atan2(.034,.296)
  p.rot=angle-PI/2
  p.head+=delta-angle
 }
 const y=p.hip[1]-.04*sin(angle)-.0035*cos(angle)
 const z=.04*cos(angle)-.0035*sin(angle)
 const dz=reach(kneel?.372:.774,y-(kneel?.046:.168),.03)
 p.hip[2]=(kneel?.358:.79)-z-dz
 for(let i=0;i<2;i++){
  const f=p.feet[i],w=p.wrists[i]
  if(kneel){
   f[1]=.198
   f[2]=.358+reach(.402,f[1]-.046)
  }else{
   f[1]-=.023
   f[2]=.79-.041*tap
   if(climbs?.[i]){
    const swing=.235+2.15*climbs[i]
    const knee=[f[0],y-.371*sin(swing),p.hip[2]+z+.371*cos(swing)]
    // Blend the bend direction as the foot leaves the floor. At full
    // extension even a small pole change can twist the thigh.
    const blend=ease(min(1,climbs[i]/.28))
    p.knees[i]=p.knees[i].map((v,j)=>v+(knee[j]-v)*blend)
    f[2]+=(knee[2]+reach(.402,knee[1]-f[1])-f[2])*blend
   }
  }
  if(!straight){
   w[2]=-.52
   p.elbows[i]=[w[0],.035,-.314]
  }
 }
 return true
}
