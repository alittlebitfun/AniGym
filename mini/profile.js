import {t,pick,locale} from './i18n.js'
import {recordTitle} from './custom.js'
// Calendar keys are local civil dates. UTC conversion can move evening
// workouts across a day boundary when the user selects a date.
const two=n=>String(n).padStart(2,'0')
export const dayKey=d=>[d.getFullYear(),two(d.getMonth()+1),two(d.getDate())].join('-')
const parse=k=>new Date(k+'T12:00:00')
const md=d=>d.toLocaleDateString(locale,{month:'short',day:'numeric'})
const key='profile-v1'
function chart(entries){
 if(entries.length<2)return ''
 const data=entries.slice(-30).reverse()
 const time=data.map(([d])=>Date.parse(d)),weight=data.map(([,v])=>v)
 const span=time.at(-1)-time[0],lo=Math.min(...weight),hi=Math.max(...weight)
 const points=weight.map((w,i)=>[6+286*(time[i]-time[0])/span,hi===lo?30:53-44*(w-lo)/(hi-lo)])
 const change=+(weight.at(-1)-weight[0]).toFixed(2)
 return `<div class="trend"><div class="between"><span>${t('最近')} ${data.length} ${t('次记录')}</span><strong>${change>0?'+':''}${change} kg</strong></div><svg viewBox="0 0 298 64" role="img" aria-label="${t('体重走势，最低')} ${lo} ${t('千克，最高')} ${hi} ${t('千克')}"><defs><linearGradient id="tealWash" x2="0" y2="1"><stop stop-color="#2aa796" stop-opacity=".23"/><stop offset="1" stop-color="#2aa796" stop-opacity="0"/></linearGradient></defs>
 <path d="M6 9H292 M6 31H292 M6 53H292" stroke="#cce1dc" stroke-dasharray="3 4"/>
 <path d="M${points.join('L')}V64H6Z" fill="url(#tealWash)"/>
 <polyline fill="none" stroke="#148977" stroke-linejoin="round" stroke-width="2" points="${points.join(' ')}"/>
 ${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="white" stroke="#148977" stroke-width="1.6"/>`).join('')}</svg>
 <div class="between"><small>${data[0][0]}</small><small>${data.at(-1)[0]}</small></div></div>`
}
export function showProfile({modal,pop,getLog,getCourse,fmt,get,put,toast}){
 const today=dayKey(new Date())
 let selected=today, tab='calendar',remove='',editing=false
 const logs=getLog(),byDay=new Map()
 for(const item of logs){
  const date=dayKey(new Date(item.when))
  if(!byDay.has(date))byDay.set(date,[])
  byDay.get(date).push(item)
 }
 const read=()=>{
  const stored=get(key,{})
  const nickname=typeof stored.name==='string'?stored.name.slice(0,24):''
  const weights=Object.fromEntries(Object.entries(stored.weights||{}).filter(([d,w])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&dayKey(parse(d))===d&&Number.isFinite(w)&&w>0&&w<1000))
  return {name:nickname,weights}
 }
 const save=data=>{
  if(put(key,data))return true
  el.querySelector('[role=status]').textContent=t('保存失败，请检查浏览器存储权限或剩余空间。')
  return false
 }
 modal(t('用户档案'),'<section class="diary"></section>','profile')
 const el=pop.querySelector('.diary')
 const dateLabel=d=>d===today?t('今天'):md(parse(d))
 function calendar(weights){
  const day=parse(selected),mo=day.getMonth(),yr=day.getFullYear()
  const month=selected.slice(0,7),monthDays=[...byDay.keys()].filter(k=>k.startsWith(month))
  const rows=monthDays.flatMap(k=>byDay.get(k))
  const seconds=rows.reduce((n,r)=>n+r.seconds+(r.stretchSeconds||0),0)
  const dates=Array.from({length:new Date(yr,mo+1,0).getDate()},(_,i)=>{
   const k=month+'-'+two(i+1),items=byDay.get(k)||[],done=items.some(r=>r.complete)
   return `<button data-date="${k}" aria-label="${k}${items.length?`${t('，运动')} `+items.length+` ${t('次')}`:''}${weights[k]?t('，有体重记录'):''}" aria-pressed="${selected===k}" class="${done?'done':items.length?'partial':''} ${k===today?'today':''}" ${k>today?'disabled':''}>${i+1}${weights[k]?'<i></i>':''}</button>`
  }).join('')
  const first=(new Date(yr,mo,1).getDay()+6)%7
  return `<div class="month between"><button data-shift="-1" aria-label="${t('上个月')}">‹</button><b>${day.toLocaleDateString(locale,{month:'long',year:'numeric'})}</b><button data-shift="1" aria-label="${t('下个月')}" ${month>=today.slice(0,7)?'disabled':''}>›</button><button data-today>${t('今天')}</button></div>
   <div class="monthStats"><span><b>${rows.length?monthDays.length:0}</b> ${t('天运动')}</span><span><b>${rows.filter(r=>r.complete).length}</b> ${rows.some(r=>r.id==='activity-timer')?pick('次完成','completed','回完了'):t('节完成')}</span><span><b>${seconds&&seconds<60?'&lt;1':Math.floor(seconds/60)}</b> ${t('分钟')}</span></div>
   <div class="days">${weekdays().map(k=>'<span>'+k+'</span>').join('')}${'<span></span>'.repeat(first)}${dates}</div>
   <div class="legend"><span>${t('已完成')}</span><span>${t('部分完成')}</span><span>${t('体重记录')}</span></div>
   <div class="dayHead between"><strong>${dateLabel(selected)}</strong><button data-tab="weight">${weights[selected]?weights[selected]+' kg':t('＋ 记体重')}</button></div>
   ${(byDay.get(selected)||[]).map(r=>`<div class="event between"><div><b>${recordTitle(r,getCourse)}</b><small>${new Date(r.when).toLocaleTimeString(locale,{hour:'2-digit',minute:'2-digit'})} · ${r.complete?t('已完成'):t('部分完成')}${r.stretchSeconds?` · ${t('拉伸')} `+fmt(r.stretchSeconds):''}</small></div><b>${fmt(r.seconds+(r.stretchSeconds||0))}</b></div>`).join('')||`<div class="noLogs">${t('这一天还没有训练记录')}</div>`}
   <button data-op="log" class="moreLog">${t('查看训练记录')} ›</button>`
 }
 function weightView(weights){
  const entries=Object.entries(weights).sort(([a],[b])=>b.localeCompare(a))
  const recent=entries[0]
  return `<div class="weightTitle between"><strong>${t('最近体重')}</strong><b>${recent?recent[1]+' kg':t('暂无记录')}</b></div>
  ${chart(entries)}
  <form data-weight><label>${t('日期')}<input name="day" aria-label="${t('记录日期')}" type="date" min="1900-01-01" max="${today}" value="${selected}" required></label>
  <label>${t('体重')} (kg)<input name="kg" type="number" min="0.01" max="999.99" step="0.01" inputmode="decimal" placeholder="${t('千克')}" required value="${weights[selected]??''}"></label>
  <button class="primary">${weights[selected]?t('更新'):t('保存')}</button></form>
  <small>${t('每天一条，选择已有日期可以修改。')}</small>
  ${entries.map(([d,w])=>`<div class="event between"><b>${d}</b><b>${w} kg</b>${d===remove?`<button data-cancel>${t('取消')}</button><button data-confirm="${d}">${t('确认删除')}</button>`:`<button data-edit="${d}">${t('修改')}</button><button data-remove="${d}">${t('删除')}</button>`}</div>`).join('')}`
 }
 function render(){
  const {name,weights}=read()
  el.innerHTML=`<div class="identity">${editing?`<form data-name><input aria-label="${t('昵称')}" name="nickname" placeholder="${t('输入昵称')}" maxlength="24"><button>${t('保存')}</button></form>`:`<b></b><button data-rename>${t('修改昵称')}</button>`}</div>
   <div class="diaryTabs"><button data-tab="calendar" aria-pressed="${tab==='calendar'}">${t('运动日历')}</button><button data-tab="weight" aria-pressed="${tab==='weight'}">${t('体重记录')}</button></div>
   <div role="status"></div>${tab==='calendar'?calendar(weights):weightView(weights)}
   <footer>${t('仅保存在当前浏览器。共用设备可见，清除网站数据后会丢失。')}</footer>`
  if(editing){
   const input=el.querySelector('[name=nickname]')
   input.value=name;input.focus()
  }else el.querySelector('.identity b').textContent=name||t('我的运动档案')
 }
 el.onclick=e=>{
  const b=e.target.closest('button')
  if(!b||b.closest('form')||b.dataset.op)return
  const a=b.dataset
  remove=''
  if(a.tab)tab=a.tab
  if(a.date)selected=a.date
  if('today'in a)selected=today
  if(a.shift){
   const d=parse(selected)
   d.setDate(1);d.setMonth(d.getMonth()+Number(a.shift))
   selected=dayKey(d)
  }
  if(a.edit)selected=a.edit
  if(a.remove)remove=a.remove
  if(a.confirm){
   const data=read()
   delete data.weights[a.confirm]
   if(!save(data))return
  }
  editing='rename'in a
  render()
  if(a.edit)el.querySelector('[name=kg]').focus()
  if(a.tab)pop.scrollTop=0
 }
 el.onchange=e=>{
  if(e.target.name!=='day'||!e.target.validity.valid)return
  selected=e.target.value
  const w=read().weights[selected],form=e.target.form
  form.elements.kg.value=w??''
  form.querySelector('button').textContent=w?t('更新'):t('保存')
 }
 el.onsubmit=e=>{
  e.preventDefault()
  const form=e.target,data=read()
  if(form.hasAttribute('data-name'))data.name=form.elements.nickname.value.trim()
  else{
   selected=form.elements.day.value
   const kg=form.elements.kg.valueAsNumber
   if(!form.checkValidity()||selected>today||!Number.isFinite(kg))return
   data.weights[selected]=kg
  }
  if(!save(data))return
  remove='';editing=false;render()
  el.querySelector('[role=status]').textContent=t('已保存到本机')
 }
 render()
 pop.scrollTop=0
}

function weekdays(){return pick([...'一二三四五六日'],['Mo','Tu','We','Th','Fr','Sa','Su'],[...'月火水木金土日'])}
