// v1 local-only BEAT inputs. No file URL, persistent storage or network transport.
export async function importAudio(file,{signal,onAnalyse}={}){
 if(file.size>60e6)throw Error('audio-size')
 const context=new OfflineAudioContext(1,1,44100)
 const raw=await file.arrayBuffer()
 signal?.throwIfAborted()
 const buffer=await context.decodeAudioData(raw)
 signal?.throwIfAborted()
 if(buffer.duration<12||buffer.duration>600)throw Error('duration')
 onAnalyse?.()
 const samples=new Float32Array(buffer.length)
 let peak=0
 for(let c=0;c<buffer.numberOfChannels;c++){
  const channel=buffer.getChannelData(c)
  for(let i=0;i<samples.length;i++)samples[i]+=channel[i]/buffer.numberOfChannels
 }
 for(const x of samples)peak=Math.max(peak,Math.abs(x))
 // A phase-inverted stereo recording can cancel completely in the downmix.
 if(peak<.0005)buffer.copyFromChannel(samples,0)
 const worker=new Worker(new URL('./beat-worker.js',import.meta.url),{type:'module'})
 let abort
 try{
  const analysis=await new Promise((resolve,reject)=>{
   abort=()=>reject(signal.reason)
   signal?.addEventListener('abort',abort,{once:true})
   worker.onerror=()=>reject(Error('worker'))
   worker.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data)
   worker.postMessage({samples,rate:buffer.sampleRate},[samples.buffer])
  })
  return {version:1,kind:'audio',buffer,analysis}
 }finally{
  signal?.removeEventListener('abort',abort)
  worker.terminate()
 }
}

const required=['hips','spine','head',...['left','right'].flatMap(side=>
 ['UpperArm','LowerArm','Hand','UpperLeg','LowerLeg','Foot'].map(part=>side+part))]
