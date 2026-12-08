import { DestroyRef, inject, signal, type Signal } from '@angular/core'
import type { ReadableStore } from '@opentiny/tiny-robot-core'

/** Read a borrowed store for this consumer's lifetime without taking ownership. */
export function signalFromStore<Snapshot>(
  store: ReadableStore<Snapshot>,
  destroyRef: DestroyRef = inject(DestroyRef),
): Signal<Snapshot> {
  const snapshot = signal(store.getSnapshot())
  let disposed = false
  const read = () => {
    if (!disposed) snapshot.set(store.getSnapshot())
  }
  const unsubscribe = store.subscribe(read)
  read()
  destroyRef.onDestroy(() => {
    disposed = true
    unsubscribe()
  })
  return snapshot.asReadonly()
}
