// Use a disposable profile to check both navigation directions and the
// direct link. No login or server-side activity is required.
import assert from 'node:assert/strict'
import {courses,themes} from '../mini/courses.js'
import {messages} from '../mini/i18n-catalog.js'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true})
try{
 const page=await br.newPage({viewport:{width:360,height:812}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/mini/api/courses',r=>r.fulfill({json:{}}))
 page.setDefaultTimeout(12000)
 await page.addInitScript(()=>localStorage.setItem('ogMini.voice','false'))
 const url=(process.argv[2]||'http://127.0.0.1:8734')+'/mini/'
 await page.goto(url+'?view=themes')
 const $=s=>page.locator(s)
 await $('.themeMain').first().waitFor()
 assert.equal(await $('.themeMain').count(),themes.length)
 assert.deepEqual((await $('.themeMain').evaluateAll(cards=>cards.map(c=>c.dataset.course))).slice(0,3),['seated','lying','hike'])
 assert.equal(await $('.faceNotice').count(),0)
 assert.match(await $('#theme-chin .themeCopy p').innerText(),/侧重头颈姿势，不能定点减脂。/)
 assert.match(await $('#theme-jaw .themeCopy p').innerText(),/疼痛、张口受限或卡住时请停练就医。/)
 assert.equal(await $('.relatedCourse').count(),themes.length*2)
 for(const w of [320,390,768,1024,1366]){
  await page.setViewportSize({width:w,height:800})
  assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 }
 await page.setViewportSize({width:360,height:812})
 await page.click('[data-library=featured]')
 assert.equal(await $('.card').count(),courses.filter(c=>!c.related).length-1)
 await page.click('[data-filter="器械"]')
 assert.equal(await $('.card').count(),3)
 await page.click('[data-library=themes]')
 await page.click('[data-theme=desk] summary')
 await page.click('.restButton')
 await page.click('[data-seconds="15"]')
 await page.click('#restForm [type=submit]')
 assert.ok(await $('[data-theme=desk] details').getAttribute('open')!==null)
 assert.equal(await $('[data-theme=yoga] .badge').innerText(),'7分25秒')
 await page.click('[data-theme=desk] [data-course=chair]')
 await page.click('[data-begin]')
 assert.equal(await $('.trainer strong').innerText(),'工位坐姿舒展')
 await page.reload()
 await page.click('[data-library=featured]')
 assert.equal(await $('[data-filter="全部"]').getAttribute('aria-pressed'),'true')
 await page.click('[data-library=themes]')
 await page.click('.themeMain[data-course=yoga]')
 await page.click('[data-begin]')
 if(await $('[data-op=replace]').count())await page.click('[data-op=replace]')
 await page.click('[data-op=next]')
 assert.equal(await $('.coach h2').innerText(),'猫牛式')
 assert.match(await $('.repMeter').innerText(),/吸气/)
 await page.click('[data-op=exit]')
 await page.click('[data-op=later]')
 await page.reload()
 await page.click('[data-resume=true]')
 assert.equal(await $('.coach h2').innerText(),'猫牛式')
 // Enter each new topic from the translated card and check the whole
 // exercise sequence, including the switch to the other calf.
 for(const [language,lang] of ['zh','en','ja'].entries()){
  const label=key=>language?messages[key][language-1]:key
  await page.goto(url+'?view=themes&lang='+lang)
  await $('.themeMain').first().waitFor()
  for(const c of themes.slice(0,3)){
   const card=$('#theme-'+c.id)
   if(c.id==='lying')assert.ok(await card.locator('.cover').evaluate(el=>{
    const box=el.getBoundingClientRect()
    const layer=el.querySelector('svg').lastElementChild
    const figure=(layer.tagName==='svg'?layer.lastElementChild:layer).getBoundingClientRect()
    return figure.left>=box.left&&figure.right<=box.right&&figure.top>=box.top&&figure.bottom<=box.bottom
   }),'Keep the whole figure on the mobile card in '+lang)
   assert.equal(await card.locator('h3').innerText(),label(c.title))
   assert.equal(await card.locator('.themeCopy p').innerText(),label(c.desc))
   await card.locator('.themeMain').click()
   assert.equal(await $('.overview h1').innerText(),label(c.title))
   await page.click('[data-begin]')
   if(await $('[data-op=replace]').count())await page.click('[data-op=replace]')
   await page.click('[data-op=pause]')
   assert.equal(await $('.trainer strong').innerText(),label(c.title))
   const result=await page.evaluate(count=>{
    const click=()=>document.querySelector('[data-op=next]').click()
    return Array.from({length:count},()=>{
     click()
     const get=s=>document.querySelector(s).innerText
     return {name:get('.coach h2'),tip:get('.tip'),fits:document.body.scrollWidth<=innerWidth}
    })
   },c.steps.length)
   for(const [i,step] of c.steps.entries()){
    const {name,tip,fits}=result[i]
    assert.equal(name,label(step.rest?'休息一下':step.name))
    if(!step.rest&&step.id==='11650')assert.ok(tip.startsWith(label(step.n===1?'第一侧':'换另一侧')))
    assert.ok(fits,[lang,c.id,i].join('/'))
   }
   await page.click('[data-op=exit]')
   await page.click('[data-op=stop]')
  }
 }
 assert.deepEqual(errors,[])
 console.log('Passed themes, related courses, rest duration, breath cue, resume and new routines in all three languages')
}finally{await br.close()}
