import {installed,packSize} from './model-packs.js'
import {pick} from './i18n.js'

export const rhythmLabel=()=>pick('音游模式','Rhythm','音ゲー')
// Packaged sizes in bytes. Use the same manifest for partial downloads and progress.
const sizes={'rhythm-city.webp':272012,'arcade.flac':129560,'skyline-100.mp3':1297863,'fireline-100.mp3':1537349,'relay-100.mp3':1024934,'flare-100.mp3':3420380}
const bytes=files=>files.reduce((total,name)=>total+sizes[name],0)
const mb=files=>(bytes(files)/1e6).toFixed(1)
const relay={audio:'relay',duration:'01:04',bpm:120,name:pick('脉冲接力','Pulse Relay','パルスリレー')}
const robinSongs=[
 ['cosmos',2648869,'02:45',100,116,pick('在银河中孤独摇摆','Sway to My Beat in Cosmos','銀河を独り揺蕩う')],
 ['heart',3236102,'03:22',80,74,pick('使一颗心免于哀伤','If I Can Stop One Heart From Breaking','傷つく誰かの心を守ることができたなら')],
 ['hope',3681228,'03:50',128,206,pick('希望有羽毛和翅膀','Hope Is the Thing With Feathers','翼の生えた希望')],
 ['wind',1983160,'02:04',124,102,pick('唯有追赶风的方向','Only By Chasing the Wind','風を追いかけて')]
].map(([key,size,duration,bpm,count,name],i)=>{
 const id='robin-'+key
 sizes[id+'-100.mp3']=size
 return {id,robin:true,name,title:name,number:'0'+(i+5),bpm,duration,count,
  challenge:pick('知更鸟','Robin','ロビン')+' · <em>'+count+'</em> '+pick('拍','beats','拍')}
})
const tracks=[
 ...robinSongs,
 {id:'skyline',number:'01',duration:'00:54',mb:mb(['skyline-100.mp3']),bpm:100,
  title:pick('工位勾脚','Seated toe raises','座ってつま先上げ'),
  challenge:pick('工位勾脚 <em>100</em> 次','<em>100</em> seated toe raises','座ってつま先上げ <em>100</em> 回'),
  name:pick('逆光宣言','Skyline Oath','逆光宣言')},
 {id:'fireline',number:'02',duration:'01:04',mb:mb(['fireline-100.mp3']),bpm:120,
  title:pick('坐姿举拳','Seated fist lifts','座って拳上げ'),
  challenge:pick('坐姿举拳 <em>96</em> 次','<em>96</em> seated fist lifts','座って拳上げ <em>96</em> 回'),
  name:pick('赤焰脉冲','Fireline','赤炎パルス')},
 {...relay,id:'hiit',number:'03',title:'HIIT',
  challenge:pick('HIIT · <em>3</em> 轮冲刺','HIIT · <em>3</em> rounds','HIIT · <em>3</em> ラウンド')},
 {id:'flare',number:'04',duration:'03:34',bpm:148,name:pick('耀斑','Flares','耀斑'),title:pick('耀斑','Flares','耀斑'),
  challenge:pick('燃动拳击 · <em>3</em> 关','Beat Boxing · <em>3</em> stages','ボクシング · <em>3</em> 面')},
 {...relay,id:'remix',number:'LAB',title:pick('动作混音','Remix','リミックス'),
  challenge:pick('动作混音 · <em>100</em> 选 1','Remix · <em>100</em> moves','リミックス · <em>100</em> 種類')}
]
export function comet(left){
 // Two different silhouettes and expressions, readable without colour.
 const ears=left?'M15 21L12 4 28 13M37 13L53 4 50 23':'M19 20Q5 -2 21 4L29 17M36 18Q46 -6 53 6L47 23'
 return `<svg viewBox="0 0 64 64" aria-hidden="true">
 <g fill="var(--accent)" stroke="#211747" stroke-width="3.6" stroke-linejoin="round">
  <path d="${ears}"/><ellipse cx="32" cy="34" rx="26" ry="23"/>
  <rect x="1" y="26" width="9" height="17" rx="4"/><rect x="54" y="26" width="9" height="17" rx="4"/>
 </g>
 <path d="M17 21Q24 14 37 16" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <rect x="12" y="25" width="40" height="20" rx="10" fill="#211747"/>
 <path d="${left?'M21 32v6m11 -6v6':'M17 32l5 3-5 3m11 -6l5 3-5 3'}" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.8"/>
 <path d="M40 45l1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="#fff"/></svg>`
}

