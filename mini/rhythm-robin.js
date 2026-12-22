// On-demand dance pack. Beat zero is measured against the supplied vocal recordings.
import {pick,t} from './i18n.js'
import {movement,studioExtras} from './movements.js'

// Pose keys belong to the chart. Reuse catalogue names for matching exercises.
const lateralRaise=studioExtras.find(m=>m.id===4)
export const moves={
 sway:[pick('左右摇摆','Sway','左右に揺れる'),pick('左右点地，手臂随身体摆动','Step side to side with a gentle arm swing','左右にステップして腕を振ろう')],
 wave:[pick('侧点挥手','Step and wave','横ステップで手を振る'),pick('侧点一步，同侧手向上挥','Step out and wave on the same side','横に一歩、同じ側の手を上げよう')],
 star:[t(movement('9107').name),pick('左右轮流点地，双臂舒展成 V 字','Alternate toe taps and open both arms in a V','左右交互に踏み、両腕をV字に')],
 reach:[pick('交替前伸','Reach','交互に伸ばす'),pick('重心轻移，手臂缓缓向前送','Shift your weight and reach forward','重心を移してゆっくり前へ')],
 wing:[t(lateralRaise.name),pick('双圈同时亮起，双臂向两侧抬到肩高','Raise both arms out to shoulder height on paired notes','両方光ったら両腕を横に肩の高さまで上げよう')],
 step:[pick('侧点推手','Side push','横へプッシュ'),pick('向旁点地，同侧手掌向前推','Tap to the side and push forward','横に踏んで同じ側の手で押そう')],
 wind:[pick('侧点斜上举','Diagonal reach','横ステップで斜め上げ'),pick('同侧手斜上举，另一臂侧平举','Step out, reach up on that side and out on the other','踏む側の手を斜め上に、反対の腕を横へ')]
}
// Each section stores its first bar, movement and beats per gesture.
const charts={
 'robin-cosmos':{bpm:100,offset:0.49,duration:165.46347916666667,last:65,sections:[
  [2,'sway',2],[4,'step',2],[8,'wave',2],[12,'reach',4],[15,'sway',2],
  [19,'star',2],[23,'step',2],[25,'sway',2],[29,'wave',2],[33,'reach',4],
  [36,'star',2],[40,'wave',2],[45,'wing',4],[49,'step',2],[53,'sway',2],
  [57,'star',2],[61,'wave',2],
 ]},
 'robin-heart':{bpm:80,offset:1.74,duration:202.16397916666668,last:64,sections:[
  [2,'reach',4],[4,'sway',4],[8,'reach',4],[12,'wing',4],[16,'wave',4],
  [20,'wing',4],[24,'reach',4],[26,'sway',4],[30,'reach',4],[34,'wave',4],
  [38,'wing',4],[40,'star',2],[44,'wave',2],[48,'sway',4],[52,'reach',4],
  [56,'wing',2],[60,'wave',4],
 ]},
 'robin-hope':{bpm:128,offset:0.29,duration:229.9945,last:120,sections:[
  [2,'wing',4],[8,'sway',2],[16,'step',2],[24,'reach',4],[32,'star',2],
  [36,'step',2],[40,'wave',2],[44,'star',2],[48,'sway',2],[56,'step',2],
  [64,'star',2],[68,'wave',2],[72,'step',2],[76,'star',2],[80,'wing',4],
  [88,'wave',2],[96,'star',2],[100,'step',2],[104,'wave',2],[108,'star',2],
  [112,'wing',4],
 ]},
 'robin-wind':{bpm:124,offset:-0.016,duration:123.871,last:63,sections:[
  [3,'sway',4],[5,'wave',2],[9,'step',2],[13,'reach',4],[17,'wing',4],
  [21,'wind',2],[25,'star',2],[27,'wing',4],[29,'wave',2],[33,'wind',2],
  [37,'sway',2],[41,'step',2],[45,'wing',4],[47,'wind',2],[51,'star',2],
  [53,'wing',4],[55,'wave',2],[59,'wind',2],[61,'wing',4],
 ]},
}
export function score(id,speed,lead){
 const {bpm,offset,duration,last,sections}=charts[id],beat=60/bpm
 const at=seconds=>lead+seconds/speed
 const notes=[],stages=[]
 for(const [section,[bar,pose,stride]] of sections.entries()){
  const stop=sections[section+1]?.[0]??last
  const count=(stop-bar)*4/stride
  stages.push(count)
  for(let i=0;i<count;i++){
   const time=offset+(4*bar+i*stride)*beat
   const lane=pose==='wing'?3:1+notes.length%2
   notes.push({at:at(time),pose,lane,section})
  }
 }
 // Neighbouring movements meet at rest halfway between their peaks.
 for(const [i,n] of notes.entries()){
  n.start=i?(n.at+notes[i-1].at)/2:n.at-(notes[1].at-n.at)/2
  n.end=notes[i+1]?(n.at+notes[i+1].at)/2:at(offset+last*4*beat)
  n.sign=n.lane===2||n.lane===3&&i%2?-1:1
 }
 return {speed,tick:beat/2/speed,notes,stages,end:at(duration)}
}
export function motion(song,time){
 const n=song.notes.find(note=>time<note.end)??song.notes.at(-1)
 const phase=time<n.at?(time-n.start)/(n.at-n.start):(n.end-time)/(n.end-n.at)
 const si=n.sign*Math.sin(Math.max(0,phase)*Math.PI/2)
 return {pose:n.pose,si,n}
}
export function cue(song,time,tap){
 const {n}=motion(song,time)
 const start=time<n.start,finish=time>=n.end
 const next=song.notes.find(note=>note.section>n.section)
 const left=Math.ceil((next?.start??song.notes.at(-1).end)-time)
 const stage=pick('第 '+(n.section+1)+' 段','Part '+(n.section+1),'第'+(n.section+1)+'パート')
 const soon=pick('接下来 · ','Next · ','次は · ')
 if(start)return {stage,badge:'♫',label:pick('准备','Ready','準備'),hint:soon+moves[n.pose][0]}
 if(finish)return {stage,badge:'♫',label:pick('放松收尾','Cool down','クールダウン'),hint:pick('放下双手，放松肩膀','Lower your arms and relax','両腕を下ろしてリラックス')}
 const [label,tip]=moves[n.pose]
 const hint=next&&left<=2?soon+moves[next.pose][0]:tap?pick('跟着音符打拍，双圈同时按','Tap on the beat, pairs together','音に合わせてタップ。両方なら同時押し'):tip
 return {stage,label,badge:left+'s',hint}
}
const pair=f=>[-1,1].map(f)
// The 3D model faces the viewer, so its positive X appears on the left.
export function pose3d({pose:type,si}){
 const a=Math.asin(si)
 const fast=['star','step','wind'].includes(type)
 const x=si*(type==='wind'?-.026:type==='sway'?.048:fast?.018:.019)
 const y=.937-(fast?.032:.016)*si*si
 const P={hip:[x,y,.012],rot:[-.014,-.06*si,-.045*si],chest:[.015,.19*si,.103*si],head:[-.028,-.09*si,-.082*si],knees:pair(s=>[s*.136,.5,-.5]),
  target:[0,.9,0],radius:1.065,width:.65,pitch:.082,yaw:0,
  shoes:pair(s=>[0,-s*.09,0]),feet:pair(s=>{const q=Math.max(0,s*si)**2;return [s*(.092+q*(fast?.15:type==='sway'||type==='wave'?.091:.008)),.137+(fast?.042:type==='wing'||type==='reach'?0:.022)*Math.sin(2*a)**2*(s*si>0?1:0),.02-q*(fast?.086:0)]}),wrists:[],elbows:[],palms:[],hands:[],curl:.11}
 for(let s of [-1,1]){
  const hit=Math.max(0,si*s)**2
  let h=.35+.28*hit, z=.19
  if(type==='wind'){
   // Shift onto the supporting foot while the other toe taps out.
   h=.35+1.07*si**2+1.02*hit
   z=.19-.04*hit
   P.chest=[.015,.135*si,.175*si]
   P.head=[-.028,-.21*si,-.105*si]
  }
  if(type==='wave')h+=1.7*hit
  if(type==='wing')h=.35+1.29*si**2
  if(type==='reach'){h=.39+.92*hit;z+=.19*hit}
  if(type==='star')h=.4+1.76*si**2
  if(type==='step'){h=.37+.92*hit;z+=.18*hit}
  if(type==='sway')h=.34+1.02*hit
  const r=Math.sqrt(.414**2-z**2)
  const dx=s*Math.sin(h)*r,dy=-Math.cos(h)*r
  P.wrists.push([x+s*.11+dx,y+.366+dy,-z])
  P.elbows.push([x+s*.165+dx*.53,y+.33+dy*.53,.08])
  P.palms.push([0,-.35,-1]);P.hands.push([s*Math.sin(h+.22),-Math.cos(h+.22),-.27])
 }
 return P
}
export function pose2d(state,p){
 const world=pose3d(state),dx=-world.hip[0]*265,dy=(.937-world.hip[1])*265
 for(const v of [p.hip,p.neck,...p.leg,...p.sh]){v[0]+=dx;v[1]+=dy}
 p.headAngle=state.si*4
 for(let i=0;i<2;i++){
  const s=i?1:-1,[x,y]=world.feet[1-i]
  p.an[i]=[-x*265,218-(y-.137)*265]
  p.kn[i]=[(p.an[i][0]+p.leg[i][0])*.5+s*3,(p.an[i][1]+p.leg[i][1])*.5]
  const w=world.wrists[1-i]
  const a=Math.atan2(Math.abs(w[0]-world.hip[0])-.11,world.hip[1]+.366-w[1])
  const push=(w[2]+.19)*120
  const arm=(base,len,ang)=>[base[0]+s*len*Math.sin(ang),base[1]+len*Math.cos(ang)]
  p.el[i]=arm([p.sh[i][0]-s*11,p.sh[i][1]],74+push,a-.08)
  p.wr[i]=arm(p.el[i],67+push,a+.08)
 }
 return p
}
