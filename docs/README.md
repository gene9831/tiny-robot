# 文档

## 注意事项

### TinyRobot组件库组件导出格式说明
考虑到组件名可能存在的命名冲突、业界组件库通常做法与Vue 官方推荐的风格( kebab-case（如 `<tr-button>`）), 现有如下规范：
- 组件库同时导出不带前缀与带前缀两种格式的组件：如Bubble、TrBubble
- 推荐用户使用带前缀的组件名，如TrBubble，推荐用户使用kebab-case格式模板标签（如 `<tr-button>`），推荐用户按需引入组件
- 组件库全局注册组件时，使用带前缀的组件名：如TrBubble

### 示例代码中编写规范

将交互示例放在 `docs/demos/`，在 Markdown 中用 `<DocsDemo entry="组件目录/示例.vue" />` 引入。三端示例采用独立入口和共享样式，参见[三端示例源文件](src/examples/multi-framework.md)。
```vue
<!-- Xxx.vue -->
<template>
  <tr-bubble/> <!-- 使用 -->
  <bubble/>    <!-- 不推荐 -->
  <TrBubble/>  <!-- 不推荐 -->
  <Bubble/>    <!-- 不推荐 -->
</template>
<script setup>
import { TrBubble } from '@opentiny/tiny-robot'
</script>
```

对于简短Demo可以写在markdown中，需要注意标签规范：
markdown文件中可以直接引用模板标签，无需引入组件库：
```vue
<!-- xxx.md -->
<tr-bubble/> <!-- 使用 -->
<bubble/>    <!-- 不使用，构建报错 -->
<TrBubble/>  <!-- 不使用，构建报错 -->
<Bubble/>    <!-- 不使用，构建报错 -->
```

## 组件独立预览

文档构建在站点的 `/demos/` 目录为 Bubble、Sender、ExtensionManager 和 QuickAssist 的部分示例生成独立页面。页面共用同一次 Vite 构建生成的资源。文档中的这些示例继续用 iframe 展示，接近半屏时进入加载队列，同时最多启动三个，已进入视口的示例优先。

在构建后的组件文档中追加 `?demo-preview=legacy` 可体验原来的 `_examples/` 入口和 120 像素预加载范围。追加 `?demo-preview=pages` 可体验独立页面和原来的加载策略。直接打开文档使用完整原型。VitePress 开发服务器使用原来的预览入口。

## 文档发布回滚

文档发布会保留发布分支上的已有文件。若将某个发布目录回滚到不含多框架示例预览的版本，先确认回滚产物不含 `_examples/`，再在发布分支中移除该发布目录下的 `_examples/`，例如 `alpha/_examples/`。部署完成后，确认该目录下的旧预览 URL 返回 404，回滚后的文档路由以及其他发布目录仍可访问。
