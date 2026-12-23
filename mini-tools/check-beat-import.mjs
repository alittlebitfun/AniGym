import assert from 'node:assert/strict'
import {zipSync} from 'three/addons/libs/fflate.module.js'
import {readFile} from 'node:fs/promises'
import {importModel} from '../mini/beat-import.js'
import {analyse} from '../mini/beat-analysis.js'
import {arrange,autoChart} from '../mini/rhythm-auto.js'
import {motionAt} from '../mini/rhythm-chart.js'

// Exercise browser-side bone mapping using the project's redistributable
// coach. These are minimal metadata fixtures, not full VRM exports.
const base=await readFile(new URL('../mini/lab/coach.glb',import.meta.url))
const {bones}=await importModel(new Blob([base]))
function fixture(change){
 const end=20+base.readUInt32LE(12),json=JSON.parse(base.subarray(20,end))
 change(json)
 const raw=Buffer.from(JSON.stringify(json)),size=Math.ceil(raw.length/4)*4
 const result=Buffer.concat([base.subarray(0,20),raw,Buffer.alloc(size-raw.length,32),base.subarray(end)])
 result.writeUInt32LE(result.length,8);result.writeUInt32LE(size,12)
 return result
}
const vrm=version=>fixture(j=>{
 const pairs=Object.entries(bones)
 for(const [,id] of pairs)j.nodes[id].name='joint'+id
 j.extensions=version?{VRMC_vrm:{humanoid:{humanBones:Object.fromEntries(pairs.map(([name,node])=>[name,{node}]))}}}
  :{VRM:{humanoid:{humanBones:pairs.map(([bone,node])=>({bone,node}))}}}
})
const mixamo=fixture(j=>{
 for(const [name,id] of Object.entries(bones)){
  const s=name.replace('UpperArm','Arm').replace('LowerArm','ForeArm').replace('UpperLeg','UpLeg').replace('LowerLeg','Leg')
  j.nodes[id].name='mixamorig:'+s[0].toUpperCase()+s.slice(1)
 }
})
for(const raw of [vrm(1),vrm(0),mixamo])assert.deepEqual((await importModel(new Blob([raw]))).bones,bones)
for(const change of [j=>j.images[0].uri='https://example.invalid/t.png',j=>j.skins=[],j=>j.nodes[bones.head].children=[bones.hips]]){
 await assert.rejects(importModel(new Blob([fixture(change)])),/external|skeleton|hierarchy/)
}
// Sketchfab indices must not shadow literal names or swap Mixamo's Leg.
const numbered=fixture(j=>{
 const labels={UpperArm:'arm',LowerArm:'elbow',Hand:'wrist',UpperLeg:'leg',LowerLeg:'knee',Foot:'ankle'}
 for(const [key,id] of Object.entries(bones)){
  const side=key.match(/^(left|right)/)?.[0]||'',part=key.slice(side.length)
  j.nodes[id].name=(labels[part]?side+' '+labels[part]:key)+'_0'+id
 }
})
assert.deepEqual((await importModel(new Blob([numbered]))).bones,bones)
for(const [change,reason] of [[j=>j.meshes=[],/empty-model/],[j=>j.skins=[],/skeleton-static/],
 [j=>j.nodes[bones.head].name='unmapped',/^Error: skeleton$/]]){
 await assert.rejects(importModel(new Blob([fixture(change)])),reason)
}

// A local glTF with a percent-encoded texture path, in a nested folder.
const zipped=entries=>importModel(Object.assign(new Blob([zipSync(entries,{level:0})]),{name:'model.zip'}))
const end=20+base.readUInt32LE(12),j=JSON.parse(base.subarray(20,end))
const bin=base.subarray(end+8,end+8+j.buffers[0].byteLength)
const image=j.images[0],view=j.bufferViews[image.bufferView]
const offset=view.byteOffset||0
const pack={'model/scene.bin':bin,'model/textures/map 1.png':bin.subarray(offset,offset+view.byteLength)}
j.buffers[0].uri='scene.bin'
delete image.bufferView
const archive=uri=>{
 image.uri=uri
 return zipped({...pack,'model/scene.gltf':Buffer.from(JSON.stringify(j))})
}
const merged=await archive('textures/map%201.png')
assert.deepEqual(merged.bones,bones)
const bytes=Buffer.from(merged.bytes)
const embedded=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)))
assert.equal(embedded.images[0].uri,undefined)
assert.equal(embedded.buffers[0].uri,undefined)
for(const uri of ['../scene.bin','https://example.invalid/test.png','missing.png','%2e%2e/test.png']){
 await assert.rejects(archive(uri),/external/)
}
await assert.rejects(zipped({'../file.glb':base}),/archive/)
await assert.rejects(zipped({'one.glb':base,'two.glb':base}),/multi-model/)
await assert.rejects(zipped({'model.fbx':new Uint8Array(1)}),/fbx/)