const labName=()=>pick('课程实验室','Course Lab','コースラボ')
function labArt(){
 return `<span class="labArt" aria-hidden="true"><i>${comet(true)}</i><i>${comet(false)}</i></span>`
}
const city='rhythm-city.webp'
const media=track=>track.auto?[city,'arcade.flac']:[city,'arcade.flac',(track.audio||track.id)+'-100.mp3']
// Existing installations can keep using the full-size files offline.
const legacy={[city]:'rhythm-city.jpg','arcade.flac':'arcade.wav'}
function download(icon,mb){
 return icon('download',18)+pick('下载并进入','Download & play','ダウンロード')+' · '+mb+' MB'
}
export function modeGuide(icon){
 const mode=(level,title,detail,key)=>`<button class="homePath" data-op="${key}">
  <i>${level}</i><span><strong>${title}</strong><small>${detail}</small></span>${icon('play',14)}</button>`
 return `<section class="modeGuide" aria-label="${pick('三种玩法','Three ways to train','3つの楽しみ方')}">
  ${mode('01',pick('简单入门','Start easy','かんたん入門'),pick('坐在椅子上，跟练 5 分钟','5 min of seated stretches','椅子に座って5分'),'guideEasy')}
  ${mode('02',pick('进阶训练','Level up','ステップアップ'),pick('开合跳与心肺间歇','Cardio intervals with jumping jacks','ジャンプで心肺トレーニング'),'guideHard')}
  <div class="beatHome">
   <div class="homeBeams" aria-hidden="true">${labArt()}</div>
   <div class="homeTag">03　${pick('娱乐玩法','Play to the beat','リズムゲーム')}</div>
   <strong>AniGym <em>BEAT</em></strong>
   <p>${pick('跟着双轨音符运动，或用自己的音乐和模型开局。','Move to two lanes of notes, or bring your own song and 3D coach.','2レーンでリズム運動。自分の曲やモデルでも遊べます。')}</p>
   <div class="homeCTAs">
    <button data-op="beatShelf">${icon('music',16)}${pick('选歌开练','Choose a song','曲を選ぶ')}</button>
    <button data-op="rhythm" data-track="auto">${pick('自定义 BEAT','Custom BEAT','カスタム BEAT')} →</button>
   </div>
  </div>
 </section>`
}

export function labCard(icon){
 return `<section class="labPair" aria-label="${labName()}">
  <h3 class="labName">${labName()} <b>NEW</b></h3>
  <button class="labCreate" data-op="rhythm" data-track="auto">${icon('music',20)} ${pick('用自己的音乐编排跟练','Create with your music','自分の曲で作成')} <span>${pick('本地识别节拍','Local beat detection','端末で拍を検出')} →</span></button>
  <button class="labPulse" data-op="rhythm" data-track="quad"><strong>${pick('四档律动','Four lanes','4レーン')}</strong><span>${pick('踏步 · 出拳 · 微蹲 · 最长 27 分钟','Step · Punch · Duck · Up to 27 min','ステップ・パンチ・回避・最長27分')} ↗</span></button>
  <button class="labPulse labLift" data-op="rhythm" data-track="lift"><strong>${pick('提肛音游','Pelvic floor rhythm','骨盤底リズム')}</strong><span>${pick('坐姿 · 轻提放松 · 1 分钟','Seated · 1 minute','座位・1分')} ↗</span></button>
  ${tracks.map(track=>`<button class="courseLab" data-op="rhythm" data-track="${track.id}">
   <span class="labCopy">
    <span class="labName">${track.robin?pick('知更鸟 · 晴歌','Robin · Sunny Song','ロビン・晴歌')+'　0'+(Number(track.number)-4)+'<small class="robinPack">　+ 3D '+packSize('robin')+'</small>':track.id==='remix'?pick('实验 · 自选动作','LAB · Free pick','実験 · 動作を選ぶ'):'TRACK '+track.number+'　'+rhythmLabel()}</span>
    <strong>${track.robin?track.name:track.challenge}</strong>
    <span class="labMeta">${icon('music',16)}${track.robin?track.count+pick(' 拍',' beats',' 拍'):track.name} · ${track.bpm} BPM · ${track.duration}</span>
   </span>
   ${labArt()}
   <span class="labAction">${download(icon,mb(media(track)))}</span>
  </button>`).join('')}
 </section>`
}

