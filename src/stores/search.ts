import { ref } from 'vue'
import type { Track } from '@/types/track'

export const keyword = ref('')
export const results = ref<Track[]>([])
export const history = ref<string[]>(loadHistory())
export const isLoading = ref(false)

function loadHistory(): string[] {
  try {
    return JSON.parse(localStorage.getItem('mineradio-search-history') || '[]')
  } catch { return [] }
}

function saveHistory() {
  localStorage.setItem('mineradio-search-history', JSON.stringify(history.value.slice(0, 20)))
}

export function setKeyword(kw: string) {
  keyword.value = kw
}

export function setResults(tracks: Track[]) {
  results.value = tracks
}

export function addToHistory(kw: string) {
  if (!kw.trim()) return
  history.value = [kw, ...history.value.filter(h => h !== kw)].slice(0, 20)
  saveHistory()
}

export function clearHistory() {
  history.value = []
  saveHistory()
}

export function setLoading(loading: boolean) {
  isLoading.value = loading
}

export function clearResults() {
  results.value = []
  keyword.value = ''
}
