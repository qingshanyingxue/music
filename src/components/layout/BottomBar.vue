<script setup lang="ts">
import TrackInfo from '@/components/player/TrackInfo.vue'
import PlayerControls from '@/components/player/PlayerControls.vue'
import QueuePopover from '@/components/player/QueuePopover.vue'
import { hasTrack } from '@/stores/player'
</script>

<template>
  <div id="bottom-bar" :class="{ 'has-track': hasTrack }">
    <div class="controls-grid">
      <TrackInfo />
      <PlayerControls />
      <div class="right-controls">
        <QueuePopover />
      </div>
    </div>
  </div>
</template>

<style scoped>
#bottom-bar {
  position: fixed; z-index: 100; bottom: 0; left: 0; right: 0; height: 72px; padding: 0 16px;
  background: linear-gradient(180deg, rgba(8,9,11,.60), rgba(8,9,11,.92));
  backdrop-filter: blur(40px) saturate(1.6); -webkit-backdrop-filter: blur(40px) saturate(1.6);
  border-top: 1px solid rgba(255,255,255,.05); display: flex; align-items: center;
  opacity: 0; transform: translateY(8px); transition: opacity .35s, transform .35s;
}
#bottom-bar.has-track { opacity: 1; transform: translateY(0); }
.controls-grid {
  width: 100%; max-width: 1200px; margin: 0 auto; display: grid;
  grid-template-columns: minmax(200px, 1fr) minmax(300px, auto) minmax(120px, 0.5fr);
  align-items: center; gap: 16px;
}
.right-controls { display: flex; align-items: center; justify-content: flex-end; gap: 8px; }
</style>
