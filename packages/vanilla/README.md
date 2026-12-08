# 原生 JavaScript 浏览器组件

`@opentiny/tiny-robot-vanilla` 提供可直接挂载到 DOM 的纯文本 Sender。源码使用 JavaScript，运行时依赖 Core 和 Web 共享能力。

## 挂载组件

在已构建工作区原型的 Vite 页面中，提供 Sender 的挂载节点和提交结果区域。

```html
<div id="sender"></div>
<pre id="submitted"></pre>
```

在页面的 JavaScript 模块中导入组件及共享样式。点击发送或按 Enter 后，页面显示提交原文。

```js
import { mountSender } from '@opentiny/tiny-robot-vanilla'
import '@opentiny/tiny-robot-web/styles.css'

const submitted = document.getElementById('submitted')
const sender = mountSender(document.getElementById('sender'), { placeholder: '输入消息' }, {
  submit({ value }) {
    submitted.textContent = value
  },
})

function unmount() {
  sender.destroy()
}
```

`mountSender(container, props?, listeners?)` 向容器追加组件根节点，返回 `update(patch)` 和 `destroy()`。属性补丁保留未传入的字段。值模式在挂载时固定，值模式冲突时，草稿、编辑禁用和提交禁用配置保留上次的有效值，展示属性仍随补丁更新。应用在移除页面区域时调用 `destroy()`，释放该次挂载的 DOM、订阅和监听。

Sender 在挂载时读取 `defaultValue` 和语义事件回调。传入字符串 `value` 时进入受控模式，应用在 `valueChange({ value })` 中接收候选文本，通过 `update({ value })` 回传有效文本。非受控时，`valueChange` 提供实际变化。提交会保留草稿，受控应用可以在 `submit` 回调中回传空字符串以清空。 [Sender 浏览器契约](../../docs/spec-driven-development/browser-component-contracts/sender.md)

## 运行和验证

按[浏览器验证入口](../cross-framework/README.md)依次构建 Core、Web 和各原型包，再启动演示，打开 `/vanilla.html`。验证包从 Vanilla 的构建入口检查公开接口，使用与 Vue、React、Angular 相同的 Chromium 场景，在普通 DOM 和开放 Shadow DOM 下验证交互。单独检查本包的 JavaScript 与 JSDoc 时，在仓库根目录执行 `pnpm --filter @opentiny/tiny-robot-vanilla type-check`。
