import { useLayoutEffect, useRef, useState } from 'react'
import { Sender } from '@opentiny/tiny-robot-react'

function pressEnter(element: HTMLTextAreaElement) {
  element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true }))
}

export function SenderCommandFixture({ sequence }: { sequence: 'layout' | 'reentrant' | 'controlled' }) {
  const host = useRef<HTMLDivElement>(null)
  const observed = useRef('旧草稿')
  const [started, setStarted] = useState(false)
  const [result, setResult] = useState<{ draft: string; observed: string }>()

  useLayoutEffect(() => {
    if (!started) return
    const editor = host.current!.querySelector('textarea')!
    editor.value = '新草稿'
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }))
    if (sequence === 'layout') pressEnter(editor)
  }, [sequence, started])

  return (
    <div ref={host}>
      <Sender
        value={sequence === 'controlled' ? '旧草稿' : undefined}
        defaultValue="旧草稿"
        onValueChange={({ value }) => {
          if (sequence !== 'layout') pressEnter(host.current!.querySelector('textarea')!)
          observed.current = value
        }}
        onSubmit={({ value }) => setResult({ draft: value, observed: observed.current })}
      />
      {sequence !== 'controlled' && <button type="button" onClick={() => setStarted(true)}>执行原生命令</button>}
      <output aria-label="提交结果">{JSON.stringify(result)}</output>
    </div>
  )
}
