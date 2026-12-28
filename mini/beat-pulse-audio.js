import {liftCues} from './beat-pulse-chart.js'

// Original D-major / B-minor groove. Positions in the score are sixteenths,
// measured from the end of the four-beat count-in. No media downloads.
const chord={
 B:[35,50,54,57,61], G:[31,50,54,57,59], D:[38,49,52,54,57],
 A:[33,49,52,57,59], E:[28,50,54,55,59], F:[30,49,52,54,57]
}
const changes=['BGDABGEA','DABGDFEA','GBDAGBEA','DGBADEGD']
// [onset, pitch, length]. Short answers leave the downbeats clear for the feet.
const lines={
 B:[[0,74,3],[3,78,2],[6,81,3],[10,78,2],[12,76,3]],
 G:[[2,74,2],[4,71,4],[10,69,2],[12,71,2],[14,74,2]],
 D:[[0,78,4],[6,76,2],[8,74,3],[12,69,3]],
 A:[[0,73,3],[4,71,2],[6,69,5],[14,73,2]],
 E:[[0,71,3],[3,74,2],[6,76,3],[10,79,2],[12,78,4]],
 F:[[2,73,2],[4,76,5],[10,73,2],[12,69,3]]
}
const answers=[
 [[0,76,3],[3,78,3],[6,74,5],[12,71,2],[14,74,2]],
 [[0,74,3],[4,76,2],[6,78,4],[12,74,3]],
 [[0,76,3],[4,73,2],[6,69,5]]
]
const tau=2*Math.PI
const rate=24000

// One-shots are shared across every bar, including long sessions. Gentle
// overtones keep the pitch of the bass legible through phone speakers.
function sample(ctx,voice,key){
 const duration={kick:.34,clap:.19,hat:.09,bass:.6,key:1.35,bell:1.12,click:.1,bump:.16}[voice]
 const b=ctx.createBuffer(1,Math.ceil(duration*rate),rate)
 const data=b.getChannelData(0)
 const freq=440*2**((key-69)/12)
 let seed=39,low=0,high=0
 for(let i=0;i<data.length;i++){
  const t=i/rate,x=tau*freq*t
  let y
  if(voice==='kick'){
   y=Math.sin(tau*(52*t+2.34*(1-Math.exp(-54*t))))*Math.exp(-12*t)
  }else if(voice==='hat'||voice==='clap'){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   const n=seed/2147483648-1
   low+=.24*(n-low)
   high+=.72*(n-high)
   if(voice==='hat')y=(n-high)*Math.exp(-47*t)
   else{
    const attack=t<.028?Math.exp(-260*(t%.009)):Math.exp(-23*(t-.028))*.6
    y=(high-low)*attack+.12*Math.sin(192*tau*t)*Math.exp(-29*t)
   }
  }else if(voice==='bass'){
   y=(.73*Math.sin(x)+.25*Math.sin(2*x)+.12*Math.sin(3*x))*Math.exp(-3*t)*Math.min(1,t/.009)
  }else if(voice==='bump'){
   y=Math.sin(x*(1-.5*t/duration))*Math.exp(-28*t)
  }else if(voice==='click'){
   y=Math.sin(x)*Math.exp(-55*t)
  }else{
   const attack=Math.min(1,t/(voice==='key'?.019:.007))
   const tone=.71*Math.sin(x)+.19*Math.sin(2.003*x)+.1*Math.sin(3*x)*Math.exp(-10*t)
   y=tone*attack*Math.exp(-(voice==='key'?2.6:4.4)*t)
  }
  data[i]=y*Math.min(1,t/.002,(duration-t)/.018)
 }
 return b
}

