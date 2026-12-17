// Optional argument: pre-refactor project root, for byte comparisons.
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {templates,slots,cleanGear,loadGear,resolve2D,resolve3D,studioName} from '../mini/characters.js'
import {preferences,modelPath} from './lab/coach.js'
import {body} from '../mini/body.js'
import {menswear} from './lab/male-kit.js'

const baseline=process.argv[2]
const before=file=>import(pathToFileURL(join(baseline,file)))
const oldGear=baseline&&await before('mini/gear.js')
const oldFabric=baseline&&await before('mini-tools/lab/male-kit.js')
const storage=new Map()
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
 getItem:key=>storage.get(key)??null,
 setItem:(key,value)=>storage.set(key,value)
}})
const {gear,changeCoach,fittingPreview}=await import('../mini/gear.js')

let kits=0,views=0,compared=0
const legacy=[false,true,'gpt']
const defaults={hair:false,top:false,bottom:false,shoes:false}
assert.equal(studioName(true),'疾风闪电')
assert.equal(studioName(false),'GPT 龙娘')
assert.equal(storage.size,0)
assert.deepEqual(templates.map(c=>c.id),['female','male'])
for(const {id,male,wardrobe,skins,model} of templates){
 assert.equal(wardrobe,male?'ogMini.gear-v1.male':'ogMini.gear-v1')
 assert.equal(model,male?'./coach-male.glb':'./coach.glb')
 assert.ok(existsSync(new URL('../mini/lab/'+model,import.meta.url)))
 assert.equal(new Set(skins.map(s=>s.value)).size,skins.length)
 assert.deepEqual(skins.slice(0,3).map(s=>s.value),legacy)
 for(const {label,theme,parts} of skins){
  assert.ok(label&&['spark','sea','gpt'].includes(theme))
  for(const key of Object.keys(slots)){
   const part=parts[key]
   assert.ok(part.name&&part.material&&part.svg!==undefined)
   assert.match(part.color,/^#[0-9a-f]{6}$/i)
  }
 }
 storage.set(wardrobe,'{')
 assert.deepEqual(loadGear(male),defaults)
 assert.deepEqual(cleanGear({hair:'unknown',top:1,bottom:true},male),{...defaults,bottom:true})
 const outfits=Object.keys(slots).reduce((items,key)=>items.flatMap(item=>
  skins.map(s=>({...item,[key]:s.value}))),[{}])
 for(const raw of outfits){
  kits++
  storage.set(wardrobe,JSON.stringify(raw))
  assert.equal(changeCoach(male),true)
  assert.equal(storage.get('ogMini.coach'),id)
  const kit=gear()
  assert.deepEqual(kit,{...raw,male})
  assert.deepEqual(preferences(),male?raw:null)
  assert.equal(modelPath(preferences()),model)
  const look=resolve3D(preferences())
  assert.equal(studioName(false),look.label)
  assert.equal(look.label,male?skins.find(s=>s.value===raw.hair).label:'GPT 龙娘')
  assert.ok(look.hair.colors.every(Number.isInteger)&&Number.isInteger(look.shoes.accent))
  const original=Object.values(raw).every(v=>legacy.includes(v))
  if(original){
   assert.deepEqual(resolve2D(kit).gear,kit)
   assert.equal(!!look.hair.horns,!male||kit.hair==='gpt')
   assert.equal(look.shoes.accent,!male||kit.shoes==='gpt'?0x655091:kit.shoes?0x345496:0xe34465)
   assert.equal(look.shoes.trim,male&&!kit.shoes?0x40cfc6:0xb39adc)
   if(male&&baseline)assert.equal(menswear(kit),oldFabric.menswear(kit))
  }
  for(const angle of [0,1,2]){
   const svg=fittingPreview(kit,angle)
   assert.ok(svg.length>1000&&!/NaN|undefined|Infinity/.test(svg),JSON.stringify({kit,angle}))
   if(original&&baseline){
    assert.ok(svg===oldGear.fittingPreview(kit,angle),JSON.stringify({kit,angle}))
    compared++
   }
   views++
  }
 }
}
storage.set('ogMini.gear-v1',JSON.stringify({hair:true}))
changeCoach(false)
assert.deepEqual(gear(),{...defaults,hair:true,male:false})
changeCoach(true)
assert.deepEqual(gear(),{...loadGear(true),male:true})
Object.defineProperty(globalThis,'localStorage',{get(){throw Error('blocked')}})
assert.equal(changeCoach(false),false)
assert.deepEqual(gear(),{...defaults,male:false})
assert.equal(preferences(),null)
// Isolate art/fit changes by feeding both body renderers identical old poses.
let animated=0
if(baseline){
 const {courses}=await before('mini/courses.js')
 const {coach}=await before('mini/coaching.js')
 const {pose}=await before('mini/poses.js')
 const oldBody=await before('mini/body.js')
 const ids=new Set(courses.flatMap(c=>c.steps.map(s=>s.id)))
 for(const id of ids)for(const phase of [0,.25,.5,.75,1.25]){
  const t=coach(id).period*phase
  for(const male of [false,true])for(const style of legacy){
   const p={...pose(id,t),gear:{male,hair:style,top:style,bottom:style,shoes:style}}
   assert.ok(body('check',p,t)===oldBody.body('check',p,t),JSON.stringify({id,phase,male,style}))
   animated++
  }
 }
}
console.log({kits,views,compared,animated})
