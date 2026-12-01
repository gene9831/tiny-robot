import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender } from '../../src/sender/index.js'
import type { SenderChange, SenderSnapshot, SenderSubmit } from '../../src/sender/index.js'

test.each([' 你好\n ', '', ' \n\t'])('SD-0301 submit delivers the exact draft %j and preserves the snapshot', (value) => {
  const submissions: SenderSubmit[] = []
  const sender = createSender({
    value,
    onSubmit: (submission) => submissions.push(submission),
    onValueChange: () => assert.fail('Submission emitted a value change'),
  })
  const initial = sender.getSnapshot()
  sender.subscribe(() => assert.fail('Submission notified a snapshot subscriber'))
  sender.submit()
  sender.submit()

  assert.deepEqual(submissions, [{ value }, { value }])
  assert.equal(sender.getSnapshot(), initial)
})

test('SD-0302 a submit callback can replace the effective draft and block the next submission', () => {
  const submissions: SenderSubmit[] = []
  const snapshots: SenderSnapshot[] = []
  const sender = createSender({
    value: '你好',
    onSubmit(submission) {
      submissions.push(submission)
      sender.updateInputs({ value: '下一条', submitDisabled: true })
    },
  })
  sender.subscribe((snapshot) => snapshots.push(snapshot))
  sender.submit()
  sender.submit()

  assert.deepEqual(submissions, [{ value: '你好' }])
  assert.deepEqual(snapshots.map(({ value, canSubmit }) => [value, canSubmit]), [['下一条', false]])
  assert.equal(sender.getSnapshot(), snapshots[0])
})

test('SD-0303 submitDisabled blocks submission while allowing input and clear', () => {
  const sender = createSender({ value: '已提交', submitDisabled: true, onSubmit: () => assert.fail() })
  sender.input('下一条')
  sender.submit()
  assert.equal(sender.getSnapshot().value, '下一条')
  sender.clear()
  assert.equal(sender.getSnapshot().value, '')
})

test('SD-0304 disabled sender blocks all interactions but still accepts external synchronization', () => {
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
    canClear: false,
    canSubmit: false,
  })
  assert.deepEqual(events, [])
})

test('SD-0305 submitDisabled blocks an empty draft until the caller enables submission', () => {
  const submissions: SenderSubmit[] = []
  const sender = createSender({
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
