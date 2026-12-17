# openGym Mini

打开浏览器，挑一节课，跟着动画和中文口令一起练。可以在工位坐着活动肩背，也可以拿起哑铃，按自己的节奏练完一组。

[在线跟练](https://gym.aibitfun.com/mini/) · [3D 动作室](https://gym.aibitfun.com/mini/lab/) · [本地运行](#本地运行) · [开发指南](#开发指南)

![首页展示今日推荐和不同器械、强度的课程](docs/home.png)

## 可以怎么玩

- **选一节现成的课**　14 节精选课和 5 节主题课，开始前可以查看动作顺序、目标肌群和预计时长。
- **自己排课**　从 100 个动作中按部位和器械筛选，调整顺序、时长和组数，保存到当前浏览器。
- **换个角度看动作**　跟练时可在 2D 和 3D 之间切换。进入动作室后，可以旋转模型、暂停或拖动进度条。橙色高亮表示目标部位。
- **跟着口令练**　两位教练分别配有 249 条中文语音。训练支持换边、组间休息和断点续练。

![哑铃弯举的 3D 跟练画面，包含肌群高亮、倒计时和动作提示](docs/workout.png)

## 本地运行

需要 Python 3.10+ 和现代浏览器。仓库包含预构建的前端、模型和语音包，启动时无需安装第三方 Python 包或运行 Node.js。

```sh
git clone https://github.com/alittlebitfun/openGym-mini.git
cd openGym-mini
python3 dev.py
```

打开 [本地课程](http://127.0.0.1:8737/mini/) 或 [本地动作室](http://127.0.0.1:8737/mini/lab/)。端口被占用时可运行 `MINI_PORT=9000 python3 dev.py`，使用终端打印的地址。3D 需要 WebGL 2，跟练页默认使用 2D。

### 数据保存在哪里

自定义课程、训练历史、体重、教练和换装偏好保存在当前浏览器。清除站点数据会清除这些记录，共用浏览器的其他人也能看到它们。

收藏和练习次数由同一站点的 `/mini/api/courses` 统计。浏览器发送预设课编号、操作类型和随机键，服务用摘要去重。自定义课不参与统计。本地运行时，计数写入当前目录的 `counters.sqlite`，可用 `MINI_DB` 指定其他路径。

### 自行部署

`dev.py` 仅供本机预览。部署时将 `mini/` 作为静态目录挂载到 **/mini/**，并将同源的 **/mini/api/courses** 单独反向代理到计数服务。不要把项目根目录或数据库发布为静态资源。

```sh
MINI_ORIGIN=https://fitness.example.org MINI_DB=/var/lib/mini/counters.sqlite python3 community/server.py
```

将示例域名改为实际站点源地址（不含末尾斜杠），提前创建可写的数据目录。服务默认监听 `127.0.0.1:8080`。代理应覆盖 `X-Mini-Client` 为真实客户端地址，供限流使用。仅部署静态目录时可以跟练，收藏与共享计数需要计数服务。发布修改版时，请将首页的源代码链接指向对应版本。

## 开发指南

| 想修改的内容 | 入口 |
| --- | --- |
| 动作、节奏、换边 | [动作模板](mini-tools/movements.md) 和 `mini/keyframes.js` |
| 课程与自定义编排 | `mini/courses.js`、`mini/custom.js`、`mini/composer.js` |
| 角色与 3D 动画 | [角色模板](mini-tools/characters.md) 和 `mini-tools/lab/` |
| 台词和音频区间 | `mini/lines.js`、`mini/clips.js`、`mini/male-clips.js` |
| 预设课统计 | `community/server.py` 和 `community/courses.json` |

使用 Node.js 22 和 npm。修改 3D 源码后重新构建，再提交 `mini/lab/` 的对应产物。

```sh
npm ci
npm run build
npm test
```

浏览器回归测试使用本机 Google Chrome。测试会操作本机测试数据库中的收藏和练习次数。先关闭已有预览服务，在独立终端中运行 `MINI_DB=test.sqlite python3 dev.py`，再运行 `npm run test:browser`。

## 来源与许可

openGym Mini 是独立的中文跟练应用，沿用了 [openGym v1.4.7](https://github.com/DuarteSantos8/openGym/tree/v1.4.7) 的练习编号约定。感谢上游项目。Mini 可独立运行，无需 openGym 账户或服务端。

项目采用 [GNU AGPL v3.0](LICENSE)。第三方依赖、模型来源、语音制作和模型重建步骤见 [来源说明](NOTICE.md)。
