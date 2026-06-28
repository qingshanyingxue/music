<script setup lang="ts">
import { useWeather } from '@/composables/useWeather'
import { onMounted } from 'vue'

const { weather, fetchByLocation } = useWeather()
onMounted(() => { fetchByLocation() })
</script>

<template>
  <div class="home-hero">
    <div class="home-hero-inner">
      <div class="home-kicker">Weather Radio</div>
      <h1 class="home-title">私人音乐电台</h1>
      <p class="home-sub">基于天气与心情，为你生成专属播放队列。沉浸式视觉体验，每一首歌都是一场旅行。</p>
      <div class="home-weather-meta" v-if="weather">
        <span class="home-weather-pill">{{ weather.location }}</span>
        <span class="home-weather-pill">{{ weather.temperature }}°C</span>
        <span class="home-weather-pill">{{ weather.mood }}</span>
      </div>
      <div class="home-quick-row">
        <button class="home-chip">每日推荐</button>
        <button class="home-chip">私人电台</button>
        <button class="home-chip home-console-chip">DIY 控制台</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-hero {
  position: relative;
  min-height: 438px;
  padding: 28px;
  border-radius: 28px;
  border: 1px solid color-mix(in srgb, var(--home-accent) 22%, rgba(255,255,255,.085));
  background: linear-gradient(145deg, rgba(33,29,34,.64), rgba(9,10,14,.76) 48%, rgba(17,20,25,.70));
  box-shadow: 0 28px 90px rgba(0,0,0,.34), inset 0 1px 0 rgba(255,255,255,.065);
  backdrop-filter: blur(30px) saturate(1.16);
  -webkit-backdrop-filter: blur(30px) saturate(1.16);
  overflow: hidden;
}
.home-hero-inner {
  position: relative; z-index: 2;
  display: flex; flex-direction: column; gap: 8px;
}
.home-kicker {
  font-size: 10px; font-weight: 780; letter-spacing: .18em;
  color: color-mix(in srgb, var(--home-accent) 62%, rgba(255,255,255,.36));
  text-transform: uppercase; margin-bottom: 8px;
}
.home-title {
  font-size: clamp(34px, 4.6vw, 58px);
  line-height: .98; font-weight: 760;
  color: rgba(255,255,255,.98);
  max-width: 380px;
}
.home-sub {
  margin-top: 10px;
  font-size: 13px; line-height: 1.62;
  color: rgba(255,255,255,.62);
  max-width: 348px;
}
.home-weather-meta {
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px;
}
.home-weather-pill {
  height: 28px; padding: 0 10px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.10);
  background: rgba(255,255,255,.05);
  display: inline-flex; align-items: center;
  color: rgba(255,255,255,.70);
  font-size: 11px; font-weight: 680;
}
.home-quick-row {
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px;
}
.home-chip {
  height: 32px; padding: 0 13px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.11);
  background: rgba(255,255,255,.06);
  color: rgba(255,255,255,.76);
  font-size: 11.5px; font-weight: 680;
  cursor: pointer;
  transition: background .18s, border-color .18s, color .18s, transform .18s;
}
.home-chip:hover {
  background: color-mix(in srgb, var(--home-accent) 10%, transparent);
  border-color: color-mix(in srgb, var(--home-accent) 38%, rgba(255,255,255,.10));
  color: #fff;
  transform: translateY(-1px);
}
.home-console-chip {
  border-color: color-mix(in srgb, var(--home-accent) 34%, rgba(255,255,255,.12));
  background: color-mix(in srgb, var(--home-accent) 12%, rgba(255,255,255,.055));
  color: #fff;
}
</style>
