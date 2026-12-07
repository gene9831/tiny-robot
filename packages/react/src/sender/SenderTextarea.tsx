import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react'
import { flushSync } from 'react-dom'
import type { SenderBinding } from '@opentiny/tiny-robot-core'
import { connectSenderEditor, type SenderEditorConnection } from '@opentiny/tiny-robot-web'

export type SenderTextareaHandle = Pick<SenderEditorConnection, 'clear' | 'submit'>

interface SenderTextareaProps {
  controller: SenderBinding
  disabled: boolean
  label: string
  placeholder: string
  ref: Ref<SenderTextareaHandle>
}

export function SenderTextarea({ controller, disabled, label, placeholder, ref }: SenderTextareaProps) {
  const textarea = useRef<HTMLTextAreaElement>(null)
  const editor = useRef<SenderEditorConnection | null>(null)

  useLayoutEffect(() => {
    const element = textarea.current!
    const flushControlledInput = controller.controlled && 'host' in element.getRootNode()
    const connection = connectSenderEditor(element, {
      read: controller.getSnapshot,
      input: (text) => {
        // Shadow DOM needs the accepted React value before the editor's microtask.
        if (flushControlledInput) flushSync(() => controller.input(text))
        else controller.input(text)
      },
      submit: controller.submit,
      clear: controller.clear,
    })
    editor.current = connection
    const unsubscribe = controller.subscribe(({ value }) => value, connection.sync)
    return () => {
      editor.current = null
      unsubscribe()
      connection.destroy()
    }
  }, [controller])

  useImperativeHandle(ref, () => ({
    clear: () => editor.current?.clear(),
    submit: () => editor.current?.submit(),
  }), [])

  return (
    <textarea
      ref={textarea}
      data-part="input"
      rows={1}
      aria-label={label}
      placeholder={placeholder}
      disabled={disabled}
    />
  )
}
