import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Sender } from '@opentiny/tiny-robot-react'
import type { SenderProps } from '@opentiny/tiny-robot-web'
import type { MountSenderPreview } from './types'

export const mountPreview: MountSenderPreview = (host, initialProps, listeners) => {
  const root = createRoot(host)
  function update(props: SenderProps) {
    root.render(
      <StrictMode>
        <Sender {...props} onValueChange={listeners.valueChange} onSubmit={listeners.submit} onStop={listeners.stop} />
      </StrictMode>,
    )
  }

  flushSync(() => update(initialProps))
  return { update, destroy: () => root.unmount() }
}
