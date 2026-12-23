import * as T from 'three'

// The PMX dress has 17 radial seams. Seam 0 stops at the front slit.
// Solve each seam in the pelvis frame. The waist follows the pelvis,
// the two open leaves follow each knee independently, and the train
// spreads over the seat or floor. All offsets below are in model units.
const V=(...a)=>new T.Vector3(...a),Q=()=>new T.Quaternion()
const {smoothstep:s,lerp,clamp}=T.MathUtils
const {sin,cos,min,max,atan2}=Math
const seq=(first,count,stride=1)=>Array.from({length:count},(_,i)=>first+i*stride)
const dress=Array.from({length:17},(_,i)=>[
 ...seq(219+i,5,17),...(i?seq(303+i,16,16):[])
])
const bow=[seq(84,8),seq(92,13),seq(105,13)]
const locks=[seq(128,13),seq(141,13)]
const fur=Array.from({length:11},(_,i)=>seq(563+i,11,11))
const mantle=Array.from({length:4},(_,i)=>seq(690+i,18,4))

// The coach faces -Z. A wall in front is a lower bound on Z,
// while the wall supporting a squat is an upper bound.
function clearWall(v,wall,gap){
 if(Number.isFinite(wall))v.z=wall<0?max(v.z,wall+gap):min(v.z,wall-gap)
}

