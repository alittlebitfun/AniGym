import {activeSide} from '../../mini/keyframes.js'
import {preferences,modelPath} from './coach.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {iceRig} from './ice.js'
import {fitPose} from './import-fit.js'
import {importToon} from './import-toon.js'
import {importedRig} from './import-rig.js'
import {rig,trainer} from './rig.js'
import {resolve3D} from '../../mini/characters.js'
import {nahidaRig,extraPose} from './nahida.js'
import {outfit,unis} from './fabric.js'
import {equipment} from './props.js'
import {stand} from './stand.js'
import {chair,beatChair} from './chair.js'
import {floor} from './floor.js'

function mirror(p){
 const reflect=([x,y,z])=>[-x,y,z]
 const swap=r=>Array.isArray(r)?[r[0],-r[1],-r[2]]:r
 for(const key of ['feet','wrists','knees','elbows','hands','palms','shoulders'])
  if(p[key])p[key]=p[key].map(v=>v&&reflect(v)).reverse()
 if(p.shoes)p.shoes=p.shoes.map(swap).reverse()
 if(Array.isArray(p.curl))p.curl=p.curl.slice().reverse()
 if(p.punch)p.punch=p.punch.slice().reverse()
 for(const key of ['hip','target'])if(p[key])p[key]=reflect(p[key])
 for(const key of ['rot','chest','head','spine'])p[key]=swap(p[key])
 for(const key of ['chair','pillow'])if(p[key])p[key]=[...reflect(p[key]),-(p[key][3]||0)]
 if(p.yaw)p.yaw=-p.yaw
 if(p.matYaw)p.matYaw=-p.matYaw
 return p
}
export function pose(id,t,d,flip=false){
 const p=stand(id,t,d)||chair(id,t,d)||floor(id,t,d)
 if(!p)throw new Error('Missing motion '+id)
 return flip?mirror(p):p
}
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export async function createViewer(canvas,onError,onCamera,kit=preferences(),packed){
 if(packed?.profile)kit=packed.profile
 const pmx=packed?.profile==='tsaritsa'||kit==='robin'||kit==='boothill'||kit==='phainon',custom=kit==='nahida'||pmx
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,25)
 const events=new AbortController(),signal=events.signal
 let lastFlip,yaw=0,pitch=.12,zoom=1,model,act,eyes,p,id,disposed=false,manual=false,prevWidth,prevHeight
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!context)throw Error('WebGL 2 unavailable')
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})

 const props=equipment(scene)
