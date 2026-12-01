# 纯文本 Sender 行为设计与契约

- **范围** Core · 草稿编辑、清空与提交
- **设计状态** 草案
- **实现入口** [纯状态转换与便携控制器](./index.ts)
- **验收入口** [验收条件](#验收条件)

## 用途与边界

Sender 管理一份可以编辑、清空和提交的文本草稿。通过校验的提交取操作开始时的草稿，保留原文的空格和换行，并清空草稿。便携控制器可以在 Node.js 或浏览器中直接使用。

## 接口契约

### 输入

创建控制器时，可以传入初始草稿、操作配置和[事件回调](#语义事件)。创建参数也可以通过原型 getter 提供字段。创建后通过 `updateInputs()` 同步补丁的自有字段。下表的类型用于 TypeScript 调用，运行时遵循[共享 Core 输入同步与转换规则](../../../../docs/spec-driven-development/component-core-protocol.md#3-状态动作与输入同步)。

| 字段 | 类型 | 缺省 | 转换 | 说明 |
| --- | --- | --- | --- | --- |
| `value` | `string` | `''` | `String()` | 当前生效的草稿，可通过输入同步替换。 |
| `disabled` | `boolean` | `false` | `Boolean()` | 为真时阻止编辑、清空和提交。输入同步仍可执行。 |
| `submitDisabled` | `boolean` | `false` | `Boolean()` | 为真时阻止提交。 |
| `allowEmptyTextSubmit` | `boolean` | `false` | `Boolean()` | 为真时，空字符串或纯空白也满足提交的文本条件。 |

创建时遇到非法字段值会抛出 `TypeError`。补丁含有非法字段值时，`updateInputs()` 直接返回。转换与非法输入的验收见 [SD-0107、SD-0108、SD-0109、SD-0105](#创建与输入同步)。

### 语义事件

创建时传入函数即可注册相应的事件回调，省略或传入 `undefined` 时不注册。调用 `updateInputs()` 时，传入函数会注册或替换回调，省略回调字段会保留当前注册，显式传入 `undefined` 会解除注册。 [SD-0401](#回调与销毁)

| 事件回调 | 说明 | 载荷 |
| --- | --- | --- |
| `onSubmit(submission: SenderSubmit): void` | 提交事件。 | `value` 是本次提交的草稿原文。 |
| `onValueChange(change: SenderChange): void` | `value` 的状态变化事件。 | `value` 是变化后的值，`previousValue` 是动作开始时的值，`context.reason` 标明本次动作。 [公共值事件载荷](../../../../docs/spec-driven-development/component-contract-standard.md#52-推荐的通知策略) |

```ts
interface SenderSubmit {
  readonly value: string
}

type SenderChangeReason = 'input' | 'clear' | 'submit'
type SenderChange = ValueChange<string, { reason: SenderChangeReason }>
```

### 公开方法

#### 创建实例

`createSender(options?: SenderOptions): SenderController` 接收初始输入，返回便携控制器实例。

#### `SenderController` 实例方法

| 方法 | 返回值 | 用途 |
| --- | --- | --- |
| `input(text: string)` | `void` | 执行编辑。 |
| `submit()` | `void` | 执行提交及清空。 |
| `clear()` | `void` | 执行清空。 |
| `getSnapshot()` | `SenderSnapshot` | 读取只读快照，包含当前草稿、禁用配置及派生状态。快照字段值相同时复用原对象。 |
| `subscribe(listener: (snapshot: SenderSnapshot) => void)` | `() => void` | 订阅整份快照变化，监听函数接收调用时的最新快照。 |
| `subscribe<Selected>(selector, listener)` | `() => void` | 订阅 selector 的结果变化，例如 `canSubmit`。监听函数接收当前值和上一次的值。 [SD-0206](#编辑与快照) |
| `updateInputs(patch: Partial<SenderInputs>)` | `void` | 同步有效值、配置和回调。 |
| `destroy()` | `void` | 销毁控制器并释放订阅。 [SD-0501](#回调与销毁) |

selector 从 `SenderSnapshot` 中选取所需值。例如，`sender.subscribe(snapshot => snapshot.canSubmit, listener)` 只在提交许可改变时通知。 [共享订阅协议](../../../../docs/spec-driven-development/component-core-protocol.md#2-读取与订阅)

#### 快照计算函数

`resolveSenderSnapshot(inputs: SenderSnapshotInputs): SenderSnapshot` 根据传入的有效草稿和配置纯计算快照。React 适配器可在渲染时调用此函数计算快照，并在 React 提交后同步控制器输入。

## 状态模型

### 快照字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `value` | `string` | 当前生效的草稿。 |
| `disabled` | `boolean` | 当前交互禁用标记。 |
| `submitDisabled` | `boolean` | 当前提交限制。 |
| `hasContent`（派生） | `boolean` | 草稿是否含非空白文本。 |
| `canClear`（派生） | `boolean` | 当前草稿是否可以清空。 |
| `canSubmit`（派生） | `boolean` | 当前草稿是否满足提交条件。 |

### 初始化与派生

无参数创建时，`getSnapshot()` 返回以下快照（验收见[SD-0101](#创建与输入同步)）。

```ts
const snapshot: SenderSnapshot = {
  value: '',
  disabled: false,
  submitDisabled: false,
  hasContent: false,
  canClear: false,
  canSubmit: false,
}
```

派生字段由当前草稿和配置计算。`allowEmptyTextSubmit` 通过 `canSubmit` 反映在快照中。

```ts
const hasContent = value.trim().length > 0
const canClear = !disabled && value.length > 0
const canSubmit = !disabled && !submitDisabled && (hasContent || allowEmptyTextSubmit)
```

## 转换规则

| 当前状态 | 动作 | 条件 | 下一状态 | 事件 | 验收 |
| --- | --- | --- | --- | --- | --- |
| `value` | `input(text)` | `!disabled && text !== value` | `value = text` | `onValueChange` | [SD-0201](#编辑与快照) |
| `value` | `input(text)` | `disabled \|\| text === value` | `value` 保持原值 | 无 | [SD-0304](#提交与禁用)、[SD-0204](#编辑与快照) |
| `value` | `clear()` | `canClear` | `value = ''` | `onValueChange` | [SD-0201](#编辑与快照) |
| `value` | `clear()` | `!canClear` | `value` 保持原值 | 无 | [SD-0204](#编辑与快照)、[SD-0304](#提交与禁用) |
| `value` | `submit()` | `canSubmit && value !== ''` | `value = ''` | 先 `onSubmit`，再 `onValueChange` | [SD-0311、SD-0312](#提交与禁用) |
| `value` | `submit()` | `canSubmit && value === ''` | `value` 保持原值 | `onSubmit` | [SD-0308](#提交与禁用) |
| `value` | `submit()` | `!canSubmit` | `value` 保持原值 | 无 | [SD-0301、SD-0303、SD-0304、SD-0313](#提交与禁用) |
| `snapshot` | `updateInputs(patch)` | 补丁合法 | 按更新后的输入重新计算 `snapshot` | 无 | [SD-0205、SD-0106、SD-0104](#创建与输入同步)、[SD-0304](#提交与禁用) |

控制器在应用下一状态前捕获本次回调与载荷，并按动作提交顺序交付事件。同一动作内的事件顺序见转换表。 [SD-0402](#回调与销毁)

回调内调用 Sender 时，状态仍立即生效。外层调用处理待发的快照通知，再按提交顺序交付事件。例如订阅者收到编辑通知后立即提交，应用先收到编辑产生的 `onValueChange`，再收到提交产生的 `onSubmit` 和 `onValueChange`。 [SD-0403](#回调与销毁) · [共享内核协议](../../../../docs/spec-driven-development/component-core-protocol.md#4-动作结果与语义事件)

## 验收条件

### 创建与输入同步

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0101](../../test/sender/inputs.test.ts#L6) | 无创建参数 | 读取快照 | 草稿为 `''`，初始字段与派生规则一致。 |
| [SD-0107](../../test/sender/inputs.test.ts#L126) | JavaScript 调用 | 创建和同步时为 `value` 传入 `42`、`false`、`null` 等原始值 | 草稿采用对应的字符串。输入同步只发布快照变化。 |
| [SD-0108](../../test/sender/inputs.test.ts#L154) | JavaScript 调用 | 创建和同步时为操作配置传入 `'false'`、`0`、`null` 等原始值 | 配置采用转换后的布尔值，空文本提交许可随配置生效。 |
| [SD-0109](../../test/sender/inputs.test.ts#L186) | JavaScript 调用 | 分别用对象草稿、数组配置或字符串回调创建控制器 | `createSender()` 抛出 `TypeError`。 |
| [SD-0205](../../test/sender/inputs.test.ts#L44) | 草稿已生效 | 同步新的有效草稿 | 快照采用同步值，无语义事件。 |
| [SD-0106](../../test/sender/inputs.test.ts#L71) | 已有草稿非空的禁用实例 | 创建时传入 `value: undefined`，再对已有草稿的实例同步 `value: undefined` | 两个实例的草稿均为 `''`。同步时保留禁用配置，只发布快照变化。 |
| [SD-0104](../../test/sender/inputs.test.ts#L55) | 草稿和操作配置已生效 | 省略草稿并显式复位操作配置 | 保留草稿，配置恢复缺省值。 |
| [SD-0105](../../test/sender/inputs.test.ts#L89) | 草稿为非空文本，已注册提交与状态变化回调，允许提交 | 从 JavaScript 同步 `{ value: {}, submitDisabled: true, onSubmit: undefined }`，再调用 `submit()` | 同步直接返回并保留原快照和回调。随后仍能提交原草稿。 |

### 编辑与快照

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0201](../../test/sender/snapshot.test.ts#L6) | 草稿为非空文本 | 编辑不同文本，再清空 | 每次更新 `value` 并发出状态变化事件。 |
| [SD-0204](../../test/sender/snapshot.test.ts#L23) | 分别准备非空草稿和空草稿 | 对非空草稿重复输入相同文本、同步相同草稿。对空草稿调用 `clear()`。 | 每次操作都复用原快照。 |
| [SD-0206](../../test/sender/snapshot.test.ts#L39) | 空稿实例同时订阅整份快照和 `canSubmit` | 依次输入 `A`、`AB`，禁用提交，取消局部订阅，再恢复提交 | 局部订阅注册时无通知，只收到初次允许提交和随后禁用提交的变化。整份快照订阅收到每次快照变化。 |

### 提交与禁用

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0311](../../test/sender/submit.test.ts#L6) | 草稿含非空白文本且允许提交 | 提交 | 控制器先发布清空后的快照并通知订阅者，再依次交付携带原文的提交事件和 `context.reason` 为 `'submit'` 的状态变化事件。 |
| [SD-0312](../../test/sender/submit.test.ts#L111) | 草稿仅含空白，允许空文本提交，且交互和提交均未禁用 | 提交 | 草稿清空。提交事件携带原文，状态变化事件的 `previousValue` 保留原文，`context.reason` 为 `'submit'`。 |
| [SD-0308](../../test/sender/submit.test.ts#L93) | 草稿为空且允许空文本提交 | 提交 | 保持快照，只发出 `onSubmit`。 |
| [SD-0301](../../test/sender/submit.test.ts#L6) | 草稿为空或纯空白，缺省不允许提交空文本 | 尝试提交 | 保持快照，无提交事件。 |
| [SD-0303](../../test/sender/submit.test.ts#L58) | `submitDisabled=true`，草稿有非空白文本 | 编辑，再提交，最后清空 | 提交被拦截，编辑和清空照常执行。 |
| [SD-0304](../../test/sender/submit.test.ts#L67) | `disabled=true`，`submitDisabled=false` | 编辑、清空、提交，再同步有效草稿 | 交互保持原状态，输入同步生效。 |
| [SD-0313](../../test/sender/submit.test.ts#L133) | 草稿为空，允许空文本提交，暂时禁止提交 | 尝试提交，解除提交禁用，再提交 | 禁用期间 `canSubmit` 为假，无提交事件。解除禁用后允许提交，发出携带空文本的提交事件。 |

### 回调与销毁

| 编号 | 前提 | 操作 | 预期 |
| --- | --- | --- | --- |
| [SD-0401](../../test/sender/lifecycle.test.ts#L6) | 草稿已生效 | 注册、替换和解除 `onValueChange` | 每次更新回调都复用原快照。后续编辑将事件交付给当前注册的回调。 |
| [SD-0402](../../test/sender/lifecycle.test.ts#L45) | 订阅者会在处理编辑引起的快照变化时替换 `onValueChange` | 连续编辑两次 | 第一次事件使用操作前捕获的回调，第二次使用替换后的回调。 |
| [SD-0403](../../test/sender/lifecycle.test.ts#L78) | 已注册提交和状态变化回调，订阅者收到非空草稿后立即调用 `submit()` | 输入非空草稿 | 内层 `submit()` 返回时草稿已经清空。先收到输入与清空的快照通知，再依次收到编辑的 `onValueChange`、提交的 `onSubmit` 和清空草稿的 `onValueChange`。 |
| [SD-0501](../../test/sender/lifecycle.test.ts#L26) | 已销毁实例 | 读取快照，尝试交互、同步和订阅 | 最后快照可读，交互、同步和订阅抛出错误。 |
