import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender } from '../../src/sender/index.js'
import type { SenderChange } from '../../src/sender/index.js'

test('sender callback replacements and removals do not change snapshots', () => {
  const sender = createSender({ value: '原文' })
  const events: [string, string][] = []
  const edits: [string, ((change: SenderChange) => void) | undefined][] = [
    ['第一条', (change) => events.push(['first', change.value])],
    ['第二条', (change) => events.push(['second', change.value])],
    ['第三条', undefined],
  ]
  for (const [value, callback] of edits) {
    const before = sender.getSnapshot()
    sender.updateInputs({ onValueChange: callback })
    assert.equal(sender.getSnapshot(), before)
    sender.input(value)
  }
  assert.deepEqual(events, [
    ['first', '第一条'],
    ['second', '第二条'],
  ])
})

test('destroyed sender retains its final snapshot and rejects every command', () => {
  const sender = createSender({ value: '文本' })
  const snapshot = sender.getSnapshot()
  const unsubscribe = sender.subscribe(() => assert.fail('A destroyed sender delivered a notification'))
  sender.destroy()
  unsubscribe()
  unsubscribe()
  sender.destroy()
  for (const action of [
    () => sender.input('新值'),
    () => sender.clear(),
    () => sender.submit(),
    () => sender.updateInputs({ submitDisabled: true }),
    () => sender.subscribe(() => {}),
  ])
    assert.throws(action, /destroyed/i)
  assert.equal(sender.getSnapshot(), snapshot)
})

test('sender value events capture their callback and payload before subscriber reentry', () => {
  const original: SenderChange[] = []
  const replacement: SenderChange[] = []
  const sender = createSender({ onValueChange: (change) => original.push(change) })
  sender.subscribe(() => sender.updateInputs({ onValueChange: (change) => replacement.push(change) }))
  sender.input('一次')
  sender.input('二次')
  assert.deepEqual(original, [{ value: '一次', previousValue: '', context: { reason: 'input' } }])
  assert.deepEqual(replacement, [{ value: '二次', previousValue: '一次', context: { reason: 'input' } }])
})

test('sender callback failures use the shared error contract without reverting committed values', () => {
  const failure = new Error('consumer failed')
  const changes: SenderChange[] = []
  const sender = createSender({
    onValueChange: (change) => changes.push(change),
    onSubmit: () => {
      throw failure
    },
  })
  const unsubscribe = sender.subscribe(() => {
    throw failure
  })
  const includesFailure = (error: unknown) => error instanceof AggregateError && error.errors.includes(failure)
  assert.throws(() => sender.input('已生效'), includesFailure)
  assert.equal(sender.getSnapshot().value, '已生效')
  assert.deepEqual(changes, [{ value: '已生效', previousValue: '', context: { reason: 'input' } }])
  unsubscribe()
  assert.throws(() => sender.submit(), includesFailure)
  assert.equal(sender.getSnapshot().value, '')
  assert.deepEqual(changes.at(-1), { value: '', previousValue: '已生效', context: { reason: 'submit' } })
})

test('reentrant submission updates the snapshot immediately and delivers events in commit order', () => {
  const draft = 'A123\n'
  const delivered: string[][] = []
  let appDraft = ''
  const sender = createSender({
    onSubmit: ({ value }) => delivered.push(['submit', value]),
    onValueChange({ value, previousValue, context }) {
      appDraft = value
      delivered.push(['change', context.reason, previousValue, value])
    },
  })
  sender.subscribe(() => {
    const { value } = sender.getSnapshot()
    delivered.push(['snapshot', value])
    if (value === draft) {
      sender.submit()
      assert.equal(sender.getSnapshot().value, '')
    }
  })

  sender.input(draft)

  assert.deepEqual(delivered, [
    ['snapshot', draft],
    ['snapshot', ''],
    ['change', 'input', '', draft],
    ['submit', draft],
    ['change', 'submit', draft, ''],
  ])
  assert.equal(appDraft, '')
})
