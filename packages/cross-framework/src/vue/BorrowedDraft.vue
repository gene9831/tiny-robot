<script setup lang="ts">
import type { SenderSnapshot, ReadableStore } from '@opentiny/tiny-robot-core'
import { useStoreSnapshot } from '@opentiny/tiny-robot-vue'

const props = defineProps<{ store: ReadableStore<SenderSnapshot> }>()
const snapshot = useStoreSnapshot(props.store)
</script>

<template>
  <p data-demo="borrowed">{{ snapshot.value }}</p>
</template>
