import {
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type CompositionEvent,
  type KeyboardEvent,
  type Ref,
} from 'react'

export type SenderTextareaHandle = {
  isComposing(): boolean
  resetComposition(): void
}

type SenderTextareaProps = {
  value: string
  disabled: boolean
  label: string
  placeholder: string
  onEdit(value: string): void
  ref?: Ref<SenderTextareaHandle>
}

type Composition = { start: string; final?: string }

function hasActiveComposition(composition: Composition | null) {
  return composition !== null && composition.final === undefined
}

export function SenderTextarea({ value, disabled, label, placeholder, onEdit, ref }: SenderTextareaProps) {
  const [composingDraft, setComposingDraft] = useState<string | null>(null)
  const visibleDraft = composingDraft ?? value
  const composition = useRef<Composition | null>(null)

  useImperativeHandle(ref, () => ({
    isComposing: () => hasActiveComposition(composition.current),
    resetComposition: () => {
      composition.current = null
      setComposingDraft(null)
    },
  }), [])

  function onChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const nextDraft = event.currentTarget.value
    const active = composition.current
    if (hasActiveComposition(active)) {
      setComposingDraft(nextDraft)
      return
    }
    composition.current = null
    if (active?.final !== nextDraft) onEdit(nextDraft)
  }

  function onCompositionStart(event: CompositionEvent<HTMLTextAreaElement>) {
    const start = event.currentTarget.value
    composition.current = { start }
    setComposingDraft(start)
  }

  function onCompositionEnd(event: CompositionEvent<HTMLTextAreaElement>) {
    const active = composition.current
    if (!active || active.final !== undefined) return

    const final = event.currentTarget.value
    active.final = final
    setComposingDraft(null)
    if (final !== active.start) onEdit(final)
    queueMicrotask(() => {
      if (composition.current === active) composition.current = null
    })
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const modified = event.shiftKey || event.altKey || event.ctrlKey || event.metaKey
    if (
      event.defaultPrevented ||
      event.key !== 'Enter' ||
      modified ||
      hasActiveComposition(composition.current) ||
      event.nativeEvent.isComposing ||
      event.keyCode === 229
    ) {
      return
    }

    event.preventDefault()
    if (!event.repeat) event.currentTarget.form?.requestSubmit()
  }

  return (
    <textarea
      data-part="input"
      data-sender-newline={visibleDraft.includes('\n') ? '' : undefined}
      rows={1}
      aria-label={label}
      placeholder={placeholder}
      disabled={disabled}
      value={visibleDraft}
      onChange={onChange}
      onCompositionStart={onCompositionStart}
      onCompositionEnd={onCompositionEnd}
      onKeyDown={onKeyDown}
    />
  )
}