const joints=[...required,'chest','neck']
// MMD names preserved by some PMX → glTF converters. The common parent of
// the two legs and the spine is 腰 (下半身 is a sibling of 上半身).
const mmd=new Map(Object.entries({腰:'hips',上半身:'spine',上半身2:'chest',首:'neck',頭:'head'}))
for(const [sign,side] of [['左','left'],['右','right']]){
 for(const [label,key] of Object.entries({腕:'upperarm',ひじ:'lowerarm',手首:'hand',足:'upperleg',ひざ:'lowerleg',足首:'foot'}))mmd.set(sign+label,side+key)
 for(const [label,key] of Object.entries({親指:'thumb',人指:'index',中指:'middle',薬指:'ring',小指:'little'})){
  for(let i=1;i<=3;i++)mmd.set(sign+label+(key==='thumb'?i-1:i),side+key+i)
 }
}
function humanoid(json){
 const nodes=json.nodes,ids={},names=new Map()
 const v1=json.extensions?.VRMC_vrm?.humanoid?.humanBones
 const v0=json.extensions?.VRM?.humanoid?.humanBones
 const clean=s=>mmd.get(s.normalize('NFKC'))??s.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^mixamorig[0-9]*/,'')
 const skin=new Set(json.skins?.flatMap(s=>s.joints))
 const numbered=new Map()
 function add(map,key,i){map.set(key,map.has(key)?-1:i)}
 nodes.forEach((n,i)=>{
  const name=n.name||''
  if(!skin.has(i))return
  add(names,clean(name),i)
  // Some glTF exporters append a joint index. Keep literal names (Spine_01,
  // fingers, etc.) first and never guess between two numbered joints.
  if(/_0[0-9]+$/.test(name))add(numbered,clean(name.replace(/_0[0-9]+$/,'')),i)
 })
 const lookup=keys=>{
  for(const map of [names,numbered])for(const k of keys){
   const i=map.get(k)
   if(i>=0&&skin.has(i))return i
  }
 }
 const aliases={chest:['spine2','spine1'],upperarm:['arm'],lowerarm:['forearm','elbow'],hand:['wrist'],upperleg:['upleg'],foot:['ankle']}
 for(const joint of joints){
  let i=v1?.[joint]?.node??v0?.find(x=>x.bone===joint)?.node
  if(i==null){
   const side=joint.match(/^left|^right/)?.[0]||''
   const part=joint.slice(side.length).toLowerCase()
   const keys=[side+part,'jbip'+(side[0]||'c')+part,...(aliases[part]||[]).map(a=>side+a)]
   // Mixamo uses UpLeg → Leg, other rigs use Leg → Knee.
   if(part==='upperleg'&&lookup([side+'knee'])!=null)keys.push(side+'leg')
   if(part==='lowerleg'){
    if(ids[side+'UpperLeg']!==lookup([side+'leg']))keys.push(side+'leg')
    keys.push(side+'knee')
   }
   i=lookup(keys)
  }
  if(Number.isInteger(i)&&nodes[i])ids[joint]=i
 }
 if(required.some(k=>ids[k]==null)||new Set(Object.values(ids)).size!==Object.keys(ids).length)throw Error('skeleton')
 const parents=new Map()
 for(const [i,node] of nodes.entries())for(const child of node.children||[]){
  if(!Number.isInteger(child)||!nodes[child]||parents.has(child))throw Error('hierarchy')
  parents.set(child,i)
 }
 for(let i=0;i<nodes.length;i++){
  let depth=0
  for(let j=i;parents.has(j);j=parents.get(j))if(++depth>128)throw Error('hierarchy')
 }
 const chains=[['hips','spine','head']]
 for(const s of ['left','right']){
  chains.push(['hips',s+'UpperLeg',s+'LowerLeg',s+'Foot'],['spine',s+'UpperArm',s+'LowerArm',s+'Hand'])
 }
 function descendant(node,parent){
  for(let p=parents.get(node);p!=null;p=parents.get(p))if(p===parent)return true
  return false
 }
 for(const chain of chains)for(let i=1;i<chain.length;i++){
  if(!descendant(ids[chain[i]],ids[chain[i-1]]))throw Error('hierarchy')
 }
 if(!nodes.some(n=>n.skin!=null&&n.mesh!=null)||required.some(k=>!skin.has(ids[k])))throw Error('skeleton')

 // Fingers are optional. Return VRM 1 names even for VRM 0 thumbs, whose
 // three segments used to be called proximal, intermediate and distal.
 const used=new Set(Object.values(ids))
 const segments=['Proximal','Intermediate','Distal']
 const thumb=['Metacarpal','Proximal','Distal']
 for(const side of ['left','right'])for(const finger of ['Thumb','Index','Middle','Ring','Little']){
  const stem=side+finger,part=finger.toLowerCase()
  const labels=finger==='Thumb'?thumb:segments
  const legacy=v0?.some(x=>x.bone===stem+'Metacarpal')?labels:segments
  const named=names.has(side+part+'intermediate')?segments:labels
  let parent=ids[side+'Hand']
  for(const [n,label] of labels.entries()){
   const key=stem+label,number=part+(n+1)
   const aliases=[side+part+named[n].toLowerCase(),'jbip'+side[0]+number,side+number,side+'hand'+number]
   aliases.push((finger==='Thumb'?'thumb'+n:part+'finger'+(n+1))+side[0])
   if(finger==='Little')aliases.push(side+'handpinky'+(n+1))
   const node=v1?.[key]?.node??v0?.find(x=>x.bone===stem+legacy[n])?.node
    ??lookup(aliases)
   // A bad or incomplete chain must not drive another finger or reject the body.
   if(!skin.has(node)||used.has(node)||!descendant(node,parent))break
   ids[key]=node
   used.add(node)
   parent=node
  }
 }
 return ids
}

