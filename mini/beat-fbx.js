// Narrow binary FBX 7.4 adapter for split Auto-Rig Pro skin clusters.
// Read only the bind pose, triangles and base maps. Never load file URLs.
import {unzlibSync} from './lab/unzip.js'

function check(ok){if(!ok)throw Error('fbx')}
function parse(data){
 const v=new DataView(data.buffer,data.byteOffset,data.byteLength),decoder=new TextDecoder()
 let p=0,left=96e6,remaining=120000
 function take(n){
  check(n>=0&&Number.isSafeInteger(n)&&p+n<=data.length)
  p+=n
  return p-n
 }
 const u=()=>v.getUint32(take(4),true)
 const bytes=n=>data.subarray(take(n),p)
 const str=n=>decoder.decode(bytes(n)).split('\0')[0]
 check(str(23)==='Kaydara FBX Binary  '&&u()===7400)
 function prop(){
  const t=str(1)
  if(t==='S')return str(u())
  if(t==='L')return v.getBigInt64(take(8),true)
  if(t==='I')return v.getInt32(take(4),true)
  const type={d:Float64Array,i:Int32Array,f:Float32Array}[t]
  check(type)
  const n=u(),compression=u(),size=u(),length=n*type.BYTES_PER_ELEMENT
  check((left-=length)>=0&&compression<=1)
  const src=bytes(size)
  const raw=compression?unzlibSync(src,{out:new Uint8Array(length)}):src.slice()
  check(raw.length===length)
  return new type(raw.buffer,raw.byteOffset,n)
 }
 const include=new Set(['Objects','Connections','Model','Geometry','Material','Deformer','Texture','C','RelativeFilename',
  'Vertices','PolygonVertexIndex','LayerElementNormal','Normals','LayerElementUV','UV','UVIndex','Weights','Indexes','Transform','TransformLink'])
 function children(end,depth){
  check(depth<12)
  const nodes=[]
  while(p+13<=end){
   const stop=u(),count=u(),length=u(),tag=str(data[take(1)])
   if(!stop)break
   check(stop>=p+length&&stop<=end&&--remaining>=0)
   if(include.has(tag)){
    check(count<=8)
    const next=p+length,values=Array.from({length:count},prop)
    check(p===next)
    const [id,name,kind]=values
    if(kind!=='Shape')nodes.push({tag,id,name,kind,sub:children(stop,depth+1),links:[]})
   }
   p=stop
  }
  return nodes
 }
 const tree=children(data.length,0)
 const all=tree.find(o=>o.tag==='Objects')?.sub
 check(all)
 const table=new Map(all.map(o=>[o.id,o]))
 for(const c of tree.find(o=>o.tag==='Connections').sub){
  const from=table.get(c.name),to=table.get(c.kind)
  if(from&&to)to.links.push(from)
 }
 return all
}
const child=(o,tag)=>o?.sub.find(n=>n.tag===tag)
const val=(o,tag)=>child(o,tag)?.id
const link=(o,tag)=>o?.links.find(n=>n.tag===tag)
const trim=s=>s.replace(/_0\d+$/,'')
const xyz=(m,p,i=0)=>[0,1,2].map(k=>m[k]*p[i]+m[k+4]*p[i+1]+m[k+8]*p[i+2]+m[k+12])

