import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']})
try{
 const pg=await br.newPage({viewport:{width:360,height:780}})
 const errors=[]
 pg.on('pageerror',e=>errors.push(e.message))
 pg.setDefaultTimeout(15000)
 const base=process.argv[2]||'http://127.0.0.1:8734'
 await pg.addInitScript(()=>localStorage.setItem('ogMini.voice','false'))
 for(const [key,steps] of [['jaw',['9201','9202','9203']],['chin',['5128','5063','9201','5063','9203']]]){
  await pg.goto(base+'/mini/?view=themes#theme-'+key)
  const card=pg.locator('.themeCard:target .themeMain')
  await card.waitFor()
  assert.ok(await card.evaluate(el=>el.getBoundingClientRect().top<innerHeight))
  await card.click()
  await pg.click('[data-begin]')
  if(await pg.locator('[data-op=replace]').count())await pg.click('[data-op=replace]')
  await pg.click('[data-op=pause]')
  for(const [i,id] of steps.entries()){
   if(i)await pg.click('[data-op=next]')
   await pg.click('[data-op=next]')
   for(const dim of [2,3]){
    await pg.click('[data-dim="'+dim+'"]')
    await pg.waitForSelector(dim===2?'#motion':'.stage.spatial')
    assert.equal(await pg.isVisible('.faceGuide'),['9201','9202'].includes(id))
    if(dim===3)assert.equal(await pg.getAttribute('canvas','data-move'),id)
    assert.ok(await pg.evaluate(()=>document.body.scrollWidth<=innerWidth))
   }
  }
  await pg.click('[data-op=exit]');await pg.click('[data-op=stop]')
 }
 assert.ok(await pg.evaluate(async()=>{
  const {clips}=await import('/mini/clips.js')
  const context=new AudioContext()
  const data=await context.decodeAudioData(await (await fetch('/mini/voice-face.mp3')).arrayBuffer())
  await context.close()
  const cues=Object.values(clips).filter(([file])=>file==='face')
  return cues.length===8&&cues.every(([,t,len])=>t+len<data.duration&&len>1)
 }))
 assert.deepEqual(errors,[])
 console.log('Passed theme anchors, oral diagrams, 2D/3D transitions and 8 voice clips')
}finally{await br.close()}
