// Build the static multilingual library from the same definitions the player uses.
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {courses} from '../../mini/courses.js'
import {library} from '../../mini/custom.js'
import {exerciseArt,thumb,heroBody,horizon} from '../../mini/art.js'

const dir=fileURLToPath(new URL('.',import.meta.url))
const root=fileURLToPath(new URL('../../mini/',import.meta.url))
const site=new URL(process.env.ANIGYM_ORIGIN || 'https://gym.aibitfun.com').origin
const repo='https://github.com/alittlebitfun/AniGym'
const base='/mini/', guide=base+'guide/'
const langs=['zh','en','ja'], codes=['zh-CN','en','ja'], names=['中文','English','日本語']
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const json=obj=>JSON.stringify(obj).replaceAll('<','\\u003c')
const read=f=>fs.readFileSync(dir+f,'utf8')
const files=new Set()
function write(f,text){
 assert(!files.has(f),f)
 files.add(f)
 fs.mkdirSync(root+f.slice(0,f.lastIndexOf('/')+1),{recursive:true})
 if(!fs.existsSync(root+f)||fs.readFileSync(root+f,'utf8')!==text)fs.writeFileSync(root+f,text)
}
function rows(file,items){
 const results=new Map()
 for(const row of read(file).trim().split(/\r?\n/)){
  const [id,...fields]=row.split('|')
  assert(fields.length===4 && fields.every(x=>x.trim()) && !results.has(id),id)
  results.set(id,fields)
 }
 assert.deepEqual([...results.keys()].sort(),items.map(m=>m.id).sort())
 return results
}
const moves=rows('moves.txt',library), workouts=rows('workouts.txt',courses)
const vocab=Object.fromEntries(`轻松|Easy|やさしめ
适中|Moderate|標準
进阶|Advanced|上級
下肢|Legs|脚
肩颈|Shoulders and neck|肩・首
手臂|Arms|腕
髋臀|Hips and glutes|股関節・お尻
背部|Back|背中
胸部|Chest|胸
下颌|Jaw|あご
核心|Core|体幹
哑铃|Dumbbells|ダンベル
无器械|No equipment|器具なし
弹力带|Resistance band|トレーニングバンド
椅子|Chair|椅子
墙面|Wall|壁
毛巾|Towel|タオル
垫子|Mat|マット
一把椅子|Chair|椅子
床或垫子|Bed or mat|ベッドまたはマット
瑜伽垫|Yoga mat|ヨガマット
垫子、墙面|Mat and wall|マット、壁
一对哑铃|Pair of dumbbells|ダンベル2個
长弹力带、墙面|Long band and wall|長いバンド、壁
哑铃、长带、墙面、垫子|Dumbbells, long band, wall and mat|ダンベル、長いバンド、壁、マット
长毛巾、墙面、垫子|Long towel, wall and mat|長めのタオル、壁、マット
椅子、墙面、垫子|Chair, wall and mat|椅子、壁、マット
椅子、墙面|Chair and wall|椅子、壁
一面墙|Wall|壁`.split('\n').map(s=>[s.split('|')[0],s.split('|')]))
const urls=[base,base+'lab/']
const alt=(suffix)=>langs.map((l,i)=>`<link rel="alternate" hreflang="${codes[i]}" href="${site+guide+l+'/'+suffix}">`).join('\n')+`\n<link rel="alternate" hreflang="x-default" href="${site+guide}en/${suffix}">`
const cover=i=>guide+'media/share-'+langs[i]+'.jpg'
const labels=['次元健身房','Anime Fitness','アニメと宅トレ']
const pitch=['跟二次元教练一起运动','Work out with anime coaches','アニメコーチとおうちで運動']
const titles=['二次元健身指南｜19 节居家跟练课与 100 个动作','Anime workout guide: 19 home workouts and 100 exercises','アニメキャラと自宅で筋トレ｜19のメニューと100種目']
const intros=[
 'AniGym 次元健身房是一款免费开源的网页跟练应用。选一位动漫教练，跟着中文、英文或日文口令和 2D、3D 示范在家运动。无需注册或下载。',
 'AniGym is a free, open-source fitness app with two anime coaches. Follow English voice cues at home or explore 2D and 3D exercise demos. No sign-up or app download.',
 'AniGym は、2人のアニメコーチと一緒に運動できる無料のオープンソースアプリです。自宅で日本語の音声に合わせて体を動かしたり、2D・3Dのお手本で動きを確認したりできます。登録もインストールも不要です。']
