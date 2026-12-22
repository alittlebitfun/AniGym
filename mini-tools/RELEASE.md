# AniGym 版本公告

每次发布用户可见的更新时，将公告和对应功能放进同一份发布包。首页显示第一条，版本更新面板只展开第一条，之前的条目保留在下方。未读红点按公告 id 在当前浏览器保存。

1. 先保存上一版线上 `mini/updates.js`。为本次更新写一个 JSON 对象，字段可参考 `mini/updates.js` 首条。使用唯一的 `YYYY-MM-DD-slug` 作为 id，title 和 body 依次填写中文、英文、日文。target 可选 auto、skyline、fireline、hiit、remix、flare 或 backup。其他跳转位置需要同时扩展 app.js 的 updateGo、生成脚本和测试。more 可选，每项依次包含目标和三种语言的按钮名。
2. 执行 `npm run release:announce -- /path/to/announcement.json`，新公告会自动置顶。相同 id 无法重复添加。
3. 打包前执行 `npm run release:check -- /path/to/previous/updates.js`。检查新增公告和历史顺序。运行 `node mini-tools/check-updates.mjs http://127.0.0.1:8737` 验证三语布局、折叠状态和跳转。将 `mini/updates.js` 列入本次部署清单。
4. 发布后从公网首页点击「前往」，核对实际页面和资源。回滚时将公告与功能一起回退。

《耀斑》使用用户提供的 HOYO-MiX × YMIR 人声版。开发预览使用 `.local-beat/flare-100.mp3`，发布时映射到 `mini/audio/flare-100.mp3`。此音频未纳入源码仓库。
