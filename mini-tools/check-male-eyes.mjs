// Validate the eye aperture in Chrome across partial blinks and mirrored heads.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_ENTRY||'playwright')
const br=await chromium.launch({channel:'chrome',headless:true})
try{
 const page=await br.newPage()
 await page.goto((process.argv[2]||'http://127.0.0.1:8736')+'/mini/')
 const result=await page.evaluate(async()=>{
  const {maleHead}=await import('/mini/male.js')
  const scene=document.createElementNS('http://www.w3.org/2000/svg','svg')
  document.body.replaceChildren(scene)
  let frames=0,eyes=0
  const fragments=[]
  for(const hair of [false,'gpt'])for(const profile of [false,true])
   for(const mood of ['calm','focus','effort','wow','smile','joy','tired','wink'])
    for(const gaze of [-1,0,1])for(const t of [0,2.94,2.97,3.035,3.08,3.11]){
     const artId='trial'+frames++
     const head=maleHead({artId,mood,gaze,gear:{hair,male:true}},t,profile)
     if(/NaN|undefined/.test(head))throw Error(artId)
     scene.innerHTML=head
     const visible=scene.querySelectorAll('[data-eye=iris]')
     const expected=mood==='joy'||t===3.035?0:mood==='wink'?(profile?0:1):profile?1:2
     if(visible.length!==expected)throw Error('Unexpected visible eye count '+artId)
     for(const eye of visible){
      const clip=eye.clipPath?.baseVal||eye.getAttribute('clip-path')
      const mask=document.getElementById(clip.slice(5,-1))
      if(!mask||mask.firstElementChild.getAttribute('d')!==eye.firstElementChild.getAttribute('d'))throw Error('Eye mask mismatch '+artId)
      if(!getComputedStyle(eye).clipPath.includes(mask.id)||eye.querySelectorAll('circle').length<5)throw Error('Unclipped pupil or glint '+artId)
      eyes++
     }
     if(t===0)fragments.push(head)
    }
  scene.innerHTML=fragments.join('')
  const ids=[...scene.querySelectorAll('[id]')].map(e=>e.id)
  if(new Set(ids).size!==ids.length)throw Error('Non-unique paint or clipping ID')
  return {frames,eyes}
 })
 assert.equal(result.frames,576)
 console.log('Passed eye animation and clip checks',result)
}finally{await br.close()}
