import assert from 'node:assert/strict'
import {movements} from '../mini/movements.js'
import {chart,judge,leadIn,motionAt,remixStep,LEFT,RIGHT} from '../mini/rhythm-chart.js'
import {intervalCue} from '../mini/rhythm-moves.js'
import {beatChair} from './lab/chair.js'
import {pose} from './lab/viewer.js'

const accelerated=movements.filter(m=>remixStep(m,true)<remixStep(m,false))
const held=movements.filter(m=>!m.period)
let runs=0
for(const speed of [.5,.75,1])for(const tap of [false,true]){
 const interval=chart(speed,{id:'hiit',tap})
 for(const b of interval.blocks)assert.equal(intervalCue(interval,b.at,tap).label,b.m.name)
 assert.deepEqual(interval.stages,tap?[32,32,32]:[16,4,8])
 for(const [at,id] of [[0,'4420'],[4,'9106'],[20,'4420'],[24,'1197'],[40,'4420'],[44,'9107'],[60,'4420']]){
  assert.equal(motionAt(interval,leadIn+at/speed).id,id)
 }
 for(const m of movements)for(const boost of [false,true]){
  const song=chart(speed,{id:'remix',move:m.id,tap,boost})
  const {notes,stages,end}=song
  runs++
  assert.equal(end,leadIn+64/speed)
  assert.equal(notes.length,stages[0]+stages[1])
  assert.ok(stages[0]>0&&stages[0]===stages[1])
  const score=judge(song)
  for(const [i,{at,lane}] of notes.entries()){
   assert.ok(at>=leadIn&&at<end-.14)
   assert.ok(!i||at-notes[i-1].at>.29)
   if(lane&LEFT)score.tap(at,LEFT)
   if(lane&RIGHT)score.tap(at,RIGHT)
   const frame=motionAt(song,at)
   assert.equal(frame.id,m.id)
   assert.ok(Number.isFinite(frame.time)&&frame.time>=0)
   if(!tap&&m.period){
    const cycle=frame.time/m.period
    assert.ok(Math.abs(cycle-Math.floor(cycle)-.5)<1e-6)
   }
  }
  assert.equal(score.stats.perfect,notes.length)
  const second=motionAt(song,leadIn+33/speed)
  assert.equal(second.flip,['half','set'].includes(m.side))
  if(!tap&&boost){
   const world=pose(m.id,second.time,m.period,second.flip)
   assert.ok([...world.hip,...world.feet.flat(),...world.wrists.flat()].every(Number.isFinite),m.id)
  }
 }
}
for(let k=0;k<=20;k++){
 const u=k/20,feet=beatChair(false,[u,0]),fists=beatChair(true,[u,0])
 assert.equal(feet.shoes[0],0)
 const a=feet.shoes[1],[,y,z]=feet.feet[1]
 assert.ok(Math.abs(y-.137*Math.cos(a)-.078*Math.sin(a))<1e-6)
 assert.ok(Math.abs(z-.137*Math.sin(a)+.078*Math.cos(a)+.267)<1e-6)
 assert.ok(fists.wrists[1][1]>=fists.wrists[0][1])
}
console.log(runs,'remix charts,',accelerated.length,'boostable,',movements.length-held.length-accelerated.length,'steady,',held.length,'holds. HIIT stages and independent limbs passed.')
for(const speed of [.5,.75,1])for(const tap of [false,true])for(const hard of [false,true]){
 const full=chart(speed,{id:'flare',tap,hard})
 const punches=full.blocks.filter(b=>b.m.id==='3531')
 assert.equal(punches.reduce((n,b)=>n+b.cycles,0),hard?212:86)
 assert.equal(punches.some(b=>b.rush),hard)
 for(const b of punches)assert.ok(b.step*speed>=60/148-1e-6)
 for(const [i,b] of full.blocks.entries()){
  assert.equal(intervalCue(full,b.at,tap).label,b.m.name)
  assert.ok(Math.abs(b.at-(full.blocks[i-1]?.end??leadIn))<1e-6)
  assert.ok(b.end>=b.at+b.step*b.cycles-1e-6)
 }
 if(hard)assert.deepEqual(full.stages,tap?[106,172,200]:[62,106,146])
 else assert.deepEqual(full.stages,tap?[65,117,149]:[32,48,46])
 assert.equal(motionAt(full,leadIn+110/speed).block.kind,'piano')
 assert.equal(motionAt(full,leadIn+135/speed).block.kind,'build')
 for(const part of [0,1,2,3]){
  const song=chart(speed,{id:'flare',tap,part,hard})
  if(hard){
   assert.deepEqual(song,full)
   assert.equal(song.clip,undefined)
   assert.equal(song.clearAt,undefined)
   assert.equal(motionAt(song,song.end-.05).block.kind,'outro')
   assert.ok((song.end-song.notes.at(-1).at)*speed<.7)
  }else if(part)assert.ok(song.clip)
  const [from,to]=song.clip||[0,213.692]
  const score=judge(song)
  assert.ok(Math.abs(song.end-leadIn-(to-from)/speed)<.00001)
  assert.equal(song.notes.length,song.stages.reduce((a,b)=>a+b))
  assert.ok(Math.abs(song.blocks.at(-1).end-song.end)<.00001)
  for(const [i,n] of song.notes.entries()){
   for(const lane of [LEFT,RIGHT]){
    const visible=song.notes.slice(i,i+11).filter(m=>m.at-n.at<1.95&&(m.lane&lane))
    assert.ok(visible.length<=8,'Insufficient lane sprites')
   }
   assert.ok(n.at>=leadIn&&n.at<song.end-.14)
   assert.ok(!i||n.at-song.notes[i-1].at>(hard&&tap?.2:.29))
   assert.ok(full.notes.some(f=>f.lane===n.lane&&Math.abs(f.at-n.at-from/speed)<1e-6))
   if(!tap){
    const m=motionAt(song,n.at)
    if(hard&&m.id==='4420')assert.equal(n.lane,Math.floor(m.time/m.d)%2?LEFT:RIGHT)
    else assert.equal(m.block.kind,'work')
    assert.ok(Math.abs(m.time/m.d%1-.5)<1e-6)
   }
   if(n.lane&LEFT)score.tap(n.at,LEFT)
   if(n.lane&RIGHT)score.tap(n.at,RIGHT)
  }
  assert.equal(score.stats.perfect,song.notes.length)
 }
}
console.log('Flare standard and hard charts and 3 practice cuts passed at all 3 speeds in both modes.')
if(!process.argv[2])process.exit(0)

