import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createSenderBinding } from '@opentiny/tiny-robot-core'
import type { SenderEvents, SenderProps as SenderBrowserProps, SenderSlotArgs } from '@opentiny/tiny-robot-web'
import { useStoreSnapshot } from '../adapter'
import { SenderTextarea, type SenderTextareaHandle } from './SenderTextarea'

type SenderListeners = {
  [Event in keyof SenderEvents as `on${Capitalize<Event>}`]?: ((...args: SenderEvents[Event]) => void) | undefined
}

type SenderSlotProps = {
  header?: ReactNode
  footer?: ReactNode | ((...args: SenderSlotArgs['footer']) => ReactNode)
}

export interface SenderProps extends SenderBrowserProps, SenderListeners, SenderSlotProps {}

function renderSlot(part: keyof SenderSlotArgs, content: ReactNode) {
  if (content == null || content === '' || typeof content === 'boolean') return null
  return <div data-part={part}>{content}</div>
}

export function Sender(props: SenderProps) {
  const { onStop, clearable, primaryAction, label, placeholder, header, footer } = props
  const [controller] = useState(() => createSenderBinding(props))
  const snapshot = useStoreSnapshot(controller)
  const textarea = useRef<SenderTextareaHandle>(null)

  useLayoutEffect(() => {
    controller.update(props)
  }, [controller, props])

  return (
    <div className="tr-sender" data-layout="auto">
      {renderSlot('header', header)}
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
      {renderSlot('footer', typeof footer === 'function' ? footer({ value: snapshot.value }) : footer)}
    </div>
  )
}
