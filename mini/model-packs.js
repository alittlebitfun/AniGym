// Only metadata is imported by the app shell. Pack files are fetched on selection.
export const modelPacks={
 phainon:{names:['白厄','Phainon','ファイノン'],bytes:4612292,hash:'ae32434eb27f4311ca9d0e1ea6fe2423263c8fa2a21977e43941d57834778789'},
 robin:{names:['知更鸟·晴歌','Robin · Sunny Song','ロビン・晴歌'],bytes:4759924,hash:'acc364decaf3e8242927a782cea7937bd1ad069a0101608a023d297f4acfd5f8'},
 boothill:{names:['波提欧','Boothill','ブートヒル'],bytes:4353220,hash:'2d8c67bc15af952008736ac6f4872c700fbaefb8bbaa65c9352eb994b07d37d0'}
}
export const packSize=id=>(modelPacks[id].bytes/1e6).toFixed(1)+' MB'
const cacheName='anigym-models-v1'
const url=id=>new URL('./lab/'+id+'.glb?v='+modelPacks[id].hash.slice(0,12),import.meta.url).href
export async function installed(id){
 try{return !!(await caches.match(url(id),{cacheName}))}catch{return false}
}
export async function removePack(id){
 return (await caches.open(cacheName)).delete(url(id))
}
export async function loadPack(id,signal,report){
 const {bytes,hash}=modelPacks[id],key=url(id)
 async function valid(data){
  if(data.byteLength!==bytes)return false
  const digest=await crypto.subtle.digest('SHA-256',data)
  return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===hash
 }
 let storage
 try{
  storage=await caches.open(cacheName)
  const saved=await storage.match(key)
  if(saved){
   const data=await saved.arrayBuffer()
   if(await valid(data))return data
   await storage.delete(key)
  }
 }catch{} // Storage can be unavailable in a private window.
 const response=await fetch(key,{signal})
 if(!response.ok)throw Error('Model download failed '+response.status)
 const reader=response.body.getReader(),data=new Uint8Array(bytes)
 let offset=0
 for(;;){
  const {value,done}=await reader.read()
  if(done)break
  if(offset+value.length>bytes){await reader.cancel();throw Error('Unexpected pack size')}
  data.set(value,offset);offset+=value.length
  report(Math.floor(offset*100/bytes))
 }
 if(offset!==bytes||!await valid(data))throw Error('Incomplete model pack')
 if(storage&&!signal.aborted){
  try{await storage.put(key,new Response(data,{headers:{'Content-Type':'model/gltf-binary'}}))}catch{}
 }
 return data.buffer
}
