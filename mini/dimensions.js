import {modelPacks,packSize,loadPack} from './model-packs.js'
import {pick,t} from './i18n.js'
import {kit3D,models3D,readModel3D,resolve3D,saveModel3D} from './characters.js'

export const modelCredit='<a href="https://sketchfab.com/3d-models/genshin-impact-nahida-1d8000bbbdf84b8087dbdd3f222826db" target="_blank" rel="noopener noreferrer" title="Genshin impact - Nahida · X9_YT">X9_YT</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>'
const label=id=>modelPacks[id]?pick(...modelPacks[id].names):id==='nahida'?pick('纳西妲','Nahida','ナヒーダ'):t(id==='male'?'男教练':'GPT 龙娘')
export function modelPicker(studio=false){
 const prompt=pick('选择 3D 教练','Choose 3D coach','3Dコーチを選択')
 return `<label class="coachPicker" title="${prompt}"${studio?'':' hidden'}>
  <span${studio?' id="coachName"':''}></span>
  <select data-coach3d aria-label="${prompt}">${models3D.map(id=>`<option value="${id}">${label(id)}${modelPacks[id]?' ↓ '+packSize(id):''}</option>`).join('')}</select>
 </label>`
}

// New requests may finish out of order. An obsolete load owns only its old
// canvas, and cannot redraw or discard a newer model. Never save link previews.
export function modelSwitcher(canvas,picker,{onCamera,loading,ready,failed,progress,avatar}){
 const select=picker.querySelector('select'),name=picker.querySelector('span')
 const preview=new URLSearchParams(location.search).get('coach')||select.dataset.defaultCoach
 const local=pick('我的模型','My model','マイモデル')
 if(avatar)select.add(new Option(local,'local'))
 select.value=avatar?'local':readModel3D(preview)
 let download,viewer,closed=false,token=0,pending=false,manual=false
 function release(){
  token++
  download?.abort();download=null
  viewer?.dispose();viewer=null
  const next=canvas.cloneNode(false)
  next.removeAttribute('data-move')
  canvas.replaceWith(next);canvas=next
  pending=false
 }
 function fail(error){
  if(closed)return
  release()
  failed(error)
 }
 async function load(){
  if(pending||viewer||closed)return
  const id=select.value
  const kit=kit3D(id,!manual&&preview==='male')
  name.textContent=id==='local'?local:id==='male'&&name.id?t(resolve3D(kit).label):label(id)
  const request=++token
  pending=true
  loading()
  try{
   const {createViewer}=await import('./lab/viewer.js')
   if(request!==token)return
   let packed=id==='local'?avatar:undefined
   if(modelPacks[id]){
    download=new AbortController()
    let last=-1
    packed=await loadPack(id,download.signal,n=>{
     if(request!==token||last===n)return
     last=n
     progress?.(n<100?pick('正在下载','Downloading','ダウンロード中')+' '+n+'%':t('正在准备教练模型…'))
    })
    if(request!==token)return
   }
   const instance=await createViewer(canvas,e=>{if(request===token)fail(e)},onCamera,kit,packed)
   if(request!==token){instance.dispose();return}
   viewer=instance;pending=false
   ready()
   if(request===token&&manual&&id!=='local'){
    saveModel3D(id)
    // After an explicit switch, reloading a preview follows the new choice.
    const url=new URL(location.href)
    if(url.searchParams.has('coach')){
     url.searchParams.delete('coach')
     history.replaceState(history.state,'',url)
    }
   }
  }catch(error){if(request===token)fail(error)}
 }
 select.onchange=()=>{
  manual=true
  release()
  load()
 }
 return {
  get canvas(){return canvas},get viewer(){return viewer},
  get pending(){return pending},get model(){return select.value},
  load,fail,
  close(){closed=true;token++;select.onchange=null;download?.abort();viewer?.dispose();viewer=null}
 }
}

// The workout clock and SVG coach remain independent of the active 3D model.
export const surface=()=>`<canvas hidden class="coach3d" tabindex="0" aria-label="${t('3D 示范，拖动旋转，双指或滚轮缩放')}"></canvas><small class="coachCredit" hidden>${modelCredit}</small>`
export const toolbar=()=>`<div class="dimensionBar">
 <div class="dimensions" role="group" aria-label="${t('示范模式')}"><button data-dim="2" aria-pressed="true">2D</button><button data-dim="3" aria-pressed="false">3D</button></div>
 ${modelPicker()}
 <span role="status" class="loadState"></span>
 <div hidden class="cameras" role="group" aria-label="${t('视角')}">${[t('正面'),t('侧面'),t('背面'),t('推荐')].map((n,i)=>'<button data-cam="'+i+'">'+n+'</button>').join('')}</div>
</div>`
export function connect(stage,redraw,initial,save,toast,avatar){
 const box=stage.parentElement
 const svg=stage.querySelector('#motion')
 const buttons=box.querySelectorAll('[data-dim]')
 const cameras=box.querySelector('.cameras')
 const status=box.querySelector('.loadState')
 const picker=box.querySelector('.coachPicker')
 const credit=stage.querySelector('.coachCredit')
 let want=false
 const onCamera=index=>cameras.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
 const model=modelSwitcher(stage.querySelector('canvas'),picker,{
  onCamera,avatar,
  progress(text){status.textContent=text},
  loading(){const replacing=stage.classList.contains('spatial');sync();if(replacing)redraw()},
  ready(){if(want)save(true);sync();redraw()},
  failed(error){
   console.warn('3D demonstration unavailable',error)
   const notify=want
   want=false;sync();redraw()
   if(notify)toast(t('3D 暂时不可用，已继续用 2D 示范'))
  }
 })
 function sync(){
  const active=want&&!!model.viewer
  svg.style.display=active?'none':''
  stage.classList.toggle('spatial',active)
  model.canvas.hidden=!active;cameras.hidden=!active
  picker.hidden=!want
  // Pack credits remain in the resource picker and studio details.
  credit.hidden=!active||model.model!=='nahida'
  if(credit.dataset.model!==model.model){
   credit.dataset.model=model.model
   credit.innerHTML=model.model==='nahida'?modelCredit:''
  }
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(want===(el.dataset.dim==='3'))))
  status.textContent=want&&model.pending?t('加载 3D 中 · 2D 继续播放'):''
 }
 function change(next){
  want=next
  if(want&&!model.viewer){
   if(model.pending)sync()
   else model.load()
  }else{
   save(want);sync();redraw()
  }
 }
 buttons.forEach(el=>el.onclick=()=>change(el.dataset.dim==='3'))
 cameras.querySelectorAll('button').forEach(el=>el.onclick=()=>model.viewer?.view(Number(el.dataset.cam)))
 if(initial)change(true)
 return {
  frame(id,time,d,flip,lit,label,beat){
   if(!want||!model.viewer)return false
   try{
    const {canvas,viewer}=model
    if(canvas.dataset.move!==id){
     canvas.dataset.move=id
     canvas.setAttribute('aria-label',label+` ${t('3D 示范，拖动旋转，双指或滚轮缩放')}`)
    }
    viewer.show(id,time,d,flip,lit,beat)
    return true
   }catch(e){model.fail(e);return false}
  },
  close:model.close
 }
}
