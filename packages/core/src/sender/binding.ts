import { createCallbackError } from '../lib/store'
import {
  createSender,
  transition,
  type SenderAction,
  type SenderController,
  type SenderInputs,
  type SenderSnapshot,
} from './index'

export interface SenderBindingOptions extends SenderInputs {
  defaultValue?: string | undefined
}

export interface SenderBindingConfig {
  /** 控制模式冲突诊断回调。省略时使用可调用的 `console.warn`。 */
  warn?: ((message: string) => void) | undefined
}

export interface SenderBinding extends SenderController {
  readonly controlled: boolean
  /**
   * 同步完整的组件输入。省略的可选项恢复缺省值。
   * @returns 接受输入时返回 `true`，即使值没有变化。校验拒绝时返回 `false`，整批输入保持原值。
   */
  update(options: SenderInputs): boolean
}

const inputFields = ['value', 'disabled', 'submitDisabled', 'onValueChange', 'onSubmit'] as const

function readInputs(source: SenderInputs, mode: 'full' | 'patch'): SenderInputs {
  const inputs: Array<[keyof SenderInputs, unknown]> = []
  for (const field of inputFields) {
    if (mode === 'full' || Object.hasOwn(source, field)) inputs.push([field, source[field]])
  }
  return Object.fromEntries(inputs)
}

function isPrimitive(value: unknown) {
  return value === null || (typeof value !== 'object' && typeof value !== 'function')
}

function validInputs(patch: SenderInputs) {
  return (
    isPrimitive(patch.value) &&
    isPrimitive(patch.disabled) &&
    isPrimitive(patch.submitDisabled) &&
    (patch.onValueChange === undefined || typeof patch.onValueChange === 'function') &&
    (patch.onSubmit === undefined || typeof patch.onSubmit === 'function')
  )
}

function readState(patch: SenderInputs, current: SenderSnapshot) {
  return {
    value: patch.value === undefined ? current.value : String(patch.value),
    disabled: Object.hasOwn(patch, 'disabled') ? Boolean(patch.disabled) : current.disabled,
    submitDisabled: Object.hasOwn(patch, 'submitDisabled') ? Boolean(patch.submitDisabled) : current.submitDisabled,
  }
}

function warnInConsole(message: string) {
  const { console } = globalThis as { console?: { warn?: (message: string) => void } }
  if (typeof console?.warn === 'function') console.warn(message)
}

/**
 * 绑定组件输入与 Sender Store。实例创建时确定值模式。
 *
 * 受控模式下，编辑和清空通过 `onValueChange` 交付候选值，调用方用
 * `update()` 或 `patch()` 回传有效值。非受控模式下，编辑和清空直接更新草稿。
 * 两种模式下，提交都读取当前有效草稿。
 *
 * @param options 初始值、交互选项与回调。受控模式传入 `value`，非受控模式可用 `defaultValue` 初始化。
 * @param config 绑定配置。可通过 `warn` 自定义控制模式冲突的告警。
 * @returns 提供快照、订阅、输入同步和交互命令的绑定，由创建者调用 `destroy()` 释放。
 */
export function createSenderBinding(
  options: SenderBindingOptions = {},
  { warn = warnInConsole }: SenderBindingConfig = {},
): SenderBinding {
  const initial = readInputs(options, 'full')
  const controlled = initial.value !== undefined
  const core = createSender({ ...initial, value: controlled ? initial.value : options.defaultValue })
  let { onValueChange, onSubmit } = initial
  let disposed = false
  let warned = false

  function conflicts(patch: SenderInputs) {
    return Object.hasOwn(patch, 'value') && controlled !== (patch.value !== undefined)
  }

  function assertActive() {
    if (disposed) throw new Error('Sender binding has been destroyed')
  }

  function applyInputs(source: SenderInputs, mode: 'full' | 'patch') {
    assertActive()
    const patch = readInputs(source, mode)
    if (conflicts(patch)) {
      if (!warned) warn('Sender cannot switch control mode. Keep value consistent or create a new Sender.')
      warned = true
      return false
    }
    if (!validInputs(patch)) return false
    warned = false

    const current = core.getSnapshot()
    const { value, disabled, submitDisabled } = readState(patch, current)
    const changeHandlerChanged = Object.hasOwn(patch, 'onValueChange') && patch.onValueChange !== onValueChange
    const submitHandlerChanged = Object.hasOwn(patch, 'onSubmit') && patch.onSubmit !== onSubmit
    const inputs: SenderInputs = {
      ...(value !== current.value && { value }),
      ...(disabled !== current.disabled && { disabled }),
      ...(submitDisabled !== current.submitDisabled && { submitDisabled }),
      ...(changeHandlerChanged && { onValueChange: patch.onValueChange }),
      ...(submitHandlerChanged && { onSubmit: patch.onSubmit }),
    }
    if (changeHandlerChanged) onValueChange = patch.onValueChange
    if (submitHandlerChanged) onSubmit = patch.onSubmit
    return Object.keys(inputs).length === 0 || core.patch(inputs)
  }

  function request(action: SenderAction) {
    assertActive()
    const { events } = transition(core.getSnapshot(), action)
    const [event] = events
    if (event?.type !== 'valueChange') return

    try {
      onValueChange?.(event.payload)
    } catch (error) {
      throw createCallbackError([error])
    }
  }

  return {
    get controlled() {
      return controlled
    },
    getSnapshot: core.getSnapshot,
    subscribe: core.subscribe,
    update(options: SenderInputs) {
      return applyInputs(options, 'full')
    },
    patch(inputs: Partial<SenderInputs>) {
      return applyInputs(inputs, 'patch')
    },
    input: controlled ? (text: string) => request({ type: 'input', text }) : core.input,
    clear: controlled ? () => request({ type: 'clear' }) : core.clear,
    submit: core.submit,
    destroy() {
      disposed = true
      core.destroy()
    },
  }
}
