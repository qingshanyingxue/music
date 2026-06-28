<script setup lang="ts">
import HeroCard from '@/components/home/HeroCard.vue'
import HomeMosaic from '@/components/home/HomeMosaic.vue'
import HomeTiles from '@/components/home/HomeTiles.vue'
</script>

<template>
  <section class="home-view">
    <div class="home-grid">
      <div class="home-left">
        <HeroCard />
        <HomeMosaic />
      </div>
      <div class="home-right">
        <HomeTiles />
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-view {
  position: fixed;
  z-index: 4;
  left: 50%; top: 80px; bottom: 80px;
  width: min(1240px, calc(100vw - 72px));
  transform: translateX(-50%);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-bottom: 20px;
}
.home-grid {
  display: grid;
  grid-template-columns: minmax(370px, .94fr) minmax(520px, 1.06fr);
  gap: 14px;
  min-height: 100%;
}
.home-left {
  display: flex;
  flex-direction: column;
}
.home-right {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-self: end;
}
@media (max-width: 840px) {
  .home-grid { grid-template-columns: 1fr; }
}
</style>
