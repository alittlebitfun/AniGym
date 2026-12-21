// node mini-tools/check-tempo.mjs [http://127.0.0.1:8737]
// The optional local preview also exercises the actual 3D studio in Edge.
import assert from 'node:assert/strict'
import {movements} from '../mini/movements.js'
import {progress} from '../mini/coaching.js'
import {durations} from '../mini/custom.js'
import {makeTempo,retimeTempo,restoreTempo,tempoProgress,workoutSpeeds,studioSpeeds,saveSpeed,readSpeed} from '../mini/tempo.js'

let samples=0
for(const m of movements){
 const {id,period,side,reverse}=m
 for(const sec of durations(id)){
  const base=makeTempo(id,sec)
  for(const t of [0,sec*.23,sec*.5,sec*.64,sec]){
   assert.deepEqual(tempoProgress(base,t),progress(id,t,sec),id+' at normal speed')
  }
  for(const rate of workoutSpeeds){
   const plan=makeTempo(id,sec,rate)
   const final=tempoProgress(plan,sec)
   assert.equal(final.done,final.total)
   if(reverse||side==='half'||side==='alternate')assert.equal(final.done%2,0)
   if(period){
    assert(final.total>0)
    const actual=final.total*period/sec
    assert(actual>=.5-1e-8&&actual<=2+1e-8)
    assert.equal(tempoProgress(plan,sec/2).mirror,side==='half')
   }else assert.deepEqual(tempoProgress(plan,sec*.87),progress(id,sec*.87,sec))
   // Exercise both sides, including a last-moment change and a JSON bookmark.
   let now=plan
   for(const [fraction,next] of [[.213,.5],[.43,2],[.5,1.5],[.713,.75],[.99999,1.25]]){
    const t=fraction*sec
    const before=tempoProgress(now,t)
    now=retimeTempo(now,t,next)
    const after=tempoProgress(now,t)
    assert.equal(after.done,before.done)
    assert.equal(after.mirror,before.mirror)
    const shift=before.time-after.time
    assert(Math.abs(reverse?shift/period-Math.round(shift/period):shift)<1e-7,id+' changed phase')
    const restored=restoreTempo(JSON.parse(JSON.stringify(now)),id,sec,next,t)
    assert.deepEqual(restored,now,id+' failed to restore')
    const end=tempoProgress(restored,sec)
    assert(end.total>=after.done&&end.done===end.total)
    if(side==='alternate')assert.equal(end.done%2,0)
    samples++
   }
  }
 }
}
const short=makeTempo('1197',10,.75)
assert.equal(tempoProgress(short,10).total,1)
const punches=makeTempo('8424',32,2)
assert.deepEqual(tempoProgress(punches,11),{done:11,total:32,time:22,mirror:false})
assert.equal(tempoProgress(makeTempo('8424',32,.5),11).done,2)
for(const bad of [null,{},false,{...punches,parts:[{at:0,offset:0,span:1e5}]},{...punches,parts:[{at:12,offset:12,span:64}]},{...punches,parts:[{}]}]){
 assert.deepEqual(restoreTempo(bad,'8424',32,1,4),makeTempo('8424',32,1))
}
const prefs=new Map()
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>prefs.get(k),setItem:(k,v)=>prefs.set(k,v)}})
assert.equal(readSpeed(),1)
assert(saveSpeed(.25,true)&&saveSpeed(1.5))
assert.equal(saveSpeed(0),false)
assert.equal(readSpeed(),1.5)
assert.equal(readSpeed(true),.25)
delete globalThis.localStorage
console.log(movements.length+' exercises, '+samples+' speed changes, bookmarks and counts passed')

if(process.argv[2]){
 const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
 const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:320,height:760},reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const start=new Date('2025-01-01T00:00:00Z')
  await page.clock.install({time:start})
  const studio=lang=>page.goto(process.argv[2]+'/mini/lab/?move=1197&lang='+lang)
  const speed=page.locator('#speed')
  await studio('zh')
  await page.locator('#scene.loaded').waitFor()
  await page.clock.pauseAt(new Date(+start+60000))
  assert.equal(await speed.getAttribute('aria-label'),'动作倍速')
  assert.deepEqual(await speed.locator('option').allTextContents(),studioSpeeds.map(n=>n+'×'))
  for(const rate of studioSpeeds){
   await speed.selectOption(String(rate))
   await page.evaluate(()=>{
    const seek=document.querySelector('#seek')
    seek.value=0
    seek.dispatchEvent(new Event('input'))
    document.querySelector('#play').click()
   })
   await page.clock.runFor(512)
   const value=Number(await page.locator('#seek').inputValue())
   assert(Math.abs(value/(rate*200)-.5)<.06,'Unexpected studio rate '+rate+' at '+value)
   await page.evaluate(()=>document.querySelector('#play').click())
   await page.clock.runFor(100)
   assert.equal(await page.locator('#seek').inputValue(),String(value))
  }
  await page.clock.resume()
  for(const [lang,label] of [['en','Demo speed'],['ja','動作の再生速度']]){
   await studio(lang)
   await page.locator('#scene.loaded').waitFor()
   assert.equal(await speed.getAttribute('aria-label'),label)
   assert.equal(await speed.inputValue(),'2')
   assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
  }
  assert.deepEqual(errors,[])
  console.log('3D studio playback, pause, saved speeds and three languages passed at 320px')
 }finally{await browser.close()}
}
