import {connect,surface,toolbar} from './dimensions.js'
import {frame as exerciseFrame,bounds} from './art.js'
import {movement} from './movements.js'
import {movePicker,moveMeta,intervalCue,flareParts} from './rhythm-moves.js'
import {bindArm} from './rhythm-arms.js'
import {pick,t} from './i18n.js'
import {nonce} from './overview.js'
import {body} from './body.js'
import {pose} from './poses.js'
import {rhythmLabel} from './course-lab.js'
import {bindNotePicker} from './beat-note-picker.js'
import {beginBeat} from './beat-stats.js'
import {gear,beatDisplay} from './gear.js'
import {raisedShoe} from './rhythm-shoes.js'
import {chart,judge,motionAt,leadIn,travel,LEFT,RIGHT} from './rhythm-chart.js'
import {bindSpeedPicker,readSpeed} from './tempo.js'
import {soundtrack} from './rhythm-audio.js'

const follow=()=>pick('跟练','Follow','お手本')
const game=()=>pick('打拍挑战','Tap game','タップ')
const toeHint=()=>pick('脚跟踩稳，音符到达判定圈时勾起脚尖','Keep your heels down. Lift your toes when notes reach the circles.','かかとを床につけ、音符が丸に重なったらつま先を上げよう')
const controls=()=>matchMedia('(pointer: coarse)').matches
 ?pick('轻触左右判定圈，双音同时按','Tap the circles. Hit pairs together.','左右の丸をタップ。ペアは同時押し')
 :pick('点左 / 右键或按 A / D，双音同时按','Tap the circles or press A / D. Hit pairs together.','左右の丸をタップ、または A / D キー。ペアは同時押し')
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
  <div class="beatRail"><div class="beatFall">${'<i></i>'.repeat(8)}</div></div>
  <div class="approach" aria-hidden="true"></div>
  <button class="beatPad" aria-label="${fists?hand:left?pick('左脚','Left','左足'):pick('右脚','Right','右足')}" aria-keyshortcuts="${left?'A ArrowLeft':'D ArrowRight'}">${label}</button>
 </div>`
}

export function mountRhythm(app,{icon,fmt,sound,accessory,recordActivity,exit,assets,track,get,put,dance}){
 const fists=track.id==='fireline',hiit=track.id==='hiit',remix=track.id==='remix'
 const params=new URLSearchParams(location.search)
 const hardLabel=pick('高强度','Hard','高強度')
 const flare=track.id==='flare',workout=hiit||remix||flare||!!dance||!!track.auto
 if(remix){
  track.move=movement(new URL(location.href).searchParams.get('move')||'5537')?.id||'5537'
  track.boost=true
 }
 if(flare){
  track.hard=params.get('level')==='hard'
  const part=Number(params.get('part'))
  track.part=!track.hard&&[1,2,3].includes(part)?part:0
  if(track.hard&&params.has('part')){
   const url=new URL(location.href)
   url.searchParams.delete('part')
   history.replaceState(history.state,'',url)
  }
 }
 const moveTitle=()=>remix?t(movement(track.move).name):track.title
 const challenge=()=>dance?track.name:flare?track.name+' · '+flareParts()[track.part]+(track.hard?' · '+hardLabel:''):remix?moveTitle():track.challenge.replace(/<\/?em>/g,'')
 const armSlots=fists?[]:null
 const instructions=()=>fists?pick('坐稳，跟拍举拳，落回肩旁','Lift on the beat and return to shoulder level.','座って拍に合わせて拳を上げ、肩の横に戻そう'):toeHint()
 const songAt=speed=>track.auto?track.makeSong(speed,tapMode):dance?dance.score(track.id,speed,leadIn):chart(speed,{...track,tap:tapMode})
 const controller=new AbortController()
 const audio=soundtrack(assets,track,()=>{if(!controller.signal.aborted)query('.beatError').hidden=false})
 let sfx=sound,listening=false
 const listen=(el,event,fn)=>el.addEventListener(event,fn,{signal:controller.signal})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const query=s=>app.querySelector(s)
 const labels=pattern()
 let speed=Math.min(1,readSpeed()),tapMode=false,song=songAt(speed),score,position=0,origin=0,frame,lock
 let state='ready',count=0,lastCue='',lastBody=-1,lastGrade=-1
 const now=()=>performance.now()/1000
 const elapsed=stopping=>Math.max(position,audio.clock(stopping)??(now()-origin))
 const duration=()=>fmt(Math.round(song.end-leadIn))
 const action=(name,text,style='')=>`<button data-beat="${name}" class="${style}">${text}</button>`
 app.innerHTML=`<main class="rhythm" data-track="${track.id}">
  <div class="beatTop">
   <button data-beat="back" aria-label="${pick('返回','Back','戻る')}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <div class="beatLogo">AniGym <span>BEAT</span></div>
   <button data-beat="skins" aria-haspopup="dialog" aria-label="${pick('音符外观','Note style','ノーツの見た目')}"><span class="notePair"></span>${pick('音符','Notes','ノーツ')}</button>
   ${toolbar()}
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
     ${surface()}
     <svg id="motion" class="beatCoach" viewBox="${fists?'-153 -255 306 438':'-124 -255 248 438'}"  preserveAspectRatio="xMidYMax meet" aria-hidden="true">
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
 const openNotes=bindNotePicker(root)
 function layout(value){
  root.dataset.layout=value
  for(const b of root.querySelectorAll('.beatLayout button')){
   b.setAttribute('aria-pressed',String(b.dataset.beat===value))
  }
 }
 // Keep an explicit lane choice. Otherwise follow the device as it rotates,
 // without restarting the song or changing its clock.
 const portrait=matchMedia('(orientation: portrait)')
 const variant=params.get('compact')
 const display=variant==='1'?'compact':variant==='bottom'?'bottom':beatDisplay()
 const compact=display!=='normal'
 // A shared portrait preview must not overwrite the saved lane direction.
 let manualLayout
 function autoLayout(){
  const preferred=get('rhythmLayout',portrait.matches?'vertical':'horizontal')
  const vertical=preferred==='vertical'||(compact&&portrait.matches&&!tapMode)
  layout(manualLayout||(vertical?'vertical':'horizontal'))
 }
 autoLayout()
 listen(portrait,'change',autoLayout)
 // The hosted site allows data: images but blocks blob: URLs.
 const city=new FileReader()
 city.onload=()=>root.style.setProperty('--beat-city',`url("${city.result}")`)
 const curtain=query('.beatCurtain'),coach=query('.beatFigure'),grade=query('.beatGrade')
 const lanes=Array.from(root.querySelectorAll('.beatLane'),(el,i)=>({
  el,pad:el.querySelector('button'),ring:el.querySelector('.approach'),side:i?RIGHT:LEFT,foot:query('.beatFeet').children[i],shadow:root.querySelectorAll('.toeShadow')[i],notes:[...el.querySelectorAll('i')]
 }))
 const kit=gear(),shoeFrames=new Map(),lifts=[0,0]
 const svg=query('#motion'),scene=query('.beatScene')
 if(workout){
  svg.querySelector('.beatContact').remove()
  svg.querySelector('.beatFeet').remove()
  for(const lane of lanes)lane.pad.setAttribute('aria-label',sides()[lane.side-1])
 }
 let spatial,lastPaint=-1,notice
 const previewTime=()=>workout?song.notes[0].at-1.25:leadIn-song.tick
 const redraw=()=>{
  lastPaint=-1
  drawLanes(state==='playing'||state==='paused'?position:previewTime(),count)
 }
 if(dance)query('[data-coach3d]').dataset.defaultCoach='robin'
 spatial=connect(scene,redraw,!!track.avatar||!!dance||!!query('[data-coach3d] option[value=phainon]')&&params.get('coach')==='phainon',()=>{},message=>{
  const status=query('.loadState')
  status.textContent=message
  clearTimeout(notice)
  notice=setTimeout(()=>{if(status.textContent===message)status.textContent=''},4200)
 },track.avatar)
 function exercise(time){
  const intro=state!=='playing'&&state!=='paused'
  if(dance){
   const state=dance.motion(song,intro?song.notes[0].at:time)
   const label=dance.moves[state.pose][0]
   if(spatial.frame('0',time,4,false,false,label,{dancePose:dance.pose3d(state)}))return
   if(!intro&&Math.abs(time-lastPaint)<1/32&&svg.dataset.move===state.pose)return
   lastPaint=time
   svg.dataset.move=state.pose
   svg.setAttribute('viewBox','-228 -262 456 520')
   const p=dance.pose2d(state,pose('9107',0))
   p.gear=kit;p.accessory=accessory
   coach.innerHTML=body('rhythm',p,time)
   return
  }
  const first=(hiit||flare)&&intro?song.blocks[1]:song.blocks[0]
  const at=intro?first.at+first.step*.5:time
  const {id,time:local,d,flip,block}=motionAt(song,at)
  const name=t(block.m.name)
  // The 3D trainer faces the viewer, so world +X is screen left.
  const mirror=block.m.side==='none'?flip:!flip
  if(spatial.frame(id,local,d,mirror,false,name,(hiit||flare||track.auto&&track.style!=='seat')?{interval:true,boxing:flare||track.style==='box',power:block.power}:undefined))return
  if(!intro&&Math.abs(time-lastPaint)<1/32&&svg.dataset.move===id)return
  lastPaint=time
  if(svg.dataset.move!==id){
   svg.dataset.move=id
   svg.setAttribute('viewBox',bounds(id))
  }
  svg.style.transform=flip?'scaleX(-1)':''
  coach.innerHTML=exerciseFrame(id,local,'',accessory)
 }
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
  if(workout)return exercise(time)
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
   button.setAttribute('aria-label',label)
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
   audio.listen(speed,()=>audition(false),song.clip)
  }
  else audio.stopPreview()
 }
 function playMusic(){
  audio.start(song,position,sound,sfx,tapMode)
  origin=now()-position
 }
 function toggle(setting){
  const silent=!(sound||sfx)
  if(setting==='music')sound=!sound
  else sfx=!sfx
  music()
  if(state==='playing'){
   position=elapsed(!(sound||sfx))
   if(silent||!(sound||sfx))playMusic()
   else if(setting==='music')audio.musicOn(sound)
   else audio.effectsOn(sfx)
  }else{
   if(setting==='music'&&!sound){audition(false);audio.musicOn(false)}
   if(setting==='effects')audio.effectsOn(sfx)
  }
  if(setting==='effects'&&sfx)audio.fx('combo')
 }
 function reset(){
  finishStats=undefined
  cancelAnimationFrame(frame)
  audio.stop()
  mode('ready')
  delete root.dataset.section
  position=count=0
  lastGrade=-1
  lastCue=''
  curtain.replaceChildren()
  grade.replaceChildren()
  drawCoach(0)
  heading.innerHTML=`<div class="beatRecord"><b>${dance?'HOYO-MiX × Chevy':flare?'HOYO-MiX × YMIR':remix?'REMIX':'TRACK '+track.number}</b> ${track.name} ${action('listen','')}</div>
   ${remix?`<div class="beatRemix"><label><span class="beatMoveName"></span><select data-remix aria-label="${pick('选择动作','Choose exercise','動作を選ぶ')}"></select></label>${action('boost','')}</div>`:`<h1>${track.challenge}</h1>`}${flare?`<div class="flareSettings"><p class="beatMeta"></p>
   <div class="flareLevels" role="group" aria-label="${pick('难度','Difficulty','難易度')}">${action('normal',pick('标准','Normal','標準'))}${action('hard',icon('level',14)+hardLabel)}</div></div>`:'<p class="beatMeta"></p>'}`
  if(remix)movePicker(heading,track,preview)
  audition(false)
  bottom.innerHTML=`${flare?`<div class="beatParts" role="group" aria-label="${pick('选关','Stage','ステージ')}">${flareParts().map((name,i)=>`<button data-part="${i}">${i?i+' · ':''}${name}</button>`).join('')}</div>`:''}<div class="beatChoices">
    <div role="group" aria-label="${rhythmLabel()}">${action('follow',follow())}${action('tap',game())}</div>
    <div role="group" data-rhythm-speed aria-label="${pick('速度','Speed','速度')}"></div>
   </div><p class="beatHint"></p>
   ${action('start',icon('play',17)+pick('开始挑战','Start','スタート'),'primary')}`
  if(flare)query('.beatParts').onclick=e=>{
   const button=e.target.closest('button')
   if(track.hard||!button||button.getAttribute('aria-pressed')==='true')return
   const resume=listening
   audition(false)
   track.part=Number(button.dataset.part)
   const url=new URL(location.href)
   if(track.part)url.searchParams.set('part',track.part)
   else url.searchParams.delete('part')
   history.replaceState(history.state,'',url)
   preview()
   if(resume)audition(true)
  }
  bindSpeedPicker(query('[data-rhythm-speed]'),{mode:'rhythm',value:speed,onChange:rate=>{
   audio.effectsOn(sfx)
   audio.fx('select')
   speed=rate
   preview()
   if(listening)audition(true)
  }})
  preview()
 }
 function preview(){
  root.classList.toggle('beatCompact',compact&&!tapMode)
  root.classList.toggle('beatDock',display==='bottom'&&!tapMode)
  autoLayout()
  song=songAt(speed)
  for(const b of bottom.querySelectorAll('[data-beat=follow],[data-beat=tap]')){
   const name=b.dataset.beat
   b.setAttribute('aria-pressed',String(name===(tapMode?'tap':'follow')))
  }
  for(const b of bottom.querySelectorAll('[data-part]'))b.setAttribute('aria-pressed',String(Number(b.dataset.part)===track.part))
  if(flare){
   query('.beatParts').hidden=track.hard
   heading.querySelector('h1').innerHTML=track.part||track.hard
    ? pick('燃动拳击','Beat Boxing','ボクシング')+' · <em>'+flareParts()[track.part]+'</em>'
    : track.challenge
   root.dataset.level=track.hard?'hard':'normal'
   for(const button of heading.querySelectorAll('.flareLevels button'))button.setAttribute('aria-pressed',String(button.dataset.beat===root.dataset.level))
  }
  const n=song.notes.length
  const info=workout?pick(n+' 拍',n+' beats',n+' 拍'):pick('3 关','3 stages','全3ステージ')
  query('.beatMeta').textContent=`${Number((track.bpm*speed).toFixed(2))} BPM　·　${duration()}　·　${info}`
  const work=16/speed,rest=4/speed
  const tips=flare&&[
   pick('直拳 → 侧点 → 提膝 · 钢琴段踏步恢复','Punch → Step → Knee drive · March at the piano break','パンチ → 横ステップ → 膝上げ · ピアノで足踏み'),
   pick('吉他起拍 · 交替直拳 → 侧点开合','Guitar pickup · Punch → Step','ギター · パンチ → 横ステップ'),
   pick('贝斯变奏 · 提膝 → 直拳 → 侧点 → 直拳','Bass break · Knee → Punch → Step → Punch','ベース · 膝上げ → パンチ → 横ステップ → パンチ'),
   pick('重鼓回归 · 提膝 → 侧点 → 连续直拳','Drums return · Knee → Step → Punch combo','ドラム · 膝上げ → 横ステップ → 連続パンチ')
  ]
  const punches=flare&&song.blocks.filter(b=>b.power).reduce((n,b)=>n+b.cycles,0)
  const tip=track.auto?track.tip:dance?pick('跟着左右圈点地，双圈一起亮时展开双臂','Step with the circles. Spread both arms for pairs.','左右の丸に合わせてステップ。両方光ったら両腕を広げよう'):flare&&track.hard?pick(punches+' 拳 · 重拳蓄力，连拳每拍交替',punches+' punches · Power hits and quick combos',punches+' 発 · 強打と連打を交互に'):flare?tips[track.part]:remix?moveMeta(heading,track,song,tapMode):hiit?
   pick(`开合跳 → 深蹲 → 侧点开合 · 每轮 ${Math.round(work)} 秒，间隔 ${Math.round(rest)} 秒`,`Jacks → Squats → Step jacks · ${Math.round(work)}s on / ${Math.round(rest)}s off`,`ジャンプ → スクワット → 横ステップ · ${Math.round(work)}秒＋休憩${Math.round(rest)}秒`):instructions()
  query('.beatHint').textContent=tapMode?controls():tip
  drawLanes(previewTime(),0)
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
 let finishStats
 function start(){
  audition(false)
  const {stages,notes}=song,total=notes.length
  score=judge(song)
  count=position=0
  lastCue=''
  lastGrade=-1
  grade.replaceChildren()
  heading.innerHTML=`<div class="beatMast beatLogo">AniGym <span>BEAT</span></div>
   <div class="beatTrackName">♫　${track.name}${flare&&track.hard?' · '+hardLabel:''}</div><div class="beatScore"><span>${workout?pick('第 1 轮','Round 1','第1ラウンド'):track.title}</span><div class="beatTotal"><b>0</b> / ${total}</div><span class="beatTime"></span></div>
   <div class="beatProgress">${stages.map(n=>`<div style="flex:${n}"><i></i></div>`).join('')}</div>`
  bottom.innerHTML=`<div class="beatCue" aria-live="polite"></div><p class="beatHint"></p>
   <div class="beatKeys">
    ${tapMode?action('leftKey',sides()[0]+' <kbd>A</kbd>'):''}
    ${action('pause',icon('pause',17)+pick('暂停','Pause','一時停止'),'beatPause')}
    ${tapMode?action('rightKey',sides()[1]+' <kbd>D</kbd>'):''}
   </div>`
  query('.beatPause').setAttribute('aria-label',pick('暂停','Pause','一時停止'))
  finishStats=beginBeat(track.auto?'auto':flare&&track.part?'flare-'+track.part:track.id)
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
  position=elapsed(true)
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
  finishStats?.()
  finishStats=undefined
  drawCoach(0,'wink')
  if(!workout)spatial.frame(fists?'8633':'5481',0,1,false,false,moveTitle(),{lifts:[0,0]})
  grade.replaceChildren()
  const stats=score.stats,total=song.notes.length
  let message
  if(tapMode){
   message=`Perfect ${stats.perfect}　Good ${stats.good}　Miss ${stats.miss}`
  }else{
   const saved=recordActivity({id:'activity-timer',key:nonce(),when:Date.now(),seconds:Math.round(song.end-leadIn),
    title:rhythmLabel()+' · '+challenge(),complete:true})
   message=saved?pick('已记入运动日历','Saved to your calendar','運動カレンダーに記録しました'):pick('浏览器未能保存记录','Could not save workout','記録を保存できませんでした')
  }
  const resultTitle=tapMode
   ? `${pick('命中','Hits','ヒット')} <em>${total-stats.miss}</em> / ${total}`
   : pick('跟练完成！','Workout complete!','お疲れさま！')
  heading.innerHTML=`<h1>${resultTitle}</h1>
   <p>${tapMode?pick('最高连击','Best combo','最大コンボ')+' × '+stats.best:(workout?moveTitle()+' · '+pick(total+' 拍',total+' beats',total+' 拍'):track.title+' × '+total)+'　·　'+duration()}</p>`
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
   if(!workout){
    foot.classList.toggle('lit',hit)
    lifts[side-1]=lift
    if(fists)arms[side-1](lift)
    else moveShoe(side-1,lift)
   }
  }
  if(workout)exercise(time)
  else spatial.frame(fists?'8633':'5481',time,1,false,false,moveTitle(),{lifts})
 }
 function cue(time){
  if(workout){
   const {badge,label,hint,stage,section}=dance?dance.cue(song,time,tapMode):intervalCue(song,time,tapMode)
   if(flare&&root.dataset.section!==section)root.dataset.section=section
   const key=badge+label+hint+stage
   if(key!==lastCue){
    lastCue=key
    query('.beatScore span').textContent=stage
    query('.beatCue').innerHTML=`<span>${badge}</span>${label}`
    query('.beatHint').textContent=hint
   }
   return
  }
  const name=time<leadIn?'ready':time>=song.rest&&time<song.notes[50].at?'rest':song.notes[count-1].section
  const next=song.notes[count]
  const soon=next&&next.section!==name&&next.at-time<1.15&&name!=='ready'&&name!=='rest'
  const key=name+(soon?'Soon':'')
  if(key===lastCue)return
  lastCue=key
  const {stages}=song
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
  const {stages}=song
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
  if(position>=(song.clearAt??song.end))return result()
  const previous=count
  while(count<song.notes.length&&song.notes[count].at<=position)count++
  if(previous!==count||!lastCue)updateScore()
  const clock=query('.beatTime')
  const time=fmt(Math.ceil(song.end-Math.max(position,leadIn)))
  if(clock.textContent!==time)clock.textContent=time
  if(position-lastGrade>.42&&grade.textContent)grade.textContent=''
  if(!workout&&!fists&&!reduced&&!scene.classList.contains('spatial')&&Math.abs(position-lastBody)>.17)drawCoach(position)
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
    manualLayout=button.dataset.beat
    layout(manualLayout)
    put('rhythmLayout',button.dataset.beat)
    break
   case 'listen':audition(!listening);break
   case 'skins':audition(false);openNotes();break
   case 'leftKey':case 'rightKey':if(!e.detail)hit(button.dataset.beat==='leftKey'?LEFT:RIGHT);break
   case 'normal':case 'hard':{
    const hard=button.dataset.beat==='hard'
    if(track.hard===hard)break
    const resume=listening
    if(resume)audition(false)
    track.hard=hard
    const url=new URL(location.href)
    if(hard){
     track.part=0
     url.searchParams.delete('part')
     url.searchParams.set('level','hard')
    }else url.searchParams.delete('level')
    history.replaceState(history.state,'',url)
    audio.fx('select')
    preview()
    if(resume)audition(true)
    break
   }
   case 'follow':case 'tap':audio.effectsOn(sfx);audio.fx('select');tapMode=button.dataset.beat==='tap';preview();break
   case 'start':start();break
   case 'pause':pause();break
   case 'resume':resume();break
   case 'reset':reset();break
  }
 })
 listen(window,'keydown',e=>{
  if(root.querySelector('.noteDialog[open]')||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return
  if(e.code==='Escape'){state==='playing'?pause():state==='paused'?resume():exit();return}
  if(e.code==='Space'&&['playing','paused'].includes(state)&&e.target===document.body){
   e.preventDefault()
   state==='playing'?pause():resume()
  }
  if(state!=='playing'||!tapMode)return
  const side={KeyA:LEFT,ArrowLeft:LEFT,KeyD:RIGHT,ArrowRight:RIGHT}[e.code]
  if(side){e.preventDefault();hit(side)}
 })
 listen(document,'visibilitychange',()=>{if(document.hidden){
  pause()
  audition(false)
  if(state==='done')audio.stop()
 }})
 listen(window,'pagehide',()=>{pause();audition(false)})
 music()
 reset()
 const play=query('[data-beat=start]'),label=play.innerHTML
 return {
  showCity:blob=>city.readAsDataURL(blob),
  loading(percent){
   if(state!=='loading'){
    mode('loading')
    play.disabled=query('[data-beat=listen]').disabled=true
   }
   play.style.setProperty('--loaded',percent)
   play.textContent=pick('音频加载中','Loading audio','音声を読み込み中')+' '+percent
  },
  ready(){
   mode('ready')
   play.disabled=query('[data-beat=listen]').disabled=false
   play.innerHTML=label
  },
  dispose(){clearTimeout(notice);spatial.close();controller.abort();release();audio.close();city.abort()}
 }
}
