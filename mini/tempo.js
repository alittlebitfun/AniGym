import {movement} from './movements.js'
import {progress} from './coaching.js'

export const workoutSpeeds=Object.freeze([.5,.75,1,1.25,1.5,2])
export const rhythmSpeeds=Object.freeze(workoutSpeeds.filter(n=>n<=1))
export const studioSpeeds=Object.freeze([.25,...workoutSpeeds])
const key=studio=>studio?'ogMini.studioSpeed':'ogMini.speed'
const valid=(value,studio)=>(studio?studioSpeeds:workoutSpeeds).includes(value)
export function readSpeed(studio=false){
 try{
  const value=Number(localStorage.getItem(key(studio)))
  if(valid(value,studio))return value
 }catch{}
 return 1
}
export function saveSpeed(value,studio=false){
 if(!valid(value,studio))return false
 try{localStorage.setItem(key(studio),String(value));return true}catch{return false}
}

// One preference for the player and Course Lab. Restrict rhythm charts to
// their authored range without overwriting a faster workout on entry.
export function bindSpeedPicker(el,{mode='workout',value,onChange}){
 const studio=mode==='studio',rhythm=mode==='rhythm'
 const rates=studio?studioSpeeds:rhythm?rhythmSpeeds:workoutSpeeds
 let current=rates.includes(value)?value:1
 function choose(rate){
  if(!rates.includes(rate)||rate===current)return
  current=rate
  if(rhythm)paint()
  onChange(rate,saveSpeed(rate,studio))
 }
 function paint(){
  for(const b of el.children)b.setAttribute('aria-pressed',String(Number(b.dataset.beat)===current))
 }
 if(rhythm){
  el.replaceChildren(...rates.map(rate=>{
   const button=document.createElement('button')
   button.type='button'
   button.dataset.beat=String(rate)
   button.textContent=rate+'×'
   button.onclick=()=>choose(rate)
   return button
  }))
  paint()
 }else{
  el.replaceChildren(...rates.map(rate=>new Option(rate+'×',String(rate))))
  el.value=String(current)
  el.onchange=()=>choose(Number(el.value))
 }
}

// Only the demonstration is retimed. Work, rest, and the side-change cue
// use wall time. The timeline is split at that cue for half-side and circle
// exercises. Alternating arms and legs always finish on a complete pair.
const split=m=>m.side==='half'||m.reverse
const unit=m=>m.period*(m.side==='alternate'?2:1)
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
const epsilon=1e-8
function segment(length,quantum,speed,at=0,offset=0){
 const left=length-at
 const target=(offset+left*speed)/quantum
 // A late speed change must never cause a sprint to finish an extra rep.
 const min=Math.max(1,Math.ceil((offset+left*.5)/quantum-epsilon))
 const max=Math.floor((offset+left*2)/quantum+epsilon)
 // On an exact tie, let a slower selection visibly slow a short set.
 const nearest=speed<1?Math.ceil(target-.5-epsilon):Math.floor(target+.5+epsilon)
 const span=clamp(nearest,min,max)*quantum
 return {at,offset,span:Math.abs(span-length)<epsilon?length:span}
}
export function makeTempo(id,sec,speed=1){
 const m=movement(id)
 if(!valid(speed))speed=1
 const length=split(m)?sec/2:sec
 const part=m.period?segment(length,unit(m),speed):null
 return {id,sec,speed,parts:part?(split(m)?[part,part]:[part]):[]}
}
// The current motion time is the anchor. Resuming or changing speed, even
// during a mirrored rep, preserves its pose and the count already completed.
function position({at,offset,span},local,length){
 if(local<at)return local/at*offset
 if(local===length)return span
 return offset+(local-at)*((span-offset)/(length-at))
}
export function retimeTempo(plan,elapsed,speed){
 if(!valid(speed)||plan.speed===speed)return plan
 const {id,sec,parts}=plan
 if(!parts.length||elapsed>=sec)return {...plan,speed}
 const length=sec/parts.length
 const i=elapsed>=length?1:0,at=Math.max(0,elapsed-i*length)
 const offset=position(parts[i],at,length)
 const part=segment(length,unit(movement(id)),speed,at,offset)
 const next=parts.slice()
 next[i]=part
 // Match both sides when the first one is still in progress. A change on
 // the second side never retroactively changes the first side's count.
 if(parts.length===2&&!i)next[1]={at:0,offset:0,span:part.span}
 return {id,sec,speed,parts:next}
}
export function tempoProgress({id,sec,parts},elapsed){
 if(!parts.length)return progress(id,elapsed,sec)
 const length=sec/parts.length,t=clamp(elapsed,0,sec)
 const i=parts.length===2&&t>=length?1:0
 const part=parts[i]
 const time=position(part,t-i*length,length)
 const result=progress(id,i*part.span+time,part.span*parts.length)
 if(parts.length===2){
  const delta=Math.round((parts[1-i].span-part.span)/movement(id).period)
  result.total+=delta
  if(i)result.done+=delta
 }
 return result
}
export function restoreTempo(saved,id,sec,speed,elapsed){
 const base=makeTempo(id,sec,speed)
 if(saved?.id!==id||saved.sec!==sec||!valid(saved.speed)||!Number.isFinite(elapsed)||
    elapsed<0||elapsed>sec||!base.parts.length||!Array.isArray(saved.parts)||
    saved.parts.length!==base.parts.length)return base
 const length=sec/base.parts.length,quantum=unit(movement(id))
 if(saved.parts.length===2&&elapsed<length&&saved.parts[0]?.span!==saved.parts[1]?.span)return base
 const inRange=(time,span)=>span>=time*.5-epsilon&&span<=time*2+epsilon
 for(const [i,part] of saved.parts.entries()){
  if(!part)return base
  const {at,offset,span}=part,n=span/quantum
  if(![at,offset,span].every(Number.isFinite)||at<0||at>=length||
     at>Math.max(0,elapsed-i*length)+epsilon||offset<0||span<=offset||
     Math.abs(n-Math.round(n))>epsilon||!inRange(at,offset)||
     !inRange(length-at,span-offset))return base
 }
 return retimeTempo(saved,elapsed,base.speed)
}
