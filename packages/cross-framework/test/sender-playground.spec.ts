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

async function openPlayground(page: Page, framework = 'React') {
  await page.goto('/sender.html')
  if (framework !== 'React') await page.getByLabel('预览框架').selectOption({ label: framework })
}

test('Sender Playground 通过共享导航往返框架演示', async ({ page }) => {
  await openPlayground(page)
  const navigation = page.getByRole('navigation', { name: '框架' })
  const playground = navigation.getByRole('link', { name: 'Sender Playground' })
  const vue = navigation.getByRole('link', { name: 'Vue' })

  await expect(navigation.getByRole('link')).toHaveText(['Sender Playground', 'Vue', 'React', 'Angular'])
  await expect(navigation.locator('[aria-current="page"]')).toHaveText(['Sender Playground'])
  await vue.click()
  await expect(page).toHaveURL((url) => url.pathname === '/vue.html')
  await expect(vue).toHaveAttribute('aria-current', 'page')
  await playground.click()
  await expect(page).toHaveURL((url) => url.pathname === '/sender.html')
  await expect(playground).toHaveAttribute('aria-current', 'page')
})

test('Sender Playground 切换框架时沿用配置、受控草稿和插槽内容', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Sender Playground' }).click()
  const framework = page.getByLabel('预览框架')
  const preview = page.getByRole('region', { name: '组件预览' })
  const logs = page.getByRole('list', { name: '事件记录' })
  await page.getByLabel('外部 value').fill('共享草稿')
  await page.getByLabel('输入框名称').fill('问题')
  await page.getByLabel('占位文本').fill('输入问题')
  await page.getByLabel('禁用提交').check()
  await page.getByLabel('启用清空按钮').check()
  await page.getByLabel('头部内容').fill('消息标题')
  const footer = page.getByLabel('底部内容')
  await footer.fill('消息说明')

  const draft = preview.getByRole('textbox', { name: '问题', exact: true })
  for (const name of ['Vue', 'Angular', 'React']) {
    const previous = await draft.elementHandle()
    await framework.selectOption({ label: name })
    await expect(draft).toHaveValue('共享草稿')
    expect(await draft.evaluate((element, oldElement) => element !== oldElement, previous)).toBe(true)
    await expect(draft).toHaveAttribute('placeholder', '输入问题')
    await expect(preview.getByRole('button', { name: '发送' })).toBeDisabled()
    await expect(preview.getByRole('button', { name: '清空' })).toBeEnabled()
    await expect(preview.locator('[data-part="header"]')).toHaveText('消息标题')
    const footerPart = preview.locator('[data-part="footer"]')
    await expect(footerPart).toHaveText('消息说明')
    await footer.clear()
    await expect(footerPart).toHaveCount(0)
    await footer.fill('消息说明')
  }

  await page.getByLabel('禁用提交').uncheck()
  await preview.getByRole('button', { name: '发送' }).click()
  await expect(logs.getByRole('listitem')).toHaveText(['submit{"value":"共享草稿"}'])

  await framework.evaluate((select: HTMLSelectElement) => {
    for (const name of ['angular', 'vue']) {
      select.value = name
      select.dispatchEvent(new Event('change', { bubbles: true }))
    }
  })
  await expect(framework).toHaveValue('vue')
  await expect(draft).toHaveValue('共享草稿')
  await preview.getByRole('button', { name: '发送' }).click()
  await expect(logs.getByRole('listitem')).toHaveText(['submit{"value":"共享草稿"}'])
  await expect(page).toHaveURL((url) => url.pathname === '/sender.html')
})

