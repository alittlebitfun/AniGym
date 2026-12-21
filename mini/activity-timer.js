import {pick,t} from './i18n.js'
import {nonce} from './overview.js'

// Independent of the course clock. Store only transitions, never per-second writes.
// Reconstruct elapsed time from the wall clock after sleep, reload or a hidden tab.
const storage='ogMini.activityTimer.v1'
const hooks={}
let activity=null,panel,timeout,initialized=false,localOnly=false
const heading=()=>pick('运动计时','Activity timer','運動タイマー')
const free=()=>pick('自由运动','Open workout','自由運動')
const clock=sec=>[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(n=>String(n).padStart(2,'0')).join(':')
const running=a=>a?.start!=null
const elapsed=(a,now)=>a.elapsed+(running(a)?Math.max(0,now-a.start):0)
export function validTimer(a){
 return a&&typeof a.key==='string'&&/^[0-9a-f]{32}$/.test(a.key)&&typeof a.title==='string'&&a.title.length<=32&&
    Number.isSafeInteger(a.goal)&&a.goal>=0&&a.goal<360000000&&a.goal%60000===0&&
    Number.isSafeInteger(a.elapsed)&&a.elapsed>=0&&(a.start===null||Number.isSafeInteger(a.start)&&a.start>0)&&
    (a.finished===undefined||a.start===null&&Number.isSafeInteger(a.finished)&&a.finished>0)
}
function read(){
 if(localOnly)return activity
 try{
  const a=JSON.parse(localStorage.getItem(storage))
  if(validTimer(a))return a
 }catch{}
 return null
}
function save(next){
 activity=next
 try{
  if(next)localStorage.setItem(storage,JSON.stringify(next))
  else localStorage.removeItem(storage)
  localOnly=false
 }catch{localOnly=true}
 update()
}

export function timerStatus(now=Date.now()){
 const a=activity
 if(!a)return {state:'idle',time:clock(0),label:heading()}
 const state=a.finished?'done':running(a)?'running':'paused'
 const ms=elapsed(a,now)
 const time=clock(a.goal&&!a.finished?Math.max(0,Math.ceil((a.goal-ms)/1000)):Math.floor(ms/1000))
 const label=a.finished?pick('计时结束','Timer ended','計測終了'):running(a)?time:t('已暂停')+' '+time
 return {state,time,label}
}
function finish(now){
 const a=activity
 const ms=elapsed(a,now)
 const timedOut=a.goal>0&&ms>=a.goal
 // A suspended tab can wake hours later. Attribute this to the actual finish time.
 const when=timedOut?now-(ms-a.goal):now
 const seconds=Math.floor((timedOut?a.goal:ms)/1000)
 const complete=timedOut||!a.goal
 const saved=seconds>0&&hooks.onFinish?.({id:'activity-timer',key:a.key,title:a.title||free(),when,seconds,complete})===true
 save({...a,elapsed:seconds*1000,start:null,finished:when,saved})
 if(timedOut)hooks.ding?.(880,.32)
 if(!panel?.isConnected||!panel.closest('dialog')?.open)hooks.notify?.(resultText())
}
function resultText(){
 if(!activity.elapsed)return pick('不足 1 秒，未记录','Under a second. No entry saved.','1秒未満のため記録されませんでした')
 if(!activity.saved)return pick('计时结束，记录未能保存到此浏览器','Timer ended. This browser could not save your workout.','計測終了。ブラウザに記録を保存できませんでした')
 return pick('计时结束，已记入运动日历','Timer ended. Saved to your calendar.','計測終了。運動カレンダーに記録しました')
}
function update(){
 clearTimeout(timeout)
 const now=Date.now()
 if(running(activity)){
  const ms=elapsed(activity,now)
  if(activity.goal&&ms>=activity.goal){
   // Another tab may have already recorded or reset this timer.
   const latest=read()
   if(latest?.key!==activity.key||latest?.start!==activity.start||latest?.elapsed!==activity.elapsed){
    activity=latest
    return update()
   }
   return finish(now)
  }
  timeout=setTimeout(update,1000-ms%1000)
 }
 const status=timerStatus(now)
 panel?.refresh(status,now)
 hooks.onChange?.(status)
}
function restore(){
 activity=read()
 update()
}
export function initActivityTimer(options){
 Object.assign(hooks,options)
 if(initialized)return
 initialized=true
 window.addEventListener('storage',e=>{if(!e.key||e.key===storage)restore()})
 window.addEventListener('pageshow',restore)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)restore()})
 restore()
}

