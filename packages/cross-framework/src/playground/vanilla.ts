import { mountSender } from '@opentiny/tiny-robot-vanilla'
import type { MountSenderPreview } from './types'

export const mountPreview: MountSenderPreview = (host, props, listeners) => mountSender(host, props, listeners)
