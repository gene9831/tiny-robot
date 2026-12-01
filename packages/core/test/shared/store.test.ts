import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createStore } from '../../src/lib/store.js'

test('selector reentry commits state immediately and delivers events in commit order', () => {
  const store = createStore({ count: 0 })
  const delivered: [string, number, number?][] = []

  function commit(count: number) {
    store.publish({ count }, () => delivered.push(['event', count]))
  }

  store.subscribe(() => delivered.push(['snapshot', store.getSnapshot().count]))
  store.subscribe(
    (snapshot) => snapshot.count,
    (count, previousCount) => {
      delivered.push(['selection', count, previousCount])
      if (count === 1) {
        commit(2)
        assert.equal(store.getSnapshot().count, 2)
      }
    },
  )

  commit(1)

  assert.deepEqual(delivered, [
    ['snapshot', 1],
    ['selection', 1, 0],
    ['snapshot', 2],
    ['selection', 2, 1],
    ['event', 1],
    ['event', 2],
  ])
})

test('whole-snapshot listeners receive the latest snapshot when called', () => {
  const store = createStore({ count: 0 })
  const observed: number[] = []

  store.subscribe((snapshot) => {
    if (snapshot.count === 1) {
      store.publish({ count: 2 })
      assert.equal(snapshot.count, 1)
      assert.equal(store.getSnapshot().count, 2)
    }
  })
  store.subscribe((snapshot) => {
    assert.equal(snapshot, store.getSnapshot())
    observed.push(snapshot.count)
  })

  store.publish({ count: 1 })

  assert.deepEqual(observed, [2])
})

test('replacing a key whose value is undefined publishes and notifies once', () => {
  type Snapshot = { a: undefined } | { b: undefined }
  const store = createStore<Snapshot>({ a: undefined })
  const observed: Snapshot[] = []
  store.subscribe((snapshot) => observed.push(snapshot))

  store.publish({ b: undefined })

  const snapshot = store.getSnapshot()
  assert.deepEqual(snapshot, { b: undefined })
  assert.deepEqual(observed, [snapshot])
})
