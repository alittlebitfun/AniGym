import {tips,legacySteps} from './plan.js'
import {movements,movement} from './movements.js'
export const define = (id,title,type,level,gear,scene,art,desc,ex) => {
 const steps=[]
 for(const x of ex){
   const {name}=movement(x.id),tip=tips.get(x.id)
   for(let n=1;n<=x.sets;n++){
     const rest=n<x.sets?x.restSec:x.nextRestSec
     const work={phase:x.phase,warmup:!!x.warmup,id:x.id,sec:x.sec,n,sets:x.sets,name,tip,rest:false}
     steps.push(work)
     if(rest)steps.push({...work,sec:rest,rest:true})
   }
 }
 if(steps.at(-1).rest)steps.pop()
 const total=steps.reduce((s,x)=>s+x.sec,0)
 return {id,title,type,level,gear,scene,art,desc,steps,total,count:steps.filter(s=>!s.rest).length}
}
// Times in seconds. Each gap follows the movement. Bilateral exercises keep
// their own side-change time and use sets 1 and 2 for the mirror signal.
function set(id,sec,gap=15,sets=1,between=gap){
 return {id,sec,sets,restSec:between,nextRestSec:gap}
}
const both=(id,sec,gap=20,turn=15)=>set(id,sec,gap,2,turn)
const phase=(label,...items)=>items.flat().map(x=>({...x,phase:label,warmup:label==='热身'}))
const warm=(...items)=>phase('热身',...items)
const rounds=(count,label,...items)=>Array.from({length:count},(_,i)=>phase(label+' '+(i+1)+'/'+count,...items)).flat()

