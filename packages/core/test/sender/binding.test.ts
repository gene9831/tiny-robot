import assert from 'node:assert/strict'
import { test, vi } from 'vitest'
import { createSenderBinding, type SenderChange, type SenderSubmit } from '../../src/index'

test('controlled edits report a candidate; submission uses the last accepted text', () => {
  const changes: SenderChange[] = []
  const submissions: string[] = []
  const sender = createSenderBinding({
    value: 'A',
    onValueChange: (change) => changes.push(change),
    onSubmit: ({ value }) => submissions.push(value),
  })
  sender.input('AB')
  sender.submit()
  assert.equal(sender.getSnapshot().value, 'A')
  sender.patch({ value: 'ab' })
  sender.clear()
  sender.submit()
  assert.deepEqual(changes, [
    { value: 'AB', previousValue: 'A', context: { reason: 'input' } },
    { value: '', previousValue: 'ab', context: { reason: 'clear' } },
  ])
  assert.deepEqual(submissions, ['A', 'ab'])
})

test('controlled candidate callback errors are wrapped without applying the candidate', () => {
  const failure = new Error('Candidate callback failed')
  const sender = createSenderBinding({
    value: 'A',
    onValueChange: () => {
      throw failure
    },
  })
  const before = sender.getSnapshot()

  assert.throws(() => sender.input('B'), (error: unknown) => {
    assert.ok(error instanceof AggregateError)
    assert.deepEqual(error.errors, [failure])
    return true
  })
  assert.equal(sender.getSnapshot(), before)
})

test('a submission failure inside a controlled candidate is reported once', () => {
  const failure = new Error('Submit callback failed')
  const calls: string[] = []
  const sender = createSenderBinding({
    value: 'A',
    onValueChange: () => {
      try {
        sender.submit()
      } finally {
        calls.push('candidate finished')
      }
    },
    onSubmit: ({ value }) => {
      calls.push(`submit ${value}`)
      throw failure
    },
  })

  assert.throws(() => sender.input('B'), (error: unknown) => {
    assert.ok(error instanceof AggregateError)
    assert.equal(error.errors.length, 1)
    assert.equal(error.errors[0], failure)
    return true
  })
  assert.deepEqual(calls, ['submit A', 'candidate finished'])
  assert.equal(sender.getSnapshot().value, 'A')
})

test('a controlled candidate inside submit preserves an application aggregate as one cause', () => {
  const failure = new AggregateError([new Error('Application error')])
  const sender = createSenderBinding({
    value: 'A',
    onSubmit: () => sender.input('B'),
    onValueChange: () => {
      throw failure
    },
  })

  assert.throws(() => sender.submit(), (error: unknown) => {
    assert.ok(error instanceof AggregateError)
    assert.equal(error.errors.length, 1)
    assert.equal(error.errors[0], failure)
    return true
  })
})

test('a submit handler can replace the controlled draft and callback without a second event', () => {
  const changes: SenderChange[] = []
  const sender = createSenderBinding({
    value: 'A',
    onValueChange: () => assert.fail(),
    onSubmit: () => sender.patch({ value: '', onValueChange: (change) => changes.push(change) }),
  })
  sender.submit()
  assert.equal(sender.getSnapshot().value, '')
  sender.input('B')
  assert.deepEqual(changes, [{ value: 'B', previousValue: '', context: { reason: 'input' } }])
})

test('uncontrolled submit preserves the draft until an explicit clear', () => {
  const events: (SenderChange | SenderSubmit)[] = []
  const sender = createSenderBinding({
    defaultValue: 'A',
    onValueChange: (change) => events.push(change),
    onSubmit: (submission) => events.push(submission),
  })
  sender.input(' B ')
  sender.submit()
  assert.equal(sender.getSnapshot().value, ' B ')
  sender.clear()
  assert.deepEqual(events, [
    { value: ' B ', previousValue: 'A', context: { reason: 'input' } },
    { value: ' B ' },
    { value: '', previousValue: ' B ', context: { reason: 'clear' } },
  ])
})