export function splitRig(data,texture,encode){
 const objects=parse(data),bind=new Map(),parts=[]
 let budget=500000
 for(const o of objects){
  if(o.tag!=='Model'||o.kind!=='Mesh')continue
  const material=link(o,'Material'),geo=link(o,'Geometry')
  if(!material||!/^(body|clothes|eye|eyehole|faceparts|hair)$/.test(material.name))continue
  const clusters=geo?.links.find(k=>k.kind==='Skin')?.links
  check(clusters?.length&&clusters.length<512&&parts.length<128)
  const skin=clusters.map(c=>{
   const name=trim(link(c,'Model').name),matrix=val(c,'TransformLink')
   check(matrix?.length===16)
   // Use the most complete rest skeleton as the common coordinate frame.
   if(!bind.has(name)||bind.get(name).size<clusters.length)bind.set(name,{matrix,size:clusters.length})
   return {name,index:val(c,'Indexes'),weights:val(c,'Weights'),inv:val(c,'Transform')}
  })
  parts.push({geo,skin,material})
 }
 const doc={asset:{version:'2.0',generator:'AniGym split FBX'},nodes:[],scene:0,scenes:[{nodes:[0]}],
  bufferViews:[],accessors:[],images:[],textures:[],materials:[],meshes:[]}
 const chunks=[],ids=new Map(),ibm=[]
 let size=0
 function view(a){
  const id=doc.bufferViews.push({buffer:0,byteOffset:size,byteLength:a.byteLength})-1
  chunks.push([size,new Uint8Array(a.buffer,a.byteOffset,a.byteLength)])
  size+=Math.ceil(a.byteLength/4)*4
  if(size>40e6)throw Error('model-size')
  return id
 }
 const acc=(a,w,extra={})=>doc.accessors.push({bufferView:view(a),componentType:a instanceof Uint16Array?5123:a instanceof Uint32Array?5125:5126,
  type:w===1?'SCALAR':w===16?'MAT4':'VEC'+w,count:a.length/w,...extra})-1
 function bone(tag,name,parent){
  const m=bind.get(tag)?.matrix
  check(m)
  const p=m.slice(12,15),id=doc.nodes.length
  const rest=parent?bind.get(parent).matrix:null
  ids.set(tag,id)
  if(parent)doc.nodes[ids.get(parent)].children.push(id)
  doc.nodes.push({name,children:[],translation:Array.from(p,(x,k)=>x-(rest?.[k+12]||0))})
  ibm.push(1,0,0,0,0,1,0,0,0,0,1,0,-p[0],-p[1],-p[2],1)
 }
 bone('root.x','Hips')
 bone('spine_01.x','Spine','root.x')
 bone('spine_02.x','Chest','spine_01.x')
 bone('neck.x','Neck','spine_02.x')
 bone('head.x','Head','neck.x')
 for(const [s,l] of [['Left','.l'],['Right','.r']]){
  bone('arm_stretch'+l,s+'UpperArm','spine_02.x')
  bone('forearm_stretch'+l,s+'LowerArm','arm_stretch'+l)
  bone('hand'+l,s+'Hand','forearm_stretch'+l)
  bone('thigh_stretch'+l,s+'UpperLeg','root.x')
  bone('leg_stretch'+l,s+'LowerLeg','thigh_stretch'+l)
  bone('foot'+l,s+'Foot','leg_stretch'+l)
  for(const f of ['Thumb','Index','Middle','Ring','Pinky']){
   let last='hand'+l
   for(let i=1;i<=3;i++){
    const tag=f.toLowerCase()+i+l
    if(!bind.has(tag))break
    bone(tag,s+'Hand'+f+i,last);last=tag
   }
  }
  bind.set('skirt'+l,bind.get('thigh_stretch'+l))
  bone('skirt'+l,'Skirt_'+s,'thigh_stretch'+l)
 }
 doc.skins=[{joints:[...ids.values()],inverseBindMatrices:acc(new Float32Array(ibm),16),skeleton:0}]
 function driver(n){
  const tag=n.replace(/_twist(_2)?\./,'_stretch.').replace(/^toes_01/,'foot')
  if(ids.has(tag))return tag
  if(n.includes('_base.'))return 'hand'+n.slice(-2)
  if(n.startsWith('shoulder.'))return 'spine_02.x'
  return /^(skirt|belt|hip|cloth)/.test(n)?'root.x':'head.x'
 }
 const materials=new Map(),maps=new Map()
 function diffuse(m,skirt){
  const path=val(link(m,'Texture'),'RelativeFilename')
  check(path)
  if(!maps.has(path)){
   const raw=texture(path)
   if(!raw)throw Error('fbx-texture')
   check(raw[0]===137||raw[0]===255)
   const source=doc.images.push({bufferView:view(raw),mimeType:raw[0]===137?'image/png':'image/jpeg'})-1
   maps.set(path,doc.textures.push({source})-1)
  }
  const name=(skirt?'Skirt_':'')+m.name
  if(!materials.has(name)){
   const c=/body|eyehole/.test(name)?.95:.91
   materials.set(name,doc.materials.push({name,pbrMetallicRoughness:{baseColorTexture:{index:maps.get(path)},baseColorFactor:[c,c,c,1],metallicFactor:0,roughnessFactor:1}})-1)
  }
  return materials.get(name)
 }
 for(const {geo,material,skin} of parts){
  const points=val(geo,'Vertices'),index=val(geo,'PolygonVertexIndex'),normal=val(child(geo,'LayerElementNormal'),'Normals')
  const layer=child(geo,'LayerElementUV'),uvs=val(layer,'UV'),uvIndex=val(layer,'UVIndex')
  const n=points.length/3
  check(Number.isInteger(n)&&n<=500000&&(budget-=index.length)>=0&&index.length%3===0&&normal.length===index.length*3&&uvIndex.length===index.length)
  const skirt=skin.some(c=>/^skirt/i.test(c.name))
  const weights=Array.from({length:n},()=>new Map()),positions=new Float32Array(3*n),totals=new Float32Array(n)
  for(const c of skin){
   if(!c.index)continue
   check(c.weights.length===c.index.length&&c.inv.length===16)
   const key=driver(c.name),joint=ids.get(key)
   const twist=/_twist|^toes_|^skirt/.test(c.name)
   const target=bind.get(twist?c.name:key).matrix
   // Detached eye and hair parts often only carry the head's posed bind
   // frame. Recover the common head transform from the shared clusters.
   const anchor=skin.find(a=>a.name===key)
   const ref=key==='head.x'?skin.find(a=>a.name==='head.x')||parts.find(p=>p.material.name==='eyehole')?.skin.find(a=>a.name==='head.x'):null
   const inverse=twist?c.inv:anchor?.inv||ref?.inv
   for(let i=0;i<c.index.length;i++){
    const id=c.index[i],w=c.weights[i]
    if(w<=0)continue
    check(id>=0&&id<n&&Number.isFinite(w))
    const p=inverse?xyz(target,xyz(inverse,points,3*id)):[points[3*id],points[3*id+2],-points[3*id+1]]
    for(let k=0;k<3;k++)positions[3*id+k]+=w*p[k]
    totals[id]+=w
    weights[id].set(joint,(weights[id].get(joint)||0)+w)
   }
  }
  for(let i=0;i<n;i++){
   check(totals[i]>0)
   for(let k=0;k<3;k++)positions[3*i+k]/=totals[i]
   if(skirt&&positions[i*3+1]<.89){
    const t=Math.max(0,Math.min(1,.5+(positions[i*3]+positions[i*3+2]*.33-.006)*8))
    weights[i]=new Map([[ids.get('skirt.l'),t],[ids.get('skirt.r'),1-t]])
   }
  }
  const len=index.length,pos=new Float32Array(len*3),norm=new Float32Array(len*3),uv=new Float32Array(len*2)
  const joints=new Uint16Array(len*4),ws=new Float32Array(len*4),indices=new Uint32Array(len)
  const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x)
  const corners=new Map()
  for(let i=0;i<len;i++){
   const id=index[i]<0?~index[i]:index[i],u=uvIndex[i]
   check((index[i]<0)===(i%3===2)&&id<n&&u>=0&&2*u+1<uvs.length)
   const key=id+':'+u
   if(corners.has(key)){indices[i]=corners.get(key);continue}
   const j=indices[i]=corners.size
   corners.set(key,j)
   for(let k=0;k<3;k++){
    const x=positions[3*id+k];check(Number.isFinite(x))
    pos[3*j+k]=x;min[k]=Math.min(min[k],x);max[k]=Math.max(max[k],x)
   }
   norm.set([normal[3*i],normal[3*i+2],-normal[3*i+1]],3*j)
   uv.set([uvs[2*u],1-uvs[2*u+1]],2*j)
   const sorted=[...weights[id]].sort((a,b)=>b[1]-a[1]).slice(0,4)
   const sum=sorted.reduce((t,x)=>t+x[1],0)
   sorted.forEach(([bone,w],k)=>{joints[4*j+k]=bone;ws[4*j+k]=w/sum})
  }
  const attr=(a,width,opts)=>acc(a.subarray(0,corners.size*width),width,opts)
  const attributes={POSITION:attr(pos,3,{min,max}),NORMAL:attr(norm,3),TEXCOORD_0:attr(uv,2),JOINTS_0:attr(joints,4),WEIGHTS_0:attr(ws,4)}
  const mesh=doc.meshes.push({primitives:[{attributes,indices:acc(indices,1),material:diffuse(material,skirt)}]})-1
  doc.scenes[0].nodes.push(doc.nodes.push({mesh,skin:0})-1)
 }
 return encode(doc,chunks,size)
}
