import type { Page } from '@playwright/test'
import { expect, test } from './fixtures'
import type { ScenarioState } from '../src/scenario'

const errors = new WeakMap<Page, string[]>()
test.beforeEach(({ page }) => {
  const list: string[] = []
  errors.set(page, list)
  page.on('pageerror', (error) => list.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') list.push(message.text())
  })
})
test.afterEach(({ page }) => {
  expect(errors.get(page)).toEqual([])
})

async function update(page: Page, patch: Partial<ScenarioState>) {
  await page.evaluate((value) => window.fixture.update(value), patch)
}
async function events(page: Page) {
  return page.evaluate(() => window.fixture.getSnapshot().events)
}

async function open(page: Page, query = '') {
  await page.goto(`/react.html?test&${query}`)
}

test('Sender 基础输入提交保留文本', async ({ page }) => {
  await open(page)
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await expect(input).toBeVisible({ timeout: 2500 })
  await input.fill('你好')
  await expect(input).toHaveValue('你好')
  await page.getByRole('button', { name: '发送', exact: true }).first().click()
  await expect(input).toHaveValue('你好')
  await expect
    .poll(() => events(page))
    .toEqual([
      { type: 'request', value: '你好', previousValue: '', context: { reason: 'input' } },
      { type: 'submit', value: '你好' },
    ])
})

test('Sender 非受控输入与清空输出实际变化', async ({ page }) => {
  await open(page, 'mode=uncontrolled&initial=草稿')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  const clear = page.getByRole('button', { name: '清空', exact: true }).first()
  await expect(input).toHaveValue('草稿')
  await expect(clear).toHaveCount(0)
  await update(page, { clearable: true })
  await input.fill('新文本')
  await clear.click()
  await expect(input).toHaveValue('')
  await expect
    .poll(() => events(page))
    .toEqual([
      { type: 'change', value: '新文本', previousValue: '草稿', context: { reason: 'input' } },
      { type: 'change', value: '', previousValue: '新文本', context: { reason: 'clear' } },
    ])
})

test('Sender 受控拒绝恢复有效值并提交有效文本', async ({ page }) => {
  await open(page, 'initial=保留&decision=reject')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await input.fill('候选')
  await expect(input).toHaveValue('保留')
  await page.getByRole('button', { name: '发送', exact: true }).first().click()
  await expect
    .poll(() => events(page))
    .toEqual([
      { type: 'request', value: '候选', previousValue: '保留', context: { reason: 'input' } },
      { type: 'submit', value: '保留' },
    ])
})

test('Sender 应用提交后回传空串，空文本提交只发出提交意图', async ({ page }) => {
  await open(page, 'initial=草稿&clearOnSubmit')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  const send = page.getByRole('button', { name: '发送', exact: true }).first()
  await send.click()
  await expect(input).toHaveValue('')
  await send.click()
  expect(await events(page)).toEqual([
    { type: 'submit', value: '草稿' },
    { type: 'submit', value: '' },
  ])
})

test('Sender 受控转换与普通输入保留光标', async ({ page }) => {
  await open(page, 'decision=uppercase')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await input.fill('abc')
  await expect(input).toHaveValue('ABC')
  await input.evaluate((el: HTMLTextAreaElement) => el.setSelectionRange(1, 1))
  await input.pressSequentially('x')
  await expect(input).toHaveValue('AXBC')
  await expect.poll(() => input.evaluate((el: HTMLTextAreaElement) => el.selectionStart)).toBe(2)
})

test('Sender 最新外部属性不回发交互事件', async ({ page }) => {
  await open(page)
  await update(page, { value: '外部', primaryAction: 'stop', disabled: true })
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await expect(input).toHaveValue('外部')
  await expect(input).toBeDisabled()
  await expect(page.getByRole('button', { name: '停止', exact: true }).first()).toBeDisabled()
  await update(page, { primaryAction: 'submit', disabled: false })
  await expect(page.getByRole('button', { name: '发送', exact: true }).first()).toBeEnabled()
  expect(await events(page)).toEqual([])
})

test('Sender 原样提交空白并尊重禁用配置', async ({ page }) => {
  await open(page)
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  const send = page.getByRole('button', { name: '发送', exact: true }).first()
  await expect(send).toBeEnabled()
  await input.fill(' \n ')
  await expect(send).toBeEnabled()
  await input.press('Enter')
  await expect
    .poll(async () => (await events(page)).filter((event) => event.type === 'submit'))
    .toEqual([{ type: 'submit', value: ' \n ' }])
  await update(page, { value: '文本', disabled: true, primaryAction: 'stop', clearable: true })
  await expect(input).toBeDisabled()
  await expect(page.getByRole('button', { name: '清空', exact: true }).first()).toHaveCount(0)
  await expect(page.getByRole('button', { name: '停止', exact: true }).first()).toBeDisabled()
})