// Only look up local keys on the Themes page. Bump the version when replacing media.
const cacheName='anigym-rhythm-v1'
const url=name=>{
 const src=new URL(name.startsWith('rhythm-city.')?name:'audio/'+name,import.meta.url)
 if(name==='flare-100.mp3')src.searchParams.set('mix','vocal1')
 if(name.startsWith('fireline-'))src.searchParams.set('mix','2')
 return src.href
}
const temporary=new Map()
// Cache Storage may be unavailable, full or stalled. Never block play on writes.
async function optional(read){
 let timer
 try{
  return await Promise.race([read(),new Promise(resolve=>{timer=setTimeout(()=>resolve(null),1500)})])
 }catch{return null}
 finally{clearTimeout(timer)}
}
const storage=()=>optional(()=>caches.open(cacheName))
function showLabNotes(root,trackId){
 // Cosmetic only. On a flaky connection keep the built-in artwork and let
 // downloads, retry controls and the cache check proceed independently.
 import('./beat-note-picker.js').then(({paintLabNotes})=>paintLabNotes(root,trackId)).catch(()=>{})
}
export async function updateLabStatus(pair,icon){
 showLabNotes(pair)
 if(pair.querySelector('.robinPack'))installed('robin').then(saved=>{if(saved)pair.querySelectorAll('.robinPack').forEach(el=>el.remove())})
 const cache=await storage()
 const keys=cache&&await optional(()=>cache.keys())
 const saved=new Set(keys?.map(key=>key.url))
 for(const track of tracks){
  const action=pair.querySelector('[data-track="'+track.id+'"] .labAction')
  const missing=media(track).filter(name=>!temporary.has(name)&&!saved.has(url(name))&&!(legacy[name]&&saved.has(url(legacy[name]))))
  action.innerHTML=missing.length?download(icon,mb(missing)):icon('play',16)+pick('进入课程','Open course','コースを開く')
 }
}

// Remove only the retired slow renders, including both versions of Fireline.
// Keep the current original mixes, effects and stage for offline reuse.
let cleaned=false
async function cleanSlowMixes(cache){
 if(!cache||cleaned)return
 const keys=await optional(()=>cache.keys())
 if(!keys)return
 cleaned=true
 const old=new Set()
 for(const track of tracks)for(const rate of [50,75]){
  const src=url(track.id+'-'+rate+'.mp3')
  old.add(src)
  old.add(src.split('?')[0])
 }
 for(const key of keys)if(old.has(key.url))cache.delete(key).catch(()=>{})
}
function remember(cache,name,blob){
 temporary.set(name,blob)
 if(!cache)return
 const src=url(name)
 cache.put(src,new Response(blob)).then(()=>{
  if(temporary.get(name)===blob)temporary.delete(name)
  if(name==='fireline-100.mp3')return cache.delete(src.split('?')[0])
 }).catch(()=>{})
}
const usable=blob=>blob?.size>0&&!blob.type.includes('html')
async function downloadBlob(name,signal,report){
 const response=await fetch(url(name),{signal,priority:name===city?'low':'auto'})
 const type=response.headers.get('Content-Type')||''
 if(!response.ok||type.includes('html'))throw Error(name)
 if(!response.body?.getReader)return response.blob()
 const total=Number(response.headers.get('Content-Length'))||sizes[name]
 const reader=response.body.getReader(),chunks=[]
 let loaded=0
 for(;;){
  const {value,done}=await reader.read()
  if(done)break
  chunks.push(value)
  loaded+=value.byteLength
  report(Math.min(loaded/total,1))
 }
 return new Blob(chunks,{type})
}
async function loadAssets(files,assets,signal,onProgress,onCity){
 const cache=await storage()
 signal.throwIfAborted()
 cleanSlowMixes(cache)
 async function load(name,report){
  let blob=temporary.get(name)
  if(!blob&&cache)blob=await optional(async()=>{
   const hit=await cache.match(url(name))||legacy[name]&&await cache.match(url(legacy[name]))
   return hit?.blob()
  })
  signal.throwIfAborted()
  if(!usable(blob)){
   blob=await downloadBlob(name,signal,report)
   signal.throwIfAborted()
   if(!usable(blob))throw Error(name)
   remember(cache,name,blob)
  }
  return blob
 }
 // The stage is decorative. It can arrive after the count-in or fail offline.
 load(city,()=>{}).then(onCity,()=>{})
 const received=new Map()
 await Promise.all(files.map(async name=>{
  const report=fraction=>{
   received.set(name,fraction*sizes[name])
   onProgress(files.reduce((sum,key)=>sum+(received.get(key)||0),0))
  }
  assets.set(name,await load(name,report))
  report(1)
 }))
}

let styles
function loadStyles(){
 if(!styles)styles=new Promise((resolve,reject)=>{
  // Fetch nested imports on entry, without a chain of network round trips.
  for(const part of ['arms','shoes','chart','audio','stretch','moves']){
   const preload=document.createElement('link')
   preload.rel='modulepreload'
   preload.href=new URL('./rhythm-'+part+'.js',import.meta.url)
   document.head.append(preload)
  }
  const link=document.createElement('link')
  link.rel='stylesheet'
  link.href=new URL('./rhythm.css',import.meta.url)
  link.onload=()=>resolve()
  link.onerror=()=>{link.remove();styles=null;reject(Error('rhythm.css'))}
  document.head.append(link)
 })
 return styles
}

