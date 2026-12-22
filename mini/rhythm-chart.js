import {movement} from './movements.js'
import {sampleMotion,timelines} from './keyframes.js'
// Lane masks. A chord is one repetition, even in the two-key game.
export const LEFT=1, RIGHT=2, BOTH=LEFT|RIGHT
export const leadIn=3
export const travel=1.95

// One tick is an eighth note. The count-in stays three seconds.
export function chart(speed=1,track={id:'skyline',bpm:100}){
 if(track.id==='flare')return flareChart(speed,track.tap,track.part,track.hard)
 if(track.id==='hiit'||track.id==='remix')return relay(speed,track)
 const tick=30/track.bpm/speed
 const time=n=>leadIn+n*tick
 const notes=[]
 let cursor=0
 function phrase(count,pattern,step,section){
  for(let i=0;i<count;i++){
   notes.push({at:time(cursor),lane:pattern[i%pattern.length],section})
   cursor+=step
  }
 }
 if(track.id==='fireline'){
  // 8 bars of half-time lifts, 8 on the beat, a 4-bar bridge and a 12-bar finale.
  phrase(16,[LEFT,RIGHT],4,'lift')
  phrase(32,[LEFT,RIGHT],2,'drive')
  phrase(8,[BOTH],4,'power')
  phrase(32,[RIGHT,RIGHT,LEFT,LEFT],2,'double')
  phrase(8,[BOTH],4,'finish')
  return {speed,tick,notes,stages:[16,40,40],end:time(cursor)}
 }
 phrase(30,[BOTH],2,'both')
 phrase(20,[LEFT,RIGHT],2,'alternate')
 const rest=time(cursor)
 cursor+=4
 phrase(20,[RIGHT,LEFT],1,'fast')
 phrase(24,[LEFT,LEFT,RIGHT,BOTH],2,'pattern')
 phrase(6,[LEFT,RIGHT],1,'sprint')
 return {speed,tick,notes,stages:[30,40,30],rest,end:time(cursor+2)}
}

export function judge({notes,hard,tick}){
 // Eighth-note fills must have disjoint judgement windows at full speed.
 const window=hard?Math.min(.14,tick*.49):.14
 let current=0,pressed=0,worst=0
 const stats={perfect:0,good:0,miss:0,combo:0,best:0}
 function settle(grade){
  stats[grade]++
  stats.combo=grade==='miss'?0:stats.combo+1
  stats.best=Math.max(stats.combo,stats.best)
  current++
  pressed=worst=0
  return grade
 }
 function advance(now){
  let missed=false
  while(current<notes.length&&now>notes[current].at+window){
   settle('miss')
   missed=true
  }
  return missed?'miss':null
 }
 function tap(now,lane){
  const missed=advance(now)
  const note=notes[current]
  if(!note||now<note.at-window||pressed&lane)return missed
  if(!(lane&note.lane))return settle('miss')
  pressed|=lane
  worst=Math.max(worst,Math.abs(now-note.at))
  return pressed===note.lane?settle(worst<=.07?'perfect':'good'):null
 }
 return {advance,tap,stats}
}

// All timestamps are derived from the original 32 bars, including the recovery
// windows. Sampling from the audio clock keeps pauses and dropped frames exact.
const controlled=new Set(['5063','5062','9977','4580','11095','3414','0961','4410'])
export function remixStep(m,boost){
 if(!m.period)return 0
 const limit=controlled.has(m.id)||m.category==='器械'?1:boost?1.6:1
 // Half-second multiples put the effort on a beat or its eighth-note pickup.
 return Math.max(.5,Math.ceil(m.period/limit*2-1e-8)/2)
}