// Folder input is the same in-memory package as a ZIP. No test avatar files required.
const folderSample=(path,data)=>Object.assign(new Blob([data]),{name:path.split('/').pop(),webkitRelativePath:'local/'+path})
assert.deepEqual((await importModel([folderSample('rig.glb',numbered)])).bones,bones)
await assert.rejects(importModel([folderSample('invalid.pmx',new Uint8Array(24))]),/pmx/)
await assert.rejects(importModel([folderSample('nested/../rig.glb',base)]),/archive/)
await assert.rejects(importModel([folderSample('rig.glb',base),folderSample('rig.glb',base)]),/archive/)
await assert.rejects(importModel([folderSample('rig.fbx',new Uint8Array(4))]),/fbx/)
await assert.rejects(importModel([{size:81000000}]),/model-size/)

// Shared hair strand positions are only counted once. Draw budgets still apply.
const locks=count=>fixture(j=>{
 const mesh=j.meshes.at(-1)
 mesh.primitives=Array(count).fill({...mesh.primitives[0],indices:j.meshes[0].primitives[0].indices})
})
assert.equal((await importModel(new Blob([locks(110)]))).template,'female')
await assert.rejects(importModel(new Blob([locks(1025)])),/complexity/)
for(const paint of [{baseColorFactor:[1,.2,.3,1]},{baseColorTexture:{index:0}}]){
 const painted=fixture(j=>Object.assign(j.materials.find(m=>m.name.includes('_Body_')).pbrMetallicRoughness,paint))
 assert.equal((await importModel(new Blob([painted]))).template,undefined)
}
const samples=new Float32Array(44100*60),truth=[]
for(let i=0;i<120;i++){
 const at=.12+i*.5+.042*Math.sin(i*.09)
 truth.push(at)
 for(let j=0;j<1500;j++)samples[Math.round(44100*at)+j]=Math.sin(j*.17)*Math.exp(-j/300)
}
const result=analyse(samples,44100),plan=arrange(result)
const residual=f=>truth.reduce((s,t,i)=>s+Math.abs(t-f(i*plan.beat+result.phase)),0)/truth.length
assert.ok(residual(plan.align)<residual(x=>x))
for(const speed of [1,.75,.5]){
 const song=autoChart(plan,speed)
 for(const n of song.notes){
  const {time,d}=motionAt(song,n.at)
  assert.ok(Math.abs(time/d%1-.5)<1e-6)
 }
}
console.log('Mapping fixtures, invalid files, drift correction and peak timing passed')
const origin=process.argv[2]
if(!origin)process.exit(0)
assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname))
const {chromium}=await import('playwright')
const br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader','--mute-audio']})
try{
 const p=await br.newPage()
 const errors=[],sent=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(r.method()!=='GET'||r.url().includes('local-test'))sent.push(r.url())})
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 for(const lang of ['zh','en','ja']){
  await p.goto(origin+'/mini/?lang='+lang)
  await p.waitForSelector('.beatHome')
  for(const width of [320,390,768,1280]){
   await p.setViewportSize({width,height:840})
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
 }
 for(const [key,id] of [['Easy','chair'],['Hard','interval']]){
  await p.click('[data-op=guide'+key+']')
  assert.equal(new URL(p.url()).searchParams.get('course'),id)
  await p.goBack()
 }
 await p.click('[data-op=beatShelf]')
 await p.waitForSelector('.labPair')
 await p.goto(origin+'/mini/?lang=zh')
 await p.click('.beatHome [data-track=auto]')
 await p.click('[data-demo]')
 await p.waitForSelector('.bmResult')
 await p.click('.bmControls summary')
 await p.click('[data-half]')
 assert.equal(Number(await p.inputValue('[data-bpm]')),60)
 await p.click('[data-double]')
 assert.equal(Number(await p.inputValue('[data-bpm]')),120)
 const viewerRequests=()=>p.evaluate(()=>performance.getEntriesByType('resource').filter(x=>x.name.endsWith('/lab/viewer.js')).length)
 assert.equal(await viewerRequests(),0)
 for(const [name,buffer] of [['a.vrm',vrm(1)],['b.vrm',vrm(0)],['c.glb',mixamo],['d.zip',Buffer.from(zipSync({'rig.glb':numbered},{level:1}))]]){
  await p.setInputFiles('[data-model]',{name:'local-test-'+name,mimeType:'application/octet-stream',buffer})
  await p.waitForFunction(name=>document.querySelector('[data-model-status]').textContent.includes(name),name)
  if(name==='a.vrm')await p.waitForFunction(()=>performance.getEntriesByType('resource').some(x=>x.name.endsWith('/lab/viewer.js')))
  await p.click('[data-play]')
  await p.waitForSelector('.spatial canvas[data-move]')
  assert.equal(await p.inputValue('[data-coach3d]'),'local')
  await p.click('[data-beat=back]')
 }
 assert.equal(await viewerRequests(),1)
 await p.click('[data-clear]')
 assert.ok(await p.isHidden('[data-clear]'))
 assert.deepEqual(errors,[])
 assert.deepEqual(sent,[])
 console.log('Home navigation, three languages, files on device, 3D rigs and tempo controls passed')
}finally{await br.close()}
