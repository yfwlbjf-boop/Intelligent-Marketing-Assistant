<template>
  <div class="h-screen flex bg-gray-50">
    <!-- 左侧边栏:会话列表 -->
    <div class="w-64 flex-shrink-0 shadow-lg">
      <ConversationSidebar />
    </div>

    <!-- 右侧:聊天主区域 -->
    <div class="flex-1 flex flex-col">
      <!-- 顶部导航 -->
      <header class="bg-white shadow-sm px-6 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <h1 class="text-2xl font-bold text-gray-800">
              {{ currentTitle }}
            </h1>
            <span class="text-sm text-gray-500">
              {{ messageCount }} 条消息
            </span>
          </div>
          <div class="flex gap-2">
            <button
              @click="handleNewConversation"
              class="px-4 py-2 text-sm text-blue-600 hover:text-blue-700 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              新建对话
            </button>
            <button
              @click="clearCurrentHistory"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              清除当前对话
            </button>
          </div>
        </div>
      </header>

      <!-- 聊天区域 -->
      <main class="flex-1 overflow-hidden">
        <div class="h-full px-6 py-6">
          <div class="h-full bg-white rounded-lg shadow-sm p-6">
            <ChatWindow />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ChatWindow from '../components/chat/ChatWindow.vue'
import ConversationSidebar from '../components/chat/ConversationSidebar.vue'
import { useChatStore } from '../stores/chat'

const chatStore = useChatStore()

const currentTitle = computed(() => {
  return chatStore.currentConversation?.title || '智能营销文案助手'
})

const messageCount = computed(() => {
  return chatStore.messages.length
})

const handleNewConversation = () => {
  chatStore.createConversation()
}

const clearCurrentHistory = () => {
  if (confirm('确定要清除当前对话的所有消息吗?')) {
    chatStore.clearCurrentHistory()
  }
}
</script>
