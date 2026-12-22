// Exercise the downloaded file across disposable Edge profiles, never the user's
// browser. Stub the counters and refuse all uploads, including retried events.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const origin=new URL(process.argv[2]||'http://127.0.0.1:8737')
assert.ok(['localhost','127.0.0.1','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true})
const errors=[],blocked=[]
const raw=k=>['lang','coach','coach3d'].includes(k)||k.startsWith('favorite.')
const encoded=data=>Object.fromEntries(Object.entries(data).map(([k,v])=>['ogMini.'+k,raw(k)?v:JSON.stringify(v)]))
const snapshot=p=>p.evaluate(()=>({...localStorage}))
const shot=async(p,name)=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/backup-'+name+'.png'})}
const fits=async p=>assert.ok(await p.locator('#pop').evaluate(d=>d.scrollWidth<=d.clientWidth&&document.body.scrollWidth<=innerWidth))
async function launch(lang,seed={}){
 const p=await browser.newPage({viewport:{width:320,height:650},reducedMotion:'reduce',acceptDownloads:true})
 p.setDefaultTimeout(7000)
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>{
  const req=r.request(),url=new URL(req.url())
  if(req.method()!=='GET'||url.origin!==origin.origin){
   blocked.push(req.method()+' '+url.pathname)
   return r.abort()
  }
  if(url.pathname.startsWith('/mini/api/'))return r.fulfill({json:{}})
  return r.continue()
 })
 await p.goto(origin.origin+'/mini/?lang='+lang)
 await p.evaluate(seed=>{for(const [k,v] of Object.entries(seed))localStorage.setItem(k,v)},seed)
 if(Object.keys(seed).length)await p.reload()
 return p
}
async function open(p){
 await p.click('[data-op=settings]')
 await fits(p)
 await p.click('[data-op=backup]')
 await p.waitForSelector('[data-export]')
 await fits(p)
}
async function download(p){
 const [file]=await Promise.all([p.waitForEvent('download'),p.click('[data-export]')])
 assert.match(file.suggestedFilename(),/\.json$/i)
 return readFile(await file.path())
}
async function choose(p,buffer){
 const [picker]=await Promise.all([p.waitForEvent('filechooser'),p.click('[data-choose]')])
 await picker.setFiles({name:'AniGym.json',mimeType:'application/json',buffer})
}
const stats=p=>p.locator('#pop dd').allTextContents()
async function preview(p,buffer){
 const before=await snapshot(p)
 await choose(p,buffer)
 await p.waitForSelector('[data-restore]')
 await fits(p)
 assert.deepEqual(await stats(p),['3','2','1','1'])
 assert.deepEqual(await snapshot(p),before,'Preview must not modify local records')
}
async function confirm(p){
 await Promise.all([p.waitForEvent('framenavigated',f=>f===p.mainFrame()),p.click('[data-restore]')])
 await p.waitForSelector('[data-op=settings]')
}
async function expectAlert(p,before){
 await p.waitForFunction(()=>document.querySelector('#pop [role=alert]')?.innerText.trim())
 assert.deepEqual(await snapshot(p),before)
 await fits(p)
}
try{
 const now=Date.now(),title='徒步 <b>30</b>'
 const recipe={id:'local-'+'2'.repeat(32),name:'Chair <em>日</em>',rows:[{id:'5481',sets:2,sec:30}]}
 const data={
  lang:'en',rhythmDisplay:'bottom',rhythmLayout:'vertical',coach:'male',coach3d:'nahida',voice:false,highlight:true,restSeconds:20,speed:1.25,studioSpeed:.25,
  'profile-v1':{name:'Ani <i>小猫</i>',weights:{'2025-10-23':62.5,'2025-10-24':62.3}},
  'custom-v1':[recipe],'composer-v1':{...recipe,name:'Draft'},
  'gear-v1':{hair:'gpt',top:true,bottom:false,shoes:true},
  'gear-v1.male':{hair:true,top:false,bottom:true,shoes:'gpt'},
  'favorite.chair':'3'.repeat(32),
  'bag-v1':{scores:{sets:2,'5128':2},dates:{star:now,puff:now},hat:'star',sticker:'puff',new:['puff']},
  history:[
   {id:'activity-timer',key:'4'.repeat(32),title,seconds:1800,complete:true,when:now},
   {id:recipe.id,title:recipe.name,cooldown:'seated',seconds:37,complete:false,when:now-120000},
   {id:'chair',when:now-600000,seconds:300,complete:true,stretchSeconds:120}
  ],
  'activityTimer.v1':{key:'5'.repeat(32),title,elapsed:15000,start:now-12000,goal:3600000}
 }
 const unrelated={'unrelated':'keep me','ogMini.unrelated':'ignore me','ogMini.favorite.step.token':'6'.repeat(32)}
 const source=await launch('en',{...encoded(data),...unrelated})
 // Generate a real bookmark, including any mid-set tempo state.
 await source.goto(origin.origin+'/mini/?course=chair')
 for(const s of ['[data-begin]','[data-op=next]','[data-op=exit]','[data-op=later]'])await source.click(s)
 data.resume=JSON.parse((await snapshot(source))['ogMini.resume'])
 assert.equal(data.resume.id,'chair')
 await open(source)
 await source.evaluate(()=>localStorage.setItem('ogMini.pending.'+'7'.repeat(32),JSON.stringify({time:Date.now(),course:'chair'})))
 const original=await snapshot(source)
 const file=await download(source)
 assert.deepEqual(await snapshot(source),original,'Export must leave a running timer running')
 const parsed=JSON.parse(file)
 assert.equal(parsed.format,'AniGym')
 assert.equal(parsed.version,1)
 assert.ok(Number.isFinite(Date.parse(parsed.exportedAt)))
 const frozen=parsed.data['activityTimer.v1']
 assert.equal(frozen.start,null)
 assert.ok(frozen.elapsed>=27000&&frozen.elapsed<=Date.now()-now+27100)
 const expected={...data,'activityTimer.v1':{...data['activityTimer.v1'],start:null,elapsed:frozen.elapsed}}
 assert.deepEqual(parsed.data,expected,'All supported fields, no unrelated values or pending tokens')
 await source.close()
 const fresh=await launch('ja')
 await open(fresh)
 assert.deepEqual(await stats(fresh),['0','0','0','0'])
 await shot(fresh,'ja')
 await preview(fresh,file)
 await shot(fresh,'preview-ja')
 await confirm(fresh)
 const restored=await snapshot(fresh)
 for(const [k,v] of Object.entries(expected))assert.deepEqual(raw(k)?restored['ogMini.'+k]:JSON.parse(restored['ogMini.'+k]),v,k)
 assert.equal(await fresh.getAttribute('html','lang'),'en')
 await fresh.waitForSelector('[data-resume=true]')
 await fresh.waitForSelector('[data-op=activityTimer][data-state=paused]')
 await fresh.click('nav [data-op=profile]')
 assert.equal(await fresh.textContent('.identity b'),data['profile-v1'].name)
 await fresh.click('[data-op=log]')
 assert.ok((await fresh.innerText('#pop')).includes(title))
 assert.equal(await fresh.locator('.rec strong *').count(),0)
 await fresh.keyboard.press('Escape')
 await open(fresh)
 await shot(fresh,'en')
 assert.deepEqual(JSON.parse(await download(fresh)).data,expected)
 await fresh.close()
 const existing=await launch('zh',{...encoded({voice:false,'favorite.wake':'a'.repeat(32),history:[data.history[2]],'profile-v1':{name:'旧昵称',weights:{}}}),...unrelated})
 await open(existing)
 await shot(existing,'zh')
 const before=await snapshot(existing)
 await preview(existing,file)
 await shot(existing,'preview-zh')
 const safetyCopy=JSON.parse(await download(existing)).data
 assert.deepEqual(safetyCopy.history,[data.history[2]])
 assert.equal(safetyCopy['profile-v1'].name,'旧昵称')
 await existing.click('[data-cancel-import]')
 assert.deepEqual(await snapshot(existing),before)
 // Do not trust file extensions or allow new storage keys to be smuggled in.
 for(const bad of ['{',null,{...parsed,format:'other'},{...parsed,version:2},
  ...[{'profile-v1':{name:'x',weights:{'2025-02-30':51}}},{history:[{...data.history[2],seconds:-5}]},
      {'custom-v1':[{...recipe,rows:[{id:'unknown',sets:1,sec:10}]}]},{['__proto__']:{name:'unexpected'}},
      {'favorite.chair.token':'b'.repeat(32)},{'pending.ignored':{}}].map(extra=>({...parsed,data:{...expected,...extra}}))]){
  await choose(existing,Buffer.from(typeof bad==='string'?bad:JSON.stringify(bad)))
  await expectAlert(existing,before)
  assert.ok(!await existing.isVisible('[data-restore]')||await existing.isDisabled('[data-restore]'))
  await existing.keyboard.press('Escape')
  await open(existing)
 }
 // Refuse to overwrite a new record added by another tab after preview.
 await preview(existing,file)
 await existing.evaluate(()=>localStorage.setItem('ogMini.restSeconds','45'))
 const newer=await snapshot(existing)
 await existing.click('[data-restore]')
 await expectAlert(existing,newer)
 await existing.keyboard.press('Escape')
 await open(existing)
 // Force one storage failure after a previous write. Verify the complete
 // pre-import snapshot, then retry the same valid file.
 await preview(existing,file)
 await existing.evaluate(()=>{
  const set=Storage.prototype.setItem
  let remaining=2
  Storage.prototype.setItem=function(k,v){
   if(this===localStorage&&k.startsWith('ogMini.')&&!--remaining){
    Storage.prototype.setItem=set
    throw new DOMException('Simulated full storage','QuotaExceededError')
   }
   return set.call(this,k,v)
  }
 })
 await existing.click('[data-restore]')
 await expectAlert(existing,newer)
 await existing.keyboard.press('Escape')
 await open(existing)
 await preview(existing,file)
 await confirm(existing)
 const replaced=await snapshot(existing)
 for(const [k,v] of Object.entries(unrelated))assert.equal(replaced[k],v)
 assert.ok(!Object.hasOwn(replaced,'ogMini.favorite.wake'))
 assert.deepEqual(JSON.parse(replaced['ogMini.history']),expected.history)
 assert.deepEqual(JSON.parse(replaced['ogMini.profile-v1']),expected['profile-v1'])
 assert.deepEqual(errors,[])
 assert.deepEqual(blocked,[])
 console.log('Backup passed at 320px in zh/en/ja: download, cross-profile restore, paused timer, exercise bookmark, cancel, replacement, concurrent changes, invalid files, quota rollback and no uploads.')
}finally{await browser.close()}
