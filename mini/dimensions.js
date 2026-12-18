import {t} from './i18n.js'
// One renderer per workout, driven by app.paint. Switching never resets a timer.
export const surface=()=>`<canvas hidden class="coach3d" tabindex="0" aria-label="${t('3D 示范，拖动旋转，双指或滚轮缩放')}"></canvas>`
export const toolbar=()=>`<div class="dimensionBar">
 <div class="dimensions" role="group" aria-label="${t('示范模式')}"><button data-dim="2" aria-pressed="true">2D</button><button data-dim="3" aria-pressed="false">3D</button></div>
 <span role="status" class="loadState"></span>
 <div hidden class="cameras" role="group" aria-label="${t('视角')}">${[t('正面'),t('侧面'),t('背面'),t('推荐')].map((n,i)=>'<button data-cam="'+i+'">'+n+'</button>').join('')}</div>
</div>`
export function connect(stage,redraw,initial,save,toast){
 const box=stage.parentElement
 const svg=stage.querySelector('#motion')
 const buttons=box.querySelectorAll('[data-dim]')
 const cameras=box.querySelector('.cameras')
 const status=box.querySelector('.loadState')
 let canvas=stage.querySelector('canvas'),viewer,disposed=false,want=false,pending=false
 const onCamera=index=>cameras.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
 function sync(){
  const active=want&&!!viewer
  svg.style.display=active?'none':''
  stage.classList.toggle('spatial',active)
  canvas.hidden=!active;cameras.hidden=!active
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(want===(el.dataset.dim==='3'))))
  status.textContent=want&&pending?t('加载 3D 中 · 2D 继续播放'):''
 }
 function fail(error){
  if(disposed)return
  console.warn('3D demonstration unavailable',error)
  const notify=want
  viewer?.dispose();viewer=null
  const fresh=canvas.cloneNode(false)
  canvas.replaceWith(fresh);canvas=fresh
  pending=false;want=false;sync();redraw()
  if(notify)toast(t('3D 暂时不可用，已继续用 2D 示范'))
 }
 async function change(next){
  want=next
  if(!want||viewer){
   save(want);sync();redraw();return
  }
  if(pending){sync();return}
  pending=true;sync()
  try{
   const {createViewer}=await import('./lab/viewer.js')
   if(disposed)return
   const instance=await createViewer(canvas,fail,onCamera)
   if(disposed){instance.dispose();return}
   pending=false;viewer=instance
   if(want)save(true)
   sync();redraw()
  }catch(e){fail(e)}
 }
 buttons.forEach(el=>el.onclick=()=>change(el.dataset.dim==='3'))
 cameras.querySelectorAll('button').forEach(el=>el.onclick=()=>viewer?.view(Number(el.dataset.cam)))
 if(initial)change(true)
 return {
  frame(id,time,d,flip,lit,label){
   if(!want||!viewer||disposed)return false
   try{
    if(canvas.dataset.move!==id){
     canvas.dataset.move=id
     canvas.setAttribute('aria-label',label+` ${t('3D 示范，拖动旋转，双指或滚轮缩放')}`)
    }
    viewer.show(id,time,d,flip,lit)
    return true
   }catch(e){fail(e);return false}
  },
  close(){disposed=true;viewer?.dispose();viewer=null}
 }
}
