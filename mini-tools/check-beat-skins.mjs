// Run against a local checkout with Playwright Chromium. Intercept all writes.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {orb} from '../mini/beat-orbs.js'

const origin=new URL(process.argv[2]||process.env.MINI_TEST_ORIGIN||'http://127.0.0.1:8737').origin
assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname))
const browser=await chromium.launch({args:['--mute-audio','--enable-unsafe-swiftshader']})
try{
 const portrait={width:390,height:844},landscape={width:844,height:390}
 const context=await browser.newContext({serviceWorkers:'block',viewport:portrait,isMobile:true,hasTouch:true,locale:'zh-CN'})
 const p=await context.newPage(),errors=[],writes=[],events=[]
 p.setDefaultTimeout(20000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>{
  const request=r.request(),url=new URL(request.url())
  if(url.origin===origin&&url.pathname==='/mini/api/courses'&&request.method()==='POST'){
   events.push(request.postDataJSON())
   return r.fulfill({json:{ok:true}})
  }
  if(!['GET','HEAD'].includes(request.method())){writes.push(url.pathname);return r.abort()}
  if(url.pathname.startsWith('/mini/api/'))return r.fulfill({json:{}})
  return url.origin===origin?r.continue():r.abort()
 })
 await p.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  window.testMs=0
  performance.now=()=>window.testMs
 })
 const enter=async (track,lang='zh')=>{
  await p.goto(origin+'/mini/?view=rhythm&track='+track+'&utm_source=github&lang='+lang,{waitUntil:'domcontentloaded'})
  await p.locator('.rhythm[data-track="'+track+'"][data-state=ready]').waitFor()
 }
 const dialog=p.locator('.noteDialog')
 const open=async()=>{
  await p.tap('.beatTop [data-beat=skins]')
  await dialog.waitFor()
  assert.ok(await dialog.evaluate(d=>{
   const b=d.getBoundingClientRect()
   return b.left>=-1&&b.right<=innerWidth+1&&d.scrollWidth<=d.clientWidth+1
  }),'note picker fits the viewport')
 }
 const preset=key=>dialog.locator('[data-preset="'+key+'"]').tap()
 const action=async key=>{
  await dialog.locator('[data-note="'+key+'"]').tap()
  if(key!=='swap')await dialog.waitFor({state:'hidden'})
 }
 const apply=async key=>{await open();await preset(key);await action('apply')}
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ogMini.beatSkins')))
 const orbs=[1,2].map(side=>orb(side).match(/src="([^"]+)"/)[1])
 const robots=['svg','svg']
 const check=async expected=>{
  for(const [i,want] of expected.entries()){
   const icons=p.locator('.beatLane[data-lane="'+(i+1)+'"] .beatFall i')
   const actual=await icons.evaluateAll(async items=>Promise.all(items.map(async el=>{
    const image=el.querySelector('img')
    if(!image)return el.querySelector('svg')?'svg':'missing'
    await image.decode()
    return image.getAttribute('src')
   })))
   assert.ok(actual.length>1,'note pool present')
   assert.ok(actual.every(uri=>uri===want),'all sprites on lane '+(i+1)+' use the expected image')
  }
 }
 const layout=async (type,viewport)=>{
  await p.setViewportSize(viewport)
  await p.tap('[data-beat="'+type+'"]')
  await p.locator('.rhythm[data-layout="'+type+'"]').waitFor()
  const box=await p.locator('.beatRail').first().boundingBox()
  assert.equal(box.width>box.height,type==='horizontal')
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 const file=async (side,color)=>{
  // A tiny, off-centre solid disc on a large transparent sheet. This
  // exercises alpha cropping, centering and the two independent inputs.
  const data=await p.evaluate(color=>{
   const c=document.createElement('canvas'),ctx=c.getContext('2d')
   c.width=277;c.height=196
   ctx.fillStyle=color;ctx.beginPath();ctx.arc(216,52,21,0,Math.PI*2);ctx.fill()
   return c.toDataURL().split(',')[1]
  },color)
  await dialog.locator('input[data-file='+side+']').setInputFiles({name:side+'.png',mimeType:'image/png',buffer:Buffer.from(data,'base64')})
  await dialog.locator('[data-clear='+side+']:enabled').waitFor()
 }
 const colors=async (side,channel)=>{
  const image=p.locator('.beatLane[data-lane="'+side+'"] .beatFall i img').first()
  const actual=await image.evaluate(async img=>{
   await img.decode()
   const c=document.createElement('canvas'),ctx=c.getContext('2d')
   c.width=img.naturalWidth;c.height=img.naturalHeight
   ctx.drawImage(img,0,0)
   const pixel=(x,y)=>[...ctx.getImageData(x,y,1,1).data]
   return {corner:pixel(0,0)[3],middle:pixel(c.width/2,c.height/2),edge:pixel(c.width*.2,c.height/2)[3]}
  })
  assert.equal(actual.corner,0)
  assert.equal(actual.edge,255)
  assert.equal(actual.middle[channel],255)
  assert.equal(actual.middle[1-channel],0)
 }
 await enter('skyline')
 await check(robots)
 await apply('orbs')
 await check(orbs)
 await layout('vertical',portrait)
 await open()
 await preset('custom')
 await file('left','#ff0000')
 await file('right','#00ff00')
 await action('apply')
 const original=await read()
 assert.equal(original.style,'custom')
 const pair=[original.left,original.right]
 assert.ok(pair.every(uri=>uri.startsWith('data:image/png;base64,'))&&pair[0]!==pair[1])
 await check(pair)
 await colors(1,0);await colors(2,1)
 await p.reload({waitUntil:'domcontentloaded'})
 await p.locator('.rhythm[data-state=ready]').waitFor()
 await check(pair)
 const shelf=async expected=>{
  await p.goto(origin+'/mini/?view=themes',{waitUntil:'domcontentloaded'})
  const card=p.locator('.courseLab[data-track=skyline] .labArt')
  await card.locator('img').first().waitFor()
  assert.deepEqual(await card.locator('img').evaluateAll(images=>images.map(img=>img.getAttribute('src'))),expected)
 }
 await shelf(pair)
 await enter('fireline')
 await layout('horizontal',landscape)
 await check(pair)
 await open()
 await action('swap')
 await dialog.locator('[data-clear=left]').tap()
 await action('cancel')
 assert.deepEqual(await read(),original)
 await check(pair)
 await open()
 await dialog.locator('input[data-file=left]').setInputFiles({
  name:'invalid.png',mimeType:'image/png',buffer:Buffer.from('not a png')
 })
 await dialog.locator('.noteStatus').filter({hasText:/PNG/}).waitFor()
 assert.ok(await dialog.locator('[data-note=apply]').isEnabled())
 await action('cancel')
 assert.deepEqual(await read(),original)
 await check(pair)
 await open()
 await action('swap')
 await action('apply')
 await check([pair[1],pair[0]])
 await colors(1,1);await colors(2,0)
 await layout('vertical',{width:320,height:664})
 await open()
 await dialog.locator('[data-clear=left]').tap()
 await action('apply')
 await check(['svg',pair[0]])
 await enter('skyline')
 await check(['svg',pair[0]])
 await open()
 await dialog.locator('[data-clear=right]').tap()
 await action('apply')
 await check(robots)
 await apply('orbs')
 await check(orbs)
 await shelf(orbs)
 await enter('skyline')
 await check(orbs)
 await apply('robot')
 await check(robots)
 for(const lang of ['en','ja']){
  await enter('skyline',lang)
  await open()
  assert.equal(await dialog.locator('[data-preset=robot]').getAttribute('aria-pressed'),'true')
  await action('cancel')
 }
 assert.deepEqual(events,[],'changing images must not count as a play')
 const tap=id=>p.tap('[data-beat='+id+']')
 const event=async (id,action)=>{
  const received=()=>events[id]?.action===action
  for(let i=0;i<100&&!received();i++)await new Promise(resolve=>setTimeout(resolve,20))
  assert.ok(received(),action)
  assert.equal(events[id].source,'github')
  assert.equal(events[id].track,'skyline')
  assert.deepEqual(Object.keys(events[id]).sort(),['action','player','session','source','started','track'])
 }
 await tap('start')
 await event(0,'beat_start')
 await tap('pause')
 await open()
 await p.keyboard.press('Escape')
 await dialog.waitFor({state:'hidden'})
 assert.equal(await p.locator('.rhythm').getAttribute('data-state'),'paused')
 await tap('resume')
 await tap('pause')
 await tap('reset')
 await tap('start')
 await event(1,'beat_start')
 assert.notEqual(events[0].session,events[1].session)
 assert.equal(events[0].player,events[1].player)
 await p.evaluate(()=>window.testMs=60000)
 await p.locator('.rhythm[data-state=done]').waitFor()
 await event(2,'beat_finish')
 assert.equal(events[1].session,events[2].session)
 assert.equal(events.length,3)
 assert.deepEqual(writes,[])
 assert.deepEqual(errors,[])
 console.log('BEAT passed per-lane images, presets, crop, swap, reload, cancel, shelf, layout and play counts.')
}finally{await browser.close()}
