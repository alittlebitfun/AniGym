# AniGym BEAT 本地音乐编排

运行 `python3 -B dev.py`，打开 [本机编辑器](http://127.0.0.1:8737/mini/?view=rhythm&track=auto)。也可以从主题推荐的课程实验室进入。页面支持选择文件、拖放文件和点选示例曲。原有手编曲目仍走各自的入口。

## 从音乐到动作

1. `mini/beat-composer.js` 在浏览器中解码音频，保留原声道供播放器使用。混合后的单声道样本转交 `mini/beat-worker.js`。只在当前编辑会话中保留音频，刷新页面或退出编辑器后需重新选择。跟练完成后运动日历只记录模式和时长等通用信息。
2. `mini/beat-analysis.js` 用频谱变化定位起音，估计全曲速度、相位和节拍稳定程度，每 250 毫秒记录一次相对响度。按全曲主速度和每小节四拍编排。用重叠的 16 拍窗口估计局部偏移，在相邻锚点间插值，音符与骨骼动作共用修正后的时间。手动换速度时使用等间隔拍点。试听时会叠加节拍器。逐段漂移通常需要另做变速谱面，手动偏移只适合校正整首统一的提前或滞后。
3. `mini/rhythm-auto.js` 的 `arrange` 按 16 拍划段，短尾段并入上一段。先筛选姿势、幅度、跳跃和运动强度，再按段落响度、前序动作、重复情况和可用拍数选动作。连续两段较强动作后安排缓和动作。交替动作保留偶数次，深蹲、弓步、提膝和跳跃不会相邻。
4. `autoChart` 把动作峰值放在整数拍点。打拍模式补齐空拍，保留跟练模式的动作和峰值。播放时共用现有的 2D、3D 示范、横竖轨、变速和暂停逻辑。速度改变时音轨、动作和音符使用同一时间换算。

## 扩展动作

在 `mini/movements.js` 查原动作编号、名称、姿势、左右方式和周期。在 `mini/rhythm-auto.js` 的 `profiles` 登记编号、动作类型、相对强度 1–5、单次最短秒数、大幅度标记、跳跃标记。展示名从动作库读取。新增动作需要满足以下条件。

- 能连续重复，左右方式为 `alternate` 或 `none`。单侧保持、单边分组和依赖器械的动作需要单独设计换边或准备逻辑。
- 确认动作峰值位于半个周期处，左右与 `sampleMotion` 对齐。新增动作类型要复查相邻动作限制和拳击模式的筛选。
- 在 2D 和已适配的 3D 教练上检查完整周期、换段和镜头。自动测试会检查时间和动作编号，服装穿模仍需逐模型核对。自带模型会映射人形骨骼，长裙、披风和头发仍可能穿模。

## 复测

- `npm test` 包含合成节拍信号、静音输入和自动编排检查。
- `node mini-tools/check-auto.mjs http://127.0.0.1:8737` 验证选歌、失败后重试、校准、进入双轨、返回编辑器、请求和 3D 示范。默认使用本机 Edge。
- `node mini-tools/measure-beat.mjs mini/audio/relay-100.mp3` 使用本机 FFmpeg 打印分析耗时、BPM、偏移秒数、稳定程度与时长。可以传多个音频路径。
- `node mini-tools/check-robin.mjs` 校验现有四首手编谱面的动作和拍点。

## 本地导入接口 v1

从 `mini/beat-import.js` 导入以下异步函数。两者均接收浏览器 File 或 Blob，支持 AbortSignal，解析失败会拒绝 Promise。调用方只需保留当前会话的结果。原文件、文件名及解码数据都不会发送到服务器。

- `importAudio(file, {signal, onAnalyse})` 返回 `{version:1, kind:'audio', buffer, analysis}`。支持当前浏览器能解码的音频，推荐 MP3 或 WAV，12 秒到 10 分钟，最多 60 MB。分析结果含 BPM、相位秒数、稳定程度、每 250 毫秒的相对响度、总秒数和局部偏移锚点。通过 `arrange(analysis, settings)` 生成计划，`autoChart(plan, speed, tap)` 生成跟练或打拍谱面。
- `importModel(file, {signal})` 返回 `{version:1, kind:'humanoid', bytes, bones, format, template}`。支持带人形映射的 VRM 0.x、1.0 和 Mixamo 或 VRoid 骨名的二进制 glTF 2.0。上限 40 MB、50 万个顶点（按 POSITION 访问器去重）、1024 个图元组、300 万个绘制索引或非索引顶点、单张贴图 4096×4096、贴图合计 4800 万像素。使用内嵌 PNG 或 JPEG，导出前关闭 Draco、Meshopt 和 KTX2 压缩。模型应直立，髋、脊柱、头以及双侧大臂、前臂、手、大腿、小腿、脚必须进入蒙皮骨架。动作通过身体比例和关节链重新计算。当前只处理人形运动，未模拟 VRM 表情、专用材质、弹簧骨和衣物碰撞。
- `bones` 的可选手指关节使用 VRM 1.0 名称，两手最多 30 节。导入时校验手指链，按指根位置推算手掌方向。握拳、回防和摊手由同一套初始姿势计算。手指缺失的模型仍能跟练，缺少的关节无法弯曲，编辑器会显示提示。
- 旧版教练的身体、服装和头发在转换时移除了贴图。仅在识别到未上色的旧版 AniGym 模板时返回 `template`（`female` 或 `male`）以恢复运动服。其他模型使用自己的材质，导出时请内嵌贴图。
- `node mini-tools/check-beat-fingers.mjs` 检查指骨映射及降级。可用 `node mini-tools/check-beat-hands.mjs 模型.glb 模型.vrm` 追加验证完整指骨模型的站姿、坐姿、左右手和换动作后的握拳与摊手。
- `node mini-tools/check-beat-import.mjs http://127.0.0.1:8737` 用仓库教练生成临时骨骼映射样例，验证时间修正、导览、异常输入和浏览器内渲染。

仓库包含可直接运行的自定义模式、原创练习曲和基础教练。正式站的独立曲包和角色包不随源码分发。本地复测这些手编课程时，按授权准备 `.local-beat/{flare,robin-cosmos,robin-heart,robin-hope,robin-wind}-100.mp3` 和相应的 `mini/lab/*.glb`。这些文件无需提交。
