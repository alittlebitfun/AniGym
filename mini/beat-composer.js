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
    <input type="file" accept=".vrm,.glb,.zip,.pmx,.gltf,.bin,.png,.jpg,.jpeg,.bmp,.tga,.fbx" multiple hidden data-model>
    <input type="file" webkitdirectory multiple hidden data-folder>
    <div class="bmInfo"><strong>${pick('3D 教练','3D coach','3Dコーチ')} <small>${pick('可选','optional','任意')}</small></strong><button data-pick-folder>${pick('选文件夹','Folder','フォルダ')}</button><button data-avatar>＋ ${pick('导入模型','Import model','モデル読込')}</button></div>
    <p>${pick('可选 VRM、GLB（≤40 MB），或用 ZIP / 文件夹导入 PMX、glTF 或部分 FBX 7.4 及配套贴图（≤80 MB）。有多个 PMX 时默认选最大的文件。需有人形骨架和蒙皮，支持 PNG、JPEG 主贴图。','Pick a VRM or GLB (≤40 MB), or a ZIP / folder with PMX, glTF or supported FBX 7.4 and textures (≤80 MB). The largest PMX is selected. A skinned humanoid and PNG/JPEG diffuse maps are required.','VRM・GLB（40 MB まで）、または PMX・glTF・一部の FBX 7.4 と対応する画像を含む ZIP・フォルダ（80 MB まで）を選択。最大の PMX を使用。人型リグとスキン、PNG・JPEG の基本色画像が必要です。')}</p>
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
 function chooseModels(files){
  const list=Array.from(files).filter(f=>!f.name.startsWith('._')&&/\.(vrm|glb|zip|pmx|gltf|bin|png|jpe?g|bmp|tga|fbx|obj|usdz|pmd|blend)$/i.test(f.name))
  if(!list.length){clearModel();modelStatus.textContent=pick('未找到模型文件。','No model found.','モデルが見つかりません。');return}
  loadModel(list.length===1?list[0]:list)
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
   const primary=Array.isArray(f)?f.filter(x=>/\.(pmx|glb|vrm|gltf|fbx)$/i.test(x.name)).sort((a,b)=>b.size-a.size)[0]:f
   const notes=['✓ '+avatar.format+' · '+(primary?.name||'')]
   if(avatar.format==='FBX')notes.push(pick('简化骨架 · 固定表情','Simplified rig · static expression','簡易リグ・表情固定'))
   if(avatar.template)notes.push(pick('已还原教练运动服','Coach outfit restored','コーチのウェアを復元しました'))
   if(fingers<10)notes.push(pick('手指骨骼不全，出拳时可能无法完全握紧。','Some finger joints are missing. Fists may stay partly open.','指のボーンが不足しているため、拳を握りきれない場合があります。'))
   modelStatus.textContent=notes.join(' · ')
   $('[data-clear]').hidden=false
  }catch(error){
   if(signal.aborted)return
   const messages={
    'model-size':['单个模型限 40 MB，ZIP 解压前后及文件夹限 80 MB。','Max 40 MB per model, 80 MB per folder or ZIP before and after extraction.','モデルは 40 MB、フォルダと ZIP は展開前後とも 80 MB までです。'],
    pmx:['无法读取 PMX，请检查文件是否完整。','Check that the PMX file is complete.','PMX ファイルを確認してください。'],
    'pmx-texture':['PMX 缺少配套贴图，请选原始 ZIP 或包含模型和贴图的整个文件夹。','Missing PMX textures. Select the original ZIP or folder with the model and textures.','PMX のテクスチャがないため、元の ZIP またはフォルダ全体を選択してください。'],
    'pmx-image':['请将 PMX 的主贴图转换为 PNG 或 JPEG 并更新引用路径。','Convert PMX diffuse maps to PNG or JPEG and update the texture paths.','PMX の基本色画像を PNG または JPEG に変換してパスを更新してください。'],
    'fbx-texture':['缺少 FBX 贴图，请选含 textures 的原始 ZIP 或整个文件夹。','Select the original ZIP or folder containing the FBX and its textures.','FBX とテクスチャを含む ZIP またはフォルダ全体を選択してください。'],
    fbx:['暂不支持此 FBX 的骨架结构，请转换为带蒙皮和内嵌贴图的 GLB。','Merge FBX rigs and export a skinned GLB with embedded textures.','FBX の骨格を統合し、スキンと画像付き GLB に変換してください。'],
    'empty-model':['文件里没有模型网格，请重新导出可见的角色。','No mesh found. Export the visible character again.','メッシュがありません。キャラクターを表示して再出力してください。'],
    'skeleton-static':['有网格，未找到绑定到网格的骨骼和权重。请导出带蒙皮的人形模型。','No skinned mesh found. Export a humanoid with joints and skin weights.','スキンがありません。人型の骨とウェイトを含めて出力してください。'],
    skeleton:['有蒙皮，但无法识别完整的人体关节。请检查骨名，或导出已设置人形映射的 VRM。','Skin found. Check joint names or use a mapped humanoid VRM.','人型ボーンを特定できません。骨名を確認するか、人型設定済みの VRM をお使いください。'],
    hierarchy:['骨骼层级不连贯，请检查髋部、脊柱和四肢的父子关系。','Check the hip, spine and limb hierarchy.','腰・背骨・四肢の親子関係を確認してください。'],
    external:['请将 glTF、配套 .bin 和 PNG/JPEG 贴图按原路径打包为 ZIP，或内嵌到 GLB。','ZIP the glTF, .bin and PNG/JPEG textures with original paths or embed them in a GLB.','glTF、.bin と PNG/JPEG を元の構成で ZIP にまとめるか GLB に埋め込んでください。'],
    compressed:['请关闭几何压缩，贴图用 PNG 或 JPEG。','Disable mesh compression and use PNG or JPEG.','メッシュ圧縮を無効にし PNG または JPEG を使用してください。'],
    complexity:['模型过于复杂，请减少网格或缩小贴图。','Reduce mesh detail or texture size.','メッシュ数や画像サイズを減らしてください。'],
    'unsupported-model':['请选择 VRM、GLB 或含 PMX、glTF 和贴图的文件夹或 ZIP。','Choose a VRM, GLB or a folder or ZIP containing PMX or glTF and textures.','VRM・GLB、または PMX・glTF と画像の入った ZIP・フォルダを選択してください。'],
    'multi-model':['每个 ZIP 请只放一个模型及其配套文件。','Include one model per ZIP.','ZIP にはモデルを 1 つだけ入れてください。'],
    archive:['ZIP 无法读取，请检查目录结构并使用普通无密码 ZIP。','Check paths and use an unencrypted ZIP.','パスを確認し、暗号化なしの ZIP にしてください。']
   }
   modelStatus.textContent=pick(...(messages[error.message]||['无法读取模型，请检查文件是否完整。','Cannot read model. Check file integrity.','モデルを読み込めません。ファイルを確認してください。']))
  }finally{if(!signal.aborted)$('[data-play]').disabled=false}
 }
 $('[data-avatar]').onclick=()=>modelFile.click()
 const folder=$('[data-folder]')
 $('[data-pick-folder]').onclick=()=>folder.click()
 for(const input of [folder,modelFile])input.onchange=()=>{if(input.files.length)chooseModels(input.files);input.value=''}
 $('[data-clear]').onclick=clearModel
 $('[data-exit]').onclick=exit
 $('.bmFile').onclick=()=>file.click()
 file.onchange=()=>{if(file.files[0])read(file.files[0]);file.value=''}
 root.ondragover=e=>e.preventDefault()
 root.ondrop=e=>{
  e.preventDefault()
  const items=Array.from(e.dataTransfer.files)
  const audio=f=>f.type.startsWith('audio/')||/\.(mp3|m4a|wav|ogg|flac|aac|opus|webm)$/i.test(f.name)
  const song=items.find(audio),models=items.filter(f=>!audio(f))
  if(song)read(song)
  if(models.length)chooseModels(models)
 }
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
