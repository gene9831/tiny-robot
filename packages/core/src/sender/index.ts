import { convertBooleanInput, convertStringInput, validateCallbackInput } from '../lib/input'
import { createStore } from '../lib/store'
import type { Controller, Transition, ValueChange } from '../lib/types'

export type SenderChangeReason = 'input' | 'clear'
export type SenderChange = ValueChange<string, { reason: SenderChangeReason }>

export interface SenderSubmit {
  readonly value: string
}

export interface SenderState {
  readonly value: string
  readonly disabled?: boolean | undefined
  readonly submitDisabled?: boolean | undefined
}

export type SenderSnapshotInputs = SenderState

export interface SenderInputs extends Omit<SenderState, 'value'> {
  readonly value?: string | undefined
  onValueChange?: ((change: SenderChange) => void) | undefined
  onSubmit?: ((submission: SenderSubmit) => void) | undefined
}

export type SenderOptions = SenderInputs

export interface SenderSnapshot {
  readonly value: string
  readonly disabled: boolean
  readonly submitDisabled: boolean
  readonly canClear: boolean
  readonly canSubmit: boolean
}

export interface SenderController extends Controller<SenderSnapshot, SenderInputs> {
  input(text: string): void
  clear(): void
  /** 允许提交时交付草稿原文，草稿保留原值。 */
  submit(): void
}

export type SenderAction =
  | { readonly type: 'input'; readonly text: string }
  | { readonly type: 'clear' | 'submit' }

export type SenderEvent =
  | { readonly type: 'submit'; readonly payload: SenderSubmit }
  | { readonly type: 'valueChange'; readonly payload: SenderChange }

const defaultValue = ''
const booleanOptions = { defaultValue: false }

function convertFlag(input: unknown) {
  return convertBooleanInput(input, booleanOptions)
}

const inputNormalizers = {
  value: (input: unknown) => convertStringInput(input, { defaultValue }),
  disabled: convertFlag,
  submitDisabled: convertFlag,
  onSubmit: validateCallbackInput,
  onValueChange: validateCallbackInput,
} satisfies {
  [Field in keyof SenderInputs]-?: (input: SenderInputs[Field]) => { value: SenderInputs[Field] } | undefined
}
const inputFields = Object.keys(inputNormalizers) as (keyof SenderInputs)[]

function normalizeInputs(inputs: SenderInputs, mode: 'create' | 'patch'): SenderInputs | undefined {
  const entries: Array<[keyof SenderInputs, unknown]> = []
  for (const field of inputFields) {
    if (mode === 'patch' && !Object.hasOwn(inputs, field)) continue
    const result = inputNormalizers[field](inputs[field])
    if (!result) return undefined
    entries.push([field, result.value])
  }
  return Object.fromEntries(entries)
}

/** 根据有效输入纯计算快照，可在框架渲染阶段调用。 */
export function deriveSnapshot(state: SenderState): SenderSnapshot {
  const { value, disabled = false, submitDisabled = false } = state
  return Object.freeze({
    value,
    disabled,
    submitDisabled,
    canClear: !disabled && value.length > 0,
    canSubmit: !disabled && !submitDisabled,
  })
}

/** 纯计算交互的下一状态和事件，由调用方决定何时应用结果。 */
export const transition: Transition<SenderState, SenderAction, SenderEvent> = (state, action) => {
  const events: SenderEvent[] = []
  if (state.disabled) return { nextState: state, events }

  const previousValue = state.value
  if (action.type === 'submit') {
    if (!state.submitDisabled) events.push({ type: 'submit', payload: Object.freeze({ value: previousValue }) })
    return { nextState: state, events }
  }

  if (action.type !== 'input' && action.type !== 'clear') return { nextState: state, events }

  const value = action.type === 'input' ? inputNormalizers.value(action.text)?.value : defaultValue
  if (value === undefined || value === previousValue) return { nextState: state, events }

  events.push({
    type: 'valueChange',
    payload: Object.freeze({ value, previousValue, context: Object.freeze({ reason: action.type }) }),
  })
  return { nextState: { ...state, value }, events }
}

export function createSender(options: SenderOptions = {}): SenderController {
  const inputs = normalizeInputs(options, 'create')
  if (!inputs) throw new TypeError('Invalid Sender options')

  const { value = defaultValue, disabled, submitDisabled } = inputs
  let state: SenderState = { value, disabled, submitDisabled }
  let { onSubmit, onValueChange } = inputs
  const store = createStore(deriveSnapshot(state))

  function execute(action: SenderAction) {
    store.assertActive()
    const { nextState, events } = transition(state, action)
    if (nextState === state && events.length === 0) return

    const submitCallback = onSubmit
    const changeCallback = onValueChange
    const callbacks = events.map((event) => {
      if (event.type === 'submit') {
        return submitCallback ? () => submitCallback(event.payload) : undefined
      }
      return changeCallback ? () => changeCallback(event.payload) : undefined
    })
    const snapshot = nextState === state ? store.getSnapshot() : deriveSnapshot(nextState)
    state = nextState
    store.publish(snapshot, ...callbacks)
  }

  function patch(changes: Partial<SenderInputs>) {
    store.assertActive()
    const inputs = normalizeInputs(changes, 'patch')
    if (!inputs) return false
    store.assertActive()

    const nextState: SenderState = {
      value: inputs.value ?? state.value,
      disabled: inputs.disabled ?? state.disabled,
      submitDisabled: inputs.submitDisabled ?? state.submitDisabled,
    }
    const snapshot = deriveSnapshot(nextState)
    state = nextState
    if (Object.hasOwn(inputs, 'onSubmit')) onSubmit = inputs.onSubmit
    if (Object.hasOwn(inputs, 'onValueChange')) onValueChange = inputs.onValueChange
    store.publish(snapshot)
    return true
  }

  return {
    getSnapshot: store.getSnapshot,
    subscribe: store.subscribe,
    destroy: store.destroy,
    patch,
    input: (text) => execute({ type: 'input', text }),
    clear: () => execute({ type: 'clear' }),
    submit: () => execute({ type: 'submit' }),
  }
}
