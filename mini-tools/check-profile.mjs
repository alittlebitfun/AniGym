// Disposable browser only. Never writes to a user's profile or an API.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const base=(process.argv[2]||'http://127.0.0.1:8734')+'/mini/'
const br=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const page=await br.newPage({viewport:{width:390,height:844}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('request',r=>{if(r.method()!=='GET')errors.push(r.method())})
 page.setDefaultTimeout(18000)
 await page.goto(base)
 await page.evaluate(()=>{
  const d=new Date();d.setDate(1)
  localStorage.setItem('ogMini.voice','false')
  localStorage.setItem('ogMini.history',JSON.stringify([{id:'jaw',seconds:180,stretchSeconds:120,complete:true,when:Date.now()},{id:'chair',seconds:95,when:d.getTime(),complete:false}]))
 })
 await page.reload()
 const click=s=>page.click(s),$=s=>page.locator(s)
 const snap=async name=>{if(process.env.SCREEN)await page.screenshot({path:process.env.SCREEN+'/'+name+'.png'})}
 for(const width of [320,360,390,768,900,1200]){
  await page.setViewportSize({width,height:844})
  assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),'width '+width)
 }
 await page.setViewportSize({width:360,height:800})
 await click('[data-op=settings]');await click('[data-coach=male]')
 for(const n of ['1','2']){
  await click('[data-op=gear]');await click('[data-kit="'+n+'"]');await click('[data-turn="1"]')
  assert.ok(await $('.mannequin [id$="-shirt"]').count())
  if(n==='1'){
   for(const [slot,title] of [['top','蓝色西装'],['bottom','蓝色西裤'],['shoes','黑皮鞋']]){
    assert.equal(await $('[data-slot="'+slot+'"][data-blue="1"]').innerText(),title)
   }
   for(const angle of [0,1,2]){
    await click('[data-turn="'+angle+'"]')
    assert.equal(await $('.mannequin [data-hand="rest-rear"]').count(),angle===2?2:0)
    const suit=await $('.mannequin').innerHTML()
    for(const layer of ['blazer','trouser','oxford'])assert.ok(suit.includes(layer))
    assert.doesNotMatch(suit,/NaN|undefined/)
   }
  }
  await click('[data-save-kit]')
 }
 await page.reload()
 await click('[data-op=gear]')
 assert.equal(await $('[data-kit="2"]').getAttribute('aria-pressed'),'true')
 await click('[data-op=close]')
 await click('[data-op=settings]');await click('[data-coach=female]');await click('[data-op=gear]')
 assert.equal(await $('[data-kit="0"]').getAttribute('aria-pressed'),'true')
 await click('[data-op=close]')
 await click('[data-op=settings]');await click('[data-coach=male]')
 await click('nav [data-op=profile]')
 await click('[data-rename]');await page.fill('[name=nickname]','小明 <b>');await click('[data-name] button')
 assert.equal(await $('.identity b').textContent(),'小明 <b>')
 assert.match(await $('.event').first().textContent(),/05:00/)
 await click('[data-shift="-1"]');await click('[data-today]')
 await click('.diaryTabs [data-tab=weight]')
 const dates=await page.evaluate(()=>[7,3,0].map(i=>{const d=new Date();d.setDate(d.getDate()-i);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}))
 for(const [i,d] of dates.entries()){
  await page.fill('[name=day]',d);await page.fill('[name=kg]',String([65.3,65.9,65.2][i]));await click('[data-weight] button')
 }
 await page.reload();await click('nav [data-op=profile]')
 assert.equal(await $('.identity b').textContent(),'小明 <b>')
 await snap('diary')
 await click('.diaryTabs [data-tab=weight]')
 assert.equal(await $('.trend circle').count(),3)
 await snap('trend')
 await click('[data-edit="'+dates[0]+'"]');await page.fill('[name=kg]','66.7');await click('[data-weight] button')
 assert.match(await $('.trend').textContent(),/-1.5/)
 await click('[data-remove="'+dates[1]+'"]');await click('[data-confirm]')
 assert.equal(await $('.trend circle').count(),2)
 await click('[data-op=close]')
 await click('[data-library=themes]');await click('[data-course=chin]')
 await click('[data-begin]')
 await click('[data-op=pause]');await click('[data-op=next]')
 assert.ok(await $('#motion #moving-shirt').count())
 await click('[data-dim="3"]')
 await page.waitForSelector('.stage.spatial',{timeout:60000})
 await snap('dragon')
 assert.deepEqual(errors,[])
 console.log('Passed layout, separate wardrobes, local calendar, weight, trend, editing, deletion, reload and 3D')
}finally{await br.close()}
