<script setup lang="ts">
import { ref } from 'vue'
import SearchBox from '@/components/search/SearchBox.vue'
import SearchResults from '@/components/search/SearchResults.vue'
import SearchHistory from '@/components/search/SearchHistory.vue'
import { results } from '@/stores/search'

const searchBoxRef = ref<InstanceType<typeof SearchBox>>()
function onSelectHistory(kw: string) {
  if (searchBoxRef.value?.inputRef) {
    (searchBoxRef.value.inputRef as any).value = kw
  }
}
</script>

<template>
  <div class="search-view">
    <SearchBox ref="searchBoxRef" />
    <SearchResults v-if="results.length" />
    <SearchHistory v-else @select="onSelectHistory" />
  </div>
</template>

<style scoped>
.search-view {
  position: fixed; z-index: 10; top: 24px; left: 50%; transform: translateX(-50%);
  width: min(560px, calc(100vw - 56px)); display: flex; flex-direction: column; align-items: stretch;
}
</style>
