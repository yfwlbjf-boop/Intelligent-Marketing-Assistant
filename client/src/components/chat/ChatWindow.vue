<template>
  <div class="flex flex-col h-full">
    <!-- 消息列表 -->
    <div class="flex-1 overflow-y-auto mb-4 space-y-4">
      <div v-if="messages.length === 0" class="h-full flex items-center justify-center text-gray-400">
        <p>开始对话吧...</p>
      </div>
      <MessageItem
        v-for="message in messages"
        :key="message.id"
        :message="message"
      />
    </div>

    <!-- 输入框 -->
    <InputBox @send="handleSend" :disabled="isLoading" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MessageItem from './MessageItem.vue'
import InputBox from './InputBox.vue'
import { useChatStore } from '../../stores/chat'

const chatStore = useChatStore()
const messages = computed(() => chatStore.messages)
const isLoading = computed(() => chatStore.isLoading)

const handleSend = async (content: string) => {
  await chatStore.sendMessage(content)
}
</script>
