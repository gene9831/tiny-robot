# 仓库 Agent

| 角色 | 适用任务 |
| --- | --- |
| [`developer_docs_writer`](./developer_docs_writer.toml) | 面向开发人员编写、修订和自查架构、设计、规范、指南与 API 文档。 |
| [`component_contract_reviewer`](./component_contract_reviewer.toml) | 在实现前只读评审新组件或契约变更，给出建议归属、判断依据、对调用方的影响和最小验收场景。 |

## 使用

角色配置位于仓库的 `.codex/agents/`，模型和权限沿用会话配置。[官方配置说明](https://learn.chatgpt.com/docs/agent-configuration/subagents#custom-agents)

可以直接要求：

> 请使用 developer_docs_writer 修改这份文档，核实术语和实际契约，重整概念顺序，并用最小场景说明接口用法。

> 请使用 component_contract_reviewer 评审 Sender 的长度限制，判断各项需求应由 Core、UI 还是应用负责，并给出最小验收场景。

仅需审查文档时，在调用 `developer_docs_writer` 时注明只读范围与报告要求。自定义角色由会话识别后即可按名称调用。会话未列出该角色时，主 agent 可读取对应配置执行同一规则。

## 规则来源与职责

适用的全局、项目和目录 `AGENTS.md` 提供工作边界。文档角色按读者任务组织内容并核实契约。组件契约评审使用现有的[分层归属规则](../../docs/spec-driven-development/component-contract-standard.md#25-输入与规则的分层归属)及[核心包设计流程](../../packages/core/AGENTS.md#先设计后开发)。

通用规则由 `AGENTS.md` 维护，任务涉及的具体规范由文档路由连接。角色指令不复制全部全局规范，也不另设计划留存、提交或授权流程。

## 文档写作参考

| 来源 | 采用的原则 | 适用边界 |
| --- | --- | --- |
| [Google 开发文档指南](https://developers.google.com/style)与[术语指南](https://developers.google.com/style/jargon) | 面向读者任务，清楚、一致地介绍必要术语 | 写作指南不替代项目技术契约；成熟术语不改写成含糊的日常词 |
| [Diátaxis](https://diataxis.fr/)及[解释文档](https://diataxis.fr/explanation/) | 按读者需要区分教程、操作指南、参考与解释，保留必要背景及取舍 | 不强制四篇文档或固定模板 |
| [Microsoft Learn 风格指南](https://learn.microsoft.com/en-us/contribute/content/style-quick-start) | 关注读者意图，使用直接的表达和具体例子 | 按中文及领域语境采用，不机械套用英语规则 |
| [MADR](https://adr.github.io/madr/) | 决策记录说明问题、备选方案、决策与后果 | 仅在任务需要决策记录时采用，普通修订不自动创建 ADR |

不记录无关协作经过、探索文档不逐次升级版本等要求属于项目约定，不将其表述为社区统一规则。