export function makeIceCloth({nodes,rest,pos,set,scale}){
 const basis=i=>nodes[i].getWorldQuaternion(Q()).normalize()
 const unit=rest[203].p.distanceTo(rest[202].p)/5.472
 const origin=rest[202].p.clone().lerp(rest[197].p,.5)
 const bind=rest.map(o=>o.p.clone().sub(origin).divideScalar(unit))
 const targets=bind.map(v=>v.clone())
 const parent=V(),parentQ=Q(),q=Q(),inv=Q(),a=V(),b=V()
 // No dependencies on last frame. Compute local transforms in one pass
 // per seam, so jumping between exercises resets every link identically.
 function place(ids,frame){
  const n=nodes[ids[0]].parent
  n.getWorldPosition(parent);n.getWorldQuaternion(parentQ).normalize()
  for(let k=0;k<ids.length;k++){
   const i=ids[k],j=ids[max(0,k-1)],h=ids[min(ids.length-1,k+1)]
   inv.copy(parentQ).invert()
   const node=nodes[i]
   node.position.subVectors(targets[i],parent).applyQuaternion(inv).divideScalar(scale)
   a.subVectors(bind[h],bind[j]).normalize().applyQuaternion(frame)
   b.subVectors(targets[h],targets[j])
   if(b.lengthSq()>1e-7)q.setFromUnitVectors(a,b.normalize()).multiply(frame)
   else q.copy(frame)
   node.quaternion.multiplyQuaternions(inv,q).normalize()
   parentQ.copy(q);parent.copy(targets[i])
  }
 }
 const p0=V(),p1=V(),p2=V(),p3=V()
 function leg(i,base,local){
  const h=pos(i),k=pos(i+1),f=pos(i+2)
  const thigh=k.clone().sub(h).applyQuaternion(local).divideScalar(unit)
  const shin=f.sub(k).applyQuaternion(local).divideScalar(unit)
  const flex=clamp(atan2(-thigh.z,-thigh.y)*s(Math.hypot(thigh.y,thigh.z),.9,2.5),-1.5,2.45)
  const calf=clamp(atan2(-shin.z,-shin.y)*s(Math.hypot(shin.y,shin.z),.9,2.5),-2.2,2.1)
  const knee=k.sub(base).applyQuaternion(local).divideScalar(unit)
  const ankle=knee.clone().add(shin)
  return {thigh,knee,ankle,shin,flex,calf}
 }
 function skirt(p,phase,pelvis,base){
  const invP=pelvis.clone().invert()
  const legs=[leg(202,base,invP),leg(197,base,invP)]
  const front=legs[0].flex>legs[1].flex?legs[0]:legs[1]
  const chair=p.stool&&p.chair
  const vertical=V(0,1,0).applyQuaternion(pelvis)
  const hinge=p.mat?0:s(-vertical.z,.07,.85)
  const backY=p.mat?V(0,0,1).applyQuaternion(pelvis).y:0
  const supine=s(-backY,.4,.8),prone=s(backY,.54,.9)
  // With the torso face down, drape the train across the higher of the
  // two legs. A kneeling leg supports it only as far as the ankle.
  const support=prone?[202,197].map(j=>{
   const k=pos(j+1),ankle=pos(j+2)
   const kneeZ=max(k.z,base.z+.21),end=max(ankle.z,kneeZ+.18)
   return z=>{
    const thigh=lerp(base.y+.109,k.y+.086,clamp((z-base.z)/(kneeZ-base.z),0,1))
    const calf=lerp(thigh,ankle.y+.088,clamp((z-kneeZ)/(end-kneeZ),0,1))
    return lerp(calf,.036,s(z,end,end+.23))
   }
  }):null
  const down=pelvis.clone().slerp(Q(),.78*hinge)
  for(let c=0;c<17;c++){
   const ids=dress[c],sign=c<9?-1:1,band=min(c,17-c)
   const {thigh,knee,ankle,shin,flex,calf}=band===0?front:legs[sign>0?1:0]
   const rise=s(flex,-.055,1.37),fold=s(flex,.3,1.45)
   const drag=s(-flex,.035,1.17),back=s(-calf,.08,1.55)
   const lead=[1,1,1,.78,.47,.18,0,0,0][band]
   const spread=[0,.59,.94,1,1,.95,.68,.37,.1][band]
   const trail=[0,0,0,0,.21,.65,.93,1,1][band]
   // At the top of a bridge the thighs line up with the trunk.
   // The lower panels must still wrap around each bent knee.
   const bendKnee=supine*s(flex-calf,.28,1.3)
   const pitch=max(0,flex)
   for(let row=0;row<ids.length;row++){
    const i=ids[row],r=bind[i],v=targets[i].copy(r)
    const u=s(row,0,12),w=s(row,0,4),hem=s(row,9,20)
    const d=-r.y
    // Cover the upper leg first. A rounded bend, centred on the knee,
    // changes to the shin direction below the patella for seated poses.
    if(lead>0&&(flex>0||bendKnee>0)){
     const along=d+1.28*rise
     const t=clamp((along-5.45)/5.9,0,1)
     const bend=s(along,4.35,6.78)
     const radius=lerp(max(.89,-r.z),1.05,fold)
     const angle=lerp(pitch,calf,bend)
     const ray=min(along,5.46)/5.46
     const y=thigh.y*ray+shin.y*t+radius*sin(angle)
     const z=thigh.z*ray+shin.z*t-radius*cos(angle)
     const weight=lead*s(row,-.42,1.94)*max(s(flex,0,.3),bendKnee)
     v.y=lerp(v.y,y,weight)
     v.z=lerp(v.z,z,weight)
     if(band===3||band===4){
      v.y-=(band===3?.93:.6)*fold*w
      v.z-=.58*fold*u
     }
    }
    if(!band){
     // Keep the lap covered when the open leaves spread. The short
     // central tab folds down between them, ending above the seat.
     const tab=s(row,1.5,4)*fold
     v.y-=1.86*tab;v.z-=.68*tab
    }
    const dx=lerp(sign*knee.x-.98,sign*ankle.x-.84,s(row,10,20))
    v.x+=sign*spread*max(-.14,dx)*s(row,0,10)
    v.x+=sign*spread*(.24*rise*w+.44*fold*u)
    if(band===1){
     const wrap=s(row,1,5)*(1-s(row,7,12))*fold
     v.x-=sign*(.72+.46*max(0,dx))*wrap
     v.y-=.56*wrap
    }
    v.z+=trail*(max(0,knee.z-.08)*u+max(0,ankle.z-knee.z-.4)*hem*.92)
    v.y+=trail*(1.21*drag*u+1.67*back*hem)
    v.x+=.12*sin(phase-.12*row)*hem
    v.z+=.085*sin(phase*2-.16*row+band*.21)*hem
    v.multiplyScalar(unit).applyQuaternion(pelvis).add(base)
    // In a hip hinge the back train remains under gravity. Blend away
    // from the pelvis progressively below the hip, allowing the fabric
    // to pool at floor height without lifting like a rigid fan.
    if(hinge>0&&band>=3){
     p0.copy(r).multiplyScalar(unit).applyQuaternion(down).add(base)
     v.y=lerp(v.y,max(.039,p0.y),u*hinge*s(band,2,6))
     v.z=lerp(v.z,p0.z,u*hinge*s(band,3,7))
    }
    if(prone&&band>=3){
     const top=max(support[0](v.z),support[1](v.z))
     const side=s(band,2,6)
     v.y=lerp(v.y,min(v.y,top-.065*(1-side)),prone*s(row,0,6)*side)
    }
    if(chair){
     const gather=s(row,4,20)*(1-s(band,7,10)*.15)*s(band,2,5)
     // The diamond at the back extends below its controlling seam.
     v.y+=.211*gather+.024*hem*s(band,4,6)*(1-s(band,6,8))
     v.x-=sign*.047*gather
     v.z-=.047*gather*s(band,5,8)
     const [x,y,z]=chair
     const side=s(band,1.8,4.4)*(1-s(band,5.3,7.5))
     const rear=s(band,4,6.33)
     const fall=s(y+.119-v.y,0,.126)
     // The top edge turns over the seat before the cloth falls down
     // either side. The centre-back panel clears the rear rail.
     if(side>0)v.x+=sign*max(0,.272-sign*(v.x-x))*side*fall
     if(band===3)v.x+=sign*max(0,.265-sign*(v.x-x))*fall*s(row,1,3)
     if(band===2)v.z-=max(0,v.z-z+.273)*fall*s(row,1,4)
     if(rear>0)v.z+=max(0,.271-(v.z-z))*rear*fall
    }
    if(v.y<.021){
     const depth=.021-v.y
     v.x+=sign*spread*depth*.55
     v.z+=depth*(trail-lead)*.48
     v.y=.021
    }
    clearWall(v,p.wall,.014)
   }
  }
  // Relax a seam towards its neighbors only when they pull apart.
  // Keep the lateral and rear clearances around the seat,
  // releasing the fold once the panel hangs below the chair.
  function relax(v,a,b,low,high,weight,pinZ){
   const w=weight*s(max(v.distanceTo(a),v.distanceTo(b)),low,high)
   if(!w)return
   p0.copy(a).lerp(b,.5)
   if(chair){
    p0.x=v.x
    if(pinZ)p0.z=lerp(p0.z,v.z,s(v.y,.25,.42))
   }
   v.lerp(p0,w)
  }
  // Soften the change in slope where neighboring strips run to a
  // different side of the knee or chair. Keep the front slit open.
  for(let pass=0;pass<9;pass++){
   for(let c=1;c<17;c++){
    const i=pass%2?17-c:c
    const ids=dress[i],band=min(i,17-i)
    for(let r=2;r<ids.length;r++){
     const row=pass%2?ids.length+1-r:r
     const v=targets[ids[row]]
     const pinZ=band===6||(band===2&&row<7)
     if(row<ids.length-1){
      relax(v,targets[ids[row-1]],targets[ids[row+1]],.042,.08,.7,pinZ)
     }
     if(band<2)continue
     const gain=.8*s(row,1,3)*(band===2?.2:1)
     relax(v,targets[dress[i-1][row]],targets[dress[i+1][row]],.078,.18,gain,pinZ)
    }
   }
  }
  for(const ids of dress)place(ids,pelvis)
  const flex=s(legs[0].flex,.15,1.55)
  const chain=Q().setFromEuler(new T.Euler(1.06*flex,0,-.57*flex))
  set(27,pelvis.clone().multiply(chain))
  set(28,pelvis.clone().multiply(chain))
 }
 // Locks follow the temples at the root and settle towards the collar.
 // The two long bow tails hang from a single fork fixed to the nape.
 function hair(p,phase,chest){
  const head=basis(10),top=pos(10),neck=pos(9)
  // In prone exercises the bow rests along the spine, then the
  // centre-back skirt seam, independent of the chest tilt.
  const prone=p.mat?s(V(0,0,1).applyQuaternion(chest).y,.5,.88):0
  const seam=dress[8]
  for(const ids of [...locks,...bow]){
   const tail=ids[0]<118
   for(const i of ids){
    const r=bind[i],v=targets[i],depth=bind[10].y-r.y
    v.subVectors(r,bind[10]).multiplyScalar(unit).applyQuaternion(head).add(top)
    p0.subVectors(r,bind[9]).multiplyScalar(unit).applyQuaternion(chest).add(neck)
    const mix=s(depth,.25,tail?4.8:2.65)
    v.lerp(p0,mix)
    const loose=tail?s(depth,2,12):.13*s(depth,1.3,3.5)
    if(tail&&!p.mat){
     p1.subVectors(r,bind[9]).multiplyScalar(unit).add(neck)
     p1.z=max(p1.z,v.z)
     v.lerp(p1,loose*.53)
    }
    v.x+=.039*loose*sin(phase-.2*depth)
    v.z+=.016*loose*(1+sin(phase*2-.21*depth))
    if(tail&&prone){
     let j=0
     while(j<seam.length-1&&targets[seam[j]].z<v.z)j++
     const a=j?targets[seam[j-1]]:neck,b=targets[seam[j]]
     const u=clamp((v.z-a.z)/max(.001,b.z-a.z),0,1)
     const y=lerp(a.y+(j?0:.081),b.y,u)+.043
     v.y=lerp(v.y,y,prone*s(depth,.62,3.8))
    }
    if(tail&&p.stool){
     const low=s(depth,1.4,7.1)
     v.z+=max(0,.284+.037*s(depth,7,12)-v.z)*low
    }
    clearWall(v,p.wall,.005)
    v.y=max(v.y,.016)
   }
   place(ids,tail?chest:head)
  }
 }
 function shawl(p,phase,chest){
  // Right shoulder ermine and the long attached strip are independent
  // of the arm's axial twist. Only the shoulder-to-elbow swing lifts it.
  const shoulder=pos(157),elbow=pos(162)
  p0.subVectors(bind[162],bind[157]).normalize().applyQuaternion(chest)
  p1.subVectors(elbow,shoulder).normalize()
  const high=s(p1.y,-.36,.88)
  const arm=Q().setFromUnitVectors(p0,p1).multiply(chest)
  const swing=chest.clone().slerp(arm,.84)
  const drop=chest.clone().slerp(arm,.15)
  if(!p.mat)drop.slerp(Q(),.51)
  for(const ids of fur){
   for(let row=0;row<ids.length;row++){
    const i=ids[row]
    p0.subVectors(bind[i],bind[157]).multiplyScalar(unit)
    p1.copy(p0).applyQuaternion(chest);p2.copy(p0).applyQuaternion(swing)
    const v=targets[i].lerpVectors(p1,p2,.43+.57*s(row,-.2,5.25)).add(shoulder)
    v.y=max(.018,v.y)
   }
   place(ids,swing)
  }
  // The short crystal trim can swivel freely in front of the shoulder.
  const crystal=Q().setFromEuler(new T.Euler(.095+.04*sin(phase),0,-.16))
  set(685,crystal.slerp(chest,p.mat?.91:.22))
  for(const ids of mantle){
   const start=ids[0]
   nodes[start].parent.getWorldPosition(p3)
   const anchor=[665,664,652,662][start-690]
   p0.subVectors(bind[start],bind[anchor]).multiplyScalar(unit).applyQuaternion(swing)
   p3.add(p0)
   for(let row=0;row<ids.length;row++){
    const i=ids[row]
    const v=targets[i].subVectors(bind[i],bind[start]).multiplyScalar(unit).applyQuaternion(drop).add(p3)
    const w=s(row,0,17)
    v.x+=.026*w*sin(phase-.1*row)
    if(!p.mat){
     v.x+=w*(.011-.148*high)
     v.z+=w*.037
    }
    if(p.stool){
     const clear=s(.61-v.y,0,.15)
     v.x+=max(0,.265-v.x)*clear
    }
    v.z+=.019*w*sin(phase*2-.11*row)
    clearWall(v,p.wall,.013)
    v.y=max(.03,v.y)
   }
   place(ids,drop)
  }
 }
 return (p,id,t,phase)=>{
  phase=Number.isFinite(phase)?phase:0
  const pelvis=basis(5),chest=basis(8)
  skirt(p,phase,pelvis,pos(202).lerp(pos(197),.5))
  hair(p,phase,chest)
  shawl(p,phase,chest)
 }
}
