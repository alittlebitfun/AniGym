import {locale,pick,t} from './i18n.js'
import {product} from './product.js'
import {courses,resumeFor} from './courses.js'
import {movements} from './movements.js'
import {isLocal,validRecipe,compile} from './custom.js'
import {gifts} from './gifts.js'
import {studioSpeeds,workoutSpeeds} from './tempo.js'
import {validTimer} from './activity-timer.js'
import {validSkins} from './beat-skin-format.js'

// Only import the browser's personal records. In particular, pending practice
// requests, temporary favorite tokens and other sites' keys must never travel.
const prefix='ogMini.',restoredFlag='ogMini.justRestored'
const courseIds=new Set(courses.map(c=>c.id))
const moves=new Set(movements.map(m=>m.id))
const giftIds=new Set(gifts.map(g=>g.id))
const own=(o,k)=>Object.hasOwn(o,k)
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
const fields=(v,list)=>obj(v)&&Object.keys(v).every(k=>list.includes(k))
const text=(v,n)=>typeof v==='string'&&v.length<=n
const num=v=>Number.isFinite(v)&&v>=0&&v<=Number.MAX_SAFE_INTEGER
const instant=v=>Number.isSafeInteger(v)&&v>0&&v<=8640000000000000
const bool=v=>typeof v==='boolean'
const token=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v)
const course=id=>courseIds.has(id)||isLocal(id)
const weight=([day,kg])=>/^\d{4}-\d{2}-\d{2}$/.test(day)&&new Date(day).toISOString().startsWith(day)&&Number.isFinite(kg)&&kg>0&&kg<1000
const gear=v=>fields(v,['hair','top','bottom','shoes'])&&Object.values(v).every(x=>bool(x)||x==='gpt')
const unique=arr=>new Set(arr).size===arr.length
function record(r){
 return fields(r,['id','when','seconds','complete','title','stretchSeconds','cooldown','key'])&&
  (course(r.id)||r.id==='activity-timer'&&token(r.key))&&instant(r.when)&&num(r.seconds)&&bool(r.complete)&&
  (r.title===undefined||text(r.title,64))&&(r.key===undefined||token(r.key))&&
  (r.stretchSeconds===undefined||num(r.stretchSeconds))&&
  (r.cooldown===undefined||['mat','seated','standing'].includes(r.cooldown))
}
function bag(v){
 return fields(v,['scores','dates','hat','sticker','new'])&&obj(v.scores)&&obj(v.dates)&&
  Object.entries(v.scores).every(([k,n])=>(course(k)||moves.has(k)||['sets','courses','kinds'].includes(k))&&Number.isSafeInteger(n)&&n>=0)&&
  Object.entries(v.dates).every(([k,n])=>giftIds.has(k)&&instant(n))&&
  [v.hat,v.sticker].every(x=>x===''||giftIds.has(x))&&Array.isArray(v.new)&&v.new.every(k=>giftIds.has(k))
}
function recipe(r,draft=false){
 return fields(r,['id','name','rows'])&&validRecipe(r,draft)&&r.rows.every(x=>fields(x,['id','sec','sets']))
}
function tempo(v){
 return v==null||fields(v,['id','sec','speed','parts'])&&moves.has(v.id)&&num(v.sec)&&workoutSpeeds.includes(v.speed)&&
  Array.isArray(v.parts)&&v.parts.length<=2&&v.parts.every(p=>fields(p,['at','offset','span'])&&[p.at,p.offset,p.span].every(num))
}
function bookmark(r,data){
 if(r===null)return true
 if(!fields(r,['flow','id','index','left','done','prizes','spent','ts','practiceKey','tempo','restLength'])||
   !course(r.id)||!instant(r.ts)||!num(r.spent)||!num(r.left)||!Number.isInteger(r.index)||r.index<0||
   !Array.isArray(r.done)||!r.done.every(i=>Number.isInteger(i)&&i>=0)||!unique(r.done)||
   (r.flow!=null&&![1,2,3].includes(r.flow))||(r.practiceKey!=null&&!token(r.practiceKey))||
   (r.prizes!=null&&(!Array.isArray(r.prizes)||!r.prizes.every(k=>giftIds.has(k))))||
   (r.restLength!=null&&!num(r.restLength))||!tempo(r.tempo))return false
 const saved=resumeFor(r)
 const custom=data['custom-v1']?.find(x=>x.id===saved.id)
 const c=custom?compile(custom):courses.find(x=>x.id===saved.id)
 return !!c?.steps[saved.index]&&saved.done.every(i=>c.steps[i]&&!c.steps[i].rest)
}
const checks={
 lang:v=>['zh','en','ja'].includes(v),
 coach:v=>['female','male'].includes(v),
 coach3d:v=>['female','male','nahida','robin','boothill','tsaritsa','phainon'].includes(v),
 voice:bool,highlight:bool,
 restSeconds:v=>v===null||Number.isInteger(v)&&v>=5&&v<=180,
 rhythmDisplay:v=>['normal','compact','bottom'].includes(v),
 rhythmLayout:v=>['horizontal','vertical'].includes(v),
 beatSkins:validSkins,
 speed:v=>workoutSpeeds.includes(v),studioSpeed:v=>studioSpeeds.includes(v),
 'gear-v1':gear,'gear-v1.male':gear,'bag-v1':bag,
 'profile-v1':v=>fields(v,['name','weights'])&&text(v.name,24)&&obj(v.weights)&&Object.entries(v.weights).every(weight),
 history:v=>Array.isArray(v)&&v.every(record),
 'custom-v1':v=>Array.isArray(v)&&v.every(r=>recipe(r))&&unique(v.map(r=>r.id)),
 'composer-v1':v=>recipe(v,true),
 'activityTimer.v1':v=>fields(v,['key','title','goal','elapsed','start','finished','saved'])&&validTimer(v)&&
  v.start===null&&(!v.goal||v.elapsed<=v.goal)&&(v.saved===undefined||bool(v.saved)),
 resume:bookmark
}
const favorite=k=>k.startsWith('favorite.')&&courseIds.has(k.slice(9))
const plain=k=>['lang','coach','coach3d'].includes(k)||favorite(k)
const keys=[...Object.keys(checks),...[...courseIds].map(id=>'favorite.'+id)]
function snapshot(){
 const map=new Map()
 for(const k of keys){
  const v=localStorage.getItem(prefix+k)
  if(v!==null)map.set(k,v)
 }
 return map
}
function validate(file){
 if(!fields(file,['format','version','exportedAt','data'])||file.format!=='AniGym'||file.version!==1||
    typeof file.exportedAt!=='string'||new Date(file.exportedAt).toISOString()!==file.exportedAt||
    !obj(file.data)||!own(file.data,'lang'))throw Error('format')
 for(const [k,v] of Object.entries(file.data)){
  if(!(own(checks,k)?checks[k](v,file.data):favorite(k)&&token(v)))throw Error('field')
 }
 return file
}
function makeFile(){
 const now=Date.now(),data=Object.fromEntries([...snapshot()].map(([k,v])=>[k,plain(k)?v:JSON.parse(v)]))
 // Freeze a copy. A timer running on the original device keeps running there.
 const a=data['activityTimer.v1']
 if(a?.start!=null){
  a.elapsed+=Math.max(0,now-a.start)
  if(a.goal)a.elapsed=Math.min(a.elapsed,a.goal)
  a.start=null
 }
 return validate({format:'AniGym',version:1,exportedAt:new Date(now).toISOString(),data})
}
function replace(data,before){
 const current=snapshot()
 if(keys.some(k=>before.get(k)!==current.get(k)))throw Error('changed')
 const next=new Map(Object.entries(data).map(([k,v])=>[k,plain(k)?v:JSON.stringify(v)]))
 const size=(map,k)=>map.has(k)?k.length+prefix.length+map.get(k).length:0
 const diff=k=>size(next,k)-size(before,k)
 const changes=keys.filter(k=>next.get(k)!==before.get(k)).sort((a,b)=>diff(a)-diff(b))
 const write=(k,values)=>values.has(k)?localStorage.setItem(prefix+k,values.get(k)):localStorage.removeItem(prefix+k)
 // Shrink first. If any write fails (e.g. quota), undo in reverse order.
 const applied=[]
 try{
  for(const k of changes){write(k,next);applied.push(k)}
 }catch(err){
  for(const k of applied.reverse())write(k,before)
  throw err
 }
}
function download(){
 const file=makeFile()
 const blob=new Blob([JSON.stringify(file)],{type:'application/json'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download='AniGym-'+file.exportedAt.slice(0,19).replaceAll(':','-')+'Z.json'
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

export function notifyRestored(toast){
 try{
  if(!sessionStorage.getItem(restoredFlag))return
  sessionStorage.removeItem(restoredFlag)
  toast(pick('已恢复备份','Backup restored','バックアップを復元しました'))
 }catch{}
}
const title=()=>pick('数据备份与恢复','Backup & restore','バックアップと復元')
const exportLabel=()=>pick('导出当前数据','Export current data','現在のデータを書き出す')
function summary(data){
 const counts=[
  [pick('运动记录','Workouts','運動履歴'),data.history?.length||0],
  [pick('体重记录','Weigh-ins','体重記録'),Object.keys(data['profile-v1']?.weights||{}).length],
  [pick('自定义课程','Custom workouts','カスタムメニュー'),data['custom-v1']?.length||0],
  [pick('收藏','Favorites','お気に入り'),Object.keys(data).filter(favorite).length]
 ]
 return '<dl>'+counts.map(([label,count])=>'<div><dt>'+label+'</dt><dd>'+count.toLocaleString(locale)+'</dd></div>').join('')+'</dl>'
}
export function openBackup({modal,pop}){
 modal(title(),'<section class="backupPanel"></section>','backup')
 const el=pop.querySelector('.backupPanel')
 const find=s=>el.querySelector(s)
 const note=msg=>{find('[role=alert]').textContent=msg}
 const alerts='<div role="alert"></div><div role="status"></div>'
 function offerDownload(){
  find('[data-export]').onclick=()=>{
   note('')
   try{
    download()
    find('[role=status]').textContent=pick('已发起下载，请查看浏览器下载列表。','Check your browser’s downloads for the file.','ブラウザのダウンロード一覧をご確認ください。')
   }catch{
    note(pick('导出失败，请检查浏览器存储权限和本机记录。','Could not export. Check browser storage permissions and saved records.','書き出せませんでした。ブラウザの保存設定と記録をご確認ください。'))
   }
  }
 }
 function home(){
  el.innerHTML=`<h3>${pick('当前浏览器','This browser','このブラウザ')}</h3>
   <div class="backupStats"></div>
   <p>${pick('还包括昵称、课程草稿、跟练进度、计时器、道具、装扮、BEAT 自定义贴图和偏好设置。','Also includes your nickname, draft, workout progress, timer, rewards, outfits, custom BEAT images and preferences.','ニックネーム、下書き、運動の進捗、タイマー、アイテム、着せ替え、BEAT のカスタム画像、設定も含みます。')}</p>
   <button class="primary" data-export>${exportLabel()}</button>
   <button class="soft" data-choose>${pick('导入备份文件','Import backup','バックアップを読み込む')}</button>
   <input type="file" hidden data-import accept=".json,application/json">
   ${alerts}
   <footer>${pick('仅在本机处理。JSON 文件含个人记录，未经加密，请妥善保管。','Everything stays on your device. The JSON file contains personal records and is not encrypted. Keep it private.','処理は端末内で行います。個人記録を含む JSON ファイルは暗号化されないため、大切に保管してください。')}</footer>`
  pop.scrollTop=0
  offerDownload()
  try{
   const {data}=makeFile()
   find('.backupStats').innerHTML=summary(data)
   const a=data['activityTimer.v1']
   if(a&&!a.finished)find('p').textContent+=' '+pick('计时器恢复后处于暂停状态。','Your timer will be paused after restore.','タイマーは一時停止の状態で復元されます。')
  }catch{
   note(pick('无法读取当前记录，请检查浏览器存储。','Could not read current data. Check browser storage.','現在の記録を読み取れません。保存設定をご確認ください。'))
  }
  const input=find('[data-import]')
  find('[data-choose]').onclick=()=>input.click()
  input.onchange=async()=>{
   const file=input.files[0]
   if(!file)return
   input.value=''
   note('')
   find('[role=status]').textContent=''
   find('[data-choose]').disabled=true
   try{
    if(file.size>20*1024*1024)throw Error('size')
    const backup=validate(JSON.parse(await file.text()))
    if(!el.isConnected||!pop.open)return
    preview(backup,snapshot())
   }catch(err){
    if(!el.contains(input))return
    find('[data-choose]').disabled=false
    note(err.message==='size'?pick('请选择 20 MB 以内的文件。','Choose a file up to 20 MB.','20 MB 以下のファイルを選んでください。'):
     pick('文件损坏或版本不兼容，请选择 AniGym 导出的 JSON 文件。当前数据未更改。','Invalid or incompatible backup. Choose a JSON file exported by AniGym. No data changed.','ファイルが破損しているか、対応していません。AniGym の JSON を選んでください。現在のデータに変更はありません。'))
   }
  }
 }
 function preview({data,exportedAt},before){
  const time=new Date(exportedAt).toLocaleString(locale)
  el.innerHTML=`<h3>${pick('备份预览','Backup preview','バックアップの内容')}</h3>
   <time>${time}</time>${summary(data)}
   <p class="backupWarning">${pick('恢复将覆盖当前浏览器里的 AniGym 数据，包括计时器和设置。记录不会合并，建议先导出当前数据。','Restoring replaces all AniGym data in this browser, including the timer and settings. Records won’t merge. Export your current data first.','このブラウザの AniGym の記録、タイマー、設定をすべて上書きします。データは統合されません。先に現在のデータを書き出してください。')}</p>
   <button class="backupSave" data-export>${exportLabel()}</button>
   ${alerts}
   <button class="primary" data-restore>${pick('确认覆盖并恢复','Replace data & restore','上書きして復元')}</button>
   <button class="soft" data-cancel-import>${t('取消')}</button>`
  pop.scrollTop=0
  offerDownload()
  find('[data-cancel-import]').onclick=()=>{home();find('[data-choose]').focus({preventScroll:true})}
  find('[data-cancel-import]').focus({preventScroll:true})
  find('[data-restore]').onclick=()=>{
   try{replace(data,before)}catch(err){
    note(err.message==='changed'?pick('预览期间本机数据有变化，请取消后重新导入。','Local data changed. Cancel and import again.','記録が変更されました。キャンセルして再度読み込んでください。'):
     pick('恢复失败，请检查浏览器存储权限和剩余空间。','Restore failed. Check browser storage permissions and free space.','復元できませんでした。保存設定と空き容量をご確認ください。'))
    return
   }
   try{sessionStorage.setItem(restoredFlag,'1')}catch{}
   // Enter the matching localized player so an old /en/ or /ja/ URL
   // cannot override the restored language on first load.
   location.replace(product[data.lang].path)
  }
 }
 home()
}
