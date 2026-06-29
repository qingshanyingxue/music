<script setup lang="ts">
defineProps<{
  title?: string
  show: boolean
}>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <transition name="fade">
    <div v-if="show" class="modal-mask" @click.self="emit('close')">
      <div class="modal-content">
        <div class="modal-head" v-if="title">
          <span class="modal-title">{{ title }}</span>
          <button class="modal-close" @click="emit('close')">&times;</button>
        </div>
        <slot />
      </div>
    </div>
  </transition>
</template>

<style scoped>
.modal-mask {
  position: fixed; inset: 0; z-index: 800;
  background: rgba(0,0,0,.6);
  backdrop-filter: blur(8px);
  display: flex; align-items: center; justify-content: center;
}
.modal-content {
  width: min(520px, 90vw);
  max-height: 80vh;
  border-radius: 20px;
  background: rgba(14,16,20,.95);
  border: 1px solid rgba(255,255,255,.08);
  box-shadow: 0 32px 80px rgba(0,0,0,.5);
  overflow: hidden;
}
.modal-head {
  padding: 16px 20px;
  display: flex; align-items: center; justify-content: space-between;
  border-bottom: 1px solid rgba(255,255,255,.06);
}
.modal-title { font-size: 14px; font-weight: 600; color: rgba(255,255,255,.88); }
.modal-close {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: rgba(255,255,255,.06);
  color: rgba(255,255,255,.5);
  font-size: 18px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  transition: all .2s;
}
.modal-close:hover { background: rgba(255,83,103,.2); color: #fff; }
</style>
