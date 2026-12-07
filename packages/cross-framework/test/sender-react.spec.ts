import type { Page } from '@playwright/test'
import { expect, test } from './fixtures'

async function addPreviewStyle(page: Page, css: string) {
  await page.locator('#app').evaluate((host, text) => {
    const style = document.createElement('style')
    style.textContent = text
    const root = host.shadowRoot ?? document.head
    root.append(style)
  }, css)
}

test('React Sender 配置面板控制候选回传、外部值和提交清空', async ({ page }) => {
  await page.goto('/sender-react.html')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  const external = page.getByLabel('外部 value')
  const policy = page.getByLabel('编辑回传')
  const log = page.getByRole('list', { name: '事件记录' })
  await external.fill('A')
  await expect(draft).toHaveValue('A')
  await expect(log.getByRole('listitem')).toHaveCount(0)
  await policy.selectOption('reject')
  await draft.fill('AB')
  await expect(draft).toHaveValue('A')
  await draft.press('Enter')
  await expect(log.getByRole('listitem')).toHaveCount(2)
  await expect(log.getByRole('listitem').last()).toContainText('"value":"A"')
  await policy.selectOption('uppercase')
  await draft.fill('abc')
  await expect(draft).toHaveValue('ABC')
  await page.getByLabel('提交后清空').check()
  await page.getByRole('button', { name: '发送', exact: true }).click()
  await expect(draft).toHaveValue('')
  await expect(log.getByRole('listitem')).toHaveCount(4)
})

test('React Sender 动态选项与非受控实例重建', async ({ page }) => {
  await page.goto('/sender-react.html')
  await page.getByLabel('值模式').selectOption('uncontrolled')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  await draft.fill('原稿')
  await page.getByLabel('初始 defaultValue').fill('新初值')
  await expect(draft).toHaveValue('原稿')
  await page.getByRole('button', { name: '重新初始化' }).click()
  await expect(draft).toHaveValue('新初值')
  await draft.press('Enter')
  await expect(draft).toHaveValue('新初值')
  await page.getByLabel('禁用提交').check()
  await expect(page.getByRole('button', { name: '发送', exact: true })).toBeDisabled()
  await expect(draft).toBeEditable()
  const clear = page.getByRole('button', { name: '清空', exact: true })
  await expect(clear).toHaveCount(0)
  await page.getByLabel('启用清空按钮').check()
  await expect(clear).toBeEnabled()
  await clear.click()
  await expect(draft).toHaveValue('')
  await expect(clear).toHaveCount(0)
  await page.getByLabel('输入框名称').fill('提问')
  await page.getByLabel('占位文本').fill('请输入提问')
  await expect(page.getByRole('textbox', { name: '提问', exact: true })).toHaveAttribute('placeholder', '请输入提问')
  await page.getByLabel('禁用组件').check()
  await expect(page.getByRole('textbox', { name: '提问', exact: true })).toBeDisabled()
})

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

test('React Sender 非受控原生输入后立即提交本次草稿', async ({ page }) => {
  await page.goto('/sender-react.html')
  await page.getByLabel('值模式').selectOption('uncontrolled')
  await page.getByLabel('初始 defaultValue').fill('旧草稿')
  await page.getByRole('button', { name: '重新初始化' }).click()
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  await expect(draft).toHaveValue('旧草稿')
  await draft.evaluate((element: HTMLTextAreaElement) => {
    element.value = '  新草稿  '
    element.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }))
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true }))
  })

  await expect(draft).toHaveValue('  新草稿  ')
  const records = page.getByRole('list', { name: '事件记录' }).getByRole('listitem')
  await expect(records).toHaveCount(2)
  await expect(records.first()).toContainText('"value":"  新草稿  ","previousValue":"旧草稿"')
  await expect(records.last()).toContainText('{"value":"  新草稿  "}')
})

