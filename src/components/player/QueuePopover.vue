<script setup lang="ts">
import { ref } from 'vue'
import { queue, currentIndex, queueLength, playTrack, playTrackByRef } from '@/stores/queue'
import { useAudioPlayer } from '@/composables/useAudioPlayer'
import { formatTime } from '@/utils/format'
import type { Track } from '@/types/track'

const audioPlayer = useAudioPlayer()
const isOpen = ref(false)
function toggle() { isOpen.value = !isOpen.value }
function handlePlay(track: Track, idx: number) {
  playTrack(idx)
  audioPlayer.loadAndPlay(track)
}
</script>

<template>
  <div class="queue-wrapper">
    <button class="queue-btn" @click="toggle" :class="{ active: isOpen }" title="播放队列">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
      <span class="queue-count" v-if="queueLength">{{ queueLength }}</span>
    </button>
    <transition name="scale">
      <div v-if="isOpen" class="queue-popover" @click.stop>
        <div class="queue-head">
          <span>播放队列</span>
          <span class="queue-count-label">{{ queueLength }} 首</span>
        </div>
        <div class="queue-list">
          <div v-for="(track, i) in queue" :key="track.id" class="queue-item"
            :class="{ active: i === currentIndex }" @click="handlePlay(track, i)">
            <div class="queue-item-info">
              <div class="queue-item-title">{{ track.name }}</div>
              <div class="queue-item-artist">{{ track.artist }}</div>
            </div>
            <div class="queue-item-duration">{{ formatTime(track.duration / 1000) }}</div>
          </div>
          <div v-if="!queueLength" class="queue-empty">队列为空</div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.queue-wrapper { position: relative; }
.queue-btn {
  width: 36px; height: 36px; border-radius: 10px; background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.08); color: rgba(255,255,255,.6);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  position: relative; transition: all .2s;
}
.queue-btn:hover, .queue-btn.active { background: rgba(0,245,212,.10); border-color: rgba(0,245,212,.28); color: #fff; }
.queue-count {
  position: absolute; top: -4px; right: -4px; min-width: 16px; height: 16px;
  border-radius: 8px; background: rgba(0,245,212,.9); color: #000;
  font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; padding: 0 4px;
}
.queue-popover {
  position: absolute; bottom: 48px; right: 0; width: 360px; max-height: 420px;
  border-radius: 16px; background: rgba(12,12,18,.88); border: 1px solid rgba(255,255,255,.08);
  box-shadow: 0 24px 64px rgba(0,0,0,.5); backdrop-filter: blur(40px) saturate(1.4);
  -webkit-backdrop-filter: blur(40px) saturate(1.4); overflow: hidden; z-index: 200;
}
.queue-head {
  padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;
  font-size: 12px; font-weight: 600; color: rgba(255,255,255,.7); border-bottom: 1px solid rgba(255,255,255,.06);
}
.queue-count-label { color: rgba(255,255,255,.35); font-size: 11px; }
.queue-list { max-height: 360px; overflow-y: auto; overscroll-behavior: contain; }
.queue-item {
  padding: 10px 16px; display: flex; align-items: center; gap: 12px; cursor: pointer;
  transition: background .15s; border-bottom: 1px solid rgba(255,255,255,.025);
}
.queue-item:hover { background: rgba(0,245,212,.06); }
.queue-item.active { background: rgba(0,245,212,.10); }
.queue-item-info { flex: 1; min-width: 0; }
.queue-item-title { font-size: 12px; color: rgba(255,255,255,.88); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.queue-item-artist { font-size: 10px; color: rgba(255,255,255,.38); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.queue-item-duration { font-size: 10px; font-family: var(--font-mono); color: rgba(255,255,255,.30); }
.queue-empty { padding: 24px; text-align: center; color: rgba(255,255,255,.30); font-size: 12px; }
.scale-enter-active, .scale-leave-active { transition: all .2s ease; }
.scale-enter-from, .scale-leave-to { opacity: 0; transform: scale(0.95) translateY(8px); }
</style>
