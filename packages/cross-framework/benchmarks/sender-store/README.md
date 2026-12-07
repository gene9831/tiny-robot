# Sender 的纯 React 与 Core Store 性能对照

对照输入同一份草稿时的 React 提交次数和浏览器主线程耗时。纯 React 基线用组件状态和原生表单处理草稿。Core Store 版使用工作区的 React Sender，使用 Core 的 `createSenderBinding`，订阅快照并在布局 Effect 中同步 props，textarea 由 Web 编辑连接管理。两版使用相同的父组件、样式、输入序列和容器宽度。本组耗时涵盖两套完整实现及其 DOM 接线。 [纯 React 基线](./pure/Sender.tsx) · [React Sender](../../../react/src/sender/index.tsx)

## 当前实现

真实键入使用 52 个字符，每个字符之间等待一帧。两种挂载环境的计数一致。每格为 **组件函数执行次数 / React 提交次数**，排除首次挂载。

| 场景 | 纯 React | Core Store |
| --- | ---: | ---: |
| 受控，应用逐字回传 | 52 / 52 | 104 / 104 |
| 非受控，应用保持不动 | 52 / 52 | 52 / 52 |
| 非受控，应用逐字记录 | 52 / 52 | 52 / 52 |

模拟键入每轮 400 次输入，每次输入通过 `MessageChannel` 分到独立浏览器任务。每项预热 3 轮并记录 15 轮，交替执行顺序，通过 Chromium CDP `TaskDuration` 读取整轮主线程任务耗时。每轮校验全部候选和最终草稿。每格为毫秒中位数，括号为 P25–P75。

| 挂载 | 场景 | 纯 React | Core Store |
| --- | --- | ---: | ---: |
| 普通 DOM | 受控，应用逐字回传 | 4.64（4.46–4.90） | 6.67（6.56–7.02） |
| 普通 DOM | 非受控，应用保持不动 | 4.45（4.32–4.94） | 5.27（5.14–5.42） |
| 普通 DOM | 非受控，应用逐字记录 | 4.55（4.48–4.93） | 5.90（5.80–6.15） |
| Shadow DOM | 受控，应用逐字回传 | 4.68（4.39–4.75） | 6.58（6.35–7.03） |
| Shadow DOM | 非受控，应用保持不动 | 4.66（4.52–4.87） | 5.07（4.93–5.31） |
| Shadow DOM | 非受控，应用逐字记录 | 4.73（4.40–4.91） | 6.06（5.70–6.40） |

受控时，应用回传先触发一次提交，布局 Effect 同步 Store 后，新快照触发第二次提交。非受控时，输入直接提交到 Store，提交次数与纯 React 一致。当前测试中，Store 的主线程耗时中位数均更高。指标覆盖整轮任务，按键到像素呈现的延迟和中间帧需要单独测量。

## 相同表单的同步时机实验

临时实验让纯 React、Store + `useEffect` 和 Store + `useLayoutEffect` 共用同一 React 表单。受控逐字回传的提交次数分别为 **1、2、2 次/字符**。非受控时三版均为 **1 次/字符**，应用是否另外记录输入的结果一致。下表补充增量同步实验中每轮 400 次受控输入的耗时中位数。这些历史数据用于比较两个 Effect 的同步方式。

| 挂载 | 纯 React | Store + useEffect | Store + useLayoutEffect |
| --- | ---: | ---: | ---: |
| 普通 DOM | 6.10 ms | 8.79 ms | 9.33 ms |
| Shadow DOM | 5.82 ms | 8.80 ms | 8.71 ms |

两个 Store 版本的耗时顺序随挂载方式变化。React Sender 采用布局 Effect，让有效值和按钮状态的同步在浏览器绘制前完成。Store 为多个框架共享状态、动作及事件交付提供统一入口，采用条件见[框架适配契约](../../../../docs/spec-driven-development/component-framework-adapters.md)。

## 复跑当前实现

环境为 Apple M4、macOS 26.7.3、Node.js 22.23.1、React / React DOM 19.2.9、Vite 6.4.6、Playwright 1.65.1、Chromium 159.0.8154.6。安装工作区依赖及 [Playwright Chromium](../../README.md#react-sender-交互示例)后，在仓库根目录执行。

```sh
pnpm --filter @opentiny/tiny-robot-core build
pnpm --filter @opentiny/tiny-robot-web build
node packages/cross-framework/benchmarks/sender-store/run.mjs
```

脚本在生产构建中分别挂载每个版本，输出环境、键入提交次数和耗时样本分位数。行为验收另由 [React 浏览器用例](../../test/sender-react.spec.ts)及[共享用例](../../test/components.spec.ts)完成。 [基准脚本](./run.mjs) · [输入场景](./scenario.tsx)
