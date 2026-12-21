import {chromium} from 'playwright'
import {courses} from '../../mini/courses.js'
import {product} from '../../mini/product.js'
import assert from 'node:assert/strict'
const origin=process.argv[2]||'http://127.0.0.1:8737'
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome',args:['--enable-unsafe-swiftshader']})
const root=origin+'/mini/'
const errors=[]
try{
 const plain=await b.newPage({javaScriptEnabled:false,viewport:{width:320,height:750}})
 for(const home of Object.values(product)){
  await plain.goto(origin+home.path)
  assert.equal(await plain.title(),home.title)
  assert.ok((await plain.locator('.start-guide').innerText()).includes(home.tracker))
  assert.equal(await plain.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
 }
 await plain.close()
 const p=await b.newPage({viewport:{width:390,height:840}})
 p.setDefaultTimeout(40000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.addInitScript(()=>localStorage.setItem('ogMini.voice','false'))
 async function layout(n){
  for(const w of [320,390,768,1180]){
   await p.setViewportSize({width:w,height:840})
   const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
   assert(overflow<=0,n+' '+w+' '+overflow)
   if(process.env.SHOTS && [390,1180].includes(w))await p.screenshot({path:process.env.SHOTS+'/'+n+w+'.jpg',quality:82})
  }
 }
 await p.goto(root,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('.guideBar')
 await layout('home')
 await p.click('[data-op=settings]')
 await p.selectOption('[data-language]','en')
 assert.equal(p.url(),origin+product.en.path)
 assert.equal(await p.title(),product.en.title)
 await p.click('[data-op=close]')
 await p.click('.guideBar a[href*="/guide/"]')
 for(const lang of ['en','zh','ja']){
  if(lang!=='en')await p.locator('.lang [lang="'+(lang==='zh'?'zh-CN':lang)+'"]').click()
  assert.equal(p.url(),root+'guide/'+lang+'/')
  assert.equal(await p.locator('.card').count(),courses.length)
  assert.equal(await p.locator('.items a').count(),100)
  await p.locator('.mascot').evaluate(im=>im.decode())
  await layout(lang)
 }
 await p.locator('[href$="/workouts/chair/"]').first().click()
 await p.locator('.art img').evaluate(im=>im.decode())
 await layout('chair')
 await p.locator('.lang [lang="en"]').click()
 assert.equal(p.url(),root+'guide/en/workouts/chair/')
 await p.locator('.schedule a[href$="/5128/"]').first().click()
 await p.locator('.art img').evaluate(im=>im.decode())
 await layout('squeeze')
 await p.locator('.button').first().click()
 await p.waitForSelector('#scene.loaded')
 assert.equal(await p.locator('#pickAll').inputValue(),'5128')
 await layout('lab')
 await p.goto(root+'guide/ja/workouts/chair/')
 await p.locator('.button').first().click()
 await p.waitForSelector('[data-begin="chair"]')
 assert.equal(await p.locator('html').getAttribute('lang'),'ja')
 assert.equal(p.url(),origin+product.ja.path+'?course=chair')
 await layout('player')
 await p.locator('.detailGuide a').click()
 assert.equal(p.url(),root+'guide/ja/workouts/chair/')
 assert.deepEqual(errors,[])
 console.log(origin,'layout, language switching, 3D and course links passed')
}finally{await b.close()}
