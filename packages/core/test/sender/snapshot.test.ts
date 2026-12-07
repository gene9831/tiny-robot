import assert from 'node:assert/strict'
import { test } from 'vitest'
import { createSender, deriveSnapshot } from '../../src/sender/index'
import type { SenderChange } from '../../src/sender/index'

test('SD-0201 sender preserves whitespace on input and reports it when cleared', () => {
  const changes: SenderChange[] = []
  const sender = createSender({
    value: '草稿',
    onValueChange: (change) => changes.push(change),
  })
  const whitespace = ' \n\t'
  sender.input(whitespace)
  assert.equal(sender.getSnapshot().value, whitespace)
  assert.equal(sender.getSnapshot().canClear, true)
  sender.clear()
  assert.equal(sender.getSnapshot().value, '')
  assert.equal(sender.getSnapshot().canClear, false)
  assert.equal(sender.getSnapshot().canSubmit, true)
  assert.deepEqual(changes, [
    { value: whitespace, previousValue: '草稿', context: { reason: 'input' } },
    { value: '', previousValue: whitespace, context: { reason: 'clear' } },
  ])
  assert.ok(Object.isFrozen(changes[0].context))
})

test('SD-0202 pure sender projection derives current inputs without changing an existing controller', () => {
  const sender = createSender({ value: '旧文本' })
  const original = sender.getSnapshot()
  const projected = deriveSnapshot({ value: '新文本', submitDisabled: true })
  assert.deepEqual(projected, {
    value: '新文本',
    submitDisabled: true,
    disabled: false,
    canClear: true,
    canSubmit: false,
  })
  assert.equal(sender.getSnapshot(), original)
  assert.throws(() => Object.assign(projected, { value: '改写' }), TypeError)
})

test('SD-0203 selector subscriptions only notify when canSubmit changes', () => {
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
  sender.patch({ submitDisabled: true })

  assert.deepEqual(selected, [[false, true]])
  unsubscribe()
  sender.patch({ submitDisabled: false })
  assert.equal(sender.getSnapshot().canSubmit, true)
  assert.deepEqual(selected, [[false, true]])
  assert.deepEqual(snapshots, [
    ['A', true],
    ['AB', true],
    ['AB', false],
    ['AB', true],
  ])
})

test('SD-0204 same sender values retain snapshot identity and old snapshots remain immutable', () => {
  const sender = createSender({ value: '相同', onValueChange: () => assert.fail() })
  const initial = sender.getSnapshot()
  sender.input('相同')
  assert.equal(sender.patch({ value: '相同' }), true)
  assert.equal(sender.patch({}), true)
  assert.equal(sender.getSnapshot(), initial)
  sender.patch({ submitDisabled: true })
  assert.equal(initial.canSubmit, true)
  assert.throws(() => Object.assign(initial, { value: '改写' }), TypeError)

  const empty = createSender()
  const emptySnapshot = empty.getSnapshot()
  empty.clear()
  assert.equal(empty.getSnapshot(), emptySnapshot)
})

test('SD-0205 input compares converted drafts and submits the effective string', () => {
  const changes: SenderChange[] = []
  const submissions: string[] = []
  const snapshots: string[] = []
  const sender = createSender({
    value: '草稿',
    onValueChange: (change) => changes.push(change),
    onSubmit: ({ value }) => submissions.push(value),
  })
  sender.subscribe(({ value }) => snapshots.push(value))

  const text = 42 as unknown as string
  sender.input(text)
  const edited = sender.getSnapshot()
  assert.equal(edited.value, '42')
  sender.input(text)
  assert.equal(sender.getSnapshot(), edited)
  sender.submit()

  assert.deepEqual(snapshots, ['42'])
  assert.deepEqual(changes, [{ value: '42', previousValue: '草稿', context: { reason: 'input' } }])
  assert.deepEqual(submissions, ['42'])
})

test('SD-0206 input ignores objects and functions and resets undefined to the default draft', () => {
  const changes: SenderChange[] = []
  const sender = createSender({ value: '草稿', onValueChange: (change) => changes.push(change) })
  const original = sender.getSnapshot()
  for (const text of [{ toString: () => assert.fail('Unexpected coercion') }, () => 'text']) {
    // @ts-expect-error Exercise JavaScript input outside the declared string type.
    sender.input(text)
    assert.equal(sender.getSnapshot(), original)
  }

  // @ts-expect-error Exercise the JavaScript default for undefined.
  sender.input(undefined)
  assert.equal(sender.getSnapshot().value, '')
  assert.deepEqual(changes, [{ value: '', previousValue: '草稿', context: { reason: 'input' } }])
})
