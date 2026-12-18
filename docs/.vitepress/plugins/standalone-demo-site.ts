import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'
import { standaloneDemoPages } from '../../demos/standalone-site/pages'

export async function buildStandaloneDemoSite(docsOutput: string, docsBase: string) {
  const root = fileURLToPath(new URL('../../demos/standalone-site/', import.meta.url))
  const output = resolve(docsOutput, 'demos')
  const base = docsBase.replace(/\/$/, '') + '/demos/'

  await build({
    configFile: false,
    root,
    base,
    publicDir: false,
    plugins: [vue()],
    resolve: {
      alias: { '@opentiny/tiny-robot-style': '@opentiny/tiny-robot/dist/style.css' },
      dedupe: ['vue'],
    },
    build: { outDir: output, emptyOutDir: false },
  })

  const indexPath = resolve(output, 'index.html')
  const shell = await readFile(indexPath, 'utf8')
  await Promise.all(
    Object.entries(standaloneDemoPages).map(async ([name, title]) => {
      const directory = resolve(output, name)
      await mkdir(directory, { recursive: true })
      await writeFile(
        resolve(directory, 'index.html'),
        shell
          .replace('<html ', `<html data-example="${name}" `)
          .replace('<title>组件示例</title>', `<title>${title}</title>`),
      )
    }),
  )

  const links = Object.entries(standaloneDemoPages)
    .map(([name, title]) => `<li><a href="./${name}/">${title}</a></li>`)
    .join('\n')
  await writeFile(
    indexPath,
    `<!doctype html>
<html lang="zh-CN">
  <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>组件示例</title></head>
  <body><main><h1>组件示例</h1><ul>${links}</ul></main></body>
</html>
`,
  )
}
