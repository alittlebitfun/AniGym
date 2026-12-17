// Compare raw WebGL frames in one browser, using two local /mini/ servers.
// Pass the baseline and candidate ports, in that order.
import {movements} from '../mini/movements.js'
import assert from 'node:assert/strict'
const ports=process.argv.slice(2).map(Number)
assert.ok(ports.length===2&&ports[0]!==ports[1]&&ports.every(p=>Number.isInteger(p)&&p>0&&p<=65535))
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({headless:true,channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const pg=await br.newPage({viewport:{width:360,height:500}})
const errors=[],results=[]
pg.on('pageerror',e=>errors.push(e.message))
await pg.route('**/mini/api/courses',r=>r.fulfill({json:{}}))
for(const port of ports){
 await pg.goto('http://127.0.0.1:'+port+'/mini/')
 const rows=await pg.evaluate(async ids=>{
 const {createViewer}=await import('/mini/lab/viewer.js')
 const {coach}=await import('/mini/coaching.js')

 const records={}
 for(const gear of [null,false,true,'gpt']){
  const kit=gear===null?null:{hair:gear,top:gear,bottom:gear,shoes:gear}
  const canvas=document.createElement('canvas')
  canvas.style.cssText='position:fixed;top:0;left:0;width:360px;height:420px;'
  document.body.replaceChildren(canvas)
  const v=await createViewer(canvas,null,null,kit)
  for(const id of ids){
   const d=coach(id).period
   for(const n of [.35,1.67]){
    v.show(id,n*(d||6),d,n>1,n<1)
    if(n>1)v.view(1)
    const gl=canvas.getContext('webgl2')
    const data=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4)
    gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,data)
    if(!data.some(v=>v))throw Error('Empty canvas')
    records[[gear,id,n]]=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data))).join('-')
   }
  }
  v.dispose();canvas.remove()
 }
 return records
 },movements.map(m=>m.id))
 results.push(rows)
 console.log('port',port,Object.keys(rows).length)
}
const diffs=Object.keys(results[0]).filter(k=>results[0][k]!==results[1][k])
console.log('diffs',diffs.length,diffs.slice(0,20))
assert.deepEqual(errors,[])
assert.equal(diffs.length,0)
}finally{await br.close()}
