# Vue 浏览器组件原型

`@opentiny/tiny-robot-vue` 提供 Vue 3 的纯文本 `Sender` 与 `useStoreSnapshot`。这是私有原型包，面向浏览器客户端；SSR、水合和表单关联不在当前范围内。框架版本与浏览器验证入口见[跨框架演示](../cross-framework/README.md)。

## 使用组件

在 Vue 应用中从包入口导入组件，并显式导入共享样式。以下单文件组件示例展示如何读取提交原文：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Sender } from '@opentiny/tiny-robot-vue'
import type { SenderChange, SenderSubmit } from '@opentiny/tiny-robot-core'
import '@opentiny/tiny-robot-web/styles.css'

const value = ref('')
const content = ref('')
function accept(change: SenderChange) { value.value = change.value }
function submit(submission: SenderSubmit) { content.value = submission.value }
</script>

<template>
  <Sender :value="value" @value-change="accept" @submit="submit" />
  <pre>{{ content }}</pre>
</template>
```

`Sender` 的 `value` 为字符串时采用受控模式，包括空字符串。`valueChange` 提供候选草稿，由应用回传有效值。省略 `value` 时以 `defaultValue` 初始化内部草稿，`valueChange` 提供实际变化。创建后值模式固定。`submitDisabled` 限制提交。提交会保留草稿，受控应用可以在 `@submit` 中回传空字符串以清空。使用 `primary-action="stop"` 切换主按钮，通过 `@stop` 接收停止意图。传入 `clearable` 后，Sender 在草稿非空且可编辑时显示清空按钮。

用 `#header` 或 `#footer` 提供编辑框上方或操作区下方的内容。底部可以用 `#footer="{ value }"` 读取当前生效的草稿。 [具名插槽](../../docs/spec-driven-development/browser-component-contracts/sender.md#具名插槽)

## 订阅外部实例

在 Vue `setup` 或作用域内调用 `useStoreSnapshot(store)`，传入内核的 `ReadableStore`，返回浅层快照 ref，公开类型将 `.value` 声明为只读。作用域释放时仅解除订阅；借用实例的销毁由创建者负责。组件内部创建的控制器及 DOM 编辑连接由组件释放。

## 维护与验证

组件源码按 `src/<component>/` 分目录，使用 `.vue` 单文件组件（SFC）。现有组件见 [Sender.vue](./src/sender/Sender.vue)。

在仓库根目录执行 `pnpm --filter @opentiny/tiny-robot-vue build` 和 `pnpm --filter @opentiny/tiny-robot-vue type-check`。构建用 Vite 编译单文件组件，并用 `vue-tsc` 生成声明文件。类型检查用 `vue-tsc` 检查脚本和模板。普通 DOM、开放 Shadow DOM、组合事件及卸载场景见[跨框架浏览器验收](../cross-framework/README.md)。
