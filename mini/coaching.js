import {movements} from './movements.js'
// The same period drives the drawing and the guide count. These are demonstration
// repetitions. Nothing here estimates what the viewer did or uses a device sensor.
const move=(period,muscle,cue,caution,unit='次')=>Object.freeze({period,muscle,cue,caution,unit})
const library=new Map(movements.map(({id,period,muscle,cue,caution,unit})=>
 [id,move(period,muscle,cue,caution,unit)]
))
const swap=new Set(movements.filter(m=>m.side==='half').map(m=>m.id))
const reverse=new Set(movements.filter(m=>m.reverse).map(m=>m.id))
const key=id=>String(id).padStart(4,'0')
const empty=move(0,'全身肌群','跟着示范慢慢做。','不适时先停下来。','')
export function coach(id){
  return library.get(key(id))||empty
}
export function progress(id,elapsed,duration){
  const code=key(id), period=coach(code).period
  const span=Math.max(0,Number(duration)||0)
  const t=Math.min(span,Math.max(0,Number(elapsed)||0))
  if(!period)return {done:0,total:0,time:t,mirror:false}
  // Each half must finish a whole repetition, in particular before changing sides.
  const half=swap.has(code)||reverse.has(code)
  const part=half?span/2:span
  const second=half&&t>=part
  const count=v=>Math.floor(v/period+1e-9)
  const n=count(part),local=second?t-part:t
  const now=Math.min(local,n*period)
  return {
    done:(second?n:0)+Math.min(n,count(now)),total:n*(half?2:1),
    time:second&&reverse.has(code)?n*period-now:now,
    mirror:second&&swap.has(code)
  }
}

export {jackPhase,stepJack} from './keyframes.js'
