<script setup lang="ts">
import { ref, computed } from 'vue'
import { progress } from '@/stores/player'
import { useAudioPlayer } from '@/composables/useAudioPlayer'

const audioPlayer = useAudioPlayer()
const sliderRef = ref<HTMLDivElement>()
const isDragging = ref(false)
const dragPercent = ref(0)

const displayPercent = computed(() =>
  isDragging.value ? dragPercent.value : progress.value
)

function onPointerDown(e: PointerEvent) {
  isDragging.value = true
  updateDrag(e)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}
function onPointerMove(e: PointerEvent) {
  if (isDragging.value) updateDrag(e)
}
function onPointerUp() {
  if (isDragging.value) { audioPlayer.seekPercent(dragPercent.value); isDragging.value = false }
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}
function updateDrag(e: PointerEvent) {
  if (!sliderRef.value) return
  const rect = sliderRef.value.getBoundingClientRect()
  dragPercent.value = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
}
</script>

<template>
  <div class="progress-slider" ref="sliderRef" @pointerdown="onPointerDown">
    <div class="progress-track">
      <div class="progress-fill" :style="{ width: displayPercent + '%' }">
        <div class="progress-thumb"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.progress-slider { flex: 1; height: 20px; display: flex; align-items: center; cursor: pointer; touch-action: none; }
.progress-track { width: 100%; height: 3px; border-radius: 2px; background: rgba(255,255,255,.10); position: relative; overflow: visible; }
.progress-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, rgba(0,245,212,.8), rgba(0,245,212,1)); position: relative; transition: width 0.05s linear; box-shadow: 0 0 8px rgba(0,245,212,.3); }
.progress-thumb { position: absolute; right: -5px; top: 50%; width: 10px; height: 10px; border-radius: 50%; background: #fff; box-shadow: 0 0 12px rgba(0,245,212,.5); transform: translateY(-50%) scale(0); transition: transform .15s; }
.progress-slider:hover .progress-thumb { transform: translateY(-50%) scale(1); }
</style>
