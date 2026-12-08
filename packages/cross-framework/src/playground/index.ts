import type { SenderEvents } from '@opentiny/tiny-robot-web'
import '@opentiny/tiny-robot-web/styles.css'
import senderStyles from '@opentiny/tiny-robot-web/styles.css?inline'
import { getDemoMount } from '../shadow-mount'
import './playground.css'
import pageStyles from './playground.css?inline'
import type { SenderPreview, SenderPreviewOptions } from './types'

const loadPreview = {
  angular: () => import('./angular'),
  react: () => import('./react'),
  vue: () => import('./vue'),
}

const root = getDemoMount(senderStyles + pageStyles)
const framework = root.querySelector<HTMLSelectElement>('#framework')!
const settings = root.querySelector<HTMLFormElement>('#settings')!
const frame = root.querySelector<HTMLElement>('#sender-preview')!
const status = root.querySelector<HTMLElement>('#preview-status')!
const narrow = root.querySelector<HTMLInputElement>('#narrow')!
const controlledSettings = root.querySelector<HTMLElement>('#controlled-settings')!
const uncontrolledSettings = root.querySelector<HTMLElement>('#uncontrolled-settings')!
const resetSender = root.querySelector<HTMLButtonElement>('#reset-sender')!
const effectiveDraft = root.querySelector<HTMLElement>('#effective-draft')!
const events = root.querySelector<HTMLOListElement>('#events')!
const emptyEvents = root.querySelector<HTMLElement>('#empty-events')!
const clearEvents = root.querySelector<HTMLButtonElement>('#clear-events')!

function field<T extends HTMLElement>(name: string): T {
  return settings.querySelector<T>(`[name="${name}"]`)!
}

const mode = field<HTMLSelectElement>('mode')
const value = field<HTMLTextAreaElement>('value')
const defaultValue = field<HTMLTextAreaElement>('defaultValue')
const policy = field<HTMLSelectElement>('policy')
const clearOnSubmit = field<HTMLInputElement>('clearOnSubmit')
const disabled = field<HTMLInputElement>('disabled')
const submitDisabled = field<HTMLInputElement>('submitDisabled')
const clearable = field<HTMLInputElement>('clearable')
const stop = field<HTMLInputElement>('stop')
const label = field<HTMLInputElement>('label')
const placeholder = field<HTMLInputElement>('placeholder')
const header = field<HTMLInputElement>('header')
const footer = field<HTMLInputElement>('footer')
const showCharacterCount = field<HTMLInputElement>('showCharacterCount')

let activePreview: SenderPreview | undefined

function readOptions(): SenderPreviewOptions {
  return {
    props: {
      value: mode.value === 'controlled' ? value.value : undefined,
      defaultValue: defaultValue.value,
      disabled: disabled.checked,
      submitDisabled: submitDisabled.checked,
      clearable: clearable.checked,
      primaryAction: stop.checked ? 'stop' : 'submit',
      label: label.value,
      placeholder: placeholder.value,
    },
    slots: { header: header.value, footer: footer.value },
    showCharacterCount: showCharacterCount.checked,
  }
}

function showDraft(text: string) {
  value.value = text
  effectiveDraft.textContent = JSON.stringify(text)
}

function updateEventDisplay() {
  emptyEvents.hidden = events.childElementCount > 0
  clearEvents.hidden = !emptyEvents.hidden
}

function record<Event extends keyof SenderEvents>(name: Event, ...args: SenderEvents[Event]) {
  const item = document.createElement('li')
  const eventName = document.createElement('strong')
  eventName.textContent = name
  item.append(eventName)
  if (args.length) {
    const payload = document.createElement('code')
    payload.textContent = JSON.stringify(args[0])
    item.append(payload)
  }
  events.append(item)
  updateEventDisplay()
}

function resetEvents() {
  events.replaceChildren()
  updateEventDisplay()
}

async function showPreview() {
  activePreview?.destroy()
  activePreview = undefined
  const host = document.createElement('div')
  frame.replaceChildren(host)
  const selected = framework.value as keyof typeof loadPreview
  const isCurrent = () => frame.firstElementChild === host

  resetEvents()
  status.textContent = '正在加载预览…'
  status.hidden = false

  try {
    const { mountPreview } = await loadPreview[selected]()
    if (!isCurrent()) return

    const initialOptions = readOptions()
    if (initialOptions.props.value === undefined) showDraft(initialOptions.props.defaultValue ?? '')

    const preview = await mountPreview(host, initialOptions, {
      valueChange(change) {
        if (!isCurrent()) return
        record('valueChange', change)
        if (mode.value === 'uncontrolled') {
          showDraft(change.value)
        } else if (policy.value !== 'reject') {
          showDraft(policy.value === 'uppercase' ? change.value.toUpperCase() : change.value)
          activePreview?.update(readOptions())
        }
      },
      submit(submission) {
        if (!isCurrent()) return
        record('submit', submission)
        if (mode.value === 'controlled' && clearOnSubmit.checked) {
          showDraft('')
          activePreview?.update(readOptions())
        }
      },
      stop() {
        if (isCurrent()) record('stop')
      },
    })
    if (!isCurrent()) {
      preview.destroy()
      return
    }

    activePreview = preview
    preview.update(readOptions())
    status.hidden = true
  } catch (error) {
    if (!isCurrent()) return
    status.textContent = '预览加载失败。切换框架后可重试。'
    console.error(error)
  }
}

framework.addEventListener('change', () => void showPreview())
mode.addEventListener('change', () => {
  controlledSettings.hidden = mode.value === 'uncontrolled'
  uncontrolledSettings.hidden = !controlledSettings.hidden
  void showPreview()
})
settings.addEventListener('submit', (event) => event.preventDefault())
settings.addEventListener('input', ({ target }) => {
  if (target === mode || target === policy || target === clearOnSubmit) return
  if (target === value) showDraft(value.value)
  activePreview?.update(readOptions())
})
resetSender.addEventListener('click', () => void showPreview())
narrow.addEventListener('change', () => {
  frame.dataset.narrow = String(narrow.checked)
})
clearEvents.addEventListener('click', resetEvents)

void showPreview()