const light=new T.DirectionalLight(0xfff6ee,2.04)
light.position.set(-2,4,-3)
const rim=new T.DirectionalLight(0xe9e0ff,1.76);rim.position.set(2,3,2)
scene.add(light,rim,new T.HemisphereLight(0xfffaff,0xe4dcff,1.8))
const disk=new T.Mesh(new T.CircleGeometry(.55,100),new T.MeshBasicMaterial({color:0xcbbef0,opacity:.37,transparent:true}))
disk.rotation.x=-Math.PI/2;const base=new T.Group();scene.add(base);base.add(disk)
for(const r of [.54,.58]){
 const ring=new T.Mesh(new T.RingGeometry(r,r+.003,100),new T.MeshBasicMaterial({color:0xb5a5eb,side:T.DoubleSide}))
 ring.rotation.x=-Math.PI/2;ring.position.y=.001;base.add(ring)
}
// Embedded textures are decoded from the GLB without secondary blob: fetches.
// PMX atlases can use the next UV tile (e.g. Phainon's cape). The
// embedded decoder bypasses GLTFLoader's sampler setup, so restore it here.
const wrap=mode=>mode===33071?T.ClampToEdgeWrapping:mode===33648?T.MirroredRepeatWrapping:T.RepeatWrapping
const imported=packed?.kind==='humanoid'
const manager=new T.LoadingManager()
if(imported)manager.setURLModifier(()=>{throw Error('External model file')})
const loader=new GLTFLoader(manager)
loader.register(parser=>({
 name:'EmbeddedTexture',
 async loadTexture(i){
  const {source,sampler}=parser.json.textures[i]
  const image=parser.json.images[source],params=parser.json.samplers?.[sampler]
  const bytes=await parser.getDependency('bufferView',image.bufferView)
  const bitmap=await createImageBitmap(new Blob([bytes],{type:image.mimeType}),{premultiplyAlpha:'none',colorSpaceConversion:'none'})
  const tex=new T.Texture(bitmap)
  tex.wrapS=wrap(params?.wrapS);tex.wrapT=wrap(params?.wrapT)
  tex.flipY=false;tex.needsUpdate=true
  return tex
 }
}))
 const listen=(key,fn)=>canvas.addEventListener(key,fn,{signal,passive:false})
 function dispose(){
  if(disposed)return
  disposed=true;events.abort();observer.disconnect()
  const items=new Set()
  scene.traverse(o=>{
   if(!o.isMesh)return
   items.add(o.geometry);items.add(o.material);items.add(o.skeleton)
   if(o.material.map)items.add(o.material.map)
  })
  for(const v of items){v?.dispose();if(v?.isTexture)v.image?.close?.()}
  renderer.dispose()
  renderer.forceContextLoss()
 }
 function draw(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!p||disposed||!w||!h)return
  // Render small high-DPI coaches at native resolution. Bound the extra
  // cost on large displays, keeping at least the previous resolution.
  const ratio=kit==='phainon'?Math.min(devicePixelRatio,3,Math.max(2,Math.sqrt(1600000/(w*h)))):Math.min(devicePixelRatio,2)
  if(w!==prevWidth||h!==prevHeight||ratio!==renderer.getPixelRatio()){
   renderer.setDrawingBufferSize(w,h,ratio)
   prevWidth=w;prevHeight=h
  }
  const r=Math.max(p.radius||1.04,(p.width||(p.mat?1.15:.69))*h/w,p.mat&&manual?Math.max(1.08*h/w,.56+.59*Math.sin(pitch)):0)/zoom
  cam.top=r;cam.bottom=-r;cam.left=-r*w/h;cam.right=-cam.left;cam.updateProjectionMatrix()
  const goal=new T.Vector3(...(p.target||[0,.825,0]))
  if(!p.mat&&!p.closeup&&zoom>1){
   const region=unis.exercise.value
   const y=[2,3120,1377,795,8188,5481,10462].includes(region)?.31:[0,1197,9103,9106,9107,3411,791].includes(region)?.80:1.30
   goal.y+=(y-(p.chair&&p.hip[1]<.7?.35:0)-goal.y)*(1-1/zoom)*1.55
  }
  const distance=act?.fit?Math.max(4,act.fit.top+act.fit.width):4
  cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(distance).add(goal)
  cam.lookAt(goal)
  renderer.render(scene,cam)
 }
 const observer=new ResizeObserver(draw);observer.observe(canvas)
 listen('webglcontextlost',e=>{e.preventDefault();if(!disposed)onError?.()})
 try{
  const glb=packed?await loader.parseAsync(imported?packed.bytes:packed,''):await loader.loadAsync(new URL(modelPath(kit),import.meta.url).href)
  model=glb.scene
  scene.add(model)
  if(imported&&!packed.profile){
   eyes=[];act=importedRig(glb,packed.bones)
   if(packed.template){
    const style=packed.template==='male'?{}:null
    const {shoes}=resolve3D(style)
    outfit(model,style)
    for(const side of [-1,1]){
     const foot=model.getObjectByName('J_Bip_'+(side<0?'L':'R')+'_Foot')
     if(foot)trainer(foot,side,shoes)
    }
   }else{
    // Leave embedded colours intact and avoid clipping highlights.
    importToon(glb)
    light.intensity=1.45;rim.intensity=1.1
   }
  }
  else if(custom){eyes=[];act=pmx?iceRig(glb,unis,kit):nahidaRig(glb,unis)}
  else {eyes=outfit(model,kit);act=rig(model,kit)}
 }catch(e){dispose();throw e}
 function view(index=3){
  if(!p)return
  manual=index!==3
  yaw=[0,Math.PI/2,Math.PI,p.yaw??(p.mat?1.22:.65)][index]
  pitch=index===3?(p.pitch??(p.mat?.45:.12)):(p.mat?.31:.11)
  zoom=1;onCamera?.(index);draw()
 }
 function show(code,t,d,flip,lit,beat){
  const demo=typeof code==='number'
  const phase=d?.5-.5*Math.cos(t/d*Math.PI*2):1
  const key=code
  p=beat?.lifts?beatChair(code==='8633',beat.lifts):demo?{hip:[0,.94,0],yaw:[.78,.49,2.52,2.91,.15][code],width:code===4?.88:.65} :beat?.dancePose??pose(code,t,d,flip)
  if(custom&&demo)p=extraPose(code,phase)
  // Hold a common framing across the three standing intervals and rests.
  if(beat?.interval){
   p.yaw=beat.boxing?.78:.26;p.pitch=.1;p.target=[0,.94,0];p.radius=1.125;p.width=.8
  }
  if(imported&&!packed.profile&&!packed.template)fitPose(p,act.fit)
  base.visible=!p.mat
  unis.exercise.value=Number(code)
  unis.strength.value=lit?.76+.24*phase:0
  unis.side.value=(flip?-1:1)*(p.active??activeSide(code,t,d))
  if(custom)act(p,String(code),t,d,flip,beat)
  else act(demo?code:p,phase)
  props(p)
  const blink=Math.max(0,1-Math.abs((t+1.38)%4.5-3)/.097)
  const lid=kit ? .12 : 0
  for(const e of eyes){
   e.morphTargetInfluences[0]=lid+(1-lid)*blink
   if(kit){
    e.morphTargetInfluences[1]=.20
    e.morphTargetInfluences[2]=.80
   }else e.morphTargetInfluences[1]=.12
  }
  const changedSide=flip!==lastFlip
  lastFlip=flip
  if(id!==key){id=key;if(!beat?.interval||!manual){view();return}}
  if(changedSide&&!manual)yaw=p.yaw??yaw
  draw()
 }
 const points=new Map()
 function magnify(k){zoom=clamp(k*zoom,.72,2.25);draw()}
 function rotate(dx,dy){
  manual=true;yaw+=dx;pitch=clamp(pitch+dy,-.08,1.48);onCamera?.(-1);draw()
 }
 const gap=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 listen('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e)})
 listen('pointermove',e=>{
  if(!points.has(e.pointerId))return
  const old=points.get(e.pointerId),dist=points.size===2?gap():0
  points.set(e.pointerId,e)
  if(dist>0)magnify(gap()/dist)
  else rotate((e.x-old.x)*.012,(e.y-old.y)*.007)
 })
 for(const key of ['pointerup','pointercancel','lostpointercapture'])listen(key,e=>points.delete(e.pointerId))
 listen('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.002))})
 listen('keydown',e=>{
  if(e.key.startsWith('Arrow')){
   e.preventDefault();rotate(({ArrowRight:.17,ArrowLeft:-.17})[e.key]||0,({ArrowUp:.07,ArrowDown:-.07})[e.key]||0)
  }
 })
 return {show,view,magnify,dispose}
}
