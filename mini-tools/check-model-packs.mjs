// Check a real, empty browser profile. Never write to the shared counters.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {modelPacks} from '../mini/model-packs.js'
const origin=process.argv[2]||'http://127.0.0.1:8737'
const online=origin==='https://gym.aibitfun.com'
assert.ok(online||['127.0.0.1','localhost'].includes(new URL(origin).hostname))
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader','--mute-audio']})
try{
 const p=await browser.newPage({viewport:{width:390,height:820},reducedMotion:'reduce'})
 const errors=[],models=[]
 p.setDefaultTimeout(60000)
 p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
 p.on('console',m=>{
  if(m.type()==='warning'&&m.text().includes('unavailable'))console.log(m.text().slice(0,180))
  if(m.type()==='error'&&/shader|WebGLProgram/i.test(m.text()))errors.push(m.text().slice(0,400))
 })
 p.on('request',r=>{const path=new URL(r.url()).pathname;if(path.endsWith('.glb'))models.push(path.split('/').pop())})
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.addInitScript(()=>localStorage.setItem('ogMini.voice','false'))
 const visit=s=>p.goto(origin+'/mini/'+s,{waitUntil:'domcontentloaded'})
 const sample=async (test)=>{
  const shot=await p.locator('#view').screenshot()
  return p.evaluate(async ({data,test})=>{
   const img=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}))
   const {width:w,height:h}=img
   const ctx=new OffscreenCanvas(w,h).getContext('2d')
   ctx.drawImage(img,0,0);img.close()
   const cape=test==='cape'
   const pixels=cape?ctx.getImageData(w*.30,h*.36,w*.22,h*.40).data:ctx.getImageData(w*.30,h*.11,w*.40,h*.78).data
   let count=0
   for(let i=0;i<pixels.length;i+=4){
    const r=pixels[i],g=pixels[i+1],b=pixels[i+2]
    if(cape?b-r>65&&b>115:Math.max(r,g,b)<8)count++
   }
   return count*4/pixels.length
  },{data:shot.toString('base64'),test})
 }
 const snap=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.png'})}
 const openPacks=async()=>{
  await p.click('[data-op=updates]')
  const link=p.locator('.updatesPanel[open] [data-target=packs]').first()
  await link.evaluate(el=>{el.closest('details').open=true})
  await link.click()
 }
 const waitModel=async id=>{
  await p.waitForSelector('#scene.loaded')
  assert.equal(await p.locator('[data-coach3d]').inputValue(),id)
  assert.equal(await p.evaluate(()=>document.querySelector('#view').getContext('webgl2').getError()),0)
  console.log('3D studio',id,models)
 }
 await visit('?lang=zh')
 await p.waitForSelector('.updateBanner')
 assert.deepEqual(models,[])
 await openPacks()
 await p.waitForSelector('.packPicker[open]')
 await snap('packs')
 assert.deepEqual(models,[])
 const expected=[]
 await p.click('[data-pack=phainon] a')
 for(const id of ['phainon',...Object.keys(modelPacks).filter(id=>id!=='phainon')]){
  if(id!=='phainon')await p.selectOption('[data-coach3d]',id)
  await waitModel(id)
  expected.push(id+'.glb')
  assert.deepEqual(models,expected)
  await snap(id)
  if(!online){
   // Shader compilation can succeed even when a coincident effect mask
   // hides the painted neck, hat or boots. None should be solid black.
   await p.locator('.angle button').first().click()
   await snap(id+'-front')
   const black=await sample('black')
   assert.ok(black<.001,id+' has solid black surfaces: '+black)
  }
 }
 await p.selectOption('[data-coach3d]','phainon')
 await waitModel('phainon')
 // The back of the cape uses UVs above 1. A clamped texture shows
 // brown stripes even though WebGL and the GLB checksum both pass.
 await p.selectOption('#pickAll','3531')
 await p.locator('.angle button').nth(2).click()
 await snap('cape')
 const blue=await sample('cape')
 assert.ok(blue>.07,'Missing blue cape texture: '+blue)
 console.log('Phainon cape verified',blue)
 await p.reload()
 await waitModel('phainon')
 assert.deepEqual(models,expected)
 if(!online){
  for(const id of Object.keys(modelPacks)){
   await p.selectOption('[data-coach3d]',id)
   await waitModel(id)
   const report=await p.evaluate(()=>{
    const menu=document.querySelector('#pickAll'),seek=document.querySelector('#seek'),gl=document.querySelector('#view').getContext('webgl2')
    const failed=[]
    for(const option of menu.options){
     menu.value=option.value;menu.dispatchEvent(new Event('change'))
     seek.value=500;seek.dispatchEvent(new Event('input'))
     if(!document.querySelector('#scene.loaded')||gl.getError()!==0)failed.push(option.value)
    }
    return [menu.options.length,failed]
   })
   assert.deepEqual(report,[104,[]])
   console.log(id,'104 studio previews')
  }
 }
 await visit('?view=rhythm&track=flare&coach=phainon')
 await p.waitForSelector('[data-state=ready]')
 await p.click('[data-dim="3"]')
 await p.waitForSelector('.spatial canvas[data-move]')
 assert.equal(await p.locator('[data-coach3d]').inputValue(),'phainon')
 await snap('beat')
 await p.selectOption('[data-coach3d]','robin')
 await p.waitForSelector('.spatial canvas[data-move]')
 await visit('?lang=zh')
 await openPacks()
 await p.waitForSelector('[data-pack=phainon] button:visible')
 await snap('cached')
 await p.click('[data-pack=phainon] button')
 await p.waitForSelector('[data-pack=phainon] button',{state:'hidden'})
 assert.equal(await p.locator('[data-pack=boothill] button').isVisible(),true)
 assert.deepEqual(models,expected)
 assert.deepEqual(errors,[])
 console.log('Pack selection verified',origin)
}finally{await browser.close()}
