import {bindArm} from './rhythm-arms.js'
import {pick,t} from './i18n.js'
import {nonce} from './overview.js'
import {body} from './body.js'
import {pose} from './poses.js'
import {comet,rhythmLabel} from './course-lab.js'
import {gear} from './gear.js'
import {raisedShoe} from './rhythm-shoes.js'
import {chart,judge,leadIn,travel,LEFT,RIGHT} from './rhythm-chart.js'
import {soundtrack} from './rhythm-audio.js'

const follow=()=>pick('跟练','Follow','お手本')
const game=()=>pick('打拍挑战','Tap game','タップ')
const toeHint=()=>pick('脚跟踩稳，音符到达判定圈时勾起脚尖','Keep your heels down. Lift your toes when notes reach the circles.','かかとを床につけ、音符が丸に重なったらつま先を上げよう')
const controls=()=>pick('点左 / 右键或按 A / D，双音同时按','Tap the circles or press A / D. Hit pairs together.','左右の丸をタップ、または A / D キー。ペアは同時押し')
const sequence=()=>pick('左 左 右 双','L  L  R  Both','左 左 右 両')
const pattern=()=>({
 lift:pick('左右慢举','Slow lifts','ゆっくり交互に'),
 drive:pick('每拍交替','Switch every beat','1拍ずつ交互に'),
 power:pick('双拳慢举','Lift both fists','両拳をゆっくり'),
 double:pick('右 右 左 左','R  R  L  L','右 右 左 左'),
 finish:pick('双拳收尾','Both to finish','両拳でラスト'),
 both:pick('双脚一起勾','Both feet','両足一緒に'),
 alternate:pick('左右交替','Alternate feet','左右交互に'),
 rest:pick('准备加速','Get ready','スピードアップ'),
 fast:pick('加速交替','Quick switches','交互に速く'),
 pattern:sequence(),
 sprint:pick('最后冲刺','Final sprint','ラストスパート')
})
const sides=()=>[pick('左','L','左'),pick('右','R','右')]
// Rhythm stage. Project the soles independently while keeping the seated pose.
function seatedCoach(accessory,mood,time,kit,armSlots){
 const p=pose('5128',0)
 p.gear=kit;p.accessory=accessory;p.mood=mood;p.toeRaises=true
 p.el=[[-55,-51],[55,-51]]
 p.wr=[[-37,-6],[37,-6]]
 if(armSlots)p.armSlots=armSlots
 else p.handLength=[.74,.74]
 p.headAngle=2*Math.sin(time*2)
 // A recessed chair base leaves both heels visible at full extension.
 const chair=`<g fill="#9f91ff" stroke="#282255" stroke-width="3" stroke-linejoin="round">
 <rect x="-56" y="-92" width="112" height="121" rx="16"/>
 <path d="M-6 42H6V132Q6 134 17 137C25 141 17 145 0 145S-25 141 -17 137Q-6 134 -6 132Z" fill="#796da4"/>
 <path d="M-2 56V116" stroke="#c1b6ef"/>
 <rect x="-65" y="30" width="130" height="22" rx="10"/>
 <rect x="-59" y="34" width="118" height="6" rx="3" fill="#e5dcff" stroke="none"/>
 </g>`
 return chair+body('rhythm',p,time)
}

function lane(side,fists){
 const left=side===LEFT
 const hand=left?pick('左手','Left hand','左手'):pick('右手','Right hand','右手')
 const label=left?pick('左','L','左'):pick('右','R','右')
 return `<div class="beatLane" data-lane="${side}">
  <div class="beatRail"><div class="beatFall">${('<i>'+comet(left)+'</i>').repeat(8)}</div></div>
  <div class="approach" aria-hidden="true"></div>
  <button class="beatPad" aria-label="${fists?hand:left?pick('左脚','Left','左足'):pick('右脚','Right','右足')}" aria-keyshortcuts="${left?'A ArrowLeft':'D ArrowRight'}">${label}</button>
 </div>`
}

