# 浏览器框架适配最小契约

本文以 React Sender 原型为例，说明浏览器适配如何连接 Core 输入绑定与 Web 交互。运行方式与验收范围见[浏览器验证入口](../../packages/cross-framework/README.md#react-sender-交互示例)。

## 1. 分层与依赖

| 部分 | 责任 | 位置 |
| --- | --- | --- |
| 共享内核 | 状态转换、派生、快照与订阅，以及组件输入绑定中的控制模式和回传规则 | [Core](../../packages/core/README.md) |
| Web 能力 | 提供与框架无关的 DOM 连接及基础样式 | [Web](../../packages/web/README.md) |
| 浏览器适配与 UI | 桥接输入、状态与事件，管理生命周期，提供 DOM 结构和元素引用 | [React Sender](../../packages/react/README.md) |

原型的框架包互不依赖，各自将框架运行时声明为 peer dependency。需要共享样式的入口显式导入 Web 包的 `styles.css`。组件的框架无关行为由 Core 负责，平台操作由适用的 Web 连接负责。适配器在元素可用时建立连接，并协调需要在渲染完成后执行的操作。

## 2. 快照、输入与生命周期

内核的快照、订阅、有效输入补丁、动作和语义事件以[共享内核最小协议](./component-core-protocol.md)为准。适配器负责将这些接口接入框架的更新时机。

### 选择由谁持有状态

当多个框架需要复用同一套状态与动作，或者同一实例需要供多个消费者或组件外的命令调用方使用时，由 Core 控制器维护有效快照。只有单个视图需要持有状态，且只需共享派生和转换规则时，框架可持有状态并直接调用 Core 纯函数。

- 组件自用的 Store 随组件实例创建和回收。应用需要在组件外调用命令、让多个消费者共享实例或跨挂载保留状态时，由应用创建实例，消费者各自释放订阅与 DOM 连接。组件是否允许通过属性传入外部实例，由其公开契约决定。
- 逐个状态维度确定权威来源。受控维度由应用回传有效值，Store 保存该值最近一次已同步的快照。非受控维度由 Store 提交本地动作结果。同一 Store 可以同时保存这两类维度，每个维度各自判断能否接受本地写入。

### 快照同步

- 适配器从 `ReadableStore` 读取与订阅快照。自行建立订阅时，在注册后重读快照，覆盖初次读取与订阅之间的变化。
- 创建绑定时传入完整初始输入。Sender 的 `update(options)` 接收本次提交的完整输入，省略的配置和回调恢复缺省值。局部同步调用 `patch(inputs)`，省略的字段保留原值。
- 在框架提交或相应输入生命周期中同步输入和回调。交互前保证控制器读到最新已提交输入；应用通过声明式属性回传的值随相应输入同步生效。
- 消费者断开时释放自己的订阅、连接和 DOM 监听。应用持有的实例由创建者销毁。组件自用且只包含内存状态的 Store 可随组件回收，Effect 重新连接时继续使用同一个实例。

### 控制模式与值回传

Core 的 `createSenderBinding` 负责识别控制模式、校验输入批次以及交付值请求。各框架适配器按宿主时机同步输入，并将事件映射到组件接口。 [Sender 输入绑定契约](../../packages/core/src/sender/design.md#组件输入绑定)

- 创建时按组件契约选择由调用方提供有效值，或由组件维护有效值。模式固定的组件遇到冲突时，绑定拒绝整批输入并保留上次生效的输入。框架适配器可以接收冲突诊断并报告给开发者。
- 受控交互基于当前有效值使用 Core 的纯转换计算候选值，绑定向调用方交付修改请求。应用通过输入同步回传有效值。非受控交互直接执行 Core 命令。
- 有效状态字段和事件回调可以一起同步。仅替换回调时保持快照引用，既有语义事件继续使用该动作已捕获的回调。Web 编辑连接读取有效草稿并按宿主时机同步 DOM。

## 3. 浏览器状态桥接

React Sender 使用 `useSyncExternalStore` 订阅快照，在 `useLayoutEffect` 中执行 `controller.update(props)`。受控值变化可产生一次额外提交，布局 Effect 在绘制前同步。Strict Mode 或 Activity 断开 Effect 时释放订阅与 DOM 连接，重新连接时复用私有控制器。 [React 外部 Store](https://react.dev/reference/react/useSyncExternalStore) · [React Strict Mode](https://react.dev/reference/react/StrictMode)

[Sender Store 性能报告](../../packages/cross-framework/benchmarks/sender-store/README.md) · [React 布局 Effect](https://react.dev/reference/react/useLayoutEffect) · [React Activity](https://react.dev/reference/react/Activity)

## 4. 组件浏览器契约

元素语义、公开输入输出、样式部位、键盘行为及验收场景由各组件的浏览器契约定义。可从[组件设计与验收索引](./component-index.md)按组件查找。

各实现从 `@opentiny/tiny-robot-web` 引用组件属性和事件参数类型，再通过各自的入口提供给调用方。

浏览器验收挂载真实组件，覆盖范围以实际运行的框架版本和浏览器为准。通过脚本分发组合事件可检查事件次序，各操作系统的实际输入法仍需分别验证。SSR、水合、表单关联和非 DOM 平台的支持范围另行确定。
