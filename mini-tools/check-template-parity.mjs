// Usage: node mini-tools/check-template-parity.mjs /path/to/baseline [candidate-root]
// Compare two separate copies of mini/ and mini-tools/lab/ directly, without
// rebuilding artifacts, opening a browser, or touching the live site.
import {resolve} from 'node:path'
import {realpathSync} from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

const root=fileURLToPath(new URL('../',import.meta.url))
const from=process.argv[2]||process.env.BASE
assert(from,'Specify the baseline directory containing mini/ and mini-tools/lab/')
const candidate=process.argv[3]||root
assert.notEqual(realpathSync(from),realpathSync(candidate),'Expected two independent source trees')
const storage=new Map()
Object.defineProperty(globalThis,'localStorage',{value:{
 getItem:key=>storage.get(key)??null,
 setItem:(key,value)=>storage.set(key,String(value)),
 removeItem:key=>storage.delete(key)
},configurable:true})
async function load(dir){
 const api={}
 const lab=['stand','chair','floor','coach','male-kit']
 for(const name of ['art','body','coaching','courses','difficulty','gear','lines','muscles','poses',...lab]){
  const sub=lab.includes(name)?'mini-tools/lab':'mini'
  Object.assign(api,await import(pathToFileURL(resolve(dir,sub,name+'.js'))))
 }
 return api
}
const old=await load(from),now=await load(candidate)
const stats={samples:0,progress:0,frames:0,previews:0,covers:0}
let failures=0
const issues=new Map()
function issue(key,msg){
 failures++
 if(!issues.has(key))issues.set(key,msg)
}
const close=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-9
// Compare SVG text exactly first, then allow floating point noise in numeric
// attributes. Keep all nonnumeric content and the ordering of layers intact.
function stringDiff(a,b){
 const numbers=/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi
 const x=a.matchAll(numbers),y=b.matchAll(numbers)
 let i=0,j=0
 while(true){
  const m=x.next().value,n=y.next().value
  if(!m||!n){if(a.slice(i)===b.slice(j))return;break}
  if(a.slice(i,m.index)!==b.slice(j,n.index))break
  if(m[0]!==n[0]&&(!/[.e]/i.test(m[0]+n[0])||!close(+m[0],+n[0])))break
  i=m.index+m[0].length;j=n.index+n[0].length
 }
 while(i<a.length&&a[i]===b[j]){i++;j++}
 return 'offset '+i+' expected '+JSON.stringify(a.slice(Math.max(0,i-22),i+46))+' got '+JSON.stringify(b.slice(Math.max(0,j-22),j+46))
}
function diff(a,b,path=''){
 if(typeof a==='number'&&close(a,b))return
 if(a===b&&typeof a!=='number')return
 if(typeof a==='string'&&typeof b==='string'){
  const why=stringDiff(a,b)
  if(why)return path+' '+why
  return
 }
 if(a&&b&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)){
  for(const k of new Set([...Object.keys(a),...Object.keys(b)])){
   if(!Object.hasOwn(a,k)||!Object.hasOwn(b,k))return path+'.'+k+' '+(Object.hasOwn(a,k)?'missing':'added')
   const why=diff(a[k],b[k],path+'.'+k)
   if(why)return why
  }
  return
 }
 return path+' expected '+String(a).slice(0,80)+' got '+String(b).slice(0,80)
}
function check(key,where,fn){
 try{
  const why=diff(fn(old),fn(now))
  if(why)issue(key,where+' '+why)
 }catch(error){issue(key,where+' '+error.stack)}
}
const courses=old.courses
check('course count','',m=>m.courses.length)
check('themes','',m=>m.themes)
const durations=new Map([['2258',new Set([30])],['3004',new Set([30])]])
for(const [i,c] of courses.entries()){
 check(c.id+'/course','',m=>m.courses[i])
 check(c.id+'/muscles','',m=>m.muscles(m.courses[i]))
 check(c.id+'/cooldown','',m=>m.stretchFor(c.id))
 check(c.id+'/rest','',m=>m.withRest(m.courses[i],23))
 for(const plan of [c,old.stretchFor(c.id)])for(const s of plan.steps)if(!s.rest){
  if(!durations.has(s.id))durations.set(s.id,new Set())
  durations.get(s.id).add(s.sec)
 }
}
for(const key of Object.keys(old.phrases))check('voice cues',key,m=>m.phrases[key])
const ticks=new Set(Array.from({length:129},(_,i)=>i/64))
for(const t of [.09,.14,.16,.267,.32,.375,.423,.427,.43,.45,.48,.55,.56,.625,.667,.7,.75,.84,.91,1,2]){
 for(const delta of [-1e-7,0,1e-7]){
  ticks.add(t+delta)
  if(t<1)ticks.add(1+t+delta)
 }
}
for(const [id,spans] of durations){
 const d=old.coach(id).period
 check(id+'/coach','',m=>m.coach(id))
 check(id+'/bounds','',m=>m.bounds(id))
 check(id+'/group','',m=>m.group(id))
 check(id+'/difficulty','',m=>m.difficulty(id))
 for(const span of spans){
  const times=new Set([0,span/2,span,span+.01])
  for(let at=0;at<=span;at+=d||span)times.add(at)
  for(const at of times)for(const t of [at-1e-6,at,at+1e-6]){
   check(id+'/progress','t='+t+' duration='+span,m=>m.progress(id,t,span))
   stats.progress++
  }
 }
 for(const tick of ticks){
  const t=tick*(d||10),where='t='+t+' d='+d
  if(id==='9106')check(id+'/jump',where,m=>m.jackPhase(t))
  if(id==='9107')check(id+'/step',where,m=>m.stepJack(t))
  check(id+'/pose',where,m=>m.pose(id,t))
  for(const fn of ['props','overlay'])check(id+'/'+fn,where,m=>m[fn](id,t,m.pose(id,t)))
  for(const fn of ['stand','chair','floor'])check(id+'/'+fn,where,m=>m[fn](id,t,d))
  stats.samples++
 }
}
const styles=[false,true,'gpt']
const moods=['calm','smile','wink','joy','wow','focus','effort','tired','sly']
for(const male of [false,true]){
 for(const hair of styles)for(const top of styles)for(const bottom of styles)for(const shoes of styles){
  const kit={hair,top,bottom,shoes}
  const label=(male?'male':'female')+'/'+Object.values(kit).join(',')
  for(const m of [old,now]){
   storage.clear()
   storage.set('ogMini.gear-v1'+(male?'.male':''),JSON.stringify(kit))
   assert.ok(m.changeCoach(male),label)
  }
  check('wardrobe/'+label,'',m=>m.gear())
  check('3d wardrobe/'+label,'',m=>m.preferences())
  if(male)check('3d menswear/'+label,'',m=>m.menswear(m.preferences()))
  for(const angle of [0,1,2]){
   check('preview/'+label,'view='+angle,m=>m.fittingPreview(m.gear(),angle))
   stats.previews++
  }
  const full=Object.values(kit).every(x=>x===hair)
  const mixed=top===styles[(styles.indexOf(hair)+1)%3]&&bottom===styles[(styles.indexOf(hair)+2)%3]&&shoes===hair
  if(!full&&!mixed)continue
  for(const mood of moods)check('hero/'+label,mood,m=>m.heroBody(.65,'',mood))
  for(const [i,c] of courses.entries()){
   check('cover/'+label,c.id,m=>m.thumb(m.courses[i]))
   stats.covers++
  }
  for(const id of durations.keys()){
   const d=old.coach(id).period||10
   for(const phase of (full?[0,.25,.5,.75,1.5]:[.33,1.5])){
    const t=phase*d
    check(id+'/frame/'+label,'t='+t,m=>m.frame(id,t,phase?m.group(id):''))
    stats.frames++
   }
  }
 }
}
console.log(JSON.stringify({courses:courses.length,moves:durations.size,...stats,failures,distinct:issues.size}))
for(const [key,reason] of [...issues].slice(0,30))console.error(key,reason)
if(failures)process.exitCode=1