// Keep short desk and bed sessions in one position. Alternate body regions
// on the chair. On the bed, group each pair of sides and finish supine.
const chair=[
 // Keep the full introduction to both shoulder movements. Once they
 // are familiar, only a brief countdown separates the repeats.
 ...warm(set('5481',30,10),set('8652',30)),
 ...phase('肩背 1/2',set('5128',30),set('8617',30,5)),
 ...phase('肩背 2/2',set('5128',30,5),set('8617',30,5)),
 ...phase('舒展',set('5481',30,5),set('8652',30))
]
// Keep each alternating set even on both sides. At the default rest
// setting: 90 s warm-up, three 160 s rounds and 30 s to wind down.
const chairBox=[
 ...warm(set('5481',30),set('8652',30)),
 ...rounds(3,'循环',set('8424',32),set('8744',48),set('8423',35)),
 ...phase('放松',set('11095',30))
]
const bed=[
 ...warm(set('9977',45),set('5062',45)),
 ...phase('肩袖',both('6754',40,20,20)),
 ...phase('胸椎',both('3414',50,20,20)),
 ...phase('放松',set('3413',40),set('9977',45))
]
const wake=[
 ...warm(set('4395',60,20),set('3411',45)),
 ...rounds(2,'唤醒',set('9107',40,20),set('1197',40,20),set('9108',40,20))
]
const lowImpact=[
 ...warm(set('4420',30,10),set('4395',45,10),set('3411',45,10),set('9107',30)),
 ...rounds(3,'循环',set('1197',40,20),set('9108',40,5),set('9107',40,20)),
 ...phase('减速',set('4395',30))
]
const intervals=[
 ...warm(set('4395',45),set('3411',45),set('9107',40,20),set('1197',40,20),set('9107',40,20)),
 ...rounds(3,'间歇',set('9106',24,36),set('1197',40,20),set('9107',40,20)),
 ...phase('减速',set('3411',60))
]
const beginnerCore=[
 ...warm(set('9977',45),set('2471',40,20)),
 ...rounds(2,'仰卧',set('0276',45),set('2471',40,20)),
 ...phase('支撑',set('1241',45,0,2,30))
]
const lower=[
 ...warm(set('3411',45),set('9107',40,20),set('1197',30,35)),
 ...rounds(3,'站姿',set('1197',50,40),set('3120',40,30)),
 ...phase('臀部',set('2471',50,30,3,35)),
 ...phase('核心',set('0276',45,30,2,30)),
 ...rounds(3,'侧桥',both('0133',25,30))
]
const dumbbells=[
 ...warm(set('4395',45),set('9108',40),set('1197',40,30)),
 ...rounds(3,'力量',set('9102',40,50),set('9103',40,45),set('9101',40,35))
]
const band=[
 ...warm(set('4395',60,20),set('9108',40,20)),
 ...rounds(3,'肩背',set('9104',40,20),set('0659',40,20),set('9105',40,20))
]
// Five minutes of movement prep, two strength blocks, then mat work.
// Keep the equipment changes between blocks, never mid-round.
const combo=[
 ...warm(set('4395',45),set('3411',45),set('9108',40,20),set('1197',40,20),set('2941',45)),
 ...rounds(3,'哑铃',set('9102',50,50),set('9103',50,50),set('9101',40,60)),
 ...rounds(3,'推拉',set('0659',45,35),set('9104',40,40),set('9105',40,40)),
 ...phase('手臂',set('2922',40,20,3)),
 ...rounds(2,'上背',set('5042',40,35),set('3225',40,35)),
 ...phase('支撑',set('1241',45,45,2)),
 ...phase('髋伸',set('2471',50,40,3,40)),
 ...phase('抗伸展',set('0276',45,45,3,45)),
 ...rounds(3,'侧桥',both('0133',30,45,15)),
 ...phase('控制',both('3414',50,0,20))
]
const shoulderWarm=()=>warm(set('4395',45),set('9108',40,20),set('2941',45))
const stability=[
 ...shoulderWarm(),
 ...phase('推力',set('0659',45,35,3,35)),
 ...phase('手臂',set('2922',40,35,3)),
 ...phase('划船',set('3848',40,35,3)),
 ...phase('上背',set('5042',40,35,2)),
 ...phase('支撑',set('1241',45,30,2))
]
const legs=[
 ...warm(set('3411',45),both('8188',30,15)),
 ...phase('蹲起',set('1197',45,25,3,35)),
 ...rounds(2,'单腿',set('0791',60,20),set('0795',60,20)),
 ...phase('小腿',set('3120',40,30,2,30)),
 ...phase('臀部',set('2471',45,0,2,30))
]
const lateral=[
 ...shoulderWarm(),
 ...phase('划船',set('3848',40,35,3,40)),
 ...phase('上背',set('3225',40,25,2)),
 ...phase('支撑',set('1241',45,35,2)),
 ...rounds(3,'侧桥',both('0133',25,35)),
 ...phase('核心',set('0276',45,0,3,30))
]
const recovery=[
 ...warm(set('4395',60,25),set('3411',45)),
 ...phase('活动',set('2941',45),both('8188',45),set('0791',60,20),set('0795',60,20)),
 ...phase('舒展',both('1377',30),both('10462',30))
]
// The first course in each collection is playable in one tap. The two
// related picks refer to existing IDs so history and rewards stay unified.
// The posture-specific routines keep the same support throughout, even
// during the optional cooldown. Each alternating movement ends on a pair.
const seated=[
 ...warm(set('5481',30),set('8652',30)),
 ...phase('小腿',both('11650',24,15)),
 ...phase('坐姿',set('5128',35),set('8744',40)),
 ...phase('舒展',set('8431',42),set('11095',30))
]
const lying=[
 ...warm(set('9977',30),set('3413',40)),
 ...rounds(2,'仰卧',set('2471',40),set('6002',40),set('0276',45,20)),
 ...phase('调息',set('9977',30))
]
// Trailhead warm-up on level ground. Walk into the hike instead of
// requiring a chair, a wall, or a transition to the floor.
const hike=[
 ...warm(set('4420',90),set('4395',30),set('3411',30)),
 ...phase('活动',set('1197',25),set('5537',20)),
 ...phase('轻松走',set('2258',90))
]
const yoga=[
 ...warm(set('4580',60,20)),
 ...phase('平衡',set('1241',45)),
 ...phase('脊柱流动',set('4580',60,30)),
 ...phase('仰卧',set('2471',45,20),set('3413',40,20),set('2471',45,20)),
 ...phase('调息',set('9977',60))
]
const posture=[
 ...warm(set('4395',45)),
 ...rounds(2,'肩胛控制',set('9108',40,20),set('2941',45),set('0659',40,20)),
 ...phase('放松',set('4395',60))
]
const desk=[
 ...warm(set('5481',30)),
 ...phase('坐姿',set('5128',30),set('8617',30,30)),
 ...phase('站姿',set('3411',30),set('0791',60),set('4395',30))
]
// 5063 follows the OpenGym seated chin tuck. The 920x items are
// AniGym-only relaxation cues, with no resisted or repeated jaw movement.
const chin=[
 ...warm(set('5128',30)),
 ...phase('头颈控制',set('5063',40),set('9201',40),set('5063',40)),
 ...phase('放松',set('9203',30))
]
const jaw=[
 ...warm(set('9201',45)),
 ...phase('舌位',set('9202',45)),
 ...phase('放松',set('9203',60))
]
export const themes=[
 {...define('seated','全程坐姿 · 肩背与腿','放松','轻松','一把椅子','green','seat','坐稳后左右脚分别提踵，再夹背、伸膝，最后坐着伸个懒腰。',seated),related:['chair','chairbox']},
 {...define('lying','全程躺姿 · 臀腿与核心','力量','适中','瑜伽垫','lagoon','bridge','仰卧做两轮臀桥、交替点地和死虫式。全程不用翻身。',lying),related:['bed','abs']},
 {...define('hike','徒步前热身','有氧','适中','无器械','sun','run','在平地踏步、绕肩、转髋，接几次浅蹲和提膝。最后小步慢走，准备出发。',hike),related:['wake','step']},
 {...define('yoga','瑜伽舒展','放松','轻松','瑜伽垫','orchid','cat','跟着呼吸做猫牛式、鸟狗式和桥式。',yoga),related:['abs','bed']},
 {...define('posture','体态改善','力量','适中','一面墙','aqua','wall','靠墙滑臂，练习肩胛控制。',posture),related:['A','band']},
 {...define('desk','久坐疲劳缓解','放松','轻松','一把椅子','green','desk','先坐着松肩，再起身活动髋腿。',desk),related:['chair','D']},
 {...define('chin','下巴与颈部体态','放松','轻松','一把椅子','cloud','chin','平视，轻收下巴，练习坐姿头颈对齐。',chin),note:'侧重头颈姿势，不能定点减脂。',related:['chair','bed']},
 {...define('jaw','下颌与咬肌放松','放松','轻松','一把椅子','pink','jaw','松开牙关，找到舌尖和牙齿的休息位置。',jaw),note:'疼痛、张口受限或卡住时请停练就医。',related:['bed','chair']}
]
export const courses=[
 define('wake','全身活力唤醒','有氧','轻松','无器械','sun','run','肩髋热身，接两轮侧点、深蹲和上背下拉。',wake),
 define('chair','工位坐姿舒展','放松','轻松','一把椅子','green','seat','坐着活动双腿，再用夹背和外旋放松肩颈。',chair),
 define('chairbox','坐姿拳击与核心','有氧','适中','一把椅子','citrus','seatPunch','全程坐着练三轮。按 1× 示范，每轮左右各出拳 8 次、各伸膝 6 次，再后倾收腹 7 次。',chairBox),
 define('bed','睡前肩颈放松','放松','轻松','床或垫子','moon','sleep','仰卧收下巴，侧卧练肩袖和开书，最后放松呼吸。',bed),
 define('abs','核心稳定入门','力量','适中','瑜伽垫','pink','floor','仰卧学会稳住腰背，最后翻身做鸟狗式。',beginnerCore),
 define('step','低冲击全身有氧','有氧','适中','无器械','blue','jump','不用跳。深蹲、站姿下拉和左右侧点轮换。',lowImpact),
 define('interval','开合跳 · 心肺间歇','有氧','进阶','无器械','berry','jack','三轮短间歇，跳跃后接深蹲与侧点，逐步降速。',intervals),
 define('lower','臀腿核心 · 进阶','力量','进阶','垫子、墙面','lagoon','bridge','先蹲起和提踵，再用臀桥、死虫式和侧桥稳住骨盆。',lower),
 define('dumbbells','哑铃 · 背臂力量','力量','进阶','一对哑铃','citrus','db','划船、深蹲和弯举三轮。第一轮先用轻重量。',dumbbells),
 define('band','弹力带 · 肩背','力量','适中','长弹力带、墙面','orchid','band','拉开与推墙交替，轻阻力外旋练肩袖。无需固定点。',band),
 define('combo','背臂核心 · 综合','力量','进阶','哑铃、长带、墙面、垫子','indigo','rowDB','哑铃、推拉、垫上核心分段练，整节无跳跃。',combo),
 define('A','背臂核心 · 肩胛稳定','力量','适中','长毛巾、墙面、垫子','cloud','arms','推墙、弯举后坐下划船，再做俯卧 W 和鸟狗式。',stability),
 define('B','下肢力量与稳定','力量','适中','椅子、墙面、垫子','peach','squat','深蹲后扶椅练单腿控制，最后仰卧做臀桥。',legs),
 define('C','背臂核心 · 侧向稳定','力量','适中','长毛巾、墙面、垫子','aqua','side','划船和俯卧 T 接左右侧桥，重点控制骨盆。',lateral),
 define('D','全身舒展与恢复','放松','轻松','椅子、墙面','gold','stretch','轻柔活动肩、髋、踝，再靠墙拉伸小腿，坐下放松腿后侧。',recovery),
 ...themes
]
// The history is newest first. Use local calendar days, so the suggestion
// changes in the morning even after a late workout. Keep gentle add-ons
// from obscuring yesterday's main session.
export function suggestedCourse(history,now=new Date()){
 const today=new Date(now.getFullYear(),now.getMonth(),now.getDate())
 const yesterday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1)
 const recent=history.filter(r=>r.complete&&r.when>=yesterday&&r.when<=now)
 if(!recent.length)return 'wake'
 if(recent[0].when>=today)return recent[0].id==='bed'?'chair':'bed'
 const main=recent.map(r=>r.id).filter(id=>!['bed','chair','wake','D','desk','yoga','chin','jaw','seated','hike'].includes(id))
 if(!main.length)return 'A'
 if(main.some(id=>['combo','interval','dumbbells','C'].includes(id)))return 'D'
 const upper=main.some(id=>['A','band','abs','posture','chairbox'].includes(id))
 const lower=main.some(id=>['lower','B','step','lying'].includes(id))
 if(upper&&lower)return 'D'
 if(upper)return 'B'
 return main.includes('B')?'C':'A'
}
export const group=id=>targets[id]
const targets=Object.fromEntries(movements.map(m=>[m.id,m.group]))

