// Uses a local, disposable instance of the counters service ONLY.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const host=process.argv[2]||'http://127.0.0.1:8737'
assert.match(host,/^http:\/\/127\.0\.0\.1:\d+$/)
const br=await chromium.launch({channel:'chrome',headless:true})
try{
 const pg=await br.newPage({viewport:{width:360,height:780}})
 const other=await br.newPage()
 const errors=[],writes=[]
 for(const p of [pg,other]){
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(r.method()==='POST')writes.push(r.postDataJSON())})
  p.setDefaultTimeout(6000)
 }
 const url=host+'/mini/'
 const counts=async()=> (await (await other.request.get(url+'api/courses')).json()).chair
 const [P,F]=await counts()
 await pg.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  let t=0;performance.now=()=>t
  const interval=window.setInterval.bind(window)
  window.setInterval=(fn,ms,...args)=>{
   if(ms!==100)return interval(fn,ms,...args)
   window.advance=()=>{t+=200000;fn()}
   return 0
  }
 })
 await pg.goto(url)
 await pg.click('[data-course=chair]')
 await pg.waitForSelector('.overview .figures')
 assert.equal(writes.length,0)
 assert.equal(await pg.locator('.trainer').count(),0)
 assert.equal(await pg.locator('.reviews textarea').count(),0)
 await pg.click('[data-like]')
 await pg.waitForSelector('[data-like][aria-pressed=true]')
 await pg.reload()
 await pg.waitForSelector('[data-like][aria-pressed=true]')
 await other.goto(url+'?course=chair')
 await other.waitForSelector('[data-like][aria-pressed=false]')
 await other.getByText((F+1)+' 收藏',{exact:true}).waitFor()
 await other.click('[data-like]')
 await other.waitForSelector('[data-like][aria-pressed=true]')
 assert.deepEqual(await counts(),[P,F+2])
 await other.click('[data-like]')
 await other.waitForSelector('[data-like][aria-pressed=false]')
 await pg.click('[data-op=courses]')
 await pg.click('[data-filter=收藏]')
 assert.equal(await pg.locator('.card').count(),1)
 await pg.click('.card')
 await pg.click('[data-like]')
 await pg.waitForSelector('[data-like][aria-pressed=false]')
 assert.deepEqual(await counts(),[P,F])
 await pg.click('[data-op=restSettings]')
 await pg.click('[data-seconds="10"]')
 await pg.click('#restForm [type=submit]')
 assert.match(await pg.locator('.duration').textContent(), /5分10秒/)
 await pg.click('[data-begin]')
 await pg.evaluate(()=>window.advance())
 assert.deepEqual(await counts(),[P,F])
 const updated=pg.waitForResponse(r=>r.request().method()==='POST')
 await pg.evaluate(()=>window.advance())
 assert.equal((await updated).status(),200)
 await pg.click('[data-op=exit]')
 await pg.click('[data-op=later]')
 await pg.reload()
 await pg.click('[data-resume=true]')
 await pg.evaluate(()=>{for(let i=0;i<4;i++)window.advance()})
 assert.deepEqual(await counts(),[P+1,F])
 assert.equal(writes.filter(e=>e.action==='practice').length,1)
 const event=writes.at(-1)
 assert.deepEqual(Object.keys(event).sort(),['action','course','key'])
 const res=await pg.request.post(url+'api/courses',{data:event,headers:{Origin:host}})
 assert.equal(res.status(),200)
 assert.deepEqual(await counts(),[P+1,F])
 for(const [origin,evt,status] of [['https://example.org',event,403],[host,{...event,course:'bogus'},400],[host,{...event,foo:5},400]]){
  assert.equal((await pg.request.post(url+'api/courses',{data:evt,headers:{Origin:origin}})).status(),status)
 }
 const {courses}=await import('../mini/courses.js')
 for(const c of courses){
  await other.goto(url+'?course='+c.id)
  await other.waitForSelector('.overview')
  assert.equal(await other.locator('.schedule li').count(),c.count)
  assert.equal(await other.locator('.figures svg').count(),2)
  assert.ok(await other.locator('.muscleKey p').first().textContent())
  for(const w of [320,390,768,1200]){
   await other.setViewportSize({width:w,height:800})
   assert.ok(await other.evaluate(()=>document.body.scrollWidth<=innerWidth),c.title+w)
  }
 }
 assert.deepEqual(errors,[])
 console.log('Passed two browsers, toggles, totals, rest, resume, replay, validation, all courses × 4 widths.')
}finally{await br.close()}