// prepare.py removes the coach outfit maps and merges the clothes into
// the body. Only restore that kit on the unpainted AniGym exports. An
// author's own base colour, vertex colours or material always take priority.
function coachTemplate(json){
 const source=/^HairSample_(Female|Male) \/ pixiv VRoid Studio - CC0 1\.0; adapted for (?:AniGym|openGym Mini)$/.exec(json.asset.copyright)
 if(!source||json.asset.generator||json.extensions?.VRM||json.extensions?.VRMC_vrm)return
 const prim=json.meshes.flatMap(m=>m.primitives)
 const names=new Set()
 for(const p of prim){
  const m=json.materials?.[p.material]
  const tag=m?.name?.match(/_(Body|Hair|Shoes)_/)?.[1]
  if(!tag)continue
  const base=m.pbrMetallicRoughness
  if(!base||base.baseColorTexture||base.baseColorFactor?.some(x=>x!==1)||p.attributes.COLOR_0!=null||m.extensions)return
  names.add(tag)
 }
 if(names.size===3)return source[1].toLowerCase()
}

// Reuse the dedicated garment and twist-bone solvers only for known layouts.
// Never infer the rig from a filename, or fetch a replacement model.
function rigProfile({nodes,skins,meshes,asset},bones){
 if(skins.length!==1)return
 const count=skins[0].joints.length
 if(count===331&&nodes.length===358&&meshes.length===21&&bones.hips===6&&
    bones.leftUpperArm===91&&bones.rightUpperArm===112&&bones.leftUpperLeg===183&&bones.rightUpperLeg===188&&
    nodes[6].name==='Hips_03'&&nodes[335].name==='Q_11_14_0329')return 'nahida'
 if(count===354&&nodes.length===396&&meshes.length===41&&bones.leftUpperArm===54&&
    bones.rightUpperArm===23&&nodes[102].name==='左足D'&&nodes[353].name==='右小指先')return 'boothill'
 if(asset.generator==='AniGym PMX converter'&&count===772&&nodes.length===812&&meshes.length===39&&
    bones.leftUpperArm===36&&bones.rightUpperArm===157&&nodes[197].name==='右足D'&&
    nodes[202].name==='左足D'&&nodes[771].name==='Bone_CrownA04_M')return 'tsaritsa'
}

// Keep expansion off the render thread. Replacing the file or leaving the
// composer also cancels any in-flight decompression.
async function unpackArchive(bytes,signal){
 if(typeof Worker==='undefined'){
  const {unpackModel}=await import('./beat-package.js')
  signal?.throwIfAborted()
  return unpackModel(bytes instanceof ArrayBuffer?new Uint8Array(bytes):bytes)
 }
 const worker=new Worker(new URL('./beat-package-worker.js',import.meta.url),{type:'module'})
 let abort,timer
 try{
  return await new Promise((resolve,reject)=>{
   abort=()=>reject(signal.reason)
   signal?.addEventListener('abort',abort,{once:true})
   timer=setTimeout(()=>reject(Error('archive')),15000)
   worker.onerror=()=>reject(Error('archive'))
   worker.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data.bytes)
   worker.postMessage(bytes,bytes instanceof ArrayBuffer?[bytes]:Object.values(bytes).map(v=>v.buffer))
  })
 }finally{
  clearTimeout(timer)
  signal?.removeEventListener('abort',abort)
  worker.terminate()
 }
}