export function createPulseAudio(){
 let ctx,session,output,timer,disposed=false
 const samples=new Map(),active=new Set()
 const wall=()=>performance.now()*.001
 function note(voice,key,at,volume,length=Infinity){
  const id=voice+key
  if(!samples.has(id))samples.set(id,sample(ctx,voice,key))
  const src=ctx.createBufferSource(),env=ctx.createGain()
  src.buffer=samples.get(id)
  const duration=Math.min(length,src.buffer.duration)
  env.gain.setValueAtTime(volume,at)
  if(duration<src.buffer.duration){
   env.gain.setValueAtTime(volume,at+duration*.77)
   env.gain.linearRampToValueAtTime(0,at+duration)
  }
  src.connect(env)
  env.connect(output)
  active.add(src)
  src.onended=()=>{active.delete(src);src.disconnect();env.disconnect()}
  src.start(at,0,duration)
 }
 function play(s,slot,at){
  const beat=s.beat,step=beat/4,clock=slot-16
  if(clock<0){
   if(!(slot%4))note('click',slot===12?81:74,at,.31)
   return
  }
  const bar=Math.floor(clock/16),part=bar>>3,local=bar%8,k=clock%16
  const lift=s.mode==='lift',last=s.total*4-slot,ending=last<=32
  const section=lift||last<=128?3:part%4
  const c=changes[section][local], [root,...keys]=chord[c]
  const pad=(v,len)=>keys.forEach((p,i)=>note('key',p,at+.006*i,v,len))
  if(lift){
   // Only two cue colours: higher for lift, lower for release. No rapid
   // percussion or extra repetitions in the final eight beats.
   const n=clock/4,pair=liftCues.find(([start,hold])=>n===start||n===start+hold)
   if(pair)note('bell',n===pair[0]?78:69,at,n===pair[0]?.24:.18)
   if(!k){
    pad(.095,2.25*beat)
    note('bass',root+12,at,.145)
   }else if(k===8&&!ending)pad(.054,beat*1.7)
   if(!ending){
    if(k%8===0)note('kick',0,at,.17)
    if(k%8===4)note('hat',0,at,.16)
    if((k===6||k===14)&&!pair)note('key',keys[k===6?2:1]+12,at,.059,beat)
   }else if(last===16)note('bell',74,at,.12)
   return
  }
  if(ending&&last<=16){
   if(!k){
    note('kick',0,at,.44)
    note('bass',38,at,.28)
    chord.D.slice(1).forEach(p=>note('key',p,at,.1))
    note('bell',74,at,.23)
   }
   return
  }
  const easy=section===3
  if(!(k%(easy?8:4)))note('kick',0,at,easy?.31:k===0?.54:.49)
  if(k%8===4)note('clap',0,at,easy?.14:.34)
  if(k%4===2)note('hat',0,at,easy?.2:.37)
  if(!easy&&section>0&&(k===7||k===15))note('hat',0,at,.18)
  if(!easy&&local===7&&(k===10||k===14))note('clap',0,at,.2)
  if(easy){
   if(!k||k===8)note('bass',root,at,.24,1.4*beat)
   if(!k)pad(.095,3*beat)
   if(k===6||k===12)note('key',keys[k===6?3:2]+12,at,.118)
   return
  }
  if(k%4===2)note('bass',root+(k===14&&local%2?12:0),at,.32,step*1.95)
  if(k===0||k===6||k===12)pad(k?.074:.084,step*(k===6?3:4))
  // Each return from recovery changes the call and response.
  const round=Math.floor(part/4)%3
  const tune=local===7?answers[2]:local===4?answers[round]:local===5?answers[(round+1)%3]:lines[c]
  for(const [start,pitch,length] of tune){
   if(start===k){
    const low=round===2&&local<4
    note(low?'key':'bell',low?pitch-12:pitch,at,.211,step*(length+.35))
    if(length>=3)note('bell',pitch,at+step*3,low?.079:.046,step*2)
   }
  }
 }
 function silence(){
  clearInterval(timer)
  if(!output)return
  const old=output,t=ctx.currentTime
  output=null
  old.gain.cancelScheduledValues(t)
  old.gain.setTargetAtTime(0,t,.003)
  for(const src of active){try{src.stop(t+.017)}catch{}}
  active.clear()
  setTimeout(()=>old.disconnect(),42)
 }
 function pause(){
  session=null
  try{silence()}catch{}
 }
 function queue(){
  const s=session
  if(!s||s.muted||!output||ctx.state!=='running')return
  try{
   const now=ctx.currentTime
   const t=s.seconds+wall()-s.started
   const step=s.beat/4
   // Drop late steps after a stalled frame instead of firing them in a burst.
   s.cursor=Math.max(s.cursor,Math.ceil((t-.045)/step))
   while(s.cursor<s.total*4&&s.cursor*step<t+.3){
    play(s,s.cursor,now+Math.max(.004,s.cursor*step-t))
    s.cursor++
   }
   if(s.cursor>=s.total*4)clearInterval(timer)
  }catch{pause()}
 }
 function enable(){
  if(!session||session.muted||disposed)return
  try{
   const Engine=globalThis.AudioContext||globalThis.webkitAudioContext
   if(!Engine)return
   ctx??=new Engine({latencyHint:'interactive'})
   const s=session
   output=ctx.createGain()
   output.gain.value=s.mode==='lift'?1.09:.84
   output.connect(ctx.destination)
   if(ctx.state!=='running')ctx.resume()?.then(()=>{if(s===session)queue()}).catch(()=>{})
   queue()
   if(session&&output&&s.cursor<s.total*4)timer=setInterval(queue,40)
  }catch{pause()}
 }
 function start(seconds,bpm,mode,muted,totalBeats){
  pause()
  if(disposed||!Number.isFinite(seconds)||!Number.isFinite(bpm)||bpm<=0)return
  session={seconds:Math.max(0,seconds),beat:60/bpm,mode,muted:!!muted,started:wall(),cursor:0,
   total:Number.isFinite(totalBeats)?totalBeats:mode==='lift'?100:Infinity}
  enable()
 }
 function mute(value){
  if(!session||session.muted===!!value)return
  session.muted=!!value
  if(value){try{silence()}catch{}}
  else{
   session.cursor=0 // Re-queue any upcoming notes cancelled by muting.
   enable()
  }
 }
 function hit(good){
  if(!output||!session||session.muted||session.mode==='lift'||ctx.state!=='running')return
  try{note(good?'bell':'bump',good?81:49,ctx.currentTime+.004,good?.105:.13,.14)}catch{}
 }
 function hidden(){
  if(document.hidden)pause()
 }
 globalThis.document?.addEventListener('visibilitychange',hidden)
 function dispose(){
  disposed=true
  globalThis.document?.removeEventListener('visibilitychange',hidden)
  pause()
  samples.clear()
  try{ctx?.close()?.catch(()=>{})}catch{}
  ctx=null
 }
 return {start,pause,mute,hit,dispose}
}
