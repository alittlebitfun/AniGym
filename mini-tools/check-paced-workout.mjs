// Exercise the actual player transitions with a deterministic course clock.
// A temporary Edge profile and stubbed counters keep the user's records intact.
import assert from 'node:assert/strict'
import {compile} from '../mini/custom.js'
import {withRest,courses} from '../mini/courses.js'
import {chromium} from 'playwright'

const origin=process.argv[2]||'http://127.0.0.1:8737'
assert.equal(new URL(origin).hostname,'127.0.0.1')
const root=origin+'/mini/'
const recipe={id:'local-'+'f'.repeat(32),name:'Walking',rows:[
 {id:'4420',sets:2,sec:30},{id:'5481',sets:2,sec:30},
 {id:'8188',sets:1,sec:30},{id:'9102',sets:2,sec:40}]}
const course=compile(recipe)
const gaps=c=>c.steps.filter(s=>s.rest).map(s=>s.sec)
assert.deepEqual(gaps(course),[0,15,5,15,15,15,15])
assert.deepEqual(gaps(withRest(course,20)),Array(7).fill(20))
assert.equal(courses.find(c=>c.id==='chair').total,300)
assert.equal(courses.find(c=>c.id==='step').total,720)
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 p.setDefaultTimeout(20000)
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.addInitScript(recipe=>{
  localStorage.setItem('ogMini.custom-v1',JSON.stringify([recipe]))
  localStorage.setItem('ogMini.voice','false')
  let t=0
  performance.now=()=>t
  const interval=window.setInterval.bind(window)
  window.setInterval=(fn,ms,...args)=>{
   if(ms!==100)return interval(fn,ms,...args)
   window.step=n=>{t+=n*1000;fn()}
   return 0
  }
 },recipe)
 const step=n=>p.evaluate(n=>window.step(n),n)
 const op=k=>p.click('[data-op="'+k+'"]')
 const text=selector=>p.innerText(selector)
 const data=key=>p.evaluate(key=>JSON.parse(localStorage.getItem('ogMini.'+key)),key)
 const speed=rate=>p.selectOption('[data-speed]',String(rate))
 const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.png'})}
 const load=async id=>{
  await p.goto(root+'?course='+id)
  await p.click('[data-begin]')
 }
 await p.goto(root+'?view=timer')
 await p.waitForSelector('dialog[open] .atSetup')
 await op('close')
 await shot('home')
 await p.goto(root+'?course='+recipe.id)
 await p.click('.schedule summary')
 assert.match(await text('.schedule li:first-child time'),/连续/)
 assert.match(await text('.schedule li:nth-child(3) time'),/休息 5 秒/)
 await shot('breaks')
 await p.click('[data-begin]')
 await step(14);await step(30)
 assert.equal((await data('resume')).index,2)
 assert.equal(await text('.clock'),'00:30')
 assert.doesNotMatch(await text('.next'),/休息 0 /)
 await op('prev')
 assert.equal((await data('resume')).index,0)
 await op('next')
 assert.equal((await data('resume')).index,2)
 await op('prev')
 const rest=async n=>{
  await op('restSettings')
  await p.click('[data-seconds="'+n+'"]')
  await p.click('#restForm [type=submit]')
  await p.waitForFunction(()=>!document.querySelector('.phase').innerText.includes('已暂停'))
 }
 await rest(15);await step(30)
 assert.equal(await text('.clock'),'00:15')
 await step(6);await rest('')
 assert.equal((await data('resume')).index,2)
 assert.equal(await text('.clock'),'00:30')
 await step(30);await step(15);await step(30)
 assert.equal(await text('.clock'),'00:05')
 await step(5)
 assert.equal((await data('resume')).index,6)
 await op('exit');await op('stop')
 await load('chairbox')
 await speed(2)
 await step(14);await step(30);await step(15);await step(30);await step(15)
 await step(6);await op('pause')
 const meter=()=>text('.repMeter')
 await p.waitForFunction(()=>document.querySelector('.repMeter').innerText.includes('6 / 32'))
 assert.equal(await text('.clock'),'00:26')
 const pose=await p.locator('#motion').innerHTML()
 await speed(1)
 assert.equal(await p.locator('#motion').innerHTML(),pose)
 assert.match(await meter(),/6 \/ 20/)
 await p.click('[data-dim="3"]')
 await p.waitForSelector('.stage.spatial')
 await p.waitForSelector('.stage.spatial canvas')
 assert.match(await meter(),/6 \/ 20/)
 await shot('punch')
 await op('exit');await op('later')
 await p.reload()
 await p.click('[data-resume="true"]')
 await step(14)
 assert.equal(await text('.clock'),'00:26')
 assert.match(await meter(),/6 \/ 20/)
 await speed(.5);await step(26);await step(5)
 assert.equal(await text('.clock'),'00:10')
 await step(10);await step(48)
 for(let i=0;i<40&&await p.locator('.trainer').count();i++)await step(90)
 assert.equal((await data('history'))[0].seconds,600)
 assert.equal((await data('history'))[0].complete,true)
 for(const lang of ['zh','en','ja']){
  await p.goto(root+'?course=hike&lang='+lang)
  await p.click('[data-begin]')
  assert.equal(await p.inputValue('[data-speed]'),'0.5')
  await p.click('[data-dim="3"]');await p.waitForSelector('.stage.spatial')
  for(const width of [320,390,768,1180]){
   await p.setViewportSize({width,height:844})
   assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),lang+' '+width)
   if(width===390)await shot('hike-'+lang)
  }
  await op('exit');await op('stop')
 }
 assert.deepEqual(errors,[])
 console.log('Verified continuous sets, rest overrides, back/next, 2D/3D, mid-set speed, restore, 600s actual time, localized screens and timer link')
}finally{await browser.close()}
