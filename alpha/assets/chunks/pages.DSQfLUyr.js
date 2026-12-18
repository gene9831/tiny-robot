const n=`export const bubbleDemoPages = {
  basic: '基础气泡',
  'avatar-and-placement': '头像和位置',
  shape: '气泡形状',
  loading: '加载状态',
  streaming: '流式文本',
  markdown: 'Markdown 内容',
} as const

export function bubbleDemoPage(entry: string) {
  const name = /^bubble\\/([a-z-]+)\\.vue$/.exec(entry)?.[1]
  return name && Object.hasOwn(bubbleDemoPages, name) ? \`/demos/bubble/\${name}/\` : undefined
}
`;export{n as default};
