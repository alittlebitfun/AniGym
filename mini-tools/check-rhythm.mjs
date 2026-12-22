import assert from 'node:assert/strict'
import {armPose} from '../mini/rhythm-arms.js'
import {raisedShoe,shoeProjection} from '../mini/rhythm-shoes.js'
import {chart,judge,LEFT,RIGHT,BOTH} from '../mini/rhythm-chart.js'
import {musicBlocks} from '../mini/rhythm-stretch.js'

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
// A stereo 440 Hz reference exposes pitch shifts, phase errors and dropped
// samples at block boundaries, including streams started mid-song.
function createBuffer(numberOfChannels,length,sampleRate){
 const channels=Array.from({length:numberOfChannels},()=>new Float32Array(length))
 return {numberOfChannels,length,sampleRate,getChannelData:i=>channels[i],
  copyToChannel:(samples,i)=>channels[i].set(samples)}
}
for(const hz of [44100,48000]){
 const reference=createBuffer(2,hz*3,hz)
 const [left,right]=[0,1].map(i=>reference.getChannelData(i))
 for(let i=0;i<left.length;i++)right[i]=-(left[i]=Math.sin(2*Math.PI*440*i/hz))
 for(const rate of [.5,.75]){
  const skip=.137
  let samples=Math.round(skip*hz),crossings=0,previous=0
  for(const {data,at} of musicBlocks({createBuffer},reference,rate,skip)){
   assert.equal(Math.round(at*hz),samples)
   assert.ok(data.length<hz*.4)
   samples+=data.length
   const a=data.getChannelData(0),b=data.getChannelData(1)
   for(let i=0;i<a.length;i++){
    assert.ok(Math.abs(a[i]+b[i])<1e-6)
    if(previous<0&&a[i]>=0)crossings++
    previous=a[i]
   }
  }
  assert.equal(samples,Math.round(reference.length/rate))
  assert.ok(Math.abs(crossings/(samples/hz-skip)-440)<1)
 }
}
console.log('Practice tempo preserves 440 Hz pitch, stereo phase and sample counts')
if(!process.argv[2])process.exit(0)
const origin=process.argv[2]
assert.ok(['localhost','127.0.0.1','[::1]'].includes(new URL(origin).hostname))
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'})
try{
 // A direct visit with sound enabled should only fetch Beat media. Older
 // installs may already have the original JPEG and WAV in Cache Storage.
 const legacy=await browser.newPage()
 await legacy.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 const unwanted=[]
 legacy.on('request',r=>{
  if(/\/mini\/voice-.*\.mp3/.test(r.url()))unwanted.push(r.url())
 })
 await legacy.goto(origin+'/mini/?view=themes')
 await legacy.waitForSelector('.courseLab')
 await legacy.evaluate(async()=>{
  const cache=await caches.open('anigym-rhythm-v1')
  await cache.addAll(['/mini/rhythm-city.jpg','/mini/audio/arcade.wav','/mini/audio/skyline-100.mp3'])
 })
 await legacy.route(/\.(?:webp|jpg|mp3|wav|flac)(?:\?|$)/,r=>{unwanted.push(r.request().url());return r.abort()})
 await legacy.goto(origin+'/mini/?view=rhythm')
 await legacy.waitForSelector('.rhythm[data-state=ready]')
 await legacy.waitForFunction(()=>getComputedStyle(document.querySelector('.beatScene')).backgroundImage.includes('data:image/jpeg'))
 assert.deepEqual(unwanted,[])
 await legacy.close()
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true})
 const errors=[],requests=[]
 const skyline=['/mini/rhythm-city.webp','/mini/audio/arcade.flac','/mini/audio/skyline-100.mp3']
 const both=[...skyline,'/mini/audio/fireline-100.mp3?mix=2']
 p.on('request',req=>{
  const {pathname,search}=new URL(req.url())
  if(/^\/mini\/(rhythm[.-]|audio\/)/.test(pathname))requests.push(pathname+search)
 })
 const media=()=>requests.filter(path=>/\.(mp3|flac|webp|wav|jpg)(?:\?|$)/.test(path))
 const downloads=(expected,from=0)=>assert.deepEqual(media().slice(from).sort(),[...expected].sort())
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
  const beforeHome=requests.length
  await p.goto(origin+'/mini/?lang='+lang)
  await p.waitForSelector('[data-library=themes]')
  assert.equal(await p.locator('.beatHome [data-op=rhythm][data-track=auto]:visible').count(),1)
  assert.equal(await p.locator('.courseLab').count(),0)
  assert.deepEqual(requests.slice(beforeHome),[],'Home guide must not preload BEAT assets')
  await p.click('[data-library=themes]')
  const lab=p.locator('.themeGrid > .labPair:first-child [data-track=skyline]')
  await lab.waitFor()
  assert.equal(await p.locator('.courseLab').count(),9)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(lang==='en'){
   assert.match(await p.innerText('.labPair'),/Course Lab/)
   assert.match(await lab.innerText(),/1\.7 MB/)
   assert.match(await p.innerText('.courseLab[data-track=fireline]'),/1\.9 MB/)
   assert.deepEqual(requests,[],'No rhythm assets before opting in')
   // A workout-only fast rate must survive opening the slower rhythm controls.
   await p.evaluate(async()=>{
    localStorage.setItem('ogMini.speed','1.5')
    const cache=await caches.open('anigym-rhythm-v1')
    for(const song of ['skyline-50.mp3','fireline-75.mp3?mix=2','fireline-100.mp3']){
     await cache.put('/mini/audio/'+song,new Response('obsolete'))
    }
   })
  }else{
   await p.waitForFunction(()=>!document.querySelector('[data-track=skyline] .labAction')?.textContent.includes('MB'))
  }
  await lab.click()
  await state('ready')
  downloads(skyline)
  assert.equal(await p.getAttribute('[data-beat="1"]','aria-pressed'),'true')
  if(lang==='en')assert.equal(await p.evaluate(()=>localStorage.getItem('ogMini.speed')),'1.5')
  await p.waitForFunction(()=>getComputedStyle(document.querySelector('.beatScene')).backgroundImage.includes('data:image/'))
  assert.equal(await p.getAttribute('.rhythm','data-layout'),'vertical')
  await fits()
  await screenshot(lang)
  await beat('0.5')
  assert.match(await p.innerText('.beatHeading'),/01:48/)
  assert.equal(await p.evaluate(()=>localStorage.getItem('ogMini.speed')),'0.5')
  await beat('1')
  await beat('tap')
  await fits()
  await beat('back')
  await lab.waitFor()
  await p.waitForFunction(()=>document.querySelector('.courseLab[data-track=fireline] .labAction').textContent.includes('1.5 MB'))
  assert.equal(new URL(p.url()).searchParams.get('view'),'themes')
 }
 await p.goto(origin+'/mini/?view=rhythm')
 await beat('start')
 await go(3.02)
 // Rotating an unpinned layout keeps the active run and its score.
 for(const [width,height,layout] of [[844,390,'horizontal'],[320,568,'vertical']]){
  await p.setViewportSize({width,height})
  await p.waitForSelector('.rhythm[data-state=playing][data-layout='+layout+']')
  await fits()
 }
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
 assert.equal(await p.textContent('.beatHeading h1'),'命中 2 / 100')
 assert.equal(await p.textContent('.beatHeading p'),'最高连击 × 2')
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
  window.tracksPlayed=[]
  const decode=AudioContext.prototype.decodeAudioData
  AudioContext.prototype.decodeAudioData=async function(bytes){
   const b=await decode.call(this,bytes)
   decoded.push(Math.round(b.duration))
   return b
  }
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){
   if(Math.round(this.buffer.duration)!==10)tracksPlayed.push({
    duration:this.buffer.duration,at:args[0],offset:args[1]||0
   })
   return start.apply(this,args)
  }
 })
 // Slower previews must actually play without decoding a second music file.
 const preview=async(action,duration)=>{
  await p.evaluate(()=>{tracksPlayed.length=0})
  await beat(action)
  if(duration){
   await p.waitForFunction(n=>tracksPlayed.some(t=>Math.round(t.duration)===n),duration)
  }else{
   await p.waitForFunction(()=>tracksPlayed.length>=4)
   const blocks=await p.evaluate(()=>tracksPlayed.slice(-3))
   for(const [i,b] of blocks.entries()){
    assert.ok(b.duration>.38&&b.duration<.39)
    if(i)assert.ok(Math.abs(b.at-blocks[i-1].at-blocks[i-1].duration)<.0001)
   }
  }
  assert.ok(await p.isHidden('.beatError'))
 }
 await beat('effects')
 await preview('listen',54)
 await preview('0.75')
 await preview('0.5')
 await beat('listen')
 assert.deepEqual(await p.evaluate(()=>decoded.slice().sort((a,b)=>a-b)),[10,54])
 downloads(skyline)
 // The second course reuses the shared scene and samples. Test the same note
 // on both axes, during playback and after changing the saved preference.
 await beat('back')
 await p.waitForSelector('.courseLab[data-track=fireline]')
 await p.click('.courseLab[data-track=fireline]')
 await state('ready')
 downloads(both)
 assert.match(await p.innerText('.beatHeading'),/96/)
 assert.match(await p.innerText('.beatMeta'),/60 BPM.*02:08/,'Reuse the previous course speed')
 await preview('listen')
 await preview('0.75')
 await preview('1',64)
 await beat('listen')
 assert.deepEqual(await p.evaluate(()=>decoded.filter(n=>n>10)),[54,64])
 downloads(both)
 await p.waitForFunction(async expected=>{
  const keys=await (await caches.open('anigym-rhythm-v1')).keys()
  return keys.length===expected.length&&keys.every(k=>expected.includes(k.url))
 },both.map(path=>origin+path))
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
 assert.equal(await p.textContent('.beatHeading h1'),'命中 1 / 96')
 assert.equal(await p.textContent('.beatHeading p'),'最高连击 × 1')
 assert.match(await p.innerText('.beatBottom'),/Perfect 1.*Miss 95/)
 assert.equal((await log()).length,2)
 await beat('back')
 await p.waitForSelector('.labPair')
 downloads(both)
 console.log('Vertical and horizontal alignment, live layout change, arm poses, 96 hits and separate history passed')
 // Keep settings responsive with no audio yet, and cancel cleanly mid-download.
 const city='**/mini/rhythm-city.webp',song='**/mini/audio/skyline-100.mp3'
 await p.evaluate(async()=>{
  for(const key of await caches.keys())if(key.startsWith('anigym-rhythm-'))await caches.delete(key)
 })
 await p.goto(origin+'/mini/?view=themes')
 let resume
 const held=new Promise(resolve=>{resume=resolve})
 await p.route(song,async route=>{await held;await route.abort()},{times:1})
 const started=Promise.all(skyline.map(path=>p.waitForRequest(origin+path)))
 await p.click('.courseLab[data-track=skyline]')
 await started
 await p.waitForFunction(async()=>{
  const cache=await caches.open('anigym-rhythm-v1')
  return (await cache.keys()).length===2
 })
 await state('loading')
 assert.ok(await p.isDisabled('[data-beat=start]'))
 assert.ok(await p.isDisabled('[data-beat=listen]'))
 await beat('horizontal')
 await beat('tap')
 await beat('0.75')
 assert.equal(await p.getAttribute('.rhythm','data-layout'),'horizontal')
 assert.equal(await p.getAttribute('[data-beat=tap]','aria-pressed'),'true')
 assert.match(await p.innerText('.beatMeta'),/75 BPM/)
 await fits()
 await beat('back')
 await p.waitForSelector('.courseLab')
 resume()
 // Reload to drop tab-only files. Keep successful requests, then fail just
 // the missing song so a retry must use the other two cached files.
 await p.reload()
 await p.route(song,route=>route.abort(),{times:1})
 await p.click('.courseLab[data-track=skyline]')
 await p.waitForSelector('.labLoader [data-retry]')
 const before=media().length
 await p.click('[data-retry]')
 await state('ready')
 downloads([skyline[2]],before)
 // A missing stage must never prevent playback.
 await p.evaluate(async()=>{await (await caches.open('anigym-rhythm-v1')).delete('/mini/rhythm-city.webp')})
 const pending=new Promise(resolve=>{resume=resolve})
 await p.route(city,async route=>{await pending;await route.abort()},{times:1})
 await p.reload()
 await state('ready')
 await beat('start')
 await state('playing')
 resume()
 await beat('pause')
 await beat('reset')
 await beat('back')
 // Cache Storage is unavailable on some mobile browsers and plain HTTP hosts.
 await p.addInitScript(()=>Object.defineProperty(window,'caches',{value:undefined}))
 await p.goto(origin+'/mini/?view=themes')
 const uncached=media().length
 for(let i=0;i<2;i++){
  await p.click('.courseLab[data-track=skyline]')
  await state('ready')
  await beat('back')
  await p.waitForSelector('.courseLab')
 }
 downloads(skyline,uncached)
 // Scale the stall timeout down for this test. Keep bytes arriving for
 // longer than one full timeout, then try a completely stalled request.
 await p.evaluate(()=>{
  const timer=window.setTimeout,fetchFile=window.fetch
  window.setTimeout=(fn,ms,...args)=>timer(fn,ms===45000?1000:ms,...args)
  window.fetch=async(...args)=>{
   const res=await fetchFile(...args)
   if(!String(args[0]).includes('fireline-100.mp3'))return res
   const bytes=new Uint8Array(await res.arrayBuffer())
   let start=0
   return new Response(new ReadableStream({
    async pull(stream){
     await new Promise(resolve=>timer(resolve,250))
     const end=Math.min(start+250000,bytes.length)
     stream.enqueue(bytes.subarray(start,end))
     start=end
     if(end===bytes.length)stream.close()
    }
   }),{headers:res.headers})
  }
 })
 await p.click('.courseLab[data-track=fireline]')
 await p.waitForFunction(()=>parseInt(document.querySelector('[data-beat=start]:disabled')?.style.getPropertyValue('--loaded'))>55)
 await state('ready')
 await beat('back')
 await p.reload()
 await p.evaluate(()=>{
  const timer=window.setTimeout
  window.setTimeout=(fn,ms,...args)=>timer(fn,ms===45000?1000:ms,...args)
 })
 const stalled=new Promise(resolve=>{resume=resolve})
 await p.route(song,async route=>{await stalled;await route.abort()},{times:1})
 await p.click('.courseLab[data-track=skyline]')
 await p.waitForSelector('.labLoader [data-retry]',{timeout:5000})
 resume()
 console.log('Slow transfers finish and stalled downloads offer retry')
 assert.equal(media().filter(path=>/-(50|75)\.mp3/.test(path)).length,0)
 assert.deepEqual(errors,[])
 console.log('Course Lab first entry, deferred downloads, cache, cancellation, retry and memory fallback passed')
 console.log('Rhythm screens in zh/en/ja, pause, stage changes, touch, keyboard, replay and calendar passed')
}finally{await browser.close()}
