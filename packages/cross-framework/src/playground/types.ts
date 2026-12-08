import type { SenderEvents, SenderProps } from '@opentiny/tiny-robot-web'

export type SenderListeners = { [Event in keyof SenderEvents]: (...args: SenderEvents[Event]) => void }

export interface SenderPreview {
  update(props: SenderProps): void
  destroy(): void
}

export type MountSenderPreview = (
  host: HTMLElement,
  props: SenderProps,
  listeners: SenderListeners,
) => SenderPreview | Promise<SenderPreview>
