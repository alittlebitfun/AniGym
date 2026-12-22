import {movements,movement} from './movements.js'
import {t,pick} from './i18n.js'
import {leadIn,motionAt,remixStep} from './rhythm-chart.js'

export function movePicker(heading,track,preview){
 const select=heading.querySelector('[data-remix]')
 for(const category of new Set(movements.map(m=>m.category))){
  const group=document.createElement('optgroup')
  group.label=t(category)
  for(const m of movements)if(m.category===category)group.append(new Option(t(m.name),m.id))
  select.append(group)
 }
 select.value=track.move
 select.onchange=()=>{
  track.move=select.value
  const url=new URL(location.href)
  url.searchParams.set('move',track.move)
  history.replaceState(history.state,'',url)
  preview()
 }
 heading.querySelector('[data-beat=boost]').onclick=()=>{
  track.boost=!track.boost
  preview()
 }
}

export function moveMeta(heading,track,song,tap){
 const m=movement(track.move)
 const button=heading.querySelector('[data-beat=boost]')
 const faster=remixStep(m,true)<remixStep(m,false)
 button.disabled=!faster
 button.setAttribute('aria-pressed',String(faster&&track.boost))
 button.textContent=!m.period?pick('保持','Hold','キープ'):!faster?pick('稳拍','Steady','一定'):
  track.boost?pick('⚡ 加速','⚡ Boost','⚡ 加速'):pick('常速','Base','標準')
 const name=heading.querySelector('.beatMoveName')
 name.textContent=t(m.name)
 const step=song.blocks[0].step
 if(!step)return pick('保持姿势，音符只提示节拍','Hold the pose. Notes mark time only.','姿勢を保ち、音符は拍の目安に')
 const every=Number(step.toFixed(2))
 const cadence=pick(every+' 秒 / 次',every+' s / rep',every+' 秒 / 回')
 if(tap)return cadence
 return cadence+' · '+pick('跟随示范，量力而行','Follow at your own pace','無理のない範囲で')
}

export const flareParts=()=>[pick('全曲','Full','全曲'),pick('点火','Ignite','点火'),pick('追击','Chase','追撃'),pick('爆发','Blaze','全開')]
function flareCue(b,next,left,ready,tap){
 const stage=flareParts()[b.stage]
 const section=b.kind==='work'?'round'+b.stage:b.kind
 const badge=ready?'♫':left+'s'
 const soon=pick('接下来 · ','Next · ','次は · ')
 const cue=next&&soon+t(next.m.name)
 const label=ready?pick('准备','Ready','準備'):t(b.m.name)
 let hint
 if(ready)hint=soon+t(b.m.name)
 else if(next&&next.m.id!==b.m.id&&left<=3)hint=cue
 else if(b.power&&!tap)hint=b.rush?pick('一拍一拳，迅速回防','One per beat, snap back to guard','一拍ずつ打ち、すぐに戻す'):pick('转腰送肩，两拍一拳','Turn through the punch every two beats','腰を回し、二拍で一発')
 else if(b.power&&tap)hint=pick('注意反拍和双押','Watch for offbeats and pairs','裏拍と同時押しに注意')
 else if(b.kind==='outro')hint=pick('跟着尾音，左右轻踏到结束','Keep stepping gently as the music fades','余韻に合わせて最後まで軽く足踏み')
 else if(tap&&b.kind==='rest')hint=pick('留意下一拍','Watch for the next note','次の拍を待とう')
 else if(tap&&b.kind==='cool')hint=pick('收尾重音 · 双音同时按','Final accents · Hit pairs together','ラスト · ペアは同時押し')
 else if(tap&&b.kind==='piano')hint=pick('放慢节奏，跟着琴音打拍','Slow down with the piano','ピアノに合わせてゆっくり')
 else if(tap)hint=pick('跟随鼓点，双音同时按','Follow the beat. Hit pairs together.','拍に合わせて、ペアは同時押し')
 else if(b.kind==='intro')hint=pick('轻轻踏步热身','March gently to warm up','軽く足踏みで準備')
 else if(b.kind==='rest')hint=pick('轻松踏步，调整呼吸','March gently and breathe','軽く足踏みして呼吸を整えよう')
 else if(b.kind==='build')hint=pick('跟着鼓点逐渐加快脚步','Gradually pick up the pace','拍に合わせて少しずつ速く')
 else if(b.kind==='piano')hint=pick('放松肩膀，轻轻踏步','Relax your shoulders and march gently','肩の力を抜いて軽く足踏み')
 else if(b.kind==='cool')hint=pick('跟着尾音放松，调整呼吸','Let your breathing settle as the music fades','余韻に合わせて呼吸を整えよう')
 else if(b.kind==='work')hint=b.m.id==='3531'?pick('左右交替出拳，收回到脸旁','Alternate punches. Return to guard.','左右交互にパンチ、顔の横に戻そう'):
  b.m.id==='9107'?pick('左右侧点，双臂打开','Step out and open both arms','左右にステップして両腕を広げよう'):
  pick('左右交替提膝，手掌轻拍大腿','Alternate knees and tap your thigh','交互に膝を上げて太ももをタッチ')
 else hint=cue
 return {badge,label,hint,stage,section}
}

