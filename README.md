# AniGym · 次元健身房

**简体中文** · [English](README.en.md) · [日本語](README.ja.md)

**你的第一家二次元健身房，开在浏览器里。**

AniGym 是一款免费开源的二次元健身应用。给两位动漫教练换装，跟着三语口令和 2D、3D 示范在家运动。完成两组坐姿夹背可解锁小猫贴纸，训练日历会在当前浏览器里记录你练过的课程和时长。无需下载或注册。

[23 节课程](https://gym.aibitfun.com/mini/guide/zh/#workouts) · [100 个动作图解](https://gym.aibitfun.com/mini/guide/zh/#moves) · [English guide](https://gym.aibitfun.com/mini/guide/en/) · [日本語ガイド](https://gym.aibitfun.com/mini/guide/ja/)

[在线跟练](https://aibitfun.com/anigym) · [3D 动作室](https://gym.aibitfun.com/mini/lab/) · [3D 模型格式](#3d-模型格式) · [本地运行](#本地运行) · [开发指南](#开发指南) · [与 openGym 的关系](#与-opengym-的关系)

## 先玩一分钟

[四档律动体验](https://gym.aibitfun.com/mini/?view=rhythm&track=quad&utm_source=github) · [9 分钟](https://gym.aibitfun.com/mini/?view=rhythm&track=quad&level=9&utm_source=github) · [18 分钟](https://gym.aibitfun.com/mini/?view=rhythm&track=quad&level=18&utm_source=github) · [27 分钟](https://gym.aibitfun.com/mini/?view=rhythm&track=quad&level=27&utm_source=github) · [提肛音游](https://gym.aibitfun.com/mini/?view=rhythm&track=lift&utm_source=github) · [用自己的音乐跟练](https://gym.aibitfun.com/mini/?view=rhythm&track=auto&utm_source=github)

- **四档律动**　先看脚印，碰到白线时往旁边点一步。跟上节奏后，再加高低拳和微蹲。想挑战手速就切到「打拍」，用 D、F、J、K 或触屏玩。
- **提肛音游**　坐姿跟练 60 秒，9 次轻提提示，中间留出放松时间。切到「打拍」后只用手指玩，蓝条按住，黄圈轻点。两种玩法都不用摄像头，跟练记时长，打拍只看按键或触屏。
- **自定义 BEAT**　拖入一首歌，或点「试用《脉冲接力》」。浏览器自动找拍点、排动作。同一首歌可以试试坐姿轻练、全身律动和节奏拳击。音乐和模型都在本机处理，退出编辑器后需重新选择。

双轨音游里可以分别给左右音符换图。在「音符外观」里选 PNG、WebP 或 JPG，每张最多 5 MB，图片保存在当前浏览器。

![首页展示今日推荐和不同器械、强度的课程](docs/home.png)

## 从今天想练的一组开始

- 在工位坐了很久？跟着做一节 [5 分钟工位坐姿舒展](https://gym.aibitfun.com/mini/guide/zh/workouts/chair/)，只需要一把椅子。
- 想在家安静地运动？试试 [12 分钟低冲击有氧](https://gym.aibitfun.com/mini/guide/zh/workouts/step/)，全程不用跳。
- 想看清一个动作？打开[哑铃弯举](https://gym.aibitfun.com/mini/guide/zh/moves/9101/)，进入 3D 动作室，转到侧面，暂停看手肘的位置。

## 可以怎么玩

- **选一节现成的课**　15 节精选课和 8 节主题课，开始前可以查看动作顺序、目标肌群和预计时长。
- **按场景跟练**　在「主题推荐」里选全程坐姿、全程躺姿或徒步前热身。做完 6 分钟徒步热身，可直接打开徒步计时。
- **调节节奏**　跟练支持 0.5× 到 2× 倍速，3D 动作室另外提供 0.25×。示范按整次动作调整，课程时长不变。按课程休息时，连续的自定义走路或踏步组可以无间隔衔接。
- **课程实验室 · 音游模式**　在「主题推荐」里按需下载「工位勾脚 100 次」《逆光宣言》或「坐姿举拳 96 次」《赤焰脉冲》。两节课共用舞台和音效，支持试听和 0.5×、0.75×、1× 三档速度。默认横轨从右向左，上轨对应左侧，下轨对应右侧。切到竖轨后，音符在教练左右两边向下落。运动时也能切换，浏览器会记住选择。跟练时到圈勾脚或举拳，双侧同时动作算一次，完成后记入运动日历。打拍挑战用触屏或 A / D 键，双音同时按，只记录本局得分。
- **运动计时**　首页可选正计时或最长 99 小时 59 分钟的倒计时，收起后继续计时。暂停时间不计入运动日历。浏览器冻结后台页面时，恢复后会补算时长，提醒可能延迟。
- **自己排课**　从 100 个动作中按部位和器械筛选，调整顺序、时长和组数，保存到当前浏览器。
- **换个角度看动作**　跟练时可在 2D 和 3D 之间切换。进入动作室后，可以旋转模型、暂停或拖动进度条。橙色高亮表示目标部位。
- **跟着口令练**　两位教练每人每种语言各有 249 条口令。在首页齿轮的「语言」中选择一次，界面和语音同步切换。浏览器会记住选择。训练支持换边、组间休息和断点续练。

![哑铃弯举的 3D 跟练画面，包含肌群高亮、倒计时和动作提示](docs/workout.png)

## 能让自己喜欢的角色当教练吗？

**我们的愿景是让每个人都能和自己喜欢的角色一起运动。** 公开仓库内置两位教练，2D 模式可以混搭发型、上衣、下装和鞋子，完成训练还能解锁饰品和拍立得。

开发者可以按[角色模板](mini-tools/characters.md)适配原创或已获授权的角色。在[自定义 BEAT](https://gym.aibitfun.com/mini/?view=rhythm&track=auto&utm_source=github)的「3D 教练」里，选一个带骨骼和蒙皮的模型，或直接导入含贴图的 ZIP。

想知道我们为什么做这个？可以看看[从《健身环大冒险》到两分钟打怪课](https://gym.aibitfun.com/mini/blog/zh/anime-fitness-games/)。想给教练换造型，先看[2D 换装能改到哪一步](https://gym.aibitfun.com/mini/blog/zh/avatar-customization/)，再看[同一个动作在 2D 和 3D 里怎么演示](https://gym.aibitfun.com/mini/blog/zh/2d-vs-3d-fitness/)。

## 3D 模型格式

想让自己的角色跟练，优先找 **带全身人形骨骼、蒙皮权重和内嵌贴图的 GLB（glTF 2.0）**。AniGym 在播放时驱动骨骼，模型里不用预先做好 100 个动作。自定义 BEAT 会在本机读取模型，退出编辑器后清除。

| 手里的文件 | 接入前要做什么 |
| --- | --- |
| 已绑定的 `.glb` 或 `.vrm` | 可直接选文件，最多 40 MB。支持兼容的 Mixamo、VRoid 骨架和带人形映射的 VRM 0.x、1.0。 |
| `.gltf`、`.pmx` 或部分 `.fbx` | 保留贴图目录，选择整个文件夹或 ZIP。glTF 限一个 `.bin`，PMX 2.0/2.1 读取基础骨架、蒙皮和主贴图，FBX 仅实验支持部分 7.4 二进制模型。 |
| 静态模型、`.obj`、`.usdz` 或其他 FBX | 检查人形骨骼和蒙皮权重，缺失时先补齐，再导出带内嵌贴图的 GLB。 |

文件夹和 ZIP 最多 512 项，解压后合计不超过 80 MB，转换后的 GLB 不超过 40 MB。详见[模型导入和兼容性说明](docs/beat-auto.md)。

**下载前看什么？** 找标有 **Rigged**（已绑骨）和 **Skinned**（已蒙皮）的版本。比如，仓库里的[女教练](mini/lab/coach.glb)和[男教练](mini/lab/coach-male.glb)都没有预录动画，但都能跟练。发布前请确认作者允许修改和公开分发模型。

**开发者自检**　检查 glTF 的 `skins` 和人体网格上的 `JOINTS_0`、`WEIGHTS_0`。内置教练的[骨骼驱动](mini-tools/lab/rig.js)按 `J_Bip_*` 查找关节。新模型需要逐一对应骨骼，并按[动作坐标约定](mini-tools/lab/contract.md)和[材质映射](mini-tools/lab/fabric.js)调试。

## 与 openGym 的关系

AniGym（次元健身房）是受 [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) 启发的中文跟练应用。AniGym 是独立开发和维护的非官方项目，可以单独部署，无需 openGym 账号或服务端。

- **动作编号**　AniGym 的 100 个动作中，89 个沿用 [openGym v1.4.7 动作目录](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse) 中的编号。例如，坐姿夹背在两个项目中都是 [`5128`](https://github.com/DuarteSantos8/openGym/blob/v1.4.7/catalogue/exercises/5128.json)。其余 11 个使用 AniGym 自定义编号。
- **训练计划**　AniGym 最初的六套计划采用了 openGym 的[计划格式](https://github.com/DuarteSantos8/openGym/blob/v1.4.7/frontend/src/lib/plan-share.js)。现在的[课程编排](mini/courses.js)仍用 `restSec` 和 `nextRestSec` 分别设置组间和换动作时的休息时间。AniGym 也保留了[动作提示和旧版进度映射](mini/plan.js)，方便老用户接着练。
- **代码和内容**　AniGym 用原生 JavaScript 实现跟练界面，用 Python 和 SQLite 统计练习与收藏次数。运行时不依赖 openGym 的 React 前端或 Node.js 后端。课程、三语口令、2D 和 3D 动画均为 AniGym 单独制作，仓库未收录原项目的运动图片或动画。

感谢 [@DuarteSantos8](https://github.com/DuarteSantos8) 和所有 [openGym 贡献者](https://github.com/DuarteSantos8/openGym/graphs/contributors) 整理并开放动作目录和训练计划格式。有了这份基础，AniGym 可以沿用熟悉的动作编号，专注于把每个动作示范清楚、用中文讲明白。

## 本地运行

需要 Python 3.10+ 和现代浏览器。仓库提供预构建的前端和语音包，启动时无需安装第三方 Python 包或运行 Node.js。

仓库内置两位基础教练、原创练习曲和自定义 BEAT。官网另有独立曲包和角色包，这些资源不随源码分发。

```sh
git clone https://github.com/alittlebitfun/AniGym.git
cd AniGym
python3 dev.py
```

打开 [本地课程](http://127.0.0.1:8737/mini/) 或 [本地动作室](http://127.0.0.1:8737/mini/lab/)。端口被占用时可运行 `MINI_PORT=9000 python3 dev.py`，使用终端打印的地址。3D 需要 WebGL 2，跟练页默认使用 2D。

### 数据保存在哪里

自定义课程、训练历史、体重、教练和换装偏好保存在当前浏览器。清除站点数据会清除这些记录，共用浏览器的其他人也能看到它们。

在首页齿轮中打开 **数据备份与恢复**，选择 **导出当前数据**。换设备时，用同一入口导入 JSON 文件，核对时间和记录数后确认。恢复会覆盖当前浏览器里的 AniGym 数据，建议先导出一份原记录。计时器恢复后会暂停在导出时的进度。文件含昵称、体重等个人数据，未经加密，请妥善保管。

收藏和练习次数由同一站点的 `/mini/api/courses` 统计。浏览器发送预设课编号、操作类型和随机键，服务用摘要去重。自定义课不参与统计。本地运行时，计数写入当前目录的 `counters.sqlite`，可用 `MINI_DB` 指定其他路径。

### 自行部署

`dev.py` 仅供本机预览。部署时将 `mini/` 作为静态目录挂载到 **/mini/**，并将同源的 **/mini/api/courses** 单独反向代理到计数服务。不要把项目根目录或数据库发布为静态资源。

```sh
MINI_ORIGIN=https://fitness.example.org MINI_DB=/var/lib/mini/counters.sqlite python3 community/server.py
```

将示例域名改为实际站点源地址（不含末尾斜杠），提前创建可写的数据目录。服务默认监听 `127.0.0.1:8080`。代理应覆盖 `X-Mini-Client` 为真实客户端地址，供限流使用。仅部署静态目录时可以跟练，收藏与共享计数需要计数服务。发布修改版时，请将首页的源代码链接指向对应版本。

### 音游统计

首页齿轮里的「音游匿名统计」默认开启，可以随时关闭。浏览器发出 GPC 或 Do Not Track 信号时，统计自动关闭。开局和结算时，浏览器会向本站发送随机浏览器编号、随机局号、曲目标识、来源平台、开局时间和事件类型。自选音乐统一记作「自定义 BEAT」，不发送文件、文件名或分数。

自部署时，`beat.sqlite` 默认和 `MINI_DB` 在同一目录，可用 `MINI_BEAT_DB` 另设路径。服务保存编号摘要，写入时清理 120 天窗口以外的记录。两个数据库都应放在公开目录外。要看最近 90 天按北京时间、曲目和来源汇总的开局、完成、复玩和回访数据，在服务器上运行下面的命令，将路径换成实际数据库位置。

```sh
python3 community/beat_metrics.py report /var/lib/mini/beat.sqlite
```

人数按浏览器去重，同一个人换设备可能重复计数。同一浏览器也可能玩多首歌，各曲目的玩家数不能直接相加。

## 开发指南

| 想修改的内容 | 入口 |
| --- | --- |
| 动作、节奏、换边 | [动作模板](mini-tools/movements.md) 和 `mini/keyframes.js` |
| 课程与自定义编排 | `mini/courses.js`、`mini/custom.js`、`mini/composer.js` |
| 角色与 3D 动画 | [角色模板](mini-tools/characters.md) 和 `mini-tools/lab/` |
| 台词和音频区间 | `mini/lines.js`、`mini/clips.js`、`mini/male-clips.js` 和[英日语音制作说明](mini-tools/voice/README.md) |
| [两种玩法与判定说明](docs/beat-pulse.md) | `mini/beat-pulse.js`、`mini/beat-pulse-chart.js` |
| 音游与预设课统计 | `community/beat_metrics.py`、`community/server.py` 和 `community/courses.json` |

使用 Node.js 22 和 npm。修改 3D 源码后重新构建，再提交 `mini/lab/` 的对应产物。

```sh
npm ci
npm run build
npm test
npm run test:stats
```

要复测两种玩法和双轨换图，先运行 `npx playwright install chromium`，启动 `python3 dev.py` 后，在另一个终端运行 `npm run test:beat-browser`。浏览器测试拦截统计请求，长课用加速时钟检查结算。

跟练、倍速、计时器、专题和休息间隔可以用 `npm run test:training` 在独立的 Edge 测试窗口验证。先启动本地预览服务，默认端口为 8737。也可以用 `BROWSER_CHANNEL=chrome npm run test:training` 切换到 Chrome。

完整浏览器回归测试使用本机 Google Chrome。测试会操作本机测试数据库中的收藏和练习次数。先关闭已有预览服务，在独立终端中运行 `MINI_DB=test.sqlite MINI_BEAT_DB=test-beat.sqlite python3 dev.py`，再运行 `npm run test:browser`。

### 三语指南和搜索入口

[课程及动作目录 JSON](https://gym.aibitfun.com/mini/guide/catalog.json) 提供每一页的语言、标题、摘要和链接。另有 [站点地图](https://gym.aibitfun.com/mini/sitemap.xml) 和 [llms.txt](https://gym.aibitfun.com/mini/llms.txt)。

修改课程、动作或翻译后运行 `npm run build:seo` 和 `npm run test:seo`。自行部署请先设置 `ANIGYM_ORIGIN` 为站点源地址，例如 `https://fitness.example.org`，再生成并检查页面，避免规范网址指向演示站。模板、分享卡和站点路由见 [指南构建说明](mini-tools/seo/README.md)。

## 许可

项目采用 [GNU AGPL v3.0](LICENSE)。第三方依赖、模型来源、语音制作和模型重建步骤见 [来源说明](NOTICE.md)。
