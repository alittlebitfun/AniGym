import {pick,lang} from './i18n.js'
import {modelPacks,packSize,installed,removePack} from './model-packs.js'

export function showPacks(modal,pop){
 modal(pick('3D 教练资源包','3D coach packs','3D コーチパック'),`
  <p>${pick('选一位教练，在 3D 动作室试练。首次使用时只下载所选角色。','Choose a coach to try in the 3D studio. Only the selected pack downloads.','使いたいコーチを選んで 3D スタジオで体験。選んだパックだけをダウンロードします。')}</p>
  ${Object.entries(modelPacks).map(([id,pack])=>`<div class="packRow" data-pack="${id}">
    <div><strong>${pick(...pack.names)}</strong><small>${packSize(id)} <span></span></small></div>
    <button hidden type="button">${pick('清除缓存','Clear cache','キャッシュ削除')}</button>
    <a href="/mini/lab/?coach=${id}&amp;move=${id==='robin'?'9107':'3531'}&amp;lang=${lang}">${pick('试练','Try','体験')} →</a>
  </div>`).join('')}
  <small>miHoYo · 流云景</small>`,'packPicker')
 for(const row of pop.querySelectorAll('[data-pack]')){
  const id=row.dataset.pack,button=row.querySelector('button'),status=row.querySelector('span')
  const sync=async()=>{
   const ready=await installed(id)
   status.textContent=ready?' · '+pick('已缓存','Cached','保存済み'):''
   button.hidden=!ready
  }
  button.onclick=async()=>{try{await removePack(id);await sync()}catch{status.textContent=pick('请重试','Try again','再試行')}}
  sync()
 }
}
