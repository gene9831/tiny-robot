import { useCallback, useSyncExternalStore } from 'react'
import type { ReadableStore } from '@opentiny/tiny-robot-core'

/** Subscribe to a borrowed store without taking ownership of its lifetime. */
export function useStoreSnapshot<Snapshot>(store: ReadableStore<Snapshot>): Snapshot {
  const subscribe = useCallback((notify: () => void) => store.subscribe(notify), [store])
  const getSnapshot = useCallback(() => store.getSnapshot(), [store])
  return useSyncExternalStore(subscribe, getSnapshot)
}
