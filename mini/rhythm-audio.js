import {leadIn,LEFT,RIGHT} from './rhythm-chart.js'

// The effect bank uses one-second slots. See mini-tools/render-rhythm.py.
const effects={left:0,right:1,perfect:2,miss:3,combo:4,change:5,clear:6,count:7,go:8,select:9}
const bank='arcade.wav'

function cues({notes,end},tap){
 const events=[]
 const add=(at,name,gain,pan=0)=>events.push({at,name,gain,pan})
 for(let i=0;i<3;i++)add(i,i===2?'go':'count',.66)
 for(const [i,n] of notes.entries()){
  if(!tap){
   if(n.lane&LEFT)add(n.at,'left',.43,-.55)
   if(n.lane&RIGHT)add(n.at,'right',.43,.55)
  }
  if(i&&notes[i-1].section!==n.section)add(n.at-.38,'change',.38)
 }
 add(end,'clear',.62)
 return events.sort((a,b)=>a.at-b.at)
}

export function soundtrack(assets,track,onError){
 const file=speed=>track.id+'-'+Math.round(speed*100)+'.mp3'
 let context,origin,events=[],index=0,enabled=false,backing,preview,live=false
 const buffers=new Map(),active=new Set()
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
  if(!enabled||!context)return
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
  else if(unlock())buffer(bank)
 }
 function musicOn(value,speed){
  backing?.node?.stop()
  backing=null
  if(!value||!live)return
  const request=backing={}
  buffer(file(speed)).then(data=>{
   if(!data||request!==backing)return
   const start=origin+leadIn
   const offset=Math.max(0,context.currentTime-start)
   if(offset>=data.duration)return
   request.node=source(data,.67)
   request.node.start(Math.max(start,context.currentTime),offset)
  })
 }
 function stopPreview(){
  preview?.node?.stop()
  preview=null
 }
 function listen(speed,done){
  stopPreview()
  if(!unlock())return done()
  const request=preview={}
  buffer(file(speed)).then(data=>{
   if(preview!==request)return
   if(!data)return done()
   request.node=source(data,.76)
   request.node.onended=()=>{if(preview===request)done()}
   request.node.start()
  })
 }
 function stop(){
  stopPreview()
  live=false
  events=[]
  musicOn(false)
  silence()
 }
 function start(song,position,music,sfx,tap,speed){
  stop()
  enabled=sfx
  if(!(music||sfx)||!unlock())return
  live=true
  origin=context.currentTime-position
  events=cues(song,tap)
  index=events.findIndex(e=>e.at>=position)
  if(index<0)index=events.length
  musicOn(music,speed)
  schedule()
 }
 function clock(){
  if(!live||context.state!=='running')return null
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
  context?.close().catch(()=>{})
 }
 return {start,clock,schedule,stop,close,fx,listen,stopPreview,effectsOn,musicOn}
}
