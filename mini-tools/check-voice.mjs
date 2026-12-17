import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:'chrome',headless:true})
try{
 for(const male of [true,false]){
 const pg=await br.newPage()
 const errors=[]
 pg.on('pageerror',e=>errors.push(e.message))
 await pg.addInitScript(male=>{if(male)localStorage.setItem('ogMini.coach','male');localStorage.setItem('ogMini.voice','true')},male)
 await pg.goto((process.argv[2]||'http://127.0.0.1:8735')+'/mini/')
 await pg.click('[data-library=themes]')
 await pg.click('[data-course=jaw]')
 await pg.click('[data-begin]')
 await pg.waitForResponse(r=>r.url().endsWith(male?'voice-male-face.mp3':'voice-face.mp3'),{timeout:4000}).catch(()=>{})
 const result=await pg.evaluate(async male=>{
  const cues=male?(await import('/mini/male-clips.js')).maleClips:(await import('/mini/clips.js')).clips
  const {duration}=await import('/mini/voice.js')
  const ac=new AudioContext()
  const names=[...new Set(Object.values(cues).map(c=>c[0]))]
  const banks=new Map()
  for(let i=0;i<names.length;i+=3)await Promise.all(names.slice(i,i+3).map(async n=>{
   const r=await fetch('/mini/voice-'+n+'.mp3')
   if(!r.ok)throw Error(n)
   banks.set(n,await ac.decodeAudioData(await r.arrayBuffer()))
  }))
  for(const [k,[bank,offset,len]] of Object.entries(cues)){
   const b=banks.get(bank)
   if(duration(k)!==len||b.duration<offset+len||!b.getChannelData(0).subarray(Math.ceil(offset*b.sampleRate),Math.floor((offset+len)*b.sampleRate)).some(v=>Math.abs(v)>.02))throw Error(k)
  }
  await ac.close()
  return [banks.size,Object.keys(cues).length]
 },male)
 assert.deepEqual(errors,[]);assert.deepEqual(result,[21,249])
 console.log('Passed decoding and time ranges for 249 cues',male?'male':'female')
 await pg.close()
 }
}finally{await br.close()}
