// Lane masks. A chord is one repetition, even in the two-key game.
export const LEFT=1, RIGHT=2, BOTH=LEFT|RIGHT
export const leadIn=3
export const travel=1.95

// One tick is an eighth note. The count-in stays three seconds.
export function chart(speed=1,track={id:'skyline',bpm:100}){
 const tick=30/track.bpm/speed
 const time=n=>leadIn+n*tick
 const notes=[]
 let cursor=0
 function phrase(count,pattern,step,section){
  for(let i=0;i<count;i++){
   notes.push({at:time(cursor),lane:pattern[i%pattern.length],section})
   cursor+=step
  }
 }
 if(track.id==='fireline'){
  // 8 bars of half-time lifts, 8 on the beat, a 4-bar bridge and a 12-bar finale.
  phrase(16,[LEFT,RIGHT],4,'lift')
  phrase(32,[LEFT,RIGHT],2,'drive')
  phrase(8,[BOTH],4,'power')
  phrase(32,[RIGHT,RIGHT,LEFT,LEFT],2,'double')
  phrase(8,[BOTH],4,'finish')
  return {tick,notes,stages:[16,40,40],end:time(cursor)}
 }
 phrase(30,[BOTH],2,'both')
 phrase(20,[LEFT,RIGHT],2,'alternate')
 const rest=time(cursor)
 cursor+=4
 phrase(20,[RIGHT,LEFT],1,'fast')
 phrase(24,[LEFT,LEFT,RIGHT,BOTH],2,'pattern')
 phrase(6,[LEFT,RIGHT],1,'sprint')
 return {tick,notes,stages:[30,40,30],rest,end:time(cursor+2)}
}

export function judge({notes}){
 let current=0,pressed=0,worst=0
 const stats={perfect:0,good:0,miss:0,combo:0,best:0}
 function settle(grade){
  stats[grade]++
  stats.combo=grade==='miss'?0:stats.combo+1
  stats.best=Math.max(stats.combo,stats.best)
  current++
  pressed=worst=0
  return grade
 }
 function advance(now){
  let missed=false
  while(current<notes.length&&now>notes[current].at+.14){
   settle('miss')
   missed=true
  }
  return missed?'miss':null
 }
 function tap(now,lane){
  const missed=advance(now)
  const note=notes[current]
  if(!note||now<note.at-.14||pressed&lane)return missed
  if(!(lane&note.lane))return settle('miss')
  pressed|=lane
  worst=Math.max(worst,Math.abs(now-note.at))
  return pressed===note.lane?settle(worst<=.07?'perfect':'good'):null
 }
 return {advance,tap,stats}
}
