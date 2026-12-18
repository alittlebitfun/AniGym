import {readFileSync,writeFileSync} from 'node:fs'
import {phrases} from '../../mini/lines.js'
const en={
 start:"Start!",stop:"Nice work. Relax.",end:"That's it for today. Great work!",join:"Let's continue.",voice:"Hi! Let's work out together.",again:"Take a break, then one more set.",other:"Take a break. We'll switch sides next.",side:"Switch sides.",turn:"Reverse.",half:"Halfway there. Keep it up!",ten:"Ten seconds left.",breath:"Take it slow. Breathe at your own pace.",step:"Good. Keep that rhythm.",free:"Slow down if you need to.",yo:"Relax your shoulders. Keep breathing.",nextSide:"Other side.",bravo:"Great job. Take a break.",rest:"And relax.",go:"Let's go!",reward:"New gift unlocked! Check it out after your workout.",stretch:"Great work! Ready for a stretch?"
}
const ja={
 start:"スタート！",stop:"お疲れさま。力を抜きましょう。",end:"今日のトレーニングはここまで。お疲れさまでした！",join:"続けましょう。",voice:"こんにちは！一緒に運動しましょう。",again:"少し休んで、もうひと組いきましょう。",other:"少し休んで、次は反対側です。",side:"反対側。",turn:"逆回し。",half:"半分です。その調子！",ten:"あと十秒。",breath:"自分の呼吸に合わせて、ゆっくり。",step:"いいですね。そのリズムで。",free:"疲れたら、ゆっくり歩いても大丈夫です。",yo:"肩の力を抜いて、呼吸を忘れずに。",nextSide:"反対側へ。",bravo:"いいですね。ひと休みしましょう。",rest:"力を抜いて。",go:"いきます！",reward:"プレゼントを獲得しました！終わったら見てみましょう。",stretch:"お疲れさま！一緒にストレッチしませんか？"
}
const numbers=['One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen','いち に さん よん ご ろく なな はち きゅう じゅう じゅういち じゅうに じゅうさん じゅうよん じゅうご じゅうろく']
for(const [index,d] of [en,ja].entries()){
 numbers[index].split(' ').forEach((n,i)=>{
  d['n_'+(i+1)]=n+'!'
  if(i<3)d['down'+(i+1)]=n+'!'
  if(i<9)d['min'+(i+1)]=index?'あと'+['いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん','きゅうふん'][i]+'。':n+' minute'+(i?'s':'')+' left.'
 })
}
for(const line of readFileSync(new URL('../seo/moves.txt',import.meta.url),'utf8').trim().split(/\r?\n/)){
 const [id,a,b,x,y]=line.split('|')
 en['next'+id]=a.replace('Warrior II','Warrior two')+'. '+x
 ja['next'+id]=b+'。'+y
 en['warn'+id]=x.split('. ').at(-1)
 ja['warn'+id]=id==='3411'?'肩を動かさずに、小さな円を描きます。':y.split('。').at(-2)+'。'
}
for(const d of [en,ja])if(Object.keys(d).length!==Object.keys(phrases).length||Object.keys(phrases).some(k=>!d[k]))throw Error('Missing cues')
writeFileSync(new URL('../../mini/i18n-lines.js',import.meta.url),'export const translations='+JSON.stringify({en,ja},null,1)+'\n')
