/// <reference types="vite/client" />

export function getDemoMount(css: string, host = document.getElementById('app')!) {
  if (!new URLSearchParams(location.search).has('shadow')) return host

  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  const mount = document.createElement('div')
  style.textContent = css
  mount.append(...Array.from(host.childNodes))
  shadow.append(style, mount)
  return mount
}
