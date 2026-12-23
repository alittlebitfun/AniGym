import {pick,t} from './i18n.js'
import {escapeText} from './custom.js'
import {importAudio,importModel} from './beat-import.js'
import {arrange,autoChart} from './rhythm-auto.js'

export function mountComposer(app,options,openTrack){
 const {icon,fmt,exit}=options
 const styles={full:pick('全身律动','Full body','全身'),seat:pick('坐姿轻练','Seated','座って'),box:pick('节奏拳击','Boxing','ボクシング')}
 const levels=[pick('轻松','Easy','軽め'),pick('适中','Normal','普通'),pick('进阶','Intense','強め')]
 const listen=pick('试听节拍','Check beat','拍を確認')
 const select=pick('选择音乐','Choose audio','曲を選ぶ')
 const root=document.createElement('main')
 root.className='beatMaker'
 root.innerHTML=`<div class="bmWrap">
  <div class="bmTop"><button data-exit aria-label="${pick('返回','Back','戻る')}">‹</button><div class="beatLogo">AniGym <span>BEAT</span></div><b>LOCAL MIX</b></div>
  <div class="bmGrid"><div class="bmControls">
   <h1>${pick('用自己的音乐跟练','Move to your music','自分の曲でトレーニング')}</h1>
   <p>${pick('音乐和模型仅在本机处理，退出编辑器后清除。','Audio and models stay on this device until you leave the editor.','曲とモデルはこの端末だけで処理し、終了すると消去されます。')}</p>
   <input type="file" accept="audio/*,.m4a,.mp3,.wav,.flac" hidden>
   <button class="bmFile">${icon('music',24)}<span>${select}</span><small>${pick('或拖入文件','or drop a file','またはドロップ')}</small></button>
   <div class="bmInfo"><small>12 s – 10 min · ≤ 60 MB</small><button data-demo>${pick('试用《脉冲接力》','Try Pulse Relay','サンプルで試す')}</button></div>
   <div role="status"></div>
   <div class="bmAvatar">
    <input type="file" accept=".vrm,.glb" hidden data-model>
    <div class="bmInfo"><strong>${pick('3D 教练','3D coach','3Dコーチ')} <small>${pick('可选','optional','任意')}</small></strong><button data-avatar>＋ ${pick('导入模型','Import model','モデル読込')}</button></div>
    <p>${pick('支持 40 MB 以内、贴图内嵌的 VRM 或 GLB。请用已绑定人形骨骼的站立 T 姿或 A 姿模型，GLB 骨骼用 Mixamo 或 VRoid 命名。长裙、披风可能穿模。','Choose a VRM or GLB up to 40 MB with embedded textures and an upright, rigged T or A pose. Use Mixamo or VRoid bone names for GLB. Long outfits may clip.','40 MB 以下、テクスチャ内蔵の VRM または GLB を選択。直立 T・A ポーズの人型リグが必要です。GLB は Mixamo・VRoid 骨名に対応。長い衣装は貫通する場合があります。')}</p>
    <div class="bmInfo"><span data-model-status aria-live="polite"></span><button hidden data-clear>${pick('移除','Remove','解除')}</button></div>
   </div>
   <h2>${pick('跟练方式','Style','スタイル')}</h2>
   <div class="bmGroup">${Object.entries(styles).map(([k,name])=>`<button data-style="${k}" aria-pressed="${k==='full'}">${name}</button>`).join('')}</div>
   <h2>${pick('运动强度','Intensity','強度')}</h2>
   <div class="bmGroup">${levels.map((name,i)=>`<button data-level="${i+1}" aria-pressed="${i===1}">${name}</button>`).join('')}</div>
   <div class="bmChecks"><label><input type="checkbox" data-compact>${pick('小幅度动作','Compact moves','小さな動き')}</label><label hidden><input type="checkbox" data-jumps>${pick('允许跳跃','Allow jumps','ジャンプあり')}</label></div>
   <details hidden><summary>${pick('校准节拍','Adjust beat','拍の調整')}</summary>
    <div class="bmAdjust"><label>BPM<input type="number" step=".01" min="60" max="200" required data-bpm></label>
    <label>${pick('偏移','Offset','ずれ')} (ms)<input type="number" step="1" min="-1000" max="1000" required data-phase></label>
    <button data-restore>${pick('还原','Reset','リセット')}</button></div>
    <div class="bmRates"><button data-half>½ BPM</button><button data-double>2× BPM</button></div>
    <button data-listen>${listen}</button>
   </details>
  </div>
  <section class="bmScore">
   <div class="bmInfo"><h2>${pick('动作编排','Routine','構成')}</h2><button disabled data-roll>↻ ${pick('换一版','Remix','再生成')}</button></div>
   <div class="bmEmpty"><div aria-hidden="true">${Array.from({length:31},(_,i)=>`<i style="height:${8+Math.abs(Math.cos(i*.45)*Math.sin(i*.12))*80}%"></i>`).join('')}</div>
   ${pick('选一首歌，生成整首双轨跟练','Choose music to create a two-lane routine','曲を選んで2レーンの構成を作成')}</div>
   <div class="bmResult" hidden>
    <p class="bmStats"></p>
    <div class="bmWave" aria-hidden="true"></div>
    <ol></ol>
    <button data-play>${icon('play',16)} ${pick('进入音游','Open player','プレイへ')}</button>
   </div>
  </section></div></div>`
 app.replaceChildren(root)
 const $=selector=>root.querySelector(selector)
 const file=$('[type=file]'),status=$('[role=status]'),bpm=$('[data-bpm]'),phase=$('[data-phase]')
 const settings={style:'full',level:2,seed:0,compact:false,jumps:false}
 let source,analysis,plan,generation=0,reading,stop,preview,avatar,loadingModel
 function stopPreview(){
  preview?.close().catch(()=>{})
  preview=null
  $('[data-listen]').textContent=listen
 }
 function cancel(){
  generation++
  reading?.abort()
  stopPreview()
 }
 function render(){
  stopPreview()
  const canJump=settings.style==='full'&&settings.level===3&&!settings.compact
  $('[data-jumps]').parentNode.hidden=!canJump
  settings.jumps=canJump&&$('[data-jumps]').checked
  const valid=!!analysis&&bpm.validity.valid&&phase.validity.valid
  $('details').hidden=!analysis
  $('[data-roll]').disabled=!valid
  $('[data-listen]').disabled=!valid
  $('.bmResult').hidden=!valid
  $('.bmEmpty').hidden=valid
  if(!analysis)return
  if(!valid){
   status.textContent=pick('请填写 60–200 BPM，偏移范围 ±1000 ms','Enter 60–200 BPM and ±1000 ms','60–200 BPM、±1000 ms で入力')
   return
  }
  status.textContent=analysis.confidence<.16?pick('节拍不够稳定，建议试听校准。','Weak pulse. Check the beat before playing.','拍が不安定です。試聴して調整してください。'):''
  $('[data-half]').disabled=+bpm.value<120
  $('[data-double]').disabled=+bpm.value>100
  plan=arrange({...analysis,anchors:+bpm.value===analysis.bpm?analysis.anchors:null,bpm:+bpm.value,phase:+phase.value/1000},settings)
  const {blocks,duration}=plan
  const count=blocks.reduce((n,b)=>n+b.cycles,0)
  $('.bmStats').textContent=fmt(Math.round(duration))+'　·　'+bpm.value+' BPM　·　'+count+pick(' 拍',' beats',' 拍')
  const {energy}=analysis
  $('.bmWave').innerHTML=Array.from({length:84},(_,i)=>{
   const from=Math.floor(i*energy.length/84),to=Math.ceil((i+1)*energy.length/84)
   const peak=Math.max(...energy.slice(from,to))
   const b=blocks.find(x=>x.end>i*duration/84)
   return `<i data-load="${b.effort}" style="height:${Math.max(5,peak*100)}%"></i>`
  }).join('')
  $('ol').innerHTML=blocks.map(b=>`<li><time>${fmt(Math.floor(b.at))}</time><i data-load="${b.effort}"></i><strong>${t(b.m.name)}</strong><span>× ${b.cycles}</span></li>`).join('')
  $('ol').scrollTop=0
 }
 function resetBeat(){
  bpm.value=analysis.bpm
  phase.value=Math.round(analysis.phase*1000)
  render()
 }
 function failure(message){
  cancel()
  source=analysis=plan=null
  status.textContent=message
  $('.bmFile span').textContent=select
  render()
 }
 async function read(input){
  cancel()
  const current=generation
  source=analysis=plan=null
  settings.seed=0
  render()
  status.textContent=pick('正在解码音乐…','Decoding…','デコード中…')
  try{
   reading=new AbortController()
   const {signal}=reading
   const f=input||await fetch(new URL('./audio/relay-100.mp3',import.meta.url),{signal}).then(r=>r.blob())
   if(current!==generation)return
   $('.bmFile span').textContent=input?f.name:pick('脉冲接力','Pulse Relay','パルスリレー')
   const result=await importAudio(f,{signal,onAnalyse(){
    status.textContent=pick('正在识别节拍，编排动作…','Finding beats and moves…','拍と動きを解析中…')
   }})
   if(current!==generation)return
   source=result.buffer
   analysis=result.analysis
   resetBeat()
  }catch(error){
   if(current!==generation)return
   const messages={
    'audio-size':pick('请选择 60 MB 以内的音乐','Choose a file up to 60 MB','60 MB 以下を選択'),
    duration:pick('请选择 12 秒至 10 分钟的音乐','Choose a 12 s to 10 min track','12 秒から 10 分の曲を選択'),
    worker:pick('无法启动分析，请刷新重试','Reload to retry analysis','再読み込みしてください'),
    'no-beats':pick('没找到清晰节拍，请换一首音乐','No clear beat. Try another song.','拍が見つかりません。曲を変更してください。')
   }
   failure(messages[error.message]||pick('无法读取，请尝试 MP3 或 WAV 文件','Cannot read file. Try MP3 or WAV.','MP3 または WAV をお試しください'))
  }
 }
 const modelFile=$('[data-model]'),modelStatus=$('[data-model-status]')
 function clearModel(){
  loadingModel?.abort()
  avatar=null
  modelStatus.textContent=''
  $('[data-clear]').hidden=true
  $('[data-play]').disabled=false
 }
 async function loadModel(f){
  clearModel()
  loadingModel=new AbortController()
  const {signal}=loadingModel
  $('[data-play]').disabled=true
  modelStatus.textContent=pick('检查人形骨骼…','Checking rig…','リグを確認中…')
  try{
   const result=await importModel(f,{signal})
   if(signal.aborted)return
   avatar=result
   // Warm up only after a valid local model has been selected. No model
   // data leaves the editor and the home page stays free of 3D downloads.
   if(!document.head.querySelector('link[data-beat-viewer]')){
    const link=document.createElement('link')
    link.dataset.beatViewer=''
    link.rel='modulepreload'
    link.href=new URL('./lab/viewer.js',import.meta.url)
    link.onerror=()=>link.remove()
    document.head.append(link)
   }
   const fingers=Object.keys(avatar.bones).filter(k=>k.endsWith('Distal')).length
   const notes=['✓ '+avatar.format+' · '+f.name]
   if(avatar.template)notes.push(pick('已还原教练运动服','Coach outfit restored','コーチのウェアを復元しました'))
   if(fingers<10)notes.push(pick('手指骨骼不全，出拳时可能无法完全握紧。','Some finger joints are missing. Fists may stay partly open.','指のボーンが不足しているため、拳を握りきれない場合があります。'))
   modelStatus.textContent=notes.join(' · ')
   $('[data-clear]').hidden=false
  }catch(error){
   if(signal.aborted)return
   modelStatus.textContent=error.message==='model-size'?pick('模型超过 40 MB','File exceeds 40 MB','40 MB を超えています'):
    ['skeleton','hierarchy'].includes(error.message)?pick('缺少完整的人形骨骼，请检查脊柱和四肢绑定。','Check the spine and limb bindings.','背骨と四肢の設定を確認してください。'):
    pick('读取失败，请使用内嵌 PNG 或 JPEG 贴图的未压缩人形模型。','Use an uncompressed rig with embedded PNG or JPEG textures.','PNG・JPEG 内蔵の非圧縮モデルを選んでください。')
  }finally{if(!signal.aborted)$('[data-play]').disabled=false}
 }
 $('[data-avatar]').onclick=()=>modelFile.click()
 modelFile.onchange=()=>{if(modelFile.files[0])loadModel(modelFile.files[0]);modelFile.value=''}
 $('[data-clear]').onclick=clearModel
 $('[data-exit]').onclick=exit
 $('.bmFile').onclick=()=>file.click()
 file.onchange=()=>{if(file.files[0])read(file.files[0]);file.value=''}
 root.ondragover=e=>e.preventDefault()
 root.ondrop=e=>{e.preventDefault();for(const f of e.dataTransfer.files)/\.(vrm|glb)$/i.test(f.name)?loadModel(f):read(f)}
 $('[data-demo]').onclick=()=>read()
 for(const key of ['style','level']){
  const choices=root.querySelectorAll('[data-'+key+']')
  for(const btn of choices)btn.onclick=()=>{
   settings[key]=key==='level'?+btn.dataset[key]:btn.dataset[key]
   for(const el of choices)el.setAttribute('aria-pressed',el===btn)
   render()
  }
 }
 $('[data-compact]').onchange=e=>{settings.compact=e.target.checked;render()}
 $('[data-jumps]').onchange=bpm.oninput=phase.oninput=render
 $('[data-restore]').onclick=resetBeat
 for(const [key,n] of [['half',.5],['double',2]])$('[data-'+key+']').onclick=()=>{
  bpm.value=(+bpm.value*n).toFixed(2)
  render()
 }
 $('[data-roll]').onclick=()=>{settings.seed++;render()}
 $('[data-listen]').onclick=()=>{
  if(preview)return stopPreview()
  const ctx=preview=new AudioContext()
  const song=ctx.createBufferSource(),start=ctx.currentTime+.08
  song.buffer=source
  song.connect(ctx.destination)
  // Cue the loudest eight-second excerpt instead of a possibly silent intro.
  const e=analysis.energy
  let from=0,score=-1
  for(let i=0;i+32<=e.length;i+=4){
   const sum=e.slice(i,i+32).reduce((a,b)=>a+b,0)
   if(sum>score){score=sum;from=i/4}
  }
  song.start(start,from,8)
  song.onended=()=>{if(ctx===preview)stopPreview()}
  const beat=plan.beat
  for(let x=(plan.blocks[0].at-from%beat+beat)%beat;x<8;x+=beat){
   const osc=ctx.createOscillator(),gain=ctx.createGain(),at=start+plan.align(from+x)-from
   if(at<start)continue
   osc.frequency.value=1150
   gain.gain.setValueAtTime(.42,at)
   gain.gain.exponentialRampToValueAtTime(.001,at+.06)
   osc.connect(gain).connect(ctx.destination)
   osc.start(at);osc.stop(at+.07)
  }
  $('[data-listen]').textContent=pick('停止试听','Stop','停止')
 }
 $('[data-play]').onclick=()=>{
  stopPreview()
  const pos=window.scrollY
  const titleChars=Array.from($('.bmFile span').textContent.replace(/\.[^.]+$/,''))
  const name=titleChars.length>14?titleChars.slice(0,13).join('')+'…':titleChars.join('')
  const title=styles[settings.style]
  const track={auto:true,id:'auto',number:'AUTO',name:escapeText(name),title,challenge:title,
   avatar,style:settings.style,buffer:source,bpm:+bpm.value,
   tip:plan.blocks.slice(0,3).map(b=>t(b.m.name)).join(' → '),
   makeSong:(speed,tap)=>autoChart(plan,speed,tap)}
  window.scrollTo(0,0)
  stop=openTrack(app,{...options,exit:()=>{
   stop?.();stop=null
   app.replaceChildren(root)
   window.scrollTo(0,pos)
  }},track)
 }
 return ()=>{cancel();clearModel();stop?.();source=analysis=plan=null}
}
