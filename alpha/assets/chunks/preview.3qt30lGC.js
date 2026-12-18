const e=`import { createApp } from 'vue'
import { withDocsTheme } from '../multi-framework/docs-theme'
import { previewStatusMessage } from '../../../packages/vitepress-plugin-multi-framework-demo/src/preview/status'
import '../../../packages/vitepress-plugin-multi-framework-demo/src/preview/preview.css'
import type { bubbleDemoPages } from './pages'

const examples = {
  basic: () => import('../bubble/basic.vue'),
  'avatar-and-placement': () => import('../bubble/avatar-and-placement.vue'),
  shape: () => import('../bubble/shape.vue'),
  loading: () => import('../bubble/loading.vue'),
  streaming: () => import('../bubble/streaming.vue'),
  markdown: () => import('../bubble/markdown.vue'),
} satisfies Record<keyof typeof bubbleDemoPages, () => Promise<unknown>>

const mount = document.querySelector<HTMLElement>('#app')!
const root = document.documentElement
root.dataset.theme ??= 'light'

let reported = false
function report(status: 'ready' | 'failed') {
  if (reported) return
  reported = true
  if (window.parent !== window) {
    window.parent.postMessage({ type: previewStatusMessage, status, framework: 'vue' }, window.location.origin)
  }
}

function fail(error: unknown) {
  console.error(error)
  mount.setAttribute('role', 'alert')
  mount.textContent = '示例加载失败，请刷新页面后重试。'
  report('failed')
}

async function start() {
  try {
    const name = root.dataset.example
    if (!name || !Object.hasOwn(examples, name)) throw new Error('找不到此示例。')
    const { default: component } = await examples[name as keyof typeof examples]()
    const app = createApp(withDocsTheme(component))
    app.config.errorHandler = fail
    app.mount(mount)
    report('ready')
  } catch (error) {
    fail(error)
  }
}

void start()
`;export{e as default};
