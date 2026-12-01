import core = require('@opentiny/tiny-robot-core')

const sender: core.SenderController = core.createSender({ value: undefined })
const senderSnapshot: core.SenderSnapshot = sender.getSnapshot()
const canSubmit: boolean = senderSnapshot.canSubmit
void canSubmit
sender.submit()
sender.updateInputs({ value: undefined, onSubmit: undefined, submitDisabled: undefined })
sender.destroy()
