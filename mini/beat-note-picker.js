import {pick} from './i18n.js'
import {comet} from './course-lab.js'
import {orb} from './beat-orbs.js'
import {readSkins,saveSkins,prepareSkin} from './beat-skins.js'

const sides=['left','right']
function icon(skin,side){
 const custom=skin.style==='custom'&&skin[side]
 const node=document.createElement('span')
 node.className='noteIcon'
 node.dataset.side=side
 node.setAttribute('aria-hidden','true')
 if(custom){
  const img=new Image()
  img.alt=''
  img.src=custom
  node.append(img)
 }else{
  node.innerHTML=skin.style==='orbs'?orb(side==='left'?1:2):comet(side==='left')
 }
 return node
}

// Reuse the lane artwork on the shelf and loading screen, without adding the
// image picker or the player's stylesheet to the home page's critical path.
export function paintLabNotes(root){
 if(!root.isConnected)return
 const skin=readSkins()
 for(const art of root.querySelectorAll('.labArt')){
  for(const [i,slot] of [...art.children].entries()){
   const marker=icon(skin,sides[i]).firstElementChild
   if(marker.matches('img'))slot.replaceChildren(marker)
  }
 }
}

export function bindNotePicker(root){
 const trigger=root.querySelector('[data-beat=skins]')
 const dialog=document.createElement('dialog')
 dialog.className='noteDialog'
 dialog.setAttribute('aria-labelledby','noteTitle')
 root.append(dialog)
 let saved=readSkins()
 function render(){
  trigger.querySelector('.notePair').replaceChildren(...sides.map(side=>icon(saved,side)))
  root.querySelectorAll('.beatLane').forEach((lane,i)=>{
   const marker=icon(saved,sides[i]).firstElementChild
   lane.classList.toggle('orbLane',marker.classList.contains('beatOrb'))
   lane.classList.toggle('imageLane',marker.matches('img:not(.beatOrb)'))
   // Only the graphic changes. The chart owns these moving elements and their transforms.
   for(const slot of lane.querySelectorAll('.beatFall i'))slot.replaceChildren(marker.cloneNode(true))
  })
 }
 render()

 return function open(){
  const draft={...saved}
  if(draft.style==='theme')draft.style='robot'
  const presets={robot:pick('机器人','Bot','ロボ'),orbs:pick('能量球','Orbs','オーブ'),custom:pick('自定义','Custom','カスタム')}
  const laneLabels={left:pick('左轨','Left lane','左レーン'),right:pick('右轨','Right lane','右レーン')}
  const choose=pick('选择图片','Pick image','画像を選ぶ')
  const remove=pick('移除','Remove','削除')
  const swap=pick('交换左右','Swap sides','左右を交換')
  dialog.innerHTML=`<h2 id="noteTitle">${pick('音符外观','Note style','ノーツの見た目')}</h2>
   <div class="noteStyles">${Object.entries(presets).map(([key,name])=>`<button data-preset="${key}">${name}</button>`).join('')}</div>
   <div class="noteLanes">${sides.map(side=>`<section data-side="${side}">
    <strong>${laneLabels[side]}</strong>
    <button class="notePick" data-choose="${side}" aria-label="${laneLabels[side]} ${choose}">
     <span class="notePreview"></span><span>${choose}</span>
    </button>
    <input data-file="${side}" type="file" accept="image/png,image/webp,image/jpeg" hidden>
    <button data-clear="${side}" aria-label="${laneLabels[side]} ${remove}">${remove}</button>
   </section>`).join('')}
   <button data-note="swap" title="${swap}" aria-label="${swap}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.3" aria-hidden="true"><path d="M4 8h16l-4-4M20 16H4l4 4"/></svg></button></div>
   <p class="noteInfo">${pick('可单独换一轨。透明 PNG / WebP 能保留轮廓，也支持 JPG。单张最多 5 MB，贴图仅存于本机。','Change either lane. Transparent PNG / WebP keeps the shape. JPG works too. Up to 5 MB each, saved on this device.','片側だけでも変更できます。透過 PNG・WebP、JPG に対応。各 5 MB まで、端末内に保存します。')}</p>
   <p class="noteStatus" role="status"></p>
   <div class="noteActions"><button data-note="cancel">${pick('取消','Cancel','キャンセル')}</button>
    <button data-note="apply">${pick('应用','Apply','適用')}</button></div>`
  const find=selector=>dialog.querySelector(selector)
  const status=find('.noteStatus')
  function refresh(){
   for(const b of dialog.querySelectorAll('[data-preset]'))b.setAttribute('aria-pressed',String(b.dataset.preset===draft.style))
   sides.forEach(side=>{
    find(`[data-side=${side}] .notePreview`).replaceChildren(icon(draft,side))
    find(`[data-clear=${side}]`).hidden=draft.style!=='custom'||!draft[side]
   })
   find('[data-note=swap]').hidden=draft.style!=='custom'||!(draft.left||draft.right)
  }
  dialog.onclick=e=>{
   const button=e.target.closest('button')
   if(!button)return
   const {note,preset,clear,choose}=button.dataset
   if(note==='cancel')return dialog.close()
   status.textContent=''
   if(note==='apply'){
    if(draft.style==='custom'&&!draft.left&&!draft.right)draft.style='robot'
    if(!saveSkins(draft)){
     status.textContent=pick('本机存储不足或不可用，已保留原设置。','Storage unavailable. Previous settings kept.','保存できません。以前の設定を維持します。')
     refresh()
     return
    }
    saved=draft
    render()
    return dialog.close()
   }
   if(choose)return find(`[data-file=${choose}]`).click()
   if(preset)draft.style=preset
   if(clear)draft[clear]=''
   if(note==='swap')[draft.left,draft.right]=[draft.right,draft.left]
   refresh()
  }
  dialog.onchange=async e=>{
   const input=e.target,file=input.files?.[0]
   if(!file)return
   input.value=''
   const controls=dialog.querySelectorAll('button:not([data-note=cancel])')
   for(const b of controls)b.disabled=true
   status.textContent=pick('正在处理图片…','Reading image…','画像を処理中…')
   try{
    draft[input.dataset.file]=await prepareSkin(file)
    if(!dialog.open||!input.isConnected)return
    draft.style='custom'
    status.textContent=''
    refresh()
   }catch(err){
    status.textContent=err.code==='size'?pick('图片过大，请缩小后重试。','Image too large. Try a smaller one.','画像が大きすぎます。'):
     pick('请选择有内容的静态 PNG、WebP 或 JPG。','Choose a non-empty, still PNG, WebP or JPG.','透明でない部分がある PNG・WebP・JPG の静止画を選んでください。')
   }finally{
    for(const b of controls)b.disabled=false
   }
  }
  refresh()
  dialog.showModal()
 }
}
