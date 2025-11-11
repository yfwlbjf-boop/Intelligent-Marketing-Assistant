<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useChatStore } from './stores/chat'

// 应用根组件
const chatStore = useChatStore()

// 应用启动时加载历史记录
onMounted(() => {
  chatStore.loadFromLocalStorage()
})
</script>

<style scoped>
#app {
  width: 100%;
  height: 100vh;
}
</style>
