import assert from 'node:assert/strict'
import {armPose} from '../mini/rhythm-arms.js'
import {raisedShoe,shoeProjection} from '../mini/rhythm-shoes.js'
import {chart,judge,LEFT,RIGHT,BOTH} from '../mini/rhythm-chart.js'

// The heel stays planted. At no point may the foot or laces collapse in width.
let previous=Infinity
for(let step=0;step<=60;step++){
 const project=shoeProjection(step/60)
 assert.deepEqual(project(0,0,0),[0,14])
 const [x,y]=project(0,48,3)
 assert.ok(y<previous&&x>12&&x<16)
 previous=y
 const width=project(8,19,20)[0]-project(-8,19,20)[0]
 assert.ok(width>15&&width<16)
 for(const male of [false,true])for(const shoes of [false,true,'gpt']){
  assert.doesNotMatch(raisedShoe({male,shoes},step/60),/NaN|undefined|Infinity|scale\(/)
 }
}
console.log('Heel contact and projected shoe geometry passed for 61 positions and six styles')

for(const socket of [[34.5,-118],[38,-114]]){
 for(let step=0;step<=200;step++){
  const {elbow:[ex,ey],wrist:[wx,wy],x,y}=armPose(step/200,socket)
  assert.ok(Math.abs(Math.hypot(ex-x,ey-y)-60)<1e-8)
  assert.ok(Math.abs(Math.hypot(wx-ex,wy-ey)-55)<1e-8)
  assert.ok(wy<ey&&wx>50&&wx<115&&wy>-225)
 }
}
for(const speed of [.5,.75,1]){
 const song=chart(speed),{notes}=song
 assert.equal(notes.length,100)
 assert.equal(notes[0].at,3)
 assert.ok(Math.abs((song.end-3)*speed-54)<1e-8)
 const check=(from,n,pattern)=>assert.deepEqual(notes.slice(from,from+n).map(x=>x.lane),Array.from({length:n},(_,i)=>pattern[i%pattern.length]))
 check(0,30,[BOTH])
 check(30,20,[LEFT,RIGHT])
 check(50,20,[RIGHT,LEFT])
 check(70,24,[LEFT,LEFT,RIGHT,BOTH])
 check(94,6,[LEFT,RIGHT])
 const run=judge(song)
 for(const {at,lane} of notes){
  if(lane&LEFT)run.tap(at-.02,LEFT)
  if(lane&RIGHT)run.tap(at+.05,RIGHT)
 }
 assert.deepEqual(run.stats,{perfect:100,good:0,miss:0,combo:100,best:100})
 const partial=judge(song)
 assert.equal(partial.tap(3,LEFT),null)
 assert.equal(partial.tap(3.01,LEFT),null)
 assert.equal(partial.tap(3.1,RIGHT),'good')
 assert.equal(partial.tap(notes[1].at,LEFT),null)
 assert.equal(partial.advance(notes[1].at+.15),'miss')
 assert.equal(partial.tap(notes[30].at,RIGHT),'miss')
 partial.advance(song.end)
 assert.deepEqual(partial.stats,{perfect:0,good:1,miss:99,combo:0,best:1})
}
for(const speed of [.5,.75,1]){
 const song=chart(speed,{id:'fireline',bpm:120})
 assert.equal(song.notes.length,96)
 assert.deepEqual(song.stages,[16,40,40])
 assert.ok(Math.abs((song.end-3)*speed-64)<1e-8)
 const run=judge(song)
 for(const [i,n] of song.notes.entries()){
  const pattern=i<48?[LEFT,RIGHT]:i<56||i>=88?[BOTH]:[RIGHT,RIGHT,LEFT,LEFT]
  assert.equal(n.lane,pattern[i%pattern.length])
  if(n.lane&LEFT)run.tap(n.at,LEFT)
  if(n.lane&RIGHT)run.tap(n.at,RIGHT)
 }
 assert.equal(run.stats.perfect,96)
}
console.log('Both charts, three speeds, chord timing and missed notes passed')
if(!process.argv[2])process.exit(0)
const origin=process.argv[2]
assert.ok(['localhost','127.0.0.1','[::1]'].includes(new URL(origin).hostname))
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true})
 const errors=[],requests=[]
 p.on('request',req=>{
  const path=new URL(req.url()).pathname
  if(/^\/mini\/(rhythm[.-]|audio\/)/.test(path))requests.push(path)
 })
 const media=()=>requests.filter(path=>/\.(mp3|wav|jpg)$/.test(path))
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(30000)
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  window.testMs=0
  performance.now=()=>window.testMs
 })
 const beat=name=>p.locator('[data-beat="'+name+'"]').click()
 const state=name=>p.waitForSelector('.rhythm[data-state='+name+']')
 const screenshot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/rhythm-'+name+'.png'})}
 const go=async time=>p.evaluate(t=>{
  window.testMs=t*1000
  return new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))
 },time)
 const log=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ogMini.history')||'[]'))
 const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight))
 for(const lang of ['en','ja','zh']){
  await p.goto(origin+'/mini/?lang='+lang)
  await p.waitForSelector('[data-library=themes]')
  assert.equal(await p.locator('[data-op=rhythm]').count(),0)
  await p.click('[data-library=themes]')
  const lab=p.locator('.themeGrid > .labPair:first-child [data-track=skyline]')
  await lab.waitFor()
  assert.equal(await p.locator('.courseLab').count(),2)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(lang==='en'){
   assert.match(await p.innerText('.labPair'),/Course Lab/)
   assert.match(await lab.innerText(),/7\.2 MB/)
   assert.deepEqual(requests,[],'No rhythm assets before opting in')
  }else{
   await p.waitForFunction(()=>!document.querySelector('.labAction')?.textContent.includes('MB'))
  }
  await lab.click()
  await state('ready')
  assert.equal(media().length,5,'Read downloaded assets from cache on later visits')
  assert.equal(new Set(media()).size,5)
  assert.ok(await p.locator('.beatScene').evaluate(el=>getComputedStyle(el).backgroundImage.includes('blob:')))
  assert.equal(await p.getAttribute('.rhythm','data-layout'),'horizontal')
  await fits()
  await screenshot(lang)
  await beat('0.5')
  assert.match(await p.innerText('.beatHeading'),/01:48/)
  await beat('tap')
  await fits()
  await beat('back')
  await lab.waitFor()
  assert.equal(new URL(p.url()).searchParams.get('view'),'themes')
 }
 await p.goto(origin+'/mini/?view=rhythm')
 await beat('start')
 await go(3.02)
 assert.equal(await p.innerText('.beatScore b'),'1')
 assert.equal(await p.locator('.isBeat').count(),2)
 // Measure the actual outsole path on screen, including layout shifts.
 const shoes=()=>p.evaluate(()=>[...document.querySelectorAll('[data-toe]')].map(e=>{
  const sole=e.querySelector('path')
  const point=t=>{
   const {x,y}=sole.getPointAtLength(t*sole.getTotalLength()).matrixTransform(sole.getScreenCTM())
   return {x,y}
  }
  return {heel:point(0),front:point(.39)}
 }))
 await go(20.78)
 const flat=await shoes()
 await go(21.02)
 const up=await shoes()
 for(const side of [0,1]){
  assert.ok(Math.abs(flat[side].heel.x-up[side].heel.x)<.2)
  assert.ok(Math.abs(flat[side].heel.y-up[side].heel.y)<.2)
 }
 assert.ok(up[0].front.y<flat[0].front.y-4)
 assert.equal(up[1].front.y,flat[1].front.y)
 assert.equal(await p.innerText('.beatScore b'),'31')
 assert.equal(await p.locator('.isBeat').getAttribute('data-lane'),'1')
 await screenshot('left')
 await go(21.34)
 assert.deepEqual(await shoes(),flat)
 await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
 await state('paused')
 await go(42.34)
 assert.equal(await p.innerText('.beatScore b'),'31')
 await beat('resume')
 await go(54.4)
 assert.match(await p.innerText('.beatCue'),/准备加速/)
 await go(55.22)
 assert.equal(await p.locator('.isBeat').getAttribute('data-lane'),'2')
 await go(61.25)
 assert.match(await p.innerText('.beatCue'),/左 左 右 双/)
 await go(75.65)
 assert.match(await p.innerText('.beatCue'),/冲刺/)
 await go(78.01)
 await state('done')
 assert.equal((await log()).length,1)
 assert.equal((await log())[0].seconds,54)
 await beat('reset')
 await beat('tap')
 await beat('start')
 await go(81.01)
 for(const id of [1,2])await p.tap('[data-lane="'+id+'"] button')
 assert.match(await p.innerText('.beatGrade'),/Perfect × 1/)
 await go(81.7)
 await p.keyboard.press('a')
 await p.keyboard.press('d')
 assert.match(await p.innerText('.beatGrade'),/Good × 2/)
 await go(135.02)
 await state('done')
 assert.match(await p.innerText('.beatBottom'),/Perfect 1.*Good 1.*Miss 98/)
 assert.equal((await log()).length,1)
 await screenshot('results')
 await beat('start')
 await beat('pause')
 await beat('reset')
 await beat('back')
 await p.click('[data-op=profile]')
 assert.match(await p.innerText('#pop'),/工位勾脚/)
 await p.goto(origin+'/mini/?view=rhythm')
 await p.evaluate(()=>{
  window.decoded=[]
  const decode=AudioContext.prototype.decodeAudioData
  AudioContext.prototype.decodeAudioData=async function(bytes){
   const b=await decode.call(this,bytes)
   decoded.push(Math.round(b.duration))
   return b
  }
 })
 await beat('effects')
 await beat('listen')
 await p.waitForFunction(()=>decoded.includes(10)&&decoded.includes(54))
 await beat('0.75')
 await p.waitForFunction(()=>decoded.includes(72))
 await beat('0.5')
 await p.waitForFunction(()=>decoded.includes(108))
 await beat('listen')
 assert.ok(await p.isHidden('.beatError'))
 // The second course reuses the shared scene and samples. Test the same note
 // on both axes, during playback and after changing the saved preference.
 await beat('back')
 await p.waitForSelector('.courseLab[data-track=fireline]')
 await p.click('.courseLab[data-track=fireline]')
 await state('ready')
 assert.equal(media().length,8)
 assert.match(await p.innerText('.beatHeading'),/96/)
 assert.match(await p.innerText('.beatMeta'),/120 BPM.*01:04/)
 await beat('vertical')
 const centers=()=>p.evaluate(()=>[...document.querySelectorAll('.beatLane')].map(l=>{
  const center=q=>{const r=l.querySelector(q)?.getBoundingClientRect();return r&& [r.x+r.width/2,r.y+r.height/2]}
  return [center('.beatPad'),center('.beatFall i:not([hidden])')]
 }))
 const [[pad,note],[rightPad]]=await centers()
 assert.ok(Math.abs(pad[0]-note[0])<1&&pad[1]>note[1]&&rightPad[0]>pad[0]+150)
 await p.reload()
 await state('ready')
 assert.equal(await p.getAttribute('.rhythm','data-layout'),'vertical')
 await beat('start')
 const ring=()=>p.locator('.beatLane[data-lane="1"] .approach').evaluate(el=>{
  const a=el.getBoundingClientRect(),b=el.parentNode.querySelector('button').getBoundingClientRect()
  return {ratio:a.width/b.width,offset:Math.hypot(a.x+a.width/2-b.x-b.width/2,a.y+a.height/2-b.y-b.height/2)}
 })
 await go(2.4)
 const wide=await ring()
 assert.ok(wide.ratio>1.6&&wide.offset<.1)
 await go(2.999)
 const tight=await ring()
 assert.ok(Math.abs(tight.ratio-1)<.01&&tight.offset<.1)
 const [[a,b]]=await centers()
 assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<1)
 await go(3.01)
 assert.equal(await p.locator('[data-arm] .strikeGlove').count(),2)
 assert.equal(await p.locator('.isBeat .beatPad').evaluate(el=>getComputedStyle(el).animationName),'beatPress')
 const arms=()=>p.locator('[data-arm]').evaluateAll(nodes=>nodes.map(el=>+el.dataset.frame))
 assert.deepEqual(await arms(),[60,0])
 await go(4)
 assert.deepEqual(await arms(),[0,60])
 await beat('horizontal')
 const [[c,d]]=await centers()
 assert.ok(c[0]<d[0]&&Math.abs(c[1]-d[1])<1)
 assert.equal(await p.innerText('.beatScore b'),'2')
 await go(35)
 assert.deepEqual(await arms(),[60,60])
 await go(43.27)
 assert.deepEqual(await arms(),[0,0])
 await go(67.1)
 await state('done')
 assert.match(await p.innerText('.beatHeading'),/96/)
 assert.equal((await log()).length,2)
 assert.equal((await log())[0].seconds,64)
 assert.match((await log())[0].title,/举拳/)
 await beat('reset')
 await beat('tap')
 await beat('vertical')
 await beat('start')
 await go(70.1)
 await p.keyboard.press('a')
 assert.match(await p.innerText('.beatGrade'),/Perfect/)
 await go(134.2)
 await state('done')
 assert.match(await p.innerText('.beatBottom'),/Perfect 1.*Miss 95/)
 assert.equal((await log()).length,2)
 await beat('back')
 await p.waitForSelector('.labPair')
 console.log('Vertical and horizontal alignment, live layout change, arm poses, 96 hits and separate history passed')
 // Cancel an in-progress download, then retry a failed request without reloading good files.
 const city='**/mini/rhythm-city.jpg'
 await p.evaluate(async()=>{
  for(const key of await caches.keys())if(key.startsWith('anigym-rhythm-'))await caches.delete(key)
 })
 await p.goto(origin+'/mini/?view=themes')
 let resume
 const held=new Promise(resolve=>{resume=resolve})
 await p.route(city,async route=>{await held;await route.abort()},{times:1})
 const started=p.waitForRequest(city)
 await p.click('.courseLab')
 await started
 await p.click('[data-cancel]')
 await p.waitForSelector('.courseLab')
 resume()
 await p.route('**/mini/audio/arcade.wav',route=>route.abort(),{times:1})
 await p.click('.courseLab')
 await p.waitForSelector('.labLoader [data-retry]')
 const before=media().length
 await p.click('[data-retry]')
 await state('ready')
 assert.equal(media().length-before,4)
 // Cache Storage is unavailable on some mobile browsers and plain HTTP hosts.
 await p.addInitScript(()=>Object.defineProperty(window,'caches',{value:undefined}))
 await p.goto(origin+'/mini/?view=themes')
 const uncached=media().length
 for(let i=0;i<2;i++){
  await p.click('.courseLab')
  await state('ready')
  await beat('back')
  await p.waitForSelector('.courseLab')
 }
 assert.equal(media().length-uncached,5)
 assert.deepEqual(errors,[])
 console.log('Course Lab first entry, deferred downloads, cache, cancellation, retry and memory fallback passed')
 console.log('Rhythm screens in zh/en/ja, pause, stage changes, touch, keyboard, replay and calendar passed')
}finally{await browser.close()}
