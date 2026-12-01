import { createSender, resolveSenderSnapshot } from '@opentiny/tiny-robot-core'
import type {
  ReadableStore,
  SenderChange,
  SenderController,
  SenderInputs,
  SenderOptions,
  SenderSnapshot,
  SenderSubmit,
} from '@opentiny/tiny-robot-core'

const senderOptions: SenderOptions = {
  value: undefined,
  onValueChange(change: SenderChange) {
    const reason: 'input' | 'clear' | 'submit' = change.context.reason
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
  allowEmptyTextSubmit: undefined,
  onValueChange: undefined,
  onSubmit: undefined,
}
sender.updateInputs(senderPatch)
sender.input('Hello')
sender.clear()
sender.submit()
// @ts-expect-error The typed draft input is a string or undefined.
sender.updateInputs({ value: null })
// @ts-expect-error Sender's typed draft input is a string.
sender.updateInputs({ value: 42 })
// @ts-expect-error Sender's typed operation flags are boolean.
sender.updateInputs({ disabled: 'false' })
// @ts-expect-error Sender inputs require text.
sender.input(42)
// @ts-expect-error Initialization is not a mutable input.
sender.updateInputs({ defaultValue: 'Changed' })
// @ts-expect-error Sender snapshots are read-only.
senderReadable.getSnapshot().submitDisabled = true

const projectedSender: SenderSnapshot = resolveSenderSnapshot({ value: 'Hello', submitDisabled: undefined })
void projectedSender.canSubmit
void projectedSender.canClear
// @ts-expect-error Pure projections preserve the read-only snapshot contract.
projectedSender.value = 'Changed'
// @ts-expect-error Sender projection requires an effective text value.
resolveSenderSnapshot({ submitDisabled: true })
