<script setup lang="ts">
import { ref } from 'vue'

const message = ref('')
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

function show(msg: string, duration = 2500) {
  message.value = msg
  visible.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => { visible.value = false }, duration)
}

defineExpose({ show })
</script>

<template>
  <transition name="fade">
    <div v-if="visible" id="toast">{{ message }}</div>
  </transition>
</template>

<style scoped>
#toast {
  position: fixed;
  z-index: 999;
  top: 24px; left: 50%;
  transform: translateX(-50%);
  padding: 10px 20px;
  border-radius: 12px;
  background: rgba(12,12,18,.88);
  border: 1px solid rgba(0,245,212,.20);
  backdrop-filter: blur(30px) saturate(1.4);
  -webkit-backdrop-filter: blur(30px) saturate(1.4);
  color: rgba(255,255,255,.88);
  font-size: 12px; font-weight: 500;
  box-shadow: 0 16px 48px rgba(0,0,0,.4);
  pointer-events: none;
}
</style>
