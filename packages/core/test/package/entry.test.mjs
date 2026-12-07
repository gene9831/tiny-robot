import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)

test('public ESM and CommonJS entry points support the same controller contract', async () => {
  const esm = await import('@opentiny/tiny-robot-core')
  const cjs = require('@opentiny/tiny-robot-core')
  for (const { createSender, deriveSenderSnapshot } of [esm, cjs]) {
    assert.equal(deriveSenderSnapshot({ value: '' }).canSubmit, true)
    const submissions = []
    const sender = createSender({ value: 'Hello', onSubmit: (submission) => submissions.push(submission) })
    sender.submit()
    assert.deepEqual(submissions, [{ value: 'Hello' }])
    assert.equal(sender.patch({ submitDisabled: true }), true)
    assert.equal(sender.getSnapshot().value, 'Hello')
    assert.equal(sender.getSnapshot().canSubmit, false)
    sender.destroy()
  }
})

test('public ESM and CommonJS entry points evaluate Sender actions without a controller', async () => {
  const esm = await import('@opentiny/tiny-robot-core')
  const cjs = require('@opentiny/tiny-robot-core')
  for (const { transitionSender } of [esm, cjs]) {
    const state = Object.freeze({ value: '草稿' })
    const text = '  新草稿\n'
    const edited = transitionSender(state, { type: 'input', text })
    assert.deepEqual(edited, {
      nextState: { value: text },
      events: [{ type: 'valueChange', payload: { value: text, previousValue: '草稿', context: { reason: 'input' } } }],
    })
    assert.deepEqual(transitionSender(state, { type: 'submit' }), {
      nextState: { value: '草稿' },
      events: [{ type: 'submit', payload: { value: '草稿' } }],
    })
    assert.deepEqual(transitionSender(edited.nextState, { type: 'clear' }), {
      nextState: { value: '' },
      events: [{ type: 'valueChange', payload: { value: '', previousValue: text, context: { reason: 'clear' } } }],
    })
    const disabled = { value: text, disabled: true }
    assert.deepEqual(transitionSender(disabled, { type: 'clear' }), { nextState: disabled, events: [] })
    const submitDisabled = { value: text, submitDisabled: true }
    assert.deepEqual(transitionSender(submitDisabled, { type: 'submit' }), { nextState: submitDisabled, events: [] })
    assert.deepEqual(transitionSender(state, { type: 'sync' }), { nextState: state, events: [] })
  }
})

test('public ESM and CommonJS entry points bind a controlled draft without applying the candidate', async () => {
  const esm = await import('@opentiny/tiny-robot-core')
  const cjs = require('@opentiny/tiny-robot-core')
  for (const { createSenderBinding } of [esm, cjs]) {
    const requests = []
    const binding = createSenderBinding({
      value: 'A',
      onValueChange: ({ value }) => requests.push(value),
    })
    binding.input('B')
    assert.deepEqual(requests, ['B'])
    assert.equal(binding.getSnapshot().value, 'A')
    assert.equal(binding.update({ value: 'B' }), true)
    assert.equal(binding.getSnapshot().value, 'B')
    assert.equal(binding.patch({ disabled: true }), true)
    assert.equal(binding.patch({ submitDisabled: true }), true)
    assert.equal(binding.getSnapshot().disabled, true)
    assert.equal(binding.patch({ disabled: undefined }), true)
    assert.equal(binding.getSnapshot().disabled, false)
    assert.equal(binding.getSnapshot().submitDisabled, true)
    assert.equal(binding.getSnapshot().value, 'B')
    binding.destroy()
  }
})
