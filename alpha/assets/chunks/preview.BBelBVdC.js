const e=`import { createApp } from 'vue'
import { withDocsTheme } from '../multi-framework/docs-theme'
import { previewStatusMessage } from '../../../packages/vitepress-plugin-multi-framework-demo/src/preview/status'
import '../../../packages/vitepress-plugin-multi-framework-demo/src/preview/preview.css'
import type { standaloneDemoPages } from './pages'

const examples = {
  'bubble/basic': () => import('../bubble/basic.vue'),
  'bubble/avatar-and-placement': () => import('../bubble/avatar-and-placement.vue'),
  'bubble/shape': () => import('../bubble/shape.vue'),
  'bubble/loading': () => import('../bubble/loading.vue'),
  'bubble/streaming': () => import('../bubble/streaming.vue'),
  'bubble/markdown': () => import('../bubble/markdown.vue'),
  'bubble/schema-render': () => import('../bubble/schema-render.vue'),
  'sender/basic': () => import('../sender/basic.vue'),
  'sender/mode-switch': () => import('../sender/mode-switch.vue'),
  'sender/loading-state': () => import('../sender/loading-state.vue'),
  'sender/word-limit': () => import('../sender/word-limit.vue'),
  'sender/template-editor': () => import('../sender/template-editor.vue'),
  'sender/mention': () => import('../sender/mention.vue'),
  'extension-manager/basic': () => import('../extension-manager/basic.vue'),
  'extension-manager/browse-and-filter': () => import('../extension-manager/browse-and-filter.vue'),
  'extension-manager/progress': () => import('../extension-manager/progress.vue'),
  'extension-manager/empty-states': () => import('../extension-manager/empty-states.vue'),
  'extension-manager/controlled-events': () => import('../extension-manager/controlled-events.vue'),
  'extension-manager/responsive-layout': () => import('../extension-manager/responsive-layout.vue'),
  'quick-assist/basic': () => import('../quick-assist/basic.vue'),
  'quick-assist/vue-chat': () => import('../quick-assist/vue-chat.vue'),
  'quick-assist/selection-scope': () => import('../quick-assist/selection-scope.vue'),
  'quick-assist/direction-placement': () => import('../quick-assist/direction-placement.vue'),
  'quick-assist/trigger-delay': () => import('../quick-assist/trigger-delay.vue'),
  'quick-assist/monaco': () => import('../quick-assist/monaco.vue'),
} satisfies Record<keyof typeof standaloneDemoPages, () => Promise<unknown>>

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
