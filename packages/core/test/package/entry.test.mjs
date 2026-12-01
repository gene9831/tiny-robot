import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)

test('public ESM and CommonJS entry points support the same controller contract', async () => {
  const esm = await import('@opentiny/tiny-robot-core')
  const cjs = require('@opentiny/tiny-robot-core')
  for (const { createSender, resolveSenderSnapshot } of [esm, cjs]) {
    assert.equal(resolveSenderSnapshot({ value: 'Hello' }).canSubmit, true)
    const submissions = []
    const sender = createSender({ value: 'Hello', onSubmit: (submission) => submissions.push(submission) })
    sender.submit()
    assert.deepEqual(submissions, [{ value: 'Hello' }])
    assert.equal(sender.getSnapshot().value, '')
    sender.destroy()
  }
})
