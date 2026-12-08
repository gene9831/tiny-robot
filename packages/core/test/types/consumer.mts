import { createSender, createSenderBinding, deriveSenderSnapshot, transitionSender } from '@opentiny/tiny-robot-core'
import type {
  ReadableStore,
  SenderAction,
  SenderBinding,
  SenderBindingConfig,
  SenderBindingOptions,
  SenderChange,
  SenderController,
  SenderEvent,
  SenderInputs,
  SenderOptions,
  SenderSnapshot,
  SenderSnapshotInputs,
  SenderState,
  SenderSubmit,
} from '@opentiny/tiny-robot-core'

const senderOptions: SenderOptions = {
  value: undefined,
  onValueChange(change: SenderChange) {
    const reason: 'input' | 'clear' = change.context.reason
    void reason
    // @ts-expect-error Event context fields are read-only.
    change.context.reason = 'input'
  },
  onSubmit(submission: SenderSubmit) {
    const submittedText: string = submission.value
    void submittedText
    // @ts-expect-error Submission payloads are read-only.
    submission.value = 'Changed'
  },
}
const sender: SenderController = createSender(senderOptions)
const senderReadable: ReadableStore<SenderSnapshot> = sender
const senderValue: string = senderReadable.getSnapshot().value
void senderValue
const unsubscribeSnapshot = senderReadable.subscribe((snapshot) => {
  const observed: SenderSnapshot = snapshot
  void observed
})
unsubscribeSnapshot()
const unsubscribeCanSubmit = senderReadable.subscribe(
  (snapshot) => snapshot.canSubmit,
  (value, previousValue) => {
    const selection: [boolean, boolean] = [value, previousValue]
    void selection
  },
)
unsubscribeCanSubmit()
// @ts-expect-error Listeners receive the type selected from the snapshot.
senderReadable.subscribe((snapshot) => snapshot.canSubmit, (value: string) => void value)
const senderPatch: Partial<SenderInputs> = {
  value: undefined,
  disabled: undefined,
  submitDisabled: undefined,
  onValueChange: undefined,
  onSubmit: undefined,
}
const acceptedPatch: boolean = sender.patch(senderPatch)
void acceptedPatch
sender.input('Hello')
sender.clear()
sender.submit()
// @ts-expect-error The typed draft input is a string or undefined.
sender.patch({ value: null })
// @ts-expect-error Sender's typed draft input is a string.
sender.patch({ value: 42 })
// @ts-expect-error Sender's typed operation flags are boolean.
sender.patch({ disabled: 'false' })
// @ts-expect-error Sender inputs require text.
sender.input(42)
// @ts-expect-error Initialization is not a mutable input.
sender.patch({ defaultValue: 'Changed' })
// @ts-expect-error Sender snapshots are read-only.
senderReadable.getSnapshot().submitDisabled = true

const projectedSender: SenderSnapshot = deriveSenderSnapshot({ value: 'Hello', submitDisabled: undefined })
void projectedSender.canSubmit
void projectedSender.canClear
// @ts-expect-error Pure projections preserve the read-only snapshot contract.
projectedSender.value = 'Changed'
// @ts-expect-error Sender projection requires an effective text value.
deriveSenderSnapshot({ submitDisabled: true })

const state: SenderState = { value: 'Hello' }
const snapshotInputs: SenderSnapshotInputs = state
const action: SenderAction = { type: 'input', text: 'Hello again' }
const { nextState, events } = transitionSender(snapshotInputs, action)
const senderEvents: readonly SenderEvent[] = events
void nextState.value
void senderEvents
// @ts-expect-error External input synchronization belongs to the controller.
transitionSender(state, { type: 'sync', patch: { value: '' } })

const bindingOptions: SenderBindingOptions = { defaultValue: 'Initial draft' }
const bindingConfig: SenderBindingConfig = { warn: (message) => void message }
const binding: SenderBinding = createSenderBinding(bindingOptions, bindingConfig)
const bindingStore: ReadableStore<SenderSnapshot> = binding
const accepted: boolean = binding.update({ disabled: false })
void bindingStore
void accepted
const patched: boolean = binding.patch({ disabled: undefined })
void patched
// @ts-expect-error A binding only reads its default value at creation.
binding.update({ defaultValue: 'Changed' })
binding.destroy()
