<script setup lang="ts">
import { hasTrack } from '@/stores/player'
import { lyrics, currentLineIndex } from '@/composables/useLyrics'
</script>

<template>
  <div class="player-view">
    <div class="lyrics-stage" v-if="lyrics.length">
      <div class="lyrics-scroll">
        <div v-for="(line, i) in lyrics" :key="i" class="lyric-line"
          :class="{ active: i === currentLineIndex, past: i < currentLineIndex }">
          {{ line.text }}
        </div>
      </div>
    </div>
    <div class="player-empty" v-else-if="!hasTrack">
      <div class="empty-icon">
        <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10" /><path d="M9 12l2 2 4-4" />
        </svg>
      </div>
      <p>搜索一首歌曲开始播放</p>
      <p class="sub">歌词将在这里显示</p>
    </div>
  </div>
</template>

<style scoped>
.player-view { position: fixed; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.lyrics-stage { width: min(680px, 80vw); max-height: 60vh; overflow: hidden; mask-image: linear-gradient(180deg, transparent, #000 15%, #000 85%, transparent); -webkit-mask-image: linear-gradient(180deg, transparent, #000 15%, #000 85%, transparent); }
.lyrics-scroll { display: flex; flex-direction: column; align-items: center; gap: 12px; transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.lyric-line { font-size: 16px; font-weight: 400; color: rgba(255,255,255,.25); text-align: center; transition: color .35s, transform .35s, font-size .35s; line-height: 1.5; }
.lyric-line.active { color: rgba(255,255,255,.96); font-size: 22px; font-weight: 600; text-shadow: 0 0 24px rgba(0,245,212,.2); }
.lyric-line.past { color: rgba(255,255,255,.12); }
.player-empty { text-align: center; color: rgba(255,255,255,.20); }
.empty-icon { margin-bottom: 16px; color: rgba(255,255,255,.10); }
.player-empty p { font-size: 14px; font-weight: 300; letter-spacing: 1px; }
.player-empty .sub { margin-top: 8px; font-size: 11px; color: rgba(255,255,255,.10); }
</style>
