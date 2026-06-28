<script setup lang="ts">
import { currentTrack } from '@/stores/player'
</script>

<template>
  <div class="track-info" v-if="currentTrack">
    <div class="thumb-wrap">
      <img class="thumb-cover" :src="currentTrack.cover + '?param=120y120'" :alt="currentTrack.name" />
    </div>
    <div class="track-meta">
      <div class="track-title">{{ currentTrack.name }}</div>
      <div class="track-artist">{{ currentTrack.artist }}</div>
    </div>
  </div>
  <div class="track-info empty" v-else>
    <div class="thumb-wrap">
      <div class="thumb-placeholder"></div>
    </div>
    <div class="track-meta">
      <div class="track-title">未播放</div>
      <div class="track-artist">选择一首歌曲开始播放</div>
    </div>
  </div>
</template>

<style scoped>
.track-info { display: flex; align-items: center; gap: 12px; min-width: 0; }
.thumb-wrap { flex-shrink: 0; }
.thumb-cover {
  width: 48px; height: 48px; border-radius: 8px; object-fit: cover;
  background: rgba(255,255,255,.05); transition: transform .3s;
}
.thumb-placeholder {
  width: 48px; height: 48px; border-radius: 8px;
  background: linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.02));
  border: 1px solid rgba(255,255,255,.06);
}
.track-meta { min-width: 0; flex: 1; }
.track-title {
  font-size: 13px; font-weight: 500; color: rgba(255,255,255,.92);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 2px;
}
.track-artist {
  font-size: 11px; font-weight: 300; color: rgba(255,255,255,.42);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
</style>
