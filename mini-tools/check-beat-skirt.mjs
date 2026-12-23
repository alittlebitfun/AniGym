// In-memory fixture for a single glTF skirt primitive sharing a body buffer.
import assert from 'node:assert/strict'
import * as T from 'three'
import {importSkirt} from './lab/import-skirt.js'

function fixture(){
 const scene=new T.Group(),hips=new T.Bone(),bones={hips},helpers=[]
 scene.add(hips)
 for(const side of ['left','right']){
  const thigh=new T.Bone(),knee=new T.Bone(),helper=new T.Bone()
  thigh.position.x=side==='left'?-.08:.08
  knee.position.y=-.38
  helper.name='J_Sec_'+side+'_SkirtFront'
  helpers.push(helper)
  hips.add(thigh);thigh.add(knee,helper)
  bones[side+'UpperLeg']=thigh
  bones[side+'LowerLeg']=knee
 }
 const geometry=new T.BufferGeometry(),attr=(key,n,Type=T.Float32BufferAttribute)=>{
  const a=new Type(new Array(16*n).fill(0),n)
  geometry.setAttribute(key,a)
  return a
 }
 const pos=attr('position',3),idx=attr('skinIndex',4,T.Uint16BufferAttribute),w=attr('skinWeight',4)
 for(let i=2;i<14;i++){
  pos.setXYZ(i,i<8?-.08:.08,i%2?.08:-.16,-.10)
  idx.setX(i,i<8?1:2);w.setX(i,1)
 }
 geometry.setIndex(Array.from({length:12},(_,i)=>i+2))
 const mesh=new T.SkinnedMesh(geometry,new T.MeshBasicMaterial())
 mesh.material.name='Bottoms_01_CLOTH'
 scene.add(mesh);scene.updateMatrixWorld(true)
 mesh.bind(new T.Skeleton([hips,...helpers]))
 return {scene,mesh,bones,helpers,geometry}
}
for(const mutate of [
 f=>{f.mesh.material.name='Hair'},
 f=>{f.helpers[0].name='J_Sec_L_CoatSkirtSide'},
 f=>{f.geometry.attributes.skinWeight.array.fill(0)},
 f=>{f.geometry.attributes.position.setY(2,-.7)},
 f=>{f.geometry.setIndex(new Array(60003).fill(0))}
]){
 const f=fixture();mutate(f)
 assert.equal(importSkirt(f,f.bones),null)
 assert.equal(f.mesh.geometry,f.geometry)
}
const f=fixture(),show=importSkirt(f,f.bones)
const before=f.geometry.attributes.position
const {position,skinWeight}=f.mesh.geometry.attributes
assert.equal(position.count,12)
assert.equal(before.count,16)
const point=i=>new T.Vector3().fromBufferAttribute(position,i)
show()
const neutral=point(0),band=point(1)
for(const dir of ['left','right']){
 const leg=f.bones[dir+'UpperLeg']
 const selected=dir==='left'?0:6
 leg.rotation.x=Math.PI/2
 show()
 assert.ok(point(selected).z<neutral.z-.10,'front panel extends over the lifted thigh')
 assert.ok(point(selected).y>.04,'raised front hem')
 assert.ok(Math.abs(point(6-selected).y-neutral.y)<1e-6,'other thigh stays covered')
 assert.ok(point(1).equals(band),'waistband stays anchored')
 leg.rotation.x=0;show()
 assert.ok(point(0).equals(neutral),'no drift after lowering knee')
}
f.bones.rightUpperLeg.rotation.z=.4
show()
assert.ok(point(6).x>.10,'side step opens the hem')
assert.ok(Math.abs(before.getX(8)-.08)<1e-6,'shared source buffer unchanged')
for(let i=0;i<position.count;i++)assert.ok(Math.abs(new T.Vector4().fromBufferAttribute(skinWeight,i).manhattanLength()-1)<1e-6)
console.log('Imported skirt: panel isolation, bounds, bilateral knee lifts, return and side step passed.')
