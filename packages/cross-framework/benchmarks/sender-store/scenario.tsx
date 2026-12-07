import { useState } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Sender as StoreSender } from '../../../react/src/sender'
import { Sender as PureSender } from './pure/Sender'
import styles from '@opentiny/tiny-robot-web/styles.css?inline'

type Variant = 'pure' | 'store'
type Mode = 'controlled' | 'uncontrolled' | 'uncontrolled-parent'

const app = document.querySelector('#app')!
const surface = location.search === '?shadow' ? app.attachShadow({ mode: 'open' }) : app
const style = document.createElement('style')
style.textContent = styles
surface.append(style)
const host = document.createElement('main')
host.style.width = '420px'
surface.append(host)
const root = createRoot(host)
const writeValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
const editor = () => host.querySelector('textarea')!
let generation = 0
let renders = 0
let commits = 0
let changes: string[] = []
let trustedInputs = 0

function App({ variant, mode }: { variant: Variant; mode: Mode }) {
  const [draft, setDraft] = useState('')
  const [, record] = useState(0)
  const props = { value: mode === 'controlled' ? draft : undefined, clearable: true }

  function change(next: string) {
    changes.push(next)
    if (mode === 'controlled') setDraft(next)
    if (mode === 'uncontrolled-parent') record((count) => count + 1)
  }

  return variant === 'pure'
    ? <PureSender {...props} onChange={change} onSubmit={() => {}} />
    : <StoreSender {...props} onValueChange={({ value }) => change(value)} />
}

Object.assign(window, {
  senderBenchmark: {
    onRender() { renders++ },
    onCommit() { commits++ },
    async mount(variant: Variant, mode: Mode) {
      flushSync(() => root.render(<App key={++generation} variant={variant} mode={mode} />))
      editor().focus()
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
      renders = commits = trustedInputs = 0
      changes = []
      editor().addEventListener('input', (event) => {
        if (event.isTrusted) trustedInputs++
      })
    },
    result() {
      return { value: editor().value, changes, renders, commits, trustedInputs }
    },
    async run(text: string) {
      const element = editor()
      let length = 0
      await new Promise<void>((resolve) => {
        const { port1, port2 } = new MessageChannel()
        port1.onmessage = () => {
          if (length === text.length) {
            port1.close()
            port2.close()
            resolve()
            return
          }
          length++
          writeValue.call(element, text.slice(0, length))
          element.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }))
          port2.postMessage(0)
        }
        port2.postMessage(0)
      })
      return this.result()
    },
  },
})
