import { createApp, h, shallowRef } from 'vue'
import type { SenderSlotArgs } from '@opentiny/tiny-robot-web'
import { Sender } from '@opentiny/tiny-robot-vue'
import { formatFooterWithCount } from './footer'
import type { MountSenderPreview } from './types'

export const mountPreview: MountSenderPreview = (host, initialOptions, listeners) => {
  const options = shallowRef(initialOptions)
  const app = createApp({
    render() {
      const { props, slots, showCharacterCount } = options.value
      return h(
        Sender,
        {
          ...props,
          onValueChange: listeners.valueChange,
          onSubmit: listeners.submit,
          onStop: listeners.stop,
        },
        {
          ...(slots.header && { header: () => slots.header }),
          ...((slots.footer || showCharacterCount) && {
            footer: ({ value }: SenderSlotArgs['footer'][0]) =>
              showCharacterCount ? formatFooterWithCount(slots.footer, value) : slots.footer,
          }),
        },
      )
    },
  })

  app.mount(host)
  return {
    update(next) {
      options.value = next
    },
    destroy: () => app.unmount(),
  }
}
