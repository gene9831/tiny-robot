import { createSenderBinding } from '@opentiny/tiny-robot-core'
import { connectSenderEditor } from '@opentiny/tiny-robot-web'

/** @typedef {import('@opentiny/tiny-robot-web').SenderProps} SenderProps */
/** @typedef {import('@opentiny/tiny-robot-web').SenderEvents} SenderEvents */
/** @typedef {{ [Event in keyof SenderEvents]?: (...args: SenderEvents[Event]) => void }} SenderListeners */

/**
 * @param {Document} document
 * @param {string} label
 */
function createButton(document, label) {
  const button = document.createElement('button')
  button.type = 'button'
  button.textContent = label
  return button
}

/**
 * @param {HTMLElement} container
 * @param {SenderProps} initialProps
 * @param {SenderListeners} listeners
 */
export function mountSender(container, initialProps = {}, listeners = {}) {
  const { value, defaultValue, disabled, submitDisabled, ...initialPresentation } = { ...initialProps }
  let presentation = initialPresentation
  const { valueChange, submit: onSubmit, stop: onStop } = listeners
  const controller = createSenderBinding({
    value,
    defaultValue,
    disabled,
    submitDisabled,
    onValueChange: valueChange,
    onSubmit,
  })

  const document = container.ownerDocument
  const root = document.createElement('div')
  root.className = 'tr-sender'
  root.dataset.layout = 'auto'
  const input = document.createElement('textarea')
  input.dataset.part = 'input'
  input.rows = 1
  const actions = document.createElement('div')
  actions.dataset.part = 'actions'
  root.append(input, actions)

  const clear = createButton(document, '清空')
  const submit = createButton(document, '发送')
  submit.dataset.part = 'submit'
  const stop = createButton(document, '停止')
  stop.dataset.part = 'stop'
  actions.append(submit)

  const editor = connectSenderEditor(input, {
    read: controller.getSnapshot,
    input: controller.input,
    submit: controller.submit,
    clear: controller.clear,
  })

  const buttonListeners = new AbortController()
  const options = { signal: buttonListeners.signal }
  clear.addEventListener('click', editor.clear, options)
  submit.addEventListener('click', editor.submit, options)
  stop.addEventListener(
    'click',
    () => {
      if (presentation.primaryAction === 'stop' && !controller.getSnapshot().disabled) onStop?.()
    },
    options,
  )

  function renderSnapshot() {
    const { disabled, canSubmit, canClear } = controller.getSnapshot()
    input.disabled = disabled
    renderClear(canClear)
    submit.disabled = !canSubmit
    stop.disabled = disabled
    editor.sync()
  }

  function renderProps() {
    input.setAttribute('aria-label', presentation.label ?? '消息')
    input.placeholder = presentation.placeholder ?? ''
    const primary = presentation.primaryAction === 'stop' ? stop : submit
    if (actions.lastElementChild !== primary) actions.lastElementChild?.replaceWith(primary)
    renderClear(controller.getSnapshot().canClear)
  }

  /** @param {boolean} canClear */
  function renderClear(canClear) {
    if (presentation.clearable && canClear) {
      if (!clear.parentNode) actions.prepend(clear)
    } else {
      clear.remove()
    }
  }

  const unsubscribe = controller.subscribe(renderSnapshot)
  renderProps()
  renderSnapshot()
  container.append(root)

  return {
    /** @param {Omit<SenderProps, 'defaultValue'>} patch */
    update(patch) {
      const ownPatch = { ...patch }
      const { value, disabled, submitDisabled, ...viewPatch } = ownPatch
      controller.patch({
        ...(Object.hasOwn(ownPatch, 'value') && { value }),
        ...(Object.hasOwn(ownPatch, 'disabled') && { disabled }),
        ...(Object.hasOwn(ownPatch, 'submitDisabled') && { submitDisabled }),
      })
      presentation = { ...presentation, ...viewPatch }
      renderProps()
    },
    destroy() {
      buttonListeners.abort()
      editor.destroy()
      unsubscribe()
      controller.destroy()
      root.remove()
    },
  }
}
