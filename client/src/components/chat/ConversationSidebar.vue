<template>
  <div class="h-full flex flex-col bg-gray-900 text-white">
    <!-- 顶部:新建对话按钮 -->
    <div class="p-4 border-b border-gray-700">
      <button
        @click="handleNewConversation"
        class="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        新建对话
      </button>
    </div>

    <!-- 会话列表 -->
    <div class="flex-1 overflow-y-auto p-2">
      <div v-if="conversations.length === 0" class="text-center text-gray-500 mt-8">
        <p>暂无对话</p>
      </div>
      <div
        v-for="conversation in conversations"
        :key="conversation.id"
        @click="handleSelectConversation(conversation.id)"
        :class="[
          'group relative px-3 py-3 mb-2 rounded-lg cursor-pointer transition-colors',
          conversation.id === currentConversationId
            ? 'bg-gray-700'
            : 'hover:bg-gray-800'
        ]"
      >
        <div class="flex items-center justify-between">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium truncate">
              {{ conversation.title }}
            </p>
            <p class="text-xs text-gray-400 mt-1">
              {{ formatTime(conversation.updatedAt) }}
            </p>
          </div>
          <button
            @click.stop="handleDeleteConversation(conversation.id)"
            class="opacity-0 group-hover:opacity-100 ml-2 p-1 hover:bg-gray-600 rounded transition-opacity"
            title="删除对话"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- 底部:清空所有历史 -->
    <div class="p-4 border-t border-gray-700">
      <button
        @click="handleClearAll"
        class="w-full px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
      >
        清空所有历史
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useChatStore } from '../../stores/chat'

const chatStore = useChatStore()

const conversations = computed(() => chatStore.sortedConversations)
const currentConversationId = computed(() => chatStore.currentConversationId)

const handleNewConversation = () => {
  chatStore.createConversation()
}

const handleSelectConversation = (conversationId: string) => {
  chatStore.switchConversation(conversationId)
}

const handleDeleteConversation = (conversationId: string) => {
  if (confirm('确定要删除这个对话吗?')) {
    chatStore.deleteConversation(conversationId)
  }
}

const handleClearAll = () => {
  if (confirm('确定要清空所有历史记录吗?此操作不可恢复!')) {
    chatStore.clearAllHistory()
  }
}

const formatTime = (timestamp: number) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  } else if (days === 1) {
    return '昨天'
  } else if (days < 7) {
    return `${days}天前`
  } else {
    return date.toLocaleDateString('zh-CN', {
      month: '2-digit',
      day: '2-digit'
    })
  }
}
</script>
