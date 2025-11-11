import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const chatAPI = {
  // 发送消息(非流式)
  async sendMessage(message: string): Promise<string> {
    const response = await api.post('/chat', { message })
    return response.data.content
  },

  // 流式发送消息(SSE)
  async sendMessageStream(
    message: string,
    onChunk: (chunk: string) => void,
    onComplete: () => void,
    onError: (error: Error) => void
  ) {
    try {
      const eventSource = new EventSource(
        `/api/chat/stream?message=${encodeURIComponent(message)}`
      )

      eventSource.onmessage = (event) => {
        if (event.data === '[DONE]') {
          eventSource.close()
          onComplete()
          return
        }

        try {
          const data = JSON.parse(event.data)
          if (data.content) {
            onChunk(data.content)
          }
        } catch (e) {
          console.error('解析数据失败:', e)
        }
      }

      eventSource.onerror = (error) => {
        eventSource.close()
        onError(new Error('连接失败'))
      }
    } catch (error) {
      onError(error as Error)
    }
  }
}
