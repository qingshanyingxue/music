<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '@/utils/api'
import { addMultiple, playTrackByRef } from '@/stores/queue'
import { useAudioPlayer } from '@/composables/useAudioPlayer'
import { formatTime } from '@/utils/format'
import type { Track } from '@/types/track'

const route = useRoute()
const audioPlayer = useAudioPlayer()
const tracks = ref<Track[]>([])
const playlistName = ref('')
const isLoading = ref(false)

async function loadPlaylist(id: number) {
  isLoading.value = true
  try {
    const res = await api.playlistDetail(id)
    const pl = res?.playlist
    if (pl) {
      playlistName.value = pl.name || ''
      tracks.value = (pl.tracks || []).map((t: any) => ({
        id: t.id, name: t.name,
        artist: (t.ar || []).map((a: any) => a.name).join(' / '),
        album: t.al?.name || '', cover: t.al?.picUrl || '',
        duration: t.dt || 0, source: 'netease' as const
      }))
    }
  } catch (e) { console.error('Failed to load playlist:', e) }
  finally { isLoading.value = false }
}

function play(track: Track) {
  addMultiple(tracks.value)
  playTrackByRef(track)
  audioPlayer.loadAndPlay(track)
}

onMounted(() => { const id = Number(route.params.id); if (id) loadPlaylist(id) })
watch(() => route.params.id, (newId) => { if (newId) loadPlaylist(Number(newId)) })
</script>

<template>
  <div class="playlist-view">
    <h2 class="playlist-title">{{ playlistName || '歌单' }}</h2>
    <div v-if="isLoading" class="playlist-loading">加载中...</div>
    <div v-else class="playlist-list">
      <div v-for="(track, i) in tracks" :key="track.id" class="playlist-item" @click="play(track)">
        <span class="item-index">{{ i + 1 }}</span>
        <img :src="track.cover + '?param=60y60'" class="item-cover" />
        <div class="item-info">
          <div class="item-title">{{ track.name }}</div>
          <div class="item-artist">{{ track.artist }}</div>
        </div>
        <span class="item-duration">{{ formatTime(track.duration / 1000) }}</span>
      </div>
      <div v-if="!tracks.length" class="playlist-empty">暂无歌曲</div>
    </div>
  </div>
</template>

<style scoped>
.playlist-view { position: fixed; z-index: 5; top: 80px; bottom: 80px; left: 50%; transform: translateX(-50%); width: min(800px, calc(100vw - 48px)); overflow-y: auto; overscroll-behavior: contain; padding: 0 8px; }
.playlist-title { font-size: 24px; font-weight: 700; color: rgba(255,255,255,.92); margin-bottom: 20px; }
.playlist-loading, .playlist-empty { padding: 40px; text-align: center; color: rgba(255,255,255,.30); font-size: 13px; }
.playlist-item { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px; cursor: pointer; transition: background .15s; }
.playlist-item:hover { background: rgba(255,255,255,.05); }
.item-index { width: 28px; text-align: center; font-size: 11px; color: rgba(255,255,255,.25); font-family: var(--font-mono); }
.item-cover { width: 40px; height: 40px; border-radius: 6px; object-fit: cover; background: rgba(255,255,255,.05); }
.item-info { flex: 1; min-width: 0; }
.item-title { font-size: 13px; font-weight: 500; color: rgba(255,255,255,.88); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.item-artist { font-size: 11px; color: rgba(255,255,255,.38); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.item-duration { font-size: 11px; font-family: var(--font-mono); color: rgba(255,255,255,.25); }
</style>
