<script setup lang="ts">
import { createSenderBinding } from '@opentiny/tiny-robot-core'
import type { SenderEvents, SenderProps } from '@opentiny/tiny-robot-web'
import { onScopeDispose, useTemplateRef, watch } from 'vue'
import { useStoreSnapshot } from '../adapter'
import SenderTextarea from './SenderTextarea.vue'

defineOptions({ name: 'TinyRobotSender' })

const props = withDefaults(defineProps<SenderProps>(), {
  defaultValue: '',
  disabled: false,
  primaryAction: 'submit',
  label: '消息',
  placeholder: '',
})

const emit = defineEmits<SenderEvents>()

const readInputs = () => ({
  value: props.value,
  disabled: props.disabled,
  submitDisabled: props.submitDisabled,
})
const controller = createSenderBinding({
  ...readInputs(),
  defaultValue: props.defaultValue,
  onValueChange: (change) => emit('valueChange', change),
  onSubmit: (submission) => emit('submit', submission),
})
const snapshot = useStoreSnapshot(controller)
const textarea = useTemplateRef<InstanceType<typeof SenderTextarea>>('textarea')

const syncInputs = () => controller.patch(readInputs())
watch(readInputs, (inputs) => controller.patch(inputs))
onScopeDispose(controller.destroy)

function stop() {
  if (!snapshot.value.disabled) emit('stop')
}
</script>

<template>
  <div class="tr-sender" data-layout="auto">
    <SenderTextarea
      ref="textarea"
      :controller="controller"
      :sync-inputs="syncInputs"
      :label="label"
      :placeholder="placeholder"
      :disabled="snapshot.disabled"
    />
    <div data-part="actions">
      <button v-if="clearable && snapshot.canClear" type="button" @click="textarea?.clear()">清空</button>
      <button
        v-if="primaryAction === 'stop'"
        type="button"
        data-part="stop"
        :disabled="snapshot.disabled"
        @click="stop"
      >
        停止
      </button>
      <button v-else type="button" data-part="submit" :disabled="!snapshot.canSubmit" @click="textarea?.submit()">
        发送
      </button>
    </div>
  </div>
</template>
