import { defineStore } from 'pinia'
import type { ChatMessage, Conversation } from '../types'
import { chatAPI } from '../api/chat'

interface ChatState {
  conversations: Conversation[]
  currentConversationId: string | null
  isLoading: boolean
}

export const useChatStore = defineStore('chat', {
  state: (): ChatState => ({
    conversations: [],
    currentConversationId: null,
    isLoading: false
  }),

  getters: {
    // 获取当前会话
    currentConversation(state): Conversation | null {
      if (!state.currentConversationId) return null
      return state.conversations.find(c => c.id === state.currentConversationId) || null
    },

    // 获取当前会话的消息列表
    messages(): ChatMessage[] {
      const current = this.currentConversation
      return current?.messages || []
    },

    // 按更新时间排序的会话列表
    sortedConversations(state): Conversation[] {
      return [...state.conversations].sort((a, b) => b.updatedAt - a.updatedAt)
    }
  },

  actions: {
    // 生成会话标题(基于第一条消息)
    generateTitle(firstMessage: string): string {
      const maxLength = 20
      if (firstMessage.length <= maxLength) {
        return firstMessage
      }
      return firstMessage.substring(0, maxLength) + '...'
    },

    // 创建新会话
    createConversation(): string {
      const timestamp = Date.now()

      // 创建欢迎消息
      const welcomeMessage: ChatMessage = {
        id: `${timestamp}-welcome`,
        role: 'assistant',
        content: `你好!我是你的专业营销文案助手 ✨

我可以帮你:
📝 创作各类营销文案(小红书、电商、广告等)
💡 提供创意灵感和文案优化建议
🎯 根据目标人群定制个性化内容

**快速开始:**
• 直接告诉我你的需求,例如:"帮我写一篇小红书口红种草文案"
• 提供产品信息,我会为你量身定制
• 有任何疑问随时问我!

现在就开始吧,有什么我可以帮你的? 😊`,
        timestamp
      }

      const newConversation: Conversation = {
        id: timestamp.toString(),
        title: '新对话',
        messages: [welcomeMessage],  // 添加欢迎消息
        createdAt: timestamp,
        updatedAt: timestamp
      }
      this.conversations.push(newConversation)
      this.currentConversationId = newConversation.id
      this.saveToLocalStorage()
      return newConversation.id
    },

    // 切换会话
    switchConversation(conversationId: string) {
      const conversation = this.conversations.find(c => c.id === conversationId)
      if (conversation) {
        this.currentConversationId = conversationId
      }
    },

    // 删除会话
    deleteConversation(conversationId: string) {
      const index = this.conversations.findIndex(c => c.id === conversationId)
      if (index !== -1) {
        this.conversations.splice(index, 1)

        // 如果删除的是当前会话,切换到最新的会话或创建新会话
        if (this.currentConversationId === conversationId) {
          if (this.conversations.length > 0) {
            this.currentConversationId = this.sortedConversations[0].id
          } else {
            this.createConversation()
          }
        }
        this.saveToLocalStorage()
      }
    },

    // 添加消息到当前会话
    addMessage(message: ChatMessage) {
      const conversation = this.currentConversation
      if (!conversation) {
        // 如果没有当前会话,创建一个
        this.createConversation()
      }

      const current = this.currentConversation
      if (current) {
        current.messages.push(message)
        current.updatedAt = Date.now()

        // 如果是第一条用户消息,更新标题(跳过欢迎消息)
        const userMessages = current.messages.filter(m => m.role === 'user')
        if (userMessages.length === 1 && message.role === 'user') {
          current.title = this.generateTitle(message.content)
        }

        this.saveToLocalStorage()
      }
    },

    // 发送消息
    async sendMessage(content: string) {
      // 确保有当前会话
      if (!this.currentConversation) {
        this.createConversation()
      }

      // 添加用户消息
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: Date.now()
      }
      this.addMessage(userMessage)

      // 调用API获取回复
      this.isLoading = true
      try {
        const response = await chatAPI.sendMessage(content)

        // 添加AI回复
        const aiMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response,
          timestamp: Date.now()
        }
        this.addMessage(aiMessage)
      } catch (error) {
        console.error('发送消息失败:', error)
        // 添加错误消息
        const errorMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: '抱歉,发生了错误,请稍后重试。',
          timestamp: Date.now()
        }
        this.addMessage(errorMessage)
      } finally {
        this.isLoading = false
      }
    },

    // 清除当前会话历史
    clearCurrentHistory() {
      const conversation = this.currentConversation
      if (conversation) {
        conversation.messages = []
        conversation.updatedAt = Date.now()
        this.saveToLocalStorage()
      }
    },

    // 清除所有历史
    clearAllHistory() {
      this.conversations = []
      this.currentConversationId = null
      this.createConversation()
      this.saveToLocalStorage()
    },

    // 保存到localStorage
    saveToLocalStorage() {
      try {
        const data = {
          conversations: this.conversations,
          currentConversationId: this.currentConversationId
        }
        localStorage.setItem('chat-history', JSON.stringify(data))
      } catch (error) {
        console.error('保存到localStorage失败:', error)
      }
    },

    // 从localStorage加载
    loadFromLocalStorage() {
      try {
        const saved = localStorage.getItem('chat-history')
        if (saved) {
          const data = JSON.parse(saved)
          this.conversations = data.conversations || []
          this.currentConversationId = data.currentConversationId
        }

        // 如果没有会话,创建一个默认会话
        if (this.conversations.length === 0) {
          this.createConversation()
        }
      } catch (error) {
        console.error('从localStorage加载失败:', error)
        this.createConversation()
      }
    }
  }
})
