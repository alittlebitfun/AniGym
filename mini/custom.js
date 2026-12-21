import {t,pick,lang,list,muscleText} from './i18n.js'
import {movements,movement} from './movements.js'
import {define} from './courses.js'
import {names} from './muscles.js'

// Store the recipe only. Work, rest, muscles, labels and bilateral sets are
// rebuilt using the same catalogue as the published courses.
export const escapeText=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const isLocal=id=>typeof id==='string'&&/^local-[a-f0-9]{32}$/.test(id)
const key='ogMini.custom-v1'
const stash='ogMini.composer-v1'
const levels=['轻松','适中','进阶']
const includes=(ids,m)=>ids.split(' ').includes(m.id)
export const region={back:'背部',neck:'肩颈',shoulders:'肩颈',legs:'下肢',thigh:'下肢',calf:'下肢',glutes:'髋臀',chest:'胸部',arms:'手臂',core:'核心',jaw:'下颌'}
function equipment(m){
 if(m.equipment)return [m.equipment]
 if(includes('9101 9102 9103',m))return ['哑铃']
 if(includes('9104 9105',m))return ['弹力带']
 if(includes('3120 2941 0659 1377',m))return ['墙面']
 if(m.id==='3848')return ['毛巾','垫子']
 if(m.category==='地面')return ['垫子']
 if(['坐姿','面部与颈部'].includes(m.category)||includes('0795 0791 8188',m))return ['椅子']
 return ['无器械']
}
const categories=m=>m.category==='面部与颈部'?[m.category,'坐姿']:m.category==='器械'?['器械','站姿']:[m.category]
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
export const library=movements.map(m=>{
 const gear=equipment(m),tags=categories(m),part=region[m.group]
 const parts=new Set([part])
 for(const area of m.areas){
  const extra={hip:'髋臀',spine:'背部',rear:'肩颈',cuff:'肩颈',calf:'下肢',lat:'背部',upper:'背部',biceps:'手臂',triceps:'手臂',abs:'核心',side:'核心',glutes:'髋臀',quad:'下肢',ham:'下肢',chest:'胸部',shoulder:'肩颈',jaw:'下颌'}[area]
  if(extra)parts.add(extra)
 }
 const search=normalize([m.id,m.name,m.muscle,m.difficulty,...tags,...parts,...gear,...m.areas.map(a=>names[a]),gear.includes('椅子')?'工位 办公 久坐':'',m.category==='地面'?'垫上 瑜伽垫':'',part==='下颌'?'面部 下颚':''].join(' '))
 return {...m,gear,tags,parts:[...parts],part,search}
})
const indexed=new Map(library.map(m=>[m.id,m]))
export function findMoves({query='',tag='',part='',gear='',level=''}){
 const terms=query.trim().split(/\s+/).map(normalize)
 const matches=m=>{
  if(!query||lang==='zh')return terms.every(term=>m.search.includes(term))
  const labels=[t(m.name),muscleText(m.muscle),t(m.difficulty),...m.tags.map(t),...m.parts.map(t),...m.gear.map(t)]
  const words=normalize(labels.join(' '))
  return terms.every(term=>m.search.includes(term)||words.includes(term))
 }
 return library.filter(m=>(!tag||m.tags.includes(tag))&&(!part||m.parts.includes(part))&&(!gear||m.gear.includes(gear))&&(!level||m.difficulty===level)&&matches(m))
}
// Only whole repetitions. Match both sides before ending a timed set.
export function durations(id){
 const m=movement(id)
 if(!m.period)return [10,15,20,25,30,40,45,60,75,90,120]
 const unit=m.period*(m.reverse||['alternate','half'].includes(m.side)?2:1)
 const options=[]
 for(let sec=10;sec<=120;sec++){
  if(Math.abs(sec/unit-Math.round(sec/unit))>1e-7)continue
  if(m.unit==='步'?sec%5!==0:sec/m.period>16.000001)continue
  options.push(sec)
 }
 return options
}
export function newRow(id){
 const options=durations(id)
 return {id,sets:1,sec:options.find(n=>n>=30)||options.at(-1)}
}
export function validRecipe(r,draft=false){
 return r&&((draft&&r.id===null)||isLocal(r.id))&&typeof r.name==='string'&&r.name.length<=32&&(draft||r.name.trim())&&
  Array.isArray(r.rows)&&(draft||r.rows.length)&&r.rows.every(x=>x&&indexed.has(x.id)&&Number.isInteger(x.sets)&&x.sets>=1&&x.sets<=12&&durations(x.id).includes(x.sec))
}
export function readRecipes(){
 try{const list=JSON.parse(localStorage.getItem(key));return Array.isArray(list)?list.filter(r=>validRecipe(r)):[]}catch{return []}
}
export function readDraft(){
 try{const r=JSON.parse(localStorage.getItem(stash));if(validRecipe(r,true)&&(!r.id||readRecipes().some(x=>x.id===r.id)))return r}catch{}
 return {id:null,name:'',rows:[]}
}
export function writeDraft(draft){
 if(draft)localStorage.setItem(stash,JSON.stringify(draft))
 else localStorage.removeItem(stash)
}
export function storeRecipe(id,recipe){
 if(!isLocal(id)||recipe&&(!validRecipe(recipe)||recipe.id!==id))throw Error('课程格式不正确')
 const list=readRecipes().filter(r=>r.id!==id)
 if(recipe)list.unshift(recipe)
 localStorage.setItem(key,JSON.stringify(list))
}
// Preserve the rest slot (even at zero) so manual intervals and bookmarks
// still refer to the same step. Only unweighted, same-move repeats qualify.
const continuous=new Set(['2258','3004','4420'])
const quickRepeat=new Set(['5481','5128','8652','8617','4395','3411','4361','3905','9108'])
function repeatGap(id){
 return continuous.has(id)?0:quickRepeat.has(id)?5:15
}
export function compile(recipe){
 const {id,name,rows}=recipe
 const moves=rows.map(r=>indexed.get(r.id))
 const equipment=[...new Set(moves.flatMap(m=>m.gear))].filter(k=>k!=='无器械')
 const items=rows.flatMap(({id,sec,sets})=>{
  const both=movement(id).side==='set'
  return Array.from({length:both?sets:1},()=>({id,sec,sets:both?2:sets,restSec:15,nextRestSec:15}))
 })
 const level=levels[Math.max(...moves.map(m=>levels.indexOf(m.difficulty)))]
 const targets=list([...new Set(moves.map(m=>m.part))])
 const course=define(id,name.trim()||t(moves[0].name)+t('练习'),'自定义',level,equipment.join('、')||'无器械','peach',null,'',items)
 for(const [i,step] of course.steps.entries()){
  if(!step.rest||step.id!==course.steps[i+1].id)continue
  const gap=repeatGap(step.id)
  course.total+=gap-step.sec
  step.sec=gap
 }
 course.desc=rows.length+' '+t('个动作')+' · '+course.count+' '+t('组，主要练习')+targets+pick('。','.','。')
 course.custom=true
 course.cooldown=moves.every(m=>m.gear.includes('椅子'))?'seated':moves.some(m=>m.gear.includes('垫子'))?'mat':'standing'
 if(moves.some(m=>m.group==='jaw'))course.note='疼痛、张口受限或卡住时请停练就医。'
 return course
}
export function localCourse(id){
 if(!isLocal(id))return
 const r=readRecipes().find(x=>x.id===id)
 return r&&compile(r)
}
export function recordTitle(row,getCourse){
 return escapeText(row.id==='activity-timer'?row.title||pick('自由运动','Open workout','自由運動'):isLocal(row.id)?row.title||getCourse(row.id)?.title||t('自定义课程'):t(getCourse(row.id).title))
}
