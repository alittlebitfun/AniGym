// Empty temporary browser, no public writes. Run against localhost or a release.
import assert from 'node:assert/strict'
import {expansion} from '../mini/expansion.js'
import {library,newRow,compile} from '../mini/custom.js'
import {pose} from '../mini/poses.js'
import {floor} from './lab/floor.js'
import {stand} from './lab/stand.js'
assert.equal(expansion.length,56)
for(const {id,period:d,equipment,side} of expansion){
 const m=library.find(m=>m.id===id)
 assert.deepEqual(m.gear,[equipment])
 const sample=t=>stand(id,t,d)||floor(id,t,d)
 for(const render of [t=>pose(id,t),sample]){
  if(d)assert.notDeepEqual(render(.25*d),render(0),id+' static')
  if(side==='alternate')assert.notDeepEqual(render(.5*d),render(1.5*d),id+' sides')
 }
}
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const errors=[]
 for(const male of [false,true]){
  const page=await br.newPage({viewport:{width:390,height:844}})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
   if(m.type()!=='error')return
   // AniGym deliberately disallows third-party scripts. Report the optional
   // CDN analytics beacon separately, without suppressing app or GL errors.
   if(m.text().startsWith("Loading the script 'https://static.cloudflareinsights.com/beacon.min.js/")&&m.text().includes('Content Security Policy')){
    console.warn('CDN analytics blocked by CSP')
    return
   }
   errors.push(m.text().slice(0,160))
  })
  await page.route('**/mini/api/**',r=>{
   if(r.request().method()!=='GET')errors.push('unexpected write')
   return r.fulfill({json:{}})
  })
  const recipe={id:'local-'+'c'.repeat(32),name:'新动作测试',rows:expansion.map(m=>newRow(m.id))}
  await page.addInitScript(({male,recipe})=>{
   localStorage.setItem('ogMini.custom-v1',JSON.stringify([recipe]))
   localStorage.setItem('ogMini.voice','false')
   if(male)localStorage.setItem('ogMini.coach','male')
  },{male,recipe})
  await page.goto((process.argv[2]||'http://127.0.0.1:8737')+'/mini/?view=custom')
  await page.waitForSelector('[data-total]')
  assert.equal(await page.innerText('[data-total]'),'100')
  const ids=await page.evaluate(()=>{
   const more=()=>document.querySelector('[data-more]')
   for(let i=0;i<10&&more();i++)more().click()
   return [...document.querySelectorAll('[data-add]')].map(b=>b.dataset.add)
  })
  assert.deepEqual(ids.sort(),library.map(m=>m.id).sort())
  await page.click('.planMain')
  const plan=compile(recipe)
  await page.click('[data-begin]')
  await page.click('[data-op=pause]')
  await page.click('[data-dim="3"]')
  await page.waitForSelector('.stage.spatial')
  const seen=await page.evaluate(steps=>{
   const q=s=>document.querySelector(s),seen=new Set()
   for(let i=0;i<steps.length;i++){
    q('[data-op=next]').click()
    const m=steps[i].rest?steps[i+1]:steps[i]
    if(q('canvas')?.dataset.move!==m.id||!q('.stage.spatial'))throw Error('3D '+m.id)
    if(!q('.targetText').innerText.includes(m.name)&&steps[i].rest)throw Error('preview '+m.id)
    if(!steps[i].rest){
     q('[data-dim="2"]').click()
     const svg=q('#motion')
     if(!svg.getAttribute('aria-label').includes(m.name)||/NaN|Infinity/.test(svg.innerHTML)||svg.querySelectorAll('path').length<10)throw Error('SVG '+m.id)
     if(document.body.scrollWidth>innerWidth)throw Error('overflow '+m.id)
     q('[data-dim="3"]').click()
     seen.add(m.id)
    }
   }
   return seen.size
  },plan.steps)
  assert.equal(seen,56)
  console.log(male?'male':'female',seen,'new movements,',plan.count,'sets')
  await page.close()
 }
 assert.deepEqual(errors,[])
}finally{await br.close()}
