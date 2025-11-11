<template>
  <div class="flex gap-2">
    <textarea
      v-model="inputText"
      @keydown.enter.exact.prevent="handleSend"
      :disabled="disabled"
      placeholder="输入您的需求,例如:帮我写一篇小红书文案..."
      class="flex-1 px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-blue-500 disabled:bg-gray-100"
      rows="3"
    ></textarea>
    <button
      @click="handleSend"
      :disabled="disabled || !inputText.trim()"
      class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
    >
      {{ disabled ? '发送中...' : '发送' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  disabled?: boolean
}>()

const emit = defineEmits<{
  send: [content: string]
}>()

const inputText = ref('')

const handleSend = () => {
  if (!inputText.value.trim() || props.disabled) return

  emit('send', inputText.value.trim())
  inputText.value = ''
}
</script>
