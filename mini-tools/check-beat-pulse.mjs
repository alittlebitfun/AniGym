// Run with node mini-tools/check-beat-pulse.mjs. No audio clock or DOM required.
import assert from 'node:assert/strict'
import {levels,liftCues,pulseChart,sectionIndex,noteWindow,pulseJudge} from '../mini/beat-pulse-chart.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} differs from ${b}`)
const keys=lane=>[1,2,4,8].filter(bit=>lane&bit)
const turns=notes=>notes.map(({beat,lane,kind,hold})=>[beat,lane,kind,hold])
const cues=[[0,2],[8,2],[16,4],[32,2],[40,2],[48,2],[64,4],[76,2],[84,4]]
assert.deepEqual(levels,[128,1184,2368,3552])
assert.deepEqual(liftCues,cues)

const seated=pulseChart('lift'),tapping=pulseChart('lift',0,true)
const standing=levels.map((_,index)=>pulseChart('quad',index))
assert.deepEqual(turns(seated.notes),cues.map(([beat,d])=>[beat+4,1,'lift',d]))
assert.deepEqual(seated.sections.map(s=>[s.beat,s.name]),[[4,'short'],[36,'pulse'],[68,'long'],[92,'rest']])
assert.deepEqual(noteWindow([],0),[])

// Finger taps fill the gaps, without changing any guided lift or its release.
assert.deepEqual(pulseChart('lift',0,false),seated)
assert.deepEqual({...tapping,notes:tapping.notes.filter(n=>n.kind!=='dot')},seated)
const dots=tapping.notes.filter(n=>n.kind==='dot')
assert.equal(dots.length,32)
for(const n of dots){
 assert.equal(n.lane,1)
 assert.equal(n.hold,0)
 assert.ok(n.beat<tapping.totalBeats-8)
 assert.ok(seated.notes.every(h=>n.beat<=h.beat-2||n.beat>=h.beat+h.hold+2))
}
assert.deepEqual(tapping.sections.map((_,i)=>dots.filter(n=>sectionIndex(tapping.sections,n.beat)===i).length),[11,15,6,0])

function checkChart(chart,beats,bpm){
 const {notes,sections,tick,totalBeats,end}=chart
 assert.equal(chart.bpm,bpm)
 assert.equal(totalBeats,beats+4)
 close(tick,60/bpm)
 close(end,(beats+4)*60/bpm)
 assert.equal(notes[0].beat,4)
 const last=notes.at(-1)
 assert.equal(last.beat+last.hold,totalBeats-8,'eight quiet beats after last release')
 for(const [i,n] of notes.entries()){
  assert.ok(Number.isInteger(n.beat)&&Number.isInteger(n.hold)&&n.hold>=0)
  close(n.at,n.beat*tick)
  if(i)assert.ok(notes[i-1].beat+notes[i-1].hold<n.beat,`overlap at beat ${n.beat}`)
 }
 // Reference the simple filter so binary-search boundary changes are visible.
 function checkWindow(b,span){
  const expected=notes.filter(n=>n.beat>=b-5&&n.beat<b+(span??6)+1)
  assert.deepEqual(noteWindow(notes,b,span),expected,`window at ${b}, span ${span??6}`)
 }
 assert.equal(sectionIndex(sections,0),0)
 for(const [i,s] of sections.entries()){
  assert.equal(sectionIndex(sections,s.beat-1e-5),Math.max(0,i-1))
  assert.equal(sectionIndex(sections,s.beat),i)
  assert.equal(sectionIndex(sections,s.beat*tick/tick),i,`clock at section beat ${s.beat}`)
  assert.equal(sectionIndex(sections,s.beat+1e-5),i)
  for(const span of [undefined,0,9.5])checkWindow(s.beat,span)
 }
 for(const b of [-8,0,1,4,9,9.001,last.beat,last.beat+5,last.beat+5.001,totalBeats])checkWindow(b)
 assert.equal(sectionIndex(sections,totalBeats-1),sections.length-1)
 assert.equal(sectionIndex(sections,totalBeats),sections.length-1)
 assert.deepEqual(noteWindow(notes,totalBeats),[])
}

checkChart(seated,96,100)
checkChart(tapping,96,100)
for(const [index,chart] of standing.entries()){
 const {notes,sections}=chart
 assert.deepEqual(pulseChart('quad',index,true),chart)
 checkChart(chart,levels[index],130)
 assert.equal(sections.length,levels[index]/32)
 assert.equal(notes.length,[52,496,1003,1507][index])
 assert.deepEqual(turns(notes.slice(0,4)),[[4,1,'step',0],[6,2,'step',0],[8,8,'step',0],[10,4,'step',0]])
 assert.deepEqual(turns(notes.filter(n=>n.beat>=92&&n.beat<100)),[[92,6,'low',0],[94,9,'high',0],[96,6,'dodge',2]])
 for(const [i,s] of sections.entries()){
  assert.equal(s.beat,4+32*i)
  const part=notes.filter(n=>n.beat>=s.beat&&n.beat<s.beat+32)
  assert.equal(part[0].beat,s.beat)
  assert.ok(part.at(-1).beat+part.at(-1).hold<s.beat+32)
  if(i===sections.length-1||i%4===3){
   const final=i===sections.length-1
   assert.equal(s.name,final?'cool':'rest')
   assert.equal(part.length,final?7:8)
   part.forEach((n,j)=>{
    assert.equal(n.beat,s.beat+j*4)
    assert.ok([2,4].includes(n.lane)&&n.lane!==part[j-1]?.lane&&n.kind==='step'&&!n.hold)
   })
  }else{
   assert.equal(s.name,i%37===0?'step':['travel','punch','combo'][i%4])
  }
 }
 for(const n of notes){
  const lanes={step:[1,2,4,8],low:[2,4,6],high:[1,8,9],dodge:[6]}
  assert.ok(lanes[n.kind]?.includes(n.lane),`bad action at beat ${n.beat}`)
  assert.ok(n.hold===0||n.hold===2)
 }
}
console.log('Pulse charts OK:',[seated,tapping,...standing].map(c=>`${c.end.toFixed(3)}s / ${c.notes.length} notes`).join(', '))

