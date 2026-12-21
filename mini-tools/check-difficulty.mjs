// Inspect the local catalogue and rendered labels. Never upload test activity.
import assert from 'node:assert/strict'
import {courses,stretchFor} from '../mini/courses.js'
import {difficulty} from '../mini/difficulty.js'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const base=(process.argv[2]||'http://127.0.0.1:8737')+'/mini/'
const br=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await br.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 page.setDefaultTimeout(15000)
 await page.addInitScript(()=>localStorage.setItem('ogMini.voice','false'))
 await page.route('**/mini/api/courses',r=>r.fulfill({json:{}}))
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 const shot=async n=>{if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+n+'.png'})}
 const ids=new Set()
 for(const course of courses)for(const plan of [course,stretchFor(course.id)]){
  for(const s of plan.steps)if(!s.rest){ids.add(s.id);assert.ok(difficulty(s.id))}
 }
 assert.equal(ids.size,51)
 await page.goto(base+'?course=dumbbells')
 await page.click('.schedule summary')
 await page.locator('.schedule ol').evaluate(el=>el.scrollIntoView({block:'center'}))
 await shot('list')
 await page.click('[data-begin]')
 await page.click('[data-op=pause]')
 await page.click('[data-op=next]')
 await shot('start')
 const rows=await page.evaluate(async()=>{
  const {courses}=await import('/mini/courses.js')
  const c=courses.find(c=>c.id==='dumbbells')
  const label=s=>document.querySelector(s+' .moveLevel')?.textContent
  return c.steps.map((step,i)=>{
   if(i)document.querySelector('[data-op=next]').click()
   return [label('.targetText'),label('.next')||null]
  })
 })
 const {steps}=courses.find(c=>c.id==='dumbbells')
 assert.deepEqual(rows,steps.map((s,i)=>{
  const next=steps.slice(i+1).find(v=>!v.rest)
  return [difficulty(s.rest?next.id:s.id),!s.rest&&next?difficulty(next.id):null]
 }))
 await page.click('[data-op=prev]')
 await shot('rest')
 await page.click('[data-op=prev]')
 await page.click('[data-dim="3"]')
 await page.waitForSelector('.stage.spatial')
 await shot('three')
 assert.equal(await page.locator('.targetText .moveLevel').textContent(),difficulty(steps.at(-3).id))
 await page.setViewportSize({width:320,height:720})
 await shot('narrow')
 await page.goto(base+'lab/?move=9102')
 await page.waitForSelector('#scene.loaded')
 await shot('lab')
 const options=await page.locator('#pickAll option').evaluateAll(els=>els.map(el=>[el.value,el.textContent]))
 assert.equal(options.length,104)
 for(const [id,name] of options)assert.ok(name.endsWith(difficulty(id)),id)
 assert.equal(await page.locator('#options .moveLevel').count(),4)
 for(const id of ['9102','1197','5128','9202','4']){
  await page.selectOption('#pickAll',id)
  assert.equal(await page.locator('#level .moveLevel').textContent(),difficulty(id))
 }
 assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 const inventory=await page.evaluate(async()=>{
  const {courses}=await import('/mini/courses.js')
  const {overview}=await import('/mini/overview.js')
  return courses.map(c=>{
   const t=document.createElement('template')
   const stub=()=>''
   t.innerHTML=overview(c,{grade:stub,icon:stub,courseTime:stub,fmt:stub,restButton:stub})
   return [...t.content.querySelectorAll('.schedule .moveLevel')].map(el=>el.textContent)
  })
 })
 assert.deepEqual(inventory,courses.map(c=>c.steps.filter(s=>!s.rest).map(s=>difficulty(s.id))))
 assert.deepEqual(errors,[])
 console.log('Passed',inventory.length,'courses,',inventory.flat().length,'work sets,',ids.size,'unique movements, 2D / 3D / rest and',options.length,'studio entries')
}finally{await br.close()}
