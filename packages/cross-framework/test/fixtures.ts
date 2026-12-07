import { expect, test as base } from '@playwright/test'

export { expect }

export const test = base.extend<{ shadowMount: void }>({
  shadowMount: [
    async ({ page }, use, { project }) => {
      const inShadow = project.name === 'chromium-shadow'
      if (inShadow) {
        await page.addInitScript(() => {
          const url = new URL(location.href)
          if (url.pathname !== '/react.html' && url.pathname !== '/sender-react.html') return
          url.searchParams.set('shadow', '')
          history.replaceState(history.state, '', url)
        })
      }

      await use()

      if (inShadow && ['/react.html', '/sender-react.html'].includes(new URL(page.url()).pathname)) {
        expect(await page.locator('#app').evaluate((host) => host.shadowRoot?.mode)).toBe('open')
      }
    },
    { auto: true },
  ],
})
