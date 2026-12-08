# @opentiny/tiny-robot-core

框架无关的组件行为原型。Core 用纯 TypeScript 表达状态、动作和派生规则。便携控制器保存状态及交付动作结果，组件输入绑定处理控制模式和有效值回传。浏览器组件按[共享适配契约](../../docs/spec-driven-development/component-framework-adapters.md)接入。包为私有原型。

## 组件索引

从 [Core 包入口](./src/index.ts)导入组件工厂和类型。各组件的契约包含自己的输入、状态、命令、协作场景和验收条件，并链接实现与测试。

| 组件契约 | 创建入口 |
| --- | --- |
| [纯文本 Sender](./src/sender/design.md) | `createSender(options?)`、`createSenderBinding(options?, config?)` |

查找原型的浏览器 UI 和适用范围，见[跨框架演示与验收](../cross-framework/README.md)。

## 共享协议与维护

- 接入控制器时，查阅[共享内核最小协议](../../docs/spec-driven-development/component-core-protocol.md)，了解快照、订阅、输入同步、语义事件和实例销毁的规则。
- 修改公共状态机制时，查阅[共享状态发布机制](./src/lib/README.md)。
- 新增或修改组件时，遵循[核心包维护规则](./AGENTS.md)。

## 运行与验证

使用仓库声明的 pnpm。构建使用 tsdown，需要 Node.js 22.18+、24.11+ 或更新的 LTS 版本。安装工作区依赖后，在仓库根目录运行：

```sh
pnpm --filter @opentiny/tiny-robot-core test
```

`test` 依次构建 ESM、CommonJS 及各自的声明文件，检查源码、行为测试及消费端类型，然后运行 Vitest 行为测试和原生 Node.js 包入口测试。

行为用例按组件放在 `test/<component>/`，共享机制用例放在 `test/shared/`。单独运行行为测试时，可以直接执行 `pnpm --filter @opentiny/tiny-robot-core test:behavior`。在命令后附加 `test/sender` 可只运行 Sender。包入口测试位于 `test/package/`，以实际包名验证 `import` 与 `require`。

消费端类型用例位于 `test/types/`。单独检查类型时，先运行 `pnpm --filter @opentiny/tiny-robot-core build`，再运行 `pnpm --filter @opentiny/tiny-robot-core type-check`。
