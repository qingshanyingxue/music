<script setup lang="ts">
import { useDesktopWindow } from '@/composables/useDesktopWindow'
import { diyMode, toggleDiyMode } from '@/stores/settings'

defineProps<{ windowState?: any }>()
const { minimize, toggleMaximize, close } = useDesktopWindow()
</script>

<template>
  <div id="desktop-titlebar">
    <div class="desktop-drag-region"></div>
    <div class="desktop-window-controls">
      <button class="desktop-mode-btn" :class="{ on: diyMode }" @click="toggleDiyMode()" title="DIY 玩家模式">DIY</button>
      <button class="desktop-window-btn" title="最小化" @click="minimize">
        <svg viewBox="0 0 16 16"><path d="M3 8h10" /></svg>
      </button>
      <button class="desktop-window-btn" title="全屏" @click="toggleMaximize">
        <svg class="icon-maximize" viewBox="0 0 16 16"><rect x="4" y="4" width="8" height="8" rx="1.5" /></svg>
      </button>
      <button class="desktop-window-btn close" title="关闭" @click="close">
        <svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" /></svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
#desktop-titlebar {
  position: fixed; z-index: 500; top: 0; left: 0; right: 0; height: 44px; padding: 0 12px 0 18px;
  display: flex; align-items: center; justify-content: space-between; background: transparent;
  -webkit-app-region: drag; pointer-events: none;
}
.desktop-drag-region { height: 100%; flex: 1; -webkit-app-region: drag; pointer-events: auto; }
.desktop-window-controls { display: flex; align-items: center; gap: 6px; -webkit-app-region: no-drag; pointer-events: auto; }
.desktop-window-btn {
  width: 38px; height: 30px; border: 0; border-radius: 10px; background: rgba(4,8,10,.42);
  color: rgba(224,250,255,.72); display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: background .18s, color .18s, transform .18s;
}
.desktop-window-btn svg { width: 14px; height: 14px; stroke: currentColor; stroke-width: 2; fill: none; }
.desktop-window-btn:hover { background: rgba(244,210,138,.14); color: #fff1bd; transform: translateY(-1px); }
.desktop-window-btn.close:hover { background: rgba(255,86,100,.86); color: #fff; }
.desktop-mode-btn {
  height: 30px; min-width: 78px; padding: 0 12px; border: 1px solid rgba(255,255,255,.08);
  border-radius: 999px; background: rgba(4,8,10,.42); color: rgba(224,250,255,.70);
  font-size: 11px; font-weight: 760; letter-spacing: .08em; display: flex; align-items: center;
  justify-content: center; cursor: pointer; transition: all .18s;
}
.desktop-mode-btn:hover { background: rgba(255,83,103,.10); border-color: rgba(255,83,103,.34); color: #fff; transform: translateY(-1px); }
.desktop-mode-btn.on { color: #fff; border-color: rgba(255,83,103,.50); background: rgba(255,83,103,.13); }
</style>
