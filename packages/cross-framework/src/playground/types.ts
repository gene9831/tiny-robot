import type { SenderEvents, SenderProps, SenderSlotArgs } from '@opentiny/tiny-robot-web'

export type SenderListeners = { [Event in keyof SenderEvents]: (...args: SenderEvents[Event]) => void }

export interface SenderPreviewOptions {
  props: SenderProps
  slots: Record<keyof SenderSlotArgs, string>
  showCharacterCount: boolean
}

export interface SenderPreview {
  update(options: SenderPreviewOptions): void
  destroy(): void
}

export type MountSenderPreview = (
  host: HTMLElement,
  options: SenderPreviewOptions,
  listeners: SenderListeners,
) => SenderPreview | Promise<SenderPreview>
