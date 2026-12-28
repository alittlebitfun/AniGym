import {pick} from './i18n.js'
import {escapeText} from './custom.js'

// Newest first. Each record supplies the banner, unread marker, panel and
// destination. A new id automatically moves the previous item into history.
export const releases=[
 {"id":"2026-12-28-pulse","target":"quad","title":["四档律动上线，先试一分钟","Try a minute of Four Lanes","4レーンでまずは1分"],"body":["跟脚印踏步，看拳头出拳。熟悉之后，可以选 9、18 或 27 分钟。坐着也能试试提肛音游的 9 次轻提和放松。","Step on footprints and punch on fists. Then try 9, 18 or 27 minutes, or a seated round with nine gentle lifts and rests.","足跡でステップ、拳でパンチ。慣れたら9分、18分、27分のコースへ。座って軽く締めてゆるめる骨盤底リズムも9回試せます。"],"more":[["lift","提肛音游","Pelvic floor rhythm","骨盤底リズム"]]},
 {"id":"2026-12-23-beat-model-zip","target":"auto","title":["BEAT 可以连贴图一起导入了","Bring textures along in a ZIP","BEAT でテクスチャもまとめて読み込み"],"body":["导入 PMX、glTF 或部分 FBX 7.4 时，可以直接选原始 ZIP 或包含贴图的文件夹。支持更多带编号和日文名的骨骼。模型只在本机处理。","Select the original ZIP or folder for PMX, glTF and some FBX 7.4 rigs with textures. More numbered and Japanese joint names are supported. Models stay on this device.","PMX・glTF・一部の FBX 7.4 は画像を含む ZIP やフォルダから読み込めます。番号付き・日本語の骨名の認識を改善。モデルは端末内で処理します。"]},
 {"id":"2026-12-23-beat-hands","target":"auto","title":["BEAT 导入模型的握拳和服装修复","BEAT fixes for fists and outfits","BEAT の握り拳とウェアを修正"],"body":["带手指骨骼的模型现在会握拳、转腕和回防。修正了部分 VRoid 模型的顶点计数，导入旧版教练也能显示运动服。","Imported coaches with finger joints now close their fists, turn their wrists and return to guard. Fixed shared vertex counts for VRoid models and restored outfits on legacy AniGym coaches.","指のボーン付きモデルで拳を握り、手首を回してガードに戻ります。VRoid の共有頂点の数え方を修正し、旧コーチのウェアも復元しました。"]},
 {"id":"2026-12-23-beat-home","target":"auto","title":["BEAT 可以用自己的歌和模型了","Bring your music and coach to BEAT","自分の曲とモデルで BEAT"],"body":["首页新增入门、进阶和 BEAT 三种玩法。选一首本地音乐，自动生成双轨跟练，也可导入带人形骨骼的 VRM 或 GLB。文件只在本机处理。","Start easy, level up or choose BEAT on the home page. Build a two-lane workout from a local track and optionally import a rigged VRM or GLB coach. Files stay on your device.","ホームから入門・ステップアップ・BEAT を選べます。端末内の曲から2レーンの練習を作り、人型リグ付き VRM・GLB も読み込めます。ファイルは端末内で処理します。"],"more":[["hiit","试试 HIIT","Try HIIT","HIIT を試す"]]},
 {"id":"2026-12-22-robin-beat","target":"robin-cosmos","title":["知更鸟的四首歌加入 BEAT","Four Robin songs in BEAT","BEAT にロビンの4曲が登場"],"body":["从《在银河中孤独摇摆》开始，跟知更鸟·晴歌一起侧点、挥手、展翅。四首全曲都能跟练或打拍，选歌后再下载。","Start with Sway to My Beat in Cosmos. Step and wave with Robin in Follow or Tap mode. Each song downloads when selected.","「銀河を独り揺蕩う」からロビンとステップ。全4曲をフルでお手本・タップの両モードで楽しめます。選んだ曲だけダウンロードします。"],"more":[["robin-heart","使一颗心免于哀伤","If I Can Stop One Heart From Breaking","傷つく誰かの心を守ることができたなら"],["robin-hope","希望有羽毛和翅膀","Hope Is the Thing With Feathers","翼の生えた希望"],["robin-wind","唯有追赶风的方向","Only By Chasing the Wind","風を追いかけて"]]},
 {id:'2026-12-22-beat-compact',target:'beat-display',
  title:['BEAT 竖屏跟练新增紧凑布局','A compact portrait view for BEAT','BEAT の縦画面にコンパクト表示を追加'],
  body:['设置里可选「上下分栏」或「全底栏」。竖屏跟练时教练显示得更大，暂停后可以换视角。','Choose Split or Bottom in Settings for a larger coach in portrait follow mode. Pause to adjust the camera.','設定で「上下に分割」か「下部に集約」を選ぶと、縦画面のお手本モードでコーチが大きくなります。視点は一時停止中に変えられます。'],
  more:[['flare-hard','试练《耀斑》','Try Flares','「耀斑」を試す']]},
 {"id":"2026-12-22-phainon-shoulders","target":"flare-hard","title":["白厄的肩甲和衣摆调整","Phainon’s shoulder armor and coat","ファイノンの肩当てと裾を調整"],"body":["侧点开合时，肩甲跟着手臂抬起。交替提膝时，衣摆像放松踏步时一样沿着腿侧自然垂落。","Phainon’s shoulder armor lifts with his arms during step jacks. His coat now drapes along his thigh during knee lifts, as it does when marching.","サイドステップでは腕と一緒に肩当てが上がります。膝を上げるときも、足踏みと同じように裾が脚に沿って垂れるようになりました。"]},
 {"id":"2026-12-22-phainon-knee","target":"flare-hard","title":["白厄提膝动作与高清显示","Sharper Phainon and smoother knee lifts","ファイノンの膝上げと画質を改善"],"body":["白厄提膝时，衣摆和蓝带顺着腰侧垂落。高像素密度屏幕上的人物细节更清楚了。模型署名可在资源包说明里查看。","Phainon’s coat and ribbon now hang closer to his hip on knee lifts. Details are sharper on high-density screens. Model credits are in the pack details.","膝を上げたときの裾とリボンを調整しました。高精細画面で細部が鮮明になりました。モデルのクレジットはパックの説明で確認できます。"]},
 {"id":"2026-12-21-beat-portrait","target":"flare-hard","title":["BEAT 竖屏玩法与白厄动作优化","Portrait BEAT and Phainon updates","BEAT の縦画面とファイノンの動きを改善"],"body":["手机竖屏时，教练居中，音符从两侧落下。手动选择的轨道方向会保留。白厄的蓝带、衣摆和手掌位置也随动作做了调整。","In portrait, the coach stands between two falling lanes. BEAT remembers your manual lane choice. Phainon’s ribbon, coat and hands now follow his movements more closely.","縦画面ではコーチの両側にノーツが落ちます。手動で選んだレーンの向きは保存されます。ファイノンのリボン、裾、手の位置も動きに合わせて調整しました。"]},
 {"id":"2026-12-21-phainon-ribbon","target":"flare-hard","title":["白厄的蓝色腰带随步摆动","Phainon’s ribbon moves with his stride","ファイノンの青いリボンを調整"],"body":["调整了白厄腰侧的蓝带，踏步和走路时沿着白色衣摆外侧摆动。在《耀斑》选择 3D 白厄即可查看。","The blue ribbon now follows the outside of Phainon’s coat as he marches and walks. Select Phainon in 3D in Flares to see it.","足踏みや歩行中、青いリボンが白い裾の外側に沿って揺れるようになりました。「耀斑」で 3D のファイノンを選んでご覧ください。"]},
 {"id":"2026-12-21-phainon-drape","target":"flare-hard","title":["白厄的站姿和披风调整","Phainon’s cape and coat","ファイノンのマントと裾を調整"],"body":["白厄站立时，长衣摆现在顺着腿侧垂下。进入《耀斑》选择 3D 白厄，看看热身和踏步时的变化。","Phainon’s coat now falls closer to his legs. Select Phainon in 3D to see how the cape moves during the warm-up in Flares.","直立時の裾が脚に沿って落ちるように調整しました。「耀斑」で 3D のファイノンを選び、足踏み中のマントの動きもご覧ください。"]},
 {"id":"2026-12-21-flare-full","target":"flare-hard","title":["《耀斑》高强度全曲挑战","Flare · Full-length hard mode","「耀斑」高強度フルチャレンジ"],"body":["跟练和打拍都能练满 3 分 34 秒，212 拳之间穿插提膝和侧点，最后跟着尾音轻踏。白厄的提膝、侧点开合和衣摆也一起调整了。","Go the full 3:34 in Follow or Tap. Mix 212 punches with knee lifts and step jacks, then march to the last note. Phainon’s steps and coat now move together.","両モードで最後の余韻まで 3 分 34 秒。212 発のパンチに膝上げとサイドステップを組み合わせ、足踏みで締めくくります。ファイノンの動きと衣装も調整しました。"]},
 {"id":"2026-12-21-coach-shading","target":"packs","title":["3D 教练的光影更新了","New shading for 3D coaches","3D コーチの陰影を調整しました"],"body":["白厄、知更鸟·晴歌和波提欧增加了细描边，脸部和白色衣料的亮度也调低了。点「前往」选一位试练，已缓存的模型无需重下。","Phainon, Robin and Boothill now have finer outlines, softer highlights and richer shadows. Try a coach with your existing pack.","ファイノン、ロビン・晴歌、ブートヒルの輪郭と陰影を調整し、顔や白い服の明るさを抑えました。保存済みのパックで試せます。"]},
 {"id":"2026-12-21-phainon-outfit","target":"packs","title":["白厄的蓝金披风回来了","Phainon’s cape restored","ファイノンのマントを修正"],"body":["修复了披风纹样丢失和出拳时衣摆外撑的问题。已缓存白厄的话，无需重新下载。","The blue and gold pattern is back, and the coat hangs closer during punches. Your cached pack still works.","青と金の模様が戻り、パンチのときに裾が広がりすぎる問題も直りました。パックの再ダウンロードは不要です。"]},
 {"id":"2026-12-21-phainon-pack","target":"packs","title":["白厄加入 3D 教练","Meet Phainon in 3D","白厄（ファイノン）が 3D コーチに登場"],"body":["点「前往」试练白厄的直拳，也可以在普通课程和 BEAT 中选择他。首次选用时下载 4.6 MB。","Try Phainon’s straight punch or select him in workouts and BEAT. His 4.6 MB pack downloads on first use.","ファイノンとストレートを練習しよう。通常のトレーニングと BEAT で選べます。初回のみ 4.6 MB をダウンロードします。"]},
 {"id":"2026-12-21-coach-packs","target":"packs","title":["知更鸟·晴歌和波提欧加入 3D 教练","Two new 3D coaches","3D コーチが2人登場"],"body":["选一位教练试练，首次使用时仅下载所选角色。课程和 BEAT 都能切换。","Try Robin or Boothill in workouts and BEAT. Only the coach you select downloads.","ロビン・晴歌とブートヒルが登場。トレーニングと BEAT で、選んだコーチだけをダウンロードします。"]},
 {id:'2026-12-21-flare-vocal',target:'flare',
  title:['《耀斑》人声版上线','Flares with vocals','「耀斑」ボーカル版が登場'],
  body:['跟着 HOYO-MiX 和 YMIR 的《耀斑》出拳、侧点、提膝。可以跟练全曲，也可以单独挑战「点火」「追击」「爆发」。','Punch, step and lift your knees to Flares by HOYO-MiX and YMIR. Play the full song or pick Ignite, Chase or Blaze.','HOYO-MiX と YMIR の「耀斑」でパンチ、横ステップ、膝上げ。全曲のほか、点火・追撃・全開を個別に選べます。'],
  more:[['hiit','HIIT 三轮冲刺','HIIT · 3 rounds','HIIT 3ラウンド'],['remix','动作混音','Remix','リミックス']]},
 {id:'2026-12-21-beat-speed',target:'skyline',
  title:['BEAT 加载提速','Faster BEAT loading','BEAT の読み込みを高速化'],
  body:['试听和跟练共用一份音轨，切换速度不用重新下载。','Previews and workouts share one track. Change speed without another download.','試聴とトレーニングで音源を共有。速度を変えても再ダウンロードは不要です。']},
 {id:'2026-12-21-fireline',target:'fireline',
  title:['坐姿举拳与双侧音轨','Fist lifts and side lanes','座って拳上げと縦レーン'],
  body:['跟着《赤焰脉冲》左右举拳，随时切换横轨和竖轨。','Lift your fists to Fireline and switch between horizontal and vertical lanes.','「赤炎パルス」に合わせて拳を上げ、横・縦レーンを切り替えられます。']},
 {id:'2026-12-21-backup',target:'backup',
  title:['数据备份与恢复','Backup and restore','バックアップと復元'],
  body:['把训练记录、收藏和设置保存到文件，换设备时可以导入。','Export workouts, favorites and settings to take them to another device.','運動記録、お気に入り、設定をファイルに保存し、ほかの端末に移せます。']}
]
const latest=()=>releases[0]
const heading=()=>pick('版本更新','Updates','更新情報')
const copy=values=>escapeText(pick(...values))
const go=(item,label=pick('前往','Go','開く'))=>`<button class="updateGo" data-op="updateGo" data-target="${item.target}" aria-label="${label} · ${copy(item.title)}">${label}<span aria-hidden="true">→</span></button>`
export function updateBanner(get){
 const item=latest()
 return `<section class="updateBanner">
  <button data-op="updates" aria-haspopup="dialog"><b>${heading()}${get('updateRead','')===item.id?'':'<i class="updateDot"></i>'}</b><span>${copy(item.title)}</span></button>
  ${go(item)}
 </section>`
}
export function readUpdate(put){
 put('updateRead',latest().id)
 document.querySelector('.updateDot')?.remove()
}
export function showUpdates(modal,pop,put){
 readUpdate(put)
 modal(heading(),releases.map((item,i)=>`<details class="updateEntry" ${i?'':'open'}>
  <summary><small>${i?'':pick('最新','Latest','最新')+' · '}${item.id.slice(0,10)}</small><strong>${copy(item.title)}</strong></summary>
  <p>${copy(item.body)}</p>
  <div class="updateActions">${go(item)}${(item.more||[]).map(([target,...label])=>go({...item,target,title:label},copy(label))).join('')}</div>
 </details>`).join(''),'updatesPanel')
 pop.scrollTop=0
}
