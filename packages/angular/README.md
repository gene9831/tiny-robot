# Angular 纯文本组件原型

`@opentiny/tiny-robot-angular` 提供 standalone `Sender`、底部模板指令 `SenderFooter` 及 `signalFromStore`。这是浏览器客户端原型，使用 Angular 20.3.35；SSR、水合与其他 Angular 版本尚未验证。

## 最小用法

应用入口显式导入共享样式，并按应用需要配置 Angular 变更检测。下例使用 zoneless 模式；宿主 HTML 需要 `<app-root></app-root>`。

```ts
import { Component, signal, provideZonelessChangeDetection } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { Sender } from '@opentiny/tiny-robot-angular'
import '@opentiny/tiny-robot-web/styles.css'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Sender],
  template: `
    <tr-sender [value]="draft()"
      (valueChange)="draft.set($event.value)"
      (submit)="message.set($event.value)" />
    <pre>{{ message() }}</pre>
  `,
})
class App {
  readonly draft = signal('')
  readonly message = signal('')
}

void bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] })
```

输入文本由应用接受后显示。发送时应用在编辑框下方展示提交原文，草稿保持原值。

## 输入与输出

`Sender` 使用 `tr-sender` 作为 Angular 宿主元素。

| 输入 | 默认与作用 |
| --- | --- |
| `value?: string` | 首次创建时为字符串即受控；`''` 也是受控值 |
| `defaultValue?: string` | 非受控初始文本，缺省 `''`；后续变化不重新初始化 |
| `disabled?: boolean` | 缺省 `false`，禁用全部编辑和操作入口 |
| `submitDisabled?: boolean` | 缺省 `false`，仅限制提交 |
| `primaryAction?: 'submit' \| 'stop'` | 缺省 `'submit'`，决定主按钮显示发送或停止 |
| `clearable?: boolean` | 缺省 `false`。启用后，草稿非空且组件可编辑时显示清空按钮 |
| `label?: string` | textarea 的可访问名称，缺省“消息” |
| `placeholder?: string` | 缺省 `''` |

| 输出 | 载荷 |
| --- | --- |
| `valueChange` | `{ value, previousValue, context: { reason } }`。受控时交付候选值，非受控时交付实际变化。 |
| `submit` | 有效文本：`{ value }` |
| `stop` | 无载荷，表示点击了停止按钮 |

`context.reason` 为 `'input'` 或 `'clear'`。受控应用可以在提交回调中回传空字符串以清空草稿。省略 `value` 即非受控，使用 `(valueChange)="draft.set($event.value)"` 读取实际变化。值模式在首次创建后固定。外部输入同步保持静默。[Sender 内核设计](../core/src/sender/design.md) · [Sender 浏览器契约](../../docs/spec-driven-development/browser-component-contracts/sender.md)

原生 textarea 编辑和输入法协调由共享 Web 连接处理；Enter 提交、Shift+Enter 换行，组合输入期间不提交。组件销毁时释放自己创建的控制器和 DOM 监听。

在 `tr-sender` 的直接内容子级声明 `<ng-template #senderHeader>` 或 `<ng-template trSenderFooter>`，分别在编辑框上方和操作区下方渲染。使用底部模板时，把 `SenderFooter` 加入宿主组件的 `imports`，然后用 `let-value="value"` 读取当前生效的草稿，类型为 `string`。用 `@if` 包住模板声明可动态添加或撤回对应区域。 [具名插槽](../../docs/spec-driven-development/browser-component-contracts/sender.md#具名插槽)

## 读取外部 Store

在 Angular 注入上下文中调用 `signalFromStore(store)`，得到只读 `Signal<Snapshot>`；也可以显式传入该消费者的 `DestroyRef`。`store` 只需要实现内核 `ReadableStore` 的 `getSnapshot()` 与 `subscribe(listener)`。

```ts
import { Component, DestroyRef, Input, OnInit, inject, type Signal } from '@angular/core'
import type { SenderController, SenderSnapshot } from '@opentiny/tiny-robot-core'
import { signalFromStore } from '@opentiny/tiny-robot-angular'

@Component({
  selector: 'app-preview',
  standalone: true,
  template: `{{ snapshot()?.value }}`,
})
export class Preview implements OnInit {
  @Input({ required: true }) store!: SenderController
  private readonly destroyRef = inject(DestroyRef)
  snapshot?: Signal<SenderSnapshot>

  ngOnInit() {
    this.snapshot = signalFromStore(this.store, this.destroyRef)
  }
}
```

适配器在订阅后重读快照，消费者销毁时只取消自己的订阅。外部实例仍由创建者负责销毁；同一实例可被多个消费者读取。

## 维护与验证

组件源码按 `src/<component>/` 分目录。简单模板保留在 `@Component` 的 `template` 中，见 [Sender](./src/sender/sender.ts)。模板需要独立维护时，将 HTML 放在同一组件目录，使用 `templateUrl` 引用。

在仓库根目录执行 `pnpm --filter @opentiny/tiny-robot-angular build` 与 `pnpm --filter @opentiny/tiny-robot-angular type-check`，使用 Angular AOT 编译及严格模板检查。普通 Angular 工程由其构建工具的 Angular Linker 处理依赖的部分编译产物。本仓库的 Angular 库与独立演示由 `ngc` 完整 AOT 编译，Sender Playground 的 Angular 接入代码由 Vite 转译。Playground 加载 `@angular/compiler` 编译预览组件模板，并处理未经 Linker 处理的 Angular vendor 产物。真实挂载与共享场景验收入口见[跨框架验证包](../cross-framework/README.md)。