test('React Sender 在布局 effect 内连续输入和提交时使用最新草稿', async ({ page }) => {
  await page.goto('/sender-react.html?nativeSequence=layout')
  await page.getByRole('button', { name: '执行原生命令' }).click()

  await expect(page.getByLabel('提交结果')).toHaveText('{"draft":"新草稿","observed":"新草稿"}')
})

test('React Sender 在编辑回调内触发的提交在回调结束后交付', async ({ page }) => {
  await page.goto('/sender-react.html?nativeSequence=reentrant')
  await page.getByRole('button', { name: '执行原生命令' }).click()

  await expect(page.getByLabel('提交结果')).toHaveText('{"draft":"新草稿","observed":"新草稿"}')
})

test('React Sender 受控编辑请求内的提交同步交付应用有效值', async ({ page }) => {
  await page.goto('/sender-react.html?nativeSequence=controlled')
  await page.getByRole('textbox', { name: '消息', exact: true }).fill('新草稿')

  await expect(page.getByLabel('提交结果')).toHaveText('{"draft":"旧草稿","observed":"旧草稿"}')
})

test.describe('React Sender 编辑布局', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1160, height: 800 })
    await page.goto('/sender-react.html')
  })

  test('短草稿时操作靠右，手动换行后移到底部右侧，删短后恢复', async ({ page }) => {
    const draft = page.getByRole('textbox', { name: '消息', exact: true })
    const position = () =>
      draft.evaluate((input) => {
        const editor = input.getBoundingClientRect()
        const actions = input.parentElement!.querySelector('[data-part="actions"]')!.getBoundingClientRect()
        if (actions.left >= editor.right - 1 && actions.top < editor.bottom) return 'inline'
        if (actions.top >= editor.bottom - 1 && Math.abs(actions.right - editor.right) <= 1) return 'bottom-right'
        return 'other'
      })

    await expect.poll(position).toBe('inline')
    await draft.pressSequentially('hi')
    await expect.poll(position).toBe('inline')
    await draft.press('Shift+Enter')
    await expect(draft).toHaveValue('hi\n')
    await expect.poll(position).toBe('bottom-right')
    await expect(draft).toBeFocused()
    await draft.press('Backspace')
    await expect(draft).toHaveValue('hi')
    await expect.poll(position).toBe('inline')
  })

  test('窄容器内的长占位文本不会把操作按钮挤到底部', async ({ page }) => {
    await page.getByRole('checkbox', { name: '窄容器' }).check()
    await page.getByLabel('占位文本').fill('这是一段会超出单行宽度的占位文本。'.repeat(4))
    const draft = page.getByRole('textbox', { name: '消息', exact: true })
    const send = page.getByRole('button', { name: '发送', exact: true })
    await expect(draft).toHaveValue('')
    await expect
      .poll(async () => {
        const [input, button] = await Promise.all([draft.boundingBox(), send.boundingBox()])
        return !!input && !!button && button.x >= input.x + input.width - 1 && button.y < input.y + input.height
      })
      .toBe(true)
  })

  test('容器变窄时长句自动换行，恢复宽度后回到单行，超长草稿可滚动', async ({ page }) => {
    const draft = page.getByRole('textbox', { name: '消息', exact: true })
    const send = page.getByRole('button', { name: '发送', exact: true })
    const buttonBelow = async () => {
      const [editor, button] = await Promise.all([draft.boundingBox(), send.boundingBox()])
      return !!editor && !!button && button.y >= editor.y + editor.height - 1
    }
    const text = '这是一段用来体验发送按钮自动换行的中文文本。'

    await draft.fill(text)
    await expect.poll(buttonBelow).toBe(false)
    await page.getByRole('checkbox', { name: '窄容器' }).check()
    await expect.poll(buttonBelow).toBe(true)
    await expect(draft).toHaveValue(text)
    await page.getByRole('checkbox', { name: '窄容器' }).uncheck()
    await expect.poll(buttonBelow).toBe(false)

    await draft.fill('长草稿\n'.repeat(14))
    await expect.poll(buttonBelow).toBe(true)
    await expect
      .poll(() => draft.evaluate((input: HTMLTextAreaElement) => input.scrollHeight > input.clientHeight))
      .toBe(true)
  })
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