const origin=process.argv[2]
assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname))
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader','--mute-audio']})
try{
 const p=await browser.newPage({viewport:{width:390,height:820}})
 const errors=[],assets=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(/\.glb|\/audio\//.test(r.url()))assets.push(r.url().split('/').pop())})
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  window.ms=0
  performance.now=()=>window.ms
 })
 const beat=id=>p.click('[data-beat="'+id+'"]')
 const ready=()=>p.waitForSelector('.rhythm[data-state=ready]')
 const go=t=>p.evaluate(t=>{window.ms=t*1000;return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},t)
 const enter=async id=>{
  await p.click('.courseLab[data-track='+id+']')
  await ready()
  assert.equal(new URL(p.url()).searchParams.get('track'),id)
 }
 const dim3=async()=>{
  await p.click('[data-dim="3"]')
  await p.waitForSelector('.spatial canvas[data-move]')
 }
 await p.goto(origin+'/mini/?view=themes')
 await enter('hiit')
 assert.deepEqual(assets.sort(),['arcade.flac','relay-100.mp3'])
 await beat('start')
 await go(7.5)
 assert.equal(await p.getAttribute('#motion','data-move'),'9106')
 await dim3()
 const canvas=p.locator('.spatial canvas')
 assert.equal(await canvas.getAttribute('data-move'),'9106')
 await go(23.2)
 assert.equal(await canvas.getAttribute('data-move'),'4420')
 assert.match(await p.innerText('.beatCue'),/原地踏步$/)
 await go(29)
 assert.equal(await canvas.getAttribute('data-move'),'1197')
 await beat('pause')
 await p.selectOption('[data-coach3d]','male')
 await p.waitForSelector('.spatial canvas[data-move="1197"]')
 await beat('resume')
 await beat('vertical')
 await go(48)
 assert.equal(await canvas.getAttribute('data-move'),'9107')
 assert.equal(await p.getAttribute('.isBeat','data-lane'),'1')
 await go(67.1)
 await p.waitForSelector('.rhythm[data-state=done]')
 assert.match(await p.innerText('.beatHeading'),/HIIT.*28/)
 await beat('back')
 await enter('remix')
 assert.equal(assets.filter(n=>n==='relay-100.mp3').length,1)
 assert.equal(await p.locator('[data-remix] option').count(),100)
 await beat('boost')
 assert.match(await p.innerText('.beatHint'),/2 秒/)
 await beat('boost')
 assert.match(await p.innerText('.beatHint'),/1.5 秒/)
 const checkMoves=dimension=>p.evaluate(dimension=>{
  const select=document.querySelector('[data-remix]'),failed=[]
  const svg=document.querySelector('#motion'),canvas=document.querySelector('.coach3d')
  const gl=dimension===3?canvas.getContext('webgl2'):null
  const pixels=gl&&new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4)
  for(const {value:id} of select.options){
   select.value=id
   select.dispatchEvent(new Event('change'))
   if(gl){
    gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
    if(canvas.dataset.move!==id||!pixels.some((x,j)=>j%4===3&&x>0))failed.push(id)
   }else if(svg.dataset.move!==id||!svg.querySelector('.beatFigure path')||/NaN|undefined|Infinity/.test(svg.innerHTML))failed.push(id)
  }
  return failed
 },dimension)
 assert.deepEqual(await checkMoves(2),[])
 await dim3()
 assert.deepEqual(await checkMoves(3),[])
 await p.selectOption('[data-remix]','0463')
 assert.ok(await p.isDisabled('[data-beat=boost]'))
 await p.selectOption('[data-remix]','9107')
 await p.click('[data-dim="2"]')
 await beat('tap')
 await beat('start')
 await go(70.1)
 await p.keyboard.press('a')
 assert.match(await p.innerText('.beatGrade'),/Perfect/)
 await go(134.2)
 await p.waitForSelector('.rhythm[data-state=done]')
 assert.match(await p.innerText('.beatHeading h1'),/命中 1 /)
 const history=await p.evaluate(()=>JSON.parse(localStorage.getItem('ogMini.history')))
 assert.equal(history.length,1)
 assert.match(history[0].title,/HIIT/)
 assert.equal(history[0].seconds,64)
 // A practice link must never cut short either full-length hard mode.
 await p.goto(origin+'/mini/?view=rhythm&track=flare&part=1&lang=zh')
 await ready()
 assert.equal(await p.locator('[data-part="1"]').getAttribute('aria-pressed'),'true')
 await beat('hard')
 assert.ok(!new URL(p.url()).searchParams.has('part'))
 assert.ok(await p.locator('.beatParts').isHidden())
 assert.match(await p.innerText('.beatMeta'),/03:34/)
 for(const mode of ['follow','tap']){
  const start=await p.evaluate(()=>window.ms/1000)
  await beat(mode)
  await beat('start')
  await go(start+205)
  await p.waitForSelector('.rhythm[data-state=playing][data-section=outro]')
  await go(start+216.65)
  assert.equal(await p.getAttribute('.rhythm','data-state'),'playing')
  await go(start+216.75)
  await p.waitForSelector('.rhythm[data-state=done]')
  await beat('reset')
 }
 await beat('normal')
 assert.ok(await p.locator('.beatParts').isVisible())
 await p.click('[data-part="1"]')
 assert.match(await p.innerText('.beatMeta'),/00:41/)
 assert.deepEqual(errors,[])
 console.log('BEAT browser verified all movements in 2D and 3D, HIIT, pause, switching, shared media, tap scoring and calendar.')
}finally{await browser.close()}
