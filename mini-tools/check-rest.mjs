// Private profile, deterministic elapsed time. No account or server data.
import assert from 'node:assert/strict'
import {courses,stretchFor,withRest,retimeRest} from '../mini/courses.js'
for(const c of courses){
 const before=JSON.stringify(c)
 const stretch=stretchFor(c.id)
 for(const n of [5,10,15,23,45,180]){
  const plan=withRest(c,n)
  assert.equal(withRest(stretch,n),stretch)
  assert.equal(plan.total,c.steps.reduce((sum,s)=>sum+(s.rest?n:s.sec),0))
  plan.steps.forEach((s,i)=>{
   if(!s.rest)assert.equal(s,c.steps[i])
   else{
    assert.equal(s.sec,n)
    assert.deepEqual(retimeRest(plan,i,47,50),{index:i,left:n-3})
    if(n<=20)assert.deepEqual(retimeRest(plan,i,29,50),{index:i+1,left:c.steps[i+1].sec})
   }
  })
 }
 assert.equal(before,JSON.stringify(withRest(c,null)))
}
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true})
try{
 const pg=await br.newPage({viewport:{width:360,height:760}})
 await pg.route('**/mini/api/courses',r=>r.fulfill({json:{}}))
 pg.setDefaultTimeout(8000)
 const errors=[]
 pg.on('pageerror',e=>errors.push(e.message))
 await pg.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  let t=0
  performance.now=()=>t
  const original=setInterval.bind(window)
  window.setInterval=(fn,ms,...args)=>{
   if(ms!==100)return original(fn,ms,...args)
   window.step=sec=>{t+=1000*sec;fn()}
   return 0
  }
 })
 await pg.goto((process.argv[2]||'http://127.0.0.1:8734')+'/mini/')
 const click=sel=>pg.click(sel)
 const op=key=>click('[data-op="'+key+'"]')
 const settings=()=>op('restSettings')
 const value=sel=>pg.locator(sel).innerText()
 const choose=n=>click('[data-seconds="'+n+'"]')
 const save=()=>click('#restForm [type=submit]')
 const change=async n=>{await settings();await choose(n);await save()}
 const advance=n=>pg.evaluate(n=>step(n),n)
 const clock=()=>value('.clock')
 await settings()
 for(const n of ['0','4','181','6.5','']){
  await pg.fill('#restForm input',n)
  assert.ok(await pg.isDisabled('#restForm [type=submit]'))
 }
 await pg.fill('#restForm input','23');await save()
 await pg.reload()
 assert.match(await value('.restButton'),/23秒/)
 await change(15)
 assert.equal(await value('.card[data-course=dumbbells] .badge'),'10分50秒')
 await click('.card[data-course=dumbbells]')
 await click('[data-begin]')
 await pg.evaluate(()=>{for(let i=0;i<8;i++)document.querySelector('[data-op=next]').click()})
 await advance(6)
 assert.equal(await clock(),'00:09')
 await settings();await advance(30);await choose(45);await pg.keyboard.press('Escape')
 await pg.waitForFunction(()=>!document.querySelector('.phase').innerText.includes('已暂停'))
 assert.equal(await clock(),'00:09')
 await change(20)
 assert.equal(await clock(),'00:14')
 await pg.waitForFunction(()=>!document.querySelector('.phase').innerText.includes('已暂停'))
 await advance(3)
 await op('pause');await change(30);await advance(30)
 assert.equal(await clock(),'00:21')
 await op('exit');await op('later')
 await change(15)
 await pg.reload();await click('[data-resume=true]');await advance(14)
 assert.equal(await clock(),'00:06')
 await change('')
 assert.equal(await clock(),'00:41')
 await pg.waitForFunction(()=>!document.querySelector('.phase').innerText.includes('已暂停'))
 await advance(4);await change(10)
 assert.equal(await value('.coach h2'),'哑铃深蹲')
 assert.equal(await clock(),'00:40')
 await pg.waitForFunction(()=>!document.querySelector('.phase').innerText.includes('已暂停'))
 await advance(5);await change(15)
 assert.equal(await clock(),'00:35')
 assert.match(await value('.next'),/15 秒/)
 assert.deepEqual(errors,[])
 console.log('Passed all course timings, custom input, cancel, pause, resume, elapsed rest and default restoration')
}finally{await br.close()}
