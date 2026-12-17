// Disposable browser storage. Simulate each work/rest timer reaching zero.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({headless:true,channel:'chrome'})
const base=process.argv[2]||'http://127.0.0.1:8734'
try{
 const pg=await br.newPage({viewport:{width:375,height:780}})
 // Never submit simulated training to a real deployment.
 await pg.route('**/mini/api/courses',r=>r.fulfill({json:{}}))
 const errors=[]
 pg.on('pageerror',e=>errors.push(e.message))
 await pg.addInitScript(()=>{
  localStorage.setItem('ogMini.voice','false')
  const interval=window.setInterval.bind(window)
  let offset=0
  const now=performance.now.bind(performance)
  performance.now=()=>now()+offset
  window.setInterval=(fn,ms,...args)=>{
   if(ms!==100)return interval(fn,ms,...args)
   window.advance=()=>{offset+=120000;fn()}
   return 0
  }
 })
 await pg.goto(base+'/mini/')
 await pg.waitForSelector('.grid .card')
 const ids=await pg.evaluate(async()=>(await import('/mini/courses.js')).courses.map(c=>c.id))
 for(const id of ids){
  const result=await pg.evaluate(async id=>{
   const {courses,stretchFor}=await import('/mini/courses.js')
   const c=courses.find(x=>x.id===id)
   document.querySelector(c.related?'[data-library=themes]':'[data-library=featured]').click()
   document.querySelector('[data-course="'+id+'"]').click()
   document.querySelector('[data-begin]').click()
   const complete=plan=>{for(let i=0;i<=plan.steps.length;i++)window.advance()}
   complete(c)
   const get=key=>JSON.parse(localStorage.getItem('ogMini.'+key))
   const entry=get('history')[0]
   if(!entry.complete||entry.id!==id||entry.seconds!==c.total||get('resume'))throw Error('main '+id)
   if(!document.querySelector('.stretchOffer')||document.body.scrollWidth>innerWidth)throw Error('result '+id)
   window.finishTest=()=>{
    const button=op=>document.querySelector('[data-op="'+op+'"]').click()
    const scores=JSON.stringify(get('bag-v1').scores)
    if(id==='wake')button('home')
    else{
     button('stretch')
     if(id==='chair'){
       window.advance();window.advance()
       button('exit');button('stop')
     }else complete(stretchFor(id))
    }
    const saved=get('history')[0]
    if(!document.querySelector('.hero')||get('resume')||saved.when!==entry.when||!saved.complete||get('history').length!==courses.indexOf(c)+1||scores!==JSON.stringify(get('bag-v1').scores))throw Error('double counted '+id)
    if((saved.stretchSeconds||0)!==(id==='wake'?0:id==='chair'?stretchFor(id).steps[0].sec:stretchFor(id).total))throw Error('time '+id)
   }
   return entry.seconds
  },id)
  if(process.env.PREVIEW&&['wake','dumbbells','combo'].includes(id))await pg.screenshot({path:process.env.PREVIEW+'/'+id+'.png',fullPage:true})
  await pg.evaluate(()=>window.finishTest())
  console.log(id,result)
 }
 assert.deepEqual(errors,[])
 console.log('Passed',ids.length,'completion flows')
}finally{await br.close()}
