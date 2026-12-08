# React 纯文本组件原型

`@opentiny/tiny-robot-react` 是私有浏览器原型，提供 `Sender` 和读取外部 Store 的 `useStoreSnapshot`。使用 React、React DOM 19.2.9；共享行为来自 Core，原生文本、输入法与基础样式来自 Web 包。SSR、水合和表单关联不在当前范围。

## 使用组件

在工作区内使用支持 JSX 和 CSS 导入的浏览器构建工具。入口显式导入共享样式：

```tsx
import { useState } from 'react'
import { Sender } from '@opentiny/tiny-robot-react'
import '@opentiny/tiny-robot-web/styles.css'

export function Conversation() {
  const [value, setValue] = useState('')
  return (
    <Sender
      value={value}
      onValueChange={({ value }) => setValue(value)}
      onSubmit={({ value }) => {
        console.log(value)
        setValue('')
      }}
    />
  )
}
```

应用通过 `onValueChange` 接受编辑。在 `onSubmit` 中先读取提交原文，再通过 `setValue('')` 清空输入框。

## 输入与输出

`Sender` 接收 `value`、`defaultValue`、`disabled`、`submitDisabled`、`primaryAction`、`clearable`，以及 `label`（缺省“消息”）、`placeholder`（缺省空字符串）。创建时传入非 `undefined` 的 `value` 即为受控，空字符串也适用；值模式固定。非受控使用 `defaultValue` 初始化，后续修改默认值不重置文本。

| 回调 | 载荷与用途 |
| --- | --- |
| `onValueChange` | 用户编辑或主动清空时交付 `{ value, previousValue, context: { reason } }`。受控时 `value` 是候选，由应用回传后生效；非受控时是本次已生效的值。外部同步保持静默。 |
| `onSubmit` | `{ value }`，提交当前有效文本 |
| `onStop` | 点击停止按钮时输出无参数的停止意图 |

`context.reason` 为 `input` 或 `clear`。`primaryAction="stop"` 显示停止按钮。`clearable` 缺省为 `false`。启用后，草稿非空且组件未禁用时显示清空按钮。无修饰键 Enter 提交，Shift+Enter 保留原生换行；组合输入在结束时协调有效文本。组件不自动聚焦，不暴露控制器命令为实例方法。在 Shadow DOM 中挂载时，将共享 CSS 加载到对应的 ShadowRoot。详细条件见 [Sender 浏览器契约](../../docs/spec-driven-development/browser-component-contracts/sender.md)和 [Sender 内核设计](../core/src/sender/design.md)。

Sender 是 React 函数组件，用 Core 的 `createSenderBinding` 创建私有绑定，并通过 `useStoreSnapshot` 读取快照。受控草稿由应用决定，组件在 `useLayoutEffect` 中调用 `controller.update(props)` 同步有效值。非受控动作直接更新 Store。内部 `SenderTextarea` 订阅有效草稿，并接入处理输入法、键盘和选区的 Web 编辑连接。 [编辑框组件源码](./src/sender/SenderTextarea.tsx) · [浏览器框架适配](../../docs/spec-driven-development/component-framework-adapters.md) · [纯 React 与 Store 性能对照](../cross-framework/benchmarks/sender-store/README.md)

在 React `Activity` 中隐藏 Sender 时，组件解除订阅并释放 DOM 连接。重新显示时，Sender 复用原控制器和草稿并重新建立连接。

通过 `header` 和 `footer` props 传入 React 节点，分别显示在编辑框上方和操作区下方。`footer` 也接受渲染函数，通过参数 `{ value }` 读取当前生效的草稿。 [具名插槽](../../docs/spec-driven-development/browser-component-contracts/sender.md#具名插槽)

## 读取借用实例

在组件中调用 `useStoreSnapshot(store)`，传入具有稳定 `getSnapshot()` 和 `subscribe(listener)` 的 `ReadableStore`。Hook 负责订阅与解除订阅；实例的最终销毁仍由创建者负责。

## 构建与验证

Vite 库模式输出 ESM，tsdown 生成类型声明。包内相对 TypeScript 导入可以省略扩展名。React 运行时和共享 Web 包由使用方通过包依赖解析。

在共享 Playground 选择 React，可实时调整 Sender 属性并查看有效草稿和事件记录。 [Sender Playground](../cross-framework/README.md#sender-playground)

仓库根目录执行 `pnpm --filter @opentiny/tiny-robot-react build` 和 `pnpm --filter @opentiny/tiny-robot-react type-check`。真实挂载、受控文本、组合输入与 Strict Mode 下的重新挂载验收见[跨框架验证入口](../cross-framework/README.md)，构建和类型检查不替代浏览器结果。
