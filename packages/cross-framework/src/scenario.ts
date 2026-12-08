import { createSender, type ReadableStore, type SenderChange, type SenderSubmit } from '@opentiny/tiny-robot-core'
import type { SenderPrimaryAction } from '@opentiny/tiny-robot-web'

export type ScenarioEvent =
  ({ type: 'request' | 'change' } & SenderChange) | { type: 'submit'; value: string } | { type: 'stop' }

export interface ScenarioState {
  value: string | undefined
  defaultValue: string
  disabled: boolean
  submitDisabled: boolean
  primaryAction: SenderPrimaryAction
  clearable: boolean
  header: string
  footer: string
  queue: readonly string[]
  currentSubmission: string
  active: boolean
  decision: 'accept' | 'reject' | 'uppercase'
  events: readonly ScenarioEvent[]
}

export function createScenario(search = window.location.search) {
  const params = new URLSearchParams(search)
  const testing = params.has('test')
  const allowQueue = params.has('queue')
  const initial = params.get('initial') ?? ''
  let state: ScenarioState = {
    value: params.get('mode') === 'uncontrolled' ? undefined : initial,
    defaultValue: initial,
    disabled: false,
    submitDisabled: false,
    primaryAction: 'submit',
    clearable: false,
    header: '',
    footer: '',
    queue: [],
    currentSubmission: '',
    active: true,
    decision: (params.get('decision') ?? 'accept') as ScenarioState['decision'],
    events: [],
  }
  let controlled = state.value !== undefined
  const listeners = new Set<(snapshot: ScenarioState) => void>()
  const borrowed = createSender({ value: '外部实例' })
  function subscribe<Selected>(
    ...args:
      | [listener: (snapshot: ScenarioState) => void]
      | [selector: (snapshot: ScenarioState) => Selected, listener: (value: Selected, previousValue: Selected) => void]
  ) {
    let notify: (snapshot: ScenarioState) => void
    if (args.length === 1) {
      notify = args[0]
    } else {
      const [select, listener] = args
      let previous = select(state)
      notify = (snapshot) => {
        const next = select(snapshot)
        if (Object.is(previous, next)) return
        const old = previous
        previous = next
        listener(next, old)
      }
    }
    listeners.add(notify)
    return () => {
      listeners.delete(notify)
    }
  }
  function update(patch: Partial<ScenarioState>) {
    const next = { ...state, ...patch }
    if (!state.active && next.active) controlled = next.value !== undefined
    state = next
    for (const listener of listeners) listener(state)
  }
  function record(event: ScenarioEvent) {
    update({ events: [...state.events, event] })
  }
  function start(value: string, patch: Partial<ScenarioState>) {
    update({ ...patch, primaryAction: 'stop', submitDisabled: !allowQueue, currentSubmission: value })
  }
  const scenario = {
    testing,
    borrowed,
    getSnapshot: () => state,
    subscribe: subscribe satisfies ReadableStore<ScenarioState>['subscribe'],
    update,
    edit(change: SenderChange) {
      record({ type: controlled ? 'request' : 'change', ...change })
      if (controlled && state.decision !== 'reject')
        update({ value: state.decision === 'uppercase' ? change.value.toUpperCase() : change.value })
    },
    submit(submission: SenderSubmit) {
      record({ type: 'submit', ...submission })
      if (testing) {
        if (params.has('clearOnSubmit') && state.value !== undefined) update({ value: '' })
        return
      }
      const draft = state.value === undefined ? {} : { value: '' }
      if (state.primaryAction === 'stop') {
        if (allowQueue) update({ ...draft, queue: [...state.queue, submission.value] })
      } else if (state.queue.length === 0) {
        start(submission.value, draft)
      }
    },
    stop() {
      record({ type: 'stop' })
      if (!testing) update({ primaryAction: 'submit', submitDisabled: state.queue.length > 0 })
    },
    resumeQueue() {
      const [next, ...rest] = state.queue
      if (next !== undefined && state.primaryAction === 'submit') start(next, { queue: rest })
    },
    unmount() {
      update({ active: false })
    },
    mount() {
      update({ active: true })
    },
    updateBorrowed(value: string) {
      borrowed.patch({ value })
    },
  }
  return scenario
}

export type Scenario = ReturnType<typeof createScenario>

declare global {
  interface Window {
    fixture: Scenario
  }
}
