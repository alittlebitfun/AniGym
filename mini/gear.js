import {t,pick} from './i18n.js'
import {metricsOn,setMetrics,privacySignal} from './beat-stats.js'
import {body} from './body.js'
import {knot} from './dragon.js'
import {templates,templateFor,skinFor,slots,readMale,coachKey,loadGear,cleanGear,fittingPose} from './characters.js'

let male=readMale()
let current=loadGear(male)
export function gear(){return {...current,male}}
export function changeCoach(next){
 male=next
 current=loadGear(male)
 try{
  localStorage.setItem(coachKey,templateFor(male).id)
  return true
 }catch{return false}
}
export function beatDisplay(){
 try{
  const value=JSON.parse(localStorage.getItem('ogMini.rhythmDisplay'))
  if(value==='compact'||value==='bottom')return value
 }catch{}
 return 'normal'
}
export function settings(modal,dialog,changed){
 const options=templates.map((template,i)=>{
  const kit={male:template.male,...cleanGear(null,template.male)}
  return `<button data-coach="${template.id}" aria-pressed="${male===template.male}"><svg viewBox="-76 -245 152 171" aria-hidden="true">${fittingPreview(kit,0,'','pick'+i)}</svg><strong>${t(template.label)}</strong></button>`
 }).join('')
 modal(t('设置'),`<section class="pickCoach">
 <label class="languagePicker"><span>${t('语言')}</span><select data-language aria-describedby="languageHelp"><option value="zh" lang="zh-CN">中文</option><option value="en" lang="en">English</option><option value="ja" lang="ja">日本語</option></select></label>
 <p id="languageHelp">${t('界面和教练语音会一起切换。')}</p>
 <label class="languagePicker"><span>${pick('BEAT 竖屏跟练','BEAT portrait view','BEAT 縦画面')}</span><select data-beat-display aria-describedby="beatDisplayHelp">
  <option value="normal">${pick('普通','Standard','通常')}</option><option value="compact">${pick('紧凑 · 上下分栏','Split','上下に分割')}</option>
  <option value="bottom">${pick('紧凑 · 全底栏','Bottom','下部に集約')}</option>
 </select></label>
 <p id="beatDisplayHelp">${pick('紧凑版放大教练，动作提示放在下方。暂停后可调整视角。','Split and Bottom enlarge the coach and move cues below. Pause to change the view.','通常以外は案内を下に移し、コーチを大きく表示します。視点は一時停止中に変更できます。')}</p>
 <label class="languagePicker"><span>${pick('音游匿名统计','Anonymous BEAT stats','BEAT 匿名統計')}</span>
 <input data-beat-metrics type="checkbox" aria-describedby="beatMetricsHelp"></label>
 <p id="beatMetricsHelp">${pick('用随机浏览器编号统计开局、结算、曲目和来源平台。自选音乐只记为自定义，不上传文件或文件名。','A random browser ID counts plays, finishes, tracks and sources. Custom songs are grouped together. No files or filenames are sent.','ランダムなブラウザ ID で開始、完走、曲、流入元を集計。自分の曲は一括集計し、ファイルや名前は送信しません。')}</p>
 <h3>${t('跟练教练')}</h3><div>${options}</div>
 <p>${t('点击切换教练，分别保留两位教练的搭配。')}</p>
 <button class="soft" data-op="gear">${t('运动装备')}</button>
 <button class="soft" data-op="profile">${t('用户档案')}</button>
 <button class="soft" data-op="backup" aria-haspopup="dialog">${pick('数据备份与恢复','Backup & restore','バックアップと復元')}</button></section>`,'settings')
 const stats=dialog.querySelector('[data-beat-metrics]')
 stats.checked=metricsOn()
 stats.disabled=privacySignal()
 stats.onchange=()=>{
  if(!setMetrics(stats.checked))dialog.querySelector('#beatMetricsHelp').textContent=pick('设置仅本页有效','Preference applies to this page only','このページでのみ有効です')
 }
 const display=dialog.querySelector('[data-beat-display]')
 display.value=beatDisplay()
 display.onchange=()=>{
  try{localStorage.setItem('ogMini.rhythmDisplay',JSON.stringify(display.value))}
  catch{
   display.value=beatDisplay()
   dialog.querySelector('#beatDisplayHelp').textContent=pick('浏览器未能保存布局','Could not save the layout','レイアウトを保存できませんでした')
  }
 }
 dialog.querySelectorAll('[data-coach]').forEach(b=>b.onclick=()=>{
  const saved=changeCoach(b.dataset.coach===templateFor(true).id)
  dialog.close()
  changed(saved)
 })
}
export const entry=()=>`<button class="gearEntry" data-op="gear" aria-label="${t('运动装备')}" title="${t('运动装备')}"><svg width="25" height="25" viewBox="0 0 28 28" stroke-linejoin="round" stroke-width="1.55" stroke="#383e84"><path fill="#91a7fa" d="M9 4 2 8l3 7 3-1v10h12V14l3 1 3-7-7-4q-5 6-10 0Z"/><path d="M9 4Q14 14 19 4M8 21h12" stroke="#e5efff" fill="none"/><path d="M14 11h3l-2 3h2l-5 5 1-4h-2z" fill="white" stroke="none"/></svg><span>${t('运动装备')}</span></button>`
const names=['正面','侧面','背面']
const icons={
 spark:`<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#ff6b8f"/><path d="M15 6h9l-7 9h6L10 27l4-10H9Z" fill="white"/></svg>`,
 sea:`<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#4964cb"/><path fill="#fbfeff" d="M26 12q-4 1-4 5C18 8 7 11 6 19c7 9 20 3 18-2q3 0 3-3l-3 1Z"/><circle cx="11" cy="17" r="1.3" fill="#415395"/><path d="M14 10q0-3 3-3m-4 3q0-2-2-2" stroke="white" fill="none" stroke-linecap="round"/></svg>`,
 gpt:`<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#8467a5"/><g transform="translate(16 16) scale(1.9)">${knot('#fff')}</g></svg>`
}
const slotNames=Object.keys(slots)
function stage({skins}){
 const kits=skins.map(({label,theme},i)=>
  `<button data-kit="${i}" data-palette="${theme}">${icons[theme]}${t(label)}</button>`).join('')
 const options=slotNames.map(k=>{
  const choices=skins.map(({parts,theme},i)=>{
   const {name,color}=parts[k]
   return `<button data-slot="${k}" data-blue="${i}" data-palette="${theme}" aria-pressed="false"><i style="--swatch:${color}"></i>${t(name)}</button>`
  }).join('')
  return `<div class="kitRow" role="group" aria-label="${t(slots[k])}"><strong style="grid-row:span ${Math.ceil(skins.length/3)}">${t(slots[k])}</strong>${choices}</div>`
 }).join('')
 return `<section class="fitting"><div class="dais"><svg class="mannequin" role="img" viewBox="-130 -249 260 498"></svg><div class="angles">${names.map((v,i)=>`<button data-turn="${i}">${t(v)}</button>`).join('')}</div></div>
<div class="pieces"><div class="kitLabel">${t('整套换装')}</div><div class="kits">
${kits}</div>
<div class="kitLabel">${t('自由搭配')}</div>${options}
<button data-save-kit class="primary">${t('保存搭配')}</button></div></section>`
}
export function fittingPreview(kit,turn=0,accessory='',id='gearPreview'){
 const p=fittingPose(kit,turn,accessory)
 return '<ellipse cx="0" cy="227" rx="63" ry="5" fill="#445691" opacity=".18"/><g transform="scale('+(p.side?-1:1)+' 1)">'+body(id,p,0)+'</g>'
}
export function showGear(modal,dialog,accessory,save){
 const draft=gear()
 let view=0
 const template=templateFor(male)
 const styles=template.skins.map(s=>s.value)
 modal(t('运动装备'),stage(template),'gearRoom')
 dialog.scrollTop=0
 const scene=dialog.querySelector('.fitting')
 function refresh(){
  const model=scene.querySelector('.mannequin')
  model.setAttribute('aria-label',t(names[view])+t('试穿效果'))
  model.innerHTML=fittingPreview(draft,view,accessory)
  const chosen=slotNames.map(k=>draft[k]).find(value=>value!==styles[0])
  const {theme}=skinFor(template,chosen)
  scene.classList.toggle('sea',theme==='sea')
  scene.dataset.theme=theme
  for(const button of scene.querySelectorAll('[data-kit],[data-turn],[data-slot]')){
   const {slot,blue,kit,turn}=button.dataset
   const on=slot?draft[slot]===styles[blue]:kit!=null?slotNames.every(k=>draft[k]===styles[kit]):view===Number(turn)
   button.setAttribute('aria-pressed',String(on))
  }
 }
 scene.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button)return
  const {slot,blue,kit,turn}=button.dataset
  if(button.hasAttribute('data-save-kit')){
   current=cleanGear(draft,male)
   let saved=true
   try{localStorage.setItem(template.wardrobe,JSON.stringify(current))}catch{saved=false}
   dialog.close()
   save(saved)
   return
  }
  if(slot)draft[slot]=styles[blue]
  if(kit!=null)for(const k of slotNames)draft[k]=styles[kit]
  if(turn!=null)view=Number(turn)
  refresh()
 })
 refresh()
}
