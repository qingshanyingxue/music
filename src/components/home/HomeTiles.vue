<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const tiles = [
  { id: 'search', title: '搜索音乐', tone: 'search', route: 'search' },
  { id: 'playlist', title: '我的歌单', tone: 'playlist', route: 'playlist' },
  { id: 'local', title: '本地音乐', tone: 'local', route: 'player' },
  { id: 'podcast', title: '播客电台', tone: 'podcast', route: 'home' },
  { id: 'library', title: '音乐库', tone: 'library', route: 'settings' },
]

function goTo(route: string) {
  router.push({ name: route })
}
</script>

<template>
  <div class="home-tile-row">
    <button
      v-for="tile in tiles" :key="tile.id"
      class="home-tile"
      :data-home-tone="tile.tone"
      @click="goTo(tile.route)"
    >
      <div class="home-tile-cover"></div>
      <div class="home-tile-title">{{ tile.title }}</div>
    </button>
  </div>
</template>

<style scoped>
.home-tile-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
}
.home-tile {
  --tone-a: #00f5d4;
  --tone-b: #2442ff;
  position: relative;
  min-width: 0; min-height: 166px;
  border: 1px solid color-mix(in srgb, var(--home-accent) 9%, rgba(255,255,255,.075));
  border-radius: 20px;
  background: linear-gradient(145deg, rgba(255,255,255,.06), rgba(255,255,255,.025));
  box-shadow: 0 16px 50px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.052);
  backdrop-filter: blur(20px) saturate(1.10);
  -webkit-backdrop-filter: blur(20px) saturate(1.10);
  padding: 10px;
  text-align: left;
  cursor: pointer;
  transition: transform .2s, border-color .2s, box-shadow .2s;
  overflow: hidden;
}
.home-tile:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--tone-a) 36%, rgba(255,255,255,.18));
  box-shadow: 0 22px 62px rgba(0,0,0,.28);
}
.home-tile-cover {
  width: 100%; height: 92px;
  border-radius: 15px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--tone-a) 74%, #16161b), color-mix(in srgb, var(--tone-b) 58%, #08090d));
  margin-bottom: 10px;
  overflow: hidden;
}
.home-tile-title {
  font-size: 12px; font-weight: 720;
  color: rgba(255,255,255,.90);
}
</style>
