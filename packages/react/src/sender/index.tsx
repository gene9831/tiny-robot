import { useLayoutEffect, useRef, useState } from 'react'
import { createSenderBinding } from '@opentiny/tiny-robot-core'
import type { SenderEvents, SenderProps as SenderBrowserProps } from '@opentiny/tiny-robot-web'
import { useStoreSnapshot } from '../adapter'
import { SenderTextarea, type SenderTextareaHandle } from './SenderTextarea'

type SenderListeners = {
  [Event in keyof SenderEvents as `on${Capitalize<Event>}`]?: ((...args: SenderEvents[Event]) => void) | undefined
}

export interface SenderProps extends SenderBrowserProps, SenderListeners {}

export function Sender(props: SenderProps) {
  const { onStop, clearable, primaryAction, label, placeholder } = props
  const [controller] = useState(() => createSenderBinding(props, (message) => console.warn(message)))
  const snapshot = useStoreSnapshot(controller)
  const textarea = useRef<SenderTextareaHandle>(null)

  useLayoutEffect(() => {
    controller.update(props)
  }, [controller, props])

  return (
    <div className="tr-sender" data-layout="auto">
      <SenderTextarea
        ref={textarea}
        controller={controller}
        label={label ?? '消息'}
        placeholder={placeholder ?? ''}
        disabled={snapshot.disabled}
      />
      <div data-part="actions">
        {clearable && snapshot.canClear && (
          <button type="button" onClick={() => textarea.current?.clear()}>
            清空
          </button>
        )}
        {primaryAction === 'stop' ? (
          <button
            type="button"
            data-part="stop"
            disabled={snapshot.disabled}
            onClick={() => {
              if (!snapshot.disabled) onStop?.()
            }}
          >
            停止
          </button>
        ) : (
          <button
            type="button"
            data-part="submit"
            disabled={!snapshot.canSubmit}
            onClick={() => textarea.current?.submit()}
          >
            发送
          </button>
        )}
      </div>
    </div>
  )
}
