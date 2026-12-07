export interface SenderKeyEvent {
  key: string
  shiftKey?: boolean
  ctrlKey?: boolean
  metaKey?: boolean
  altKey?: boolean
  isComposing?: boolean
  keyCode?: number
  repeat?: boolean
  defaultPrevented?: boolean
}

/**
 * 根据按键与输入法状态决定 Sender 的键盘动作。此函数只做判定。
 *
 * @param event 当前按键事件，也可以传入同形的事件数据。
 * @param composing 编辑连接记录的组合输入状态。
 * @returns `submit` 表示普通 Enter，`repeat` 表示应拦截的重复 Enter，
 * `native` 表示保留浏览器、输入法或调用方对事件的处理。
 */
export function getSenderKeyAction(event: SenderKeyEvent, composing = false): 'native' | 'submit' | 'repeat' {
  if (
    event.defaultPrevented ||
    composing ||
    event.isComposing ||
    event.keyCode === 229 ||
    event.key !== 'Enter' ||
    event.shiftKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey
  )
    return 'native'
  return event.repeat ? 'repeat' : 'submit'
}

export interface SenderEditorOptions {
  read(): { readonly value: string }
  input(text: string): void
  submit(): void
  clear(): void
  /** 安排编辑框校准，默认在微任务执行。 */
  scheduleSync?(sync: () => void): void
}

export interface SenderEditorConnection {
  readonly composing: boolean
  /** 将有效草稿同步到编辑框，输入法组合期间保留正在编辑的内容。 */
  sync(): void
  submit(): void
  clear(): void
  destroy(): void
}

/**
 * 将已挂载的 textarea 连接到 Sender，统一处理输入、组合输入、键盘和选区。
 *
 * @param element 要绑定的 textarea。
 * @param options 读取当前有效草稿、执行编辑命令及安排 DOM 校准的接口。
 * @returns 编辑连接。外部值生效后调用 `sync()` 校准 DOM，卸载时调用
 * `destroy()` 解除监听并使已排队的校准失效。
 */
export function connectSenderEditor(
  element: HTMLTextAreaElement,
  options: SenderEditorOptions,
): SenderEditorConnection {
  let disposed = false
  let composing = false
  let startText = ''
  let finalCompositionText: string | undefined

  function sync() {
    if (disposed) return
    if (!composing) syncValue()
    syncLineBreak()
  }

  function syncLineBreak() {
    element.toggleAttribute('data-sender-newline', element.value.includes('\n'))
  }

  function syncValue() {
    const value = options.read().value
    if (element.value === value) return
    finalCompositionText = undefined
    const start = element.selectionStart
    const end = element.selectionEnd
    const direction = element.selectionDirection
    element.value = value
    const root = element.getRootNode()
    if ('activeElement' in root && root.activeElement === element) {
      element.setSelectionRange(Math.min(start, value.length), Math.min(end, value.length), direction)
    }
  }

  function deferSync() {
    if (options.scheduleSync) options.scheduleSync(sync)
    else queueMicrotask(sync)
  }

  function input(text: string) {
    try {
      options.input(text)
    } finally {
      deferSync()
    }
  }

  function onInput(event: Event) {
    if (composing || (event as InputEvent).isComposing) {
      syncLineBreak()
      return
    }
    const value = element.value
    if (finalCompositionText !== undefined && value === finalCompositionText) {
      finalCompositionText = undefined
      deferSync()
      return
    }
    finalCompositionText = undefined
    input(value)
  }

  function onCompositionStart() {
    composing = true
    startText = element.value
    finalCompositionText = undefined
  }

  function onCompositionEnd() {
    composing = false
    finalCompositionText = element.value
    if (element.value !== startText) input(element.value)
    else deferSync()
  }

  function submit() {
    if (disposed || composing) return
    try {
      options.submit()
    } finally {
      deferSync()
    }
  }

  function clear() {
    if (disposed) return
    composing = false
    finalCompositionText = undefined
    try {
      options.clear()
    } finally {
      deferSync()
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    const action = getSenderKeyAction(event, composing)
    if (action === 'native') return
    event.preventDefault()
    if (action === 'submit') submit()
  }

  element.addEventListener('input', onInput)
  element.addEventListener('compositionstart', onCompositionStart)
  element.addEventListener('compositionend', onCompositionEnd)
  element.addEventListener('keydown', onKeyDown)
  sync()

  return {
    get composing() {
      return composing
    },
    sync,
    submit,
    clear,
    destroy() {
      if (disposed) return
      disposed = true
      element.removeAttribute('data-sender-newline')
      element.removeEventListener('input', onInput)
      element.removeEventListener('compositionstart', onCompositionStart)
      element.removeEventListener('compositionend', onCompositionEnd)
      element.removeEventListener('keydown', onKeyDown)
    },
  }
}