test('a queued submission keeps its handler while later submissions use the updated handler', () => {
  const submissions: string[] = []
  const sender = createSenderBinding({
    defaultValue: 'A',
    onValueChange: () => {
      sender.submit()
      sender.patch({ onSubmit: ({ value }) => submissions.push(`new: ${value}`) })
    },
    onSubmit: ({ value }) => submissions.push(`original: ${value}`),
  })

  sender.input('B')
  sender.submit()

  assert.deepEqual(submissions, ['original: B', 'new: B'])
})

test('full uncontrolled inputs restore omitted options without replacing the edited draft', () => {
  const submissions: string[] = []
  const sender = createSenderBinding({
    defaultValue: 'A',
    onSubmit: () => submissions.push('removed handler'),
  })
  sender.input('B')
  sender.patch({ disabled: true, submitDisabled: true })

  assert.equal(sender.update({}), true)
  assert.deepEqual(sender.getSnapshot(), {
    value: 'B', disabled: false, submitDisabled: false, canClear: true, canSubmit: true,
  })
  sender.submit()
  sender.update({ onSubmit: ({ value }) => submissions.push(value) })
  sender.submit()

  assert.deepEqual(submissions, ['B'])
})

test('input synchronization converts JavaScript primitive drafts to text', () => {
  const sender = createSenderBinding({ value: '' })
  assert.equal(sender.patch({ value: 42 as unknown as string }), true)
  assert.equal(sender.getSnapshot().value, '42')
  assert.equal(sender.getSnapshot().canClear, true)
})

test('both control-mode conflicts keep the previous complete input batch and report a warning', () => {
  for (const controlled of [true, false]) {
    const warnings: string[] = []
    const submissions: SenderSubmit[] = []
    const sender = createSenderBinding(
      {
        ...(controlled ? { value: '' } : { defaultValue: '' }),
        onSubmit: (e) => submissions.push(e),
      },
      { warn: (message) => warnings.push(message) },
    )
    const current = sender.getSnapshot()
    const patch = { value: controlled ? undefined : '冲突', disabled: true, onSubmit: undefined }
    assert.equal(sender.patch(patch), false)
    assert.equal(sender.getSnapshot(), current)
    assert.equal(warnings.length, 1)
    sender.submit()
    assert.deepEqual(submissions, [{ value: '' }])
    assert.equal(sender.patch({ disabled: true }), true)
    assert.equal(sender.getSnapshot().disabled, true)
  }
})

test('a control-mode conflict warns through console.warn by default', () => {
  const consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  try {
    const options = { value: 'draft' }
    for (const sender of [createSenderBinding(options), createSenderBinding(options, {})]) {
      consoleWarn.mockClear()
      assert.equal(sender.update({}), false)
      assert.equal(sender.update({}), false)
      assert.equal(consoleWarn.mock.calls.length, 1)
      assert.match(consoleWarn.mock.calls[0][0], /cannot switch control mode/)
    }
  } finally {
    consoleWarn.mockRestore()
  }
})

test('initial inputs read class members and inherit Core input semantics', () => {
  const changes: SenderChange[] = []
  class InitialOptions {
    get defaultValue() {
      return 'draft'
    }
    get disabled() {
      return true
    }
    onValueChange(change: SenderChange) {
      changes.push(change)
    }
  }
  const sender = createSenderBinding(new InitialOptions())
  assert.equal(sender.getSnapshot().canSubmit, false)
  assert.equal(sender.getSnapshot().value, 'draft')
  sender.patch({ disabled: false })
  sender.input('changed')
  assert.deepEqual(changes, [{ value: 'changed', previousValue: 'draft', context: { reason: 'input' } }])
})

test('input synchronization only applies own patch properties', () => {
  const sender = createSenderBinding({ value: 'draft' })
  const patch = Object.create({ value: '', disabled: [] })
  Object.defineProperty(patch, 'submitDisabled', { value: true })
  assert.equal(sender.patch(patch), true)
  const { value, disabled, submitDisabled } = sender.getSnapshot()
  assert.deepEqual({ value, disabled, submitDisabled }, { value: 'draft', disabled: false, submitDisabled: true })
})
