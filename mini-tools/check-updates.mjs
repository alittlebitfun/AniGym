import assert from 'node:assert/strict'
import {modelPacks} from '../mini/model-packs.js'
import {releases} from '../mini/updates.js'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
const ids=new Set()
for(const item of releases){
 assert.match(item.id,/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/)
 assert.ok(!ids.has(item.id))
 ids.add(item.id)
 for(const text of [item.title,item.body,...(item.more||[]).map(m=>m.slice(1))]){
  assert.equal(text.length,3)
  assert.ok(text.every(value=>typeof value==='string'&&value.trim()))
 }
 for(const to of [item.target,...(item.more||[]).map(m=>m[0])]){
  assert.ok(['auto','quad','lift','flare','flare-hard','hiit','remix','skyline','fireline','robin-cosmos','robin-heart','robin-hope','robin-wind','backup','packs','beat-display'].includes(to))
 }
}
const compare=process.argv[2]==='--previous'
const previous=compare?process.argv[3]:process.env.PREVIOUS_UPDATES
if(compare)assert.ok(previous,'Supply the previous published updates.js')
if(previous){
 const old=readFileSync(resolve(previous),'utf8')
 const prior=[...old.matchAll(/\bid["']?:\s*['"]([0-9]{4}-[^'"]+)['"]/g)].map(m=>m[1])
 assert.ok(prior.length&&prior.length<releases.length,'Add a new release announcement before publishing')
 assert.deepEqual([...ids].slice(-prior.length),prior,'Keep previous releases in order')
}
if(compare||!process.argv[2]){console.log('Release announcements and jump targets verified');process.exit(0)}
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--mute-audio']})
try{
 const page=await br.newPage({viewport:{width:390,height:820}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(20000)
 const origin=process.argv[2]
 assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname))
 await page.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await page.addInitScript(()=>localStorage.setItem('ogMini.voice','false'))
 const panel=page.locator('.updatesPanel[open]')
 const open=()=>page.click('[data-op=updates]')
 const exitSelector=target=>['auto','quad','lift'].includes(target)?'[data-exit]':'[data-beat=back]'
 const ready=target=>page.waitForSelector(target==='quad'?'.beatPulse:not(.pLift)':target==='lift'?'.beatPulse.pLift':target==='auto'?'.beatMaker':target==='flare-hard'
  ? '.rhythm[data-track=flare][data-level=hard][data-state=ready]'
  : '.rhythm[data-track="'+target+'"][data-state=ready]')
 const go=async target=>{
  await panel.locator('details[open] [data-target="'+target+'"]').first().click()
  if(target==='beat-display'){
   await page.waitForSelector('dialog.settings[open] [data-beat-display]')
   await page.keyboard.press('Escape')
  }else if(target==='packs'){
   await page.waitForSelector('dialog.packPicker[open]')
   assert.equal(await page.locator('[data-pack]').count(),Object.keys(modelPacks).length)
   await page.keyboard.press('Escape')
  }else if(target==='backup'){
   await page.waitForSelector('dialog.backup[open]')
   await page.keyboard.press('Escape')
  }else{
   await ready(target)
   await page.click(exitSelector(target))
   await page.waitForSelector('.updateBanner')
  }
 }
 for(const lang of ['zh','ja','en']){
  await page.goto(origin+'/mini/?lang='+lang)
  await page.waitForSelector('.updateBanner')
  if(lang==='zh')assert.equal(await page.locator('.updateDot').count(),1)
  await open()
  assert.equal(await panel.locator('details[open]').count(),1)
  assert.ok(await panel.locator('details').first().evaluate(el=>el.open))
  assert.equal(await page.locator('.updateDot').count(),0)
  if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/updates-'+lang+'.png'})
  for(const width of [320,390,960]){
   await page.setViewportSize({width,height:740})
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1))
  }
  await page.setViewportSize({width:390,height:820})
  await page.keyboard.press('Escape')
 }
 await page.goto(origin+'/mini/?lang=zh')
 await page.waitForSelector('.updateBanner')
 assert.equal(await page.locator('.updateDot').count(),0)
 if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/banner.png'})
 await page.click('.updateBanner .updateGo')
 if(releases[0].target==='beat-display'){
  await page.waitForSelector('dialog.settings[open] [data-beat-display]')
  await page.keyboard.press('Escape')
 }else if(releases[0].target==='packs'){
  await page.waitForSelector('dialog.packPicker[open]')
  await page.keyboard.press('Escape')
 }else{
  await ready(releases[0].target)
  await page.click(exitSelector(releases[0].target))
 }
 for(const [index,item] of releases.entries()){
  for(const target of [item.target,...(item.more||[]).map(m=>m[0])]){
   await open()
   if(index)await panel.locator('summary').nth(index).click()
   await go(target)
  }
 }
 assert.deepEqual(errors,[])
 console.log('Updates verified in three languages, including unread state, history and all jump targets.')
}finally{await br.close()}
