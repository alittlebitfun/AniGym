import {pick} from './i18n.js'

export const rhythmLabel=()=>pick('音游模式','Rhythm','音ゲー')
const tracks=[
 {id:'skyline',number:'01',duration:'00:54',mb:'5.6',bpm:100,
  title:pick('工位勾脚','Seated toe raises','座ってつま先上げ'),
  challenge:pick('工位勾脚 <em>100</em> 次','<em>100</em> seated toe raises','座ってつま先上げ <em>100</em> 回'),
  name:pick('逆光宣言','Skyline Oath','逆光宣言')},
 {id:'fireline',number:'02',duration:'01:04',mb:'6.7',bpm:120,
  title:pick('坐姿举拳','Seated fist lifts','座って拳上げ'),
  challenge:pick('坐姿举拳 <em>96</em> 次','<em>96</em> seated fist lifts','座って拳上げ <em>96</em> 回'),
  name:pick('赤焰脉冲','Fireline','赤炎パルス')}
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
const shared=['rhythm-city.jpg','arcade.wav']
const media=track=>[...shared,...[100,75,50].map(n=>track.id+'-'+n+'.mp3')]
function download(icon,mb){
 return icon('download',18)+pick('下载并进入','Download & play','ダウンロード')+' · '+mb+' MB'
}
export function labCard(icon){
 return `<section class="labPair" aria-label="${labName()}">
  <h3 class="labName">${labName()} <b>NEW</b></h3>
  ${tracks.map(track=>`<button class="courseLab" data-op="rhythm" data-track="${track.id}">
   <span class="labCopy">
    <span class="labName">TRACK ${track.number}　${rhythmLabel()}</span>
    <strong>${track.challenge}</strong>
    <span class="labMeta">${icon('music',16)}${track.name} · ${track.bpm} BPM · ${track.duration}</span>
   </span>
   ${labArt()}
   <span class="labAction">${download(icon,track.id==='skyline'?'7.2':'8.2')}</span>
  </button>`).join('')}
 </section>`
}

// Only look up local keys on the Themes page. Bump the version when replacing media.
const cacheName='anigym-rhythm-v1'
const url=name=>{
 const src=new URL(name.endsWith('.jpg')?name:'audio/'+name,import.meta.url)
 if(name.startsWith('fireline-'))src.searchParams.set('mix','2')
 return src.href
}
const temporary=new Map()
async function storage(){
 try{return await caches.open(cacheName)}catch{return null}
}
export async function updateLabStatus(pair,icon){
 const cache=await storage()
 const keys=await cache?.keys().catch(()=>[])
 const saved=new Set(keys?.map(key=>key.url))
 const has=name=>temporary.has(name)||saved.has(url(name))
 for(const track of tracks){
  const action=pair.querySelector('[data-track="'+track.id+'"] .labAction')
  if(media(track).every(has))action.innerHTML=icon('play',16)+pick('进入课程','Open course','コースを開く')
  else if(shared.every(has))action.innerHTML=download(icon,track.mb)
 }
}

async function loadAssets(files,signal,progress){
 const assets=new Map(),cache=await storage()
 for(const name of files){
  signal.throwIfAborted()
  const src=url(name)
  let blob=temporary.get(name)
  if(!blob){
   const entry=await cache?.match(src).catch(()=>null)
   if(entry)blob=await entry.blob()
  }
  if(!blob){
   const response=await fetch(src,{signal})
   if(!response.ok)throw Error(name)
   blob=await response.blob()
   if(!blob.size||blob.type.includes('html'))throw Error(name)
   // In private browsing or when storage is full, reuse the files for this tab.
   if(cache)await cache.put(src,new Response(blob)).catch(()=>temporary.set(name,blob))
   else temporary.set(name,blob)
   if(cache&&name.startsWith('fireline-'))await cache.delete(src.split('?')[0]).catch(()=>{})
  }
  assets.set(name,blob)
  progress.value=assets.size
 }
 return assets
}

let styles
function loadStyles(){
 if(!styles)styles=new Promise((resolve,reject)=>{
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
 const track=tracks.find(t=>t.id===options.trackId)||tracks[0]
 const files=media(track)
 const controller=new AbortController()
 const {signal}=controller
 let dispose
 app.innerHTML=`<main class="labLoader">
  ${labArt()}<strong>${labName()} · ${track.name}</strong>
  <p role="status">${pick('正在准备音游资源…','Loading rhythm course…','音ゲーを準備中…')}</p>
  <progress aria-label="${labName()}" max="${files.length}" value="0"></progress>
  <div><button data-cancel>${pick('返回主题推荐','Back to Themes','テーマに戻る')}</button>
  <button data-retry hidden>${pick('重试','Retry','再試行')}</button></div>
 </main>`
 const progress=app.querySelector('progress')
 const retry=app.querySelector('[data-retry]')
 app.querySelector('[data-cancel]').onclick=options.exit
 // A reload can also recover a failed dynamic import from the browser's module map.
 retry.onclick=()=>location.reload()
 async function start(){
  try{
   const [{mountRhythm},assets]=await Promise.all([import('./rhythm.js'),loadAssets(files,signal,progress),loadStyles()])
   if(!signal.aborted)dispose=mountRhythm(app,{...options,track,assets})
  }catch(error){
   if(signal.aborted)return
   controller.abort()
   console.warn('Course Lab',error)
   app.querySelector('[role=status]').textContent=pick('课程资源加载失败，请检查网络后重试。','Could not load the course. Check your connection and retry.','読み込みに失敗しました。接続を確認してください。')
   progress.hidden=true
   retry.hidden=false
  }
 }
 start()
 return ()=>{controller.abort();dispose?.()}
}
