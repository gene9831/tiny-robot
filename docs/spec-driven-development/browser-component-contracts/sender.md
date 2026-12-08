# 纯文本 Sender 浏览器契约

本文描述纯文本 Sender 在 Vue、React 和 Angular 中共用的浏览器行为。有效草稿、组件输入绑定、命令和提交载荷见 [Sender 内核设计](../../../packages/core/src/sender/design.md)。

## 输入、输出与结构

[Web 契约](../../../packages/web/src/sender/contracts.ts)定义共享的属性、事件和插槽参数。各包的调用方式见 [Vue](../../../packages/vue/README.md)、[React](../../../packages/react/README.md)和 [Angular](../../../packages/angular/README.md)。创建时传入 `value` 表示受控，空字符串也是受控值。省略或传入 `undefined` 表示非受控，仅在创建时读取 `defaultValue`。实例的值模式固定。

发送按钮使用 Core 的 `canSubmit`。应用可通过 `submitDisabled` 实施自己的空文本规则。

以下属性控制浏览器呈现。

| 属性 | 缺省 | 用途 |
| --- | --- | --- |
| `primaryAction` | `'submit'` | 选择主按钮的动作，`'submit'` 显示「发送」，`'stop'` 显示「停止」。 |
| `clearable` | `false` | 启用清空按钮，具体显示和禁用条件见下文。 |
| `label` | `'消息'` | 原生 `textarea` 的可访问名称。 |
| `placeholder` | `''` | 输入框占位文本。 |

| 语义事件 | 载荷与生效时机 |
| --- | --- |
| `valueChange(change)` | 用户编辑或清空时交付 `SenderChange`。受控模式下 `value` 是候选，应用回传后生效；非受控模式下是本次已生效的值。`previousValue` 为交互前的有效文本，`context.reason` 为 `input` 或 `clear`。外部回传或替换文本不会再触发编辑回调。 |
| `submit(submission)` | 点击发送或按普通 Enter 时，交付当前有效草稿原文，包括空字符串及纯空白文本。提交后保留草稿；受控应用需要清空时可在提交处理函数中回传空字符串。 |
| `stop()` | 点击停止按钮时报告停止意图。 |

非受控编辑生效后，紧接着触发的原生提交读取新草稿。非受控值变化与提交事件按动作顺序交付。回调中产生的这两类事件会等当前回调返回后再交付。受控编辑请求同步交给应用。

发送和停止共用一个主操作位。点击发送和普通 Enter 经过同一 Web 编辑连接，组合输入期间暂缓提交。

主按钮显示「停止」时，普通 Enter 仍走提交路径，点击主按钮发出独立的停止意图。应用消费意图后决定是否立即发送、入队或停止当前操作，并同步新的有效文本和输入条件。

`disabled` 禁用编辑、清空、发送和停止。传入 `clearable` 后，草稿非空且组件可编辑时显示清空按钮。`canSubmit` 决定发送按钮能否点击。

组件内部根元素使用 `tr-sender` 类名及 `data-layout="auto"`。Angular 在根元素外保留 `tr-sender` 宿主元素。输入区、操作区、发送按钮和停止按钮分别使用 `data-part="input"`、`data-part="actions"`、`data-part="submit"` 和 `data-part="stop"`。操作使用原生 `button type="button"`，清空或提交保持原有的焦点行为。

应用导入共享样式后，Sender 默认显示一行编辑框，操作区紧随其右侧。草稿包含显式换行，或在为右侧按钮留出空间后需要自动折行时，编辑框占满上方一行，操作区移到底部右侧。草稿缩短或容器变宽后，可恢复横排。支持 CSS `field-sizing: content` 的浏览器会按内容增高编辑框，最多显示六行，超出部分在编辑框内滚动。旧浏览器使用固定高度并允许滚动，显式换行仍会将操作区移到底部。切换布局时继续使用原有的编辑框和按钮。

## 具名插槽

应用可以在编辑框上方提供 `header`，或在操作区下方提供 `footer`。传入插槽时，对应区域独占一行。省略或撤回插槽时，DOM 中没有对应的容器。容器分别使用 `data-part="header"` 和 `data-part="footer"`。更新插槽内容时，保留编辑框、草稿和选区。

共享类型 `SenderSlotArgs` 定义插槽参数。头部插槽无需参数，底部插槽可以读取只读的 `value`。Angular 应用先把 `Sender` 和 `SenderFooter` 加入宿主组件的 `imports`，再把插槽模板声明为 `tr-sender` 的直接内容子级。各端用法如下。

