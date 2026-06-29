<script setup lang="ts">
import { useSearch } from '@/composables/useSearch'

const emit = defineEmits<{ select: [keyword: string] }>()
const { history, clearHistory } = useSearch()

function select(kw: string) { emit('select', kw) }
</script>

<template>
  <div class="search-history" v-if="history.length">
    <div class="search-history-head">
      <span>搜索历史</span>
      <button class="search-history-clear" @click="clearHistory">清除</button>
    </div>
    <div class="search-history-list">
      <button
        v-for="kw in history" :key="kw"
        class="search-history-chip"
        @click="select(kw)"
      >{{ kw }}</button>
    </div>
  </div>
</template>

<style scoped>
.search-history { padding: 10px; }
.search-history-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 8px; padding: 0 2px;
  color: rgba(255,255,255,.42);
  font-size: 10.5px; letter-spacing: .8px;
}
.search-history-clear {
  color: rgba(0,245,212,.68);
  font-size: 10.5px;
  cursor: pointer;
}
.search-history-clear:hover { color: #fff; }
.search-history-list { display: flex; flex-wrap: wrap; gap: 7px; }
.search-history-chip {
  height: 28px; padding: 0 11px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.08);
  background: rgba(255,255,255,.04);
  color: rgba(255,255,255,.66);
  font-size: 11.5px;
  cursor: pointer;
  transition: background .18s, border-color .18s, color .18s, transform .18s;
}
.search-history-chip:hover {
  background: rgba(0,245,212,.10);
  border-color: rgba(0,245,212,.30);
  color: #fff;
  transform: translateY(-1px);
}
</style>
