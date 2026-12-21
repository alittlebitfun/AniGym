import {studioSpeeds,readSpeed,saveSpeed} from '../tempo.js'
import {t,lang,muscleText,pick} from '../i18n.js'
import {studioName} from '../characters.js'
import {difficulty,levelBadge} from '../difficulty.js'
import {createViewer} from './viewer.js'
import {movements,movement,studioExtras} from '../movements.js'

const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
// The shared preview link never changes the user's coach or stored gear.
const query=new URLSearchParams(location.search)
// Translate the static studio shell before starting the viewer.
$('#moveGuide').href='/mini/guide/'+lang+'/#moves'
for(const el of all('body *:not(script)')){
 for(const node of el.childNodes){
  if(node.nodeType===Node.TEXT_NODE && node.data.trim()){
   const key=node.data.trim()
   node.data=node.data.replace(key,t(key))
  }
 }
 if(el.hasAttribute('aria-label'))el.setAttribute('aria-label',t(el.getAttribute('aria-label')))
}
const preview=query.get('coach')==='male'
$('#coachName').textContent=t(studioName(preview))
const moves=[]
const menu=$('#pickAll')
function group(label,items){
 const el=document.createElement('optgroup')
 el.label=t(label)
 for(const item of items){
  el.append(new Option(t(item.name)+' · '+t(difficulty(item.id)),String(item.id)))
  moves.push(item)
 }
 menu.append(el)
}
for(const label of new Set(movements.map(m=>m.category))){
 group(label,movements.filter(m=>m.category===label))
}
group(t('更多示范'),studioExtras)

let viewer,move,lit=true,speed=readSpeed(true),play=!matchMedia('(prefers-reduced-motion: reduce)').matches
let phase=0,flip=false,last=0,span
const angle=i=>all('.angle button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
function draw(){
 const elapsed=phase*span
 viewer?.show(move.id,elapsed,move.period,flip,lit)
 $('#seek').value=Math.round(phase*1000)
 $('#sec').textContent=elapsed.toFixed(1)+' / '+span.toFixed(1)+` ${t('秒')}`
 $('#step').textContent=move.first?(phase<.5?t(move.first):t(move.last)):!move.period?t('静态保持'):move.side==='alternate'?(phase<.5?t('第一侧'):t('另一侧')):t('动作示范')
}
function playing(v){
 play=v
 $('#play').setAttribute('aria-label',play?t('暂停'):t('播放'))
 $('#play').innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="'+(play?'M5 4h5v16H5zM14 4h5v16h-5z':'M6 3l15 9-15 9Z')+'"/></svg>'
}
function select(key){
 move=moves.find(m=>String(m.id)===key)||moves[0]
 phase=0;flip=false
 span=(move.period||10)*(move.side==='alternate'?2:1)
 menu.value=String(move.id)
 $('#title').textContent=t(move.name)
 $('#level').innerHTML=levelBadge(move.id)
 $('#idx').textContent=t(move.category)+' · '+(typeof move.id==='number'?t('附加示范'):(moves.indexOf(move)+1)+' / '+movements.length)
 $('#guide').textContent=t(move.cue)+(move.category==='面部与颈部'?(lang==='zh'?move.caution:'')+` ${t('如有疼痛或卡住，请停止并就医。')}`:'')
 $('#groups').replaceChildren(...move.muscle.split(' ').map(g=>{const s=document.createElement('span');s.textContent=muscleText(g);return s}))
 $('#flip').hidden=move.side!=='set'&&move.side!=='half';$('#flip').setAttribute('aria-pressed','false')
 all('.pick').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===key))
 draw()
}
menu.onchange=()=>select(menu.value)
for(const key of ['1197','5128','0276','1241']){
 const el=document.createElement('button')
 el.className='pick';el.dataset.id=key;el.textContent=t(movement(key).name)
 el.insertAdjacentHTML('beforeend',levelBadge(key))
 el.onclick=()=>select(key)
 $('#options').append(el)
}
all('.angle button').forEach((el,i)=>el.onclick=()=>viewer?.view(i))
$('#play').onclick=()=>playing(!play)
$('#glow').onclick=e=>{e.currentTarget.setAttribute('aria-pressed',lit=!lit);draw()}
$('#flip').onclick=e=>{e.currentTarget.setAttribute('aria-pressed',flip=!flip);draw()}
const speedMenu=$('#speed')
speedMenu.title=pick('动作倍速','Demo speed','動作の再生速度')
speedMenu.setAttribute('aria-label',speedMenu.title)
for(const rate of studioSpeeds)speedMenu.append(new Option(rate+'×',String(rate)))
speedMenu.value=String(speed)
speedMenu.onchange=()=>{
 speed=Number(speedMenu.value)
 saveSpeed(speed,true)
}
$('#seek').oninput=e=>{playing(false);phase=e.target.value/1000;draw()}
$('#plus').onclick=()=>viewer?.magnify(1.18)
$('#minus').onclick=()=>viewer?.magnify(1/1.18)
$('#reset').onclick=()=>viewer?.view(3)
function animate(ms){
 if(play&&!document.hidden&&ms-last>=1000/30){
  phase=(phase+Math.min(.1,(ms-last)/1000)*speed/span)%1
  last=ms;draw()
 }else if(!play||document.hidden)last=ms
 requestAnimationFrame(animate)
}
function failed(){
 playing(false)
 $('#scene').classList.remove('loaded')
 $('#loading').textContent=t('无法加载 3D。请刷新重试，或返回课程使用 2D 示范。')
}
select(query.get('move')||'1197')
playing(play)
createViewer($('#view'),failed,angle,preview?{}:undefined).then(v=>{
 viewer=v;draw();$('#scene').classList.add('loaded')
 requestAnimationFrame(animate)
}).catch(failed)
