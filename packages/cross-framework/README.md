# 浏览器组件原型

本包通过 Vue、React、Angular 和原生 JavaScript 的构建入口分别挂载纯文本 Sender，提供共享浏览器验收与本地演示。

## Sender Playground

按[环境与命令](#环境与命令)构建并启动演示，在首页打开 [Sender Playground](http://127.0.0.1:4173/sender.html)。通过「预览框架」切换 Vue、React、Angular 和原生 JavaScript，配置面板与受控草稿随切换保留。每个预览实例都从对应组件包挂载。

- 受控模式可修改外部 `value`，并设置应用接受、拒绝或转换编辑候选。把 `value` 设为 `A`，选择「拒绝修改」，在预览输入 `AB` 后按 Enter。事件记录显示候选 `AB` 和提交的有效草稿 `A`。
- 非受控模式可设置 `defaultValue`，点击「重新初始化」后应用到新实例。切换框架也以该初始值创建非受控草稿。
- 操作区可设置 `disabled`、`submitDisabled`、`clearable` 和 `primaryAction`，编辑区可设置 `label` 和 `placeholder`。开启「窄容器」可观察长文本折行后的按钮位置。

[Playground 浏览器用例](./test/sender-playground.spec.ts)验证切换框架、实时配置和应用回传。使用 `/sender.html?shadow` 可在开放 Shadow DOM 中体验同一面板。

## 环境与命令

使用 Node.js 22、仓库声明的 pnpm。首批固定 Vue 3.5.41、React/React DOM 19.2.9、Angular 20.3.35、TypeScript 5.9.3、Vite 6.4.6 和 Playwright 1.65.1；其他版本及 SSR 未作兼容承诺。

安装工作区依赖后，在仓库根目录依次构建核心与原型包：

```sh
pnpm --filter @opentiny/tiny-robot-core build
pnpm --filter @opentiny/tiny-robot-web build
pnpm --filter @opentiny/tiny-robot-vue build
pnpm --filter @opentiny/tiny-robot-react build
pnpm --filter @opentiny/tiny-robot-angular build
pnpm --filter @opentiny/tiny-robot-vanilla build
pnpm --filter @opentiny/tiny-robot-cross-framework dev
```

打开 [演示首页](http://127.0.0.1:4173/)。顶部导航通往 Sender Playground 和四个独立的框架演示。

演示应用在接受提交后清空受控文本，在编辑框下方显示提交原文，并把 Sender 主按钮切换为停止。默认模式下，运行期间可编辑草稿。点击停止后可重新提交。

在演示页 URL 末尾加上 `?queue`（例如 `/vue.html?queue`）可体验运行期间按 Enter 入队。停止当前演示后，队列保留并暂停，点击「继续队列」取出下一条。队列和当前任务由演示应用维护。

先停止开发演示，再运行以下验收和生产构建命令。

```sh
pnpm --filter @opentiny/tiny-robot-core test
pnpm --filter @opentiny/tiny-robot-web test
pnpm --filter @opentiny/tiny-robot-vue type-check
pnpm --filter @opentiny/tiny-robot-react type-check
pnpm --filter @opentiny/tiny-robot-angular type-check
pnpm --filter @opentiny/tiny-robot-vanilla type-check
pnpm --filter @opentiny/tiny-robot-cross-framework type-check
pnpm --filter @opentiny/tiny-robot-cross-framework test
pnpm --filter @opentiny/tiny-robot-cross-framework build
```

验证包的 `type-check` 从各组件包的构建入口检查公开接口。[声明检查](./test/types/component-contracts.ts)校验 Vue、React 和 Vanilla JS 的公开属性与事件签名，以及 Angular 输入输出成员的类型。[Angular 模板检查](./test/types/angular-component-contracts.ts)通过 AOT 编译验证可选属性可省略，公开绑定可用，事件载荷可在模板中消费。

Core 的测试会重建产物，按上述顺序运行，不与消费它的构建或检查并行。开发验收使用 4173 端口；生产构建后可在 macOS/Linux shell 执行以下命令，对 4174 端口上的产物运行同一套用例：

```sh
PRODUCTION=1 pnpm --filter @opentiny/tiny-robot-cross-framework test
```

测试需要 Playwright Chromium；新设备缺少浏览器时执行 `pnpm --filter @opentiny/tiny-robot-cross-framework exec playwright install chromium`，遵循当前环境联网权限要求。默认端口已被占用时，可为开发服务或浏览器验收设置 `SENDER_DEMO_PORT`。

四端共享场景分别在 Chromium 的普通 DOM 和开放 Shadow DOM 运行。在任一演示页 URL 加上 `?shadow` 可手动切换挂载环境。组合事件用脚本模拟，实际操作系统的输入法需单独验证。

React 专项可用 `dev:react` 启动 `/react.html`，端口为 4183。`type-check:react` 用 Bundler 和 NodeNext 检查公开类型。`build:react` 生成专项产物后，执行 `PRODUCTION=1 pnpm --filter @opentiny/tiny-robot-cross-framework test:react` 在端口 4184 验收。[React 用例](./test/sender-react.spec.ts) · [纯 React 与 Store 性能对照](./benchmarks/sender-store/README.md)

## 结构与适用边界

上面的构建命令为工作区包生成声明映射。构建后，在支持 TypeScript 声明映射的编辑器中，对 ESM 导入使用「转到定义」可打开对应包的 `src` 源码。依赖包新增或移动导出时，重新构建该包以刷新映射。

首页、Sender Playground 和四个独立演示共用顶部导航。导航由 [Vite 入口配置](./vite.config.ts)插入页面 HTML，位于组件挂载点之外。

从[组件设计与验收索引](../../docs/spec-driven-development/component-index.md)查阅 Sender 的浏览器契约。[共享浏览器场景](./test/components.spec.ts)通过 `src/scenario.ts` 使用演示应用的外部输入、事件记录和任务状态。`?test` 使用可控场景，浏览器测试通过 `window.fixture` 更新应用状态；该接口只存在于本验证包，不进入框架组件库。

Vue 演示的挂载入口为 [`src/vue.ts`](./src/vue.ts)，页面由 [App.vue](./src/vue/App.vue) 定义。Vite 编译单文件组件，`type-check` 使用 `vue-tsc` 检查脚本与模板。

Angular 预览与独立演示均以 zoneless 模式启动。Playground 通过 `createComponent` 挂载，独立演示通过 `ApplicationRef.bootstrap` 启动。Angular 库与独立演示通过 `ngc` 完整 AOT 编译，Vite 加载 `@angular/compiler` 处理未经 Linker 的 vendor。 [Angular 包说明](../angular/README.md)

React 演示启用 Strict Mode，应用通过普通 `useState` 接收状态；独立的借用实例用例验证 `useStoreSnapshot`。

原生 JavaScript 演示使用静态 HTML 和 [JavaScript 入口](./src/vanilla.js)，通过 [Vanilla 包](../vanilla/README.md)挂载和更新组件。各演示共用 Web 样式。
