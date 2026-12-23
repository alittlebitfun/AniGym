import * as T from 'three'
import {resolve3D} from '../../mini/characters.js'
const V=(...a)=>new T.Vector3(...a)
const white=new T.MeshStandardMaterial({color:0xf6ebff,roughness:.51})
const violet=new T.MeshStandardMaterial({color:0x655091})
function detail(o,g,m,x,y,z){
 const mesh=new T.Mesh(g,m)
 mesh.position.set(x,y,z);o.add(mesh);return mesh
}
function accessory(head){
 for(const s of [-1,1]){
  const line=new T.CatmullRomCurve3([V(.082*s,.134,.004),V(.114*s,.182,.014),V(.095*s,.232,.035),V(.111*s,.272,.035)])
  for(let i=0;i<9;i++){
   const a=line.getPoint(i/9),b=line.getPoint((i+1)/9)
   const taper=j=>.029*Math.pow(1-j/9,.77)
   const mid=a.clone().lerp(b,.5)
   const h=detail(head,new T.CylinderGeometry(taper(i+1)*.91,taper(i),a.distanceTo(b)+.0015,12),white,...mid.toArray())
   h.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize())
  }
 }
 const jewel=new T.Group();head.add(jewel);jewel.position.set(-.092,.104,-.073);jewel.rotation.y=.64
 for(let i=0;i<6;i++){
  const t=i*Math.PI/3
  detail(jewel,new T.TorusGeometry(.011,.0026,6,20),violet,.012*Math.cos(t),.012*Math.sin(t),0)
 }
 detail(jewel,new T.OctahedronGeometry(.009),white,0,0,-.003)
}
export function rig(root,kit){
 const bone=n=>root.getObjectByName('J_Bip_'+n)
 const neck=bone('C_Neck'),neckZ=neck.position.z
 const hip=bone('C_Hips'),head=bone('C_Head'),chest=bone('C_Chest')
 const {hair,shoes}=resolve3D(kit)
 if(hair.horns)accessory(head)
 const base=hip.position.clone()
 const world=o=>o.getWorldPosition(V())
 const legs=[-1,1].map(s=>{
   const side=s===1?'R_':'L_',b=n=>bone(side+n)
   const thigh=b('UpperLeg'),shin=b('LowerLeg'),foot=b('Foot'),upper=b('UpperArm'),fore=b('LowerArm'),hand=b('Hand')
   trainer(foot,s,shoes)
   const ankle=world(foot)
   const shadow=new T.Mesh(new T.PlaneGeometry(.29,.45),new T.ShaderMaterial({
     transparent:true,depthWrite:false,
     vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
     fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.22,.15,.36,.31*(1.-smoothstep(.05,.5,length(v))));}'
   }))
   shadow.rotation.x=-Math.PI/2;root.add(shadow)
   const rest=[shin,foot,fore,hand].map(o=>o.position.clone().normalize())
   const fingers=['Index','Middle','Ring','Little'].flatMap(n=>[1,2,3].map(i=>b(n+i)))
   return {s,thigh,shin,foot,upper,fore,hand,ankle,rest,fingers,shadow}
 })
 function aim(o,from,direction){
  const local=direction.applyQuaternion(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).normalize()
  o.quaternion.setFromUnitVectors(from,local)
 }
 const spine=bone('C_Spine')
 const q=angles=>new T.Quaternion().setFromEuler(new T.Euler(...(Array.isArray(angles)?angles:[angles||0,0,0])))
 const zero=legs.map(l=>l.upper.position.clone())
 const absolute=(o,r)=>o.quaternion.copy(o.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(r)
 function solve(one,two,tip,target,bend,dirs){
   const start=world(one), goal=V(...target), axis=goal.clone().sub(start)
   const a=two.position.length(),b=tip.position.length(),len=T.MathUtils.clamp(axis.length(),Math.abs(a-b)+.00001,a+b-.00001)
   axis.normalize()
   const pole=bend.clone().sub(start)
   pole.addScaledVector(axis,-pole.dot(axis))
   if(pole.lengthSq()<.000001)pole.crossVectors(axis,Math.abs(axis.x)<.9?V(1,0,0):V(0,0,1))
   const dist=(a*a-b*b+len*len)/(2*len)
   const first=axis.clone().multiplyScalar(dist).addScaledVector(pole.normalize(),Math.sqrt(Math.max(0,a*a-dist*dist)))
   const last=axis.multiplyScalar(len).sub(first)
   aim(one,dirs[0],first)
   aim(two,dirs[1],last.clone())
   return last.normalize()
 }
 function apply(p){
   neck.position.z=neckZ+(p.neckShift||0)
   hip.position.fromArray(p.hip)
   hip.quaternion.copy(q(p.rot))
   spine.quaternion.copy(q(p.spine))
   chest.quaternion.copy(q(p.chest))
   head.quaternion.copy(q(p.head))
   for(const [i,l] of legs.entries()){
    const {s,upper,fore,hand,thigh,shin,foot,shadow,rest,fingers}=l
    upper.position.copy(zero[i])
    if(p.shoulders)upper.position.add(V(...p.shoulders[i]))
    const knee=p.knees?.[i]?V(...p.knees[i]):world(thigh).add(V(s*.12,0,-1).applyQuaternion(hip.quaternion))
    solve(thigh,shin,foot,p.feet[i],knee,rest)
    absolute(foot,q(p.shoes?.[i]))
    shadow.visible=!p.mat&&p.feet[i][1]<.22
    shadow.position.set(p.feet[i][0],.002,p.feet[i][2]-.04)
    const elbow=p.elbows?.[i]?V(...p.elbows[i]):world(upper).add(V(s*.2,-.3,.5).applyQuaternion(hip.quaternion))
    const arm=solve(upper,fore,hand,p.wrists[i],elbow,rest.slice(2))
    const x=(p.hands?.[i]?V(...p.hands[i]):arm.clone()).normalize().multiplyScalar(s)
    const y=(p.palms?.[i]?V(...p.palms[i]):V(-s,0,0)).negate()
    const z=V().crossVectors(x,y)
    if(z.lengthSq()<.0001)z.crossVectors(x,Math.abs(x.y)<.9?V(0,1,0):V(0,0,1))
    z.normalize();y.crossVectors(z,x)
    const wrist=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
    // Distribute pronation along the forearm instead of twisting at the hand.
    const down=arm.clone().multiplyScalar(s)
    const offset=new T.Quaternion().setFromUnitVectors(x,down)
    const pose=offset.multiply(wrist).multiply(new T.Quaternion().setFromUnitVectors(rest[3],V(s,0,0)))
    fore.quaternion.slerp(fore.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(pose),.55)
    absolute(hand,wrist)
    for(const f of fingers)f.rotation.z=-s*(p.curl?.[i]??p.curl??.18)
   }
 }
 return function animate(id,u){
  if(typeof id==='object')return apply(id)
  neck.position.z=neckZ
  spine.rotation.set(0,0,0)
  legs.forEach((l,i)=>{l.upper.position.copy(zero[i]);l.shadow.visible=true})
  const bend=id===0?u:0,rise=id===2?u:0
  hip.position.copy(base)
  hip.position.y+=-(id===0?.012:.003)-.276*bend+.055*rise
  hip.position.z+=.019+.209*bend-.019*rise
  hip.rotation.set(-.46*bend,0,0)
  chest.rotation.set(-.06*bend,0,0)
  head.rotation.set(.31*bend,0,0)
  for(const {s,thigh,shin,foot,upper,fore,hand,ankle,rest,fingers,shadow} of legs){
   const A=world(thigh)
   const B=ankle.clone().add(V(s*(id===0?.105:.052),.055*rise,-.019*rise))
   shadow.position.set(B.x,.002,B.z-.04-.045*rise)
   const dir=B.clone().sub(A),len=dir.length()
   dir.normalize()
   const a=shin.position.length(),b=foot.position.length(),h=(a*a-b*b+len*len)/(2*len)
   const pole=V(s*(id===0?.25:.06),0,-1)
   pole.addScaledVector(dir,-pole.dot(dir)).normalize()
   const knee=A.clone().addScaledVector(dir,h).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-h*h)))
   aim(thigh,rest[0],knee.clone().sub(A))
   aim(shin,rest[1],B.sub(knee))
   foot.quaternion.copy(shin.getWorldQuaternion(new T.Quaternion()).invert()).multiply(new T.Quaternion().setFromEuler(new T.Euler(-.36*rise,-s*.09,0)))
   let a1=.1+.21*rise,a2=.27,spread=.16
   if(id===0){a1=.16+1.25*u;a2=.33+1.23*u}
   if(id===1){a1=.034;a2=.25+2.04*u}
   if(id===3){
     aim(upper,rest[2],V(s*.86,-.52,.43*u-.28))
     aim(fore,rest[3],V(s*.16,.88,-.58+.66*u))
   }else if(id===4){
     const angle=.16+1.34*u
     aim(upper,rest[2],V(s*Math.sin(angle),-Math.cos(angle),-.16))
     aim(fore,rest[3],V(s*Math.sin(angle),-Math.cos(angle),-.35))
   }else{
     aim(upper,rest[2],V(s*spread,-Math.cos(a1),-Math.sin(a1)))
     aim(fore,rest[3],V(s*(id===1?.07:.05),-Math.cos(a2),-Math.sin(a2)))
   }
   hand.rotation.set(0,0,0)
   for(const f of fingers)f.rotation.z=-s*(id===1?.92:.2)
  }
 }
}

