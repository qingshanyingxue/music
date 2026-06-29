<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import DesktopTitlebar from '@/components/layout/DesktopTitlebar.vue'
import BottomBar from '@/components/layout/BottomBar.vue'
import TopRight from '@/components/layout/TopRight.vue'
import SplashScreen from '@/components/splash/SplashScreen.vue'
import Toast from '@/components/common/Toast.vue'
import { splashDone, markSplashDone } from '@/stores/settings'
import { useDesktopWindow } from '@/composables/useDesktopWindow'

const { isDesktop, onWindowState } = useDesktopWindow()
const windowState = ref<any>({})
let unsubWindowState: (() => void) | undefined

onMounted(() => {
  if (isDesktop) {
    document.documentElement.classList.add('desktop-shell-root')
    document.body.classList.add('desktop-shell')
    unsubWindowState = onWindowState((state) => {
      windowState.value = state
      document.body.classList.toggle('desktop-maximized', !!state.isMaximized)
      document.body.classList.toggle('desktop-fullscreen', !!state.isNativeFullScreen || !!state.isWindowFullScreen)
    })
  }
})
onUnmounted(() => { unsubWindowState?.() })
function onSplashDone() { markSplashDone() }
</script>

<template>
  <div id="desktop-window-shell">
    <DesktopTitlebar v-if="isDesktop" :window-state="windowState" />
    <SplashScreen v-if="!splashDone" @done="onSplashDone" />
    <template v-if="splashDone">
      <div id="custom-bg">
        <video id="custom-bg-video" muted loop playsinline preload="metadata"></video>
      </div>
      <div id="album-bg"></div>
      <TopRight />
      <main class="app-content">
        <router-view v-slot="{ Component, route }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </router-view>
      </main>
      <BottomBar />
      <Toast />
    </template>
  </div>
</template>

<style scoped>
#desktop-window-shell { position: relative; width: 100%; height: 100%; overflow: hidden; }
#custom-bg { position: fixed; inset: 0; z-index: 0; background: #000; overflow: hidden; }
#custom-bg-video { position: absolute; inset: -1px; width: calc(100% + 2px); height: calc(100% + 2px); object-fit: cover; opacity: 0; pointer-events: none; }
#album-bg { position: fixed; inset: 0; z-index: 0; background-size: cover; background-position: center; filter: blur(120px) brightness(0.18) saturate(1.5); transform: scale(1.4); transition: background-image 1.5s ease, opacity 1.5s ease; opacity: 0; }
.app-content { position: relative; z-index: 2; width: 100%; height: 100%; overflow: hidden; }
</style>
