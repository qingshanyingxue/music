<script setup lang="ts">
import { ref, watch } from 'vue'
import { useSearch } from '@/composables/useSearch'

const { search, clearSearch } = useSearch()
const inputRef = ref<HTMLInputElement>()
const inputValue = ref('')

watch(inputValue, (val) => { search(val) })

function onFocus() {
  inputRef.value?.parentElement?.classList.add('focused')
}
function onBlur() {
  inputRef.value?.parentElement?.classList.remove('focused')
}

function clear() {
  inputValue.value = ''
  clearSearch()
  inputRef.value?.focus()
}

defineExpose({ inputRef })
</script>

<template>
  <div class="search-stack">
    <div class="search-box">
      <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        ref="inputRef"
        v-model="inputValue"
        type="text"
        placeholder="搜索歌曲、歌手、专辑..."
        @focus="onFocus"
        @blur="onBlur"
      />
      <button v-if="inputValue" class="search-clear" @click="clear">&times;</button>
    </div>
  </div>
</template>

<style scoped>
.search-stack { width: min(520px, 58vw); }
.search-box {
  display: flex;
  align-items: center;
  height: 58px;
  border-radius: 22px;
  padding: 0 20px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
  backdrop-filter: blur(34px) saturate(1.34);
  -webkit-backdrop-filter: blur(34px) saturate(1.34);
  transition: border-color .28s, background .28s, box-shadow .28s, transform .28s;
  cursor: text;
}
.search-box.focused, .search-box:focus-within {
  border-color: rgba(0,245,212,.50);
  background: var(--glass-bg-focus);
  box-shadow: var(--glass-shadow-focus);
  transform: translateY(-1px);
}
.search-icon {
  color: rgba(255,255,255,.30);
  margin-right: 10px;
  flex-shrink: 0;
}
input {
  flex: 1;
  font-size: 13.5px;
  letter-spacing: 0.3px;
}
input::placeholder { color: rgba(255,255,255,.22); }
.search-clear {
  width: 24px; height: 24px;
  border-radius: 50%;
  background: rgba(255,255,255,.08);
  color: rgba(255,255,255,.50);
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all .2s;
}
.search-clear:hover { background: rgba(255,83,103,.20); color: #fff; }
</style>
