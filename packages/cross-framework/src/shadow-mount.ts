/// <reference types="vite/client" />

export function getReactMount(css: string) {
  const host = document.getElementById('app')!
  if (!new URLSearchParams(location.search).has('shadow')) return host

  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  const mount = document.createElement('div')
  style.textContent = css
  shadow.append(style, mount)
  return mount
}
