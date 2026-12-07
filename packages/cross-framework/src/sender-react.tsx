import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Sender } from '@opentiny/tiny-robot-react'
import type { SenderChange, SenderSubmit } from '@opentiny/tiny-robot-core'
import '@opentiny/tiny-robot-web/styles.css'
import './sender-react.css'
import { getReactMount } from './shadow-mount'
import { SenderCommandFixture } from './react-sender-command-fixture'
import senderStyles from '@opentiny/tiny-robot-web/styles.css?inline'
import pageStyles from './sender-react.css?inline'

type Entry =
  { name: 'onValueChange'; payload: SenderChange } | { name: 'onSubmit'; payload: SenderSubmit } | { name: 'onStop' }

function Playground() {
  const [controlled, setControlled] = useState(true)
  const [value, setValue] = useState('')
  const [defaultValue, setDefaultValue] = useState('')
  const [generation, setGeneration] = useState(0)
  const [policy, setPolicy] = useState('accept')
  const [clearOnSubmit, setClearOnSubmit] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [submitDisabled, setSubmitDisabled] = useState(false)
  const [clearable, setClearable] = useState(false)
  const [stop, setStop] = useState(false)
  const [label, setLabel] = useState('消息')
  const [placeholder, setPlaceholder] = useState('输入消息…')
  const [narrow, setNarrow] = useState(false)
  const [events, setEvents] = useState<Entry[]>([])

  function record(event: Entry) {
    setEvents((previous) => [...previous, event])
  }

  function resetInstance(nextControlled: boolean) {
    setControlled(nextControlled)
    if (!nextControlled) setValue(defaultValue)
    setGeneration((previous) => previous + 1)
    setEvents([])
  }

  function change(event: SenderChange) {
    record({ name: 'onValueChange', payload: event })
    if (!controlled || policy !== 'reject') {
      setValue(controlled && policy === 'uppercase' ? event.value.toUpperCase() : event.value)
    }
  }

  function submit(event: SenderSubmit) {
    record({ name: 'onSubmit', payload: event })
    if (controlled && clearOnSubmit) setValue('')
  }

  return (
    <main>
      <header>
        <h1>Sender 交互示例</h1>
        <span>React</span>
      </header>
      <div className="layout">
        <aside aria-label="配置面板">
          <h2>配置面板</h2>
          <fieldset>
            <legend>草稿</legend>
            <label>
              值模式
              <select
                value={controlled ? 'controlled' : 'uncontrolled'}
                onChange={(e) => resetInstance(e.target.value === 'controlled')}
              >
                <option value="controlled">受控</option>
                <option value="uncontrolled">非受控</option>
              </select>
            </label>
            {controlled ? (
              <>
                <label>
                  外部 value
                  <textarea rows={2} value={value} onChange={(e) => setValue(e.target.value)} />
                </label>
                <label>
                  编辑回传
                  <select value={policy} onChange={(e) => setPolicy(e.target.value)}>
                    <option value="accept">接受原文</option>
                    <option value="reject">拒绝修改</option>
                    <option value="uppercase">转成大写</option>
                  </select>
                </label>
                <label>
                  <input type="checkbox" checked={clearOnSubmit} onChange={(e) => setClearOnSubmit(e.target.checked)} />
                  提交后清空
                </label>
              </>
            ) : (
              <>
                <label>
                  初始 defaultValue
                  <textarea rows={2} value={defaultValue} onChange={(e) => setDefaultValue(e.target.value)} />
                </label>
                <button type="button" onClick={() => resetInstance(false)}>
                  重新初始化
                </button>
              </>
            )}
          </fieldset>
          <fieldset>
            <legend>操作</legend>
            <label>
              <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
              禁用组件
            </label>
            <label>
              <input type="checkbox" checked={submitDisabled} onChange={(e) => setSubmitDisabled(e.target.checked)} />
              禁用提交
            </label>
            <label>
              <input type="checkbox" checked={clearable} onChange={(e) => setClearable(e.target.checked)} />
              启用清空按钮
            </label>
            <label>
              <input type="checkbox" checked={stop} onChange={(e) => setStop(e.target.checked)} />
              主按钮显示停止
            </label>
          </fieldset>
          <fieldset>
            <legend>编辑区</legend>
            <label>
              输入框名称
              <input value={label} onChange={(e) => setLabel(e.target.value)} />
            </label>
            <label>
              占位文本
              <input value={placeholder} onChange={(e) => setPlaceholder(e.target.value)} />
            </label>
          </fieldset>
        </aside>
        <div className="preview">
          <section aria-label="组件预览">
            <div className="preview-heading">
              <h2>组件预览</h2>
              <label>
                <input type="checkbox" checked={narrow} onChange={(e) => setNarrow(e.target.checked)} />
                窄容器
              </label>
            </div>
            <div className="sender-frame" data-narrow={narrow}>
              <Sender
                key={generation}
                value={controlled ? value : undefined}
                defaultValue={defaultValue}
                disabled={disabled}
                submitDisabled={submitDisabled}
                clearable={clearable}
                primaryAction={stop ? 'stop' : 'submit'}
                label={label || '消息'}
                placeholder={placeholder}
                onValueChange={change}
                onSubmit={submit}
                onStop={() => record({ name: 'onStop' })}
              />
            </div>
            <p className="preview-hint">输入长句或按 Shift+Enter 换行，删短后按钮回到右侧。</p>
            <p className="draft">
              有效草稿 <code>{JSON.stringify(value)}</code>
            </p>
          </section>
          <section>
            <div className="log-heading">
              <h2>事件记录</h2>
              {events.length > 0 && (
                <button type="button" onClick={() => setEvents([])}>
                  清除记录
                </button>
              )}
            </div>
            <ol aria-label="事件记录">
              {events.map((event, index) => (
                <li key={index}>
                  <strong>{event.name}</strong>
                  {'payload' in event && <code>{JSON.stringify(event.payload)}</code>}
                </li>
              ))}
            </ol>
            {events.length === 0 && <p className="empty">暂无交互事件</p>}
          </section>
        </div>
      </div>
    </main>
  )
}

const sequence = new URLSearchParams(location.search).get('nativeSequence')

createRoot(getReactMount(senderStyles + pageStyles)).render(
  <StrictMode>
    {sequence === 'layout' || sequence === 'reentrant' || sequence === 'controlled' ? (
      <SenderCommandFixture sequence={sequence} />
    ) : (
      <Playground />
    )}
  </StrictMode>,
)
