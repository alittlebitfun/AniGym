// Run with node mini-tools/check-motion.mjs. Test both halves of alternating
// movements, including the instant the moving arm changes drawing order.
import assert from 'node:assert/strict'
import {courses,themes,suggestedCourse,stretchFor,resumeFor} from '../mini/courses.js'
import {maleClips} from '../mini/male-clips.js'
import {clips} from '../mini/clips.js'
import {translations} from '../mini/i18n-lines.js'
import {voicePacks} from '../mini/i18n-clips.js'
import {phrases} from '../mini/lines.js'
import {coach,progress} from '../mini/coaching.js'
import {pose,bounds} from '../mini/poses.js'
import {body} from '../mini/body.js'
import {thumb} from '../mini/art.js'

import {chair} from './lab/chair.js'
import {floor} from './lab/floor.js'

assert.deepEqual(themes.map(c=>[c.id,c.total]),[['seated',360],['lying',480],['hike',360],['yoga',480],['posture',480],['desk',300],['chin',240],['jaw',180]])
// Retraction should not nod the head or move the shoulders.
for(const t of [0,3,4,5,8]){
 const p=pose('5063',t),q=chair('5063',t,8)
 const hold=t>=3&&t<=5
 assert.equal(p.headShift,hold?-3:6)
 assert.deepEqual(p.sh,pose('5063',0).sh)
 assert.equal(p.headAngle,0)
 assert.equal(q.rot,0)
 assert.equal(q.head,0)
 assert.ok(Math.abs(q.neckShift-(hold?.01:-.018))<1e-6)
}
for(const id of ['9201','9202','9203']){
 assert.equal(progress(id,40,40).total,0)
 assert.ok(pose(id,2).seated&&chair(id,2).closeup)
}
const allVoices=[clips,maleClips]
for(const lang of ['en','ja']){
 assert.deepEqual(Object.keys(translations[lang]).sort(),Object.keys(phrases).sort())
 for(const gender of ['female','male']){
  const voice=voicePacks[lang][gender]
  const prefix=lang+'-'+(gender==='male'?'male-':'')
  for(const [k,[group]] of Object.entries(voice)){
   assert.equal(group,prefix+clips[k][0])
   assert.ok(translations[lang][k].trim())
  }
  allVoices.push(voice)
 }
}
for(const voice of allVoices){
 assert.deepEqual(Object.keys(voice).sort(),Object.keys(clips).sort())
 for(const [k,[group,offset,len]] of Object.entries(voice)){
  if(voice===maleClips)assert.equal(group,'male-'+clips[k][0])
  assert.ok(offset>=0&&len>0&&Number.isFinite(len))
  if(k.startsWith('n_')||k.startsWith('down'))assert.ok(len<=.9)
  if(k.startsWith('next'))assert.ok(len<=14-3.36)
 }
}
for(const c of themes){
 assert.equal(new Set(c.related).size,2)
 assert.ok(c.related.every(id=>courses.some(x=>!x.related&&x.id===id)))
}
// Instep contact: the trainer's toe box and laces approach the mat,
// the outsole faces up. Check both ankles through an entire breath.
for(const id of ['4580','1241']){
 const d=coach(id).period
 for(let k=0;k<=120;k++){
  const t=d*k/60,p=pose(id,t),model=floor(id,t,d)
  assert.ok(p.instepDown)
  if(id==='4580'){
   // Skin, trim and highlight must share the animated garment perimeter.
   for(const top of [false,true,'gpt']){
    const kit={top,bottom:top,hair:top,shoes:top}
    const svg=body('fitTest',{...p,gear:kit,focus:'core'},t)
    const d=svg.match(/<clipPath id="fitTest-fit"><path d="([^"]+)"/)?.[1]
    assert.ok(d&&svg.includes('clip-path="url(#fitTest-fit)"'))
    assert.equal(svg.split('d="'+d+'"').length-1,3,'clip, fill and outline match')
   }
  }
  for(let i=0;i<2;i++){
   if(id==='1241'&&p.kn[i][1]<128.9)continue
   const a=p.feet[i]*Math.PI/180
   assert.ok(Math.cos(a)<0)
   const lace=p.an[i][1]+14*Math.sin(a)-13*Math.cos(a)
   assert.ok(Math.abs(lace-143)<1.2)
   const b=model.shoes[i]
   assert.ok(Math.cos(b)<0)
   const toe=model.feet[i][1]-.077*Math.cos(b)+.156*Math.sin(b)
   assert.ok(Math.abs(toe)<.003)
  }
 }
}
const now=new Date(2026,11,16,8)
const yesterday=new Date(2026,11,15,22).getTime()
const records=(...ids)=>ids.map(id=>({id,when:yesterday,complete:true}))
assert.equal(suggestedCourse([],now),'wake')
for(const [id,next] of Object.entries({A:'B',B:'C',C:'D',D:'A',combo:'D',band:'B',lower:'A',interval:'D'})){
 assert.equal(suggestedCourse(records(id),now),next)
 assert.equal(suggestedCourse(records('bed',id),now),next)
}
assert.equal(suggestedCourse(records('A','B'),now),'D')
assert.equal(suggestedCourse(records('A','lying'),now),'D')
assert.equal(suggestedCourse(records('A','seated','hike'),now),'B')
assert.equal(suggestedCourse([{id:'A',when:now.getTime(),complete:true}],now),'bed')
assert.equal(suggestedCourse([{id:'A',when:yesterday,complete:false}],now),'wake')
const ids=new Set(courses.flatMap(c=>c.steps.map(step=>step.id)))
for(const [key,minutes] of Object.entries({interval:15,lower:22,dumbbells:15,band:11,combo:60})){
  const c=courses.find(c=>c.id===key)
  assert.equal(c.total,60*minutes,key)
  assert.ok(!c.steps.at(-1).rest)
  const work=c.steps.filter(s=>!s.rest)
  for(const [i,s] of c.steps.entries()){
    if(s.rest||!s.id.startsWith('91'))continue
    const cue='next'+s.id
    assert.ok(phrases[cue]&&phrases['warn'+s.id])
    const bank=['9107','9108'].includes(s.id)?'flow':'kit'
    assert.equal(clips[cue][0],bank)
    assert.equal(clips['warn'+s.id][0],bank)
    assert.ok(c.steps[i-1].rest&&c.steps[i-1].sec>=clips[cue][2]+3.36)
    const {total}=progress(s.id,s.sec,s.sec)
    assert.ok(total<=16&&total*coach(s.id).period===s.sec&&clips['n_'+total])
    if(s.id>='9106')continue
    for(const phase of [0,.25,.5,.75]){
      const p=pose(s.id,phase*coach(s.id).period)
      const svg=body('prop',p,0)
      if(p.dumbbell)assert.equal(svg.split('M-16 -4H16V4H-16Z').length-1,2,s.id)
      else assert.ok(p.band&&svg.includes('#16b6a7'),s.id)
    }
  }
  if(['lower','combo'].includes(key))assert.deepEqual(work.filter(s=>s.id==='0133').map(s=>s.n),[1,2,1,2,1,2])
}
for(const c of courses){
 const steps=c.steps.filter(s=>!s.rest)
 assert.ok(c.total%60===0)
 // Walking belongs to trail preparation. Keep the existing limits elsewhere.
 if(c.id==='hike'){
   assert.deepEqual(steps.map(s=>s.id),['4420','4395','3411','1197','5537','2258'])
   assert.ok(steps[0].warmup&&steps[0].sec>=60&&steps.at(-1).sec>=60)
 }else{
   assert.ok(steps.every(s=>!['2258','3004'].includes(s.id)))
   assert.ok(steps.every((s,i)=>s.id!=='4420'||(c.id==='step'&&i===0&&s.warmup&&s.sec<=30)))
 }
 assert.ok(steps.every(s=>s.id!=='9106'||c.id==='interval'))
 assert.ok(steps[0].warmup&&!steps.at(-1).warmup)
 for(const [i,s] of steps.entries()){
   const period=coach(s.id).period
   if(period)assert.ok(Math.abs(progress(s.id,s.sec,s.sec).total*period-s.sec)<.01,c.id+' incomplete rep '+s.id)
   if(!['0133','1377','3414','6754','8188','10462'].includes(s.id))continue
   const other=steps[i+(s.n===1?1:-1)]
   assert.ok(other.id===s.id&&other.n===3-s.n&&other.sec===s.sec)
 }
 if(c.type==='力量')assert.ok(!steps.some(s=>['2258','4420','3004'].includes(s.id)))
 const extra=stretchFor(c.id)
 assert.ok(extra.stretch&&[120,180].includes(extra.total))
 for(const plan of [c,extra]){
  assert.ok(!plan.steps.at(-1).rest)
  for(const [i,s] of plan.steps.entries()){
   assert.ok(clips['next'+s.id]&&s.sec>0)
   if(s.rest&&s.sec<15){
    const next=plan.steps[i+1]
    assert.ok(['chair','step'].includes(c.id)&&!plan.stretch)
    assert.ok([5,10].includes(s.sec))
    assert.equal(next.rest,false)
    for(const voice of allVoices)for(const n of [1,2,3])assert.ok(voice['down'+n][2]<1)
   }else if(s.rest)for(const voice of allVoices)assert.ok(s.sec>=voice['next'+plan.steps[i+1].id][2]+3.36)
   else if(coach(s.id).unit==='次'||coach(s.id).unit==='轮')assert.ok(progress(s.id,s.sec,s.sec).total<=16)
  }
 }
}
const walk=resumeFor({flow:2,id:'step',index:6,left:17,done:[0,2,4]})
assert.equal(walk.index,6)
assert.equal(walk.left,30)
assert.equal(walk.flow,3)
const old=resumeFor({id:'dumbbells',index:10,left:33,done:[0,2,4,6,8]})
assert.equal(courses.find(c=>c.id===old.id).steps[old.index].id,'9102')
assert.equal(old.left,33)
assert.equal(resumeFor(old),old)
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
for(const course of courses){
  const cover=thumb(course)
  assert.ok(cover.includes('cover'+course.id))
  assert.doesNotMatch(cover,/NaN|undefined|Infinity/)
}
for(const id of ids){
  const period=coach(id).period||30
  let prev
  for(let k=0;k<=240;k++){
    const p=pose(id,period*k/120)
    for(const part of ['sh','el','wr','leg','kn','an']){
      for(const [i,v] of p[part].entries()){
        const ctx=[id,part,i,k].join(' ')
        assert.ok(v.every(Number.isFinite),ctx)
        if(prev)assert.ok(distance(v,prev[part][i])<14,'joint discontinuity '+ctx)
      }
    }
    for(const i of [0,1]){
      if(p.hands?.[i]==='flat'||p.handFace?.[i]==='edge'||p.hand?.[i]==null)continue
      const [x,y]=p.el[i], [a,b]=p.wr[i]
      const forearm=Math.atan2(b-y,a-x)*180/Math.PI
      const bend=Math.abs((p.hand[i]-forearm+540)%360-180)
      assert.ok(bend<35,'wrist angle '+[id,i,k,bend].join(' '))
    }
    prev=p
  }
}
// At mid-curl the forearm points straight at the camera. Check the
// projected cuff axis and depth order on both passes through that point.
for(const kit of [false,true,'gpt']){
 const period=coach('9101').period
 const horizontal=Math.acos(1-2*(90-12)/119)/(2*Math.PI)
 for(const u of [...Array.from({length:121},(_,k)=>k/120),horizontal,1-horizontal]){
  const p=pose('9101',period*u)
  p.gear={hair:kit,top:kit,bottom:kit,shoes:kit}
  const svg=body('curl',p,period*u)
  assert.doesNotMatch(svg,/NaN|Infinity|undefined/)
  const bars=Array.from(svg.matchAll(/M-16 -4H16V4H-16Z/g))
  assert.equal(bars.length,2)
  for(const i of [0,1]){
   const [x,y]=p.wr[i]
   const matrix=Array.from(svg.matchAll(/transform="matrix\(([^)]+)\)"/g)).findLast(m=>{
    const v=m[1].split(' ').map(Number)
    return Math.abs(v[4]-x)<.006&&Math.abs(v[5]-y)<.006&&v[0]===(i?1:-1)
   })
   assert.ok(matrix&&matrix.index<bars[i].index,'wristband behind the grip')
   const [,tilt,skew,height]=matrix[1].split(' ').map(Number)
   assert.equal(tilt,0)
   assert.ok(Math.abs(skew)<.1&&Math.abs(height-67*p.curl/68)<.006)
  }
 }
}
// The camera sees the lap foreshortened, so relaxed fingertips should
// stay above the knee line. A full tap should still land on the shoulder.
for(const id of ['5128','8652'])for(let k=0;k<=240;k++){
  const p=pose(id,coach(id).period*k/120)
  for(const i of [0,1]){
    const [,y]=p.wr[i],tip=(id==='5128'?41:34)*p.handLength[i]
    assert.ok(y+tip<p.kn[i][1],id+' fingertips at lap')
  }
}
for(const i of [0,1]){
  const p=pose('8652',(1.5-i)*coach('8652').period)
  assert.ok(p.handLength[i]>.99)
  assert.ok(distance(p.wr[i],p.sh[1-i])<33,'opposite shoulder in reach')
}
// Hands rest on the thighs throughout heel slides, calf raises and
// torso motion. Keep the elbows bent even at maximum chest opening.
for(const id of ['5481','10462','8744','11650','11095','8433'])for(let k=0;k<=240;k++){
  const p=pose(id,(coach(id).period||30)*k/120)
  for(const i of [0,1]){
    const [x,y]=p.wr[i]
    assert.ok(x>35&&x+36*p.handLength[i]<p.kn[i][0]-5,id+' hands clear of knees')
    assert.ok(Math.abs(distance(p.el[i],[x,y])-63)<1e-6,id+' forearm length')
    assert.ok(p.hand[i]>0&&p.hand[i]<35,id+' palm follows thigh')
  }
}
// Seated heel slides: both hands must stay distinct, one on either side
// of the torso in SVG paint order, across both slides and all three kits.
const round=n=>Math.round(n*100)/100
for(const kit of [false,true,'gpt'])for(const t of [0,1.25,2.5,3.75,5]){
  const p=pose('5481',t)
  p.gear={hair:kit,top:kit,bottom:kit,shoes:kit}
  const svg=body('test',p,t)
  const [near,far]=p.wr.map(([x,y],i)=>{
    const anchor=`translate(${round(x)} ${round(y)}) rotate(${round(p.hand[i])}) scale(${p.handLength[i]} 1)`
    assert.equal(svg.split(anchor).length,2,'each flat hand is drawn exactly once')
    return svg.indexOf(anchor)
  })
  const torso=svg.indexOf('translate(0 0) rotate(0) scale(1 1)',far)
  assert.ok(far<torso&&torso<near,'far hand behind torso, pink wrist in front')
  const a=p.hand[0]*Math.PI/180
  const [dx,dy]=p.wr[1].map((v,i)=>v-p.wr[0][i])
  assert.ok(dx*Math.sin(a)-dy*Math.cos(a)>8,'separate the two hand silhouettes')
}
// Edge-on hands must show opposite borders. With palms down or on a
// wall the thumb sits behind the near hand, even when the pink arm leads.
for(const id of ['5481','10462','0659','2941','3120','1377','0795','1197','1241','2471','9977','5062']){
 for(const t of [0,.25,.5,1.5]){
  const p=pose(id,t*(coach(id).period||30))
  const svg=body('edge',p,t)
  const thumb=svg.indexOf('M-2 .3 Q3 -1.6 9 1.6')
  const little=svg.indexOf('M-2 -2 Q5 -3 12 .5')
  assert.ok(thumb>=0&&little>thumb,'far thumb and near little finger '+id)
 }
}
const nails=svg=>svg.split('M-.95 -2.58').length-1
for(const id of ['4420','3413','0276']){
 const p=pose(id,.5*coach(id).period)
 assert.deepEqual(p.handFace,['palm','back'])
 const svg=body('profile',p,0)
 assert.equal(nails(svg),4,'polish on near fingers only '+id)
 const farThumb=svg.indexOf('M-5.4 3 Q-9.1 8')
 const farPalm=svg.indexOf('M-5.75 -2 C-5.6 4')
 assert.ok(farThumb>farPalm&&farPalm>=0,'far thumb overlays palm '+id)
}
for(const id of ['9102','9103'])assert.deepEqual(pose(id,0).handFace,['palm','back'])
// The mat-side arm and stacked legs must not drift with the upper arm.
for(const id of ['3414','6754']){
  const start=pose(id,0),period=coach(id).period
  const [x,y,w,h]=bounds(id).split(' ').map(Number)
  assert.ok(start.lateral&&!start.side)
  assert.equal(nails(body('begin',start,0)),5)
  assert.equal(nails(body('open',pose(id,period/2),0)),0)
  let roll=1
  assert.ok(start.kn[0][1]>start.an[0][1]&&start.kn[1][1]>start.an[1][1])
  if(id==='3414')assert.ok(distance(...start.wr)<10,'hands close together at rest')
  for(let i=0;i<=120;i++){
    const p=pose(id,period*i/120)
    assert.ok(Math.abs(p.handRoll[1]-roll)<.32,'smooth wrist roll '+id)
    roll=p.handRoll[1]
    assert.doesNotMatch(body('turn',p,0),/NaN|Infinity|undefined/)
    for(const part of ['hip','leg','kn','an','neck'])assert.deepEqual(p[part],start[part])
    for(const part of ['sh','el','wr'])assert.deepEqual(p[part][0],start[part][0])
    if(id==='6754')assert.deepEqual(p.el[1],start.el[1])
    for(const [a,b] of p.wr)assert.ok(a>x+36&&a<x+w-36&&b>y+36&&b<y+h-36)
  }
  assert.ok(pose(id,period/2).wr[1][1]<start.sh[1][1]-40)
}
// Shoe projection is independent of head angle. Only the two prone
// poses show the heels. Verify both shoes, across kits and phases.
const panels={front:'M-57 104 Q-58 89 -48 69',heel:'M-55 101 Q-56 84 -46 51',side:'M-15 9 Q-14 4 -13 -8'}
const checkShoes=(svg,view,key)=>assert.equal(svg.split(panels[view]).length-1,2,key+' '+view)
const stacked=['0133','3414','6754']
const forward=['8431','9203','9101','9104','9105','9106','9107','9108','3411','4395','0791','8188','2922','5128','8617','8652',...stacked]
for(const c of courses)checkShoes(thumb(c),['jaw','seat','desk','run','side','jump','jack','band','db'].includes(c.art)?'front':'side',c.id)
for(const id of ids)for(const shoes of [false,true,'gpt'])for(const phase of [0,.25,.5,.75,1,1.5]){
  const p=pose(id,phase*(coach(id).period||20))
  p.gear={shoes}
  const view=forward.includes(id)?'front':['5042','3225'].includes(id)?'heel':'side'
  checkShoes(body('shoeTest',p,0),view,id)
  if(stacked.includes(id))assert.ok(p.an[0][1]-p.an[1][1]>=32,'shoe fronts separated '+id)
}
assert.equal(pose('8652',3.75).pinkOnTop,true)
assert.equal(pose('8652',1.25).pinkOnTop,false)
console.log('Passed',courses.length,'covers and',ids.size,'motions')