function setup(el,title,goal){
 const presets=[30,60,90,120]
 const value=goal===0?60:goal/60000
 el.innerHTML=`<form class="atSetup">
  <div class="atModes">
   <button type="button" data-mode="countdown">${pick('倒计时','Countdown','カウントダウン')}</button>
   <button type="button" data-mode="stopwatch">${pick('正计时','Stopwatch','ストップウォッチ')}</button>
  </div>
  <label class="atName">${pick('运动名称（选填）','Activity (optional)','運動名（任意）')}
   <input type="text" name="title" maxlength="32" placeholder="${pick('徒步、骑行、慢跑…','Hiking, cycling, jogging…','ハイキング、サイクリングなど')}">
  </label>
  <div class="atGoal">
   <div class="atPresets">${presets.map(n=>`<button type="button" data-minutes="${n}">${n}${pick(' 分',' min','分')}</button>`).join('')}</div>
   <div class="atFields">
    <label><input name="hours" type="number" inputmode="numeric" required min="0" max="99" value="${Math.floor(value/60)}">${pick('小时','hr','時間')}</label>
    <label><input name="minutes" type="number" inputmode="numeric" required min="0" max="59" value="${value%60}">${pick('分钟','min','分')}</label>
   </div>
   <p role="alert" hidden>${pick('请输入 1 分钟到 99 小时 59 分钟之间的整分钟数。','Use whole minutes from 1 min to 99 hr 59 min.','1分から99時間59分まで、1分単位で入力してください。')}</p>
  </div>
  <p class="atHint"></p>
  <button type="submit" class="primary">${pick('开始计时','Start timer','計測開始')}</button>
 </form>`
 const form=el.querySelector('form'),fields=form.elements
 fields.title.value=title
 const hours=fields.hours,minutes=fields.minutes
 const total=()=>hours.valueAsNumber*60+minutes.valueAsNumber
 let countdown=goal>0
 function validate(){
  const bad=countdown&&(!hours.validity.valid||!minutes.validity.valid||!Number.isInteger(total())||total()<1)
  form.querySelector('[type=submit]').disabled=bad
  form.querySelector('[role=alert]').hidden=!bad
  for(const b of form.querySelectorAll('[data-minutes]'))b.setAttribute('aria-pressed',!bad&&Number(b.dataset.minutes)===total())
  return !bad
 }
 function mode(){
  for(const b of form.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',(b.dataset.mode==='countdown')===countdown)
  form.querySelector('.atGoal').hidden=!countdown
  hours.disabled=minutes.disabled=!countdown
  form.querySelector('.atHint').textContent=countdown?
   pick('到点自动记录，后台提醒可能延迟。','Stops and logs automatically. Alerts may be delayed in the background.','時間になると自動で終了し記録します。バックグラウンドでは通知が遅れる場合があります。'):
   pick('从零开始，结束时记录运动时长。暂停时间不计入。','Count up from zero. Finish to log your time, excluding pauses.','ゼロから計測し、終了時に一時停止の時間を除いて記録します。')
  validate()
 }
 form.oninput=validate
 form.onclick=e=>{
  const b=e.target.closest('button')
  if(b?.dataset.mode){countdown=b.dataset.mode==='countdown';mode()}
  if(b?.dataset.minutes){
   const n=Number(b.dataset.minutes)
   hours.value=Math.floor(n/60)
   minutes.value=n%60
   validate()
  }
 }
 form.onsubmit=e=>{
  e.preventDefault()
  if(activity||!validate())return
  if(read())return restore()
  if(countdown)hooks.audible?.()
  save({key:nonce(),title:fields.title.value.trim().slice(0,32),goal:countdown?total()*60000:0,elapsed:0,start:Date.now()})
 }
 mode()
}

export function openActivityTimer({modal,pop,defaultTitle='',...options}){
 initActivityTimer(options)
 if(defaultTitle&&activity?.finished&&activity.saved)save(null)
 modal(heading(),'<section class="atView"></section>','activityTimer')
 const el=panel=pop.querySelector('.atView')
 let title=defaultTitle,goal=3600000,screen=''
 function render(state){
  screen=state
  pop.scrollTop=0
  if(state==='idle')return setup(el,title,goal)
  const a=activity,done=state==='done'
  title=a.title
  goal=a.goal
  let badge=goal?pick('剩余时间','Time left','残り時間'):pick('运动时长','Elapsed','経過時間')
  let hint=pick('收起后继续计时，刷新可恢复进度。','Timing continues when minimized or reloaded.','画面を閉じても計測は続き、再読み込みで復元できます。')
  if(state==='paused'){
   badge=t('已暂停')
   hint=pick('已暂停，收起后仍会保留进度。','Paused. Your progress is saved.','一時停止中です。画面を閉じても記録は残ります。')
  }
  if(localOnly)hint=pick('浏览器无法保存进度，请保持页面打开。','Keep this page open. This browser cannot save progress.','進捗を保存できません。このページを開いたままにしてください。')
  if(done){
   badge=goal&&a.elapsed<goal?t('部分完成'):t('已完成')
   hint=resultText()
  }
  el.innerHTML=`<div class="atSession">
   <h3></h3>
   <div class="atDisplay" data-state="${state}">
    <strong>${badge}</strong>
    <div class="atDigits" role="timer"></div>
    ${goal?`<progress max="${goal}" aria-label="${pick('计时进度','Timer progress','計測の進捗')}"></progress>
     <div class="atStats"><span></span><span>${pick('目标','Goal','目標')} ${clock(goal/1000)}</span></div>`:''}
   </div>
   <p class="atHint" role="status">${hint}</p>
   <div class="atActions">${done?
    `<button class="soft" data-at="again">${pick('再来一次','New timer','もう一度')}</button><button class="primary" data-at="dismiss">${pick('完成','Done','完了')}</button>`:
    `<button class="soft" data-at="finish">${pick('结束并保存','Finish & save','終了して保存')}</button><button class="primary" data-at="toggle">${state==='running'?t('暂停'):t('继续')}</button>`}
   </div>
   ${done?'':`<div class="atFoot"><button data-at="reset">${t('重置')}</button><button data-at="hide">${pick('收起','Minimize','閉じる')}</button></div>
    <div class="atConfirm" hidden><p>${pick('重置后不会保存这次运动。','Reset without saving this workout?','記録せずにリセットしますか？')}</p>
     <button data-at="cancel">${t('取消')}</button><button data-at="discard">${pick('确认重置','Reset timer','リセットする')}</button></div>`}
  </div>`
  el.querySelector('h3').textContent=title||free()
 }
 el.refresh=({state,time},now)=>{
  if(!pop.open||!el.isConnected)return
  if(screen!==state||activity&&el.dataset.key!==activity.key){
   el.dataset.key=activity?.key||''
   render(state)
  }
  if(!activity)return
  el.querySelector('.atDigits').textContent=time
  if(activity.goal){
   const ms=elapsed(activity,now)
   el.querySelector('progress').value=ms
   el.querySelector('.atStats span').textContent=pick('已运动','Elapsed','経過')+' '+clock(Math.floor(ms/1000))
  }
 }
 el.onclick=e=>{
  const action=e.target.closest('[data-at]')?.dataset.at
  if(!action)return
  const a=activity
  restore()
  if(!a||activity?.key!==a.key||activity.start!==a.start||activity.finished!==a.finished)return
  const now=Date.now()
  switch(action){
   case 'hide':case 'dismiss':pop.close();break
   case 'reset':case 'cancel':
    el.querySelector('.atConfirm').hidden=action==='cancel'
    el.querySelector('.atFoot').hidden=action==='reset'
    el.querySelector(action==='reset'?'[data-at=cancel]':'[data-at=reset]').focus()
    break
   case 'again':case 'discard':save(null);break
   case 'finish':finish(now);break
   case 'toggle':
    if(!running(a)&&a.goal)hooks.audible?.()
    save({...a,elapsed:elapsed(a,now),start:running(a)?null:now})
    el.querySelector('[data-at=toggle]')?.focus()
    break
  }
 }
 pop.addEventListener('close',()=>{
  if(panel!==el)return
  panel=null
  if(screen==='done'&&activity?.finished&&el.dataset.key===activity.key)save(null)
 },{once:true})
 update()
}
