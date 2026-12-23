import assert from 'node:assert/strict'
import * as T from 'three'
import {importSleeve} from './lab/import-sleeve.js'

// The shirt and the skin share glTF attributes, but not their index ranges.
// Include an unreferenced vertex beyond the fingers and a thumb-bound seam.
function fixture(){
 const scene=new T.Group(),bones={}
 for(const [key,x,y] of [
  ['neck',0,1.4],['rightUpperArm',.15,1.3],['leftUpperArm',-.15,1.3],
  ['leftLowerArm',-.31,1.3],['leftHand',-.55,1.3],['leftMiddleProximal',-.61,1.3],
  ['leftThumbProximal',-.59,1.28]]){
  const o=bones[key]=new T.Bone()
  o.position.set(x,y,0)
  scene.add(o)
 }
 const skeleton=new T.Skeleton([bones.leftLowerArm,bones.leftHand,bones.leftThumbProximal])
 const p=[0,1.36,-.063,-.70,1.3,0],indices=[0,0,0,0,1,0,0,0]
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4
  p.push(-.625,1.3+.03*Math.cos(a),.03*Math.sin(a))
  indices.push(j%2+1,0,0,0)
 }
 const position=new T.Float32BufferAttribute(p,3)
 const skinIndex=new T.Uint16BufferAttribute(indices,4)
 const skinWeight=new T.Float32BufferAttribute(indices.map((_,i)=>+(i%4===0)),4)
 function add(name,index){
  const g=new T.BufferGeometry()
  g.setAttribute('position',position)
  g.setAttribute('skinIndex',skinIndex)
  g.setAttribute('skinWeight',skinWeight)
  g.setIndex(index)
  const mesh=new T.SkinnedMesh(g,new T.MeshBasicMaterial({name}))
  scene.add(mesh)
  mesh.bind(skeleton)
  return mesh
 }
 const skin=add('Body',[1,1,1]),shirt=add('jacket',[0,2,3,4,5,6,7,8,9])
 scene.updateMatrixWorld(true)
 return {scene,bones,skin,shirt,apply(){importSleeve({scene},bones)}}
}
const test=fixture(),original=test.skin.geometry.attributes
test.apply()
const changed=test.shirt.geometry.attributes
assert.notEqual(changed.position,original.position)
assert.ok(changed.position.getZ(0)<-.066&&original.position.getZ(0)>-.064)
assert.equal(changed.position.getX(1),original.position.getX(1))
for(let i=2;i<10;i++){
 assert.ok(Math.abs(changed.position.getX(i)+.553)<1e-6)
 assert.equal(original.position.getX(i),-.625)
 assert.equal(changed.skinIndex.getX(i),0)
 assert.notEqual(original.skinIndex.getX(i),0)
}
for(const skip of [
 x=>{x.skin.geometry=x.shirt.geometry},
 x=>{x.shirt.geometry.morphAttributes.position=[x.shirt.geometry.attributes.position]},
 x=>{x.shirt.material.name='cape'},
 x=>{x.skin.material.name='hat'},
 x=>{x.skin.material.name='Face_SKIN'},
 x=>{x.shirt.geometry.setIndex(new T.Uint16BufferAttribute(new Uint16Array(1000000),1))}
]){
 const x=fixture(),g=x.shirt.geometry
 const {position,skinIndex}=g.attributes
 skip(x)
 x.apply()
 assert.equal(g.attributes.position,position)
 assert.equal(g.attributes.skinIndex,skinIndex)
}
console.log('Imported sleeves: neckline, wrist clearance, thumb weights, shared buffers and guard rails passed')