const goal=['我们的愿景是让每个人都能和自己喜欢的角色一起运动。','Our goal is to let everyone train with a character they love.','目指すのは、誰もが自分の推しと一緒に運動できる場所です。']
const player=['在设置或课程页切换跟练语音。','English audio is selected when you open the player here. Controls are in Chinese.','ここから開くと日本語の音声で始まります。操作画面は中国語です。']
const faq=[
 [['可以上传自己喜欢的动漫角色吗？','当前可选择两位教练，并在 2D 模式下搭配发型、上衣、下装和鞋子。开发者可以按模板适配新角色。目前没有一键导入图片、Live2D 或 VRM 的功能。'],
  ['如何切换教练语音？','在设置或课程详情的「跟练语音」里选择中文、English 或日本語。两位教练都能用三种语言讲动作、数次数、提示换边和休息。浏览器会记住你的选择。'],
  ['一定要用器械吗？','不需要。可以先试 8 分钟全身活力唤醒，或试试不跳跃的低冲击全身有氧。每节课都列出了需要准备的物品。'],
  ['能自己排课吗？','在首页打开「自定义课程」，从 100 个动作中选择，调整顺序、时长和组数。自定义课程、训练历史和体重记录保存在当前浏览器。预设课的练习与收藏次数由站点单独统计。'],
  ['AniGym 和 openGym 是什么关系？','AniGym 受 openGym 启发，独立开发和维护。100 个动作中有 89 个沿用了 openGym v1.4.7 的编号。两者无需共用账户或后端。']],
 [['Can I import my own anime character?','Choose between two built-in coaches and mix hairstyles, tops, bottoms and shoes in 2D. Developers can adapt character templates in the source. The app does not yet import images, Live2D or VRM files directly.'],
  ['Can I work out with English voice coaching?','Yes. Both coaches explain exercises, count reps and cue side changes and breaks in English, Japanese or Mandarin Chinese. Choose Voice on the workout page or in settings. This browser remembers your choice.'],
  ['Do I need equipment?','Start with the 8-minute full-body warm-up or the no-jump cardio workout. Both are equipment-free. Each workout lists what you need.'],
  ['Can I build a routine?','Select 自定义课程 (Custom workouts) in the player, choose exercises, and change their order, duration and sets. Routines, training history and weight entries stay in this browser. The site counts practices and favorites for preset workouts separately.'],
  ['How is AniGym related to openGym?','AniGym is independently developed and maintained. It draws inspiration from openGym and shares 89 exercise IDs with openGym v1.4.7. It runs without an openGym account or server.']],
 [['推しのキャラクターを読み込めますか？','現在は2人のコーチから選べます。2Dでは髪型、トップス、ボトムス、靴を組み合わせられます。開発者向けのキャラクターテンプレートはありますが、画像やLive2D、VRMの直接読み込みにはまだ対応していません。'],
  ['日本語の音声ガイドはありますか？','はい。2人のコーチが日本語・英語・中国語で動きを説明し、回数を数え、左右の切り替えや休憩をお知らせします。設定またはメニュー詳細の「Voice」で選んだ言語はブラウザに保存されます。'],
  ['器具がなくても始められますか？','8分の全身ウォームアップやジャンプなしの有酸素運動は器具なしで始められます。必要なものは各メニューで確認できます。'],
  ['自分用のメニューを作れますか？','「自定义课程」から種目を選び、順番、時間、セット数を調整できます。作成したメニューや運動履歴、体重の記録はこのブラウザに保存されます。既定メニューの実施回数とお気に入り数はサイト側で別途集計します。'],
  ['openGym との関係は？','AniGym は openGym に着想を得て独自に開発・運営しています。100種目のうち89種目は openGym v1.4.7 と共通の番号を使用しています。openGym のアカウントやサーバーは不要です。']]
]
function meta(i,url,title,desc,graph){
 const image=site+cover(i)
 return `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${site+url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="AniGym">
<meta property="og:locale" content="${['zh_CN','en_US','ja_JP'][i]}"><meta property="og:url" content="${site+url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="AniGym · ${pitch[i]}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}">
<script type="application/ld+json">${json({'@context':'https://schema.org','@graph':graph})}</script>`
}
const app={'@type':'WebApplication','@id':site+base+'#app',name:'AniGym',alternateName:'次元健身房',url:site+base,description:intros[0],applicationCategory:'HealthApplication',operatingSystem:'Web',inLanguage:'zh-CN',offers:{'@type':'Offer',price:0,priceCurrency:'USD'},license:repo+'/blob/main/LICENSE',sameAs:repo,image:site+cover(0)}
const illustration=(name,svg)=>write('guide/media/'+name+'.svg',svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))
illustration('coach',`<svg viewBox="-163 -253 326 318">${heroBody(0,'','smile')}</svg>`)
illustration('sunset',horizon())
for(const c of courses)illustration('workout-'+c.id,thumb(c))
for(const m of library)illustration('move-'+m.id,exerciseArt(m.id,'move'+m.id))
const langLinks=(i,suffix)=>langs.map((l,j)=>`<a lang="${codes[j]}" href="${guide+l+'/'+suffix}"${j===i?' aria-current="page"':''}>${names[j]}</a>`).join(' ')
const btn=(url,label)=>`<a class="button" href="${esc(url)}">${esc(label)} <span aria-hidden="true">→</span></a>`
const courseURL=c=>base+'?course='+c.id, labURL=m=>base+'lab/?move='+m.id
const guidePath=(isCourse,id)=>(isCourse?'workouts/':'moves/')+id.toLowerCase()+'/'
const citations=[]
for(const [i,lang] of langs.entries()){
 const t=(...items)=>items[i], tr=x=>vocab[x][i], local=guide+lang+'/'
 const voiced=url=>url+(url.includes('?')?'&':'?')+'voice='+lang
 const workout=t('课程','Workouts','メニュー'), movement=t('动作','Exercises','種目'), about=t('常见问题','FAQ','よくある質問')
 const home=t('指南','Guide','ガイド')
 const min=n=>t(n+' 分钟',n+' min',n+'分'),sec=n=>t(n+' 秒',n+' s',n+'秒')
 const heading=t('居家跟练课程','Home workouts','自宅トレーニングメニュー')
 const catalog=t('动作库','Exercise library','種目一覧')
 const start=t('进入次元健身房','Open the workout player','トレーニング画面を開く')
 const name=o=>i?(o.steps?workouts:moves).get(o.id)[i-1]:(o.title||o.name)
 const description=o=>i?(o.steps?workouts:moves).get(o.id)[i+1]:(o.desc||o.cue)
 const path=o=>guidePath(!!o.steps,o.id)
 const link=o=>`<a href="${local+path(o)}">${esc(name(o))}</a>`
 const notes=t('按自己的节奏练习，出现疼痛或头晕请停止。','Move at your own pace. Stop if you feel pain or dizziness.','自分のペースで行い、痛みやめまいを感じたら中止してください。')
 const nav=`<nav class="links"><a href="${local}#workouts">${workout}</a><a href="${local}#moves">${movement}</a><a href="${local}#faq">${about}</a></nav>`
 function page(o,title,desc,body){
  const suffix=o?path(o):'', url=local+suffix
  const absolute=site+url
  const category=o?.steps?workout:movement
  const id=o?.steps?'workouts':'moves'
  const crumbs=[[home,site+local],[category,site+local+'#'+id],[o?name(o):home,absolute]]
  const data={'@type':o?'WebPage':'CollectionPage','@id':absolute+'#page',name:title,description:desc,url:absolute,inLanguage:codes[i],about:{'@id':app['@id']},isPartOf:{'@type':'WebSite',name:'AniGym',url:site+base}}
  const graph=[data,{...app,description:intros[i]}]
  if(o){
   const image=site+guide+'media/'+(o.steps?'workout-':'move-')+o.id+'.svg'
   data.primaryImageOfPage={'@type':'ImageObject',contentUrl:image}
   graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],n)=>({'@type':'ListItem',position:n+1,name,item}))})
   if(o.steps)data.mainEntity={'@type':'ItemList',itemListElement:o.steps.filter(s=>!s.rest).map((s,n)=>{
    const m=library.find(x=>x.id===s.id)
    return {'@type':'ListItem',position:n+1,name:name(m),url:site+local+path(m)}
   })}
   else data.mainEntity={'@type':'ExerciseAction',name:name(o),description:description(o),image,url:absolute}
  }else graph.push({'@type':'FAQPage','@id':absolute+'#faq',inLanguage:codes[i],mainEntity:faq[i].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))})
  urls.push(url)
  citations.push({lang:codes[i],title,description:desc,url:absolute,...(o?{id:o.id,type:id}:{faq:faq[i]})})
  write(url.slice(base.length)+'index.html',`<!doctype html>
<html lang="${codes[i]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${meta(i,url,title,desc,graph)}
${alt(suffix)}
<link rel="icon" href="/mini/mark.svg"><link rel="stylesheet" href="${guide}guide.css"></head>
<body><header><div class="wrap bar"><a class="brand" href="${local}"><img src="/mini/mark.svg" alt="" width="36" height="36">AniGym</a>${nav}<nav class="lang" aria-label="${t('语言','Language','言語')}">${langLinks(i,suffix)}</nav></div></header>
<main class="wrap">${o?`<div class="crumbs"><a href="${local}">${home}</a> / <a href="${local}#${id}">${category}</a></div>`:''}${body}</main>
<footer class="wrap"><p>${notes}</p>${nav}<p><a href="${voiced(base)}">AniGym</a> · <a href="${repo}">GitHub</a> · <a href="${repo}/blob/main/NOTICE.md">${t('来源与许可','Credits and licenses','出典とライセンス')}</a> · <a href="${guide}catalog.json">JSON</a></p></footer></body></html>\n`)
 }

 const tag=x=>`<span class="tag">${esc(x)}</span>`
 const items=list=>`<ul class="items">${list.map(m=>`<li>${link(m)}</li>`).join('')}</ul>`
 const equipment=o=>o.steps?tr(o.gear):o.gear.map(tr).join(i===1?', ':'、')
 const groups=[...new Set(library.map(m=>m.part))]
 const card=c=>`<a class="card" href="${local+path(c)}"><img src="${guide}media/workout-${c.id}.svg" alt="" width="300" height="180" loading="lazy"><div><small>${min(c.total/60)} · ${tr(c.level)}</small><h3>${esc(name(c))}</h3><span>${esc(equipment(c))}</span></div></a>`
 const illustration=`<img class="mascot" src="${guide}media/coach.svg" alt="" width="326" height="318">`
 const intro=`<section class="hero"><div><b class="cap">AniGym · ${labels[i]}</b><h1>${pitch[i]}</h1><p>${intros[i]}</p>${btn(voiced(base),start)}<small>${player[i]}</small></div>${illustration}</section>`
 const body=`${intro}
 <section id="workouts"><h2>${heading} <small>${courses.length}</small></h2><div class="cards">${courses.map(card).join('\n')}</div></section>
 <section id="moves"><h2>${catalog} <small>${library.length}</small></h2>
 <div class="pills">${groups.map((g,n)=>`<a class="tag" href="#area-${n}">${tr(g)}</a>`).join('')}</div>
 ${groups.map((g,n)=>`<section id="area-${n}"><h3>${tr(g)}</h3>${items(library.filter(m=>m.part===g))}</section>`).join('\n')}</section>
 <section id="faq"><h2>${about}</h2><p>${goal[i]}</p>${faq[i].map(([q,a])=>`<article><h3>${q}</h3><p>${a}</p></article>`).join('')}
 <p><a href="${repo}/blob/main/mini-tools/characters.md">${t('角色模板','Character templates (Chinese)','キャラクターテンプレート（中国語）')}</a> · <a href="https://github.com/DuarteSantos8/openGym">openGym</a></p></section>`
 page(null,titles[i]+' | AniGym',intros[i]+' '+player[i],body)
 const preview=(o)=>`<div class="art"><img src="${guide}media/${o.steps?'workout':'move'}-${o.id}.svg" width="500" height="370" alt="${esc(name(o))}"></div>`
 for(const c of courses){
  const time=min(c.total/60),title=`${time} ${name(c)}`
  const desc=description(c)
  const work=c.steps.filter(s=>!s.rest), secs=work.reduce((sum,s)=>sum+s.sec,0)
  const stats=[time,tr(c.level),equipment(c)].map(tag).join('')
  const schedule=c.steps.map((s,n)=>{
   if(s.rest)return ''
   const m=library.find(x=>x.id===s.id),rest=c.steps[n+1]
   return `<li><div>${link(m)}<b>${sec(s.sec)}</b></div>${rest?.rest?`<small>${t('休息','Rest','休憩')} · ${sec(rest.sec)}</small>`:''}</li>`
  }).join('\n')
  const totals=t(`${work.length} 组 · 运动 ${secs} 秒 · 休息 ${c.total-secs} 秒（默认设置）`,`${work.length} sets · ${secs} s active · ${c.total-secs} s rest at default settings`,`全${work.length}セット · 運動${secs}秒 · 休憩${c.total-secs}秒（初期設定）`)
  page(c,title+' | AniGym',`${title} · ${equipment(c)}${t('。','. ','。')}${desc} ${t('支持中英日语音跟练。','Includes English voice cues.','日本語の音声ガイド付き。')}`,`<section class="detail">${preview(c)}<div><div class="pills">${stats}</div>
  <h1>${esc(name(c))}</h1><p>${esc(desc)}</p>${btn(voiced(courseURL(c)),t('查看课程并跟练','Open this workout','このメニューを開く'))}
  <small>${player[i]} ${t('','Choose 开始跟练 to start.','「开始跟练」で開始できます。')}</small></div></section>
  <section class="schedule"><h2>${t('课程安排','Workout sequence','メニューの流れ')}</h2><p>${totals}</p><ol>${schedule}</ol>
  ${btn(local+'#workouts',t('所有课程','All workouts','メニュー一覧'))}</section>`)
 }
 for(const m of library){
  const matching=courses.filter(c=>c.steps.some(s=>!s.rest&&s.id===m.id))
  const more=library.filter(x=>x.id!==m.id&&(x.part===m.part||x.gear.some(g=>m.gear.includes(g)))).sort((a,b)=>Number(b.part===m.part)-Number(a.part===m.part)).slice(0,4)
  const cue=description(m)
  const timing=m.period?t('示范节奏约 '+Number(m.period.toFixed(2))+' 秒一次',`Demo pace: about ${Number(m.period.toFixed(2))} s per movement`,`お手本のペースは1回約${Number(m.period.toFixed(2))}秒`):t('静态保持','Static hold','姿勢をキープ')
  const safety=t(m.caution,'','')
  const heading=t('动作示范与要领','Form and 3D demo','やり方と3D見本')
  const title=`${name(m)} · ${heading} | AniGym`
  const tags=[tr(m.part),tr(m.difficulty),equipment(m)].map(tag).join('')
  const note=m.category==='面部与颈部'?t('出现疼痛或卡住时请停止并就医。','Stop and seek medical advice if you feel pain or locking.','痛みや引っかかりを感じたら中止し、医療機関に相談してください。'):''
  page(m,title,`${name(m)} · ${equipment(m)} · ${tr(m.part)}${t('。','. ','。')}${cue}`,`<section class="detail">${preview(m)}<div><div class="pills">${tags}</div>
  <h1>${esc(name(m))}</h1><p>${esc(cue)} ${esc(safety)}${note}</p>
  ${btn(labURL(m),t('打开 3D 示范','View 3D demo','3Dのお手本を見る'))}
  <small>${t('拖动旋转视角，暂停后可逐段回看。','Drag to rotate. Pause and scrub to study the movement. Controls are in Chinese.','ドラッグで回転し、一時停止して動きを確認できます。操作画面は中国語です。')}</small></div></section>
  <p>${timing} · ${t('目标肌群','Focus','対象部位')} · ${esc(i?tr(m.part):m.muscle)}</p>
  ${matching.length?`<section><h2>${t('包含这个动作的课程','Workouts with this exercise','この種目を含むメニュー')}</h2><div class="cards">${matching.map(card).join('')}</div></section>`:
  `<section class="builder"><h2>${t('加入自己的课程','Build a custom workout','自分のメニューに追加')}</h2><p>${t('在动作库中搜索', 'Search the exercise library for','種目一覧で検索する名前')} <b lang="zh-CN">${m.name}</b> · ${player[i]}</p>${btn(voiced(base+'?view=custom'),t('打开自定义课程','Open workout builder','メニューを作成'))}</section>`}
  <section><h2>${t('相关动作','Related exercises','関連種目')}</h2>${items(more)}</section>`)
 }
}
const homeMeta=meta(0,base,'AniGym 次元健身房｜二次元健身教练，免费在线跟练',intros[0]+' 19 节居家课程，100 个动作，可换装、自己排课。',[app])
const introBody=`<section class="start-guide"><h1>AniGym 次元健身房 · 二次元教练陪你运动</h1><p>${intros[0]}</p>
<p>19 节跟练课程和 100 个动作，从 <a href="${guide}zh/workouts/desk/">5 分钟工位运动</a> 或 <a href="${guide}zh/moves/1197/">徒手深蹲示范</a> 开始。</p>${langLinks(-1,'')}</section>`
const shell=(source,head)=>read(source).replace('<!-- metadata -->',head)
write('index.html',shell('home.html',homeMeta).replace('<!-- intro -->',introBody))
write('lab/index.html',shell('lab.html',meta(0,base+'lab/','3D 动作室｜旋转查看健身动作与肌群示意 · AniGym','在 AniGym 次元健身房查看 3D 动作示范。选择动作，旋转视角、调整速度或暂停，查看目标肌群示意。',[{'@type':'WebPage',name:'AniGym 3D 动作室',inLanguage:'zh-CN',url:site+base+'lab/'}])))
write('guide/catalog.json',JSON.stringify({name:'AniGym',repository:repo,playerLanguage:'zh-CN',voiceLanguages:['zh-CN','en-US','ja-JP'],workouts:courses.length,exercises:library.length,pages:citations},null,2)+'\n')
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>`<url><loc>${site+u}</loc></url>`).join('\n')}
</urlset>\n`)
write('llms.txt',`# AniGym · 次元健身房

> Free, open-source browser workouts with two anime coaches, 19 preset workouts and 100 exercises. The player controls are in Chinese. Voice coaching and workout guides are available in Chinese, English and Japanese.

## First-party references

- [Player](${site+base}): No account or app download required.
- [中文课程与动作](${site+guide}zh/)
- [English workout and exercise guide](${site+guide}en/)
- [日本語のメニュー・種目ガイド](${site+guide}ja/)
- [3D studio](${site+base}lab/)
- [Multilingual catalog with source URLs](${site+guide}catalog.json)
- [Source and AGPL license](${repo})
- [Relationship to openGym](${repo}/blob/main/NOTICE.md)

## Scope

AniGym runs independently of openGym. Users can mix built-in outfit parts in 2D. Developers can adapt character templates. Direct uploads of arbitrary characters, VRM or Live2D are not supported. Exercise illustrations show intended areas, not measured muscle activity.
`)
write('robots.txt',`User-agent: *
Disallow: /mini/api/
Sitemap: ${site+base}sitemap.xml
`)
console.log('Generated',urls.length,'URLs for',site)
