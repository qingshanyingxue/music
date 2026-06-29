<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  visible?: boolean
}>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'preset-change', preset: string): void
  (e: 'color-change', color: { a: string; b: string }): void
}>()

const presets = [
  { id: 'default', label: '默认', colorA: '#6366f1', colorB: '#ec4899' },
  { id: 'ocean', label: '海洋', colorA: '#0ea5e9', colorB: '#06b6d4' },
  { id: 'sunset', label: '日落', colorA: '#f97316', colorB: '#ef4444' },
  { id: 'forest', label: '森林', colorA: '#22c55e', colorB: '#14b8a6' },
  { id: 'aurora', label: '极光', colorA: '#a855f7', colorB: '#06b6d4' },
  { id: 'mono', label: '单色', colorA: '#ffffff', colorB: '#94a3b8' },
]

const activePreset = ref('default')
const intensity = ref(70)
const speed = ref(50)

function selectPreset(preset: typeof presets[0]) {
  activePreset.value = preset.id
  emit('preset-change', preset.id)
  emit('color-change', { a: preset.colorA, b: preset.colorB })
}
</script>

<template>
  <Transition name="fx-slide">
    <div v-if="visible" class="fx-panel glass-panel">
      <div class="fx-header">
        <span class="fx-title">视觉控制台</span>
        <button class="fx-close" @click="emit('close')">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <div class="fx-section">
        <div class="fx-label">预设</div>
        <div class="preset-grid">
          <button
            v-for="p in presets"
            :key="p.id"
            class="preset-btn"
            :class="{ active: activePreset === p.id }"
            @click="selectPreset(p)"
          >
            <span class="preset-dot" :style="{ background: `linear-gradient(135deg, ${p.colorA}, ${p.colorB})` }" />
            <span class="preset-name">{{ p.label }}</span>
          </button>
        </div>
      </div>

      <div class="fx-section">
        <div class="fx-label">粒子强度 <span class="fx-val">{{ intensity }}%</span></div>
        <input v-model.number="intensity" type="range" min="0" max="100" class="fx-slider" />
      </div>

      <div class="fx-section">
        <div class="fx-label">动画速度 <span class="fx-val">{{ speed }}%</span></div>
        <input v-model.number="speed" type="range" min="0" max="100" class="fx-slider" />
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fx-panel {
  position: fixed;
  right: 16px;
  top: 60px;
  width: 260px;
  padding: 16px;
  border-radius: 14px;
  z-index: 200;
  backdrop-filter: blur(24px);
  background: rgba(20, 20, 30, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.fx-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.fx-title { font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.9); }
.fx-close {
  background: none; border: none; color: rgba(255,255,255,0.5); cursor: pointer;
  padding: 4px; border-radius: 6px;
}
.fx-close:hover { color: #fff; background: rgba(255,255,255,0.1); }
.fx-section { margin-bottom: 14px; }
.fx-label { font-size: 11px; color: rgba(255,255,255,0.5); margin-bottom: 8px; display: flex; justify-content: space-between; }
.fx-val { color: rgba(255,255,255,0.7); }
.preset-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.preset-btn {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  padding: 8px 4px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.03); cursor: pointer; transition: all 0.2s;
}
.preset-btn:hover { background: rgba(255,255,255,0.08); }
.preset-btn.active { border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.12); }
.preset-dot { width: 20px; height: 20px; border-radius: 50%; }
.preset-name { font-size: 10px; color: rgba(255,255,255,0.6); }
.fx-slider {
  width: 100%; height: 4px; -webkit-appearance: none; appearance: none;
  background: rgba(255,255,255,0.12); border-radius: 2px; outline: none;
}
.fx-slider::-webkit-slider-thumb {
  -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%;
  background: #6366f1; cursor: pointer;
}
.fx-slide-enter-active, .fx-slide-leave-active { transition: all 0.3s ease; }
.fx-slide-enter-from, .fx-slide-leave-to { opacity: 0; transform: translateX(20px); }
</style>
