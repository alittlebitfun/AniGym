import {pick as t} from './i18n.js'
import {nonce} from './overview.js'
import {beginBeat} from './beat-stats.js'
import {pulseChart,pulseJudge,noteWindow,sectionIndex} from './beat-pulse-chart.js'
import {createPulseAudio} from './beat-pulse-audio.js'
import {createPulseCoach} from './beat-pulse-coach.js'
import {createStage,glyph} from './beat-pulse-stage.js'

const keys=['D','F','J','K']
const preview=[{beat:.58,lane:1,kind:'step',hold:0},{beat:1.7,lane:4,kind:'low',hold:0},{beat:2.93,lane:8,kind:'high',hold:0},{beat:4.12,lane:2,kind:'step',hold:0},{beat:5.3,lane:4,kind:'step',hold:0}]
function text(el,v){if(el.textContent!==v)el.textContent=v}
const clock=()=>performance.now()/1000

export function mountPulse(app,{trackId:mode,icon,fmt,accessory,exit,recordActivity,sound}){
 const positions=[t('左外','Far L','左外'),t('左内','Inner L','左内'),t('右内','Inner R','右内'),t('右外','Far R','右外')]
 const actions={step:t('踏步','Step','ステップ'),low:t('低拳','Low jab','下パンチ'),high:t('高拳','High jab','上パンチ'),dodge:t('微蹲','Duck','かがむ')}
 const phases={step:t('脚步热身','Warm up','足慣らし'),travel:t('左右移步','Side steps','横移動'),punch:t('高低出拳','Punches','パンチ'),combo:t('手脚组合','Mix it up','コンビ'),rest:t('放松一下','Recover','ひと休み'),cool:t('慢步收尾','Cool down','クールダウン'),short:t('找节奏','Find the beat','リズムに乗る'),pulse:t('短拍','Short lifts','短く'),long:t('长短交替','Long & short','長短交互')}
 const breathe=t('放松','Relax','ゆるめる')
 function move(n,tap){
  if(!n)return breathe
  if(n.kind==='dot')return t('点一下','Tap','タップ')
  if(n.kind==='lift')return tap?t('按住','Hold','長押し'):t('轻提','Lift gently','軽く締める')
  if(n.kind==='dodge')return actions.dodge
  const hand=n.lane===9||n.lane===6?t('双手','Both','両手'):n.lane<4?t('左','L','左'):t('右','R','右')
  return (n.kind==='step'?positions[Math.log2(n.lane)]:hand)+' '+actions[n.kind]
 }
 const lift=mode==='lift'
 const title=lift?t('提肛音游','Pelvic floor rhythm','骨盤底リズム'):t('四档律动','Four lanes','4レーン')
 const lengths=[t('体验','Intro','体験'),...['9','18','27'].map(n=>n+t(' 分',' min','分'))]
 const audio=createPulseAudio()
 const initial=new URLSearchParams(location.search).get('level')
 let level=lift?0:Math.max(0,['1','9','18','27'].indexOf(initial))
 let tap=false,muted=sound===false,song=pulseChart(mode,level),judge
 const pads=lift?[t('轻提 · 放松','Lift · Relax','締める・ゆるめる')]:positions
 const releaseCue=t('松开','Release','離す')
 const hint=lift?t('坐稳，正常呼吸。轻轻收紧后充分放松，不适就停。','Sit comfortably. Breathe normally, release fully. Stop if uncomfortable.','楽に座り、息を止めずに。しっかりゆるめ、違和感があれば中止。'):t('图标碰到白线就动，长条结束再收回。','Move on the white line. Sustain until the tail ends.','白線で動き、長い音符は最後までキープ。')
 const label=t('重新选择','Options','設定')
 app.innerHTML=`<main class="beatPulse ${lift?'pLift':''}" data-state="idle" data-input-mode="follow">
  <div class="pTop">
   <button data-exit aria-label="${t('返回曲库','Back to tracks','曲に戻る')}"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button>
   <b class="pLogo">AniGym <i>BEAT</i></b>
   <h1>${title}</h1><small>${song.bpm} BPM</small>
   <div class="pClock"><span></span><i> / </i><b></b></div>
   <button data-audio></button>
   <button data-full aria-label="${t('全屏','Full screen','全画面')}"><svg width="19" height="19" viewBox="0 0 20 20"><path d="M2 7V2H7 M13 2H18V7 M18 13V18H13 M7 18H2V13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
  </div>
  <div class="pMeter"><i></i></div>
  <div class="pScene">
   <canvas aria-hidden="true"></canvas>
   <div class="pLead"><span></span><strong></strong><div class="pDots"><i></i><i></i><i></i><i></i></div></div>
   <div class="pCoach"><small>${t('动作示范','Coach','お手本')}</small><svg aria-hidden="true"></svg></div>
   <div class="pSide"><small>${t('下一拍','Up next','次の動き')}</small><div class="pUpcoming"></div><strong></strong><span></span></div>
   <div class="pJudge"></div>
   <div class="pPads">${pads.map((p,i)=>`<button data-pad="${1<<i}"><kbd>${lift?'SPACE':keys[i]}</kbd> <b>${p}</b></button>`).join('')}</div>
   <div class="pCover" role="status"><div><small></small><strong></strong><p></p></div></div>
  </div>
  <div class="pFoot">
   <div class="pInfo">${lift?'':`<div class="pLegend">${Object.entries(actions).map(([k,v])=>`<span>${glyph(k)}${v}</span>`).join('')}</div>`}
    <span class="pHint">${hint}</span><b class="pHelp"></b></div>
   <div class="pControls">
    <div class="pInputs"><button data-input="follow">${t('跟练','Follow','まねる')}</button><button data-input="tap">${t('打拍','Tap','タップ')}</button></div>
    ${lift?'':`<div class="pLevels">${lengths.map((v,i)=>`<button data-level="${i}">${v}</button>`).join('')}</div>`}
    <button data-reset aria-label="${label}" title="${label}">${icon('records',18)} ${label}</button>
    <button data-start></button>
   </div>
  </div>
 </main>`
 const root=app.querySelector('.beatPulse'),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)]
 const scene=q('.pScene'),stage=createStage(q('canvas'),mode),coach=createPulseCoach(q('.pCoach svg'),mode,accessory)
 const time=q('.pClock span'),progress=q('.pMeter i'),section=q('.pLead span'),cue=q('.pLead strong')
 const next=q('.pUpcoming'),future=q('.pSide strong'),sub=q('.pSide span'),dots=all('.pDots i')
 const grade=q('.pJudge'),main=q('[data-start]'),padBtns=all('[data-pad]')
 let state='idle',elapsed=0,origin=0,frame=0,disposed=false,lock=null,lastGrade=-1,lastKind=''
 let finishRound
 let held=0,frozen=0
 const inputs=new Map()
 const seconds=()=>state==='playing'?Math.min(song.end,clock()-origin):elapsed
 function resize(){
  const {width,height}=scene.getBoundingClientRect()
  root.classList.toggle('pNarrow',width<=740&&height>width*.73)
  stage.size()
  draw(seconds())
 }
 const observer=new ResizeObserver(resize)
 function showAudio(){
  const b=q('[data-audio]')
  b.innerHTML=icon(muted?'mute':'sound')
  b.title=muted?t('打开音乐','Sound on','音楽オン'):t('关闭音乐','Mute','ミュート')
  b.setAttribute('aria-label',b.title)
 }
 function settings(){
  finishRound=undefined
  song=pulseChart(mode,level,tap)
  judge=pulseJudge(song)
  elapsed=held=frozen=0;inputs.clear()
  lastGrade=-1;grade.hidden=true
  root.dataset.inputMode=tap?'tap':'follow'
  all('[data-level]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.level===level))
  all('[data-input]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.input==='tap')===tap))
  padBtns.forEach(b=>{b.disabled=!tap})
  text(q('.pClock b'),fmt(Math.round(song.end)))
  text(q('.pHelp'),tap?(lift?t('空格或触屏，跟着鼓点玩','Use Space or touch','スペースまたはタップ'):t('按 D F J K 或点下方按键，双格一起按','D F J K or tap below. Hit pairs together.','D F J K またはタップ。同時押しあり。')):lift?t('长条轻提，空白放松','Lift on the bar, relax in the gap','バーで締め、間でゆるめる'):t('跟教练做，只记时长','Mirror the coach · Time only','お手本に合わせる・時間のみ記録'))
  if(lift){
   text(q('.pHint'),tap?t('手指挑战，黄圈点一下，蓝条按住。','Fingers only. Tap gold rings, hold blue bars.','指だけで操作。黄色はタップ、水色は長押し。'):hint)
  }
  change('idle')
 }
 function change(s){
  state=s;root.dataset.state=s
  const playing=s==='playing'
  main.innerHTML=icon(playing?'pause':'play',18)+(playing?t('暂停','Pause','一時停止'):s==='paused'?t('继续','Resume','再開'):s==='done'?t('再来一次','Replay','もう一度'):tap?t('开始打拍','Play','プレイ'):t('开始跟练','Start','スタート'))
  if(!playing)draw(elapsed)
 }
 function draw(now){
  const idle=state==='idle',beat=now/song.tick+1e-9
  const notes=noteWindow(song.notes,beat,lift?16:6)
  const index=sectionIndex(song.sections,beat),phase=song.sections[index].name
  if(level&&!tap&&!idle){
   const up=song.sections[index+1]
   const line=up?Math.ceil((up.beat-beat)*song.tick)+t(' 秒后 · ','s to ','秒後・')+phases[up.name]:phases.cool
   text(q('.pHelp'),line)
  }
  const current=notes.find(n=>beat>=n.beat&&beat<n.beat+(n.hold||.74))
  let last
  for(const n of notes){if(n.beat>beat)break;last=n}
  const upcoming=notes.find(n=>n.beat>beat)
  const p=upcoming?Math.ceil(upcoming.beat-beat):0
  const prep=beat<4
  // Keep the headline steady between back-to-back steps. The separate
  // preview always shows the next move. A lift ends with an explicit rest.
  const countdown=t('准备 ','Ready ','準備 ')+Math.ceil(4-beat)
  const intro=lift?(tap?t('跟鼓点打拍','Tap the beat','リズムに乗る'):t('坐稳，放松','Sit & relax','楽に座る')):t('先从左脚开始','Left foot first','左足から')
  const release=lift&&current?.kind==='lift'
  const rest=tap?releaseCue:breathe
  const between=last&&beat-last.beat<Math.max(2,last.hold)?move(last,tap):
     !upcoming?t('慢慢停下','Slow down','ゆっくり停止'):tap?t('等待','Wait','待つ'):t('回到中间','Center','中央へ')
  const target=idle?intro:prep?countdown:current?move(current,tap):lift?rest:between
  text(cue,target);text(section,idle&&level?t('趣味燃脂','Dance cardio','有酸素リズム')+' · '+lengths[level]:phases[phase])
  text(time,fmt(state==='done'?Math.round(song.end):Math.floor(now)))
  progress.style.transform='scaleX('+now/song.end+')'
  dots.forEach((d,i)=>d.classList.toggle('pOn',!idle&&Math.floor(beat)%4===i))
  const kind=release?'release':upcoming?.kind||''
  if(lastKind!==kind){next.innerHTML=kind?glyph(kind):'✓';lastKind=kind}
  const wait=release?Math.ceil(current.beat+current.hold-beat):p
  text(future,release?rest:upcoming?move(upcoming,tap):t('收尾','Finish','終了'))
  text(sub,tap&&!idle&&!release?'COMBO × '+judge.stats.combo:wait?wait+t(' 拍后',wait===1?' beat':' beats','拍後'):'')
  if(lift)text(padBtns[0].querySelector('b'),tap?t('打拍','Tap','タップ'):idle||prep?pads[0]:target)
  grade.hidden=now-lastGrade>.48||!tap
  padBtns.forEach((b,i)=>b.classList.toggle('pActive',!!((held|(!tap&&current?.lane))&(1<<i))))
  const liftPreview=idle&&lift?(tap?[{beat:.6,lane:1,hold:2,kind:'lift'},{beat:4,lane:1,hold:0,kind:'dot'}]:[{beat:.65,lane:1,hold:4,kind:'lift'}]):null
  stage.draw(beat,idle?(lift?liftPreview:preview):notes,held,idle||state!=='playing')
  coach({beat,now,notes,calm:idle||beat<3.35||state==='done'||(lift&&tap)})
 }
 function feedback(result,now){
  if(!result)return
  text(grade,result.toUpperCase());grade.dataset.result=result
  lastGrade=now;audio.hit(result!=='miss')
 }
 function loop(){
  if(disposed||state!=='playing')return
  const now=seconds()
  if(tap)feedback(judge.advance(now),now)
  if(now>=song.end){finish();return}
  draw(now);frame=requestAnimationFrame(loop)
 }
 async function keepScreen(){
  try{
   const handle=await navigator.wakeLock?.request('screen')
   if(disposed||state!=='playing'||lock)await handle?.release()
   else lock=handle
  }catch{}
 }
 function stop(){
  cancelAnimationFrame(frame);audio.pause()
  lock?.release().catch(()=>{});lock=null
 }
 function message(s,v,d){
  text(q('.pCover small'),s);text(q('.pCover strong'),v);text(q('.pCover p'),d)
 }
 function finish(){
  finishRound?.();finishRound=undefined
  stop();elapsed=song.end;held=frozen=0;inputs.clear()
  const duration=Math.round(song.end-4*song.tick)
  if(tap){
   const {perfect,good,miss,best}=judge.stats
   message(t('最高连击','Best combo','最大コンボ')+' × '+best,t('命中 ','Hits ','ヒット ')+(perfect+good)+' / '+song.notes.length,`Perfect ${perfect}　Good ${good}　Miss ${miss}`)
  }else{
   const saved=recordActivity({id:'activity-timer',key:nonce(),when:Date.now(),seconds:duration,title:lift?t('坐姿律动','Seated rhythm','座位リズム'):title,complete:true})
   message(fmt(duration),t('跟练结束','Finished','終了'),saved?t('已在本机记录跟练时长','Time saved on this device','この端末に運動時間を記録しました'):t('未能保存时长','Could not save time','記録できませんでした'))
  }
  change('done')
 }
 function pause(){
  if(state!=='playing')return
  elapsed=seconds();stop()
  frozen|=held;held=0;inputs.clear()
  message(fmt(Math.floor(elapsed))+'  /  '+fmt(Math.round(song.end)),t('已暂停','Paused','一時停止'),frozen?t('先按住原来的键，再继续','Hold the same keys before resuming','元のキーを押してから再開'):phases[song.sections[sectionIndex(song.sections,elapsed/song.tick)].name])
  change('paused')
 }
 function start(){
  if(state==='playing')return pause()
  if(state==='done')settings()
  if(state==='idle')finishRound=beginBeat(lift?'lift':level?'quad-'+level*9:'quad')
  if(frozen)judge.up(elapsed,frozen&~held)
  frozen=0
  origin=clock()-elapsed
  change('playing');audio.start(elapsed,song.bpm,mode,muted,song.totalBeats);keepScreen();loop()
 }
 function press(id,mask){
  if(!tap||!mask||inputs.has(id))return
  if(state==='paused'&&mask&frozen){inputs.set(id,mask);held|=mask;return}
  if(state!=='playing')return
  inputs.set(id,mask)
  if(held&mask)return
  held|=mask
  const now=seconds();feedback(judge.down(now,mask),now)
 }
 function release(id){
  const mask=inputs.get(id)
  if(!mask)return
  inputs.delete(id)
  if([...inputs.values()].includes(mask))return
  held&=~mask
  if(state==='playing'){
   const now=seconds();feedback(judge.up(now,mask),now)
  }
 }
 padBtns.forEach(b=>{
  b.onpointerdown=e=>{
   e.preventDefault();b.setPointerCapture(e.pointerId)
   press(e.pointerId,+b.dataset.pad)
  }
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>release(e.pointerId)
 })
 function keydown(e){
  if(e.metaKey||e.altKey||e.ctrlKey)return
  const key=lift?(e.code==='Space'?0:-1):keys.indexOf(e.code.slice(3))
  if(e.code==='Escape'){if(!e.repeat)pause();return}
  if(tap&&key>=0&&(state==='playing'||state==='paused'&&frozen)){
   e.preventDefault();if(!e.repeat)press(e.code,1<<key)
  }else if((e.code==='Space'||e.code==='Enter')&&(!e.target.closest?.('button')||e.target===main)){
   e.preventDefault();if(!e.repeat)start()
  }
 }
 const keyup=e=>release(e.code)
 function hidden(){if(document.hidden)pause()}
 main.onclick=start
 q('[data-audio]').onclick=()=>{muted=!muted;audio.mute(muted);showAudio()}
 q('[data-exit]').onclick=exit
 q('[data-reset]').onclick=()=>{stop();settings()}
 q('[data-full]').hidden=!document.fullscreenEnabled
 q('[data-full]').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{}
 }
 all('[data-input]').forEach(b=>b.onclick=()=>{tap=b.dataset.input==='tap';settings()})
 all('[data-level]').forEach(b=>b.onclick=()=>{
  level=Number(b.dataset.level)
  const url=new URL(location.href)
  if(level)url.searchParams.set('level',String(level*9))
  else url.searchParams.delete('level')
  if(location.protocol!=='file:')history.replaceState(history.state,'',url)
  settings()
 })
 window.addEventListener('keydown',keydown)
 window.addEventListener('keyup',keyup)
 document.addEventListener('visibilitychange',hidden)
 window.addEventListener('pagehide',pause)
 observer.observe(scene)
 showAudio();settings();resize()
 return {dispose(){
  disposed=true;stop();audio.dispose();observer.disconnect()
  document.removeEventListener('visibilitychange',hidden)
  window.removeEventListener('pagehide',pause)
  window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup)
  if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
 }}
}
