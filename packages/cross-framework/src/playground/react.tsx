import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Sender } from '@opentiny/tiny-robot-react'
import { formatFooterWithCount } from './footer'
import type { MountSenderPreview, SenderPreviewOptions } from './types'

export const mountPreview: MountSenderPreview = (host, initialOptions, listeners) => {
  const root = createRoot(host)
  function update({ props, slots, showCharacterCount }: SenderPreviewOptions) {
    root.render(
      <StrictMode>
        <Sender
          {...props}
          header={slots.header}
          footer={showCharacterCount ? ({ value }) => formatFooterWithCount(slots.footer, value) : slots.footer}
          onValueChange={listeners.valueChange}
          onSubmit={listeners.submit}
          onStop={listeners.stop}
        />
      </StrictMode>,
    )
  }

  flushSync(() => update(initialOptions))
  return { update, destroy: () => root.unmount() }
}