// Optional cooldowns reuse the regular player and never count as a second course.
const stretchPlans={
 trail:['站姿舒展','无器械',[set('4395',30),set('3411',30),set('2258',30)]],
 mat:['肩背舒展','床或垫子',[set('3413',40,20),set('3414',50,0,2,20)]],
 bed:['肩颈舒展','保持躺姿',[set('3413',60),set('5062',45)]],
 seated:['坐姿肩背与腿后侧舒展','一把椅子',[set('5128',30),both('10462',30,0)]],
 standing:['站姿舒展','靠近墙面',[set('4395',45),set('3411',30),set('1377',30,0,2,15)]],
 legs:['小腿和腿后侧拉伸','椅子和墙面',[set('1377',30,30,2,15),set('10462',30,0,2,15)]]
}
export function stretchFor(id,cooldown){
 const kind=cooldown||({seated:'seated',lying:'bed',hike:'trail',chin:'seated',jaw:'seated',desk:'seated',posture:'standing',yoga:'bed',chair:'seated',chairbox:'seated',bed:'bed',B:'legs',lower:'legs',wake:'standing',step:'standing',interval:'standing'})[id]||'mat'
 const [title,gear,ex]=stretchPlans[kind]
 return {...define(id,title,'放松','轻松',gear,null,null,'',ex),stretch:true}
}

