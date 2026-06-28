<script setup lang="ts">
import { results, isLoading } from '@/stores/search'
import { addToQueue, playTrackByRef } from '@/stores/queue'
import { useAudioPlayer } from '@/composables/useAudioPlayer'
import { formatTime } from '@/utils/format'
import type { Track } from '@/types/track'

const audioPlayer = useAudioPlayer()
function play(track: Track) { playTrackByRef(track); audioPlayer.loadAndPlay(track) }
</script>

<template>
  <div class="search-results" :class="{ show: results.length > 0 }">
    <div v-for="track in results" :key="track.id" class="search-result" @click="play(track)">
      <img :src="track.cover + '?param=80y80'" :alt="track.name" />
      <div class="search-result-info">
        <div class="search-result-title">
          {{ track.name }}
          <span v-if="track.isVip" class="tag-vip">VIP</span>
        </div>
        <div class="search-result-meta">
          <span class="search-artist-link">{{ track.artist }}</span>
          · {{ track.album }} · {{ formatTime(track.duration / 1000) }}
        </div>
      </div>
      <button class="add-btn" @click.stop="addToQueue(track)" title="添加到队列">+</button>
    </div>
    <div v-if="isLoading" class="search-empty">搜索中...</div>
  </div>
</template>

<style scoped>
.search-results {
  margin-top: 8px; background: rgba(12,12,18,.55); border: 1px solid rgba(255,255,255,.06);
  border-radius: 14px; max-height: 360px; overflow-y: auto; overscroll-behavior: contain;
  backdrop-filter: blur(40px) saturate(1.4); -webkit-backdrop-filter: blur(40px) saturate(1.4); display: none;
}
.search-results.show { display: block; border-color: rgba(0,245,212,.16); box-shadow: 0 18px 54px rgba(0,0,0,.34); }
.search-result {
  display: flex; align-items: center; gap: 12px; padding: 10px 16px;
  cursor: pointer; transition: background .2s; border-bottom: 1px solid rgba(255,255,255,.025);
}
.search-result:last-child { border-bottom: none; }
.search-result:hover { background: rgba(0,245,212,.075); }
.search-result img { width: 40px; height: 40px; border-radius: 6px; object-fit: cover; background: rgba(255,255,255,.05); }
.search-result-info { flex: 1; min-width: 0; }
.search-result-title {
  font-size: 13px; font-weight: 500; color: rgba(255,255,255,.92);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  display: flex; align-items: center; gap: 6px; margin-bottom: 2px;
}
.search-result-meta { font-size: 11px; font-weight: 300; color: rgba(255,255,255,.35); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.search-artist-link { color: rgba(0,245,212,.78); font-weight: 650; }
.tag-vip {
  display: inline-block; font-size: 9px; padding: 1px 5px; border-radius: 3px;
  background: linear-gradient(135deg, #fff3c2, #f4d28a, #c9963d); color: #201303; font-weight: 700;
}
.add-btn {
  width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(255,255,255,.12);
  background: rgba(255,255,255,.05); color: rgba(255,255,255,.55); font-size: 16px;
  display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all .2s; flex-shrink: 0;
}
.add-btn:hover { background: rgba(0,245,212,.12); color: #eafffb; border-color: rgba(0,245,212,.34); }
.search-empty { padding: 16px; text-align: center; font-size: 12px; color: rgba(255,255,255,.42); }
</style>