function relay(speed,track){
 const beat=.5/speed,notes=[],blocks=[],stages=[]
 const at=seconds=>leadIn+seconds/speed
 function section(id,start,length,step,stage,kind='work',flip=false,reverse=false){
  const m=movement(id)
  const hold=!m.period,span=step||2
  const count=Math.floor(length/span)
  const cycles=m.side==='alternate'?count-count%2:count
  const block={m,at:at(start),end:at(start+length),step:step/speed,cycles,stage,kind,flip,reverse}
  blocks.push(block)
  if(kind!=='work')return
  const before=notes.length
  // Reserve every actual peak before filling the spaces with tap-only
  // percussion. Use the same subdivision for pickups as for the effort.
  const peaks=new Map()
  for(let i=0;i<cycles;i++){
   const mid=(i+.5)*span
   let lane=BOTH
   if(hold)lane=i%2?RIGHT:LEFT
   else if(m.side==='alternate'){
    const side=sampleMotion(id,(i+.5)*m.period).side??(i%2?-1:1)
    lane=side<0?LEFT:RIGHT
   }else if(m.side!=='none')lane=(timelines[id].active===-1)!==flip?LEFT:RIGHT
   peaks.set(mid,lane)
  }
  const push=(pos,lane)=>notes.push({at:at(start+pos),lane,section:stage})
  if(track.tap){
   const fill=[LEFT,RIGHT,RIGHT,LEFT,RIGHT,LEFT,LEFT,RIGHT]
   for(let pos=span/2%.5,j=0;pos<length;pos+=.5){
    push(pos,peaks.get(pos)??fill[j++%fill.length])
   }
  }else peaks.forEach((lane,pos)=>push(pos,lane))
  stages.push(notes.length-before)
 }
 if(track.id==='hiit'){
  section('4420',0,4,1,1,'intro')
  section('9106',4,16,1,1)
  section('4420',20,4,1,2,'rest')
  section('1197',24,16,4,2)
  section('4420',40,4,1,3,'rest')
  section('9107',44,16,2,3)
  section('4420',60,4,1,3,'cool')
 }else{
  const m=movement(track.move)||movement('5537')
  const step=remixStep(m,track.boost)
  const swap=m.side==='half'||m.side==='set'
  section(m.id,0,32,step,1)
  section(m.id,32,32,step,2,'work',swap,m.reverse)
 }
 return {speed,tick:beat/2,notes,stages,blocks,end:at(64)}
}

export function motionAt(song,time){
 const blocks=song.blocks
 const index=time>=song.end?blocks.length-1:blocks.findIndex(b=>time<b.end)
 const b=blocks[index],{m}=b
 const elapsed=Math.max(0,time-b.at)
 let phase=b.step?Math.min(b.cycles,elapsed/b.step):0
 if(b.points&&time>b.at){
  const i=b.points.findIndex(t=>t>=time)
  phase=i<0?b.cycles:(i-1+(time-b.points[i-1])/(b.points[i]-b.points[i-1]))/2
 }
 const local=b.step?(b.reverse?b.cycles-phase:phase)*m.period:elapsed
 return {block:b,next:blocks[index+1],id:m.id,time:local,d:m.period,flip:b.flip}
}