// Old bookmarks were step indexes. Match each occurrence of an exercise
// so removing a walking block cannot turn a saved rest into a different lift.
export function resumeFor(saved){
 if(!saved||saved.flow===3||!Array.isArray(saved.done)||!Number.isInteger(saved.index))return saved
 const c=courses.find(x=>x.id===saved.id)
 if(!c||c.related)return saved
 const old={
 "wake": "2258 4395 3411 4420 1197 4420 3120 3411 4395 2258",
 "abs": "9977 2471 0276 9977 1241 9977 1241 9977 0276 2471 0276 9977",
 "step": "2258 3411 4420 3004 4420 3004 3120 3004 4420 3004 4420 3004 2258 3411 2258",
 "interval": "2258 4395 3411 4420 2258 9106 3004 1197 4420 9106 3004 1197 4420 9106 3004 2258 2258 4395 3411 2258",
 "lower": "2258 4395 3411 4420 2258 1197 3004 1197 4420 1197 1241 0133 0133 0276 2471 1241 0133 0133 0276 2471 1241 0133 0133 0276 2471 9977 3413 9977 3413 9977",
 "dumbbells": "2258 4395 3411 4420 2258 9102 9103 9101 9102 9103 9101 9102 9103 9101 2258 2258 2258 4395 3411 2258",
 "band": "2258 4395 3411 4420 2258 9104 9105 4395 9104 9105 4420 9104 9105 4395 2258 2258 2258 4395 3411 2258",
 "combo": "2258 4395 3411 4420 2258 9102 9103 9101 9102 9103 9101 9102 9103 9101 2258 9104 9105 4395 9104 9105 4420 9104 9105 4395 2258 9106 3004 1197 4420 9106 3004 1197 4420 9106 3004 1241 0133 0133 0276 2471 1241 0133 0133 0276 2471 1241 0133 0133 0276 2471 9977 3413 9977 3413 9977"
}
 const previous={
 "wake": "2258 4395 3411 4420 1197 3120 4420 1197",
 "chair": "5481 5481 5128 5128 8652 8652 8617 8617",
 "bed": "9977 5062 6754 6754 3413 3414 3414",
 "abs": "9977 2471 0276 1241 2471 0276 1241 0276 2471",
 "step": "2258 3411 4420 3004 4420 3004 3120 3004 4420 3004 4420 3004 4420",
 "interval": "4395 3411 4420 9106 3004 1197 4420 9106 3004 1197 4420 9106 3004 1197 4420",
 "lower": "3411 4395 1197 3120 1197 3120 1197 1241 0133 0133 0276 2471 1241 0133 0133 0276 2471 1241 0133 0133 0276 2471",
 "dumbbells": "4395 3411 1197 9102 9103 9101 9102 9103 9101 9102 9103 9101",
 "band": "4395 2922 9104 9105 2922 9104 9105 2922 9104 9105 2922",
 "combo": "4395 3411 3120 1197 9102 9103 9101 9102 9103 9101 9102 9103 9101 9104 9105 2922 9104 9105 2922 9104 9105 2922 9106 1197 3120 9106 1197 3120 9106 1197 3120 5042 3225 1241 0133 0133 0276 2471 5042 3225 1241 0133 0133 0276 2471 5042 3225 1241 0133 0133 0276 2471",
 "A": "4395 2941 0659 0659 2922 2922 3848 3848 3848 5042 5042 1241 1241 0276 0276",
 "B": "3411 3120 1197 1197 0791 0791 3120 3120 0795 0795 2471 2471",
 "C": "4395 2941 3848 3848 3848 2922 2922 0659 0659 3225 3225 5042 5042 0133 0133 0276 0276",
 "D": "4395 3411 8188 8188 0791 0791 0795 0795 1377 1377 10462 10462"
}
 const ids=(saved.flow===2?previous:old)[c.id]?.split(' ')||legacySteps[c.id]
 const remaining=c.steps.map((s,i)=>s.rest?null:i)
 const mapped=ids.map(id=>{
   const index=remaining.findIndex(i=>i!=null&&c.steps[i].id===id)
   if(index<0)return null
   remaining[index]=null
   return index
 })
 const pos=Math.floor(saved.index/2),same=mapped[pos]
 const done=saved.done.map(i=>mapped[i/2]).filter(i=>i!=null)
 // A removed walking block has no direct match. Resume at a similar point
 // in the new sequence, without awarding credit for the replacement work.
 let index=same
 if(index==null){
   const start=2*Math.floor(pos*c.count/ids.length)
   const available=c.steps.map((s,i)=>!s.rest&&!done.includes(i)?i:null).filter(i=>i!=null)
   index=available.find(i=>i>=start)??available.at(-1)??0
   if(c.steps[index].n===2&&c.steps[index].sets===2&&!done.includes(index-2))index-=2
 }else if(saved.index%2&&c.steps[index+1]?.rest)index++
 const restLength=c.steps[index].rest?saved.restLength:null
 const left=same==null||!!(saved.index%2)!==c.steps[index].rest?c.steps[index].sec:Math.min(saved.left,restLength??c.steps[index].sec)
 return {...saved,index,done,left,restLength,flow:3}
}

// Keep the canonical steps immutable so "按课程" can restore each individual gap.
export function withRest(course,seconds){
 if(course.stretch||seconds==null)return course
 const steps=course.steps.map(s=>s.rest?{...s,sec:seconds}:s)
 return {...course,steps,total:steps.reduce((sum,s)=>sum+s.sec,0)}
}
// Preserve elapsed time, including when an older bookmark used a different gap.
export function retimeRest(course,index,left,previous){
 const step=course.steps[index]
 if(!step.rest)return {index,left}
 const remaining=step.sec-Math.max(0,previous-left)
 return remaining>0?{index,left:remaining}:{index:index+1,left:course.steps[index+1].sec}
}