export async function importModel(file,{signal}={}){
 const batch=Array.isArray(file)
 const zip=!batch&&/\.zip$/i.test(file.name)
 const entries=batch?file:[file]
 if(entries.length>512||entries.reduce((n,f)=>n+f.size,0)>(batch||zip?80e6:40e6))throw Error('model-size')
 let bytes
 if(batch||/\.(pmx|fbx)$/i.test(file.name)){
  const parts=Object.create(null)
  for(const f of entries){
   const key=f.webkitRelativePath||f.name
   if(Object.hasOwn(parts,key))throw Error('archive')
   parts[key]=new Uint8Array(await f.arrayBuffer())
   signal?.throwIfAborted()
  }
  bytes=await unpackArchive(parts,signal)
 }else{
  if(/\.(obj|usdz|pmd|blend)$/i.test(file.name))throw Error('unsupported-model')
  if(/\.gltf$/i.test(file.name))throw Error('external')
  bytes=await file.arrayBuffer()
  signal?.throwIfAborted()
  if(zip)bytes=await unpackArchive(bytes,signal)
 }
 if(bytes.byteLength>40e6)throw Error('model-size')
 const view=new DataView(bytes),u=i=>view.getUint32(i,true)
 if(bytes.byteLength<32||u(0)!==0x46546c67||u(4)!==2||u(8)!==bytes.byteLength||u(16)!==0x4e4f534a)throw Error('format')
 const len=u(12),bin=20+len
 if(len>8e6||bin>bytes.byteLength)throw Error('format')
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,len)))
 if(json.asset?.version!=='2.0')throw Error('format')
 if(!json.meshes?.length)throw Error('empty-model')
 if(!json.nodes?.length||json.nodes.length>3000)throw Error('format')
 if(json.buffers?.length!==1||json.buffers[0].uri!=null||json.images?.some(x=>x.uri!=null))throw Error('external')
 if(bin+8>bytes.byteLength||u(bin+4)!==0x004e4942||bin+8+u(bin)!==bytes.byteLength)throw Error('format')
 if(json.extensionsUsed?.some(x=>/draco|meshopt|basisu|texture_webp|gpu_instancing/i.test(x)))throw Error('compressed')
 let elements=0
 for(const a of json.accessors||[]){
  if(!Number.isSafeInteger(a.count)||a.count<0||a.count>2e6||(elements+=a.count)>12e6)throw Error('complexity')
 }
 if(!json.nodes.some(n=>n.skin!=null&&json.skins?.[n.skin]&&json.meshes[n.mesh]?.primitives.some(
  p=>p.attributes.JOINTS_0!=null&&p.attributes.WEIGHTS_0!=null)))throw Error('skeleton-static')
 // VRoid hair strands and garment panels often share one vertex buffer.
 // Count unique positions once, but still bound draw calls and rendered elements.
 const positions=new Set()
 let vertices=0,pixels=0,draws=0,indices=0
 for(const mesh of json.meshes)for(const p of mesh.primitives){
  const pos=p.attributes.POSITION
  if(!positions.has(pos)){
   vertices+=json.accessors[pos].count
   positions.add(pos)
  }
  indices+=json.accessors[p.indices??pos].count
  if(vertices>500000||++draws>1024||indices>3000000)throw Error('complexity')
 }
 for(const image of json.images||[]){
  const v=json.bufferViews[image.bufferView]
  if(!v||v.buffer!==0||!['image/png','image/jpeg'].includes(image.mimeType))throw Error('external')
  const pos=bin+8+(v.byteOffset||0)
  const data=new DataView(bytes,pos,v.byteLength)
  let w,h
  if(data.getUint32(0)===0x89504e47){w=data.getUint32(16);h=data.getUint32(20)}
  else if(data.getUint16(0)===0xffd8){
   for(let i=2;i+9<data.byteLength&&data.getUint8(i)===255;i+=2+data.getUint16(i+2)){
    const code=data.getUint8(i+1)
    if(code>=192&&code<=195){h=data.getUint16(i+5);w=data.getUint16(i+7);break}
   }
  }
  if(!w||!h||w>4096||h>4096||(pixels+=w*h)>48e6)throw Error('complexity')
 }
 const bones=humanoid(json)
 const format=json.asset.generator==='AniGym split FBX'?'FBX':json.asset.generator==='AniGym PMX converter'&&json.nodes.at(-1)?.name==='Skeleton'?'PMX':json.extensions?.VRMC_vrm?'VRM 1.0':json.extensions?.VRM?'VRM 0.x':'GLB'
 return {version:1,kind:'humanoid',bytes,bones,format,profile:rigProfile(json,bones),template:coachTemplate(json)}
}
