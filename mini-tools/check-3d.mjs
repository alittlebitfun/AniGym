// Use a temporary Chrome profile. No account, saved data or live course completion required.
// Serve the project directory on 127.0.0.1:8732 or pass the site's origin as argv[2].
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({headless:true,channel:'chrome',args:['--enable-unsafe-swiftshader']})
const base=process.argv[2]||'http://127.0.0.1:8732'
try{
const pg=await br.newPage({viewport:{width:360,height:760}})
pg.setDefaultTimeout(16000)
const errors=[]
const male=process.argv[3]==='male'
const models=new Set()
pg.on('response',r=>{if(r.url().endsWith('.glb')&&r.ok())models.add(new URL(r.url()).pathname)})
if(male)await pg.addInitScript(()=>localStorage.setItem('ogMini.coach','male'))
pg.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
pg.on('console',e=>{if(e.type()==='error'&&!e.text().includes('cloudflareinsights.com'))errors.push(e.text().slice(0,140))})
await pg.addInitScript(()=>{localStorage.setItem('ogMini.3d','true');localStorage.setItem('ogMini.voice','false');localStorage.removeItem('ogMini.resume')})
await pg.goto(base+'/mini/')
const keys=await pg.evaluate(async()=>(await import('/mini/courses.js')).courses.map(c=>c.id))
async function expect2D(key){
 if(!await pg.locator('[data-dim="2"][aria-pressed="true"]').count()||
    !await pg.locator('#motion').isVisible()||await pg.locator('.coach3d').isVisible())
  throw Error('Expected 2D for '+key)
}
let total=0,union=new Set()
for(const key of keys){
 if(!await pg.locator('[data-course="'+key+'"]').count())await pg.click('[data-library=themes]')
 await pg.locator('[data-course="'+key+'"]').first().click()
 await pg.click('[data-begin]')
 await expect2D(key)
 await pg.click('[data-op=pause]')
 await pg.click('[data-dim="3"]')
 await pg.waitForSelector('.stage.spatial')
 const result=await pg.evaluate(async key=>{
 const c=(await import('/mini/courses.js')).courses.find(c=>c.id===key)
 const $=s=>document.querySelector(s)
 if(document.body.scrollWidth>innerWidth)throw Error('overflow '+key)
 const ids=[],seen=new Set()
 for(const [i,s] of c.steps.entries()){
 $('[data-op=next]').click()
 const id=s.rest?c.steps.slice(i+1).find(a=>!a.rest)?.id:s.id
 if(!$('.spatial')||id!==$('canvas').dataset.move)throw Error(key+' '+i+' mismatched '+id)
 ids.push(id)
 if(!s.rest && !seen.has(id)){
 seen.add(id)
 const status=()=>['.coach h2','.clock','.repMeter'].map(sel=>$(sel).textContent).join()
 const before=status()
 $('[data-dim="2"]').click()
 if($('#motion').getBoundingClientRect().height===0)throw Error('no 2d')
 $('[data-dim="3"]').click()
 if(status()!==before||!$('.spatial'))throw Error('no 3d')
 }
 }
 $('[data-op=exit]').click();$('[data-op=later]').click()
 return ids
 },key)
 await pg.click('[data-resume="true"]')
 await expect2D('resume '+key)
 console.log(key,result.length)
 total+=result.length;result.forEach(x=>union.add(x))
 await pg.reload()
}
console.log(total,union.size,[...models])
if(models.size!==1||!models.has(male?'/mini/lab/coach-male.glb':'/mini/lab/coach.glb'))throw Error('wrong coach')
if(errors.length||union.size!==51)throw Error('failed '+errors.join(' '))
}finally{await br.close()}