function score(j,perfect,good,miss,combo,best){
 assert.deepEqual(j.stats,{perfect,good,miss,combo,best})
}
for(const chart of [seated,tapping,...standing]){
 const {notes,tick,end}=chart
 const played=pulseJudge(chart),idle=pulseJudge(chart)
 for(const [i,n] of notes.entries()){
  const bits=keys(n.lane)
  if(i%2)bits.reverse()
  for(const [k,bit] of bits.entries()){
   played.down(n.at,bit)
   if(n.hold||k<bits.length-1)score(played,i,0,0,i,i)
  }
  const release=n.at+n.hold*tick
  played.advance(release)
  for(const bit of bits)played.up(release,bit)
  score(played,i+1,0,0,i+1,i+1)
 }
 for(const t of [end-tick,end,end+1]){
  played.advance(t);idle.advance(t)
  score(played,notes.length,0,0,notes.length,notes.length)
  score(idle,0,0,notes.length,0,0)
 }
}

const {notes,tick}=standing[0]
const solo=n=>pulseJudge({notes:[n],tick})
const tap=notes[0],chord=notes.find(n=>n.lane===6&&!n.hold)
// At large timestamps the difference of two seconds values can round above 85 ms.
for(const n of standing.at(-1).notes){
 if(n.hold||keys(n.lane).length!==1)continue
 for(const sign of [-1,1]){
  assert.equal(solo(n).down(n.at+sign*.085,n.lane),'perfect',`85 ms at beat ${n.beat}`)
  assert.equal(solo(n).down((n.at*1000+sign*85)/1000,n.lane),'perfect',`clock in ms at beat ${n.beat}`)
  assert.equal(solo(n).down(n.at+sign*.085001,n.lane),'good')
 }
}
for(const offset of [-.181,-.18,-.179,-.086,-.084,0,.084,.086,.179,.18,.181]){
 const j=solo(tap)
 j.down(tap.at+offset,tap.lane)
 j.up(tap.at+offset+.01,tap.lane)
 j.advance(tap.at+1)
 const error=Math.abs(offset)
 if(error>.18)score(j,0,0,1,0,0)
 else if(error>.085)score(j,0,1,0,1,1)
 else score(j,1,0,0,1,1)
}
{
 // A second key cannot rescue a chord after the first one is released.
 const j=solo(chord)
 j.down(chord.at,2);j.down(chord.at+.01,2)
 score(j,0,0,0,0,0)
 j.up(chord.at+.02,2);j.down(chord.at+.03,4)
 j.advance(chord.at+1)
 score(j,0,0,1,0,0)
}
{
 const j=solo(chord)
 j.down(chord.at-.11,4);j.down(chord.at,2)
 score(j,0,1,0,1,1)
 const partial=solo(chord)
 partial.down(chord.at,2)
 partial.down(chord.at+.2,4)
 score(partial,0,0,1,0,0)
}
for(const mask of [6,9]){
 const n=notes.find(note=>note.lane===mask&&note.hold)
 const [a,b]=keys(mask),release=n.at+n.hold*tick
 for(const early of [.131,.129,0]){
  const j=solo(n)
  j.down(n.at,a);j.down(n.at+.1,b)
  j.advance(n.at+.3)
  score(j,0,0,0,0,0)
  j.up(release-early,b);j.up(release,a)
  j.advance(release+1)
  if(early>.13)score(j,0,0,1,0,0)
  else score(j,0,1,0,1,1)
 }
}
{
 // A sustained contact past a lift's release must not trigger the next drum hit.
 const j=pulseJudge(tapping)
 j.down(tapping.notes[0].at,1)
 j.down(dots[0].at,1)
 j.up(dots[0].at+.02,1)
 j.advance(dots[0].at+.2)
 score(j,1,0,1,0,1)
 assert.equal(j.down(dots[1].at,1),'perfect')
 score(j,2,0,1,1,1)
}
{
 // Holding the same key across multiple lift cues cannot auto-play them.
 const j=pulseJudge(seated)
 j.down(seated.notes[0].at,1)
 j.advance(seated.end)
 score(j,1,0,seated.notes.length-1,0,1)
}
{
 const j=pulseJudge(standing[0])
 for(const n of notes.slice(0,4)){
  const key=n===notes[2]?1:n.lane
  j.down(n.at,key);j.up(n.at+.01,key)
 }
 score(j,3,0,1,1,2)
}
console.log('Pulse judgement OK: full runs, inactivity, timing, chords, holds, combo reset')
