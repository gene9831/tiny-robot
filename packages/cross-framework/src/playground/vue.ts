import { createApp, h, shallowRef } from 'vue'
import { Sender } from '@opentiny/tiny-robot-vue'
import type { MountSenderPreview } from './types'

export const mountPreview: MountSenderPreview = (host, initialProps, listeners) => {
  const props = shallowRef(initialProps)
  const app = createApp({
    render: () => h(Sender, {
      ...props.value,
      onValueChange: listeners.valueChange,
      onSubmit: listeners.submit,
      onStop: listeners.stop,
    }),
  })

  app.mount(host)
  return {
    update(next) {
      props.value = next
    },
    destroy: () => app.unmount(),
  }
}
