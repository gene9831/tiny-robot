import { useState } from 'react'
import { NativeSenderForm } from './NativeSenderForm'

export type SenderProps = {
  value?: string
  defaultValue?: string
  onChange?(value: string): void
  onSubmit(value: string): void
  onStop?(): void
  clearable?: boolean
  disabled?: boolean
  submitDisabled?: boolean
  primaryAction?: 'submit' | 'stop'
  label?: string
  placeholder?: string
}

export function Sender({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  onStop,
  clearable = false,
  disabled = false,
  submitDisabled = false,
  primaryAction = 'submit',
  label = '消息',
  placeholder = '',
}: SenderProps) {
  const [controlled] = useState(value !== undefined)
  const [localDraft, setLocalDraft] = useState(defaultValue)
  const { draft, editDraft } = controlled
    ? { draft: value ?? '', editDraft: onChange }
    : { draft: localDraft, editDraft: editLocalDraft }

  const canClear = !disabled && draft.length > 0
  const canSubmit = !disabled && !submitDisabled

  function editLocalDraft(nextDraft: string) {
    setLocalDraft(nextDraft)
    onChange?.(nextDraft)
  }

  function updateDraft(nextDraft: string) {
    if (disabled || nextDraft === draft) return
    editDraft?.(nextDraft)
  }

  function submit() {
    if (canSubmit) onSubmit(draft)
  }

  return (
    <NativeSenderForm
      value={draft}
      disabled={disabled}
      canClear={canClear}
      canSubmit={canSubmit}
      clearable={clearable}
      primaryAction={primaryAction}
      label={label}
      placeholder={placeholder}
      onEdit={updateDraft}
      onClear={() => updateDraft('')}
      onSubmit={submit}
      onStop={onStop}
    />
  )
}
