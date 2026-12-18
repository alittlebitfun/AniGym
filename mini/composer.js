import {t,list,lang} from './i18n.js'
import {library,findMoves,readDraft,writeDraft,readRecipes,storeRecipe,compile,newRow,durations,escapeText} from './custom.js'
import {movement} from './movements.js'
import {levelBadge} from './difficulty.js'
import {exerciseArt,thumb} from './art.js'
import {nonce} from './overview.js'
const glyph={
 add:'M12 5v14M5 12h14',edit:'M4 16L16 4l4 4L8 20H4zM14 6l4 4',
 up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',remove:'M6 6l12 12M6 18L18 6',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1'
}
const icon=(key,n=18)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph[key]}"/></svg>`
const unique=items=>[...new Set(items)]
const select=(key,label,items)=>`<select data-filter-by="${key}" aria-label="${label}"><option value="">${label}</option>${unique(items).map(x=>`<option value="${x}">${t(x)}</option>`).join('')}</select>`
const tags=['','坐姿','站姿','地面','器械','面部与颈部']
const settings=()=>({query:'',part:'',tag:'',gear:'',level:''})
const countText=(n,word)=>n+' '+(lang==='en'&&n===1&&['sets','rounds'].includes(word)?word.slice(0,-1):word)
const override=(row,key)=>`<select data-setting="${key}" aria-label="${t(movement(row.id).name)}${key==='sec'?t('每组时长'):t('组数')}">${(key==='sec'?durations(row.id):Array.from({length:12},(_,i)=>i+1)).map(n=>{
 const short=key==='sec',pair=movement(row.id).side==='set'
 const text=short?countText(n,pair?t('秒 / 侧'):t('秒')):countText(n,pair?t('轮'):t('组'))
 return `<option value="${n}" ${n===row[key]?'selected':''}>${text}</option>`
}).join('')}</select>`
export function composer(root,{modal,pop,toast,planned,fmt,openCourse,savedProgress,forget,updateHero}){
 const q=s=>root.querySelector(s)
 let draft=readDraft(),filters=settings(),limit=12
 const small=matchMedia('(max-width:760px)')
 const pending=id=>{const saved=savedProgress();return id&&saved?.id===id&&Date.now()-saved.ts<86400000}
 function ask(title,message,ok,then){
  modal(title,`<p>${message}</p><button class="primary" data-confirm-custom>${ok}</button><button class="soft" data-op="close">${t('取消')}</button>`)
  pop.querySelector('[data-confirm-custom]').onclick=()=>{pop.close();then()}
 }
 function persist(){
  try{writeDraft(draft)}catch{toast(t('草稿暂时无法保存在本机，请检查浏览器存储空间'))}
 }
 function shelf(){
  const recipes=readRecipes()
  q('.myPlans').innerHTML=recipes.length?`<div class="between"><h2>${t('我的课程')} <small>${recipes.length}</small></h2><button class="newPlan" data-new>${icon('add',16)}${t('新建课程')}</button></div>
   <div class="planRail">${recipes.map(r=>{
    const c=compile(r)
    return `<article class="planCard"><button class="planMain" data-course="${r.id}"><span class="planCover">${thumb(c)}</span><span><b>${escapeText(c.title)}</b><small>${countText(c.count,t('组'))} · ${fmt(planned(c).total)}</small></span></button>
     <div><button data-edit="${r.id}">${t('编辑')}</button><button data-delete="${r.id}">${t('删除')}</button><button data-course="${r.id}">${pending(r.id)?t('继续跟练'):t('查看课程')} ›</button></div></article>`
   }).join('')}</div>`:''
 }
 root.innerHTML=`<section class="myPlans"></section><div class="workbench"><section class="movementShelf">
  <div class="between shelfTitle"><h2>${t('动作库')} <small data-total></small></h2><label class="findMove">${icon('search',17)}<input type="search" aria-label="${t('搜索动作')}" placeholder="${t('搜动作、肌肉或器械')}"></label></div>
  <div class="tagList" role="group" aria-label="${t('动作分类')}">${tags.map(k=>`<button data-tag="${k}">${t(k)||t('全部')}</button>`).join('')}</div>
  <div class="refine">${select('part',t('训练部位'),library.flatMap(m=>m.parts))}${select('gear',t('器械条件'),library.flatMap(m=>m.gear))}${select('level',t('难度'),['轻松','适中','进阶'])}<button data-reset>${t('重置')}</button></div>
  <div class="moveList"></div></section>
  <aside class="buildPlan"><div class="between"><h2>${icon('list',20)}<span data-heading></span></h2><button data-clear></button></div>
  <input class="planName" maxlength="32" placeholder="${t('给课程取个名字')}" aria-label="${t('课程名称')}">
  <div class="lineItems"></div><div class="between planSum"></div>
  <button data-save class="primary"></button><small class="deviceHint">${t('草稿和课程仅保存在当前浏览器')}</small></aside>
 </div><button data-shade aria-label="${t('关闭课程编排')}"></button><button data-tray></button>`
 const name=q('.planName'),results=q('.moveList'),items=q('.lineItems')
 name.value=draft.name
 name.oninput=()=>{draft.name=name.value;persist()}
 function counts(){
  const map=new Map()
  for(const row of draft.rows)map.set(row.id,(map.get(row.id)||0)+1)
  for(const b of root.querySelectorAll('[data-add]')){
   const n=map.get(b.dataset.add)||0
   b.classList.toggle('chosen',!!n)
   b.querySelector('.addMove').innerHTML=(n?`<small>${n}</small>`:'')+icon('add')
  }
 }
 function search(){
  const moves=findMoves(filters)
  q('[data-total]').textContent=moves.length
  root.querySelectorAll('[data-tag]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag===filters.tag))
  q('[data-reset]').disabled=!Object.values(filters).some(Boolean)
  results.innerHTML=moves.slice(0,limit).map(m=>`<button data-add="${m.id}" aria-label="${t('添加')}${t(m.name)}" class="moveCard">
    <span class="sample" data-group="${m.category}">${exerciseArt(m.id,'sample'+m.id)}</span>
    <span class="moveText"><b>${t(m.name)}</b><small>${t(m.part)} · ${list(m.gear)}</small>${levelBadge(m.id)}</span>
    <span class="addMove"></span></button>`).join('')+
   (moves.length>limit?`<button data-more>${t('更多动作 · 还剩')} ${moves.length-limit} ${t('个')} ${icon('down')}</button>`:moves.length?'':`<p class="noMoves">${t('没有符合条件的动作，试试其他关键词或重置筛选。')}</p>`)
  counts()
 }
 function renderPlan(){
  q('[data-heading]').textContent=draft.id?t('编辑课程'):t('新建课程')
  q('[data-clear]').textContent=draft.id?t('取消编辑'):t('清空')
  q('[data-save]').textContent=draft.id?t('保存修改'):t('保存课程')
  q('[data-save]').disabled=!draft.rows.length
  const course=draft.rows.length?planned(compile(draft)):null
  const total=course?countText(course.count,t('组'))+' · '+fmt(course.total):t('还没添加动作')
  items.innerHTML=draft.rows.map((row,i)=>{
   const m=movement(row.id)
   const action=(op,disabled=false)=>`<button data-adjust="${op}" ${disabled?'disabled':''} aria-label="${({up:t('上移'),down:t('下移'),remove:t('移除')})[op]}${t(m.name)}">${icon(op,16)}</button>`
   return `<div class="planItem" data-index="${i}"><div class="between"><b><em>${String(i+1).padStart(2,'0')}</em>${t(m.name)}</b><span>${action('up',i===0)}${action('down',i===draft.rows.length-1)}${action('remove')}</span></div>
    <div class="itemSettings">${override(row,'sets')} × ${override(row,'sec')}${m.side==='set'?`<small>${t('左右各一组')}</small>`:''}</div></div>`
  }).join('')||`<div class="buildEmpty">${icon('list',29)}<b>${t('选择动作，编排你的第一节课')}</b><p>${t('点击动作添加到这里，再调整顺序、组数和时长。')}</p></div>`
  q('.planSum').innerHTML=`<b>${total}</b><small>${course?`${t('含休息')} `+fmt(course.total-course.steps.reduce((a,s)=>s.rest?a:a+s.sec,0)):''}</small>`
  q('[data-tray]').innerHTML=`<span>${icon('list')} ${total}</span><b>${root.classList.contains('trayOpen')?t('继续选动作'):t('编排课程')} ${icon(root.classList.contains('trayOpen')?'down':'up')}</b>`
  q('[data-tray]').setAttribute('aria-expanded',root.classList.contains('trayOpen'))
  counts()
 }
 function reset(){
  draft={id:null,name:'',rows:[]};name.value=''
  root.classList.remove('trayOpen')
  persist();renderPlan()
 }
 function edit(r){
  if(!r){shelf();toast(t('这节课已被删除'));return}
  draft=structuredClone(r);name.value=r.name
  if(small.matches)root.classList.add('trayOpen')
  renderPlan();persist();name.focus()
 }
 function save(){
  const id=draft.id||'local-'+nonce()
  const recipe={...draft,id,name:draft.name.trim()||t(movement(draft.rows[0].id).name)+t('练习')}
  const apply=()=>{
   try{storeRecipe(id,recipe)}catch{toast(t('未能保存，请检查浏览器存储空间'));return}
   if(pending(id))forget()
   reset();shelf();updateHero();openCourse(compile(recipe))
  }
  if(pending(id))ask(t('更新课程？'),t('这节课有未完成的跟练。保存修改会清除这次进度，保留历史记录。'),t('保存修改'),apply)
  else apply()
 }
 const dirty=()=>draft.rows.length||draft.name.trim()
 const replace=action=>dirty()?ask(t('替换当前草稿？'),t('尚未保存的编排会被替换，已保存的课程不受影响。'),t('替换草稿'),action):action()
 root.oninput=e=>{
  if(e.target.type!=='search')return
  filters.query=e.target.value;limit=12;search()
 }
 root.onchange=e=>{
  const b=e.target
  if(b.dataset.filterBy){filters[b.dataset.filterBy]=b.value;limit=12;search()}
  if(b.dataset.setting){
   const i=+b.closest('[data-index]').dataset.index
   draft.rows[i][b.dataset.setting]=Number(b.value)
   persist();renderPlan()
   items.children[i].querySelector('[data-setting="'+b.dataset.setting+'"]').focus({preventScroll:true})
  }
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b)return
  const ds=b.dataset
  if(ds.tag!=null){filters.tag=ds.tag;limit=12;search()}
  if(ds.reset!=null){
   filters=settings();limit=12;q('[type=search]').value=''
   root.querySelectorAll('[data-filter-by]').forEach(el=>el.value='')
   search()
  }
  if(ds.more!=null){limit+=12;search()}
  if(ds.add){
   draft.rows.push(newRow(ds.add));persist();renderPlan()
   items.scrollTop=items.scrollHeight
   if(small.matches)toast(t('已添加')+t(movement(ds.add).name))
  }
  if(ds.adjust){
   const i=+b.closest('[data-index]').dataset.index
   const to=i+(ds.adjust==='up'?-1:1)
   if(ds.adjust==='remove')draft.rows.splice(i,1)
   else draft.rows.splice(to,0,...draft.rows.splice(i,1))
   persist();renderPlan()
   if(ds.adjust!=='remove')items.children[to].scrollIntoView({block:'nearest'})
  }
  if(ds.clear!=null||ds.new!=null)replace(()=>{reset();if(ds.new!=null){if(small.matches)root.classList.add('trayOpen');renderPlan();name.focus()}})
  if(ds.edit)replace(()=>edit(readRecipes().find(r=>r.id===ds.edit)))
  if(ds.delete){
   const id=ds.delete
   ask(t('删除课程？'),t('本机的这节课和对应暂停进度会被删除，运动日历中的记录会保留。'),t('删除课程'),()=>{
    try{storeRecipe(id,null)}catch{toast(t('未能删除，请稍后再试'));return}
    if(draft.id===id)reset()
    if(pending(id))forget()
    shelf();updateHero();toast(t('课程已删除'))
   })
  }
  if(ds.save!=null&&draft.rows.length)save()
  if(ds.tray!=null||ds.shade!=null){root.classList.toggle('trayOpen');renderPlan()}
 }
 root.onkeydown=e=>{
  if(e.key==='Escape'&&root.classList.contains('trayOpen')){
   root.classList.remove('trayOpen');renderPlan();q('[data-tray]').focus()
  }
 }
 shelf();renderPlan();search()
 return {preview:()=>draft.rows.length?compile(draft):null,retime:()=>{shelf();renderPlan()}}
}
