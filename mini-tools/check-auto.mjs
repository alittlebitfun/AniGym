import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {analyse} from '../mini/beat-analysis.js'
import {arrange,autoChart,profiles} from '../mini/rhythm-auto.js'
import {motionAt,leadIn,LEFT,RIGHT} from '../mini/rhythm-chart.js'
import {intervalCue} from '../mini/rhythm-moves.js'

const rate=44100
assert.throws(()=>analyse(new Float32Array(rate),rate),/no-beats/)
for(const bpm of [80,100,124,148]){
 const samples=new Float32Array(rate*16)
 for(let s=.17;s<16;s+=60/bpm)for(let i=0;i<2500;i++){
  samples[Math.round(s*rate)+i]=.6*Math.exp(-i/420)*Math.sin(i*.07)
 }
 const result=analyse(samples,rate)
 assert.equal(result.bpm,bpm)
 assert.ok(Math.abs(result.phase-.17)<.025)
}
assert.equal(new Set(profiles.map(p=>p.m.id)).size,profiles.length)
let count=0
for(const bpm of [60,63,76,80,100,120,124,148,177.5,199,200]){
 for(const duration of [12,21,64.01,165.46,213.69,600]){
  const signal={duration,bpm,phase:-.027,energy:Array.from({length:duration*4},(_,i)=>.6+.35*Math.sin(i/49))}
  for(const style of ['full','box','seat'])for(const level of [1,2,3])for(const compact of [true,false]){
   const plan=arrange(signal,{style,level,compact,jumps:true,seed:count})
   for(const [index,b] of plan.blocks.entries()){
    assert.equal(b.m.category,style==='seat'?'坐姿':'站姿')
    assert.ok(b.cycles>0&&b.step>=b.min)
    assert.notEqual(b.m.id,plan.blocks[index-1]?.m.id)
    if(compact)assert.ok(!b.wide)
    if(b.jump)assert.ok(!compact&&level===3&&style==='full')
    if(b.m.side==='alternate')assert.equal(b.cycles%2,0)
    if(index>=2)assert.ok(plan.blocks.slice(index-2,index+1).some(x=>x.effort<3))
   }
   const speed=[1,.75,.5][count%3]
   const song=autoChart(plan,speed),tap=autoChart(plan,speed,true)
   for(const n of tap.notes)assert.equal(motionAt(tap,n.at).block.stage,n.section)
   const hits=new Map(tap.notes.map(n=>[n.at,n.lane]))
   let balance=0
   for(const n of song.notes){
    assert.equal(hits.get(n.at),n.lane)
    const {block}=motionAt(song,n.at)
    assert.equal(block.stage,n.section)
    assert.equal(intervalCue(song,n.at,false).label,block.m.name)
    if(n.lane===LEFT)balance++
    if(n.lane===RIGHT)balance--
   }
   assert.equal(balance,0)
   for(const chart of [song,tap]){
    assert.equal(chart.end,leadIn+duration/speed)
    assert.equal(chart.stages.reduce((n,v)=>n+v),chart.notes.length)
    assert.ok(chart.notes[0].at>=leadIn&&chart.notes.at(-1).at<chart.end)
    for(let i=1;i<chart.notes.length;i++)assert.ok(chart.notes[i].at-chart.notes[i-1].at>.29)
   }
   count++
  }
 }
}
console.log(count,'automatic routines verified for timing, labels, balance, effort and tap mode')
const origin=process.argv[2]
if(!origin)process.exit(0)
assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname))
const {chromium}=await import('playwright')
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',args:['--enable-unsafe-swiftshader','--mute-audio']})
try{
 const p=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[],requests=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>requests.push([r.method(),r.url()]))
 await p.route('**/mini/api/**',r=>r.fulfill({json:{}}))
 await p.goto(origin+'/mini/?view=themes')
 await p.click('.labCreate')
 const file=p.locator('.beatMaker input[accept^=audio]')
 await file.setInputFiles({name:'bad.mp3',mimeType:'audio/mpeg',buffer:Buffer.from('invalid')})
 await p.waitForFunction(()=>document.querySelector('.beatMaker [role=status]').textContent.includes('MP3'))
 requests.length=0
 const buffer=await readFile(new URL('../mini/audio/relay-100.mp3',import.meta.url))
 await file.setInputFiles({name:'<b>local.mp3',mimeType:'audio/mpeg',buffer})
 await p.waitForSelector('.bmStats')
 assert.match(await p.innerText('.bmStats'),/120 BPM/)
 await p.click('[data-style=seat]')
 await p.click('[data-roll]')
 await p.click('.beatMaker summary')
 await p.fill('[data-bpm]','0')
 assert.equal(await p.isVisible('[data-play]'),false)
 await p.click('[data-restore]')
 await p.click('[data-listen]')
 await p.click('[data-listen]')
 const first=await p.locator('.bmScore li strong').first().textContent()
 await p.click('[data-play]')
 await p.waitForSelector('.rhythm[data-state=ready]')
 assert.ok((await p.innerText('.beatRecord')).includes('<b>local'))
 await p.click('[data-beat=tap]')
 await p.click('[data-beat=start]')
 await p.waitForFunction(name=>document.querySelector('.beatCue')?.textContent.includes(name),first)
 await p.click('[data-beat=pause]')
 await p.click('[data-beat=back]')
 await p.waitForSelector('.bmStats')
 assert.equal(await p.locator('.bmScore li strong').first().textContent(),first)
 assert.ok(!requests.some(([m,url])=>m!=='GET'||url.includes('local.mp3')||url.endsWith('.mp3')))
 await p.setViewportSize({width:1280,height:800})
 await p.click('[data-style=box]')
 await p.click('[data-play]')
 await p.click('[data-dim="3"]')
 await p.waitForSelector('.spatial canvas[data-move]')
 assert.deepEqual(errors,[])
 console.log('Local file, retry, calibration, tap, return to editor and 3D passed')
}finally{await browser.close()}