// HOYO-MiX × YMIR vocal mix, 213.692 s. The piano bridge leaves the
// metronomic grid. Re-anchor on the returning kick at 140.71 s and use
// measured onsets for the piano, syncopated fills and final ritardando.
function flareChart(speed,tap,part,hard=false){
 const beat=60/148,at=t=>leadIn+t/speed
 const blocks=[],notes=[],stages=[0,0,0]
 const time=n=>n*beat+(n<300?-.009:.033)
 const punch='3531',knee='5537',step='9107'
 let cursor=0
 function block(id,end,cycles,stage,kind){
  const span=(end-cursor)/cycles
  blocks.push({m:movement(id),at:at(cursor),end:at(end),step:span/speed,cycles,stage,kind,flip:false})
  cursor=end
 }
 function march(end,stage,kind='rest'){
  const start=cursor
  const pairTime=kind==='outro'?2.6:kind==='cool'?2:4*beat
  const pairs=Math.max(1,Math.round((end-start)/pairTime))
  block('4420',end,pairs*2,stage,kind)
  // Follow the marching feet in recovery. Tap mode follows the recorded
  // accents until the sustained final chord, then joins the same steps.
  if(hard&&(!tap||kind==='outro')){
   const step=(end-start)/(pairs*2)
   for(let i=0;i<pairs*2;i++)add(start+(i+.5)*step,i%2?LEFT:RIGHT,stage)
  }
 }
 function add(t,lane,stage){
  notes.push({at:at(t),lane,section:stage})
  stages[stage-1]++
 }
 function accents(stage,times,pattern=[LEFT,RIGHT,LEFT,BOTH]){
  if(tap)times.forEach((t,i)=>add(t,pattern[i%pattern.length],stage))
 }
 function phrase(stage,id,start,count,stride,fill=[]){
  // Start the wind-up half a rep before the strong beat.
  const begin=time(start-stride/2)
  // Hold the previous neutral pose for a short pickup instead of
  // squeezing a full pair of marching steps into a single beat.
  if(begin-cursor>.001&&begin-cursor<.7){
   blocks.at(-1).end=at(begin)
   cursor=begin
  }else if(begin>cursor+.001)march(begin,stage,cursor===0?'intro':'rest')
  const m=movement(id)
  block(id,time(start+(count-.5)*stride),count,stage,'work')
  for(let i=0;i<count;i++){
   const n=start+i*stride
   const side=sampleMotion(id,(i+.5)*m.period).side
   const lane=side<0?LEFT:RIGHT
   add(time(n),lane,stage)
   if(tap&&fill.length){
    const pattern=fill[i%fill.length]
    for(let j=0;j<pattern.length;j++)if(pattern[j]&&(i<count-1||j+1<stride-1))add(time(n+j+1),pattern[j],stage)
   }
  }
 }
 // Only the tap chart gets offbeat snare pickups. Keep the physical
 // punches at most one per beat, with half-time power hits between runs.
 function combo(stage,start,count,stride=1){
  phrase(stage,punch,start,count,stride)
  const b=blocks.at(-1)
  b.power=stride===1?.78:1
  b.rush=stride===1
  const hits=notes.splice(-count)
  for(const [i,n] of hits.entries()){
   const strong=i%4===3||i===count-1
   n.strong=strong
   notes.push(n)
   if(!tap)continue
   const opposite=n.lane===LEFT?RIGHT:LEFT
   const pos=start+i*stride
   if(stride===2){
    if(i%4===2)add(time(pos+.5),opposite,stage)
    add(time(pos+1),strong?BOTH:opposite,stage)
    if(i%4===1)add(time(pos+1.5),n.lane,stage)
   }else if(i<count-1&&[1,4,5,7].includes(i%8)){
    add(time(pos+.5),i%8===7?BOTH:opposite,stage)
   }
  }
 }
 function breakMove(stage,id,start){
  phrase(stage,id,start,4,4,[[LEFT,RIGHT,LEFT],[RIGHT,BOTH,LEFT],[LEFT,RIGHT,BOTH],[RIGHT,LEFT,RIGHT]])
 }
 const L=LEFT,R=RIGHT,B=BOTH
 // 1 — Guitar pickup, backbeat punches, then open the stance.
 accents(1,[1.615,2.428,3.031,4.049,5.261,5.665,6.279],[L,R,R,B,L,R,B])
 if(hard){
  combo(1,18,8,2)
  combo(1,34,16)
  combo(1,51,4,2)
  combo(1,59,8)
  breakMove(1,step,69)
  combo(1,84,14)
 }else{
  phrase(1,punch,18,24,2,[[],[R],[],[L],[],[R],[],[B]])
  phrase(1,step,67,8,4,[[R,0,L],[0,B],[L,R,L],[0,R,L]])
 }
 march(time(122),2)
 if(hard)accents(2,[40.54,42.16,43.78,45.40,47.02],[L,R])
 accents(2,[49.042,49.451],[L,R])
 // 2 — Knee drives, bass break, double-time taps over alternating punches.
 if(hard){
  breakMove(2,knee,124)
  combo(2,139,16)
  combo(2,156,4,2)
  combo(2,164,12)
  accents(2,[72.149,72.558],[L,R])
  breakMove(2,step,182)
  combo(2,197,16)
  combo(2,214,8,2)
  combo(2,230,16)
  combo(2,247,12)
 }else{
  phrase(2,knee,124,8,4,[[L,R,L],[0,B],[L,0,L],[R,L,B]])
  phrase(2,punch,160,8,2,[[L],[R],[],[B]])
  accents(2,[72.149,72.558],[L,R])
  phrase(2,step,182,8,4,[[R,L,R],[L,R,B]])
  phrase(2,punch,213,24,2,[[L],[R],[L],[B],[L],[],[R],[B]])
 }
 march(126.62,3,'piano')
 accents(3,[105.42,106.25,107.07,108.78,112.62,113.18,114.17,114.86,116.15,118.01,119.94,121.82,123.73,124.7,125.64,126.62],[B,R,L,R,L,R,L,R])
 // 3 — Guitar swell, drums return on a new downbeat, then the final roll.
 march(time(345),3,'build')
 accents(3,[127.58,129.2,130.69,132.21,133.83,134.33,139.496],[B,L,R,L,R,B,L])
 if(hard){
  breakMove(3,knee,347)
  combo(3,362,16)
  breakMove(3,step,380)
  combo(3,395,16)
  combo(3,412,8,2)
  combo(3,428,16)
  combo(3,445,4,2)
  combo(3,453,18)
 }else{
  phrase(3,knee,347,8,4,[[L,R,L],[L,0,B],[L,R,L],[R,L,B]])
  phrase(3,step,379,8,4,[[R,L,B],[L,R,L],[L,R,L],[R,L,B]])
  phrase(3,punch,411,16,2,[[L],[R],[L],[B]])
  phrase(3,punch,443,14,2,[[B],[R],[L],[B]])
 }
 accents(3,[191.46,191.92,192.496,193.144,193.908,194.312,194.756,195.235],[R,L,R,B,L,R,L,B])
 if(hard)march(195.65,3,'cool')
 march(213.692,3,hard?'outro':'cool')
 const song={speed,tick:beat/2/speed,notes,stages,blocks,end:at(cursor),flare:true,hard}
 // Standalone practice clips include an audible pickup, without changing
 // the peak times or squeezing a partial rep into the next movement.
 const clip=hard?null:[null,[0,40.54],[47.02,time(260)],[138.38,195.9]][part]
 if(!clip){
  // The last 18 seconds are a sustained guitar tail. Let it ring under
  // the tap results instead of leaving the player watching empty lanes.
  if(tap&&!hard)song.clearAt=notes.at(-1).at+.65
  return song
 }
 const [from,to]=clip,shift=from/speed,end=at(to-from)
 const selected=notes.filter(n=>n.at>=at(from)&&n.at<at(to)).map(n=>({...n,at:n.at-shift}))
 const moves=blocks.filter(b=>b.end>at(from)+.001&&b.at<at(to)-.001).map(b=>{
  const start=Math.max(leadIn,b.at-shift),finish=Math.min(end,b.end-shift)
  if(b.kind==='work')return {...b,at:start,end:finish}
  const cycles=2*Math.max(1,Math.round((finish-start)/(2*b.step)))
  return {...b,stage:part,kind:start===leadIn?'intro':finish===end?'cool':b.kind,
   at:start,end:finish,cycles,step:(finish-start)/cycles}
 })
 return {...song,clip,end,notes:selected,stages:[selected.length],blocks:moves}
}
