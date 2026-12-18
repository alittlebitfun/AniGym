import {t,locale} from './i18n.js'
import {gear} from './gear.js'
import {body} from './body.js'
import {scenery} from './art.js'
import {courses} from './courses.js'
const catalog=[
 ['star','启程星星','发饰','完成任意一组动作','sets',1,'wake','#ffe4a5'],
 ['puff','舒展小猫','贴纸','完成 2 组坐姿夹背','5128',2,'chair','#d1f5e8'],
 ['dawn','第一张合影','拍立得','完整跟完任意一节课','courses',1,'chair','#ffd9c8'],
 ['luna','好梦月牙','贴纸','完成 1 组仰卧收下巴','5062',1,'bed','#e1d6ff'],
 ['flower','樱花发卡','发饰','完成 2 组双脚臀桥','2471',2,'abs','#ffd3e1'],
 ['night','月色晚安','拍立得','完整跟完睡前肩颈放松','bed',1,'bed','#dcd3ff'],
 ['wings','踏风小鞋','贴纸','累计完成 3 组原地踏步','4420',3,'step','#d1ebff'],
 ['sea','海风练习日','拍立得','完整跟完低冲击全身有氧','step',1,'step','#c3edff'],
 ['peach','元气桃子','贴纸','完成 2 组徒手深蹲','1197',2,'B','#ffdcdb'],
 ['beam','闪电能量','贴纸','完成 2 组靠墙俯卧撑','0659',2,'A','#fff1ba'],
 ['bloom','春日限定','拍立得','完整跟完 3 种不同课程','kinds',3,'abs','#fbdbea'],
 ['crown','小小冠军','发饰','累计完整跟练 5 节课','courses',5,'wake','#ffe8a8']
]
export const gifts=catalog.map(([id,name,type,rule,key,need,course,bg])=>({id,name,type,rule,key,need,course,bg}))
export const item=id=>gifts.find(g=>g.id===id)
const key='ogMini.bag-v1'
const fresh=()=>({scores:{},dates:{},hat:'',sticker:'',new:[]})
let bag=fresh()
const bump=k=>bag.scores[k]=(bag.scores[k]||0)+1
export function score(g){return Math.min(g.need,bag.scores[g.key]||0)}
export function owned(g){return !!bag.dates[g.id]}
export function accessory(){return bag.hat}
export function worn(g){return g.id===bag.hat||g.id===bag.sticker}
export function unseen(g){return g?bag.new.includes(g.id):bag.new.length}
export function mark(g){bag.new=bag.new.filter(id=>id!==g.id);save()}
export function equip(g){
 if(!owned(g)||g.type==='拍立得')return
 const slot=g.type==='发饰'?'hat':'sticker'
 bag[slot]=bag[slot]===g.id?'':g.id
 save()
}
function save(){try{localStorage.setItem(key,JSON.stringify(bag))}catch{}}
function award(at,quiet=false){
 const fresh=gifts.filter(g=>!owned(g)&&score(g)>=g.need)
 for(const g of fresh){bag.dates[g.id]=at;if(!quiet)bag.new.push(g.id)}
 save()
 return fresh.map(g=>g.id)
}
function noteCourse(id){
 if(!bag.scores[id])bump('kinds')
 bump(id);bump('courses')
}
export function init(history){
 try{
 const v=JSON.parse(localStorage.getItem(key))
 if(v?.scores&&v?.dates&&Array.isArray(v.new)){bag=v;return}
 }catch{}
 for(const r of history.slice().reverse()){
  const c=courses.find(c=>c.id===r.id)
  if(!c||!r.complete)continue
  for(const s of c.steps)if(!s.rest){bump('sets');bump(s.id)}
  noteCourse(c.id);award(r.when,true)
 }
 save()
}
export function completeGroup(id){bump('sets');bump(id);return award(Date.now())}
export function completeCourse(id){noteCourse(id);return award(Date.now())}
const shapes={
 star:'<path d="M60 12Q65 10 75 39L103 44Q113 47 104 56L83 74L87 101Q87 112 76 106L60 95L36 107Q28 109 31 97L36 73L13 53Q7 43 20 43L45 39Z" fill="#ffb534"/><path d="M60 18L72 45L101 48L79 69L81 98L60 87L37 100L42 69L19 49L49 44Z" fill="#ffdf69" stroke="none"/><path d="M37 51L50 49L56 35" stroke="#fff9d6" stroke-width="6" fill="none"/>',
 flower:Array.from({length:5},(_,i)=>'<path transform="rotate('+72*i+' 60 60)" d="M60 64Q23 42 39 20Q48 9 60 21Q77 8 83 27Q86 46 60 64Z" fill="#ff9cb6"/><path transform="rotate('+72*i+' 60 60)" d="M59 53L51 35" stroke="#ffdae2" stroke-width="5"/>').join('')+'<circle cx="60" cy="60" r="21" fill="#ffde7c"/>',
 crown:'<path fill="#ffc743" d="M24 89L13 32L41 54L60 19L78 54L107 32L97 89Q63 106 24 89Z"/><path fill="#ffe685" d="M23 77Q60 87 98 77V91Q61 103 23 91Z"/><g fill="#ff879b"><circle cx="12" cy="30" r="8"/><circle cx="60" cy="18" r="8"/><circle cx="108" cy="30" r="8"/></g><path d="M60 41L70 56L60 72L50 56Z" fill="#74ddd5"/>',
 puff:'<path d="M19 60L15 24Q17 12 30 21L47 34Q60 30 76 35L93 22Q105 14 105 29L101 60C119 121 0 121 19 60Z" fill="#ffefca"/><path fill="#ff9d96" stroke="none" d="M24 48L22 29L38 41M82 41L97 29L95 48"/><path d="M50 35L51 44M60 34V47M70 35L69 44M9 65L25 68M11 80L25 76M111 65L95 68M109 80L95 76" stroke="#bb6b47"/>',
 luna:'<path d="M62 15C5 11 -9 102 58 107Q99 109 106 62Q65 93 48 55Q42 33 62 15Z" fill="#ffdc77"/><path fill="#ff9dc5" d="M86 12L93 27L108 31L95 41L93 55L81 46L65 48L72 33L67 19L81 23Z"/>',
 peach:'<path d="M60 38Q46 2 16 17Q23 42 60 38Q74 9 99 17Q97 40 60 38Z" fill="#73d7af"/><path d="M60 42C16 7 -20 84 60 109C142 83 106 10 60 42Z" fill="#ff9f9f"/><path d="M60 42Q74 47 76 58M23 64Q23 52 33 49" fill="none" stroke="#ffdfc7" stroke-width="6"/>',
 wings:'<path d="M46 46Q9 -1 9 37Q6 56 34 60Q4 66 25 79L49 78Z" fill="#87edef"/><path d="M19 91L19 49Q28 42 40 54L56 45Q69 38 72 57L94 74Q114 75 107 94L30 95Z" fill="#fffdf9"/><path d="M20 84H109V95H20Z" fill="#a8c4ff"/><path d="M21 64L47 72L31 85H21Z" fill="#ff94a4"/><path d="M64 60L71 53M73 68L80 61" stroke-width="5"/>',
 beam:'<path d="M65 13Q42 39 20 61Q12 75 30 76L48 75L40 107L102 46L74 43L87 12Z" fill="#ffe164"/><path d="M12 42L23 44M24 25L30 31M96 83L106 88M84 96L87 103" stroke="#ff7652" stroke-width="7"/>'
}
function trinket(g){
 const features=['star','flower','puff','peach','luna'].includes(g.id)
 const [x,y,k]=({flower:[60,60,.64],luna:[45,80,.7],puff:[60,68,1.1],peach:[60,74,1]})[g.id]||[60,64,.9]
 return `<g stroke="#4a2a50" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">${shapes[g.id]}${features?`<g transform="translate(${x} ${y}) scale(${k})"><path fill="none" d="M-13 -4V0M13 -4V0M-5 5Q0 11 5 5"/><path d="M-21 4h4M17 4h4" stroke="#fc6780" stroke-width="5"/></g>`:''}</g>`
}
export function sticker(){
 const g=item(bag.sticker)
 return g&&g.type==='贴纸'?trinket(g):''
}
function photo(g,id){
 const [scene,mood,tilt,hat]=({dawn:['sun','joy',-7,'star'],night:['moon','calm',12,''],sea:['blue','wow',-8,'star'],bloom:['pink','smile',6,'flower']})[g.id]
 const p={mood,gear:gear(),accessory:gear().hair?'':hat,hip:[0,0],neck:[0,-128],headAngle:tilt,side:0,leg:[[-25,0],[25,0]],sh:[[-46,-118],[46,-118]],kn:[[-24,110],[24,110]],an:[[-24,218],[24,218]],feet:[180,0],el:[[-84,-64],[78,-72]],wr:[[-57,-127],[59,-138]],hands:['fist','fist']}
 if(g.id==='night'){p.wr=[[-25,-116],[-7,-98]];p.el=[[-67,-70],[49,-51]];p.hands=['relax','relax']}
 if(g.id==='sea'){p.wr=[[-44,-108],[43,-109]];p.el=[[-63,-53],[59,-52]];p.hands=['open','open']}
 if(g.id==='bloom'){p.el=[[-80,-165],[80,-165]];p.wr=[[-114,-208],[114,-208]]}
 const date=new Date(bag.dates[g.id]||Date.now()).toLocaleDateString(locale).replaceAll('/','.')
 return `<rect x="5" y="6" width="290" height="338" rx="8" fill="#fffefa"/><svg x="18" y="19" width="264" height="256" viewBox="0 0 264 256"><g transform="scale(1 1.5)">${scenery(scene,id)}</g><g transform="translate(136 290) scale(1.22)">${body(id,p,0)}</g></svg>
 <g fill="#383045" font-family="sans-serif"><text x="23" y="305" font-size="19" font-weight="700">${t(g.name)}</text><text x="23" y="327" font-size="12" fill="#716274">AniGym ${t('次元健身房')} · ${date}</text></g>
 ${sticker()?'<g transform="translate(218 249) rotate(10) scale(.63)">'+sticker()+'</g>':'<path d="M248 316C205 291 236 278 248 295C264 278 288 297 248 316" fill="#fa755f"/>'}`
}
let ix=0
export function art(g,locked=false){
 const photoCard=g.type==='拍立得'
 return `<svg class="loot ${photoCard?'print':'pin'}" xmlns="http://www.w3.org/2000/svg" viewBox="${photoCard?'0 0 300 350':'0 0 120 120'}" aria-hidden="true">${photoCard?photo(g,'photo'+(++ix)):trinket(g)}</svg>`
}
export function card(g){
 const has=owned(g)
 return `<button class="piece ${has?'':'locked'}" style="--tile:${g.bg}" data-look="${g.id}"><div class="tile">${art(g,!has)}${!has?'<span class="lock"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span>':worn(g)?`<b>${t('使用中')}</b>`:unseen(g)?`<b>${t('新')}</b>`:''}</div><strong>${t(g.name)}</strong><small>${has?t(g.type):t(g.rule)}</small></button>`
}
export function gallery(){
 return `<div class="bagline between"><span>${t('已经收集')}</span><strong>${gifts.filter(owned).length} / ${gifts.length}</strong></div><div class="bar"><i style="width:${100*gifts.filter(owned).length/gifts.length}%"></i></div><div class="tiles">${gifts.map(card).join('')}</div><small class="local">${t('按跟练计时解锁 · 保存在当前浏览器')}</small>`
}
export function detail(g){
 const c=courses.find(x=>x.id===g.course),has=owned(g),photoCard=g.type==='拍立得'
 return `<div class="display" style="--tile:${g.bg}">${art(g)}</div><div class="bagline between"><strong>${t(g.type)}</strong><span>${has?`${t('已解锁')} · `+new Date(bag.dates[g.id]).toLocaleDateString(locale):score(g)+' / '+g.need}</span></div><p>${t(g.rule)}${has?g.type==='贴纸'?t('。贴上后，拍立得和首页都会带上它。'):g.type==='发饰'?t('。给教练戴上，跟练时也能看见。'):t('。在道具箱选一张贴纸，可以装饰你的拍立得。'):''}</p>
 ${!has?`<button class="primary" data-try="${c.id}">${t('跟练')} · ${t(c.title)}</button>`:photoCard?`<button class="primary" data-download>${t('保存拍立得')}</button>`:`<button class="primary" data-equip="${g.id}">${worn(g)?t('取下'):g.type==='贴纸'?t('贴上贴纸'):t('给教练戴上')}</button>`}
 <button class="soft" data-op="bag">${t('回到道具箱')}</button>`
}
export async function download(g){
 if(!g||!owned(g)||g.type!=='拍立得')return
 const svg=art(g).replace('<svg ','<svg width="1200" height="1400" ')
 const img=new Image()
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 await img.decode()
 const cvs=document.createElement('canvas');cvs.width=1200;cvs.height=1400
 cvs.getContext('2d').drawImage(img,0,0)
 const a=document.createElement('a');a.href=cvs.toDataURL('image/png');a.download='AniGym-'+t(g.name)+'.png';a.click()
}
