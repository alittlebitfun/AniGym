import {t,pick,locale,courseTitle,gearText,muscleText} from './i18n.js'
import {levelBadge} from './difficulty.js'
import {muscles} from './muscles.js'
import {thumb} from './art.js'
import {reviews} from './reviews.js'
import {coach} from './coaching.js'
const endpoint='/mini/api/courses'
const storage=id=>'ogMini.favorite.'+id
const read=k=>{try{return localStorage.getItem(k)}catch{return null}}
const write=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k);return true}catch{return false}}
export const liked=id=>!!read(storage(id))
export const nonce=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
const heart='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true"><path d="M12 21C7 17 2 13 2 7.8A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 2.8C22 13 17 17 12 21Z"/></svg>'
const pulse='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="M2 12h5l3-8 4 15 3-7h5"/></svg>'
let totals={},version=0,rendered=0
const format=n=>Number.isSafeInteger(n)?n.toLocaleString(locale):'—'
function values(id){
 const [p,f]=totals[id]||[]
 return `<span>${pulse}${format(p)} ${t('次练习')}</span><span class="${liked(id)?'hearted':''}">${heart}${format(f)} ${pick('收藏','saves','お気に入り')}</span>`
}
export const counters=id=>`<span class="courseCounts" title="${t('每次跟练完成一组后计入练习，收藏显示当前总数')}" data-counts="${id}">${values(id)}</span>`
function repaint(){
 document.querySelectorAll('[data-counts]').forEach(el=>el.innerHTML=values(el.dataset.counts))
 const b=document.querySelector('[data-like]')
 if(b){
  const saved=liked(b.dataset.like)
  b.setAttribute('aria-pressed',saved)
  b.innerHTML=heart+(saved?t('已收藏'):pick('收藏','Save','お気に入り'))
 }
}
async function sync(event){
 const ticket=++version
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),6500)
 try{
  const r=await fetch(endpoint,{signal:ctrl.signal,credentials:'omit',cache:'no-store',...(event?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(event),keepalive:true}:{})})
  if(!r.ok)throw Error('status '+r.status)
  const data=await r.json()
  if(ticket>rendered){rendered=ticket;totals=data;repaint()}
 }finally{clearTimeout(timeout)}
}
export function refresh(){sync().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.querySelector('[data-counts]'))refresh()})
window.addEventListener('storage',e=>{if(e.key?.startsWith('ogMini.favorite.')){repaint();refresh()}})
export async function favorite(b,toast){
 const course=b.dataset.like,k=storage(course),old=read(k),key=old||read(k+'.token')||nonce()
 if(!write(k+'.token',key))return toast(t('请允许浏览器保存收藏'))
 b.disabled=true
 try{
  await sync({course,key,action:old?'unfavorite':'favorite'})
  if(!write(k,old?null:key))return toast(t('本机保存失败，请检查浏览器存储'))
  write(k+'.token',null)
  repaint();toast(old?t('已取消收藏'):t('已收藏，可在首页「收藏」中查看'))
 }catch{toast(t('收藏未同步，请检查网络后重试'))}
 finally{b.disabled=false}
}
const retrying=new Set()
export async function practice(course,key){
 if(retrying.has(key))return
 retrying.add(key)
 const k='ogMini.pending.'+key
 if(!read(k))write(k,JSON.stringify({course,time:Date.now()}))
 try{await sync({course,key,action:'practice'});write(k,null)}
 catch{}finally{retrying.delete(key)}
}
function retry(){
 try{
  for(const k of Object.keys(localStorage).filter(k=>k.startsWith('ogMini.pending.'))){
   const p=JSON.parse(read(k))
   if(p?.time>Date.now()-86400000)practice(p.course,k.slice('ogMini.pending.'.length))
   else write(k,null)
  }
 }catch{}
}
window.addEventListener('online',()=>{retry();refresh()})
retry()
const escape=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))
function curated(id){
 const rows=reviews[id]||[]
 return rows.length?rows.map(({author,text})=>`<article class="quote"><b>${escape(author)}</b><p>${escape(text)}</p></article>`).join(''):`<div class="noReviews"><svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-6 4zM7 9h10M7 13h6"/></svg>${t('本节课暂无精选评论')}</div>`
}
export function overview(c,{grade,icon,courseTime,fmt,resume,restButton}){
 const work=c.steps.filter(s=>!s.rest)
 const active=work.reduce((sum,s)=>sum+s.sec,0)
 let number=0
 const program=c.steps.map((s,i)=>{
  if(s.rest)return ''
  const next=c.steps[i+1]
  const gap=!next?'':next.rest&&next.sec?t('休息')+' '+next.sec+pick(' 秒',' s','秒'):pick('连续','No rest','休憩なし')
  return `<li><small>${String(++number).padStart(2,'0')}</small><div class="moveInfo">${t(s.name)}${s.sets>1?' · '+pick('第 ','Set ','')+s.n+pick(' 组','','セット'):''}<p>${muscleText(coach(s.id).muscle)}</p></div>${levelBadge(s.id)}<time>${fmt(s.sec)}${gap?`<span>${gap}</span>`:''}</time></li>`
 }).join('')
 const saved=liked(c.id)
 return `<main class="overview">
 <div class="overviewHead"><button data-op="courses"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>${t('返回选课')}</button>${restButton()}</div>
 <section class="courseIntro"><div class="cover">${thumb(c)}</div><div class="introCopy">
 <div class="overviewLabel facts">${grade(c)} ${t(c.type)} · ${gearText(c.gear)}</div>
 <h1>${escape(courseTitle(c))}</h1><p>${c.custom?c.desc:t(c.desc)}</p>${c.custom?`<p class="localOnly">${t('仅保存在当前浏览器')}</p>`:counters(c.id)}
 <div class="overviewActions">${c.custom?'':`<button data-like="${c.id}" aria-pressed="${saved}">${heart}${saved?t('已收藏'):pick('收藏','Save','お気に入り')}</button>`}<button class="primary" data-begin="${c.id}">${icon('play',17)}${resume?t('继续跟练'):t('开始跟练')}</button></div></div></section>
 <div class="overviewGrid"><section><h2>${t('训练部位')}</h2>${muscles(c)}</section>
 <section class="schedule"><h2>${t('课程安排')}</h2><div class="duration">${icon('clock',22)}${courseTime(c)}</div>
 <div class="times"><span>${t('动作')} <b>${fmt(active)}</b></span><span>${t('休息')} <b>${fmt(c.total-active)}</b></span></div>
 <div class="durationBar"><i style="width:${100*active/c.total}%"></i></div>
 <details><summary>${t('动作清单')} · ${work.length} ${t('组')}</summary><p class="levelHint">${t('动作难度按示范时的协调、支撑和负重要求划分，实际感受会随重量和节奏变化。')}</p><ol>${program}</ol></details>
 ${c.note?`<p class="courseNote">${t('备注')} · ${t(c.note)}</p>`:''}</section></div>
 ${c.custom?'':`<section class="reviews"><h2>${t('精选评论')}</h2>${curated(c.id)}</section>`}
 </main>`
}
