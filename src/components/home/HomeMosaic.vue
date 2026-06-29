<script setup lang="ts">
defineProps<{
  items?: Array<{ title: string; cover?: string }>
}>()
</script>

<template>
  <div class="home-mosaic">
    <div class="home-mosaic-cell" v-for="i in 3" :key="i">
      <div class="mosaic-placeholder"></div>
    </div>
  </div>
</template>

<style scoped>
.home-mosaic {
  display: grid;
  grid-template-columns: 1.18fr .82fr;
  grid-template-rows: 1fr 1fr;
  gap: 10px;
  height: min(216px, 26vh);
  min-height: 150px;
  margin-top: 18px;
}
.home-mosaic-cell {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--home-accent) 12%, rgba(255,255,255,.075));
  box-shadow: 0 18px 44px rgba(0,0,0,.26);
}
.home-mosaic-cell:first-child { grid-row: 1 / span 2; }
.home-mosaic-cell::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(0,245,212,.62), rgba(36,66,255,.36) 46%, rgba(10,10,14,.20));
}
.home-mosaic-cell:nth-child(2)::before {
  background: linear-gradient(135deg, rgba(122,215,194,.74), rgba(157,184,207,.46) 48%, rgba(10,10,14,.24));
}
.home-mosaic-cell:nth-child(3)::before {
  background: linear-gradient(135deg, rgba(248,244,238,.38), rgba(0,245,212,.40) 58%, rgba(10,10,14,.24));
}
.home-mosaic-cell::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(255,255,255,.05), transparent 42%, rgba(0,0,0,.42));
  pointer-events: none;
}
</style>
