# 星芽 AI 创作营 · 体验版

小低班6课、小高班6课。课程体验采用教学样例与可操作模板；不调用真实AI服务，不含账号、支付或云同步。

## 启动

需要Node.js（本次在24.12.0验证）。在本目录运行：

```sh
npm start
```

打开 `http://127.0.0.1:4173/`。纯静态资源在 `dist/`，也可通过其他静态HTTP服务运行；不要直接双击index.html，因为模块和教案读取需要HTTP。

运行时无第三方依赖。`npm ci` 安装的是开发测试依赖。

## 验证

```sh
npm test
npx playwright test
```

浏览器测试通过配置使用本机已安装Chrome，或环境指定的 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`。测试报告不属于学生内容，不部署。

完整课程项目中修改教案后运行：

```sh
node scripts/sync-content.mjs
```

此脚本从上级“课程设计”目录同步12课原稿与机器可读清单。独立站点源码包已包含生成结果，启动不依赖原稿。

## 文件结构

- `dist/app.js`：路由、学习流程和作品。
- `dist/course-data.js`：课程数据。
- `dist/state.js`：本设备草稿、作品快照和进度。
- `dist/workshops.js`、`dist/games.js`：练习与小游戏。
- `dist/game-logic.js`：可独立验证的规则。
- `dist/teacher-notes.json`、`dist/course-manifest.json`：教学内容与课程清单。
- `dist/assets/`：教学样图。
- `.openai/hosting.json`：私有Sites部署标识与静态目录。

设计依据与后续任务见上级 `开发设计/`。没有配置任何AI密钥；以后接入时密钥必须保留在服务器端。

## 已知限制

本地存储属于当前浏览器，没有跨设备同步；被禁用或容量不足时仅在页面内存保留，需立即导出。游戏退出后重新开始，不恢复进行中的对局。导出支持文字与JSON，当前不支持导入。完成状态来自学生自查，不是自动成绩。完整教案包含后续真实工具教学目标，平台明确区分当前可运行与模拟能力。