// Athletic shoe in foot-bone coordinates. The sole rolls about the toes.
export function trainer(foot,s,shoes){
 const violet=new T.MeshStandardMaterial({color:shoes.accent})
 const trim=new T.MeshStandardMaterial({color:shoes.trim})
 const base=new T.MeshStandardMaterial({color:0x32274f})
 function form(rows,m){
  const pos=[],tri=[],N=32
  for(let j=0;j<rows.length;j++){
   const [y,w,z,depth]=rows[j]
   for(let i=0;i<N;i++){
    const a=i*2*Math.PI/N
    pos.push(w*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.84*(1-.08*Math.cos(a)),y,z+depth*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.8)
    const k=j*N+i,l=j*N+(i+1)%N
    if(j)tri.push(k-N,l-N,k,l-N,l,k)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setIndex(tri);geo.computeVertexNormals()
  return detail(foot,geo,m,0,-.137,0)
 }
 form([[.002,0,-.04,0],[.002,.045,-.04,.118],[.01,.049,-.04,.122],[.017,.049,-.04,.122]],base)
 form([[.013,.049,-.04,.122],[.023,.052,-.04,.121],[.036,.05,-.04,.12]],white)
 form([[.035,.05,-.04,.121],[.04,.05,-.04,.121],[.042,.048,-.04,.12]],trim)
 form([[.041,.049,-.04,.12],[.06,.047,-.04,.116],[.074,.046,-.03,.102],[.081,.044,-.012,.084],[.103,.041,0,.067],[.125,.038,.009,.054],[.133,.032,.009,.049],[.13,.001,.009,.001]],white)
 form([[.11,.041,.005,.061],[.117,.042,.005,.06],[.126,.041,.009,.055],[.132,.038,.009,.05]],violet)
 for(let i=0;i<4;i++){
  const lace=detail(foot,new T.CapsuleGeometry(.0027,.045,4,8),trim,0,-.057+i*.0075,-.11+.016*i)
  lace.rotation.z=1.57
 }
 for(let i=0;i<2;i++){
  const mark=detail(foot,new T.BoxGeometry(.006,.044,.012),violet,.045*s,-.071,-.025+i*.022)
  mark.rotation.x=.7
 }
}
