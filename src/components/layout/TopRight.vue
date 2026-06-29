<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
function goHome() { router.push({ name: 'home' }) }
function goSearch() { router.push({ name: 'search' }) }
</script>

<template>
  <div id="top-right">
    <button class="icon-btn" id="home-btn" @click="goHome" title="首页">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    </button>
    <button class="icon-btn" id="upload-btn" @click="goSearch" title="搜索">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    </button>
    <router-link to="/settings" class="icon-btn" id="user-btn" title="设置">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2m0 18v2m-9-11h2m18 0h2m-4.2-5.8l-1.4 1.4m-12.8 12.8l-1.4 1.4m0-15.6l1.4 1.4m12.8 12.8l1.4 1.4" />
      </svg>
    </router-link>
  </div>
</template>

<style scoped>
#top-right { position: fixed; z-index: 10; top: 24px; right: 24px; display: flex; align-items: center; gap: 10px; }
.icon-btn {
  width: 44px; height: 44px; border: 1px solid rgba(255,255,255,.08); border-radius: 50%;
  background: rgba(255,255,255,.035); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  color: rgba(255,255,255,.55); cursor: pointer; display: flex; align-items: center;
  justify-content: center; transition: all .3s; text-decoration: none;
}
.icon-btn:hover { background: rgba(255,255,255,.09); border-color: rgba(255,255,255,.18); color: #fff; transform: scale(1.04); }
#home-btn { border-color: rgba(0,245,212,.18); background: rgba(255,255,255,.04); color: rgba(232,236,239,.78); }
#home-btn:hover { border-color: rgba(0,245,212,.44); background: rgba(0,245,212,.075); color: #fff; }
#upload-btn { border-color: rgba(0,245,212,.24); background: rgba(255,255,255,.045); color: rgba(232,236,239,.78); }
#upload-btn:hover { border-color: rgba(0,245,212,.50); background: rgba(0,245,212,.075); color: #fff; }
</style>
