import { Activity, StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Sender, useStoreSnapshot } from '@opentiny/tiny-robot-react'
import { createScenario } from './scenario'
import { SenderCommandFixture } from './react-sender-command-fixture'
import { getDemoMount } from './shadow-mount'
import pageStyles from './page.css?inline'

const scenario = createScenario()
window.fixture = scenario

function BorrowedDraft() {
  const snapshot = useStoreSnapshot(scenario.borrowed)
  return <div data-demo="borrowed">{snapshot.value}</div>
}

function App() {
  const [state, setState] = useState(scenario.getSnapshot)
  useEffect(() => {
    const refresh = () => setState(scenario.getSnapshot())
    const unsubscribe = scenario.subscribe(refresh)
    refresh()
    return unsubscribe
  }, [])
  const contents = (
    <>
      <section>
        <Sender
          value={state.value}
          defaultValue={state.defaultValue}
          disabled={state.disabled}
          submitDisabled={state.submitDisabled}
          primaryAction={state.primaryAction}
          clearable={state.clearable}
          header={state.header}
          footer={state.footer}
          onValueChange={scenario.edit}
          onSubmit={scenario.submit}
          onStop={scenario.stop}
        />
      </section>
      {state.currentSubmission && <pre data-demo="submission">{state.currentSubmission}</pre>}
      {state.queue.length > 0 && <p role="status">已排队 {state.queue.length} 条</p>}
      {state.queue.length > 0 && state.primaryAction === 'submit' && (
        <button type="button" onClick={scenario.resumeQueue}>
          继续队列
        </button>
      )}
      {scenario.testing && (
        <>
          <section>
            <Sender label="第二条消息" defaultValue="独立文本" />
          </section>
          <BorrowedDraft />
        </>
      )}
    </>
  )
  return (
    <main>
      <h1>React 纯文本组件原型</h1>
      {new URLSearchParams(location.search).has('activity') ? (
        <Activity mode={state.active ? 'visible' : 'hidden'}>{contents}</Activity>
      ) : (
        state.active && contents
      )}
    </main>
  )
}

const sequence = new URLSearchParams(location.search).get('nativeSequence')
createRoot(getDemoMount(pageStyles)).render(
  <StrictMode>
    {sequence === 'layout' || sequence === 'reentrant' || sequence === 'controlled' ? (
      <SenderCommandFixture sequence={sequence} />
    ) : (
      <App />
    )}
  </StrictMode>,
)
