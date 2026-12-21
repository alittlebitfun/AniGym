// No browser, network, or installed packages needed. Optionally compare an old project root.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {movements,movement,studioExtras} from '../mini/movements.js'
import {courses,themes,group,stretchFor} from '../mini/courses.js'
import {coach,progress} from '../mini/coaching.js'
import {library} from '../mini/custom.js'
import {messages} from '../mini/i18n-catalog.js'
import {difficulty,levelBadge} from '../mini/difficulty.js'
import {muscles} from '../mini/muscles.js'
import {phrases} from '../mini/lines.js'
import {clips} from '../mini/clips.js'
import {maleClips} from '../mini/male-clips.js'

const counterIds=JSON.parse(readFileSync(new URL('../community/courses.json',import.meta.url),'utf8'))
assert.deepEqual(counterIds,courses.map(c=>c.id),'Missing course in the anonymous counters')
const all=[...movements,...studioExtras]
assert.equal(new Set(all.map(m=>String(m.id))).size,all.length,'Duplicate movement ID')
for(const m of all){
 assert.ok(Object.isFrozen(m))
 for(const key of ['name','muscle','cue','category'])assert.ok(m[key]?.trim(),m.id+' '+key)
 assert.ok(Number.isFinite(m.period)&&m.period>=0,m.id)
 assert.ok(['轻松','适中','进阶'].includes(difficulty(m.id)),m.id)
 assert.ok(levelBadge(m.id).includes(m.difficulty),m.id)
 assert.equal(!!m.first,!!m.last,m.id)
}
for(const m of studioExtras){
 assert.ok(Number.isInteger(m.id))
 assert.equal(movement(m.id),undefined)
}
const single=id=>({steps:[{id,sec:30}]})
for(const m of movements){
 const {id,period,unit,muscle,cue,caution,side}=m
 assert.match(id,/^\d{4,}$/)
 assert.equal(movement(Number(id)),m)
 assert.deepEqual(coach(id),{period,unit,muscle,cue,caution})
 assert.equal(!!period,!!unit,id)
 assert.ok(['none','set','half','alternate'].includes(side),id)
 if(m.reverse||side==='half'||side==='alternate')assert.ok(period>0,id)
 assert.equal(progress(id,30,60).mirror,side==='half',id)
 assert.ok(m.group&&m.group===group(id),id)
 assert.ok(m.areas.length&&m.areas.every(Boolean)&&new Set(m.areas).size===m.areas.length,id)
 for(const key of ['next'+id,'warn'+id]){
  assert.ok(phrases[key]?.trim()&&clips[key]&&maleClips[key],key)
 }
}
// Both the workout and its optional stretch can be completed sitting down.
const boxing=courses.find(c=>c.id==='chairbox')
assert.equal(boxing.total,600)
assert.equal(boxing.level,'适中')
assert.equal(courses.find(c=>c.id==='chair').total,300)
for(const plan of [boxing,stretchFor(boxing.id)]){
 for(const step of plan.steps.filter(s=>!s.rest)){
  const m=movement(step.id)
  assert.equal(m.category,'坐姿')
  if(m.side==='alternate')assert.equal(step.sec%(2*m.period),0)
 }
}
assert.deepEqual(boxing.steps.filter(s=>!s.rest&&!s.warmup).slice(0,-1).map(s=>s.id),
 Array(3).fill(['8424','8744','8423']).flat())
// The promised position and equipment apply to every work set and cooldown.
const supine=['9977','3413','2471','6002','0276','5062']
for(const [id,category,gear] of [['seated','坐姿','椅子'],['lying','地面','垫子'],['hike','站姿','无器械']]){
 const c=themes.find(x=>x.id===id)
 assert.ok(c,id)
 for(const plan of [c,stretchFor(id)]){
  for(const label of [plan.title,plan.gear,c.desc])assert.ok(messages[label]?.every(Boolean),label)
  for(const step of plan.steps.filter(s=>!s.rest)){
   const m=library.find(m=>m.id===step.id)
   assert.equal(m.category,category,id+' '+step.id)
   assert.deepEqual(m.gear,[gear],id+' '+step.id)
   if(id==='lying')assert.ok(supine.includes(step.id),step.id)
   if(m.side==='alternate')assert.equal(progress(m.id,step.sec,step.sec).total%2,0,step.id)
  }
 }
}
const used=new Set()
const plans=courses.flatMap(c=>[c,stretchFor(c.id)])
for(const c of plans){
 for(const s of c.steps){
  const m=movement(s.id)
  assert.ok(m,c.id+' unknown ID '+s.id)
  assert.equal(s.name,m.name,s.id)
  if(m.side==='set')assert.equal(s.sets%2,0,c.id+' missing partner side '+s.id)
  used.add(s.id)
 }
}
if(process.argv[2]){
 const load=name=>import(pathToFileURL(resolve(process.argv[2],'mini',name+'.js')))
 const old=await load('courses'),guide=await load('coaching'),levels=await load('difficulty')
 const anatomy=await load('muscles')
 assert.deepEqual(courses,old.courses)
 assert.deepEqual(themes,old.themes)
 const baseline=await load('movements')
 for(const [key,text] of Object.entries((await load('lines')).phrases))assert.equal(phrases[key],text,key)
 for(const c of courses)assert.deepEqual(stretchFor(c.id),old.stretchFor(c.id))
 for(const c of plans)assert.equal(muscles(c),anatomy.muscles(c),c.id)
 for(const {id} of [...baseline.movements,...baseline.studioExtras])assert.equal(levelBadge(id),levels.levelBadge(id),String(id))
 for(const {id,period} of baseline.movements){
  assert.equal(group(id),old.group(id),id)
  assert.deepEqual(coach(id),guide.coach(id),id)
  assert.equal(muscles(single(id)),anatomy.muscles(single(id)),id)
  for(const len of [30,45,60])for(const t of [-1,0,period,len/2-1e-6,len/2,len/2+1e-6,len,len+1]){
   assert.deepEqual(progress(id,t,len),guide.progress(id,t,len),id+' at '+t+'/'+len)
  }
 }
 console.log('Baseline match for course plans, stretches, labels, maps, guidance, speech and counts.')
}
console.log({movements:movements.length,scheduled:used.size,extra:studioExtras.length,courses:courses.length,phrases:Object.keys(phrases).length})
