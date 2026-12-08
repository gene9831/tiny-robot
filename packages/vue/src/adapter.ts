import type { ReadableStore } from '@opentiny/tiny-robot-core'
import { onScopeDispose, shallowRef, type ShallowRef } from 'vue'

/** Subscribe within a Vue scope without taking ownership of the store. */
export function useStoreSnapshot<Snapshot>(store: ReadableStore<Snapshot>): Readonly<ShallowRef<Snapshot>> {
  const snapshot = shallowRef(store.getSnapshot()) as ShallowRef<Snapshot>
  const read = () => {
    snapshot.value = store.getSnapshot()
  }
  const unsubscribe = store.subscribe(read)
  read()
  onScopeDispose(unsubscribe)
  return snapshot
}
