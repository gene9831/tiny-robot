import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender } from '../../src/sender/index.js'
import type { SenderChange, SenderSnapshot } from '../../src/sender/index.js'

test('synchronizing effective text notifies the store without a value event', () => {
  const values: string[] = []
  const sender = createSender({ onValueChange: () => assert.fail() })
  sender.subscribe(() => values.push(sender.getSnapshot().value))
  sender.updateInputs({ value: 'accepted' })
  assert.deepEqual(values, ['accepted'])
})

test('duplicate callback subscriptions have independent and idempotent cancellation', () => {
  const values: string[] = []
  const sender = createSender()
  const listener = () => values.push(sender.getSnapshot().value)
  const cancelFirst = sender.subscribe(listener)
  const cancelSecond = sender.subscribe(listener)

  sender.input('first')
  cancelFirst()
  cancelFirst()
  sender.input('second')
  cancelSecond()
  sender.input('third')

  assert.deepEqual(values, ['first', 'first', 'second'])
})

test('notification respects cancellation and does not replay to newly added subscribers', () => {
  const values: [string, string][] = []
  const sender = createSender()
  let cancelSecond: () => void
  sender.subscribe(() => {
    const { value } = sender.getSnapshot()
    values.push(['first', value])
    if (value === 'first edit') {
      cancelSecond()
      sender.subscribe(() => values.push(['new', sender.getSnapshot().value]))
    }
  })
  cancelSecond = sender.subscribe(() => values.push(['second', sender.getSnapshot().value]))

  sender.input('first edit')
  sender.input('next edit')

  assert.deepEqual(values, [
    ['first', 'first edit'],
    ['first', 'next edit'],
    ['new', 'next edit'],
  ])
})

test('subscriber reentry publishes the latest complete snapshot to other consumers', () => {
  const snapshots: SenderSnapshot[] = []
  const sender = createSender()
  sender.subscribe(() => {
    const { value, submitDisabled } = sender.getSnapshot()
    if (value && !submitDisabled) sender.updateInputs({ submitDisabled: true })
  })
  sender.subscribe(() => snapshots.push(sender.getSnapshot()))

  sender.input('draft')

  const latest = {
    value: 'draft',
    disabled: false,
    submitDisabled: true,
    hasContent: true,
    canClear: true,
    canSubmit: false,
  }
  assert.deepEqual(sender.getSnapshot(), latest)
  assert.deepEqual(snapshots.at(-1), latest)
  assert.ok(snapshots.every((snapshot) => snapshot.value === 'draft' && snapshot.submitDisabled))
})

test('subscribing after a reentrant commit waits for a subsequent change', () => {
  const snapshots: SenderSnapshot[] = []
  const sender = createSender()
  const cancel = sender.subscribe(() => {
    cancel()
    sender.updateInputs({ submitDisabled: true })
    sender.subscribe(() => snapshots.push(sender.getSnapshot()))
  })

  sender.input('draft')
  assert.deepEqual(snapshots, [])

  sender.updateInputs({ submitDisabled: false })
  assert.deepEqual(snapshots, [
    {
      value: 'draft',
      disabled: false,
      submitDisabled: false,
      hasContent: true,
      canClear: true,
      canSubmit: true,
    },
  ])
})

test('subscriber failures still deliver the committed snapshot and value event', () => {
  const values: string[] = []
  const changes: SenderChange[] = []
  const failure = new Error('consumer failed')
  const sender = createSender({ onValueChange: (change) => changes.push(change) })
  sender.subscribe(() => {
    throw failure
  })
  sender.subscribe(() => values.push(sender.getSnapshot().value))

  assert.throws(
    () => sender.input('draft'),
    (error) => error instanceof AggregateError && error.errors.includes(failure),
  )

  assert.deepEqual(values, ['draft'])
  assert.deepEqual(changes, [{ value: 'draft', previousValue: '', context: { reason: 'input' } }])
})

test('destroy during notification stops remaining delivery and semantic callbacks', () => {
  const delivered: string[] = []
  const sender = createSender({ onValueChange: () => delivered.push('event') })
  sender.subscribe(() => {
    delivered.push('first subscriber')
    sender.destroy()
  })
  sender.subscribe(() => delivered.push('second subscriber'))

  sender.input('draft')

  assert.equal(sender.getSnapshot().value, 'draft')
  assert.deepEqual(delivered, ['first subscriber'])
})
