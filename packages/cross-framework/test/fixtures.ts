import { expect, test as base } from '@playwright/test'

export { expect }

const senderPages = ['/angular.html', '/react.html', '/sender.html', '/vanilla.html', '/vue.html']

export const test = base.extend<{ shadowMount: void }>({
  shadowMount: [
    async ({ page }, use, { project }) => {
      const inShadow = project.name === 'chromium-shadow'
      if (inShadow) {
        await page.addInitScript((paths) => {
          const url = new URL(location.href)
          if (!paths.includes(url.pathname)) return
          url.searchParams.set('shadow', '')
          history.replaceState(history.state, '', url)
        }, senderPages)
      }

      await use()

      if (inShadow && senderPages.includes(new URL(page.url()).pathname)) {
        expect(await page.locator('#app').evaluate((host) => host.shadowRoot?.mode)).toBe('open')
      }
    },
    { auto: true },
  ],
})
