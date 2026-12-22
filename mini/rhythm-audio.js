import {leadIn,LEFT,RIGHT} from './rhythm-chart.js'
import {musicBlocks} from './rhythm-stretch.js'

// The effect bank uses one-second slots. See mini-tools/render-rhythm.py.
const effects={left:0,right:1,perfect:2,miss:3,combo:4,change:5,clear:6,count:7,go:8,select:9}
const bank='arcade.flac'

function cues({notes,end,clearAt=end},tap){
 const events=[]
 const add=(at,name,gain,pan=0)=>events.push({at,name,gain,pan})
 for(let i=0;i<3;i++)add(i,i===2?'go':'count',.66)
 for(const [i,n] of notes.entries()){
  if(!tap){
   const gain=n.strong?.65:.43
   if(n.lane&LEFT)add(n.at,'left',gain,-.55)
   if(n.lane&RIGHT)add(n.at,'right',gain,.55)
  }
  if(i&&notes[i-1].section!==n.section)add(n.at-.38,'change',.38)
 }
 add(clearAt,'clear',.62)
 return events.sort((a,b)=>a.at-b.at)
}

export function soundtrack(assets,track,onError){
 const file=(track.audio||track.id)+'-100.mp3'
 let speed=1,previewRequest,clip,cut
 let context,origin,events=[],index=0,enabled=false,backing,preview,live=false
 const buffers=new Map(),active=new Set()
 if(track.buffer)buffers.set(file,Promise.resolve(track.buffer))
 const controller=new AbortController()
 function unlock(){
  try{
   context??=new AudioContext({latencyHint:'interactive'})
   if(context.state!=='running')context.resume().catch(()=>onError())
   return true
  }catch{onError();return false}
 }
 function buffer(name){
  if(!buffers.has(name)){
   buffers.set(name,assets.get(name).arrayBuffer()
    .then(data=>context.decodeAudioData(data)).catch(()=>{
    buffers.delete(name)
    if(!controller.signal.aborted)onError()
    return null
   }))
  }
  return buffers.get(name)
 }
 // Keep just the current practice cut. The decoded original stays intact.
 function excerpt(original,range){
  if(!range)return original
  const [from,to]=range
  if(cut?.from===from&&cut.to===to)return cut.data
  const hz=original.sampleRate,start=Math.round(from*hz),length=Math.round((to-from)*hz)
  const data=context.createBuffer(original.numberOfChannels,length,hz)
  for(let c=0;c<original.numberOfChannels;c++){
   const out=data.getChannelData(c)
   out.set(original.getChannelData(c).subarray(start,start+length))
   for(let i=0;i<hz*.1;i++){
    out[i]*=Math.min(1,i/(hz*.015))
    out[length-i-1]*=i/(hz*.1)
   }
  }
  cut={from,to,data}
  return data
 }
 // Each block starts at an absolute time on the chart clock. Keep two
 // blocks queued behind the current one, even when rendering is busy.
 function playTrack(original,rate,zero,volume,done,previous){
  const nodes=new Set(),level=context.createGain()
  const offset=Math.max(0,context.currentTime-zero)
  const blocks=musicBlocks(context,original,rate,offset)
  let fadeIn=previous ? .01 : offset>.01 ? .005 : 0
  level.connect(context.destination)
  level.gain.value=volume
  function stop(fadeAt){
   if(fadeAt!==undefined){
    level.gain.cancelScheduledValues(fadeAt)
    level.gain.setValueAtTime(level.gain.value,fadeAt)
    level.gain.linearRampToValueAtTime(0,fadeAt+.01)
   }
   for(const node of nodes){
    node.onended=null
    node.stop(fadeAt===undefined?0:fadeAt+.01)
   }
   nodes.clear()
  }
  function enqueue(){
   try{scheduleBlock()}catch{
    stop()
    previous?.stop()
    if(!controller.signal.aborted)onError()
   }
  }
  function scheduleBlock(){
   for(;;){
    const next=blocks.next()
    if(next.done)return
    const {data,at}=next.value
    const when=Math.max(context.currentTime,zero+at)
    const offset=when-(zero+at)
    if(offset>=data.duration)continue
    const node=context.createBufferSource()
    node.buffer=data
    node.connect(level)
    if(fadeIn){
     previous?.stop(when)
     previous=null
     level.gain.setValueAtTime(0,when)
     level.gain.linearRampToValueAtTime(volume,when+fadeIn)
     fadeIn=0
    }
    nodes.add(node)
    node.onended=()=>{
     nodes.delete(node)
     enqueue()
     if(!nodes.size)done?.()
    }
    node.start(when,offset)
    return
   }
  }
  for(let i=0;i<3;i++){
   enqueue()
   if(!nodes.size){queueMicrotask(()=>done?.());break}
  }
  return stop
 }
 function source(data,gain,pan=0){
  const node=context.createBufferSource(),level=context.createGain()
  node.buffer=data
  level.gain.value=gain
  node.connect(level)
  if(pan&&context.createStereoPanner){
   const stereo=context.createStereoPanner()
   stereo.pan.value=pan
   level.connect(stereo).connect(context.destination)
  }else level.connect(context.destination)
  return node
 }
 function fx(name,gain=.48,pan=0,at=null){
  if(!enabled||!context||!assets.has(bank))return
  const owner=events
  buffer(bank).then(data=>{
   if(!enabled||!data||owner!==events||controller.signal.aborted)return
   const when=at===null?context.currentTime:origin+at
   if(when<context.currentTime-.06)return
   const node=source(data,gain,pan)
   active.add(node)
   node.onended=()=>active.delete(node)
   node.start(when,effects[name],1)
  })
 }
 function silence(){
  for(const node of active)node.stop()
  active.clear()
 }
 function effectsOn(value){
  enabled=value
  if(!value)silence()
  else if(assets.has(bank)&&unlock())buffer(bank)
 }
 function musicOn(value){
  backing?.stop?.()
  backing=null
  if(!value||!live)return
  const request=backing={}
  buffer(file).then(data=>{
   if(!data||request!==backing)return
   request.stop=playTrack(excerpt(data,clip),speed,origin+leadIn,.67)
  })
 }
 function stopPreview(){
  previewRequest=null
  preview?.stop()
  preview=null
 }
 function listen(rate,done,range){
  if(!unlock())return done()
  const request=previewRequest={}
  buffer(file).then(data=>{
   if(previewRequest!==request)return
   if(!data)return done()
   data=excerpt(data,range)
   // Convert through the original timeline so a speed change never rewinds.
   const now=context.currentTime
   const position=preview?(now-preview.origin)*preview.rate:0
   if(position>=data.duration)return done()
   const current={origin:now-position/rate,rate}
   current.stop=playTrack(data,rate,current.origin,.76,()=>{
    if(preview===current)done()
   },preview)
   preview=current
  })
 }
 function stop(){
  stopPreview()
  live=false
  events=[]
  musicOn(false)
  silence()
 }
 function start(song,position,music,sfx,tap){
  stop()
  speed=song.speed
  clip=song.clip
  enabled=sfx
  if(!(music||sfx)||!unlock())return
  live=true
  origin=context.currentTime-position
  events=cues(song,tap)
  index=events.findIndex(e=>e.at>=position)
  if(index<0)index=events.length
  musicOn(music)
  schedule()
 }
 function clock(stopping=false){
  if(!live||context.state!=='running')return null
  // On pause the device still plays its queued samples. Resume after those
  // samples, while the live display follows the sound reaching the listener.
  if(stopping)return context.currentTime-origin
  const stamp=context.getOutputTimestamp?.()
  if(stamp?.performanceTime&&stamp.contextTime>0){
   const delta=(performance.now()-stamp.performanceTime)/1000
   if(delta>=0&&delta<.1)return stamp.contextTime+delta-origin
  }
  return context.currentTime-(context.outputLatency||0)-origin
 }
 function schedule(){
  if(!live)return
  while(index<events.length&&origin+events[index].at<context.currentTime+.24){
   const {name,gain,pan,at}=events[index++]
   fx(name,gain,pan,at)
  }
 }
 function close(){
  controller.abort()
  stop()
  cut=null
  buffers.clear()
  context?.close().catch(()=>{})
 }
 return {start,clock,schedule,stop,close,fx,listen,stopPreview,effectsOn,musicOn}
}
