import { expect, test } from './fixtures'

test('React Sender 外部替换非空草稿时同步文本和选区', async ({ page }) => {
  await page.goto('/react.html?test&initial=abcdef')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  await page.evaluate(() => window.fixture.update({ clearable: true }))
  const clear = page.getByRole('button', { name: '清空', exact: true })
  await expect(clear).toBeVisible()

  await draft.focus()
  await draft.evaluate((element: HTMLTextAreaElement) => element.setSelectionRange(1, 5))
  await page.evaluate(() => window.fixture.update({ value: 'xyz' }))

  await expect(draft).toHaveValue('xyz')
  await expect(clear).toBeVisible()
  await expect
    .poll(() => draft.evaluate((element: HTMLTextAreaElement) => [element.selectionStart, element.selectionEnd]))
    .toEqual([1, 3])

  await draft.press('Enter')
  await expect
    .poll(() => page.evaluate(() => window.fixture.getSnapshot().events))
    .toEqual([{ type: 'submit', value: 'xyz' }])
})

test('React Sender 拒绝模式切换时沿用最后生效的输入批次', async ({ page }) => {
  await page.goto('/react.html?test&decision=reject')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  const sender = page.locator('.tr-sender').filter({ has: draft })
  const send = sender.getByRole('button', { name: '发送', exact: true })
  await expect(draft).toHaveValue('')
  await page.evaluate(() => window.fixture.update({ value: '有效草稿', clearable: true }))
  await expect(draft).toHaveValue('有效草稿')

  await page.evaluate(() => window.fixture.update({ value: undefined, disabled: true, submitDisabled: true }))

  await expect(draft).toBeEditable()
  await expect(page.getByRole('button', { name: '清空', exact: true })).toBeVisible()
  await draft.fill('编辑候选')
  await expect(draft).toHaveValue('有效草稿')
  await send.click()
  await expect.poll(() => page.evaluate(() => window.fixture.getSnapshot().events)).toEqual([
    { type: 'request', value: '编辑候选', previousValue: '有效草稿', context: { reason: 'input' } },
    { type: 'submit', value: '有效草稿' },
  ])
})

test('React Sender 在布局 effect 内连续输入和提交时使用最新草稿', async ({ page }) => {
  await page.goto('/react.html?nativeSequence=layout')
  await page.getByRole('button', { name: '执行原生命令' }).click()

  await expect(page.getByLabel('提交结果')).toHaveText('{"draft":"新草稿","observed":"新草稿"}')
})

test('React Sender 在编辑回调内触发的提交在回调结束后交付', async ({ page }) => {
  await page.goto('/react.html?nativeSequence=reentrant')
  await page.getByRole('button', { name: '执行原生命令' }).click()

  await expect(page.getByLabel('提交结果')).toHaveText('{"draft":"新草稿","observed":"新草稿"}')
})

test('React Sender 受控编辑请求内的提交同步交付应用有效值', async ({ page }) => {
  await page.goto('/react.html?nativeSequence=controlled')
  await page.getByRole('textbox', { name: '消息', exact: true }).fill('新草稿')

  await expect(page.getByLabel('提交结果')).toHaveText('{"draft":"旧草稿","observed":"旧草稿"}')
})

test('React Sender 在 Activity 恢复后保留草稿并继续编辑', async ({ page }) => {
  await page.goto('/react.html?test&activity&mode=uncontrolled')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  await draft.fill('保留草稿')
  await page.evaluate(() => window.fixture.unmount())
  await expect(draft).toBeHidden()
  await page.evaluate(() => window.fixture.mount())
  await expect(draft).toHaveValue('保留草稿')
  await draft.pressSequentially('!')
  await expect(draft).toHaveValue('保留草稿!')
})
