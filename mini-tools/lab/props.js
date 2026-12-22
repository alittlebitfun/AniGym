import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
export function equipment(root){
 const chair=new T.Group(),wall=new T.Group(),mat=new T.Group(),pillow=new T.Group(),towel=new T.Group()
 root.add(chair,wall,mat,pillow,towel)
 const add=(group,geo,color,x,y,z,opacity=1)=>{
   const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1}))
   mesh.position.set(x,y,z);group.add(mesh);return mesh
 }
 const block=(g,w,h,d,c,x,y,z,r=.012,o=1)=>add(g,new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z,o)
 const legs=[],back=[]
 for(const i of [-1,1]){
  for(const j of [-1,1])legs.push(block(chair,.026,1,.026,0x584677,.192*i,-.24,.18*j))
  back.push(block(chair,.024,.46,.028,0x584677,.193*i,.204,.19))
 }
 block(chair,.46,.045,.44,0x9387c6,0,-.024,0,.02)
 back.push(block(chair,.46,.148,.035,0xa99dd6,0,.375,.19,.016,.67))
 block(wall,1.24,2,.024,0x8a81cd,0,1,-.012,.012,.16)
 for(const x of [-.62,.62])block(wall,.012,2,.018,0x9787ca,x,1,0)
 for(const y of [.08,.48,.88,1.28,1.68])block(wall,1.24,.005,.005,0xada4da,0,y,0,.001,.5)
 block(mat,.84,.024,2.25,0xb2a8de,0,-.014,0)
 for(const x of [-.39,.39])block(mat,.006,.003,2.17,0xefeaff,x,0,0)
 block(pillow,.38,.06,.32,0xf1eafa,0,-.03,0,.03)
 const cords=Array.from({length:3},()=>add(towel,new T.CylinderGeometry(.013,.013,1,10),0x1aafa3,0,0,0))
 function link(m,a,b){
  m.position.lerpVectors(a,b,.5)
  m.scale.y=a.distanceTo(b)
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
 }
 const band=add(root,new T.BoxGeometry(.019,1,.012),0x00b9ac,0,0,0)
 const straps=[band,band.clone()]
 root.add(straps[1])
 const weights=[-1,1].map(()=>{
  const g=new T.Group();root.add(g)
  add(g,new T.CylinderGeometry(.013,.013,.185,16),0x5b5974,0,0,0)
  for(const k of [-1,1]){
   add(g,new T.CylinderGeometry(.057,.057,.04,8),0xd84161,0,k*.088,0)
   add(g,new T.CylinderGeometry(.052,.052,.008,8),0x3e325e,0,k*.111,0)
   add(g,new T.CylinderGeometry(.021,.021,.009,12),0xffac9e,0,k*.113,0)
  }
  return g
 })
 return p=>{
  straps[1].visible=!!p.footBand
  band.visible=!!p.band
  for(const g of weights)g.visible=!!p.weight
  if(p.weight||p.band){
   const grips=p.grips||p.wrists.map((w,i)=>{
    const v=new T.Vector3(...w)
    const dir=p.hands?new T.Vector3(...p.hands[i]):v.clone().sub(new T.Vector3(...p.elbows[i]))
    return v.addScaledVector(dir.normalize(),.068).addScaledVector(new T.Vector3(...p.palms[i]),.018)
   })
   if(p.footBand)straps.forEach((strand,i)=>{
    const [x,,z]=p.feet[i]
    link(strand,grips[i],new T.Vector3(x,.008,z-.074))
   })
   else if(p.band)link(band,...grips)
   else weights.forEach((g,i)=>{
    g.position.copy(grips[i])
    g.rotation.set(...(p.weight==='curl'?[0,0,Math.PI/2]:[Math.PI/2,0,0]))
   })
  }
  const place=(group,data)=>{
   group.visible=!!data
   if(data){group.position.set(...data.slice(0,3));group.rotation.y=data[3]||0}
  }
  place(chair,p.chair);place(pillow,p.pillow)
  if(p.chair)for(const m of back)m.visible=!p.stool
  if(p.chair)for(const l of legs){l.position.y=-p.chair[1]/2;l.scale.y=p.chair[1]}
  wall.visible=Number.isFinite(p.wall);wall.position.z=p.wall||0
  mat.visible=!!p.mat
  if(p.mat){mat.position.set(p.target?.[0]||0,0,p.target?.[2]||0);mat.rotation.y=p.matYaw||0}
  towel.visible=!!p.towel
  if(p.towel){
   const tips=p.feet.map(([x,y,z],i)=>new T.Vector3(x+(i?.048:-.048),y+.04,z-.15))
   tips.forEach((b,i)=>link(cords[i],new T.Vector3(...p.wrists[i]),b))
   link(cords[2],...tips)
  }
 }
}
