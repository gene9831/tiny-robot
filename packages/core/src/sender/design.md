# 纯文本 Sender 行为设计与契约

- **范围** Core · 草稿编辑、清空与提交
- **设计状态** 草案
- **实现入口** [纯状态转换与便携控制器](./index.ts) · [组件输入绑定](./binding.ts)
- **验收入口** [验收条件](#验收条件)

## 用途与边界

Sender 管理一份可以编辑、清空和提交的文本草稿。提交时向调用方交付操作开始时的草稿原文，草稿保持原值。调用方决定是否接受本次提交，以及何时清空或替换草稿。便携控制器可以在 Node.js 或浏览器中直接使用。

## 接口契约

### 输入

创建控制器时，可以传入初始草稿、操作配置和[事件回调](#语义事件)。创建参数也可以通过原型 getter 提供字段。创建后通过 `patch()` 同步补丁的自有字段。下表的类型用于 TypeScript 调用，运行时遵循[共享 Core 输入同步与转换规则](../../../../docs/spec-driven-development/component-core-protocol.md#3-状态动作与输入同步)。

| 字段 | 类型 | 缺省 | 转换 | 说明 |
| --- | --- | --- | --- | --- |
| `value` | `string` | `''` | `String()` | 当前生效的草稿，可通过输入同步替换。 |
| `disabled` | `boolean` | `false` | `Boolean()` | 为真时阻止编辑、清空和提交。输入同步仍可执行。 |
| `submitDisabled` | `boolean` | `false` | `Boolean()` | 为真时阻止提交。 |

创建时遇到非法字段值会抛出 `TypeError`。补丁含有非法字段值时，`patch()` 返回 `false` 并保留整批输入的原值。转换与非法输入的验收见 [SD-0105、SD-0107、SD-0108、SD-0109](#创建与输入同步)。

### 语义事件

创建时传入函数即可注册相应的事件回调，省略或传入 `undefined` 时不注册。调用 `patch()` 时，传入函数会注册或替换回调，省略回调字段会保留当前注册，显式传入 `undefined` 会解除注册。 [SD-0401](#回调与重入)

| 事件回调 | 说明 | 载荷 |
| --- | --- | --- |
| `onSubmit(submission: SenderSubmit): void` | 提交事件。 | `value` 是本次提交的草稿原文。 |
| `onValueChange(change: SenderChange): void` | `value` 的状态变化事件。 | `value` 是变化后的值，`previousValue` 是动作开始时的值，`context.reason` 标明本次动作。 [公共值事件载荷](../../../../docs/spec-driven-development/component-contract-standard.md#52-推荐的通知策略) |

```ts
interface SenderSubmit {
  readonly value: string
}

type SenderChangeReason = 'input' | 'clear'
type SenderChange = ValueChange<string, { reason: SenderChangeReason }>
```

### 公开方法

#### 创建实例

`createSender(options?: SenderOptions): SenderController` 接收初始输入，返回便携控制器实例。

#### `SenderController` 实例方法

| 方法 | 返回值 | 用途 |
| --- | --- | --- |
| `input(text: string)` | `void` | 按 `value` 的规则转换参数，转换后的草稿有变化时触发 `onValueChange`。 |
| `clear()` | `void` | 清空草稿。 |
| `submit()` | `void` | 允许提交时交付一次 `onSubmit`，载荷保留草稿原文。 |
| `getSnapshot()` | `SenderSnapshot` | 读取只读快照，包含当前草稿、禁用配置及派生状态。快照字段值相同时复用原对象。 |
| `subscribe(listener: (snapshot: SenderSnapshot) => void)` | `() => void` | 订阅整份快照变化，监听函数接收调用时的最新快照。 |
| `subscribe<Selected>(selector, listener)` | `() => void` | 订阅 selector 的结果变化，例如 `canSubmit`。监听函数接收当前值和上一次的值。 [SD-0203](#编辑与快照) |
| `patch(inputs: Partial<SenderInputs>)` | `boolean` | 同步有效值、配置和回调。接受时返回 `true`，包括空补丁和同值补丁。校验拒绝时返回 `false`。 |
| `destroy()` | `void` | 销毁控制器并释放订阅。 [SD-0501](#销毁) |

selector 从 `SenderSnapshot` 中选取所需值。例如，`sender.subscribe(snapshot => snapshot.canSubmit, listener)` 只在提交许可改变时通知。 [共享订阅协议](../../../../docs/spec-driven-development/component-core-protocol.md#2-读取与订阅)

#### 纯规则函数

`deriveSenderSnapshot(state: SenderState): SenderSnapshot` 根据有效草稿和禁用配置计算只读快照。现有的 `SenderSnapshotInputs` 是 `SenderState` 的类型别名。

`transitionSender(state: SenderState, action: SenderAction)` 计算交互结果，返回 `{ nextState, events }`。动作包括 `input`、`clear` 和 `submit`。`events` 包含按顺序计算出的 `SenderEvent`，由调用方交付。JavaScript 调用传入未知动作类型时，返回原状态和空事件列表。两个函数都可以独立于控制器调用。

受控应用可将编辑或清空的结果作为候选值交给草稿的持有者，后续动作使用应用回传的有效草稿。控制器复用同一转换，在发布快照和交付事件前应用 `nextState`。外部输入同步使用控制器的 `patch()`。 [包入口验收](../../test/package/entry.test.mjs)

#### 组件输入绑定

`createSenderBinding` 创建一个 `createSender` 实例，并提供组件输入的同步规则。初始化时传入 `value` 表示受控，空字符串也适用。省略 `value` 时由 Store 持有草稿，并且只在创建时读取 `defaultValue`。

```ts
createSenderBinding(options?: SenderBindingOptions, config?: SenderBindingConfig): SenderBinding
```

| 方法 | 用途 |
| --- | --- |
| `update(options)` | 同步一份完整的组件输入。省略的配置或回调恢复缺省值。 |
| `patch(inputs)` | 只同步补丁的自有字段。省略的字段保留原值，配置显式传入 `undefined` 时恢复缺省值。 |

受控编辑与清空同步发出 `onValueChange` 候选，应用回传有效值后才更新快照。非受控编辑与清空直接应用底层命令。两种模式均提交快照中的当前有效草稿。

受控候选回调及其重入命令的未捕获异常由 `AggregateError` 报告，每个原始异常直接保存在 `errors` 中。例如，候选回调内调用 `submit()`，若 `onSubmit` 抛出异常，外层编辑命令的 `errors[0]` 就是该异常。应用自行创建并抛出的 `AggregateError` 作为一个原始异常保留。

`update()` 与 `patch()` 都以布尔值报告输入是否被接受。同值输入返回 `true`，无效输入或模式冲突会拒绝整批同步并返回 `false`。通过第二个参数的 `config.warn` 可自定义模式冲突告警。省略配置、未设置 `warn` 或将其设为 `undefined` 时，Sender 使用可调用的 `console.warn`。环境没有可用的 `console.warn` 时仅拒绝同步。快照、订阅、命令与销毁由同一实例提供。 [绑定行为验收](../../test/sender/binding.test.ts)

## 状态模型

### 快照字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `value` | `string` | 当前生效的草稿。 |
| `disabled` | `boolean` | 当前交互禁用标记。 |
| `submitDisabled` | `boolean` | 当前提交限制。 |
| `canClear`（派生） | `boolean` | 当前草稿是否可以清空。 |
| `canSubmit`（派生） | `boolean` | 当前是否允许执行提交。 |

### 初始化与派生

无参数创建时，`getSnapshot()` 返回以下快照（验收见[SD-0101](#创建与输入同步)）。

```ts
const snapshot: SenderSnapshot = {
  value: '',
  disabled: false,
  submitDisabled: false,
  canClear: false,
  canSubmit: true,
}
```

`canClear` 取决于草稿长度，纯空白草稿也可以清空。`canSubmit` 取决于两项禁用配置。应用可按自己的空文本规则设置 `submitDisabled`。

```ts
const canClear = !disabled && value.length > 0
const canSubmit = !disabled && !submitDisabled
```

## 转换规则

`input(text)` 与 `value` 使用相同的运行时转换规则。`undefined` 取缺省草稿 `''`，其余原始值按 `String()` 转成文本，字符串保留原文。对象和函数是无效的编辑参数。下表中的 `nextText` 表示转换成功后的文本。

| 当前状态 | 动作 | 条件 | 下一状态 | 事件 | 验收 |
| --- | --- | --- | --- | --- | --- |
| `value` | `input(text)` | 启用编辑，转换成功且 `nextText !== value` | `value = nextText` | `onValueChange` | [SD-0201、SD-0205、SD-0206](#编辑与快照) |
| `value` | `input(text)` | 已禁用、参数无效或 `nextText === value` | `value` 保持原值 | 无 | [SD-0204、SD-0205、SD-0206](#编辑与快照)、[SD-0304](#提交与禁用) |
| `value` | `clear()` | `canClear` | `value = ''` | `onValueChange` | [SD-0201](#编辑与快照) |
| `value` | `clear()` | `!canClear` | `value` 保持原值 | 无 | [SD-0204](#编辑与快照)、[SD-0304](#提交与禁用) |
| `value` | `submit()` | `canSubmit` | `value` 保持原值 | `onSubmit` | [SD-0301](#提交与禁用) |
| `value` | `submit()` | `!canSubmit` | `value` 保持原值 | 无 | [SD-0303、SD-0304、SD-0305](#提交与禁用) |
| `snapshot` | `patch(inputs)` | 补丁合法 | 按更新后的输入重新计算 `snapshot` | 无 | [SD-0103、SD-0104、SD-0106](#创建与输入同步)、[SD-0304](#提交与禁用) |

控制器在应用下一状态前捕获本次回调与载荷。订阅期间替换的回调从下一次动作起生效。 [SD-0402](#回调与重入)

回调内调用 Sender 时，状态仍立即生效。外层调用处理待发的快照通知，再按提交顺序交付事件。例如订阅者收到编辑通知后立即提交，应用先收到编辑产生的 `onValueChange`，再收到携带同一草稿的 `onSubmit`。 [SD-0403](#回调与重入) · [共享内核协议](../../../../docs/spec-driven-development/component-core-protocol.md#4-动作结果与语义事件)

## 验收条件

### 创建与输入同步

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0101](../../test/sender/inputs.test.ts#L6) | 无创建参数 | 读取快照 | 草稿为 `''`，初始字段与派生规则一致。 |
| [SD-0102](../../test/sender/inputs.test.ts#L17) | 通过原型 getter 提供初始草稿，通过原型方法提供提交回调 | 创建实例并提交 | 快照采用 getter 返回的草稿，回调收到该草稿原文。 |
| [SD-0103](../../test/sender/inputs.test.ts#L42) | 草稿已生效 | 同步新的有效草稿 | 快照采用同步值，无语义事件。 |
| [SD-0104](../../test/sender/inputs.test.ts#L53) | 草稿和操作配置已生效 | 省略草稿并显式复位操作配置 | 保留草稿，配置恢复缺省值。 |
| [SD-0105](../../test/sender/inputs.test.ts#L68) | 草稿为非空文本，已注册提交与状态变化回调，允许提交 | 从 JavaScript 同步 `{ value: {}, submitDisabled: true, onSubmit: undefined }`，再调用 `submit()` | 同步直接返回并保留原快照和回调。随后仍能提交原草稿。 |
| [SD-0106](../../test/sender/inputs.test.ts#L105) | 已有草稿非空的禁用实例 | 创建时传入 `value: undefined`，再对已有草稿的实例同步 `value: undefined` | 两个实例的草稿均为 `''`。同步时保留禁用配置，只发布快照变化。 |
| [SD-0107](../../test/sender/inputs.test.ts#L123) | JavaScript 调用 | 创建和同步时为 `value` 传入 `42`、`false`、`null` 等原始值 | 草稿采用对应的字符串。输入同步只发布快照变化。 |
| [SD-0108](../../test/sender/inputs.test.ts#L151) | JavaScript 调用 | 创建和同步时为操作配置传入 `'false'`、`0`、`null` 等原始值 | 配置采用转换后的布尔值，提交许可随禁用配置生效。 |
| [SD-0109](../../test/sender/inputs.test.ts#L182) | JavaScript 调用 | 分别用对象草稿、数组配置或字符串回调创建控制器 | `createSender()` 抛出 `TypeError`。 |

### 编辑与快照

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0201](../../test/sender/snapshot.test.ts#L6) | 草稿为非空文本 | 输入纯空白文本，再调用 `clear()` | 编辑保留空白原文，`canClear` 为真。清空后草稿为空，`canClear` 为假，清空事件的 `previousValue` 保留原始空白。 |
| [SD-0202](../../test/sender/snapshot.test.ts#L27) | 实例已有草稿 | 用新文本和提交限制调用 `deriveSenderSnapshot()` | 返回反映新输入的只读快照，实例保留原快照。 |
| [SD-0203](../../test/sender/snapshot.test.ts#L42) | 空稿实例同时订阅整份快照和 `canSubmit` | 依次输入 `A`、`AB`，禁用提交，取消局部订阅，再恢复提交 | 局部订阅注册时无通知，只收到禁用提交的变化。整份快照订阅收到每次快照变化。 |
| [SD-0204](../../test/sender/snapshot.test.ts#L73) | 分别准备非空草稿和空草稿 | 对非空草稿重复输入相同文本、同步相同草稿。对空草稿调用 `clear()`。 | 每次操作都复用原快照。 |
| [SD-0205](../../test/sender/snapshot.test.ts#L89) | 草稿为 `'草稿'`，调用方绕过 TypeScript 类型检查 | 连续两次向 `input()` 传入数字 `42`，再提交 | 首次编辑将草稿变为字符串 `'42'`，订阅者和编辑回调各收到一次变化。重复编辑复用快照，提交载荷为 `{ value: '42' }`。 |
| [SD-0206](../../test/sender/snapshot.test.ts#L113) | 草稿为非空文本 | 从 JavaScript 依次向 `input()` 传入对象、函数和 `undefined` | 对象和函数保留原快照。仅最后一次编辑触发 `onValueChange`，新值为 `''`，原因为 `input`。 |

### 提交与禁用

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0301](../../test/sender/submit.test.ts#L6) | 草稿分别为含首尾空白和换行的文本、空字符串、纯空白文本 | 使用缺省配置，连续提交两次 | 每次只交付一次携带草稿原文的 `onSubmit`。快照保持原引用，无快照通知或值变化事件。 |
| [SD-0302](../../test/sender/submit.test.ts#L22) | 应用在提交回调中替换草稿并禁用提交 | 连续提交两次 | 仅首次提交交付原文。订阅者只收到应用同步的新草稿和提交许可。 |
| [SD-0303](../../test/sender/submit.test.ts#L41) | `submitDisabled=true`，草稿有非空白文本 | 编辑，再提交，最后清空 | 提交被拦截，编辑和清空照常执行。 |
| [SD-0304](../../test/sender/submit.test.ts#L50) | `disabled=true`，`submitDisabled=false` | 编辑、清空、提交，再同步有效草稿 | 交互保持原状态，输入同步生效。 |
| [SD-0305](../../test/sender/submit.test.ts#L75) | 草稿为空且暂时禁止提交 | 尝试提交，解除提交禁用，再提交 | 禁用期间保持静默。解除后发出携带空字符串的提交事件。 |

### 回调与重入

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0401](../../test/sender/lifecycle.test.ts#L6) | 草稿已生效 | 注册、替换和解除 `onValueChange` | 每次更新回调都复用原快照。后续编辑将事件交付给当前注册的回调。 |
| [SD-0402](../../test/sender/lifecycle.test.ts#L26) | 订阅者会在处理编辑引起的快照变化时替换 `onValueChange` | 连续编辑两次 | 第一次事件使用操作前捕获的回调，第二次使用替换后的回调。 |
| [SD-0403](../../test/sender/lifecycle.test.ts#L37) | 订阅者收到编辑通知后立即调用 `submit()` | 输入非空草稿 | 快照保留编辑后的值，先交付编辑的 `onValueChange`，再交付本次 `onSubmit`。 |
| [SD-0404](../../test/sender/lifecycle.test.ts#L67) | 编辑时订阅者抛错，随后提交时 `onSubmit` 抛错 | 输入新草稿，再取消该订阅并提交 | 两次调用均以 `AggregateError` 报告对应错误。编辑事件仍交付，草稿保留编辑后的值。 |

### 销毁

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0501](../../test/sender/lifecycle.test.ts#L88) | 已销毁实例 | 读取快照，尝试交互、同步和订阅 | 最后快照可读，交互、同步和订阅抛出错误。 |