export function enterLab(app,options){
 if(['quad','lift'].includes(options.trackId)){
  let closed=false,player
  app.innerHTML=`<main class="labLoader"><strong>AniGym BEAT</strong><button data-cancel>${pick('返回','Back','戻る')}</button></main>`
  app.querySelector('[data-cancel]').onclick=options.exit
  const style=document.createElement('link')
  style.rel='stylesheet'
  style.href=new URL('./beat-pulse.css',import.meta.url)
  const ready=new Promise((ok,fail)=>{style.onload=ok;style.onerror=fail})
  document.head.append(style)
  Promise.all([import('./beat-pulse.js'),ready]).then(([mod])=>{
   if(!closed)player=mod.mountPulse(app,options)
  }).catch(error=>{
   console.warn('Pulse stage',error)
   if(!closed&&app.querySelector('.labLoader strong'))app.querySelector('.labLoader strong').textContent=pick('加载失败，请刷新重试','Reload to retry','再読み込みしてください')
  })
  return ()=>{closed=true;player?.dispose();style.remove()}
 }
 const track={...(tracks.find(t=>t.id===options.trackId)||tracks.find(t=>t.id==='skyline'))}
 if(options.trackId==='auto'){
  let closed=false,dispose
  app.innerHTML=`<main class="labLoader">${labArt()}<strong>AniGym BEAT</strong><button data-cancel>${pick('返回','Back','戻る')}</button></main>`
  app.querySelector('[data-cancel]').onclick=options.exit
  showLabNotes(app.querySelector('.labLoader'),'auto')
  Promise.all([import('./beat-composer.js'),loadStyles()]).then(([{mountComposer}])=>{
   if(!closed)dispose=mountComposer(app,options,openTrack)
  }).catch(error=>{
   if(closed)return
   console.warn('Beat composer',error)
   app.querySelector('strong').textContent=pick('编辑器加载失败，请刷新重试','Reload to retry','再読み込みしてください')
  })
  return ()=>{closed=true;dispose?.()}
 }
 return openTrack(app,options,track)
}
function openTrack(app,options,track){
 const files=media(track).filter(name=>name!==city),assets=new Map()
 const controller=new AbortController()
 const {signal}=controller
 let game,timer,background
 app.innerHTML=`<main class="labLoader">
  ${labArt()}<strong>${labName()} · ${track.name}</strong>
  <p role="status">${pick('正在准备音游资源…','Loading rhythm course…','音ゲーを準備中…')} <span aria-hidden="true">0%</span></p>
  <progress aria-label="${labName()}" max="${bytes(files)}" value="0"></progress>
  <div><button data-cancel>${track.auto?pick('返回编排','Edit','編集に戻る'):pick('返回主题推荐','Back to Themes','テーマに戻る')}</button>
  <button data-retry hidden>${pick('重试','Retry','再試行')}</button></div>
 </main>`
 const loader=app.querySelector('.labLoader'),progress=loader.querySelector('progress')
 showLabNotes(loader,track.id)
 const percent=app.querySelector('[role=status] span')
 const retry=app.querySelector('[data-retry]')
 app.querySelector('[data-cancel]').onclick=options.exit
 // A reload can also recover a failed dynamic import from the browser's module map.
 retry.onclick=track.auto?options.exit:()=>location.reload()
 async function start(){
  try{
   // A slow connection can take longer than 45s. Only time out a stalled load.
   let stalled
   const deadline=new Promise((_,reject)=>{stalled=()=>reject(new Error('Course download stalled'))})
   function report(value){
    if(signal.aborted)return
    clearTimeout(timer)
    timer=setTimeout(stalled,45000)
    progress.value=value
    const label=Math.min(99,Math.floor(progress.position*100))+'%'
    if(percent.textContent!==label){
     percent.textContent=label
     game?.loading(label)
    }
   }
   report(0)
   const panel=Promise.all([import('./rhythm.js'),loadStyles(),track.robin?import('./rhythm-robin.js'):null]).then(([{mountRhythm},,dance])=>{
    if(signal.aborted)return
    game=mountRhythm(app,{...options,track,assets,dance})
    game.loading(percent.textContent)
    if(background)game.showCity(background)
   })
   const audio=loadAssets(files,assets,signal,report,blob=>{
    if(signal.aborted)return
    background=blob
    game?.showCity(blob)
   })
   await Promise.race([Promise.all([panel,audio]),deadline])
   if(!signal.aborted)game.ready()
  }catch(error){
   if(signal.aborted)return
   controller.abort()
   game?.dispose()
   game=null
   app.replaceChildren(loader)
   console.warn('Course Lab',error)
   app.querySelector('[role=status]').textContent=pick('课程资源加载失败，请检查网络后重试。','Could not load the course. Check your connection and retry.','読み込みに失敗しました。接続を確認してください。')
   progress.hidden=true
   retry.hidden=false
  }finally{clearTimeout(timer)}
 }
 start()
 return ()=>{clearTimeout(timer);controller.abort();game?.dispose()}
}
