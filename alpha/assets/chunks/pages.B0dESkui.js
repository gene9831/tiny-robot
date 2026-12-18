const e=`export const standaloneDemoPages = {
  'bubble/basic': '基础气泡',
  'bubble/avatar-and-placement': '头像和位置',
  'bubble/shape': '气泡形状',
  'bubble/loading': '加载状态',
  'bubble/streaming': '流式文本',
  'bubble/markdown': 'Markdown 内容',
  'bubble/schema-render': 'Schema 卡片渲染',
  'sender/basic': '基础消息提交',
  'sender/mode-switch': '输入模式',
  'sender/loading-state': '加载、禁用与取消',
  'sender/word-limit': '字数限制',
  'sender/template-editor': '模板填充',
  'sender/mention': '提及功能',
  'extension-manager/basic': '管理 MCP 与 Skills',
  'extension-manager/browse-and-filter': '浏览、筛选与自动分区',
  'extension-manager/progress': '卡片进度',
  'extension-manager/empty-states': '分区与管理器空状态',
  'extension-manager/controlled-events': '由父组件控制当前标签页',
  'extension-manager/responsive-layout': '容器响应式布局',
  'quick-assist/basic': '基础用法',
  'quick-assist/vue-chat': 'Vue 对话面板接入',
  'quick-assist/selection-scope': '可选择区域与长度限制',
  'quick-assist/direction-placement': '划词方向与首末行定位',
  'quick-assist/trigger-delay': '延迟显示划词入口',
  'quick-assist/monaco': 'Monaco 主动选区解释',
} as const

export function standaloneDemoPage(entry: string) {
  const name = entry.slice(0, -4)
  if (entry.endsWith('.vue') && Object.hasOwn(standaloneDemoPages, name)) return \`/demos/\${name}/\`
}
`;export{e as default};
