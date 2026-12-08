<script setup lang="ts">
import { Sender, useStoreSnapshot } from '@opentiny/tiny-robot-vue'
import type { Scenario } from '../scenario.js'
import BorrowedDraft from './BorrowedDraft.vue'

const props = defineProps<{ scenario: Scenario }>()
const state = useStoreSnapshot(props.scenario)
</script>

<template>
  <main>
    <h1>Vue 组件原型</h1>
    <template v-if="state.active">
      <section>
        <Sender
          :value="state.value"
          :default-value="state.defaultValue"
          :disabled="state.disabled"
          :submit-disabled="state.submitDisabled"
          :primary-action="state.primaryAction"
          :clearable="state.clearable"
          @value-change="scenario.edit"
          @submit="scenario.submit"
          @stop="scenario.stop"
        >
          <template v-if="state.header" #header>{{ state.header }}</template>
          <template v-if="state.footer" #footer>{{ state.footer }}</template>
        </Sender>
      </section>
      <pre v-if="state.currentSubmission" data-demo="submission">{{ state.currentSubmission }}</pre>
      <p v-if="state.queue.length" role="status">已排队 {{ state.queue.length }} 条</p>
      <button v-if="state.queue.length && state.primaryAction === 'submit'" type="button" @click="scenario.resumeQueue">
        继续队列
      </button>
      <template v-if="scenario.testing">
        <section>
          <Sender label="第二条消息" default-value="独立文本" />
        </section>
        <BorrowedDraft :store="scenario.borrowed" />
      </template>
    </template>
  </main>
</template>