for (const framework of ['Vue', 'React', 'Angular']) {
  test.describe(framework, () => {
    test('Sender 配置面板控制候选回传、外部值和提交清空', async ({ page }) => {
      await openPlayground(page, framework)
      const draft = page.getByRole('textbox', { name: '消息', exact: true })
      const external = page.getByLabel('外部 value')
      const policy = page.getByLabel('编辑回传')
      const log = page.getByRole('list', { name: '事件记录' })
      await page.getByLabel('底部显示字数').check()
      const footer = page.locator('#sender-preview [data-part="footer"]')
      await expect(footer).toHaveText('字数 0')
      await page.getByLabel('底部内容').fill('草稿')
      await external.fill('A')
      await expect(draft).toHaveValue('A')
      await expect(footer).toHaveText('草稿 · 字数 1')
      await expect(log.getByRole('listitem')).toHaveCount(0)
      await policy.selectOption('reject')
      await draft.fill('AB')
      await expect(draft).toHaveValue('A')
      await expect(footer).toHaveText('草稿 · 字数 1')
      await draft.press('Enter')
      await expect(log.getByRole('listitem')).toHaveCount(2)
      await expect(log.getByRole('listitem').last()).toContainText('"value":"A"')
      await policy.selectOption('uppercase')
      await draft.fill('ß')
      await expect(draft).toHaveValue('SS')
      await expect(footer).toHaveText('草稿 · 字数 2')
      await page.getByLabel('提交后清空').check()
      await page.getByRole('button', { name: '发送', exact: true }).click()
      await expect(draft).toHaveValue('')
      await expect(footer).toHaveText('草稿 · 字数 0')
      await expect(log.getByRole('listitem')).toHaveCount(4)
    })

    test('Sender 动态选项与非受控实例重建', async ({ page }) => {
      await openPlayground(page, framework)
      await page.getByLabel('值模式').selectOption('uncontrolled')
      const draft = page.getByRole('textbox', { name: '消息', exact: true })
      await page.getByLabel('底部显示字数').check()
      const footer = page.locator('#sender-preview [data-part="footer"]')
      await draft.fill('原🙂稿')
      await expect(footer).toHaveText('字数 3')
      await page.getByLabel('初始 defaultValue').fill('新初值')
      await expect(draft).toHaveValue('原🙂稿')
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
      await expect(footer).toHaveText('字数 0')
      await page.getByLabel('底部显示字数').uncheck()
      await expect(footer).toHaveCount(0)
      await expect(clear).toHaveCount(0)
      await page.getByLabel('输入框名称').fill('提问')
      await page.getByLabel('占位文本').fill('请输入提问')
      await expect(page.getByRole('textbox', { name: '提问', exact: true })).toHaveAttribute(
        'placeholder',
        '请输入提问',
      )
      await page.getByLabel('禁用组件').check()
      await expect(page.getByRole('textbox', { name: '提问', exact: true })).toBeDisabled()
      await page.getByLabel('主按钮显示停止').check()
      const stop = page.getByRole('button', { name: '停止', exact: true })
      await expect(stop).toBeDisabled()
      await page.getByLabel('禁用组件').uncheck()
      await stop.click()
      const events = page.getByRole('list', { name: '事件记录' }).getByRole('listitem')
      await expect(events.last()).toHaveText('stop')
    })
  })
}

test('Sender 非受控原生输入后立即提交本次草稿', async ({ page }) => {
  await openPlayground(page)
  await page.getByLabel('值模式').selectOption('uncontrolled')
  await page.getByLabel('初始 defaultValue').fill('旧草稿')
  await page.getByRole('button', { name: '重新初始化' }).click()
  const draft = page.getByRole('textbox', { name: '消息', exact: true })
  await expect(draft).toHaveValue('旧草稿')
  await draft.evaluate((element: HTMLTextAreaElement) => {
    element.value = '  新草稿  '
    element.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }))
    element.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, composed: true, cancelable: true }),
    )
  })

  await expect(draft).toHaveValue('  新草稿  ')
  const records = page.getByRole('list', { name: '事件记录' }).getByRole('listitem')
  await expect(records).toHaveCount(2)
  await expect(records.first()).toContainText('"value":"  新草稿  ","previousValue":"旧草稿"')
  await expect(records.last()).toContainText('{"value":"  新草稿  "}')
})

test.describe('Sender 编辑布局', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1160, height: 800 })
    await openPlayground(page)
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

test('Sender 按编辑框实际字号和布局宽度折行', async ({ page }) => {
  await openPlayground(page)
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

test('Sender 体验页可以读取和配置多行草稿', async ({ page }) => {
  await openPlayground(page)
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

test('Sender 的样式不会覆盖正式 Sender 和主题主色', async ({ page }) => {
  await openPlayground(page)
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

test('Sender 仅缩小字距时也会恢复横排', async ({ page }) => {
  await openPlayground(page)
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
