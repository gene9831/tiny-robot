import type { SenderChange, SenderSubmit } from '@opentiny/tiny-robot-core'

export type SenderPrimaryAction = 'submit' | 'stop'

export interface SenderProps {
  /** 创建时传入字符串即启用受控模式，空字符串也适用。 */
  value?: string | undefined
  /** 非受控草稿的初值，只在创建时读取。 */
  defaultValue?: string
  disabled?: boolean | undefined
  submitDisabled?: boolean | undefined
  /** 控制主按钮的动作。显示停止按钮时，普通 Enter 仍按提交许可处理。 */
  primaryAction?: SenderPrimaryAction
  /** 启用后仅在草稿非空且组件未禁用时显示清空按钮，默认关闭。 */
  clearable?: boolean
  label?: string
  placeholder?: string
}

export interface SenderEvents {
  /** 用户编辑或清空时触发。受控时交付候选值，非受控时交付生效值。 */
  valueChange: [change: SenderChange]
  submit: [submission: SenderSubmit]
  stop: []
}
