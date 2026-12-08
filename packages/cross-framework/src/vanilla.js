// @ts-check
import { mountSender } from '@opentiny/tiny-robot-vanilla'
import { createScenario } from './scenario.js'
import { getDemoMount } from './shadow-mount'
import pageStyles from './page.css?inline'

const mount = getDemoMount(pageStyles)

/** @typedef {import('./scenario.js').ScenarioState} ScenarioState */

/** @param {string} id */
function getHost(id) {
  const element = mount.querySelector('#' + id)
  if (!(element instanceof HTMLElement)) throw new Error(`Missing Vanilla demo element: ${id}`)
  return element
}

const scenario = createScenario()
window.fixture = scenario

const container = getHost('scenario')
const senderHost = getHost('sender')
const submission = getHost('submission')
const queueStatus = getHost('queue-status')
const resumeButton = getHost('resume-queue')
const secondaryHost = getHost('secondary-sender')
const borrowedHost = getHost('borrowed')
resumeButton.addEventListener('click', scenario.resumeQueue)

/** @param {ScenarioState} state */
function senderProps(state) {
  const { value, disabled, submitDisabled, primaryAction, clearable } = state
  return { value, disabled, submitDisabled, primaryAction, clearable }
}

function mountTestContent() {
  if (!scenario.testing) return
  secondaryHost.hidden = false
  borrowedHost.hidden = false
  const secondary = mountSender(secondaryHost, { label: '第二条消息', defaultValue: '独立文本' })

  function renderBorrowed() {
    borrowedHost.textContent = scenario.borrowed.getSnapshot().value
  }
  const unsubscribe = scenario.borrowed.subscribe(renderBorrowed)
  renderBorrowed()

  return () => {
    secondary.destroy()
    unsubscribe()
    borrowedHost.replaceChildren()
  }
}

/** @param {ScenarioState} state */
function mountScenario(state) {
  const sender = mountSender(
    senderHost,
    { ...senderProps(state), defaultValue: state.defaultValue },
    {
      valueChange: scenario.edit,
      submit: scenario.submit,
      stop: scenario.stop,
    },
  )
  const destroyTestContent = mountTestContent()

  return {
    /** @param {ScenarioState} next */
    update(next) {
      sender.update(senderProps(next))
    },
    destroy() {
      sender.destroy()
      destroyTestContent?.()
    },
  }
}

/** @type {ReturnType<typeof mountScenario> | undefined} */
let mounted

function render() {
  const state = scenario.getSnapshot()
  container.hidden = !state.active
  if (!state.active) {
    mounted?.destroy()
    mounted = undefined
    return
  }
  if (mounted) mounted.update(state)
  else mounted = mountScenario(state)

  submission.textContent = state.currentSubmission
  submission.hidden = !state.currentSubmission

  const hasQueue = state.queue.length > 0
  queueStatus.hidden = !hasQueue
  queueStatus.textContent = hasQueue ? `已排队 ${state.queue.length} 条` : ''
  resumeButton.hidden = !hasQueue || state.primaryAction !== 'submit'
}

scenario.subscribe(render)
render()
