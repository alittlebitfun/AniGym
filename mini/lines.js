import {movements} from './movements.js'
export const phrases={
 start:'开始！',stop:'辛苦啦，放松一下吧。',end:'练完啦！今天的训练就到这里，辛苦了。',join:'好，咱们继续。',voice:'嗨，我来陪你练。',again:'歇一会儿，咱们再做一组。',other:'先歇一会儿，下一组咱们换另一侧。',side:'换边。',turn:'反过来。',half:'已经过半啦，保持住。',ten:'还有十秒。',breath:'跟着自己的呼吸，慢慢来。',step:'很好，保持这个节奏。',free:'累了的话，走慢一点也可以。',yo:'放松肩膀，别忘了呼吸。',nextSide:'换另一边。',bravo:'做得好，先休息一下。',rest:'好，放松一下。',go:'来，开始！',reward:'解锁新礼物啦，练完记得去看看哦。'
}
export const chinese=n=>n<10?'零一二三四五六七八九'[n]:(n>=20?chinese(Math.floor(n/10)):'')+'十'+(n%10?chinese(n%10):'')
for(let i=1;i<=16;i++)phrases['n_'+i]=chinese(i)
for(let i=1;i<=9;i++)phrases['min'+i]='还剩'+chinese(i)+'分钟。'
for(const m of movements)phrases['next'+m.id]=m.intro
for(const m of movements)phrases['warn'+m.id]=m.warning??m.caution
for(let i=1;i<=3;i++)phrases['down'+i]=chinese(i)
phrases.min2='还剩两分钟。'
phrases.stretch='辛苦啦！要不要跟我一起拉伸一下？'
