// Only local, single-model packages. Never hand URLs or filesystem paths
// to the loader. Pack the selected files and run the usual GLB validation.
import {splitRig} from './beat-fbx.js'
import {pmxModel} from './beat-pmx.js'
import {unzipSync} from './lab/unzip.js'

const align=n=>Math.ceil(n/4)*4
function safe(path){
 return path.length<=1024&&!/[:\\?#\0]|^\//.test(path)&&
  !path.split('/').some(k=>['..','.','__proto__','constructor','prototype'].includes(k))
}
function unpack(data){
 let expanded=0,compressed=0
 const seen=new Set()
 try{
  if(data.length<22)throw Error('archive')
  return unzipSync(data,{filter({name,size,originalSize,compression}){
   if(seen.size>=512||!safe(name)||seen.has(name))throw Error('archive')
   seen.add(name)
   if(!Number.isSafeInteger(size)||!Number.isSafeInteger(originalSize)||size<0||originalSize<0||
      (!compression&&size!==originalSize)||(compressed+=size)>data.length||(expanded+=originalSize)>80e6)throw Error('model-size')
   return !/(^|\/)(__MACOSX\/|\._)/i.test(name)&&!name.endsWith('/')
  }})
 }catch(e){throw Error(e.message==='model-size'?'model-size':'archive')}
}

export function unpackModel(data){
 const files=data instanceof Uint8Array?unpack(data):data
 const keys=Object.keys(files)
 if(keys.length>512||!keys.every(safe))throw Error('archive')
 // Some MMD packages use GBK in the ZIP directory without the UTF-8 flag.
 // Resolve exact paths first, then legacy names. Never access the filesystem.
 const pmx=keys.filter(k=>/\.pmx$/i.test(k)).sort((a,b)=>files[b].length-files[a].length)
 if(pmx.length&&!keys.some(k=>/\.(vrm|glb|gltf)$/i.test(k))){
  const dir=pmx[0].slice(0,pmx[0].lastIndexOf('/')+1)
  const lookup=new Map()
  const lower=k=>k.normalize('NFC').toLowerCase()
  const add=(path,name)=>{
   if(!safe(path))return
   const key=lower(path)
   lookup.set(key,lookup.has(key)&&lookup.get(key)!==name?null:name)
  }
  for(const k of keys){
   if(!k.startsWith(dir))continue
   const path=k.slice(dir.length)
   add(path,k)
   if(/^[\x00-\xff]+$/.test(path)&&/[^\x00-\x7f]/.test(path)){
    const bytes=Uint8Array.from(path,c=>c.charCodeAt(0))
    for(const encoding of ['utf-8','gb18030','shift_jis']){
     try{add(new TextDecoder(encoding,{fatal:true}).decode(bytes),k)}catch{}
    }
   }
  }
  try{return pmxModel(files[pmx[0]],path=>{
   const key=path.replaceAll('\\','/').replace(/^(\.\/)+/,'')
   if(!safe(key))throw Error('external')
   const file=lookup.get(lower(key))
   return file?files[file]:null
  },encode)}catch(e){if(e instanceof RangeError)throw Error('pmx');throw e}
 }
 const fbx=keys.filter(k=>/\.fbx$/i.test(k))
 if(fbx.length&&!keys.some(k=>/\.(vrm|glb|gltf)$/i.test(k))){
  if(fbx.length!==1)throw Error('multi-model')
  const dir=fbx[0].slice(0,fbx[0].lastIndexOf('/')+1)
  try{
   return splitRig(files[fbx[0]],path=>{
    const key=path.replaceAll('\\','/').replace(/^(\.\/)+/,'')
    if(!safe(key))throw Error('external')
    return files[dir+key]||files[dir+key.split('/').pop()]
   },encode)
  }catch(error){
   if(['complexity','model-size','external','fbx-texture'].includes(error.message))throw error
   throw Error('fbx')
  }
 }
 const models=Object.keys(files).filter(k=>/\.(vrm|glb|gltf)$/i.test(k))
 if(!models.length)throw Error('unsupported-model')
 if(models.length!==1)throw Error('multi-model')
 const path=models[0],source=files[path]
 if(!/\.gltf$/i.test(path)){
  if(source.byteLength>40e6)throw Error('model-size')
  return source.slice().buffer
 }
 if(source.length>8e6)throw Error('model-size')
 const json=JSON.parse(new TextDecoder().decode(source))
 if(json.buffers?.length!==1)throw Error('external')
 const folder=path.slice(0,path.lastIndexOf('/')+1)
 function resolve(uri){
  if(typeof uri!=='string'||uri.length>3072)throw Error('external')
  let key
  try{key=decodeURIComponent(uri).replace(/^(\.\/)+/,'')}catch{throw Error('external')}
  if(!safe(key)||!Object.hasOwn(files,folder+key))throw Error('external')
  return files[folder+key]
 }
 const bin=resolve(json.buffers[0].uri)
 if(bin.length!==json.buffers[0].byteLength)throw Error('external')
 const chunks=[[0,bin]]
 let size=align(bin.length)
 json.bufferViews??=[]
 for(const image of json.images||[]){
  if(image.uri==null)continue
  const raw=resolve(image.uri)
  if(size+raw.length>40e6)throw Error('model-size')
  image.mimeType=raw[0]===137?'image/png':raw[0]===255?'image/jpeg':''
  image.bufferView=json.bufferViews.push({buffer:0,byteOffset:size,byteLength:raw.length})-1
  delete image.uri
  chunks.push([size,raw])
  size+=align(raw.length)
 }
 return encode(json,chunks,size)
}
function encode(json,chunks,size){
 json.buffers=[{byteLength:size}]
 const text=new TextEncoder().encode(JSON.stringify(json)),length=align(text.length)
 const total=28+length+size
 if(total>40e6)throw Error('model-size')
 const out=new Uint8Array(total),view=new DataView(out.buffer)
 const put=(offset,n)=>view.setUint32(offset,n,true)
 put(0,0x46546c67);put(4,2);put(8,total);put(12,length);put(16,0x4e4f534a)
 out.set(text,20);out.fill(32,20+text.length,20+length)
 put(20+length,size);put(24+length,0x004e4942)
 for(const [offset,raw] of chunks)out.set(raw,28+length+offset)
 return out.buffer
}
