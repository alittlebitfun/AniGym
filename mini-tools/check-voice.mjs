import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:'chrome',headless:true})
const root=(process.argv[2]||'http://127.0.0.1:8735')+'/mini/'
try{
 for(const lang of ['zh','en','ja'])for(const male of [true,false]){
  const pg=await br.newPage({viewport:{width:390,height:840}})
  const errors=[]
  pg.on('pageerror',e=>errors.push(e.message))
  await pg.route('**/mini/api/**',r=>r.fulfill({json:{}}))
  await pg.addInitScript(male=>{
   if(male)localStorage.setItem('ogMini.coach','male')
   localStorage.setItem('ogMini.voice','true')
   const start=AudioBufferSourceNode.prototype.start
   window.starts=[]
   AudioBufferSourceNode.prototype.start=function(at,offset,...args){
    window.starts.push(offset)
    return start.call(this,at,offset,...args)
   }
  },male)
  if(lang==='zh'){
   await pg.goto(root)
   await pg.click('[data-library=themes]')
   await pg.click('[data-course=jaw]')
  }else{
   await pg.goto(root+'guide/'+lang+'/workouts/chair/')
   await pg.locator('.button').first().click()
  }
  await pg.waitForSelector('[data-begin]')
  assert.equal(await pg.locator('.voicePicker,[data-language]').count(),0)
  assert.equal(await pg.locator('html').getAttribute('lang'),lang==='zh'?'zh-CN':lang)
  const result=await pg.evaluate(async ({lang,male})=>{
   const cues=lang==='zh'?(male?(await import('/mini/male-clips.js')).maleClips:(await import('/mini/clips.js')).clips):
    (await import('/mini/i18n-clips.js')).voicePacks[lang][male?'male':'female']
   const {duration,voiceLanguage}=await import('/mini/voice.js')
   if(voiceLanguage()!==lang)throw Error('Incorrect language')
   const ac=new AudioContext()
   const names=[...new Set(Object.values(cues).map(c=>c[0]))]
   const banks=new Map()
   for(let i=0;i<names.length;i+=3)await Promise.all(names.slice(i,i+3).map(async n=>{
    if(!n.startsWith((lang==='zh'?'':lang+'-')+(male?'male-':'')))throw Error(n)
    const r=await fetch('/mini/voice-'+n+'.mp3')
    if(!r.ok)throw Error(n)
    banks.set(n,await ac.decodeAudioData(await r.arrayBuffer()))
   }))
   for(const [k,[bank,offset,len]] of Object.entries(cues)){
    const b=banks.get(bank)
    if(duration(k)!==len||b.duration<offset+len||!b.getChannelData(0).subarray(Math.ceil(offset*b.sampleRate),Math.floor((offset+len)*b.sampleRate)).some(v=>Math.abs(v)>.02))throw Error(k)
    if(k.startsWith('down')&&len>.92)throw Error(k)
    if(k.startsWith('next')&&len>10.64)throw Error(k)
   }
   await ac.close()
   return [banks.size,Object.keys(cues).length]
  },{lang,male})
  assert.deepEqual(result,[21,249])
  await pg.click('[data-begin]')
  await pg.waitForFunction(()=>window.starts.length>0,null,{timeout:7000})
  assert.deepEqual(errors,[])
  console.log('Passed playback, decoding and time ranges for 249 cues',lang,male?'male':'female')
  await pg.close()
 }
 const p=await br.newPage()
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.goto(root)
 await p.click('[data-op="settings"]')
 await p.selectOption('dialog [data-language]','ja')
 await p.reload()
 await p.click('[data-op="settings"]')
 assert.equal(await p.locator('dialog select').inputValue(),'ja')
 await p.goto(root+'?course=chair&voice=en')
 await p.waitForSelector('[data-begin]')
 assert.equal(await p.locator('html').getAttribute('lang'),'en')
 await p.click('[data-op="courses"]')
 await p.click('[data-op="settings"]')
 await p.selectOption('[data-language]','zh')
 await p.reload()
 assert.equal(await p.locator('html').getAttribute('lang'),'zh-CN')
 await p.goto(root)
 await p.click('[data-op="sound"]')
 await p.click('[data-op="settings"]')
 await p.selectOption('[data-language]','ja')
 await p.click('[data-op="close"]')
 await p.click('[data-course="chair"]')
 assert.equal(await p.evaluate(()=>localStorage.getItem('ogMini.voice')),'false')
 const unmuted=[]
 p.on('request',r=>{if(r.url().endsWith('.mp3'))unmuted.push(r.url())})
 await p.click('[data-begin]')
 await p.waitForSelector('.trainer')
 assert.deepEqual(unmuted,[])
 await p.click('[data-op="sound"]')
 await p.waitForFunction(()=>performance.getEntriesByType('resource').some(r=>r.name.includes('voice-ja-main.mp3')))
 assert.ok(unmuted.every(url=>url.includes('voice-ja-')))
 console.log('Passed settings, language overrides, persistence, mute and unmute')
}finally{await br.close()}
