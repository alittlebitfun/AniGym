import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {leadIn,judge} from '../mini/rhythm-chart.js'
import {score,pose3d,motion,cue,moves} from '../mini/rhythm-robin.js'

assert.deepEqual(Object.fromEntries(Object.entries(moves).map(([id,[name]])=>[id,name])),{
 sway:'左右摇摆',wave:'侧点挥手',star:'侧点开合',reach:'交替前伸',wing:'手臂侧平举',step:'侧点推手',wind:'侧点斜上举'
})
const reference=process.argv[2]
for(const [key,total] of Object.entries({cosmos:116,heart:74,hope:206,wind:102})){
 const ref=reference&&JSON.parse(readFileSync(reference+'/'+key+'.json','utf8'))
 for(const rate of [1,.75,.5]){
  const chart=score('robin-'+key,rate,leadIn)
  assert.equal(chart.notes.length,total)
  assert.equal(chart.stages.reduce((a,b)=>a+b),total)
  if(ref)assert.ok(Math.abs((chart.end-leadIn)*rate-ref.audioSeconds)<1e-5)
  const {tap,stats}=judge(chart)
  for(const [i,n] of chart.notes.entries()){
   const {at,pose,lane}=n
   if(ref){
    const original=ref.notes[i]
    assert.ok(Math.abs((at-leadIn)*rate-original.at)<1e-5)
    assert.equal(pose,original.pose)
    assert.equal(lane,original.lane,key+' #'+i)
   }
   assert.ok(n.start<at&&at<n.end&&n.end<chart.end)
   assert.equal(cue(chart,at,false).label,moves[pose][0])
   const next=chart.notes[i+1]
   if(next&&next.section!==n.section){
    for(const tap of [false,true])assert.equal(cue(chart,n.end-.01,tap).hint,'接下来 · '+moves[next.pose][0])
   }
   assert.equal(Math.abs(motion(chart,at).si),1)
   for(const t of [n.start,(n.start+at)/2,at,n.end]){
    const p=pose3d(motion(chart,t))
    assert.ok(Object.values(p).flat(2).every(Number.isFinite))
   }
   for(const mask of [1,2])if(lane&mask)tap(at,mask)
  }
  assert.equal(stats.perfect,total)
  assert.equal(stats.best,total)
 }
 console.log(key,total,'gestures verified at all speeds')
}
