import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { cpus, release, tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { build, preview, version as vite } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))
const outDir = await mkdtemp(join(tmpdir(), 'sender-store-'))
const senderFiles = ['./pure/Sender.tsx', '../../../react/src/sender/index.tsx']
  .map((file) => fileURLToPath(new URL(file, import.meta.url)))
const variants = ['pure', 'store']
const modes = ['controlled', 'uncontrolled', 'uncontrolled-parent']
const config = { root, configFile: false, logLevel: 'error', build: { outDir } }
const textOfLength = (length) => 'abcdefghijklmnopqrstuvwxyz'.repeat(Math.ceil(length / 26)).slice(0, length)
const keyboard = []
const timed = []
const errors = []
let server
let browser

function instrument() {
  return {
    name: 'track-sender-commits',
    enforce: 'pre',
    transform(source, id) {
      if (!senderFiles.includes(id)) return
      const signature = /^export function Sender\([\s\S]*?\) \{/m
      assert.match(source, signature)
      return "import { useLayoutEffect as measureCommit } from 'react'\n" + source.replace(
        signature,
        '$&\n  window.senderBenchmark.onRender()\n  measureCommit(window.senderBenchmark.onCommit)',
      )
    },
  }
}

function check(result, text) {
  assert.equal(result.value, text)
  assert.deepEqual(result.changes, Array.from(text, (_, index) => text.slice(0, index + 1)))
  return { renders: result.renders, commits: result.commits }
}

function percentile(sorted, fraction) {
  return Number(sorted[Math.ceil(sorted.length * fraction) - 1].toFixed(2))
}

try {
  await build({
    ...config,
    esbuild: { jsx: 'automatic' },
    resolve: { dedupe: ['react', 'react-dom'] },
    plugins: [instrument()],
  })
  server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0 } })
  browser = await chromium.launch()
  for (const surface of ['document', 'shadow']) {
    const page = await browser.newPage()
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('http://127.0.0.1:' + server.httpServer.address().port + (surface === 'shadow' ? '/?shadow' : '/'))
    const mount = (variant, mode) => page.evaluate(([v, m]) => window.senderBenchmark.mount(v, m), [variant, mode])

    const typed = textOfLength(52)
    for (const mode of modes) {
      for (const variant of variants) {
        await mount(variant, mode)
        for (const char of typed) {
          await page.keyboard.type(char)
          await page.evaluate(() => new Promise((done) => requestAnimationFrame(done)))
        }
        const result = await page.evaluate(() => window.senderBenchmark.result())
        assert.equal(result.trustedInputs, typed.length)
        keyboard.push({ surface, mode, variant, ...check(result, typed) })
      }
    }

    const cdp = await page.context().newCDPSession(page)
    await cdp.send('Performance.enable')
    const taskDuration = async () => (await cdp.send('Performance.getMetrics')).metrics
      .find(({ name }) => name === 'TaskDuration').value
    const simulated = textOfLength(400)
    const samples = []
    for (let round = 0; round < 18; round++) {
      for (const mode of modes) {
        const order = round % 2 ? [...variants].reverse() : variants
        for (const variant of order) {
          await mount(variant, mode)
          const start = await taskDuration()
          const result = await page.evaluate((text) => window.senderBenchmark.run(text), simulated)
          const ms = ((await taskDuration()) - start) * 1000
          const counts = check(result, simulated)
          if (round >= 3) samples.push({ mode, variant, ...counts, ms })
        }
      }
    }
    for (const mode of modes) {
      for (const variant of variants) {
        const rows = samples.filter((sample) => sample.mode === mode && sample.variant === variant)
        const sorted = (key) => rows.map((row) => row[key]).sort((a, b) => a - b)
        assert.equal(rows.length, 15)
        timed.push({
          surface, mode, variant, inputs: simulated.length, rounds: rows.length,
          renders: percentile(sorted('renders'), 0.5),
          commits: percentile(sorted('commits'), 0.5),
          medianMs: percentile(sorted('ms'), 0.5),
          p25Ms: percentile(sorted('ms'), 0.25),
          p75Ms: percentile(sorted('ms'), 0.75),
        })
      }
    }
    await page.close()
  }

  const environment = { cpu: cpus()[0].model, kernel: release(), node: process.version, chromium: browser.version(), vite }
  console.log(JSON.stringify({ environment, keyboard, timed }, null, 2))
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  await server?.close()
  await rm(outDir, { recursive: true, force: true })
}
