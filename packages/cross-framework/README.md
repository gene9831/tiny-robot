# 浏览器组件原型

## React Sender 交互示例

在已安装工作区依赖的仓库根目录执行以下命令：

```sh
pnpm --filter @opentiny/tiny-robot-core build
pnpm --filter @opentiny/tiny-robot-web build
pnpm --filter @opentiny/tiny-robot-react build
pnpm --filter @opentiny/tiny-robot-cross-framework dev:react
```

打开 [React Sender 配置面板](http://127.0.0.1:4183/sender-react.html)。在受控模式把外部值设为 `A`，选择“拒绝修改”，在预览区输入 `AB` 再按 Enter。编辑记录显示候选 `AB`，提交记录显示有效值 `A`。选择“转成大写”可体验转换回传。非受控模式的 `defaultValue` 在重新初始化时生效。

在组件预览区输入长句或按 Shift+Enter，观察按钮从编辑框右侧移到底部右侧。开启「窄容器」可在桌面宽度下体验自动折行，删短草稿可恢复横排。

React 浏览器验收需要单独安装 Playwright Chromium：

```sh
pnpm --filter @opentiny/tiny-robot-cross-framework exec playwright install chromium
```

React 专项类型检查、浏览器验收及生产构建分别使用本包的 `type-check:react`、`test:react` 和 `build:react`。`type-check:react` 同时用 Bundler 和 NodeNext 检查公开类型。执行 `build:react` 后可用 `PRODUCTION=1 pnpm --filter @opentiny/tiny-robot-cross-framework test:react` 验收生产产物。React 体验确认后再对齐 Vue、Angular 和原生 JavaScript。

React 浏览器验收在普通 DOM 和开放 Shadow DOM 上各运行同一套用例。体验页 URL 追加 `?shadow` 可手动切换到 Shadow DOM 挂载；验收页 `/react.html` 也支持该参数。

[纯 React 与 Store 性能对照](./benchmarks/sender-store/README.md)记录受控与非受控输入的提交次数和主线程耗时。
