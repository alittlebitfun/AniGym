// Run with node mini-tools/check-highlight.mjs. Compare each frame with its
// unlit counterpart so highlights cannot silently recolor the coach's clothes.
import assert from 'node:assert/strict'
import {body} from '../mini/body.js'
import {coach} from '../mini/coaching.js'
import {movements} from '../mini/movements.js'
import {group} from '../mini/courses.js'
import {pose} from '../mini/poses.js'

const ids=new Set(movements.map(m=>m.id))
const halo=/<path class="muscle-halo" [^>]+\/>/g
function ungroupEmpty(svg){
 // Hip and jaw overlays use their own transform groups.
 let prev
 do{prev=svg;svg=svg.replace(/<g\b[^>]*><\/g>/g,'')}while(svg!==prev)
 return svg
}
let count=0
for(const id of ids){
 const focus=group(id)
 assert.ok(focus,'Missing muscle group for '+id)
 for(const male of [false,true])for(const kit of [false,true,'gpt']){
  const gear={male,hair:kit,top:kit,bottom:kit,shoes:kit}
  for(const t of [0,Math.PI/4,(coach(id).period||5)/2]){
   const p={...pose(id,t),gear}
   const label=[id,male?'male':'female',kit,t].join(' / ')
   const off=body('test',p,t),on=body('test',{...p,focus},t)
   const marks=on.match(halo)
   assert.ok(marks?.length,'Missing highlight '+label)
   for(const path of marks){
    assert.match(path,/fill="#ff8017"/,label)
    assert.match(path,/stroke="#ffe2aa"/,label)
    const opacity=Number(path.match(/opacity="([^"]+)"/)?.[1])
    assert.ok(opacity>=.64&&opacity<=.8,label)
   }
   assert.ok(ungroupEmpty(on.replace(halo,''))===ungroupEmpty(off),'Unexpected change outside muscle overlay '+label)
   count++
  }
 }
}
console.log('Passed '+count+' lit/unlit pairs for '+ids.size+' movements, 2 coaches and 3 outfits')
