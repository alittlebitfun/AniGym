import {updateBanner,showUpdates,readUpdate} from './updates.js'
import {modeGuide,labCard,updateLabStatus,enterLab} from './course-lab.js'
import {initActivityTimer,openActivityTimer,timerStatus} from './activity-timer.js'
import {product} from './product.js'
import {t,pick,locale,lang,courseTitle,gearText,muscleText,phaseText,setLanguage} from './i18n.js'
import {composer} from './composer.js'
import {localCourse,isLocal,escapeText,recordTitle} from './custom.js'
import {movements} from './movements.js'
import {levelBadge} from './difficulty.js'
import {overview,counters,favorite,liked,refresh,nonce,practice} from './overview.js'
import {surface,toolbar,connect} from './dimensions.js'
import {showProfile} from './profile.js'
import {openBackup,notifyRestored} from './backup.js'
import {entry,showGear,settings} from './gear.js'
import * as bag from './gifts.js'
import {coach} from './coaching.js'
import {bindSpeedPicker,readSpeed,makeTempo,retimeTempo,restoreTempo,tempoProgress} from './tempo.js'
import {prime,enableAudio,warm,chime,play,duration,silence as hush} from './voice.js'
import {courses,themes,suggestedCourse,group,stretchFor,resumeFor,withRest,retimeRest} from './courses.js'
import {bounds,frame,heroBody,horizon,thumb} from './art.js'
const $=s=>document.querySelector(s)
const app=$('#app'), pop=$('#pop')
const d={
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 music:'M9 17V5l12-2v12M9 9l12-2M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0',
 settings:'M9 4 10 2h4l1 2 2 1 2.3-.1 2 3.5L20 10.5v3l1.3 2.1-2 3.5L17 19l-2 1-1 2h-4l-1-2-2-1-2.3.1-2-3.5L4 13.5v-3L2.7 8.4l2-3.5L7 5z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
 sound:'M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8M18 4a10 10 0 0 1 0 16',
 mute:'M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6',
 records:'M3 12a9 9 0 1 0 2.5-6.3L3 8M3 3v5h5m4-1v5l3 2',
 link:'M6 18 18 6M6 6h12v12',play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
 pause:'M5 4h4v16H5zM15 4h4v16h-4z',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
 level:'M5 19v-4M12 19V9M19 19V4', mat:'M3 9h15l3 10H6zM3 9a3 3 0 1 1 5.3-2H18a3 3 0 0 1 0 2',
 shuffle:'M3 10a9 9 0 0 1 15-5l3 3m0-5v5h-5M21 14a9 9 0 0 1-15 5l-3-3m0 5v-5h5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
 close:'M6 6l12 12M6 18 18 6',prev:'M5 5v14M19 5 9 12l10 7z',next:'M19 5v14M5 5l10 7-10 7z',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0'
}
function icon(k,size=20){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="${['play','pause','next','prev'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='level'?3:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${d[k]}"/></svg>`}
const get=(k,def)=>{try{return JSON.parse(localStorage.getItem('ogMini.'+k))??def}catch{return def}}
function put(k,x){try{localStorage.setItem('ogMini.'+k,JSON.stringify(x));return true}catch{return false}}
let resultRecord=null
let sound=get('voice',true),focus=get('highlight',false),selected=0,filter='全部',session=null,timer,raf,lock,msgTimer,viewed
function showSettings(){
 settings(modal,pop,saved=>{hush();home();if(sound)prime();toast(saved?t('已切换教练'):t('切换仅本次有效'))})
 const select=pop.querySelector('[data-language]')
 select.value=lang
 select.onchange=()=>{
  if(lang===select.value)return
  hush()
  setLanguage(select.value)
  pop.close()
  home()
  showSettings()
  pop.querySelector('[data-language]').focus()
  if(sound){enableAudio();speak('voice')}
 }
}
const viewFromURL=()=>{
 const v=new URLSearchParams(location.search).get('view')
 return ['themes','custom'].includes(v)?v:'featured'
}
let library=viewFromURL()
const getCourse=id=>courses.find(c=>c.id===id)||localCourse(id)
const getLog=()=>{const l=get('history',[]);return Array.isArray(l)?l.filter(r=>r&&(r.id==='activity-timer'||isLocal(r.id)||getCourse(r.id))&&Number.isFinite(r.when)&&Number.isFinite(r.seconds)):[]}
function recommend(){
 const id=suggestedCourse(getLog().filter(r=>r.id!=='activity-timer'&&!isLocal(r.id)))
 selected=courses.findIndex(c=>c.id===id)
}
recommend()
bag.init(getLog())
const fmt=s=>[...(s>=3600?[Math.floor(s/3600)]:[]),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')
function activityLabel(){
 return pick('运动计时','Activity timer','運動タイマー')
}
function showTime({state,label}){
 const button=$('[data-op=activityTimer]')
 if(!button)return
 button.dataset.state=state
 button.querySelector('span').textContent=label
 button.setAttribute('aria-label',state==='idle'?label:activityLabel()+' · '+label)
}
function recordActivity(row){
 const entries=getLog()
 if(entries.some(r=>r.id===row.id&&r.key===row.key))return true
 // A countdown may have finished while the browser was asleep.
 return put('history',[row,...entries].sort((a,b)=>b.when-a.when))
}
function toast(text){$('#toast').textContent=text;clearTimeout(msgTimer);msgTimer=setTimeout(()=>$('#toast').textContent='',2700)}
function soundButton(){return `<button class="voice" aria-label="${sound?t('关闭语音提示'):t('开启语音提示')}" title="${sound?t('关闭语音提示'):t('开启语音提示')}" data-op="sound">${icon(sound?'sound':'mute',22)}</button>`}
function bagButton(){
 return `<button aria-label="${t('道具箱')}" data-op="bag" class="bagButton"><svg width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="#93382a" stroke-width="1.65" stroke-linejoin="round"><path d="M12 9C2 9 5 0 10 4L14 9L18 4C23 0 26 9 16 9" stroke="#e45e37" stroke-width="2.5"/><rect x="4" y="11" width="20" height="14" rx="3" fill="#ff8656"/><rect x="2" y="9" width="24" height="6" rx="2" fill="#ffb263"/><path d="M11 9h6v16h-6z" fill="#fff1b6"/></svg><span>${t('道具箱')}</span>`+(bag.unseen()?'<i></i>':'')+'</button>'
}
function showBag(){
 if(pop.open)pop.close()
 modal(t('道具箱'),bag.gallery(),'collection')
 pop.scrollTop=0
}
function inspect(id){
 const g=bag.item(id)
 if(!g)return
 viewed=g;bag.mark(g)
 if(pop.open)pop.close()
 modal(t(g.name),bag.detail(g),'item')
 pop.scrollTop=0
 const btn=$('.bagButton')
 if(btn)btn.outerHTML=bagButton()
}
function claim(ids){
 if(!ids.length)return
 const s=session
 s.prizes=[...new Set([...s.prizes,...ids])]
 const g=bag.item(ids[0])
 const tip=$('.drop')
 if(!tip)return
 tip.innerHTML=bag.art(g)+`<span>${t('解锁了')} <b>`+t(g.name)+'</b></span>'
 tip.hidden=false
 clearTimeout(s.hide)
 s.hide=setTimeout(()=>tip.hidden=true,2800)
}
const restPresets=[null,10,15,20,30,45]
const validRest=n=>Number.isInteger(n)&&n>=5&&n<=180
let restSeconds=get('restSeconds',null)
if(!validRest(restSeconds))restSeconds=null
const planned=c=>withRest(c,restSeconds)
const courseTime=c=>{
 const sec=planned(c).total
 if(lang==='en')return sec%60?Math.floor(sec/60)+'m '+sec%60+'s':sec/60+' min'
 return sec%60?Math.floor(sec/60)+t('分')+sec%60+t('秒'):sec/60+` ${t('分钟')}`
}
function restButton(){
 return `<button class="restButton" data-op="restSettings" aria-haspopup="dialog" aria-label="${t('设置组间休息，')}${restSeconds==null?t('按课程'):restSeconds+` ${t('秒')}`}">${icon('clock',16)}<span>${t('组间休息')}${restSeconds==null?'':' '+restSeconds+t('秒')}</span></button>`
}
function savedProgress(){
 const saved=resumeFor(get('resume',null))
 if(!saved||!getCourse(saved.id)?.steps[saved.index]?.rest)return saved
 const base=getCourse(saved.id)
 const before=saved.restLength??base.steps[saved.index].sec
 return {...saved,...retimeRest(planned(base),saved.index,saved.left,before)}
}
function restSettings(){
 const s=session,running=s&&!s.paused
 if(running)pause(true)
 const composing=!s&&!detail&&library==='custom'
 const base=s?getCourse(s.c.id)||s.c:detail||(composing?editor.preview():courses[selected])
 const old=s?.step.rest?s.step.sec:null
 const left=s?.ready?s.firstLeft:s?.left
 let draft=restSeconds
 modal(t('组间休息'),`<p>${t('用于所有主课的组间休息和换动作时间，拉伸不变。设置保存在此浏览器。')}</p>
 <form id="restForm">
 <p class="restHint">${pick('按课程时，部分轻松动作只留 5–10 秒。自定义课中连续多组走路或踏步不中断。','Course defaults use 5–10 s for some light transitions. Repeated walking or marching sets in custom workouts run continuously.','初期設定では軽い動作の一部は休憩が5〜10秒です。カスタムの歩行や足踏みは同じ種目が続くと休憩が入りません。')}</p>
 <div class="restOptions" role="group" aria-label="${t('常用时长')}">${restPresets.map(n=>`<button type="button" data-seconds="${n??''}">${n==null?t('按课程'):n+` ${t('秒')}`}</button>`).join('')}</div>
 <label class="customRest">${t('自定义')}<input type="number" name="seconds" inputmode="numeric" min="5" max="180" step="1" placeholder="5–180" aria-label="${t('自定义组间休息秒数')}">${t('秒')}</label>
 <div class="restSummary" aria-live="polite"></div>
 <button class="primary" type="submit">${t('保存')}</button></form>`,'restDialog')
 const form=$('#restForm'),input=form.elements.seconds,summary=$('.restSummary')
 function preview(){
  const valid=draft===null||validRest(draft)
  for(const b of form.querySelectorAll('[data-seconds]'))b.setAttribute('aria-pressed',String(b.dataset.seconds===(draft==null?'':String(draft))))
  form.querySelector('[type=submit]').disabled=!valid
  if(!valid){summary.textContent=t('请输入 5 到 180 之间的整数');return}
  if(!base){summary.textContent=t('自定义课程')+' · '+(draft==null?t('按课程'):draft+' '+t('秒'));return}
  const plan=withRest(base,draft)
  if(old!=null){
   const after=retimeRest(plan,s.index,left,old)
   summary.textContent=after.index===s.index?`${t('本次休息还剩')} `+Math.ceil(after.left)+` ${t('秒')}`:t('已休够，保存后进入下一组')
  }else if(s){
   const next=plan.steps.slice(s.index+1).find(x=>x.rest&&x.sec>0)
   summary.textContent=next?`${t('下次休息')} `+next.sec+` ${t('秒')}`:t('本节没有剩余休息，设置对下节课生效')
  }else summary.textContent=courseTitle(base)+' · '+fmt(plan.total)
  if(draft!=null&&draft<15)summary.textContent+=t('（短休息会精简语音）')
 }
 form.onclick=e=>{
  const b=e.target.closest('[data-seconds]')
  if(!b)return
  draft=b.dataset.seconds?Number(b.dataset.seconds):null
  input.value=''
  preview()
 }
 input.oninput=()=>{draft=input.valueAsNumber;preview()}
 if(!restPresets.includes(draft))input.value=draft
 preview()
 pop.addEventListener('close',()=>{
  if(running&&session===s&&!document.hidden)pause(false)
 },{once:true})
 form.onsubmit=e=>{
  e.preventDefault()
  if(draft!==null&&!validRest(draft))return
  restSeconds=draft
  const saved=put('restSeconds',draft)
  pop.close()
  $('[data-op=restSettings]').outerHTML=restButton()
  if(detail)openCourse(detail,false)
  else if(composing)editor.retime()
  else if(!s){showHero();grid()}
  else{
   s.c=planned(base);s.list=s.c.steps
   s.step=s.list[s.index]
   if(old!=null){
    const after=retimeRest(s.c,s.index,left,old)
    if(s.ready){
     s.firstLeft=after.left
     s.index=after.index;s.step=s.list[s.index]
    }else if(after.index!==s.index)enter(after.index)
    else{s.len=s.step.sec;s.left=after.left;s.announced=0}
   }
   updateCoach();clock();paint();persist()
  }
  if(!saved)toast(t('浏览器未能保存，仅本页有效'))
 }
}
let detail=null,editor=null
function clearDetail(){
 detail=null
 const url=new URL(location.href)
 if(url.searchParams.has('course')){
  url.searchParams.delete('course')
  history.replaceState(null,'',url)
 }
}
function openCourse(c,push=true){
 if(sound)prime()
 editor=null
 cancelAnimationFrame(raf)
 if(push){
  const url=new URL(location.href)
  url.searchParams.set('course',c.id)
  history.replaceState({offset:scrollY},'',location.href)
  history.pushState({overview:true},'',url)
 }
 detail=c
 const saved=savedProgress()
 const resume=saved?.id===c.id&&Date.now()-saved.ts<86400000
 app.innerHTML=overview(planned(c),{grade,icon,courseTime,fmt,resume,restButton})
 if(!c.custom && courses.some(o=>o.id===c.id)){
  const links=document.createElement('div')
  links.className='guideBar detailGuide'
  const a=document.createElement('a')
  a.href='/mini/guide/'+lang+'/workouts/'+c.id.toLowerCase()+'/'
  a.textContent=t('图文课程表')
  links.append(a)
  app.querySelector('.overviewActions')?.after(links)
 }
 window.scrollTo(0,0)
 refresh()
}
let leaveRhythm
function openRhythm(track){
 const url=new URL(location.href)
 url.searchParams.set('view','rhythm')
 url.searchParams.delete('move')
 url.searchParams.delete('part')
 url.searchParams.delete('level')
 url.searchParams.delete('compact')
 if(track==='flare-hard'){
  track='flare'
  url.searchParams.set('level','hard')
 }
 if(track!=='skyline')url.searchParams.set('track',track)
 else url.searchParams.delete('track')
 url.hash=''
 history.replaceState({offset:scrollY},'',location.href)
 history.pushState({rhythm:true},'',url)
 navigate()
}
function closeRhythm(){
 if(history.state?.rhythm)return history.back()
 const url=new URL(location.href)
 url.searchParams.set('view','themes')
 url.searchParams.delete('track')
 url.searchParams.delete('move')
 url.searchParams.delete('part')
 url.searchParams.delete('level')
 url.searchParams.delete('compact')
 history.replaceState(null,'',url)
 navigate()
}
function navigate(){
 leaveRhythm?.()
 leaveRhythm=null
 library=viewFromURL()
 const c=getCourse(new URLSearchParams(location.search).get('course'))
 if(session){clearDetail();return}
 if(pop.open)pop.close()
 if(!c&&new URLSearchParams(location.search).get('view')==='rhythm'){
  cancelAnimationFrame(raf)
  hush()
  window.scrollTo(0,0)
  leaveRhythm=enterLab(app,{icon,fmt,sound,trackId:new URLSearchParams(location.search).get('track'),get,put,accessory:bag.accessory(),recordActivity,exit:closeRhythm})
  return
 }
 if(c)openCourse(c,false)
 else{home();window.scrollTo(0,history.state?.offset||0)}
}
window.addEventListener('popstate',navigate)
function home(){
 // Direct visits to Beat and Themes need no spoken workout cues.
 if(sound&&library!=='themes')prime()
 clearDetail()
 refresh()
 cancelAnimationFrame(raf)
 app.innerHTML=`<header><div class="wrap between"><a class="brand" href="/mini/"><img src="/mini/mark.svg" alt=""><b>AniGym</b><em>${t('次元健身房')}</em></a><nav class="flex">${entry()}${bagButton()}${soundButton()}<button aria-label="${t('用户档案')}" title="${t('用户档案')}" data-op="profile">${icon('profile',22)}<span class="history-label">${t('用户档案')}</span></button><button aria-label="${t('设置')}" title="${t('设置')}" data-op="settings">${icon('settings',21)}</button><i class="divider"></i><a class="repoLink" href="https://github.com/alittlebitfun/AniGym" target="_blank" rel="noopener noreferrer" aria-label="${t('AniGym GitHub 开源仓库（新标签页打开）')}" title="${t('在 GitHub 查看 AniGym 源代码')}">GitHub ${icon('link',16)}</a><a href="/" aria-label="${t('打开 openGym')}" title="${t('打开 openGym')}">openGym ${icon('link',17)}</a></nav></div></header>
 <main class="wrap"><div class="guideBar quickTools"><button class="activityLink" data-op="activityTimer" aria-haspopup="dialog">${icon('clock',17)}<span></span></button><a class="blogLink" href="/mini/blog/${lang}/">${pick('健身博客','Blog','ブログ')}</a><a href="/mini/guide/${lang}/">${t('课程与动作指南')}</a></div><section class="hero"></section><div class="selector between"><div class="courseHeading flex"><div class="librarySwitch flex" role="group" aria-label="${t('选课方式')}"><button data-library="featured" aria-controls="courseGrid">${t('精选课程')}</button><button data-library="themes" aria-controls="courseGrid">${t('主题推荐')}</button><button data-library="custom" aria-controls="courseGrid">${t('自定义课程')}</button></div>${restButton()}</div><div class="tabs flex" role="group" aria-label="${t('课程分类')}">${['全部','进阶','器械','力量','有氧','放松','收藏'].map(k=>`<button data-filter="${k}">${t(k)}</button>`).join('')}</div></div><div class="grid" id="courseGrid"></div><footer><div class="learnMore"><strong>${product[lang].heading}</strong><p>${product[lang].summary}</p><p>${product[lang].tracker}</p><a href="/mini/guide/${lang}/#workouts">${t('{n} 节居家课程').replace('{n}',courses.length)}</a> · <a href="/mini/guide/${lang}/#moves">${t('100 个动作图解')}</a> · <a href="/mini/guide/${lang}/#faq">${t('角色与常见问题')}</a></div>${t('量力而行，出现疼痛或头晕请暂停练习。')}</footer></main>`
 $('.hero').insertAdjacentHTML('beforebegin',updateBanner(get)+modeGuide(icon))
 showTime(timerStatus());showHero();grid()
}
function grade(c){
 return '<span class="grade '+(c.level==='进阶'?'hard':c.level==='适中'?'medium':'easy')+'">'+icon('level',14)+t(c.level)+'</span>'
}
function themeCard(c){
 const label=courseTime(c)
 const related=c.related.map(id=>{
  const other=getCourse(id)
  return `<button class="relatedCourse" data-course="${id}" aria-label="${t('查看')} ${t(other.title)} · ${courseTime(other)} · ${t(other.level)} · ${t(other.gear)}"><b>${t(other.title)}<small>${t(other.level)} · ${t(other.gear)}</small></b><span>${courseTime(other)}</span>${icon('play',13)}</button>`
 }).join('')
 return `<article class="themeCard" id="theme-${c.id}" data-theme="${c.id}" aria-label="${courseTitle(c)}">
  <button class="themeMain" data-course="${c.id}" aria-describedby="theme-desc-${c.id}" aria-label="${t('查看')} ${courseTitle(c)} · ${label} · ${t(c.level)} · ${gearText(c.gear)}">
   <div class="cover">${thumb(c)}<span class="badge flex">${icon('clock',14)}${label}</span></div>
   <div class="themeCopy">
    <div class="between"><h3>${courseTitle(c)}</h3><span class="play">${icon('play',16)}</span></div>
    <p id="theme-desc-${c.id}">${t(c.desc)}${t(c.note)||''}</p><div class="facts flex">${grade(c)}${gearText(c.gear)}</div>${counters(c.id)}
   </div>
  </button>
  <details class="related" ${matchMedia('(min-width: 821px)').matches?' open':''}><summary>${t('相关课程')} · ${c.related.length} ${t('节')} <i></i></summary>${related}</details>
 </article>`
}
function grid(){
 const area=$('.grid')
 const byTheme=library==='themes'
 const custom=library==='custom'
 $('.selector .tabs').hidden=byTheme||custom
 area.classList.toggle('customGrid',custom)
 area.classList.remove('trayOpen')
 editor=null
 area.onclick=area.oninput=area.onchange=area.onkeydown=null
 document.querySelectorAll('[data-library]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.library===library)))
 area.classList.toggle('themeGrid',byTheme)
 if(custom){
  editor=composer(area,{modal,pop,toast,planned,fmt,openCourse,savedProgress,forget:()=>put('resume',null),updateHero:showHero})
  return
 }
 if(byTheme){
  const open=new Set([...area.querySelectorAll('details[open]')].map(d=>d.parentNode.dataset.theme))
  const refresh=!!area.querySelector('details')
  area.innerHTML=labCard(icon)+themes.map(themeCard).join('')
  updateLabStatus(area.querySelector('.labPair'),icon)
  if(refresh)area.querySelectorAll('details').forEach(d=>d.open=open.has(d.parentNode.dataset.theme))
  return
 }
 const visible=courses.filter((c,i)=>filter==='收藏'?liked(c.id):!c.related&&(filter==='全部'?i!==selected:filter==='器械'?/哑铃|弹力带/.test(c.gear):filter==='进阶'?c.level==='进阶':c.type===filter))
 $('.grid').innerHTML=visible.map(c=>`<button class="card" data-course="${c.id}" aria-label="${t('查看')} ${courseTitle(c)} · ${courseTime(c)} · ${t(c.level)}"><div class="cover">${thumb(c)}<span class="badge flex">${icon('clock',14)}${courseTime(c)}</span></div><div class="card-info between"><div><h3 class="${courseTitle(c).length>8?'long-title':''}">${courseTitle(c)}</h3><div class="facts flex">${grade(c)}${gearText(c.gear)}</div>${counters(c.id)}</div><span class="play">${icon('play',16)}</span></div></button>`).join('')
 if(!visible.length)area.innerHTML=`<p class="emptySaved">${t('还没有收藏的课程。打开课程概览，点爱心就能收藏。')}</p>`
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('on',b.dataset.filter===filter);b.setAttribute('aria-pressed',b.dataset.filter===filter)})
}
function showHero(){
 cancelAnimationFrame(raf)
 $('.modeGuide').hidden=library!=='featured'
 $('.hero').hidden=library==='custom'
 if(library==='custom'){$('.hero').replaceChildren();return}
 let c=courses[selected]
 const cached=savedProgress()
 const resume=cached&&Array.isArray(cached.done)&&Number.isFinite(cached.spent)&&Number.isInteger(cached.index)&&getCourse(cached.id)&&cached.index>=0&&cached.index<getCourse(cached.id).steps.length&&Number.isFinite(cached.left)&&Date.now()-cached.ts<86400000
 if(resume){c=getCourse(cached.id);if(!c.custom)selected=courses.indexOf(c)}
 $('.hero').innerHTML=`${horizon()}<svg class="star" aria-hidden="true" viewBox="-163 -253 326 318">${heroBody(0,bag.accessory())}</svg>
 ${c.custom?'':counters(c.id)}<div class="copy"><div class="eyebrow flex">${icon('sun',19)}${resume?t('上次未完成'):t('今日推荐')}</div><h1 data-local="${!!c.custom}" class="${courseTitle(c).length>6?'long':''}">${c.custom?escapeText(courseTitle(c)):courseTitle(c).replace(' · ','<i class="sep"> · </i><span>').replace(/(<span>.*)$/,'$1</span>')}<svg class="underline" viewBox="0 0 170 17" preserveAspectRatio="none" aria-hidden="true"><path d="M2 14Q73 -5 165 9" fill="none" stroke="#ff9660" stroke-width="6.5" stroke-linecap="round"/></svg></h1>
 <p class="desc">${c.custom?`${t('自定义课程')} · `+c.count+` ${t('组')}`:t(c.desc)}</p>
 <div class="meta flex"><span>${icon('clock',17)}${courseTime(c)}</span>${grade(c)}<span>${icon('mat',18)}${c.custom&&c.gear.length>9?t('多种器械'):gearText(c.gear)}</span></div>
 <div class="cta flex"><button class="primary" data-course="${c.id}" data-resume="${!!resume}">${icon('play',18)}${resume?t('继续跟练'):t('查看课程')}</button><button class="switcher" data-op="${resume?'abandon':'shuffle'}">${icon('shuffle',16)}${resume?t('结束本次'):t('换一节')}</button></div></div>`
 const star=$('.star')
 if(bag.sticker())$('.hero').insertAdjacentHTML('beforeend',`<button aria-label="${t('我的贴纸')}" class="stuck" data-op="bag"><svg viewBox="0 0 120 120">`+bag.sticker()+'</svg></button>')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 let last=0
 function bounce(ms){
  if(ms-last>95&&!pop.open&&!document.hidden&&star.getBoundingClientRect().bottom>0){star.innerHTML=heroBody(ms/1000,bag.accessory(),ms%16500>15600?'wink':'calm');last=ms}
  raf=requestAnimationFrame(bounce)
 }
 raf=requestAnimationFrame(bounce)
}
function modal(title,content,css=''){
 pop.className=css
 pop.innerHTML=`<div class="between"><h2>${title}</h2><button class="round" aria-label="${t('关闭')}" data-op="close">${icon('close')}</button></div>${content}`
 pop.showModal()
}
function log(){
 const entries=getLog()
 modal(t('训练记录'),`<p>${t('训练记录仅保存在当前浏览器。')}</p>`+ (entries.length?entries.slice(0,60).map(r=>`<div class="rec between"><div><strong>${recordTitle(r,getCourse)}</strong><br><small>${new Date(r.when).toLocaleString(locale,{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})} · ${r.complete?t('已完成'):t('部分完成')}</small></div><b>${fmt(r.seconds)}${r.stretchSeconds?`<br><small>${t('拉伸')} +`+fmt(r.stretchSeconds)+'</small>':''}</b></div>`).join(''):`<h3>${t('还没有训练记录')}</h3><p>${t('从首页选一节喜欢的课，跟着做就好。')}</p>`))
}
function audible(){if(sound)enableAudio()}
function ding(hz,span){if(sound)chime(hz,span)}
function speak(key,force=true,budget){if(sound)play(Array.isArray(key)?key:[key],force,budget)}
async function keepAwake(){
 if(lock&&!lock.released)return
 try{const l=await navigator.wakeLock.request('screen');if(!session||session.paused)l.release();else lock=l}catch{}
}
function release(){lock?.release().catch(()=>{});lock=null}
const idsFor=include=>movements.filter(include).map(m=>m.id)
const pairs=idsFor(m=>m.side==='set'),switchAtHalf=idsFor(m=>m.side==='half'),circles=idsFor(m=>m.reverse)
const groups={jaw:'下颌',back:'背部',core:'核心',legs:'下肢',shoulders:'肩部',neck:'肩颈',arms:'手臂',chest:'胸臂',glutes:'髋臀',calf:'小腿',thigh:'臀腿'}
const timeWord=n=>n%60===0?n/60+pick('分钟',' min','分'):n+pick('秒',' s','秒')
const side=s=>pairs.includes(s.id)?(s.n===1?t('第一侧'):t('换另一侧')):''
function speedPicker(){
 const label=pick('动作倍速','Demo speed','動作の速度')
 return `<label class="tempoPicker" title="${label}"><span>${pick('倍速','Speed','速度')}</span>
 <select data-speed aria-label="${label}"></select></label>`
}
function changeSpeed(speed,saved){
 const s=session
 if(!s||s.speed===speed)return
 const previewing=s.ready||s.step.rest
 const elapsed=previewing?s.artTime%s.preview.sec:s.len-s.left
 s.tempo=retimeTempo(s.tempo,elapsed,speed)
 s.speed=speed
 if(!previewing)s.counted=Math.max(s.counted,tempoProgress(s.tempo,elapsed).done)
 paint();persist()
 const hint=$('.tempoNote')
 hint.textContent=!saved?t('浏览器未能保存，仅本页有效'):!coach(s.preview.id).period?
  pick('保持时间不变，下一动作使用新倍速','New speed applies after this hold.','次の動作から速度が変わります。'):
  pick('示范次数按完整动作调整，计时不变','Reps adjust to fit the same time.','時間はそのままで回数を調整します。')
 clearTimeout(s.tempoHint)
 s.tempoHint=setTimeout(()=>hint.textContent='',2400)
}
function start(c,restore){
 if(session)return
 clearDetail()
 clearTimeout(msgTimer);$('#toast').textContent=''
 cancelAnimationFrame(raf)
 c=planned(c)
 const list=c.steps
 const saved=restore?savedProgress():null
 const resume=saved&&saved.id===c.id&&list[saved.index]&&saved.left>0
 const index=resume?saved.index:0
 session={c,list,index,speed:readSpeed(),resumeTempo:resume?saved.tempo:null,practiceKey:resume&&saved.practiceKey||nonce(),ready:true,paused:false,done:resume?saved.done||[]:[],spent:resume?saved.spent:0,firstLeft:resume?saved.left:null,prizes:resume&&Array.isArray(saved.prizes)?saved.prizes.filter(bag.item):[]}
 app.innerHTML=`<main class="trainer"><div class="top flex"><button data-op="exit" class="round" aria-label="${t('退出训练')}">${icon('close')}</button><strong>${escapeText(courseTitle(c))}</strong><span class="remain"></span>${c.stretch?'':restButton()}${soundButton()}</div><div class="bar"><i></i></div><div class="session"><div class="demonstration"><div class="stage">${surface()}<button class="focus" aria-pressed="false" data-op="focus"></button><svg id="motion" role="img"></svg><div class="repMeter"></div><div class="faceGuide" hidden></div><div class="drop" role="status" hidden></div></div>${toolbar()}</div>
 <div class="coach"><div class="phase"></div><h2></h2><div class="clock"></div><div class="targetText"></div><p class="tip"></p><div class="tempoNote" role="status"></div><div class="next"></div><div class="controls"><button class="round" data-op="prev" aria-label="${t('上一步')}">${icon('prev')}</button><button data-op="pause" class="primary"></button><button class="round" data-op="next" aria-label="${t('下一步')}">${icon('next')}</button></div></div></div></main>`
 window.scrollTo(0,0)
 $('.dimensionBar').insertAdjacentHTML('beforeend',speedPicker())
 bindSpeedPicker($('[data-speed]'),{value:session.speed,onChange:changeSpeed})
 // Keep the view choice within this workout, including pauses and set changes.
 session.visual=connect($('.stage'),paint,false,value=>{
  if(value&&get('highlight',null)===null){focus=true;updateCoach()}
 },toast)
 audible();keepAwake();enter(index,true)
 timer=setInterval(tick,100)
 raf=requestAnimationFrame(draw)
}
function enter(index,ready=false){
 const s=session
 // A zero-length rest is just an anchor for manual rest overrides.
 if(s.list[index]?.rest&&s.list[index].sec===0)index+=index<s.index?-1:1
 if(index>=s.list.length){finish();return}
 clearTimeout(s.tempoHint);$('.tempoNote').textContent=''
 s.index=index;s.ready=ready;s.step=s.list[index];s.len=ready?14:s.step.sec
 s.left=ready?s.len:Math.min(s.len,s.firstLeft||s.len)
 if(!ready)s.firstLeft=null
 s.last=performance.now();s.announced=0;s.artTime=0;s.lastPaint=0
 updateCoach()
 const w=s.step,v=s.preview
 s.tempo=!ready&&!w.rest&&s.resumeTempo?
  restoreTempo(s.resumeTempo,v.id,v.sec,s.speed,s.len-s.left):makeTempo(v.id,v.sec,s.speed)
 if(!ready)s.resumeTempo=null
 s.counted=ready||w.rest?0:tempoProgress(s.tempo,s.len-s.left).done
 if(sound){
  warm(v.id)
  const upcoming=s.list.slice(index+1).find(x=>!x.rest&&x.id!==v.id)
  if(upcoming)warm(upcoming.id)
 }
 if(!s.paused){
  const continuous=!ready&&!w.rest&&s.list[index-1]?.sec===0
  if(!continuous)ding(ready?580:w.rest?540:920,.14)
  if(ready||w.rest){
   const same=!ready&&w.id===v.id
   const lines=same?[pairs.includes(v.id)?'other':'again','warn'+v.id]:['next'+v.id]
   if(!ready&&!same&&s.left>=19)lines.unshift(s.index%4===1?'bravo':'rest')
   if(ready&&s.index)lines.unshift('join')
   const available=s.left-3.36
   while(lines.length>1&&lines.reduce((n,k)=>n+duration(k)+.09,0)>available){
    if(same)lines.pop();else lines.shift()
   }
   // A short break still leaves room for the countdown. Never cut a sentence in half.
   if(duration(lines[0])>available){
    const short=same&&pairs.includes(v.id)?'nextSide':'rest'
    if(duration(short)<=available)speak(short,true,available)
   }else speak(lines,true,available)
  }else{
   if(!continuous)speak(pairs.includes(v.id)&&v.n===2?'nextSide':s.index%4===0?'start':'go')
  }
 }
 clock();paint();persist()
}
// Side section, front teeth at right. The gap is exaggerated for clarity.
// Neither jaw repeatedly opens. The moving marker only identifies the cue.
const relaxed={'9201':'牙齿留缝','9202':'舌尖轻放','9203':'自然呼吸'}
function faceGuide(id){
 const el=$('.faceGuide')
 el.hidden=id!=='9201'&&id!=='9202'
 if(el.hidden)return
 const tongue=id==='9202'
 el.innerHTML=`<svg viewBox="0 0 112 72" aria-hidden="true">
 <path fill="#fbd1c7" d="M9 31Q32 2 76 12Q103 15 100 30V47Q89 68 43 64L9 53Z"/>
 <path fill="#954958" d="M9 36Q44 8 83 23V50Q53 62 9 49Z"/>
 <g fill="#fffefb" stroke="#976977" stroke-width="1.5">
  <path d="M81 20Q87 16 94 22L95 31Q93 35 83 33Z"/>
  <path d="M79 53L81 43Q84 40 93 43L91 54Q85 58 79 53Z"/>
 </g>
 <path fill="#fd9399" stroke="#bf5c6b" stroke-width="1.3" d="M9 46Q28 29 47 32${tongue?'Q61 31 70 22Q78 19 76 27Q72 45 54 50':'Q65 34 74 42Q77 48 57 51'}Q36 55 9 49Z"/>
 <path d="M22 41Q33 34 45 36" fill="none" stroke="#ffc6bc" stroke-width="3" stroke-linecap="round"/>
 <g transform="translate(${tongue?'73 21':'88 37.5'})" fill="#008c83"><circle r="8" opacity=".26"/><circle r="4" stroke="white" stroke-width="1.5"/></g>
 </svg><b>${tongue?t('轻触上腭'):t('上下牙分开')}</b>`
}
function updateCoach(){
 const s=session,w=s.step,preview=w.rest?s.list[s.index+1]:w
 const index=s.list.slice(0,s.index+1).filter(x=>!x.rest).length
 const status=s.ready?t('准备开始'):w.rest?t('放松呼吸'):s.c.stretch?t('拉伸中'):w.warmup?t('热身中'):phaseText(w.phase)||t('跟练中')
 const later=s.list.slice(s.index+1).find(x=>!x.rest)
 s.preview=preview
 faceGuide(preview.id)
 $('#motion').classList.toggle('closeup',preview.id==='5063'||!!relaxed[preview.id])
 $('.trainer').dataset.phase=w.rest?'rest':'work'
 $('.phase').textContent=(s.paused?t('已暂停'):status)+' · '+index+' / '+s.c.count+` ${t('组')}`
 $('.coach h2').textContent=w.rest&&!s.ready?t('休息一下'):t(w.name)
 const v=coach(preview.id)
 const target=$('.targetText')
 target.textContent=w.rest?`${t('下一组')} · `+t(preview.name)+'　':''
 target.insertAdjacentHTML('beforeend',levelBadge(preview.id))
 target.append(muscleText(v.muscle))
 const setup={
  seated:t('选一把稳固、无滚轮的椅子，前方留出伸腿的空间。'),
  lying:t('在平整的地面铺好垫子，仰卧屈膝。'),
  hike:t('找块平坦的空地，放下背包，先小步踏步。'),
  chin:t('练习头颈姿势，不能局部减脂。头晕或疼痛就停。'),
  jaw:t('疼痛、张口受限或下颌卡住，请停练并及时就医。'),
  yoga:t('铺好瑜伽垫，手腕或膝盖不适就暂停。'),
  posture:t('找一面稳固的墙，活动到舒服的幅度即可。'),
  desk:t('用稳固、没有滚轮的椅子，后半段会起身扶椅练习。'),
  chairbox:t('用稳固、无滚轮的椅子，双脚踩实，前方留出出拳和伸腿的空间。'),
  dumbbells:t('备好一对哑铃，第一轮用轻重量熟悉动作。'),
  band:t('找一面稳固的墙，检查轻阻力长弹力带有无裂口。'),
  combo:t('在墙边备好哑铃、长弹力带和垫子。每组留两次余力。'),
  interval:t('清空脚边和头顶空间。不方便跳就改做侧点开合，最后一轮慢下来。'),
  step:t('用能说完整句子的速度练，最后一轮逐渐放慢。'),
  lower:t('先小幅蹲起，站姿练完再上垫。'),
  A:t('在墙边铺好垫子，长毛巾放在垫子上。'),
  B:t('稳固的椅子靠墙放，旁边留出铺垫的空间。'),
  C:t('备好长毛巾和垫子。侧桥时先稳住肩膀，再抬髋。')
 }
 const caution=s.ready&&!s.index&&!s.c.stretch?(setup[s.c.id]||t('准备好')+(s.c.gear==='无器械'?t('活动空间'):gearText(s.c.gear)) +pick('。','. ','。')):v.caution
 $('.tip').textContent=(side(preview)?side(preview)+pick('。','. ','。'):'')+(lang==='zh'?(s.ready?caution+v.cue:v.cue+caution):((s.ready&&!s.index&&!s.c.stretch?caution+' ':'')+t(v.cue)))
 $('.next').textContent=w.rest?`${t('即将开始')}　`+t(preview.name)+' · '+timeWord(preview.sec):s.ready?(s.index?`${t('继续')}　`:`${t('第一步')}　`)+(w.rest?t('休息'):t(w.name))+' · '+timeWord(Math.ceil(s.firstLeft||w.sec)):later?`${t('接下来')}　`+(s.list[s.index+1].rest&&s.list[s.index+1].sec?`${t('休息')} `+s.list[s.index+1].sec+` ${t('秒')}　·　`:'')+t(later.name):t('最后一组，放松呼吸')
 if(!s.ready&&!w.rest&&later) $('.next').insertAdjacentHTML('beforeend',levelBadge(later.id))
 const [x,y,width,height]=bounds(preview.id).split(' ').map(Number)
 $('#motion').setAttribute('viewBox',[x,y-6,width,height+6].join(' '))
 $('#motion').setAttribute('aria-label',t(preview.name)+t('动画示范'))
 $('.focus').innerHTML=icon('target',16)+(t(groups[group(preview.id)])||t('全身'))+(focus?` · ${t('已高亮')}`:` · ${t('高亮')}`)
 $('.focus').setAttribute('aria-pressed',String(focus))
 $('.focus').setAttribute('aria-label',`${t('高亮发力部位')} `+t(groups[group(preview.id)]))
 $('[data-op=prev]').disabled=s.index===0
 $('[data-op=pause]').innerHTML=s.paused?icon('play')+t('继续'):icon('pause')+t('暂停')
}
// Expressions follow the session clock. They never imply the user was observed.
const stillFace=matchMedia('(prefers-reduced-motion: reduce)')
function expression(s){
 if(stillFace.matches||s.paused)return 'calm'
 const t=s.len-s.left
 if(s.ready)return t>1&&t<2.35?'wink':'calm'
 if(s.step.rest){
  if(t<2.2&&s.prizes.length&&!$('.drop').hidden)return 'wow'
  if(t<1.7)return s.step.sec>=30?'tired':'smile'
  if(s.left<2.4)return 'sly'
 }else if(s.c.type==='力量'||s.c.type==='有氧'){
  if(s.left<2.4)return 'effort'
  if(t>1&&t<3)return 'focus'
 }
 return 'calm'
}
function paint(){
 const s=session,v=s.preview,id=v.id,previewing=s.ready||s.step.rest
 // Interpolate frames between 100 ms clock ticks, especially at 2×.
 const partial=s.paused?0:Math.max(0,(performance.now()-s.last)/1000)
 const elapsed=previewing?s.artTime%v.sec:Math.min(s.len,s.len-s.left+partial)
 const m=tempoProgress(s.tempo,elapsed)
 const mirrored=pairs.includes(id)&&v.n%2===0||m.mirror
 if(!s.visual.frame(id,m.time,coach(id).period,mirrored,focus,t(v.name))){
  $('#motion').style.transform=mirrored?'scaleX(-1)':''
  $('#motion').innerHTML=frame(id,m.time,focus?group(id):'',bag.accessory(),expression(s))
 }
 const meter=$('.repMeter')
 const unit=coach(id).unit
 const n=unit==='呼吸'?t('次呼吸'):t(unit)
 const reps=Math.min(m.total,Math.max(m.done,s.counted||0))
 const breath=id==='4580'?(m.time%10<5?t('吸气 · 抬胸'):t('呼气 · 拱背')):''
 const chin=id==='5063'?(m.time%8<3?t('轻轻后移'):m.time%8<5?t('停留'):t('慢慢回位'))+' · '+reps+'/'+m.total:''
 const label=previewing?(s.ready?t('动作预览'):t('下组示范')):chin||t(relaxed[id])||breath|| (m.total?`${t('示范')}　`+reps+' / '+m.total+' '+n:t('静态保持'))
 if(meter.textContent!==label)meter.textContent=label
}
function draw(ms){
 if(!session)return
 if(!session.paused&&!document.hidden&&(!session.draw||ms-session.draw>=32)){
  session.draw=ms;session.artTime+=Math.min(.12,(ms-(session.lastPaint||ms))/1000);session.lastPaint=ms;paint()
 }
 raf=requestAnimationFrame(draw)
}
function clock(){
 const s=session,x=Math.ceil(s.left),r=s.list.slice(s.index+1).reduce((v,i)=>v+i.sec,0)+(s.ready?(s.firstLeft||s.step.sec):x)
 $('.clock').textContent=fmt(x)
 $('.remain').textContent=`${t('剩余')} `+fmt(Math.ceil(r))
 $('.bar i').style.width=(1-r/s.c.total)*100+'%'
}
function tick(){
 const s=session;if(!s||s.paused)return
 const now=performance.now(),dt=Math.max(0,Math.min(s.left,(now-s.last)/1000))
 s.last=now;s.left-=dt
 if(!s.ready)s.spent+=dt
 if(s.left<=.001){
  if(!s.ready&&!s.step.rest&&!s.done.includes(s.index)){
   if(!s.c.custom&&!s.c.stretch&&!s.done.length)practice(s.c.id,s.practiceKey)
   s.done.push(s.index)
   if(!s.c.stretch)claim(bag.completeGroup(s.step.id))
  }
  enter(s.ready?s.index:s.index+1);return
 }
 const sec=Math.ceil(s.left),id=s.step.id,info=coach(id)
 const motion=!s.ready&&!s.step.rest, elapsed=s.len-s.left
 const repeat=motion&&(info.unit==='次'||info.unit==='轮')
 const switched=switchAtHalf.includes(id)||circles.includes(id)
 if(motion&&switched&&elapsed>=s.len/2&&elapsed-dt<s.len/2)speak(circles.includes(id)?'turn':'side')
 if(repeat){
  // Speak near the end of each cycle, leaving the transition itself for the next cue.
  const lead=Math.min(.97,info.period*.45/s.speed)
  const phase=tempoProgress(s.tempo,Math.min(s.len,elapsed+lead))
  if(phase.done>s.counted){
   s.counted=phase.done
   const key='n_'+phase.done
   // The recorded packs count to 16. Keep a beat on faster or longer
   // sets instead of truncating a spoken number or restarting the count.
   if(phase.done<=16&&duration(key)<=lead)speak(key,false,lead)
   else ding(690,.06)
  }
 }
 if(s.announced===sec)return
 s.announced=sec;clock()
 if(sec<=3){
  if(!repeat&&(!motion||s.list[s.index+1]?.sec!==0))speak('down'+sec,true,.92)
 }else if(!s.ready){
  if(!motion){
   if(sec===10&&s.len>=27)speak('ten',false)
   if(sec===16&&s.len>=40&&s.prizes.length&&!s.hint){s.hint=true;speak('reward',false)}
  }else if(!repeat){
   if(sec===10&&s.len>=20)speak('ten',false)
   else if(sec%60===0&&sec<s.len-13)speak('min'+sec/60,false)
   else if(sec===Math.ceil(s.len/2))speak((relaxed[id]||info.unit==='呼吸')?'breath':'half',false)
   else if(sec===s.len-10&&s.len>=30)speak('warn'+id,false)
   else if(info.unit==='步'&&elapsed>18&&sec>16&&sec%60===30)speak(['step','free','yo'][Math.floor(sec/60)%3],false)
  }else if(sec===s.len-1&&info.period/s.speed>=6&&(!s.index||id==='5063')&&duration('warn'+id)<info.period/s.speed-2.3)speak('warn'+id,false)
 }
 if(sec%5===0)persist()
}
function persist(){
 const s=session;if(!s||s.c.stretch)return
 put('resume',{flow:3,tempo:s.ready?s.resumeTempo:s.step.rest?null:s.tempo,practiceKey:s.practiceKey,restLength:s.step.rest?s.step.sec:null,id:s.c.id,index:s.index,left:s.ready?s.firstLeft||s.step.sec:s.left,done:s.done,prizes:s.prizes,spent:s.spent,ts:Date.now()})
}
function pause(value){
 if(!session)return
 if(value&&!session.paused&&performance.now()-session.last<session.left*1000-1)tick()
 if(!session)return
 session.paused=value;session.lastPaint=0;session.last=performance.now()
 if(value){hush();release();persist();paint()}else{audible();keepAwake();if(session.left>duration('join')+3.4)speak('join')}
 updateCoach()
}
function end(){
 clearInterval(timer);cancelAnimationFrame(raf);release();hush();session.visual.close();session=null;put('resume',null)
}
function finish(){
 const {c,done,spent}=session,seconds=Math.floor(spent+.01),complete=done.length===c.count
 if(c.stretch){
  end()
  if(seconds&&resultRecord){
   const entries=getLog()
   const row=entries.find(r=>r.id===c.id&&r.when===resultRecord.when)
   if(row){row.stretchSeconds=seconds;put('history',entries)}
  }
  resultRecord=null
  home()
  if(complete){ding(960,.25);speak('end')}
  toast(complete?t('拉伸完成，辛苦啦！'):t('已结束拉伸'))
  return
 }
 if(complete)claim(bag.completeCourse(c.id))
 const prizes=session.prizes.map(bag.item).filter(Boolean)
 end()
 if(!seconds||!done.length&&seconds<5){home();toast(t('已退出，未记录训练。'));return}
 resultRecord={id:c.id,...(c.custom?{title:c.title,cooldown:c.cooldown}:{}),when:Date.now(),seconds,complete}
 const saved=put('history',[resultRecord,...getLog()])
 if(saved&&complete)recommend()
 const stretch=stretchFor(c.id,c.cooldown)
 const recovery=c.type==='有氧'||c.id==='combo'?t('先逐渐放慢节奏，等呼吸平稳再拉伸。'):''
 const title=complete?t('今天这节练完啦！'):t('本次训练结束')
 const trail=c.id==='hike'&&complete
 ding(960,.25);speak(trail?'end':'stretch')
 app.innerHTML=`<main class="result"><svg viewBox="-200 -265 400 530" aria-hidden="true">${heroBody(0,bag.accessory(),complete?'joy':'smile')}</svg><h2>${title}</h2><p class="detail">${escapeText(courseTitle(c))} · ${saved?t('已保存在本机'):t('当前浏览器未能保存记录')}</p><div class="stats"><span><b>${fmt(seconds)}</b>${t('用时（含休息）')}</span><span><b>${done.length} / ${c.count}</b>${t('完成组数')}</span></div>
 <section class="stretchOffer${trail?' trailOffer':''}" aria-labelledby="stretchAsk">
 ${trail?`<h3 id="stretchAsk">${pick('热身完成，准备出发','Ready for the trail','準備運動が終わりました')}</h3>
 <p>${pick('接下来单独记录徒步时长，不含热身。','Time your hike separately from the warm-up.','ハイキングの時間は準備運動と分けて記録できます。')}</p>
 <button class="primary" data-op="trailTimer">${icon('clock',18)}${pick('徒步计时','Time my hike','ハイキングを計測')}</button>
 <div><button class="soft" data-op="stretch">${t('开始拉伸')}</button><button class="soft" data-op="home">${pick('回首页','Home','ホームへ')}</button></div>`:`
 <h3 id="stretchAsk">${t('要不要再拉伸一下？')}</h3>
 <p>${t(stretch.title)} · ${stretch.total/60} ${t('分钟')} · ${t(stretch.gear)}</p>
 ${recovery?'<small>'+recovery+'</small>':''}
 <div><button class="primary" data-op="stretch">${t('开始拉伸')}</button><button class="soft" data-op="home">${t('跳过，回首页')}</button></div>`}
 </section>
 ${prizes.length?`<div class="won"><h3>${t('新礼物已放入道具箱')}</h3><div class="tiles">`+prizes.map(bag.card).join('')+'</div></div>':''}</main>`
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.look){inspect(b.dataset.look);return}
 if(b.dataset.equip){bag.equip(bag.item(b.dataset.equip));pop.close();home();toast(bag.worn(bag.item(b.dataset.equip))?(bag.item(b.dataset.equip).type==='发饰'?t('已经戴好啦'):t('已经贴好啦')):t('已取下'));return}
 if(b.hasAttribute('data-download')){bag.download(viewed).catch(()=>toast(t('保存失败，请稍后再试')));return}
 if(b.dataset.try){pop.close();b.dataset.course=b.dataset.try}
 if(b.dataset.like){favorite(b,toast);return}
 if(b.dataset.course){
  const c=getCourse(b.dataset.course)
  if(!c){home();toast(t('当前浏览器中找不到这节课'));return}
  if(b.dataset.resume==='true')start(c,true)
  else openCourse(c)
  return
 }
 if(b.dataset.begin){
  const c=getCourse(b.dataset.begin),saved=savedProgress()
  if(!c){home();toast(t('当前浏览器中找不到这节课'));return}
  const pending=saved&&getCourse(saved.id)&&Date.now()-saved.ts<86400000
  if(pending&&saved.id!==c.id){
   modal(t('换一节课？'),`<p>${t('开始新课程将替换上次未完成的进度。')}</p><button class="primary" data-op="replace" data-id="`+c.id+`">${t('开始新课程')}</button><button class="soft" data-op="close">${t('取消')}</button>`)
   return
  }
  start(c,!!pending);return
 }
 if(b.dataset.library){
  library=b.dataset.library
  const url=new URL(location.href)
  if(url.hash.startsWith('#theme-'))url.hash=''
  if(library!=='featured')url.searchParams.set('view',library)
  else url.searchParams.delete('view')
  history.replaceState(history.state,'',url)
  showHero();grid()
  if(library==='custom')window.scrollTo(0,0)
  return
 }
 if(b.dataset.filter){filter=b.dataset.filter;grid();return}
 switch(b.dataset.op){
 case 'courses':if(history.state?.overview)history.back();else{home();window.scrollTo(0,0)}break
 case 'updates':showUpdates(modal,pop,put);break
 case 'updateGo':
  readUpdate(put)
  if(pop.open)pop.close()
  if(b.dataset.target==='packs')import('./pack-picker.js').then(({showPacks})=>showPacks(modal,pop))
  else if(b.dataset.target==='beat-display'){showSettings();pop.querySelector('[data-beat-display]').focus()}
  else if(b.dataset.target==='backup')openBackup({modal,pop})
  else openRhythm(b.dataset.target)
  break
 case 'guideEasy':openCourse(getCourse('chair'));break
 case 'guideHard':openCourse(getCourse('interval'));break
 case 'beatShelf':
  $('[data-library=themes]').click()
  $('.labPair').scrollIntoView({block:'start'})
  $('.labPair button')?.focus({preventScroll:true})
  break
 case 'rhythm':openRhythm(b.dataset.track);break
 case 'activityTimer':openActivityTimer({modal,pop});break
 case 'trailTimer':
  hush();resultRecord=null;home();window.scrollTo(0,0)
  openActivityTimer({modal,pop,defaultTitle:pick('徒步','Hiking','ハイキング')})
  break
 case 'restSettings':restSettings();break
 case 'settings':showSettings();break
 case 'backup':pop.close();openBackup({modal,pop});break
 case 'profile':pop.close();showProfile({modal,pop,getLog,getCourse,fmt,get,put,toast});break
 case 'gear':pop.close();showGear(modal,pop,bag.accessory(),saved=>{home();toast(saved?t('搭配已保存'):t('已换装，当前浏览器无法保存'))});break
 case 'bag':showBag();break
 case 'sound': sound=!sound;put('voice',sound);b.outerHTML=soundButton();if(sound){audible();ding();speak('voice')}else hush();toast(sound?t('已开启语音提示'):t('已静音'));break
 case 'replace':pop.close();start(getCourse(b.dataset.id),false);break
 case 'log':pop.close();log();break
 case 'close':pop.close();break
 case 'shuffle':selected=(selected+1)%(courses.length-themes.length);showHero();grid();break
 case 'abandon':modal(t('结束上次训练？'),`<p>${t('将清除上次的暂停进度，已保存的记录不受影响。')}</p><button class="primary" data-op="forget">${t('结束训练')}</button><button class="soft" data-op="close">${t('取消')}</button>`);break
 case 'forget':put('resume',null);recommend();pop.close();showHero();grid();break
 case 'exit':
  pause(true)
  if(session.c.stretch){
   modal(t('结束拉伸？'),`<p>${t('主课成绩不受影响。')}</p><button class="primary" data-op="continue">${t('继续拉伸')}</button><button class="soft" data-op="stop">${t('结束拉伸')}</button>`)
   break
  }
  modal(t('暂停一下？'),`<p>${t('回到首页可以稍后继续，结束训练会记录已经练习的时间。')}</p><button class="primary" data-op="continue">${t('继续训练')}</button><button class="soft" data-op="later">${t('回首页，稍后继续')}</button><button class="soft" data-op="stop">${t('结束训练')}</button>`);break
 case 'continue':pop.close();pause(false);break
 case 'later':pop.close();persist();clearInterval(timer);cancelAnimationFrame(raf);session.visual.close();session=null;home();break
 case 'stop':pop.close();finish();break
 case 'stretch':if(resultRecord&&!session){hush();start(stretchFor(resultRecord.id,resultRecord.cooldown),false)}break
 case 'home':hush();resultRecord=null;home();break
 case 'focus':focus=!focus;put('highlight',focus);updateCoach();paint();break
 case 'pause':pause(!session.paused);break
 case 'prev':case 'next':session.firstLeft=null;session.resumeTempo=null;hush();enter(Math.max(0,session.index+(b.dataset.op==='prev'?-1:session.ready?0:1)));break
 }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session&&!session.paused)pause(true)})
window.addEventListener('pagehide',()=>{if(session)pause(true)})
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&session&&!pop.open&&e.target===document.body){e.preventDefault();pause(!session.paused)}})
initActivityTimer({onFinish:recordActivity,notify:toast,onChange:showTime,audible,ding})
navigate()
notifyRestored(toast)
const launchURL=new URL(location.href)
if(!detail&&launchURL.searchParams.get('view')==='timer'){
 launchURL.searchParams.delete('view')
 history.replaceState(history.state,'',launchURL)
 openActivityTimer({modal,pop})
}

if(pageURLForSettings()){
 showSettings()
}
function pageURLForSettings(){
 const url=new URL(location.href)
 if(!url.searchParams.has('settings')||detail)return false
 url.searchParams.delete('settings')
 history.replaceState(history.state,'',url)
 return true
}