test('Sender Enter 提交、ShiftEnter 换行、长按不重复提交', async ({ page }) => {
  await open(page)
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await input.fill('文本')
  await input.press('Enter')
  await expect(input).toHaveValue('文本')
  await input.dispatchEvent('keydown', { key: 'Enter', repeat: true })
  await input.press('Shift+Enter')
  await expect(input).toHaveValue('文本\n')
  await expect
    .poll(async () => (await events(page)).filter((event) => event.type === 'submit'))
    .toEqual([{ type: 'submit', value: '文本' }])
})

test('Sender 组合输入只提交一次最终编辑且不误提交', async ({ page }) => {
  await open(page, 'initial=ni')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await input.dispatchEvent('compositionstart')
  await update(page, { value: '外部更新' })
  await expect(input).toHaveValue('ni')
  await input.evaluate((el: HTMLTextAreaElement) => {
    el.value = '你好'
    el.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true }))
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, isComposing: true }))
  })
  expect(await events(page)).toEqual([])
  await input.evaluate((el: HTMLTextAreaElement) => {
    el.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '你好' }))
    el.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: false }))
  })
  await expect(input).toHaveValue('你好')
  await expect
    .poll(() => events(page))
    .toEqual([{ type: 'request', value: '你好', previousValue: '外部更新', context: { reason: 'input' } }])
})

test('Sender 组合未产生新编辑时采用最新外部值', async ({ page }) => {
  await open(page, 'initial=ni')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await input.dispatchEvent('compositionstart')
  await update(page, { value: '外部更新' })
  await input.dispatchEvent('compositionend')
  await expect(input).toHaveValue('外部更新')
  expect(await events(page)).toEqual([])
})

test('Sender 组合校准后可以重新输入旧草稿文本', async ({ page }) => {
  await open(page, 'initial=ni')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  await input.dispatchEvent('compositionstart')
  await update(page, { value: '外部更新' })
  await input.dispatchEvent('compositionend')
  await expect(input).toHaveValue('外部更新')

  await input.fill('ni')
  await expect(input).toHaveValue('ni')
  await expect
    .poll(() => events(page))
    .toEqual([{ type: 'request', value: 'ni', previousValue: '外部更新', context: { reason: 'input' } }])
})

test('Sender 主按钮停止时 Enter 仍按提交许可处理', async ({ page }) => {
  await open(page)
  await update(page, { primaryAction: 'stop', submitDisabled: true })
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  const sender = page.locator('.tr-sender').filter({ has: input })
  const stop = sender.getByRole('button', { name: '停止', exact: true })
  const send = sender.getByRole('button', { name: '发送', exact: true })
  await expect(input).toBeEditable()
  await expect(stop).toBeEnabled()
  await expect(send).toHaveCount(0)
  await input.fill('下一条')
  await input.press('Enter')
  expect(await events(page)).toEqual([
    { type: 'request', value: '下一条', previousValue: '', context: { reason: 'input' } },
  ])
  await update(page, { value: '可提交的文本', submitDisabled: false })
  await expect(input).toHaveValue('可提交的文本')
  await input.press('Enter')
  await stop.click()
  await expect(input).toHaveValue('可提交的文本')
  await expect(stop).toBeVisible()
  await expect
    .poll(() => events(page))
    .toEqual([
      { type: 'request', value: '下一条', previousValue: '', context: { reason: 'input' } },
      { type: 'submit', value: '可提交的文本' },
      { type: 'stop' },
    ])
  await update(page, { primaryAction: 'submit' })
  await expect(send).toBeEnabled()
  await expect(stop).toHaveCount(0)
})

test('Sender 多实例隔离', async ({ page }) => {
  await open(page)
  const main = page.getByRole('textbox', { name: '消息', exact: true })
  const other = page.getByRole('textbox', { name: '第二条消息', exact: true })
  await main.fill('主输入')
  await expect(other).toHaveValue('独立文本')
  await other.fill('独立编辑')
  await expect(main).toHaveValue('主输入')
})

test('Sender 卸载清理监听且可重挂', async ({ page }) => {
  await open(page, 'initial=草稿')
  const input = page.getByRole('textbox', { name: '消息', exact: true })
  const retained = await input.elementHandle()
  await page.evaluate(() => window.fixture.unmount())
  await expect(input).toHaveCount(0)
  await retained!.evaluate((el: HTMLTextAreaElement) => {
    el.value = '过期编辑'
    el.dispatchEvent(new InputEvent('input', { bubbles: true }))
  })
  await page.evaluate(() => window.fixture.mount())
  await expect(input).toHaveValue('草稿')
  expect(await events(page)).toEqual([])
  await input.fill('重挂后')
  await expect(input).toHaveValue('重挂后')
})
