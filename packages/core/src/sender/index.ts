import { convertBooleanInput, convertStringInput, validateCallbackInput } from '../lib/input.js'
import { createStore } from '../lib/store.js'
import type { Controller, Transition, ValueChange } from '../lib/types.js'

export type SenderChangeReason = 'input' | 'clear' | 'submit'
export type SenderChange = ValueChange<string, { reason: SenderChangeReason }>

export interface SenderSubmit {
  readonly value: string
}

export interface SenderInputs extends Omit<SenderSnapshotInputs, 'value'> {
  readonly value?: string | undefined
  onValueChange?: ((change: SenderChange) => void) | undefined
  onSubmit?: ((submission: SenderSubmit) => void) | undefined
}

export type SenderOptions = SenderInputs

export interface SenderSnapshot {
  readonly value: string
  readonly disabled: boolean
  readonly submitDisabled: boolean
  readonly hasContent: boolean
  readonly canClear: boolean
  readonly canSubmit: boolean
}

export interface SenderSnapshotInputs {
  readonly value: string
  readonly disabled?: boolean | undefined
  readonly submitDisabled?: boolean | undefined
  readonly allowEmptyTextSubmit?: boolean | undefined
}

type SenderAction =
  | { readonly type: 'input'; readonly text: string }
  | { readonly type: 'clear' | 'submit' }
  | { readonly type: 'sync'; readonly patch: Pick<SenderInputs, keyof SenderSnapshotInputs> }

type SenderEvent =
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
  allowEmptyTextSubmit: convertFlag,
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

function canSubmitText(state: SenderSnapshotInputs, hasContent: boolean): boolean {
  return !state.disabled && !state.submitDisabled && (hasContent || state.allowEmptyTextSubmit === true)
}

export function resolveSenderSnapshot(state: SenderSnapshotInputs): SenderSnapshot {
  const { value, disabled = false, submitDisabled = false } = state
  const hasContent = value.trim().length > 0
  return Object.freeze({
    value,
    disabled,
    submitDisabled,
    hasContent,
    canClear: !disabled && value.length > 0,
    canSubmit: canSubmitText(state, hasContent),
  })
}

const transition: Transition<SenderSnapshotInputs, SenderAction, SenderEvent> = (state, action) => {
  if (action.type === 'sync') {
    const { patch } = action
    return {
      nextState: {
        value: patch.value ?? state.value,
        disabled: patch.disabled ?? state.disabled,
        submitDisabled: patch.submitDisabled ?? state.submitDisabled,
        allowEmptyTextSubmit: patch.allowEmptyTextSubmit ?? state.allowEmptyTextSubmit,
      },
      events: [],
    }
  }

  const events: SenderEvent[] = []
  if (state.disabled) return { nextState: state, events }

  const previousValue = state.value
  if (action.type === 'submit') {
    if (!canSubmitText(state, previousValue.trim().length > 0)) return { nextState: state, events }
    events.push({ type: 'submit', payload: Object.freeze({ value: previousValue }) })
  }

  const value = action.type === 'input' ? action.text : ''
  if (value === previousValue) return { nextState: state, events }

  events.push({
    type: 'valueChange',
    payload: Object.freeze({ value, previousValue, context: Object.freeze({ reason: action.type }) }),
  })
  return { nextState: { ...state, value }, events }
}

export interface SenderController extends Controller<SenderSnapshot, SenderInputs> {
  input(text: string): void
  clear(): void
  submit(): void
}

export function createSender(options: SenderOptions = {}): SenderController {
  const inputs = normalizeInputs(options, 'create')
  if (!inputs) throw new TypeError('Invalid Sender options')

  const { value = defaultValue, disabled, submitDisabled, allowEmptyTextSubmit } = inputs
  let state: SenderSnapshotInputs = { value, disabled, submitDisabled, allowEmptyTextSubmit }
  let { onSubmit, onValueChange } = inputs
  const store = createStore(resolveSenderSnapshot(state))

  function execute(action: Exclude<SenderAction, { type: 'sync' }>) {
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
    const snapshot = resolveSenderSnapshot(nextState)
    state = nextState
    store.publish(snapshot, ...callbacks)
  }

  function updateInputs(patch: Partial<SenderInputs>) {
    store.assertActive()
    const inputs = normalizeInputs(patch, 'patch')
    if (!inputs) return
    store.assertActive()

    const { nextState } = transition(state, { type: 'sync', patch: inputs })
    const snapshot = resolveSenderSnapshot(nextState)
    state = nextState
    if (Object.hasOwn(inputs, 'onSubmit')) onSubmit = inputs.onSubmit
    if (Object.hasOwn(inputs, 'onValueChange')) onValueChange = inputs.onValueChange
    store.publish(snapshot)
  }

  return {
    getSnapshot: store.getSnapshot,
    subscribe: store.subscribe,
    destroy: store.destroy,
    updateInputs,
    input: (text) => execute({ type: 'input', text }),
    clear: () => execute({ type: 'clear' }),
    submit: () => execute({ type: 'submit' }),
  }
}
