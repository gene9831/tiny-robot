import type { ReadableStore } from './types'

const callbackCauses = new WeakMap<object, readonly unknown[]>()

/** Merge controller wrappers while preserving application-thrown values as causes. */
export function createCallbackError(errors: readonly unknown[]): AggregateError {
  const causes = errors.flatMap((error) => {
    if (error !== null && typeof error === 'object') return callbackCauses.get(error) ?? [error]
    return [error]
  })
  const aggregate = new AggregateError(causes, 'Controller callback failed')
  callbackCauses.set(aggregate, causes)
  return aggregate
}

function shallowEqual<Snapshot extends object>(left: Snapshot, right: Snapshot): boolean {
  const keys = Object.keys(left) as (keyof Snapshot)[]
  return (
    keys.length === Object.keys(right).length &&
    keys.every((key) => Object.hasOwn(right, key) && Object.is(left[key], right[key]))
  )
}

/** Internal publication mechanism. Only component commands may write state. */
export function createStore<Snapshot extends object>(initial: Snapshot) {
  let snapshot = Object.freeze(initial) as Snapshot
  const listeners = new Set<{ notify: (snapshot: Snapshot) => void; version: number }>()
  let version = 0
  let destroyed = false
  let publishing = false
  let pending = false
  const eventBatches: Array<Array<(() => void) | undefined>> = []

  function assertActive() {
    if (destroyed) throw new Error('Controller has been destroyed')
  }

  function addSubscription(notify: (snapshot: Snapshot) => void): () => void {
    // Registrations, including repeated use of the same callback, are independent.
    const registration = { notify, version }
    listeners.add(registration)
    return () => {
      listeners.delete(registration)
    }
  }

  function subscribe<Selected>(
    ...args: [listener: (snapshot: Snapshot) => void] | [
      selector: (snapshot: Snapshot) => Selected,
      listener: (value: Selected, previousValue: Selected) => void,
    ]
  ): () => void {
    assertActive()
    if (args.length === 1) return addSubscription(args[0])

    const [selector, listener] = args
    let selectedValue = selector(snapshot)
    return addSubscription((currentSnapshot) => {
      const value = selector(currentSnapshot)
      if (Object.is(value, selectedValue)) return
      const previousValue = selectedValue
      selectedValue = value
      listener(value, previousValue)
    })
  }

  const readable: ReadableStore<Snapshot> = {
    getSnapshot: () => snapshot,
    subscribe,
  }

  function notifySubscribers(errors: unknown[]) {
    pending = false
    for (const listener of [...listeners]) {
      if (destroyed) break
      if (!listeners.has(listener) || listener.version === version) continue
      // New subscribers start at the current version and skip earlier commits.
      listener.version = version
      try {
        listener.notify(snapshot)
      } catch (error) {
        errors.push(error)
      }
    }
  }

  function publish(next: Snapshot, ...onCommit: Array<(() => void) | undefined>) {
    assertActive()
    if (!shallowEqual(snapshot, next)) {
      snapshot = Object.freeze(next) as Snapshot
      version += 1
      pending = true
    }
    if (onCommit.length) eventBatches.push(onCommit)
    if (publishing) return

    const errors: unknown[] = []
    let nextBatch = 0
    publishing = true
    try {
      while (!destroyed && (pending || nextBatch < eventBatches.length)) {
        if (pending) {
          notifySubscribers(errors)
          continue
        }

        const callbacks = eventBatches[nextBatch]
        nextBatch += 1
        for (const callback of callbacks) {
          if (destroyed) break
          if (!callback) continue
          try {
            callback()
          } catch (error) {
            errors.push(error)
          }
        }
      }
    } finally {
      eventBatches.length = 0
      publishing = false
    }
    if (errors.length) throw createCallbackError(errors)
  }

  function destroy() {
    destroyed = true
    pending = false
    listeners.clear()
  }

  return { ...readable, publish, assertActive, destroy }
}
