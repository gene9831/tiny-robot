const e=`import type { Component } from 'vue'
import type { DemoRegistry } from '@opentiny/vitepress-plugin-multi-framework-demo'
import { withDocsTheme } from './docs-theme'

const vueExamples = import.meta.glob<Component>('../**/*.vue', { import: 'default' })

export const examples: DemoRegistry = {
  ...Object.fromEntries(
    Object.entries(vueExamples).map(([path, load]) => [
      path.slice(3),
      { vue: async () => withDocsTheme(await load()) },
    ]),
  ),
  'multi-framework-counter': {
    vue: async () => withDocsTheme((await import('./.generated/counter/basic/Counter.vue')).default),
    react: () => import('./.generated/counter/basic/Counter').then((module) => module.default),
    angular: () => import('./.angular/counter/basic/counter.component.js').then((module) => module.Counter),
  },
}
`;export{e as default};
