import type { ComponentProps } from 'react'
import { createSender, createSenderBinding, type SenderController } from '@opentiny/tiny-robot-core'
import type { SenderEvents, SenderProps } from '@opentiny/tiny-robot-web'
import { Sender } from '@opentiny/tiny-robot-react'

export const core: SenderController = createSender({ value: 'A' })
export const adapter = createSenderBinding({ value: core.getSnapshot().value })
export const props: SenderProps = { value: adapter.getSnapshot().value, clearable: true }
export const reactProps: ComponentProps<typeof Sender> = {
  ...props,
  onValueChange({ value }: SenderEvents['valueChange'][0]) {
    adapter.patch({ value })
  },
}

declare const externalDraft: string | undefined
export const initialWebProps: SenderProps = { value: undefined }
export const optionalReactProps: ComponentProps<typeof Sender> = { value: externalDraft }
