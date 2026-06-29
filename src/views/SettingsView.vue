<script setup lang="ts">
import { useDesktopWindow } from '@/composables/useDesktopWindow'
import { diyMode, toggleDiyMode } from '@/stores/settings'

const { isDesktop, openNeteaseLogin, openQQLogin } = useDesktopWindow()

async function loginNetease() {
  const result = await openNeteaseLogin()
  if (result?.ok) console.log('Netease login success')
}
async function loginQQ() {
  const result = await openQQLogin()
  if (result?.ok) console.log('QQ login success')
}
</script>

<template>
  <div class="settings-view">
    <h2 class="settings-title">设置</h2>
    <section class="settings-section">
      <h3 class="section-title">账号</h3>
      <div class="settings-row" v-if="isDesktop">
        <button class="settings-btn netease" @click="loginNetease">网易云音乐登录</button>
        <button class="settings-btn qq" @click="loginQQ">QQ 音乐登录</button>
      </div>
      <p v-else class="settings-note">登录功能仅在桌面端可用</p>
    </section>
    <section class="settings-section">
      <h3 class="section-title">模式</h3>
      <div class="settings-row">
        <button class="settings-btn" :class="{ active: diyMode }" @click="toggleDiyMode()">
          DIY 玩家模式 {{ diyMode ? 'ON' : 'OFF' }}
        </button>
      </div>
    </section>
    <section class="settings-section">
      <h3 class="section-title">关于</h3>
      <p class="settings-about">Mineradio v1.1.1</p>
      <p class="settings-about sub">沉浸式音乐播放器</p>
    </section>
  </div>
</template>

<style scoped>
.settings-view { position: fixed; z-index: 5; top: 80px; bottom: 80px; left: 50%; transform: translateX(-50%); width: min(560px, calc(100vw - 48px)); overflow-y: auto; padding: 0 8px; }
.settings-title { font-size: 24px; font-weight: 700; color: rgba(255,255,255,.92); margin-bottom: 28px; }
.settings-section { margin-bottom: 28px; }
.section-title { font-size: 12px; font-weight: 700; letter-spacing: .12em; color: rgba(255,255,255,.40); text-transform: uppercase; margin-bottom: 12px; }
.settings-row { display: flex; gap: 10px; flex-wrap: wrap; }
.settings-btn { height: 40px; padding: 0 20px; border-radius: 12px; border: 1px solid rgba(255,255,255,.10); background: rgba(255,255,255,.04); color: rgba(255,255,255,.72); font-size: 13px; font-weight: 500; cursor: pointer; transition: all .2s; }
.settings-btn:hover { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.18); color: #fff; }
.settings-btn.active { background: rgba(0,245,212,.12); border-color: rgba(0,245,212,.34); color: #00F5D4; }
.settings-btn.netease { border-color: rgba(217,91,103,.30); color: #d95b67; }
.settings-btn.netease:hover { background: rgba(217,91,103,.10); color: #ff8a94; }
.settings-btn.qq { border-color: rgba(0,245,212,.30); color: #00F5D4; }
.settings-btn.qq:hover { background: rgba(0,245,212,.10); }
.settings-note { font-size: 12px; color: rgba(255,255,255,.30); }
.settings-about { font-size: 13px; color: rgba(255,255,255,.60); margin-bottom: 4px; }
.settings-about.sub { font-size: 11px; color: rgba(255,255,255,.30); }
</style>
