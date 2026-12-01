import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender } from '../../src/sender/index.js'
import type { SenderChange, SenderSnapshot, SenderSubmit } from '../../src/sender/index.js'

test('sender initializes an empty complete snapshot', () => {
  const sender = createSender()
  assert.deepEqual(sender.getSnapshot(), {
    value: '',
    disabled: false,
    submitDisabled: false,
    hasContent: false,
    canClear: false,
    canSubmit: false,
  })
})

test('sender reads supported options from prototype accessors and methods', () => {
  const submissions: SenderSubmit[] = []
  class SenderModel {
    get value() {
      return '类实例文本'
    }
    get submitDisabled() {
      return false
    }
    onSubmit(submission: SenderSubmit) {
      submissions.push(submission)
    }
  }
  const sender = createSender(new SenderModel())
  assert.deepEqual(sender.getSnapshot(), {
    value: '类实例文本',
    disabled: false,
    submitDisabled: false,
    hasContent: true,
    canClear: true,
    canSubmit: true,
  })
  sender.submit()
  assert.deepEqual(submissions, [{ value: '类实例文本' }])
})

test('external input synchronization adopts effective text without emitting a change', () => {
  const events: SenderChange[] = []
  const sender = createSender({ value: '旧', onValueChange: (change) => events.push(change) })
  sender.updateInputs({ value: '' })
  assert.equal(sender.getSnapshot().value, '')
  sender.updateInputs(Object.create({ value: '继承值', disabled: true }))
  assert.equal(sender.getSnapshot().value, '')
  assert.equal(sender.getSnapshot().disabled, false)
  assert.deepEqual(events, [])
})

test('sender partial updates preserve omitted fields and reset explicit undefined flags', () => {
  const sender = createSender({ value: '文本', disabled: true, submitDisabled: true })
  sender.updateInputs({ disabled: undefined })
  assert.deepEqual(sender.getSnapshot(), {
    value: '文本',
    disabled: false,
    submitDisabled: true,
    hasContent: true,
    canClear: true,
    canSubmit: false,
  })
  sender.updateInputs({ submitDisabled: undefined })
  assert.equal(sender.getSnapshot().submitDisabled, false)
  assert.equal(sender.getSnapshot().canSubmit, true)
})

test('sender uses the same draft default at creation and on explicit reset', () => {
  const initial = createSender({ value: undefined }).getSnapshot()
  assert.equal(initial.value, '')

  const snapshots: SenderSnapshot[] = []
  const sender = createSender({
    value: '草稿',
    disabled: true,
    onValueChange: () => assert.fail('Input synchronization emitted a value change event'),
  })
  sender.subscribe(() => snapshots.push(sender.getSnapshot()))
  sender.updateInputs({ value: undefined })

  const expected = { ...initial, disabled: true }
  assert.deepEqual(sender.getSnapshot(), expected)
  assert.deepEqual(snapshots, [expected])
})

test('sender rejects an invalid input patch without applying any part of it', () => {
  const submissions: SenderSubmit[] = []
  const changes: SenderChange[] = []
  const snapshots: SenderSnapshot[] = []
  const sender = createSender({
    value: '草稿',
    onSubmit: (submission) => submissions.push(submission),
    onValueChange: (change) => changes.push(change),
  })
  const initial = sender.getSnapshot()
  sender.subscribe(() => snapshots.push(sender.getSnapshot()))

  const invalidPatches = [
    {
      value: { toString: () => assert.fail('An object was coerced to text') },
      submitDisabled: true,
      onSubmit: undefined,
    },
    { value: ['新草稿'], submitDisabled: true },
    { value: '新草稿', disabled: [] },
    { value: '新草稿', submitDisabled: {} },
    { value: '新草稿', allowEmptyTextSubmit: () => true },
    { value: '新草稿', onSubmit: '回调' },
    { value: '新草稿', onValueChange: false },
  ]
  for (const patch of invalidPatches) {
    // @ts-expect-error Exercise invalid JavaScript input.
    sender.updateInputs(patch)
    assert.equal(sender.getSnapshot(), initial)
  }
  assert.deepEqual(snapshots, [])

  sender.submit()
  assert.deepEqual(submissions, [{ value: '草稿' }])
  assert.deepEqual(changes, [{ value: '', previousValue: '草稿', context: { reason: 'submit' } }])
})

test('sender converts primitive drafts at creation and during synchronization', () => {
  const cases = [
    ['', ''],
    ['false', 'false'],
    [false, 'false'],
    [true, 'true'],
    [0, '0'],
    [42, '42'],
    [NaN, 'NaN'],
    [0n, '0'],
    [42n, '42'],
    [null, 'null'],
    [Symbol('x'), 'Symbol(x)'],
  ] as const
  for (const [value, expected] of cases) {
    // @ts-expect-error Exercise JavaScript string conversion.
    assert.equal(createSender({ value }).getSnapshot().value, expected)

    const sender = createSender({
      value: '原稿',
      onValueChange: () => assert.fail('Input synchronization emitted a value change event'),
    })
    // @ts-expect-error Exercise JavaScript string conversion.
    sender.updateInputs({ value })
    assert.equal(sender.getSnapshot().value, expected)
  }
})

test('sender converts primitive operation flags at creation and during synchronization', () => {
  const cases = [
    ['', false],
    ['false', true],
    ['0', true],
    [false, false],
    [true, true],
    [0, false],
    [42, true],
    [NaN, false],
    [0n, false],
    [42n, true],
    [null, false],
    [Symbol('x'), true],
  ] as const
  for (const [input, expected] of cases) {
    const flags = { disabled: input, submitDisabled: input, allowEmptyTextSubmit: input }
    // @ts-expect-error Exercise JavaScript boolean conversion.
    const created = createSender(flags)
    const updated = createSender()
    // @ts-expect-error Exercise JavaScript boolean conversion.
    updated.updateInputs(flags)

    for (const sender of [created, updated]) {
      assert.equal(sender.getSnapshot().disabled, expected)
      assert.equal(sender.getSnapshot().submitDisabled, expected)
      sender.updateInputs({ disabled: false, submitDisabled: false })
      assert.equal(sender.getSnapshot().canSubmit, expected)
    }
  }
})

test('sender rejects invalid creation options before returning a controller', () => {
  const object = { toString: () => assert.fail('An object was coerced to text') }
  // @ts-expect-error Exercise invalid JavaScript input.
  assert.throws(() => createSender({ value: object }), TypeError)
  // @ts-expect-error Exercise invalid JavaScript input.
  assert.throws(() => createSender({ disabled: [] }), TypeError)
  // @ts-expect-error Exercise invalid JavaScript input.
  assert.throws(() => createSender({ onSubmit: '回调' }), TypeError)
})
