import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createPreviewLoadQueue } from '../dist/preview-load-queue.js'

const settle = () => new Promise((resolve) => queueMicrotask(resolve))

test('starts visible demos ahead of waiting preloads while respecting the limit', async () => {
  const queue = createPreviewLoadQueue(2)
  const started = []
  const finish = new Map()
  const enqueue = (name, visible) =>
    queue.enqueue((release) => {
      started.push(name)
      finish.set(name, release)
    }, visible)

  enqueue('first', true)
  enqueue('second', false)
  await settle()
  enqueue('offscreen', false)
  const visible = enqueue('scrolled into view', false)
  visible.setVisible(true)
  await settle()
  assert.deepEqual(started, ['first', 'second'])

  finish.get('first')()
  await settle()
  assert.deepEqual(started, ['first', 'second', 'scrolled into view'])

  finish.get('second')()
  await settle()
  assert.deepEqual(started, ['first', 'second', 'scrolled into view', 'offscreen'])
})

test('drops waiting demos that scroll out of range', async () => {
  const queue = createPreviewLoadQueue(1)
  let finish
  const started = []
  queue.enqueue((release) => {
    finish = release
  }, true)
  const scrolledPast = queue.enqueue(() => {
    started.push('scrolled past')
  }, false)
  queue.enqueue(() => {
    started.push('still nearby')
  }, false)
  await settle()

  scrolledPast.cancel()
  finish()
  await settle()
  assert.deepEqual(started, ['still nearby'])
})
