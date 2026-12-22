// Rebuild support triangles using the lengths of the character's limbs.
// All edits affect this frame only, before the common joint solver runs.
const {cos,sin,asin,sqrt,max,min}=Math
const plank=['5159','0662','1182','0630','0463','3501','9999']
export function contacts(p,id){
 if(p.wall<0){
  if(id==='2941'){
   for(const d of p.shoulders)d[2]-=.035
   for(const w of p.wrists)w[1]-=.095
   for(const e of p.elbows)e[1]-=.06
  }else{
   p.wall=id==='0659'?-.552:id==='3120'?-.364:-.407
   for(const w of p.wrists)w[2]=p.wall+.023
   if(id==='0659'){
    // Reach at the top, then retract the shoulder blades during the push-up.
    const reach=max(0,.54+p.hip[2]+.343*sin(p.rot)+.046*cos(p.rot)-.381)
    p.shoulders=[[0,0,-reach],[0,0,-reach]]
   }
  }
 }
 if(!p.mat)return
 const high=plank.indexOf(id)
 if(high>=0){
  const bent=id==='1182',straight=high<4
  const climb=p.feet.map(a=>id==='0630'?max(0,min(1,(a[1]-.191)/.046)):0)
  const dip=id==='9999'?.268-(p.hip[1]+.365*cos(p.rot)):0
  const height=straight?.419-.182*max(0,(.463-p.hip[1]-.365*cos(p.rot))/.218):.253
  const angle=asin((height-(bent?.067:.158))/(bent?.755:1.147))
  p.rot=angle-Math.PI/2
  p.hip[1]=height-.343*sin(angle)-.046*cos(angle)-dip
  const k=max(...climb)
  if(k){
   // Let the pelvis rise as the thigh swings through vertical. Interpolating
   // the ankle alone would swing the long thigh through the mat.
   const lift=.139*sin(Math.PI*k)+.096*k
   p.hip[1]+=lift
   p.hip[2]+=.37*lift
   const r=-Math.acos((height-p.hip[1])/Math.hypot(.343,.046))-Math.atan2(.046,.343)
   p.head+=.8*(p.rot-r);p.rot=r
  }
  for(let i=0;i<2;i++){
   const a=p.feet[i],w=p.wrists[i]
   if(bent){
    const y=p.hip[1]-.042*sin(angle)+.019*cos(angle)
    a[2]=.042*cos(angle)+.019*sin(angle)+sqrt(.412**2-(y-.063)**2)+.319
    a[1]=.208
   }else{
    a[1]-=.033
    if(id==='9999')a[2]+=dip*2.04
    a[2]+=.8*cos(angle)-.818*cos(asin((.463-.191)/1.147))-(straight?0:.025)
   }
   if(climb[i]){
    const y=p.hip[1]-.042*cos(p.rot)-.019*sin(p.rot)
    const z=p.hip[2]-.042*sin(p.rot)+.019*cos(p.rot)
    const swing=.397+1.95*k
    const knee=[a[0],y-.411*sin(swing),z+.411*cos(swing)]
    p.knees[i]=knee
    a[2]=knee[2]+sqrt(max(.001,.349**2-(a[1]-knee[1])**2))
   }
   w[1]=.035
   if(!straight){
    w[2]=-.51
    p.elbows[i]=[w[0],.036,-.336]
   }
  }
  return
 }
 if(id==='1241'||id==='4580'){
  p.hip[1]=.414
  for(let i=0;i<2;i++){
   const foot=p.feet[i],w=p.wrists[i]
   const planted=1-min(1,max(0,(foot[1]-.035)/.31))
   foot[2]+=(id==='4580'?.146:.128)*planted
   foot[1]+=.046*planted
   w[1]+=.008
  }
 }else if(p.matYaw){
  p.hip[1]+=.035
  for(const f of p.feet)f[1]+=.014
  if(id==='0133'){
   p.feet.forEach(a=>{a[1]+=.013;a[2]-=.077;a[0]+=Math.sign(a[0])*.041})
  }
 }else if(p.towel){
  p.hip[1]+=.043
  p.feet.forEach(a=>a[1]=.081)
 }else{
  p.hip[1]+=.035
  for(const f of p.feet){
   if(f[1]>.11)f[1]-=id==='6002'?.013:.0415
   else if(p.rot<0)f[1]=max(f[1],.078)
  }
  for(const w of p.wrists)w[1]=max(w[1],.035)
 }
}

// The unloaded toes, instep and heel have different contact points. Store
// their support vertices once, then project against the current floor normal.
export function sole(ctx,i,s){
 const {nodes,rest,scale}=ctx,mesh=nodes[353],a=mesh.geometry.attributes.position
 const points=[],pivot=rest[i].p
 for(let j=0;j<a.count;j++){
  if(a.getY(j)>.084||a.getX(j)*s>=0)continue
  points.push(-scale*a.getX(j)-pivot.x,scale*a.getY(j)-pivot.y,-scale*a.getZ(j)-pivot.z)
 }
 const normal=pivot.clone()
 return q=>{
  normal.set(0,-1,0).applyQuaternion(q.clone().invert())
  let h=0
  for(let j=0;j<points.length;j+=3)h=max(h,points[j]*normal.x+points[j+1]*normal.y+points[j+2]*normal.z)
  return h+.0005
 }
}
