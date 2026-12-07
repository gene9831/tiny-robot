import assert from 'node:assert/strict'
import { test } from 'vitest'
import { getSenderKeyAction } from '../src/index'

test('sender key classification preserves composition and modified Enter while suppressing repeat submission', () => {
  const cases = [
    [{ key: 'Enter' }, false, 'submit'],
    [{ key: 'Enter', repeat: true }, false, 'repeat'],
    [{ key: 'Enter', shiftKey: true }, false, 'native'],
    [{ key: 'Enter', ctrlKey: true }, false, 'native'],
    [{ key: 'Enter', metaKey: true }, false, 'native'],
    [{ key: 'Enter', altKey: true }, false, 'native'],
    [{ key: 'Enter', isComposing: true }, false, 'native'],
    [{ key: 'Enter', keyCode: 229 }, false, 'native'],
    [{ key: 'Enter' }, true, 'native'],
    [{ key: 'Enter', defaultPrevented: true }, false, 'native'],
    [{ key: 'a' }, false, 'native'],
  ] as const
  for (const [event, composing, expected] of cases) {
    assert.equal(getSenderKeyAction(event, composing), expected)
  }
})
