// Read the bind pose and diffuse maps only. Physics, effects, VMD and
// expressions are not used by the exercise solver. Runs in the ZIP worker.
export function pmxModel(data,texture,encode){
 const dv=new DataView(data.buffer,data.byteOffset,data.byteLength)
 let at=0
 const skip=n=>{
  const p=at
  if(n<0||!Number.isSafeInteger(n)||(at+=n)>data.length)throw Error('pmx')
  return p
 }
 const byte=()=>dv.getUint8(skip(1))
 const int=()=>dv.getInt32(skip(4),true)
 const real=()=>{
  const x=dv.getFloat32(skip(4),true)
  if(!Number.isFinite(x))throw Error('pmx')
  return x
 }
 const count=limit=>{
  const n=int()
  if(n<0||n>limit)throw Error('complexity')
  return n
 }
 const index=(n,unsigned=false)=>n===1?(unsigned?byte():dv.getInt8(skip(1))):
  n===2?(unsigned?dv.getUint16(skip(2),true):dv.getInt16(skip(2),true)):int()
 const signature=int(),version=real()
 if(signature!==0x20584d50||version<2||version>2.11||byte()!==8)throw Error('pmx')
 const codec=byte(),extra=byte(),sizes=Array.from({length:6},byte)
 if(codec>1||extra>4||sizes.some(x=>![1,2,4].includes(x)))throw Error('pmx')
 const [vi,ti,,bi]=sizes,decoder=new TextDecoder(codec?'utf-8':'utf-16le')
 function text(){
  const n=count(1e6),start=skip(n)
  return decoder.decode(data.subarray(start,at))
 }
 for(let i=0;i<4;i++)text()
 const n=count(500000)
 if(!n)throw Error('empty-model')
 if(n*37>data.length-at)throw Error('pmx')
 const pos=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2)
 const joint=new Uint16Array(n*4),weight=new Float32Array(n*4)
 for(let i=0;i<n;i++){
  for(let k=0;k<3;k++)pos[3*i+k]=real()
  for(let k=0;k<3;k++)norm[3*i+k]=real()
  uv[2*i]=real();uv[2*i+1]=real()
  skip(extra*16)
  const type=byte(),a=4*i
  if(type>4)throw Error('pmx')
  const len=type===0?1:type===1||type===3?2:4
  const ids=[]
  for(let k=0;k<len;k++)ids.push(index(bi))
  if(len===1)weight[a]=1
  if(len===2){weight[a]=real();weight[a+1]=1-weight[a]}
  if(len===4)for(let k=0;k<4;k++)weight[a+k]=real()
  if(type===3)skip(36)
  let sum=0
  for(let k=0;k<len;k++){
   if(weight[a+k]<=0){weight[a+k]=0;continue}
   if(ids[k]<0||ids[k]>=3000)throw Error('skeleton')
   joint[a+k]=ids[k]
   sum+=weight[a+k]
  }
  if(!sum)throw Error('skeleton')
  for(let k=0;k<len;k++)weight[a+k]/=sum
  skip(4)
 }
 const idx=new Uint32Array(count(3000000))
 for(let i=0;i<idx.length;i++){
  idx[i]=index(vi,true)
  if(idx[i]>=n)throw Error('pmx')
 }
 const paths=Array.from({length:count(4096)},text)
 const parts=Array.from({length:count(1024)},()=>{
  const name=text();text()
  const color=[real(),real(),real(),real()]
  skip(28)
  const flags=byte()
  skip(20)
  const map=index(ti)
  skip(ti+1);skip(byte()?1:ti);text()
  return {name,color,flags,map,size:count(idx.length)}
 })
 if(parts.reduce((sum,m)=>sum+m.size,0)!==idx.length||parts.some(m=>m.size%3))throw Error('pmx')
 const bones=Array.from({length:count(2999-parts.length)},()=>{
  const name=text();text()
  const p=[real(),real(),real()],parent=index(bi)
  skip(4)
  const flags=dv.getUint16(skip(2),true)
  skip(flags&1?bi:12)
  if(flags&0x300)skip(bi+4)
  if(flags&0x400)skip(12)
  if(flags&0x800)skip(24)
  if(flags&0x2000)skip(4)
  if(flags&32){
   skip(bi+8)
   for(let i=count(3000);i;i--){skip(bi);if(byte())skip(24)}
  }
  return {name,p,parent}
 })
 if(!bones.length||joint.some(j=>j>=bones.length))throw Error('skeleton')
 // Preserve joint order and use the same -Z front and anatomical left as
 // the PMX studio rigs. Reflection also reverses triangle winding.
 const flip=bones.find(b=>b.name==='左腕')?.p[0]>0
 if(flip){
  for(const b of bones)b.p[0]*=-1
  for(let i=0;i<pos.length;i+=3){pos[i]*=-1;norm[i]*=-1}
 }else for(let i=0;i<idx.length;i+=3){
  const a=idx[i+1];idx[i+1]=idx[i+2];idx[i+2]=a
 }
 const nodes=bones.map(({name,p,parent})=>{
  if(parent>=bones.length||parent< -1)throw Error('hierarchy')
  return {name,translation:p.map((x,k)=>x-(bones[parent]?.p[k]||0)),children:[]}
 })
 const roots=[],inverse=new Float32Array(bones.length*16)
 for(const [i,{p,parent}] of bones.entries()){
  const siblings=parent<0?roots:nodes[parent].children
  siblings.push(i)
  inverse.set([1,0,0,0,0,1,0,0,0,0,1,0,-p[0],-p[1],-p[2],1],i*16)
 }
 const boothill=bones.length===354&&bones[102].name==='左足D'&&parts.length===41
 const ice=bones.length===772&&bones[202].name==='左足D'&&parts.length===39
 const doc={asset:{version:'2.0',generator:'AniGym PMX converter'},nodes,scene:0,scenes:[{nodes:[bones.length+parts.length]}],
  bufferViews:[],accessors:[],images:[],textures:[],materials:[],meshes:[],extensionsUsed:['KHR_materials_unlit']}
 let size=0
 const chunks=[]
 function view(a){
  const raw=new Uint8Array(a.buffer,a.byteOffset,a.byteLength)
  const id=doc.bufferViews.push({buffer:0,byteOffset:size,byteLength:a.byteLength})-1
  chunks.push([size,raw]);size+=Math.ceil(a.byteLength/4)*4
  if(size>40e6)throw Error('model-size')
  return id
 }
 function acc(a,width,props={}){
  return doc.accessors.push({bufferView:view(a),componentType:a instanceof Uint16Array?5123:a instanceof Uint32Array?5125:5126,
   type:width===16?'MAT4':width===1?'SCALAR':'VEC'+width,count:a.length/width,...props})-1
 }
 const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x)
 for(let i=0;i<pos.length;i++){const k=i%3;min[k]=Math.min(min[k],pos[i]);max[k]=Math.max(max[k],pos[i])}
 const attributes={POSITION:acc(pos,3,{min,max}),NORMAL:acc(norm,3),TEXCOORD_0:acc(uv,2),JOINTS_0:acc(joint,4),WEIGHTS_0:acc(weight,4)}
 doc.skins=[{joints:bones.map((_,i)=>i),inverseBindMatrices:acc(inverse,16),skeleton:bones.length+parts.length}]
 const maps=new Map()
 let start=0
 for(const [i,{name,map,color,flags,size:length}] of parts.entries()){
  const path=paths[map]
  if(ice&&i===8&&/tex[\\/]\.png$/.test(path))color[3]=0
  const base={baseColorFactor:color.map(x=>Math.max(0,Math.min(x,1))),roughnessFactor:1,metallicFactor:0}
  if(color[3]>0&&map>=0){
   if(!path)throw Error('pmx-texture')
   if(!maps.has(path)){
    const raw=texture(path)
    if(!raw)throw Error('pmx-texture')
    const mimeType=raw[0]===137?'image/png':raw[0]===255?'image/jpeg':null
    if(!mimeType)throw Error('pmx-image')
    const source=doc.images.push({bufferView:view(raw),mimeType})-1
    maps.set(path,doc.textures.push({source})-1)
   }
   base.baseColorTexture={index:maps.get(path)}
   if(ice||boothill)base.baseColorFactor=[1,1,1,color[3]]
  }
  const doubleSided=ice?![24,25].includes(i):boothill?![12,22,23,25,33,34,35,36,37,38].includes(i):!!(flags&1)
  const blend=color[3]<1||ice&&[7,16,18,34,35,36,38].includes(i)
  doc.materials.push({name,pbrMetallicRoughness:base,doubleSided,extensions:{KHR_materials_unlit:{}},
   alphaMode:blend?'BLEND':boothill&&i===39||!ice&&!boothill?'MASK':'OPAQUE'})
  doc.meshes.push({name,primitives:[{attributes,indices:acc(idx.subarray(start,start+length),1),material:i}]})
  nodes.push({name,mesh:i,skin:0,extras:{pmxMaterialId:i}})
  doc.scenes[0].nodes.push(nodes.length-1)
  start+=length
 }
 nodes.push({name:'Skeleton',children:roots})
 return encode(doc,chunks,size)
}
