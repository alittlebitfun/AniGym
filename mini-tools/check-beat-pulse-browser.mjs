// Exercise the public checkout on loopback. No external traffic or database writes.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const host=new URL(process.argv[2]||process.env.MINI_TEST_ORIGIN||'http://127.0.0.1:8737')
assert.ok(['127.0.0.1','localhost'].includes(host.hostname))
const browser=await chromium.launch({args:['--mute-audio']})
try{
 const page=await browser.newPage({serviceWorkers:'block',hasTouch:true,viewport:{width:360,height:740}})
 const events=[],errors=[]
 page.setDefaultTimeout(10000)
 page.on('pageerror',e=>errors.push(e.message))
 await page.route('**/*',route=>{
  const r=route.request(),url=new URL(r.url())
  if(url.origin!==host.origin)return route.abort()
  if(url.pathname==='/mini/api/courses'){
   if(r.method()==='POST')events.push(r.postDataJSON())
   return route.fulfill({json:{ok:true}})
  }
  return r.method()==='GET'?route.continue():route.abort()
 })
 await page.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  const now=performance.now.bind(performance)
  window.delta=0
  performance.now=()=>now()+window.delta
 })
 const state=s=>page.locator('.beatPulse[data-state="'+s+'"]').waitFor()
 const act=async s=>{await page.tap('.beatPulse [data-start]');await state(s)}
 const leave=async()=>{
  await page.tap('.beatPulse [data-exit]')
  await page.waitForSelector('.updateBanner')
  assert.equal(await page.locator('.beatPulse').count(),0)
 }
 // The homepage banner and the second action in the updates dialog have different destinations.
 await page.goto(host.origin+'/mini/')
 await page.tap('.updateBanner .updateGo')
 await state('idle')
 assert.equal(await page.locator('.beatPulse [data-pad]').count(),4)
 await leave()
 await page.tap('[data-op=updates]')
 await page.tap('.updatesPanel [data-target=lift]')
 await state('idle')
 assert.equal(await page.locator('.beatPulse [data-pad]').count(),1)
 await leave()
 assert.equal(events.length,0)
 const cases=[['lift',0,'01:00',''],['quad',0,'01:01',''],['quad',9,'09:08','en/'],['quad',18,'18:15','ja/'],['quad',27,'27:21','']]
 for(const [track,level,duration,lang] of cases){
  const url=new URL('/mini/'+lang,host)
  url.search=new URLSearchParams({view:'rhythm',track,utm_source:'github'})
  if(level)url.searchParams.set('level',level)
  await page.goto(url.href)
  await state('idle')
  assert.equal(await page.locator('.pClock b').innerText(),duration)
  if(level)await page.tap('[data-input=tap]')
  await act('playing')
  await act('paused')
  await act('playing')
  await page.evaluate(()=>window.delta+=1700000)
  await state('done')
  await leave()
  assert.deepEqual(events.map(e=>e.action),['beat_start','beat_finish'])
  assert.equal(events[0].track,level?'quad-'+level:track)
  assert.equal(events[0].source,'github')
  assert.deepEqual(events[1],{...events[0],action:'beat_finish'})
  events.length=0
 }
 await page.tap('[data-op=settings]')
 await page.uncheck('[data-beat-metrics]')
 await page.goto(host.origin+'/mini/?view=rhythm&track=lift')
 await state('idle')
 await act('playing')
 await page.evaluate(()=>window.delta+=65000)
 await state('done')
 await leave()
 assert.deepEqual(events,[])
 assert.deepEqual(errors,[])
 console.log('BEAT entry, 5 track IDs, pause/resume, completion and opt-out passed')
}finally{await browser.close()}
