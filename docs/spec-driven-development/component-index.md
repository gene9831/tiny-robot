# 组件设计与验收索引

按组件查找共享内核的行为设计、浏览器契约和可执行验收。Core 设计定义状态、命令和语义事件，浏览器契约说明这些行为如何接入元素、平台交互和框架接口。

| 组件 | Core 设计 | Core 验收 | 浏览器契约 |
| --- | --- | --- | --- |
| 纯文本 Sender | [文本编辑与提交](../../packages/core/src/sender/design.md) | [核心行为测试](../../packages/core/test/sender/) | [文本输入、键盘与公开接口](./browser-component-contracts/sender.md) |

Store 的使用条件、状态所有权与同步时机见[框架适配契约](./component-framework-adapters.md)。实测数据与复跑命令见[纯 React 与 Store 性能对照](../../packages/cross-framework/benchmarks/sender-store/README.md)。

Core 测试的运行方式见[核心包说明](../../packages/core/README.md#运行与验证)。Sender 的框架原型共用[浏览器验收用例](../../packages/cross-framework/test/components.spec.ts)，运行方式和验证范围见 [三端浏览器验收入口](../../packages/cross-framework/README.md#环境与命令)。
