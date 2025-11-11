<template>
  <div
    :class="[
      'flex',
      message.role === 'user' ? 'justify-end' : 'justify-start'
    ]"
  >
    <div
      :class="[
        'max-w-[70%] rounded-lg px-4 py-3',
        message.role === 'user'
          ? 'bg-blue-600 text-white'
          : 'bg-gray-100 text-gray-800'
      ]"
    >
      <p class="whitespace-pre-wrap break-words">{{ message.content }}</p>
      <span class="text-xs opacity-70 mt-2 block">
        {{ formatTime(message.timestamp) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ChatMessage } from '../../types'

defineProps<{
  message: ChatMessage
}>()

const formatTime = (timestamp: number) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