export function mountRhythm(app,{icon,fmt,sound,accessory,recordActivity,exit,assets,track,get,put}){
 const fists=track.id==='fireline'
 const armSlots=fists?[]:null
 const instructions=()=>fists?pick('坐稳，跟拍举拳，落回肩旁','Lift on the beat and return to shoulder level.','座って拍に合わせて拳を上げ、肩の横に戻そう'):toeHint()
 const songAt=speed=>chart(speed,track)
 const {stages,notes}=songAt(1)
 const total=notes.length
 const controller=new AbortController()
 const audio=soundtrack(assets,track,()=>{if(!controller.signal.aborted)query('.beatError').hidden=false})
 let sfx=sound,listening=false
 const listen=(el,event,fn)=>el.addEventListener(event,fn,{signal:controller.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const query=s=>app.querySelector(s)
 const labels=pattern()
 let speed=1,tapMode=false,song=songAt(1),score,position=0,origin=0,frame,lock
 let state='ready',count=0,lastCue='',lastBody=-1,lastGrade=-1
 const now=()=>performance.now()/1000
 const elapsed=()=>Math.max(position,audio.clock()??(now()-origin))
 const duration=()=>fmt(Math.round(song.end-leadIn))
 const action=(name,text,style='')=>`<button data-beat="${name}" class="${style}">${text}</button>`
 app.innerHTML=`<main class="rhythm" data-track="${track.id}">
  <div class="beatTop">
   <button data-beat="back" aria-label="${pick('返回','Back','戻る')}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <div class="beatLogo">AniGym <span>BEAT</span></div>
   <div class="beatLayout" role="group" aria-label="${pick('音轨方向','Lane direction','レーンの向き')}">
    ${action('horizontal',pick('横轨','Across','横'))}${action('vertical',pick('竖轨','Sides','縦'))}
   </div>
   <button data-beat="music"></button>
   <button data-beat="effects"></button>
  </div>
  <div class="beatError" role="alert" hidden>${pick('音频加载失败，可退出重试','Audio unavailable. Reopen to retry.','音声を読み込めませんでした。開き直してください。')}</div>
  <div class="beatScene">
   <div class="beatHeading"></div>
   <div class="beatStage">
    <div class="beatAvatar">
     <svg class="beatCoach" viewBox="${fists?'-153 -255 306 438':'-124 -255 248 438'}"  preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g class="beatContact" fill="#161138">
       <ellipse cy="146" rx="68" ry="9" opacity=".26"/>
       <ellipse cy="145" rx="28" ry="4" opacity=".58"/>
       ${[-1,1].map(sign=>`<g transform="translate(${sign*43} 151) scale(${sign} 1)">
        <ellipse rx="14" ry="4" opacity=".6"/>
        <ellipse class="toeShadow" cx="8" cy="4" rx="22" ry="6" opacity=".5"/>
       </g>`).join('')}
      </g>
      <g class="beatFigure"></g>
      <g class="beatFeet">${sides().map((label,i)=>`<g transform="translate(${(i?1:-1)*(fists?132:100)} ${fists?-67:112})">
        <circle r="16" stroke="#211747" stroke-width="3"/>
        <text text-anchor="middle" y="7" fill="#221947" font-size="20" font-weight="900">${label}</text>
        <path fill="#ffed44" stroke="#211747" stroke-width="2" d="M-17 -22V-33L0 -48L17 -33V-22L0 -35Z"/>
       </g>`).join('')}</g>
     </svg>
    </div>
    <div class="beatTracks">${lane(LEFT,fists)}${lane(RIGHT,fists)}</div>
    <div class="beatGrade"></div>
    <div class="beatCurtain"></div>
   </div>
  </div>
  <div class="beatBottom"></div>
 </main>`
 const root=query('.rhythm'),heading=query('.beatHeading'),bottom=query('.beatBottom')
 function layout(value){
  root.dataset.layout=value
  for(const b of root.querySelectorAll('.beatLayout button')){
   b.setAttribute('aria-pressed',String(b.dataset.beat===value))
  }
 }
 layout(get('rhythmLayout','horizontal')==='vertical'?'vertical':'horizontal')
 const city=URL.createObjectURL(assets.get('rhythm-city.jpg'))
 root.style.setProperty('--beat-city',`url("${city}")`)
 const curtain=query('.beatCurtain'),coach=query('.beatFigure'),grade=query('.beatGrade')
 const lanes=Array.from(root.querySelectorAll('.beatLane'),(el,i)=>({
  el,pad:el.querySelector('button'),ring:el.querySelector('.approach'),side:i?RIGHT:LEFT,foot:query('.beatFeet').children[i],shadow:root.querySelectorAll('.toeShadow')[i],notes:[...el.querySelectorAll('i')]
 }))
 const kit=gear(),shoeFrames=new Map()
 let toes,arms
 function moveShoe(i,lift){
  const step=Math.round(60*lift)
  const toe=toes[i]
  if(toe.dataset.frame===String(step))return
  if(!shoeFrames.has(step))shoeFrames.set(step,raisedShoe(kit,step/60))
  toe.innerHTML=shoeFrames.get(step)
  toe.dataset.frame=step
  lanes[i].shadow.setAttribute('opacity',.5-.39*lift)
 }
 function drawCoach(time,mood='calm'){
  coach.innerHTML=seatedCoach(accessory,mood,time,kit,armSlots)
  toes=[...coach.querySelectorAll('[data-toe]')]
  if(fists){
   arms=[...coach.querySelectorAll('[data-arm]')].map((node,i)=>bindArm(node,i,armSlots[i]))
   if(state!=='playing'){arms[0](0);arms[1](0)}
  }
  if(fists||state!=='playing'){moveShoe(0,0);moveShoe(1,0)}
  lastBody=time
 }
 function mode(next){
  state=root.dataset.state=next
  for(const {pad} of lanes)pad.disabled=state!=='playing'||!tapMode
 }
 function music(){
  for(const [name,on,label] of [['music',sound,pick('音乐','Music','楽曲')],['effects',sfx,pick('音效','SFX','効果音')]]){
   const button=query('[data-beat='+name+']')
   button.innerHTML=icon(on?(name==='music'?'music':'sound'):'mute',16)+label
   button.setAttribute('aria-pressed',String(on))
  }
 }
 function audition(on){
  const b=query('[data-beat=listen]')
  listening=on
  if(b){
   b.setAttribute('aria-pressed',String(on))
   b.innerHTML=icon(on?'pause':'play',14)+(on?pick('停止','Stop','停止'):pick('试听','Listen','試聴'))
  }
  if(on){
   sound=true
   music()
   audio.listen(speed,()=>audition(false))
  }
  else audio.stopPreview()
 }
 function playMusic(){
  audio.start(song,position,sound,sfx,tapMode,speed)
  origin=now()-position
 }
 function toggle(setting){
  const silent=!(sound||sfx)
  if(setting==='music')sound=!sound
  else sfx=!sfx
  music()
  if(state==='playing'){
   position=elapsed()
   if(silent||!(sound||sfx))playMusic()
   else if(setting==='music')audio.musicOn(sound,speed)
   else audio.effectsOn(sfx)
  }else{
   if(setting==='music'&&!sound){audition(false);audio.musicOn(false)}
   if(setting==='effects')audio.effectsOn(sfx)
  }
  if(setting==='effects'&&sfx)audio.fx('combo')
 }
 function reset(){
  cancelAnimationFrame(frame)
  audio.stop()
  mode('ready')
  position=count=0
  lastGrade=-1
  lastCue=''
  curtain.replaceChildren()
  grade.replaceChildren()
  drawCoach(0)
  heading.innerHTML=`<div class="beatRecord"><b>TRACK ${track.number}</b> ${track.name} ${action('listen','')}</div>
   <h1>${track.challenge}</h1><p class="beatMeta"></p>`
  audition(false)
  bottom.innerHTML=`<div class="beatChoices">
    <div role="group" aria-label="${rhythmLabel()}">${action('follow',follow())}${action('tap',game())}</div>
    <div role="group" aria-label="${pick('速度','Speed','速度')}">${[.5,.75,1].map(n=>action(String(n),n+'×')).join('')}</div>
   </div><p class="beatHint"></p>
   ${action('start',icon('play',17)+pick('开始挑战','Start','スタート'),'primary')}`
  preview()
 }
 function preview(){
  song=songAt(speed)
  for(const b of bottom.querySelectorAll('[role=group] button')){
   const name=b.dataset.beat
   b.setAttribute('aria-pressed',String(name===(tapMode?'tap':'follow')||Number(name)===speed))
  }
  query('.beatMeta').textContent=`${track.bpm*speed} BPM　·　${duration()}　·　${pick('3 关','3 stages','全3ステージ')}`
  query('.beatHint').textContent=tapMode?controls():instructions()
  drawLanes(leadIn-song.tick,0)
 }
 async function wake(){
  try{
   const request=await navigator.wakeLock.request('screen')
   if(state==='playing'&&!controller.signal.aborted&&!lock)lock=request
   else request.release()
  }catch{}
 }
 function release(){
  cancelAnimationFrame(frame)
  lock?.release()
  lock=null
 }
 function start(){
  audition(false)
  score=judge(song)
  count=position=0
  lastCue=''
  lastGrade=-1
  grade.replaceChildren()
  heading.innerHTML=`<div class="beatTrackName">♫　${track.name}</div><div class="beatScore"><span>${track.title}</span><b>0</b> / ${total}<span class="beatTime"></span></div>
   <div class="beatProgress">${stages.map(n=>`<div style="flex:${n}"><i></i></div>`).join('')}</div>`
  bottom.innerHTML=`<div class="beatCue" aria-live="polite"></div><p class="beatHint"></p>
   <div class="beatKeys">
    ${tapMode?action('leftKey',sides()[0]+' <kbd>A</kbd>'):''}
    ${action('pause',icon('pause',17)+pick('暂停','Pause','一時停止'),'beatPause')}
    ${tapMode?action('rightKey',sides()[1]+' <kbd>D</kbd>'):''}
   </div>`
  resume()
 }
 function resume(){
  mode('playing')
  curtain.replaceChildren()
  query('.beatKeys').inert=false
  playMusic()
  wake()
  animate()
 }
 function pause(){
  if(state!=='playing')return
  mode('paused')
  release()
  audio.stop()
  query('.beatKeys').inert=true
  curtain.innerHTML=`<strong>${t('已暂停')}</strong>
   ${action('resume',icon('play',16)+pick('继续','Resume','再開'),'primary')}
   ${action('reset',pick('结束并返回选项','End and change settings','終了して設定に戻る'))}`
 }
 function result(){
  release()
  mode('done')
  drawCoach(0,'wink')
  grade.replaceChildren()
  const stats=score.stats
  let message
  if(tapMode){
   message=`Perfect ${stats.perfect}　Good ${stats.good}　Miss ${stats.miss}`
  }else{
   const saved=recordActivity({id:'activity-timer',key:nonce(),when:Date.now(),seconds:Math.round(song.end-leadIn),
    title:rhythmLabel()+' · '+track.challenge.replace(/<\/?em>/g,''),complete:true})
   message=saved?pick('已记入运动日历','Saved to your calendar','運動カレンダーに記録しました'):pick('浏览器未能保存记录','Could not save workout','記録を保存できませんでした')
  }
  heading.innerHTML=`<h1>${tapMode?pick('命中','Hits','ヒット')+' <em>'+(total-stats.miss)+'</em> / ${total}':pick('跟练完成！','Workout complete!','お疲れさま！')}</h1>
   <p>${tapMode?pick('最高连击','Best combo','最大コンボ')+' × '+stats.best:track.title+' × '+total+'　·　'+duration()}</p>`
  bottom.innerHTML=`<strong>${message}</strong><div class="beatActions">
   ${action('reset',pick('换个玩法','Options','設定'))}
   ${action('start',icon('play',16)+pick('再来一次','Play again','もう一度'),'primary')}</div>`
  if(!reduced)curtain.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${i*37%100}%;animation-delay:${i%11*.12}s"></i>`).join('')
 }
 function drawLanes(time,index){
  const rise=(fists?.39:.18)/speed,lower=(fists?.53:.31)/speed
  for(const {el,side,notes,foot,ring} of lanes){
   let visible=0,lift=0,hit=false,until=Infinity
   for(let i=Math.max(0,index-2);i<song.notes.length;i++){
    const n=song.notes[i],delta=n.at-time
    if(delta>travel)break
    if(!(n.lane&side))continue
    if(delta>-.08)until=Math.min(until,delta)
    if(delta>0){
     notes[visible++].style.setProperty('--distance',delta/travel*100+'%')
    }
    // Peak on the audible beat.
    // A repeated punch gets a shorter recovery, avoiding the mid-air reversal
    // caused by overlapping envelopes when the same arm strikes twice.
    const up=fists&&(song.notes[i-1]?.lane&side)?Math.min(rise,(n.at-song.notes[i-1].at)*.46):rise
    const down=fists&&(song.notes[i+1]?.lane&side)?Math.min(lower,(song.notes[i+1].at-n.at)*.54):lower
    if(delta<=up&&delta>-down){
     const phase=delta>0?delta/up:-delta/down
     lift=Math.max(lift,.5+.5*Math.cos(Math.PI*phase))
     if(delta<=0&&delta>-.18)hit=true
    }
   }
   for(let i=0;i<notes.length;i++)notes[i].hidden=i>=visible
   // Keep the ring on the same clock as the note, including seeks and pauses.
   const approach=Math.min(.78/speed,1.25)
   ring.hidden=until>approach
   if(!ring.hidden){
    const f=Math.max(0,until/approach)
    ring.style.transform='scale('+(reduced?1:1+f*1.05)+')'
    ring.style.opacity=String(Math.min(1,(1-f)*5,1+until/.08))
   }
   el.classList.toggle('isBeat',hit)
   foot.classList.toggle('lit',hit)
   if(fists)arms[side===LEFT?0:1](lift)
   else moveShoe(side===LEFT?0:1,lift)
  }
 }
 function cue(time){
  const name=time<leadIn?'ready':time>=song.rest&&time<song.notes[50].at?'rest':song.notes[count-1].section
  const next=song.notes[count]
  const soon=next&&next.section!==name&&next.at-time<1.15&&name!=='ready'&&name!=='rest'
  const key=name+(soon?'Soon':'')
  if(key===lastCue)return
  lastCue=key
  const level=count<=stages[0]?1:count<=stages[0]+stages[1]?2:3
  const badge=name==='fast'||name==='sprint'?'2×':pick('第 '+level+' 关','Stage '+level,'ステージ '+level)
  const label=name==='ready'?pick('准备','Get ready','準備'):labels[name]
  query('.beatCue').innerHTML=`<span>${badge}</span>${label}`
  let hint=tapMode?controls():instructions()
  if(soon)hint=pick('接下来 · ','Next · ','次は · ')+labels[next.section]
  else if(name==='rest')hint=pick('下一轮从右脚开始','Start with the right foot','次は右足から')
  else if(name==='fast')hint=pick('右脚先，左右交替','Right first, then left','右から交互に')
  else if(name==='pattern')hint=pick('左脚两次，右脚一次，双脚一次','Left twice, right once, both together','左を2回、右を1回、両足を1回')
  else if(name==='sprint')hint=pick('左右交替，最后 6 次','Alternate for the last 6','左右交互にあと6回')
  else if(name==='alternate')hint=pick('左脚先，右脚跟上','Left first, then right','左から交互に')
  query('.beatHint').textContent=hint
 }
 function updateScore(){
  query('.beatScore b').textContent=count
  let remaining=count
  query('.beatProgress').querySelectorAll('i').forEach((bar,i)=>{
   bar.style.transform='scaleX('+Math.max(0,Math.min(1,remaining/stages[i]))+')'
   remaining-=stages[i]
  })
 }
 function feedback(value){
  if(!value)return
  lastGrade=elapsed()
  if(value==='miss')audio.fx('miss',.32)
  else if(score.stats.combo%10===0)audio.fx('combo')
  else if(value==='perfect')audio.fx('perfect',.32)
  grade.dataset.grade=value
  grade.textContent=value==='miss'?'Miss':(value==='perfect'?'Perfect':'Good')+' × '+score.stats.combo
 }
 function animate(){
  position=elapsed()
  audio.schedule()
  if(tapMode)feedback(score.advance(position))
  if(position>=song.end)return result()
  const previous=count
  while(count<song.notes.length&&song.notes[count].at<=position)count++
  if(previous!==count||!lastCue)updateScore()
  const clock=query('.beatTime')
  const time=fmt(Math.ceil(song.end-Math.max(position,leadIn)))
  if(clock.textContent!==time)clock.textContent=time
  if(position-lastGrade>.42&&grade.textContent)grade.textContent=''
  if(!fists&&!reduced&&Math.abs(position-lastBody)>.17)drawCoach(position)
  drawLanes(position,count)
  cue(position)
  const number=position<leadIn?String(Math.ceil(leadIn-position)):''
  if(curtain.textContent!==number)curtain.textContent=number
  frame=requestAnimationFrame(animate)
 }
 function hit(lane){
  if(!tapMode||state!=='playing')return
  audio.fx(lane===LEFT?'left':'right',.54,lane===LEFT?-.5:.5)
  feedback(score.tap(elapsed(),lane))
  const pad=lanes[lane===LEFT?0:1].pad
  if(!reduced)pad.animate([
   {transform:'translateY(4px) scale(.87)',offset:0},
   {transform:'translateY(-1px) scale(1.04)',offset:.68},
   {transform:'none'}
  ],170)
 }
 listen(root,'pointerdown',e=>{
  const pad=e.target.closest('.beatPad,[data-beat=leftKey],[data-beat=rightKey]')
  if(!pad||e.button!==0)return
  e.preventDefault()
  hit(Number(pad.parentElement.dataset.lane)||(pad.dataset.beat==='leftKey'?LEFT:RIGHT))
 })
 listen(root,'click',e=>{
  const button=e.target.closest('button')
  if(!button)return
  if(button.matches('.beatPad')&&!e.detail)return hit(Number(button.parentElement.dataset.lane))
  switch(button.dataset.beat){
   case 'back':state==='playing'?pause():exit();break
   case 'music':case 'effects':toggle(button.dataset.beat);break
   case 'horizontal':case 'vertical':
    layout(button.dataset.beat)
    put('rhythmLayout',button.dataset.beat)
    break
   case 'listen':audition(!listening);break
   case 'leftKey':case 'rightKey':if(!e.detail)hit(button.dataset.beat==='leftKey'?LEFT:RIGHT);break
   case 'follow':case 'tap':audio.effectsOn(sfx);audio.fx('select');tapMode=button.dataset.beat==='tap';preview();break
   case '0.5':case '0.75':case '1':audio.effectsOn(sfx);audio.fx('select');speed=Number(button.dataset.beat);preview();if(listening)audition(true);break
   case 'start':start();break
   case 'pause':pause();break
   case 'resume':resume();break
   case 'reset':reset();break
  }
 })
 listen(window,'keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
  if(e.code==='Escape'){state==='playing'?pause():state==='paused'?resume():exit();return}
  if(e.code==='Space'&&['playing','paused'].includes(state)&&e.target===document.body){
   e.preventDefault()
   state==='playing'?pause():resume()
  }
  if(state!=='playing'||!tapMode)return
  const side={KeyA:LEFT,ArrowLeft:LEFT,KeyD:RIGHT,ArrowRight:RIGHT}[e.code]
  if(side){e.preventDefault();hit(side)}
 })
 listen(document,'visibilitychange',()=>{if(document.hidden){pause();audition(false)}})
 listen(window,'pagehide',()=>{pause();audition(false)})
 music()
 reset()
 return ()=>{controller.abort();release();audio.close();URL.revokeObjectURL(city)}
}
