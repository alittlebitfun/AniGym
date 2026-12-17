# AniGym 动作模板

在 `mini/movements.js` 的对应分类下复制一个条目，位置决定动作室菜单顺序。下例取自现有动作，新增时请使用空闲 ID。

```js
{id:'5481',name:'坐姿脚滑动',group:'legs',areas:'quad ham',difficulty:'轻松',
   period:2.5,unit:'次',side:'alternate',
   muscle:'股四头肌和大腿后侧肌群',cue:'坐稳，脚跟贴地，一只脚向前滑，收回来再换脚。',
   caution:'用稳固、没有滚轮的椅子，脚下留出滑动空间。',intro:'好，咱们先活动一下大腿。坐稳了，脚跟贴着地面，往前滑，再慢慢收回来。左右脚交替。'}
```

- 课程动作 ID 使用至少四位的数字字符串，保留前导零。动作室独立示范用 `studioExtras` 的数字 ID，不能排入课程。
- `group` 指定跟练高亮分区，`areas` 用空格分开课程概览肌群，对应 `mini/muscles.js` 里的名称。新增分区还需绘制对应图形。`muscle` 是教练详细说明。难度取轻松、适中、进阶，按动作本身评定。
- `period` 是每次计数的秒数，交替动作只计单侧。保留分数写法可避免周期舍入。静态保持用 `period:0,unit:''`。动作室上下半程提示可用 `first` 和 `last` 成对设置。
- `side` 默认 `none`。`alternate` 逐次换侧，动作室展示两次。`half` 在一组中点镜像。`set` 每组换侧，请在课程中成对编排。`reverse:true` 在半程反转方向，可与整组换侧共用，参照 8188。
- `cue` 和 `caution` 供屏幕显示。`intro` 和 `warning` 对应口令键 `next<ID>` 和 `warn<ID>`，省略 `warning` 会使用 `caution`。变更口令后需同步录制男女声，检查脚本只能确认片段索引存在。

接下来在 `mini/keyframes.js` 登记时间线，分别检查 SVG 与骨骼适配、遮挡、支撑点和器械。通过 `mini/courses.js` 里的 `set` 或 `both` 排课。脚本不会自动生成新动作姿势、录音或发布版本。

在项目根目录执行 `node mini-tools/check-catalog.mjs` 和 `node mini-tools/check-motion.mjs`。重构时可在第一条命令末尾附上旧项目根目录，逐项对比课程、拉伸、肌群图、难度、口令和计数边界。

## 关键帧与渲染

跟练和动作室都读取 `mini/keyframes.js`。同一个动作 ID、动作内时间（秒）和单次时长，分别用 `sampleMotion(id,t)` 和 `sampleMotion(id,t,period,'world')` 取样。跟练的半程反向、半程换边、计数和整组镜像由播放器先处理，绘制层不要再换一次。

以现有哑铃弯举为例，`rep` 是 `[[0,0],[.5,1],[1,0]]`。每个点的前一项表示本次动作已过去的时间比例，后一项是从起始姿势到发力姿势的比例。中间使用余弦缓动。

```js
'9101': {
  family:'strength',
  keys:rep,
  joints:{forearm:[[12,131],[.19,2.36]]}
}
```

- `family` 选择已有姿势函数。哑铃弯举在 2D 里用前臂角度算手腕投影，3D 里用同一进度驱动骨骼。关节的两组起止值分别用 SVG 角度和骨骼弧度表示，局部零点和投影不同。
- 想让某个动作在顶端停留 20%，可单独给它设置 `keys:hold(.2)`，即从 40% 到 60% 保持。也可以填入多段关键帧，例如 `[[0,0],[.25,.4],[.6,1],[.8,1],[1,0]]`。不要改动所有动作共用的 `rep`。
- `world` 只给原来有不同停顿或接触条件的动作使用。比如臀桥在 2D 使用 `hold(.2)`，在 3D 使用原有垫上支撑节奏。计次、换边和整组时长仍共用。静态动作的 `seconds` 只控制示范循环，`settle` 让身体进入保持姿势后停住。
- `alternate` 给出第一侧方向，`gain`、`soft` 校正 SVG 的伸展幅度和缓动。行走和绕环使用 `stride`、`orbit` 通道。开合跳和侧点开合使用共用的 `jump`、`tap` 计算腾空和落地。`active` 控制 3D 肌群高亮侧。
- 现有姿势函数有按动作 ID 区分的器械、手型和动作细节。新变体需检查该分支。新动作类型在 `mini/poses.js` 和 `mini-tools/lab/stand.js`、`chair.js`、`floor.js` 三者之一接入同名 `family`。检查视窗、遮挡、地面接触、肌群高亮和器械位置。3D 构建保留对共用模块的直接导入。

## 回归检查

从项目根目录执行。使用已有 Three.js 和 esbuild 环境构建，浏览器检查需要本机 Chrome 和 Playwright。旧版本目录需包含独立的 `mini/` 和 `mini-tools/lab/`。没有旧目录时仍可执行前三项。

```sh
node mini-tools/check-catalog.mjs
node mini-tools/check-keyframes.mjs
node mini-tools/check-characters.mjs
node mini-tools/check-template-parity.mjs "$BASE"
sh mini-tools/lab/build.sh
# 两个仅监听本机的服务分别提供基线与当前构建的 /mini/。
node mini-tools/check-webgl-parity.mjs 8736 8737
node mini-tools/check-3d.mjs http://127.0.0.1:8737
node mini-tools/check-3d.mjs http://127.0.0.1:8737 male
```

对照检查用于保持原有画面。它对姿势数值允许 1e-9 误差，并核对 SVG 图层顺序。WebGL 检查在同一浏览器上逐帧对照像素摘要。计划新增动作、皮肤或调整旧动作时，应单独核对预期变化，保留原有项目的回归覆盖。