| 应用 | 头部和底部 |
| --- | --- |
| Vue 单文件组件 | `<Sender><template #header>消息标题</template><template #footer>附加说明</template></Sender>` |
| React JSX | `<Sender header={<strong>消息标题</strong>} footer={<small>附加说明</small>} />` |
| Angular 模板 | `<tr-sender><ng-template #senderHeader>消息标题</ng-template><ng-template trSenderFooter>附加说明</ng-template></tr-sender>` |

底部插槽可以根据 `value` 显示字数。非受控模式下，编辑或清空后使用组件当前持有的草稿。受控模式下，应用回传什么值就显示什么值，拒绝候选时计数保持原值。下面各端示例使用同一个计数函数，按 Unicode 码点计数。Vue 在 `<script setup>` 中定义该函数，React 在 JSX 所在模块中定义，Angular 在使用 `tr-sender` 的组件上提供同名方法。

```ts
function countCharacters(value: string): number {
  return Array.from(value).length
}
```

| 应用 | 显示字数的底部 |
| --- | --- |
| Vue 单文件组件 | `<Sender><template #footer="{ value }">字数 {{ countCharacters(value) }}</template></Sender>` |
| React JSX | `<Sender footer={({ value }) => <>字数 {countCharacters(value)}</>} />` |
| Angular 模板 | `<tr-sender><ng-template trSenderFooter let-value="value">字数 {{ countCharacters(value) }}</ng-template></tr-sender>` |

## 文本编辑与输入法

[Web 编辑连接](../../../packages/web/README.md#文本输入连接)管理 `textarea` 的值、原生监听与选区，框架通过挂载后的元素引用接入。外部有效值在框架提交后同步。仅在值变化时写入 DOM。编辑框在所在的 Document 或 ShadowRoot 内获得焦点时，保留仍合法的选区。

| 场景 | 浏览器行为 |
| --- | --- |
| 普通输入 | 将完整 DOM 文本交给内核，输入处理后校准到当前已提交的有效值。应用延后回传时先呈现当前有效值，收到新值后再同步。 |
| `compositionstart` | 记录组合开始时的文本。组合期间浏览器管理输入草稿，Web 连接暂缓提出候选和校准 DOM。 |
| 组合期间外部值变化 | 内核继续接收外部有效值，DOM 在组合结束后协调。 |
| `compositionend` 且草稿改变 | 以完整文本提出一次候选；同值的后续最终 `input` 与该次组合合并。 |
| `compositionend` 且草稿未变 | 只安排同步，DOM 采用最新外部有效值。 |
| 组合结束后的独立编辑 | DOM 已校准为不同值时，后续重新输入旧草稿文本仍作为新的编辑处理。 |

Web 连接负责监听、排队同步和解除监听，销毁后已排队的校准也随之失效。编辑连接读取 Core 绑定中的有效草稿，并将输入、清空和提交交给绑定。框架适配器根据宿主更新时机调用 `sync()` 校准 DOM。

## 键盘

下表描述 Sender 对原生 `textarea` 的键盘策略。实际提交仍由内核判定。

| 操作 | 结果 |
| --- | --- |
| 普通 Enter | 调用与发送按钮相同的 `submit()` 并阻止原生换行。 |
| Shift+Enter | 交给浏览器处理，保留原生换行。其他带修饰键的 Enter 也交给浏览器。 |
| 长按 Enter | 拦截重复按键和意外换行。 |
| 组合输入期间的 Enter | 交给输入法或浏览器。连接中的组合状态、`isComposing` 或兼容值 `keyCode=229` 都可识别该情况。 |
| 已取消默认行为的按键 | 尊重上游对事件的处理。 |

## 与队列和附件组合

调用方通过 `submitDisabled` 同步队列或附件的提交条件。收到提交后，以本次文本和最新附件状态校验；应用可以在接受消息后清空对应的受控草稿，拒绝时保留它。

## 浏览器验收

[Core 绑定测试](../../../packages/core/test/sender/binding.test.ts)覆盖模式冲突、候选与回传、提交原文及外部更新。[三端共享浏览器场景](../../../packages/cross-framework/test/components.spec.ts)覆盖受控与非受控、插槽更新、键盘、组合事件、选区与卸载。[Sender Playground 验收](../../../packages/cross-framework/test/sender-playground.spec.ts)覆盖三端切换、属性和插槽配置，以及应用回传。共享场景和 Playground 用例均在普通 DOM 和开放 Shadow DOM 中运行。 [运行方式](../../../packages/cross-framework/README.md#环境与命令)
