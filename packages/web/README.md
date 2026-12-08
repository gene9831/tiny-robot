# 浏览器共享能力

本包为框架组件提供原生文本输入连接、键盘策略及基础 CSS。它依赖共享内核，不依赖 Vue、React 或 Angular。框架的状态桥接与生命周期见[适配最小契约](../../docs/spec-driven-development/component-framework-adapters.md)。


## Sender

[组件契约](./src/sender/contracts.ts)定义浏览器组件共用的属性、事件和插槽参数类型。[编辑连接](./src/sender/editor.ts)负责 textarea 原生交互。组件输入、控制模式和快照由 [Core Sender 绑定](../core/src/sender/design.md#组件输入绑定)处理。

### 文本输入连接

在元素已挂载后调用 `connectSenderEditor(textarea, options)`。`options.read()` 返回最新已提交的有效文本字段 `value`。`input(text)`、`submit()` 和 `clear()` 由调用方接到草稿的动作处理。连接统一管理原生 input、组合输入、键盘和 textarea 的 DOM value。

返回的 `sync()` 用于属性提交后校准 DOM；`submit()` 和 `clear()` 供 UI 按钮复用同一路径；`composing` 表示当前组合输入过程；`destroy()` 幂等解除监听。只在实际值不同且不处于组合输入时写入文本，并保留仍合法的选区。元素销毁后，已排队的校准不会再改写它。

`scheduleSync(sync)` 由调用方安排校准时机，缺省为微任务。React 另行订阅有效草稿字段，并在 Store 草稿变化时调用连接的 `sync()`。浏览器验收覆盖脚本分发的组合事件。

### 键盘与样式

`getSenderKeyAction(event, composing?)` 是纯策略函数，返回 `submit`、`repeat` 或 `native`。触发条件见 [Sender 键盘契约](../../docs/spec-driven-development/browser-component-contracts/sender.md#键盘)。

消费者显式导入共享样式：

```ts
import '@opentiny/tiny-robot-web/styles.css'
```

挂载在 Shadow DOM 中时，将共享样式加载到对应的 ShadowRoot。Token 使用 `--tr-` 前缀。组件支持的样式部位和状态标识见 [Sender 浏览器契约](../../docs/spec-driven-development/browser-component-contracts/sender.md#输入输出与结构)。

## 构建与验证

Vite 库模式构建 Web 包主入口，tsdown 为该入口生成类型声明。包内相对 TypeScript 导入可以省略扩展名。Core 由使用方通过包依赖解析，共享样式继续从 `/styles.css` 导入。

仓库根目录执行 `pnpm --filter @opentiny/tiny-robot-web test`，构建 Web 包、检查测试类型，并用 Vitest 验证 Sender 的键盘策略。真实 DOM、组合事件、光标和资源清理由 [三端浏览器验收](../cross-framework/README.md#环境与命令)覆盖。
