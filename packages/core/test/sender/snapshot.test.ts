import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender, resolveSenderSnapshot } from '../../src/sender/index.js'
import type { SenderChange } from '../../src/sender/index.js'

test('sender commits input and clear with their declared reasons', () => {
  const changes: SenderChange[] = []
  const sender = createSender({
    value: '草稿',
    onValueChange: (change) => changes.push(change),
  })
  sender.input('新文本')
  assert.equal(sender.getSnapshot().value, '新文本')
  sender.clear()
  assert.equal(sender.getSnapshot().value, '')
  assert.equal(sender.getSnapshot().canSubmit, false)
  assert.deepEqual(changes, [
    { value: '新文本', previousValue: '草稿', context: { reason: 'input' } },
    { value: '', previousValue: '新文本', context: { reason: 'clear' } },
  ])
})

test('same sender values retain snapshot identity and old snapshots remain immutable', () => {
  const sender = createSender({ value: '相同', onValueChange: () => assert.fail() })
  const initial = sender.getSnapshot()
  sender.input('相同')
  sender.updateInputs({ value: '相同' })
  assert.equal(sender.getSnapshot(), initial)
  sender.updateInputs({ submitDisabled: true })
  assert.equal(initial.canSubmit, true)
  assert.throws(() => Object.assign(initial, { value: '改写' }), TypeError)

  const empty = createSender()
  const emptySnapshot = empty.getSnapshot()
  empty.clear()
  assert.equal(empty.getSnapshot(), emptySnapshot)
})

test('selector subscriptions only notify when canSubmit changes', () => {
  const sender = createSender()
  const selected: [boolean, boolean][] = []
  const snapshots: [string, boolean][] = []
  sender.subscribe(() => {
    const { value, canSubmit } = sender.getSnapshot()
    snapshots.push([value, canSubmit])
  })
  const unsubscribe = sender.subscribe(
    (snapshot) => snapshot.canSubmit,
    (value, previousValue) => selected.push([value, previousValue]),
  )

  assert.deepEqual(selected, [])
  sender.input('A')
  sender.input('AB')
  sender.updateInputs({ submitDisabled: true })

  assert.deepEqual(selected, [
    [true, false],
    [false, true],
  ])
  unsubscribe()
  sender.updateInputs({ submitDisabled: false })
  assert.equal(sender.getSnapshot().canSubmit, true)
  assert.deepEqual(selected, [
    [true, false],
    [false, true],
  ])
  assert.deepEqual(snapshots, [
    ['A', true],
    ['AB', true],
    ['AB', false],
    ['AB', true],
  ])
})

test('pure sender projection derives current inputs without changing an existing controller', () => {
  const sender = createSender({ value: '旧文本' })
  const original = sender.getSnapshot()
  const projected = resolveSenderSnapshot({ value: '新文本', submitDisabled: true })
  assert.deepEqual(projected, {
    value: '新文本',
    submitDisabled: true,
    disabled: false,
    hasContent: true,
    canClear: true,
    canSubmit: false,
  })
  assert.equal(sender.getSnapshot(), original)
  assert.throws(() => Object.assign(projected, { value: '改写' }), TypeError)
})