export function intervalCue(song,time,tap){
 const {block:b,next}=motionAt(song,time)
 const left=Math.ceil(b.end-time)
 if(song.flare)return flareCue(b,next,left,time<leadIn,tap)
 const exercise=t(b.m.name)
 const upcoming=next&&t(next.m.name)
 const stage=pick('第 '+b.stage+' 轮','Round '+b.stage,'第'+b.stage+'ラウンド')
 const soon=pick('下一项 · ','Next · ','次は · ')
 const march=t('原地踏步')
 const swap=next?.flip&&left<=3
 let badge=stage,label=exercise,hint=''
 if(time<leadIn){
  label=pick('准备','Ready','準備')
  hint=soon+exercise
 }else if(b.kind!=='work'){
  badge=left+'s'
  hint=next?soon+upcoming:pick('最后几拍，调整呼吸','Finish with easy steps','呼吸を整えよう')
 }else{
  badge=left+'s'
  if(song.auto&&upcoming&&left<=3)hint=soon+upcoming
  else if(swap)hint=pick('准备换侧','Switch sides soon','まもなく反対側へ')
  else if(next?.reverse&&left<=3)hint=pick('准备反向','Reverse soon','まもなく逆回転')
  else if(next?.kind==='rest'&&left<=3)hint=soon+march
  else if(!b.m.period)hint=pick('保持姿势，随节拍呼吸','Hold steady, breathe naturally','姿勢を保って自然に呼吸')
  else if(tap)hint=pick('按音符打拍，双音同时按','Tap to the music. Hit pairs together.','音符に合わせてタップ、ペアは同時押し')
  else if(b.step&&(time-b.at)>=b.cycles*b.step)hint=pick('放松，等待下一段','Rest until the next phrase','次のフレーズまで休憩')
  else if(b.flip)hint=pick('另一侧','Other side','反対側')
  else if(b.reverse)hint=pick('反向','Reverse','逆回転')
  else if(b.m.id==='9106')hint=pick('轻轻落地，也可改成侧点步','Land softly or step out','軽く着地、横ステップでもOK')
  else if(b.m.id==='1197')hint=pick('屈膝下蹲，跟拍起身','Squat and rise to the beat','しゃがんで拍に合わせて立つ')
  else if(b.m.id==='9107')hint=pick('跟拍向两侧交替点步','Step out on alternating sides','左右交互にステップ')
  else hint=pick('跟随示范，按自己的节奏完成','Follow at your own pace','無理のない範囲で')
 }
 return {badge,label,hint,stage}
}
