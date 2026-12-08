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

/** Sender 具名插槽及其渲染参数。两个插槽均可省略，空元组表示不传递上下文。 */
export interface SenderSlotArgs {
  header: []
  /** 当前生效的草稿。受控模式下由应用回传，非受控模式下由组件更新。 */
  footer: [context: { readonly value: string }]
}
