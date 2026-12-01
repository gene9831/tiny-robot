import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender } from '../../src/sender/index.js'
import type { SenderChange, SenderSnapshot, SenderSubmit } from '../../src/sender/index.js'

test('submission rejects blank text by default and preserves the original submitted text', () => {
  for (const value of ['', ' \n\t']) {
    const sender = createSender({ value, onSubmit: () => assert.fail('Unexpected submission') })
    const initial = sender.getSnapshot()
    sender.submit()
    assert.equal(sender.getSnapshot(), initial)
  }

  const events: [string, string | SenderSubmit | SenderChange][] = []
  const value = ' 你好\n '
  const sender = createSender({
    value,
    onSubmit: (submission) => events.push(['submit', submission]),
    onValueChange: (change) => events.push(['change', change]),
  })
  sender.subscribe(() => events.push(['snapshot', sender.getSnapshot().value]))
  sender.submit()
  assert.deepEqual(events, [
    ['snapshot', ''],
    ['submit', { value }],
    ['change', { previousValue: value, value: '', context: { reason: 'submit' } }],
  ])
})

test('submit clears the draft before a callback synchronously updates the submission limit', () => {
  const submissions: SenderSubmit[] = []
  const snapshots: SenderSnapshot[] = []
  const sender = createSender({
    value: '你好',
    onSubmit(submission) {
      submissions.push(submission)
      sender.updateInputs({ value: '', submitDisabled: true })
    },
  })
  sender.subscribe(() => snapshots.push(sender.getSnapshot()))
  sender.submit()
  sender.submit()
  assert.deepEqual(submissions, [{ value: '你好' }])
  assert.deepEqual(snapshots, [
    { value: '', disabled: false, submitDisabled: false, hasContent: false, canClear: false, canSubmit: false },
    {
      value: '',
      disabled: false,
      submitDisabled: true,
      hasContent: false,
      canClear: false,
      canSubmit: false,
    },
  ])
  assert.equal(sender.getSnapshot(), snapshots[1])
})

test('submitDisabled blocks submission while allowing input and clear', () => {
  const sender = createSender({ value: '已提交', submitDisabled: true, onSubmit: () => assert.fail() })
  sender.input('下一条')
  sender.submit()
  assert.equal(sender.getSnapshot().value, '下一条')
  sender.clear()
  assert.equal(sender.getSnapshot().value, '')
})

test('disabled sender blocks all interactions but still accepts external synchronization', () => {
  const events: (SenderChange | SenderSubmit)[] = []
  const sender = createSender({
    value: '旧',
    disabled: true,
    submitDisabled: false,
    onValueChange: (change) => events.push(change),
    onSubmit: (submission) => events.push(submission),
  })
  const initial = sender.getSnapshot()
  sender.input('候选')
  sender.clear()
  sender.submit()
  assert.equal(sender.getSnapshot(), initial)
  sender.updateInputs({ value: '新' })
  assert.deepEqual(sender.getSnapshot(), {
    value: '新',
    disabled: true,
    submitDisabled: false,
    hasContent: true,
    canClear: false,
    canSubmit: false,
  })
  assert.deepEqual(events, [])
})

test('allowing empty text lets an empty draft submit without a snapshot change', () => {
  const events: SenderSubmit[] = []
  const sender = createSender({
    allowEmptyTextSubmit: true,
    onSubmit: (submission) => events.push(submission),
    onValueChange: () => assert.fail(),
  })
  const initial = sender.getSnapshot()
  const unsubscribe = sender.subscribe(() => assert.fail())
  sender.submit()
  sender.submit()
  assert.equal(sender.getSnapshot(), initial)
  assert.deepEqual(events, [{ value: '' }, { value: '' }])
  unsubscribe()
  sender.updateInputs({ allowEmptyTextSubmit: undefined })
  assert.equal(sender.getSnapshot().canSubmit, false)
})

test('sender clears a permitted whitespace draft and reports its original text', () => {
  const value = '  '
  const submissions: SenderSubmit[] = []
  const changes: SenderChange[] = []
  const sender = createSender({
    value,
    allowEmptyTextSubmit: true,
    onSubmit: (submission) => submissions.push(submission),
    onValueChange: (change) => changes.push(change),
  })
  const initial = sender.getSnapshot()
  sender.submit()

  const snapshot = sender.getSnapshot()
  assert.equal(snapshot.value, '')
  assert.equal(snapshot.canSubmit, true)
  assert.deepEqual(submissions, [{ value }])
  assert.deepEqual(changes, [{ value: '', previousValue: value, context: { reason: 'submit' } }])
  assert.ok(Object.isFrozen(changes[0].context))
  assert.equal(initial.value, value)
})

test('submitDisabled takes precedence over allowing empty text', () => {
  const submissions: SenderSubmit[] = []
  const sender = createSender({
    allowEmptyTextSubmit: true,
    submitDisabled: true,
    onSubmit: (submission) => submissions.push(submission),
  })

  assert.equal(sender.getSnapshot().canSubmit, false)
  sender.submit()
  assert.deepEqual(submissions, [])

  sender.updateInputs({ submitDisabled: false })
  assert.equal(sender.getSnapshot().canSubmit, true)
  sender.submit()
  assert.deepEqual(submissions, [{ value: '' }])
})
