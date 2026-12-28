// Positions run from the player's left to right. Bits on the same beat are
// simultaneous, like the original two-lane engine's LEFT | RIGHT.
export const levels=[128,1184,2368,3552]
export const liftCues=[[0,2],[8,2],[16,4],[32,2],[40,2],[48,2],[64,4],[76,2],[84,4]]
// Finger-only drum fills, measured from each lift's release. Leave two beats
// on each side of every hold and let the last release lead into silence.
const liftFills=[
 [2,4],[2,3,4],[2,4,5,6,8,10],
 [2,3,4],[2,3,4],[2,3,4,6,7,8,10,11,12],
 [2,4,5,6],[2,4],[]
]
const mirror=m=>((m&1)<<3)|((m&2)<<1)|((m&4)>>1)|((m&8)>>3)
export function pulseChart(mode,index=0,tap=false){
 const lift=mode==='lift',bpm=lift?100:130,tick=60/bpm
 const totalBeats=4+(lift?96:levels[index]||levels[0])
 const notes=[],sections=[]
 function add(b,lane,kind,hold=0){
  const beat=b+4
  notes.push({beat,at:beat*tick,lane,kind,hold})
 }
 if(lift){
  for(const [i,[b,d]] of liftCues.entries()){
   add(b,1,'lift',d)
   if(tap)for(const offset of liftFills[i])add(b+d+offset,1,'dot')
  }
  for(const [beat,name] of [[0,'short'],[32,'pulse'],[64,'long'],[88,'rest']])sections.push({beat:beat+4,name})
 }else{
  // A phrase is 8 bars. Rotate leading sides and vary the motifs across
  // rounds; don't require a jump or cross the body's midline.
  const blocks=(totalBeats-4)/32
  for(let i=0;i<blocks;i++){
   const phase=i%4, round=Math.floor(i/4),remaining=blocks-i
   const intro=i===0, easy=i%37===0, final=remaining===1, recovery=phase===3||final
   const name=final?'cool':recovery?'rest':easy?'step':['travel','punch','combo'][phase]
   sections.push({beat:4+i*32,name})
   const flip=(round+i*2)%2===1
   const put=(b,m,k='step',d=0)=>add(32*i+b,flip?mirror(m):m,k,d)
   if(recovery){
    for(let b=0;b<32-(final?6:0);b+=4)put(b,(b/4)%2===0?2:4)
    continue
   }
   for(let n=0;n<4;n++){
    const b=8*n,s=(n+round)%2===0
    const outer=s?1:8,home=s?2:4,far=s?8:1,other=s?4:2
    if(easy||phase===0){
     if(intro&&n===0){put(b,1);put(b+2,2);put(b+4,8);put(b+6,4)}
     else if(n===3||(!easy&&n===1)){
      put(b,outer,'step',2);put(b+3,home);put(b+4,far,'step',2);put(b+7,other)
     }else{
      const seq=[[outer,home,far,other],[home,other,outer,home],[other,home,far,other]][(round+n)%3]
      seq.forEach((v,j)=>put(b+2*j,v))
     }
    }else if(phase===1){
     put(b,home,'low');put(b+2,other,'low')
     if(n===1||n===3)put(b+4,9,'high',2)
     else {put(b+4,outer,'high');put(b+6,far,'high')}
    }else{
     if(n===3){
      put(b,6,'low');put(b+2,9,'high')
      put(b+4,6,'dodge',2)
     }else{
      put(b,outer);put(b+2,other,'low');put(b+4,home)
      if(n===1)put(b+6,9,'high')
      else {put(b+6,far,'high');if(round%3!==0)put(b+7,home,'low')}
     }
    }
   }
  }
 }
 return {notes,sections,bpm,tick,totalBeats,end:totalBeats*tick}
}
// A seconds-to-beats or milliseconds round trip can move a boundary by a few ulps.
const roundoff=value=>2*Number.EPSILON*Math.abs(value)
export function sectionIndex(sections,b){
 const beat=b+roundoff(b)
 let i=0
 while(i+1<sections.length&&sections[i+1].beat<=beat)i++
 return i
}
export function noteWindow(notes,beat,span=6){
 let lo=0,hi=notes.length
 while(lo<hi){
  const m=(lo+hi)>>1
  if(notes[m].beat<beat-5)lo=m+1
  else hi=m
 }
 let end=lo
 while(end<notes.length&&notes[end].beat<beat+span+1)end++
 return notes.slice(lo,end)
}

// Only keyboard/touch input is scored. Long notes require sustained contact;
// the early-release tolerance covers the last small fraction of a beat.
export function pulseJudge({notes,tick}){
 const stats={perfect:0,good:0,miss:0,combo:0,best:0}
 const window=Math.min(.18,tick*.44)
 let i=0,pressed=0,held=0,grade='perfect'
 function settle(result){
  stats[result]++
  stats.combo=result==='miss'?0:stats.combo+1
  stats.best=Math.max(stats.best,stats.combo)
  i++;pressed=0;grade='perfect'
  return result
 }
 function advance(now){
  let last=null
  while(i<notes.length){
   const n=notes[i]
   if(pressed===n.lane&&n.hold){
    if(now<n.at+n.hold*tick-.13)break
    last=settle(grade)
   }else if(now>n.at+window)last=settle('miss')
   else break
  }
  return last
 }
 function down(now,mask){
  const last=advance(now),n=notes[i]
  if(mask&held)return last
  held|=mask
  if(!n||now<n.at-window||pressed===n.lane)return last
  if(!(mask&n.lane))return settle('miss')
  pressed|=mask
  if(Math.abs(now-n.at)>.085+roundoff(n.at))grade='good'
  if(pressed===n.lane&&!n.hold)return settle(grade)
  return last
 }
 function up(now,mask){
  const last=advance(now)
  held&=~mask
  if(pressed&mask)return settle('miss')
  return last
 }
 return {stats,advance,down,up}
}
