// Run with optional local J_Bip GLBs. Fixtures stay in memory.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {importModel} from '../mini/beat-import.js'

const load=async data=>(await importModel(new Blob([data]))).bones
const jsonOf=raw=>JSON.parse(raw.subarray(20,20+raw.readUInt32LE(12)))
const base=await readFile(new URL('../mini/lab/coach.glb',import.meta.url))
const bones=await load(base)
const sections=['Proximal','Intermediate','Distal']
const digits=[]
for(const side of ['left','right'])for(const finger of ['Thumb','Index','Middle','Ring','Little']){
 const labels=finger==='Thumb'?['Metacarpal','Proximal','Distal']:sections
 for(const [i,label] of labels.entries()){
  const name=side+finger+label,cap=side==='left'?'Left':'Right'
  digits.push({name,node:bones[name],old:side+finger+sections[i],
   jBip:'J_Bip_'+cap[0]+'_'+finger+(i+1),
   mixamo:'mixamorig:'+cap+'Hand'+(finger==='Little'?'Pinky':finger)+(i+1)})
 }
}
for(const raw of [base,await readFile(new URL('../mini/lab/coach-male.glb',import.meta.url)),
 ...await Promise.all(process.argv.slice(2).map(path=>readFile(path)))]){
 const ids=await load(raw),{nodes}=jsonOf(raw)
 for(const {name,jBip} of digits)assert.equal(nodes[ids[name]]?.name,jBip,name)
}

// Replace only GLB JSON. The skin, binary payload and node numbers stay intact.
async function fixture(change){
 const json=jsonOf(base)
 change(json)
 const data=Buffer.from(JSON.stringify(json)),length=Math.ceil(data.length/4)*4
 const raw=Buffer.concat([base.subarray(0,20),data,Buffer.alloc(length-data.length,32),
  base.subarray(20+base.readUInt32LE(12))])
 raw.writeUInt32LE(raw.length,8)
 raw.writeUInt32LE(length,12)
 return load(raw)
}
for(const scheme of ['name','old','mixamo','vrm0','vrm1']){
 const mapped=await fixture(json=>{
  for(const d of digits)json.nodes[d.node].name=d[scheme]||'joint'+d.node
  if(scheme==='vrm0')json.extensions={VRM:{humanoid:{
   humanBones:digits.map(({old,node})=>({bone:old,node}))}}}
  if(scheme==='vrm1')json.extensions={VRMC_vrm:{humanoid:{
   humanBones:Object.fromEntries(digits.map(({name,node})=>[name,{node}]))}}}
 })
 assert.deepEqual(mapped,bones,scheme)
}
const body=await fixture(({nodes})=>{for(const d of digits)delete nodes[d.node].name})
const expected={...bones}
for(const {name} of digits)delete expected[name]
assert.deepEqual(body,expected)
const partial=await fixture(({nodes,skins})=>{
 // Cross-hand names, a broken chain and a non-skinned tip are optional.
 const a=nodes[bones.rightLittleProximal],b=nodes[bones.leftLittleProximal]
 const temp=a.name
 a.name=b.name
 b.name=temp
 delete nodes[bones.leftIndexIntermediate].name
 for(const skin of skins)skin.joints=skin.joints.filter(i=>i!==bones.rightThumbDistal)
})
for(const {name} of digits){
 if(!/Little|leftIndex(Intermediate|Distal)|rightThumbDistal/.test(name))expected[name]=bones[name]
}
assert.deepEqual(partial,expected)
console.log('Finger import passed: 30 joints, J_Bip GLBs, Mixamo, VRM 0/1 metadata, missing and malformed digits')
