// Check the portrait setting in an isolated profile, without sharing counters.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const origin=process.argv[2]||'http://127.0.0.1:8737'
const browser=await chromium.launch({channel:'msedge',args:['--mute-audio','--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:2})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.addInitScript(()=>{localStorage.setItem('ogMini.voice','false');window.ms=0;performance.now=()=>window.ms})
 const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.png'})}
 const beat=key=>p.click('[data-beat="'+key+'"]')
 const url=origin+'/mini/?view=rhythm&track=flare&level=hard'
 async function enter(suffix=''){
  await p.goto(url+suffix)
  await p.waitForSelector('.rhythm[data-state=ready]')
 }
 const display=p.locator('dialog.settings[open] [data-beat-display]')
 const settings=async()=>{
  await p.goto(origin+'/mini/?lang=zh')
  await p.click('[data-op=settings]')
  await display.waitFor()
 }
 const jump=async t=>{
  await p.evaluate(t=>{window.ms=t*1000;return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},t)
 }
 await settings()
 assert.equal(await display.inputValue(),'normal')
 await display.selectOption('compact')
 await shot('settings')
 await settings()
 assert.equal(await display.inputValue(),'compact')
 await enter('&lang=zh')
 await beat('tap')
 await beat('start')
 assert.ok(await p.isVisible('.beatTop')&&await p.isVisible('[data-beat=leftKey]'))
 await beat('pause')
 await beat('reset')
 await beat('follow')
 await beat('start')
 assert.ok(!await p.isVisible('.beatTop'))
 await jump(9.4)
 await p.setViewportSize({width:844,height:390})
 await p.waitForSelector('.beatTop')
 await p.setViewportSize({width:390,height:844})
 await p.waitForSelector('.beatTop',{state:'hidden'})
 await beat('pause')
 assert.ok(await p.isVisible('.beatTop'))
 await beat('horizontal')
 await beat('resume')
 assert.ok(await p.isVisible('.beatTop'))
 await beat('pause')
 await beat('vertical')
 await beat('resume')
 assert.ok(!await p.isVisible('.beatTop'))
 await jump(217)
 await p.waitForSelector('.rhythm[data-state=done]')
 await settings()
 await display.selectOption('bottom')
 await enter()
 await beat('start')
 assert.ok(await p.evaluate(()=>document.querySelector('.beatTime').getBoundingClientRect().top>innerHeight*.7))
 await settings()
 assert.equal(await display.inputValue(),'bottom')
 await display.selectOption('normal')
 await enter()
 await beat('start')
 assert.ok(await p.isVisible('.beatTop'))
 console.log('Standard, saved compact, tap, rotate, pause, switch, resume and finish passed')
 for(const lang of ['en','ja','zh']){
  await p.setViewportSize({width:320,height:568})
  await enter('&compact=1&lang='+lang+(lang==='zh'?'&coach=phainon':''))
  if(lang==='zh')await p.waitForSelector('.spatial canvas[data-move]')
  await beat('start')
  for(const t of [34.47,57.8,116,203]){
   await jump(t)
   const stats=await p.evaluate(()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect()
    const name=rect('.beatCue'),hint=rect('.beatHint'),stage=rect('.beatStage')
    return [name.bottom-hint.top,stage.bottom-name.top,rect('.beatTime').right-rect('.beatPause').left,rect('.beatTrackName').right-rect('.beatTime').left]
   })
   assert.ok(stats.every(n=>n<=1),lang+' '+t+' overlap '+stats)
   if(t===57.8)await shot('small-'+lang)
  }
  await beat('pause')
  if(lang==='zh'){
   await p.setViewportSize({width:390,height:844})
   await beat('reset')
   await p.evaluate(()=>window.ms=0)
   await beat('start')
   for(const [t,n] of [[34.47,47],[57.8,77]]){
    await jump(t)
    assert.equal(await p.innerText('.beatScore b'),String(n))
    await shot('beat-'+n)
   }
  }
 }
 await settings()
 assert.equal(await display.inputValue(),'normal','Shared links must not change settings')
 assert.deepEqual(errors,[])
 console.log('Compact preview, small displays in three languages and Phainon beats 47/77 passed')
}finally{await browser.close()}
