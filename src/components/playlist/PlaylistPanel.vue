<script setup lang="ts">
import { useRouter } from 'vue-router'
import { queue, currentIndex, playTrack } from '@/stores/queue'
import { currentTrack, isPlaying } from '@/stores/player'
import { formatTime } from '@/utils/format'
import type { Track } from '@/types/track'

const router = useRouter()

function isCurrent(idx: number) { return idx === currentIndex.value }
function handlePlay(idx: number) { playTrack(idx) }
function getTitle(track: Track) { return track.name || '未知歌曲' }
function getArtist(track: Track) { return track.artist || '未知艺术家' }
</script>

<template>
  <div class="playlist-panel glass-panel">
    <div class="panel-header">
      <span class="panel-title">播放队列</span>
      <span class="panel-count">{{ queue.length }} 首</span>
    </div>
    <div v-if="queue.length === 0" class="empty-state">
      <p>队列为空</p>
      <button class="go-btn" @click="router.push('/')">去发现音乐</button>
    </div>
    <div v-else class="track-list">
      <div v-for="(track, idx) in queue" :key="`${track.id}-${idx}`" class="track-row"
        :class="{ active: isCurrent(idx) }" @click="handlePlay(idx)">
        <div class="track-index">
          <span v-if="isCurrent(idx) && isPlaying" class="eq-icon"><span /><span /><span /></span>
          <span v-else>{{ idx + 1 }}</span>
        </div>
        <div class="track-info">
          <div class="track-name">{{ getTitle(track) }}</div>
          <div class="track-artist">{{ getArtist(track) }}</div>
        </div>
        <div class="track-duration">{{ formatTime(track.duration / 1000) }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.playlist-panel { border-radius: 14px; padding: 16px; backdrop-filter: blur(24px); background: rgba(20,20,30,.75); border: 1px solid rgba(255,255,255,.08); max-height: 60vh; display: flex; flex-direction: column; }
.panel-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,.06); }
.panel-title { font-size: 14px; font-weight: 600; color: rgba(255,255,255,.9); }
.panel-count { font-size: 12px; color: rgba(255,255,255,.4); }
.empty-state { text-align: center; padding: 32px 0; color: rgba(255,255,255,.4); font-size: 13px; }
.go-btn { margin-top: 12px; padding: 6px 16px; border-radius: 20px; border: none; background: rgba(99,102,241,.3); color: #a5b4fc; cursor: pointer; font-size: 12px; }
.track-list { overflow-y: auto; flex: 1; }
.track-row { display: flex; align-items: center; gap: 10px; padding: 8px 6px; border-radius: 8px; cursor: pointer; transition: background .15s; }
.track-row:hover { background: rgba(255,255,255,.05); }
.track-row.active { background: rgba(99,102,241,.12); }
.track-index { width: 28px; text-align: center; font-size: 12px; color: rgba(255,255,255,.35); flex-shrink: 0; }
.track-info { flex: 1; min-width: 0; }
.track-name { font-size: 13px; color: rgba(255,255,255,.85); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.track-row.active .track-name { color: #a5b4fc; }
.track-artist { font-size: 11px; color: rgba(255,255,255,.4); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.track-duration { font-size: 11px; color: rgba(255,255,255,.3); flex-shrink: 0; }
.eq-icon { display: flex; gap: 2px; align-items: flex-end; height: 12px; }
.eq-icon span { width: 2px; background: #a5b4fc; border-radius: 1px; animation: eq-bar .6s ease-in-out infinite alternate; }
.eq-icon span:nth-child(1) { height: 4px; animation-delay: 0s; }
.eq-icon span:nth-child(2) { height: 8px; animation-delay: .2s; }
.eq-icon span:nth-child(3) { height: 6px; animation-delay: .4s; }
@keyframes eq-bar { to { height: 12px; } }
</style>
