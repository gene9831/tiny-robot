import { useRef } from 'react'
import { SenderTextarea, type SenderTextareaHandle } from './SenderTextarea'

type NativeSenderFormProps = {
  value: string
  disabled: boolean
  canClear: boolean
  canSubmit: boolean
  clearable: boolean
  primaryAction: 'submit' | 'stop'
  label: string
  placeholder: string
  onEdit(value: string): void
  onClear(): void
  onSubmit(): void
  onStop?(): void
}

export function NativeSenderForm({
  value,
  disabled,
  canClear,
  canSubmit,
  clearable,
  primaryAction,
  label,
  placeholder,
  onEdit,
  onClear,
  onSubmit,
  onStop,
}: NativeSenderFormProps) {
  const editor = useRef<SenderTextareaHandle>(null)

  return (
    <form
      className="tr-sender"
      data-layout="auto"
      onSubmit={(event) => {
        event.preventDefault()
        if (!editor.current?.isComposing()) onSubmit()
      }}
    >
      <SenderTextarea
        ref={editor}
        value={value}
        disabled={disabled}
        label={label}
        placeholder={placeholder}
        onEdit={onEdit}
      />
      <div data-part="actions">
        {clearable && canClear && (
          <button
            type="button"
            onClick={() => {
              editor.current?.resetComposition()
              onClear()
            }}
          >
            清空
          </button>
        )}
        {primaryAction === 'stop' ? (
          <button type="button" data-part="stop" disabled={disabled} onClick={onStop}>
            停止
          </button>
        ) : (
          <button type="submit" data-part="submit" disabled={!canSubmit}>
            发送
          </button>
        )}
      </div>
    </form>
  )
}
