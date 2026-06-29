<script setup lang="ts">
import { useAudioPlayer } from '@/composables/useAudioPlayer'
import { isPlaying, currentTime, duration } from '@/stores/player'
import { formatTime } from '@/utils/format'
import ProgressSlider from './ProgressSlider.vue'

const audioPlayer = useAudioPlayer()
</script>

<template>
  <div class="player-controls">
    <div class="control-buttons">
      <button class="ctrl-btn" @click="audioPlayer.prev()" title="上一首">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
        </svg>
      </button>
      <button class="ctrl-btn play-btn" @click="audioPlayer.togglePlay()" :title="isPlaying ? '暂停' : '播放'">
        <svg v-if="!isPlaying" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
        </svg>
      </button>
      <button class="ctrl-btn" @click="audioPlayer.next()" title="下一首">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
        </svg>
      </button>
    </div>
    <div class="progress-row">
      <span class="time-label">{{ formatTime(currentTime) }}</span>
      <ProgressSlider />
      <span class="time-label">{{ formatTime(duration) }}</span>
    </div>
  </div>
</template>

<style scoped>
.player-controls { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.control-buttons { display: flex; align-items: center; gap: 16px; }
.ctrl-btn {
  color: rgba(255,255,255,.72); cursor: pointer; transition: color .18s, transform .18s;
  display: flex; align-items: center; justify-content: center; padding: 4px;
  background: none; border: none;
}
.ctrl-btn:hover { color: #fff; transform: scale(1.08); }
.play-btn {
  width: 42px; height: 42px; border-radius: 50%;
  background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12); color: #fff;
}
.play-btn:hover { background: rgba(0,245,212,.12); border-color: rgba(0,245,212,.34); }
.progress-row { display: flex; align-items: center; gap: 8px; width: 100%; max-width: 460px; }
.time-label {
  font-size: 10px; font-family: var(--font-mono); color: rgba(255,255,255,.38);
  min-width: 36px; text-align: center;
}
</style>
