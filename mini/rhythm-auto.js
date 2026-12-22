import {movement} from './movements.js'
import {sampleMotion} from './keyframes.js'
import {LEFT,RIGHT,BOTH,leadIn} from './rhythm-chart.js'

// Only reviewed, repeatable exercises enter the automatic pool. The catalogue
// owns the name, posture, target areas, laterality and animation period.
export const profiles=[
 // id, movement family, effort, minimum seconds per repetition, wide range, impact
 ['2258','walk',1,.53],['4420','walk',2,.44],['3004','walk',3,.36],
 ['4361','shoulder',1,2.6],['9108','pull',2,3,true],
 ['9107','step',3,1.3,true],['3531','punch',3,.85],
 ['5537','knee',4,1.2,true],['1197','squat',4,3,true],
 ['1064','squat',4,3.2,true],['2972','lunge',4,3.4,true],
 ['9106','jump',5,1.15,true,true],
 ['5481','slide',1,1.6],['8652','shoulder',2,1.55],
 ['8617','rotation',1,3],['8744','knee',3,2.5],
 ['8424','punch',4,1],['8618','push',2,2.6],
 ['8633','press',3,3,true],['8431','stretch',1,4,true],
 ['5128','pull',1,3],['8616','chest',2,3]
].map(([id,family,effort,min,wide=false,jump=false])=>({m:movement(id),family,effort,min,wide,jump}))

const legs=new Set(['knee','squat','lunge','jump'])
const boxing=new Set(['walk','punch','step','knee','shoulder'])
export function arrange({bpm,phase,energy,duration,anchors},{style='full',level=2,compact=false,jumps=false,seed=0}={}){
 const beat=60/bpm
 const origin=((phase%beat)+beat)%beat
 const pool=profiles.filter(p=>
  (p.m.category==='坐姿')===(style==='seat')&&
  (style!=='box'||boxing.has(p.family))&&(!compact||!p.wide)&&
  (!p.jump||jumps)&&p.effort<=level+2)
 // Stay on 4-bar boundaries. Merge a short tail with the previous phrase.
 const sections=[]
 for(let i=0;i===0||origin+i*beat<duration;i+=16){
  const at=origin+i*beat
  const end=at+30*beat>duration?duration:origin+(i+16)*beat
  const samples=energy.slice(Math.floor(at*4),Math.ceil(end*4))
  const power=samples.reduce((a,b)=>a+b,0)/Math.max(1,samples.length)
  sections.push({at,end,power})
  if(end===duration)break
 }
 const powers=sections.map(s=>s.power)
 const low=Math.min(...powers),range=Math.max(.06,Math.max(...powers)-low)
 const blocks=[]
 let streak=0
 for(const [index,part] of sections.entries()){
  const {at,end,power}=part,prev=blocks.at(-1)
  const ratio=(power-low)/range
  const rest=sections.length>1&&(index===0||index===sections.length-1||streak>=2)
  const target=rest?1.4:1.6+ratio*(level+.5)
  const options=[]
  for(const p of pool){
   const {m,family,effort,min}=p
   if(m.id===prev?.m.id||rest&&effort>2)continue
   if(legs.has(prev?.family)&&legs.has(family))continue
   if(prev?.effort>=4&&effort>=4)continue
   const limit=Math.max(min,m.period/[0,1.25,1.5,2][level])
   // Prefer powers of two on complete bars. On short endings try other
   // subdivisions too, avoiding a long hold after the last gesture.
   let cadence
   const strides=end===duration?[1,2,4,8,16,3,5,6,7,9,10,11,12,13,14,15,18,20]:[1,2,4,8,16]
   for(const stride of strides){
    const step=stride*beat
    if(step<limit||step>m.period*2.1)continue
    // An odd stride needs a half-beat pickup to land on an integer beat.
    const start=at+(stride===1?-.5:stride%2*.5)*beat
    let cycles=Math.floor((end-start+1e-6)/step)
    if(m.side==='alternate')cycles-=cycles%2
    if(!cycles)continue
    const gap=end-start-cycles*step
    const penalty=Math.max(0,gap-.75)+.4*(step-limit)+((stride & (stride-1)) ? .35 : 0)
    if(!cadence||penalty<cadence.penalty)cadence={start,cycles,step,stride,penalty}
   }
   if(!cadence)continue
   // Seed only resolves similarly suitable choices. Avoid repeating recent
   // movement families and reserve punch accents for stronger phrases.
   const variation=Math.sin((+m.id+seed*971+index*17)*12.9898)*.52
   const repeat=blocks.slice(-3).filter(b=>b.m.id===m.id).length
   let cost=Math.abs(effort-target)+variation+repeat*.9+(prev?.family===family?1.25:0)
   if(style==='box'&&family==='punch'&&!rest)cost-=1.65
   cost+=cadence.penalty
   options.push({...p,...cadence,cost})
  }
  const choice=options.sort((a,b)=>a.cost-b.cost)[0]
  if(!choice)throw Error('no-movements')
  streak=choice.effort>=3?streak+1:0
  blocks.push({...choice,at,end,power,stage:index+1})
 }
 const align=t=>{
  if(!anchors||t<=0||t>=duration)return t
  const i=anchors.findIndex(x=>x.at>=t)
  const a=anchors[i-1],b=anchors[i]
  return t+a.offset+(b.offset-a.offset)*(t-a.at)/(b.at-a.at)
 }
 return {beat,duration,blocks,align}
}

export function autoChart(plan,speed=1,tap=false){
 const {beat,duration}=plan,notes=[],stages=[]
 const time=s=>leadIn+plan.align(s)/speed
 const blocks=plan.blocks.map((b,index)=>{
  const {m,start,end,cycles,step,stage,stride}=b
  const laneAt=i=>{
   if(m.side==='none')return BOTH
   const side=sampleMotion(m.id,(i+.5)*m.period).side??(i%2?-1:1)
   return side<0?LEFT:RIGHT
  }
  const count=notes.length
  // Integer grid indices keep every motion peak intact, including in tap
  // mode. The added percussion fills the whole phrase, even for slow moves.
  const first=stride===1?0:Math.ceil(stride/2)
  const push=(i,lane)=>notes.push({at:time(b.at+i*beat),lane,section:stage})
  if(tap){
   for(let i=0;b.at+i*beat<end-beat*.49;i++){
    const rep=(i-first)/stride
    push(i,Number.isInteger(rep)&&rep>=0&&rep<cycles?laneAt(rep):i%2?RIGHT:LEFT)
   }
  }else for(let i=0;i<cycles;i++)push(first+i*stride,laneAt(i))
  // A long song still fits the small three-part progress display.
  const group=Math.floor(index*Math.min(3,plan.blocks.length)/plan.blocks.length)
  stages[group]=(stages[group]||0)+notes.length-count
  // A single-beat step begins half a beat before its peak. Switch the
  // coach there as well, so the first footfall has a visible approach.
  const until=Math.min(end,plan.blocks[index+1]?.start??end)
  // Interpolate through each actual peak to keep limbs and notes in sync.
  const points=Array.from({length:2*cycles+1},(_,i)=>time(start+i*step/2))
  return {m,points,at:time(start),end:time(until),step:step/speed,cycles,stage,kind:'work',flip:false}
 })
 return {auto:true,blocks,notes,stages,speed,tick:beat/2/speed,end:time(duration)}
}