test('React Sender 按编辑框实际字号和布局宽度折行', async ({ page }) => {
  await page.goto('/sender-react.html')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  const metrics = () =>
    draft.evaluate((input: HTMLTextAreaElement) => {
      const sender = input.parentElement!
      const actions = sender.querySelector('[data-part="actions"]')!.getBoundingClientRect()
      const editor = input.getBoundingClientRect()
      return { below: actions.top >= editor.bottom - 1, overflows: input.scrollHeight > input.clientHeight }
    })
  await addPreviewStyle(
    page,
    `
      .sender-frame { width: 360px; }
      .tr-sender { transform: scale(.5); transform-origin: top left; }
      .tr-sender > textarea { font-family: monospace; }
    `,
  )
  await draft.fill('W'.repeat(28))
  await expect.poll(metrics).toEqual({ below: true, overflows: false })

  await draft.fill('W'.repeat(15))
  await expect.poll(metrics).toEqual({ below: false, overflows: false })
  await addPreviewStyle(page, '.tr-sender [data-part="input"] { font-size: 32px; }')
  await expect.poll(metrics).toEqual({ below: true, overflows: false })

  await addPreviewStyle(page, '.tr-sender [data-part="input"] { font-size: 16px; }')
  await expect.poll(metrics).toEqual({ below: false, overflows: false })
})

test('React Sender 体验页可以读取和配置多行草稿', async ({ page }) => {
  await page.goto('/sender-react.html')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  const external = page.getByLabel('外部 value')
  await draft.fill('first\nsecond')
  await expect(external).toHaveValue('first\nsecond')
  await external.fill('外部第一行\n外部第二行')
  await expect(draft).toHaveValue('外部第一行\n外部第二行')
  await page.getByLabel('值模式').selectOption('uncontrolled')
  await page.getByLabel('初始 defaultValue').fill('初始第一行\n初始第二行')
  await page.getByRole('button', { name: '重新初始化' }).click()
  await expect(draft).toHaveValue('初始第一行\n初始第二行')
})

test('React Sender 的样式不会覆盖正式 Sender 和主题主色', async ({ page }) => {
  await page.goto('/sender-react.html')
  const senderStyle = await page.evaluate(() => {
    const theme = document.createElement('style')
    theme.textContent = ':root { --tr-color-primary: #1476ff; }'
    document.head.prepend(theme)
    const shell = document.createElement('div')
    shell.className = 'tr-sender tr-sender--single tr-sender--normal'
    document.body.append(shell)
    const style = getComputedStyle(shell)
    return {
      primary: style.getPropertyValue('--tr-color-primary').trim(),
      padding: style.padding,
      border: style.borderTopWidth,
    }
  })
  expect(senderStyle).toEqual({ primary: '#1476ff', padding: '0px', border: '0px' })
})

test('React Sender 仅缩小字距时也会恢复横排', async ({ page }) => {
  await page.goto('/sender-react.html')
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  await addPreviewStyle(
    page,
    `
    .sender-frame { width: 360px; }
    .tr-sender > [data-part="input"] { font: 16px/1.5 monospace; letter-spacing: 2px; }
  `,
  )
  await draft.fill('W'.repeat(24))
  const below = () =>
    draft.evaluate((input) => {
      const actions = input.parentElement!.querySelector('[data-part="actions"]')!
      return actions.getBoundingClientRect().top >= input.getBoundingClientRect().bottom - 1
    })
  await expect.poll(below).toBe(true)
  // Wait for the resize caused by initial stacking before testing a style-only change.
  await page.evaluate(async () => {
    for (let frame = 0; frame < 3; frame++) await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  })
  await addPreviewStyle(page, '.tr-sender > [data-part="input"] { letter-spacing: normal; }')
  await expect.poll(below).toBe(false)
})
