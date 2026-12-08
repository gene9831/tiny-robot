<script setup lang="ts">
import type { SenderBinding } from '@opentiny/tiny-robot-core'
import { connectSenderEditor, type SenderEditorConnection } from '@opentiny/tiny-robot-web'
import { nextTick, onMounted, onScopeDispose, useTemplateRef } from 'vue'

const { controller, syncInputs } = defineProps<{
  controller: SenderBinding
  syncInputs: () => void
  label: string
  placeholder: string
  disabled: boolean
}>()

const textarea = useTemplateRef<HTMLTextAreaElement>('textarea')
let editor: SenderEditorConnection | undefined
let unsubscribe: (() => void) | undefined

onMounted(() => {
  const connection = connectSenderEditor(textarea.value!, {
    read: controller.getSnapshot,
    input(text) {
      syncInputs()
      controller.input(text)
    },
    submit() {
      syncInputs()
      controller.submit()
    },
    clear() {
      syncInputs()
      controller.clear()
    },
    scheduleSync(sync) {
      void nextTick(sync)
    },
  })
  editor = connection
  unsubscribe = controller.subscribe(
    ({ value }) => value,
    () => {
      void nextTick(connection.sync)
    },
  )
})

onScopeDispose(() => {
  unsubscribe?.()
  editor?.destroy()
})

defineExpose({
  clear: () => editor?.clear(),
  submit: () => editor?.submit(),
})
</script>

<template>
  <textarea
    ref="textarea"
    data-part="input"
    rows="1"
    :aria-label="label"
    :placeholder="placeholder"
    :disabled="disabled"
  ></textarea>
</template>
