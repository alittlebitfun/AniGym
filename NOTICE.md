# 来源说明

Copyright © 2026 alittlebitfun and AniGym contributors

## 课程与动作

AniGym 参考 [DuarteSantos8/openGym v1.4.7 的动作目录](https://github.com/DuarteSantos8/openGym/tree/v1.4.7/catalogue/browse) 和计划格式。上游代码采用 [AGPL v3.0](https://github.com/DuarteSantos8/openGym/blob/v1.4.7/LICENSE)。本仓库使用 AniGym 编排的课程、三语口令、SVG 绘制和骨骼动画，不包含上游的 Gym visual 图片、视频或动画。详见[上游媒体说明](https://github.com/DuarteSantos8/openGym/blob/v1.4.7/README.md#license)。

## 3D 渲染与模型

- BEAT 在本地解压模型 ZIP 时按需加载 Three.js 随附的 fflate 0.8.2，保留 [MIT 许可证](mini/lab/FFLATE-LICENSE.txt)。
- Three.js 0.174.0 和 GLTFLoader 随浏览器包分发，保留 [MIT 许可证](mini/lab/THREE-LICENSE.txt)。
- 两个模型基于 pixiv 的 VRoid Studio β 版 HairSample 样例改制。参见 [VRoid 官方 CC0 清单](https://vroid.pixiv.help/hc/en-us/articles/4402614652569)。
- 原始文件来自 [HairSample_Female.vrm](https://github.com/madjin/vrm-samples/blob/master/vroid/beta/HairSample_Female.vrm) 和 [HairSample_Male.vrm](https://github.com/madjin/vrm-samples/blob/master/vroid/beta/HairSample_Male.vrm)。

将两个 VRM 原文件放在项目根目录，可用以下命令重新生成模型。脚本核对输入的 SHA-256 和内嵌 CC0 标识，合并网格、调整服装与绑定，并输出 GLB。

```sh
python3 mini-tools/lab/prepare.py HairSample_Female.vrm mini/lab/coach.glb
python3 mini-tools/lab/prepare.py HairSample_Male.vrm mini/lab/coach-male.glb
```

## 中文语音

两套 MP3 使用 [Qwen3-TTS CustomVoice](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) 的 Serena、Ryan 预设音色离线合成。仓库包含成品语音及播放索引，不分发模型权重。替换语音时须同步更新相应索引，并运行 `node mini-tools/check-voice.mjs http://127.0.0.1:8737` 检查音频解码和时间区间。

## 英文与日文语音

英文和日文口令由 [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) 离线合成，使用 [ONNX 版本](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) 中的 af_heart、am_michael、jf_alpha 和 jm_kumo。仓库提供口令文本、MP3 和时间索引。模型与语音合成工具仅在制作阶段使用。详见[语音制作说明](mini-tools/voice/README.md)。
