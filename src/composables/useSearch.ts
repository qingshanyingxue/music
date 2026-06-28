import {
  keyword, results, history, isLoading,
  setKeyword, setResults, addToHistory, clearHistory, setLoading, clearResults
} from '@/stores/search'
import { api } from '@/utils/api'
import type { Track } from '@/types/track'

let debounceTimer: ReturnType<typeof setTimeout> | null = null

export function useSearch() {
  function parseResults(data: any): Track[] {
    const songs = data?.result?.songs || []
    return songs.map((s: any) => ({
      id: s.id,
      name: s.name,
      artist: (s.ar || s.artists || []).map((a: any) => a.name).join(' / '),
      album: s.al?.name || s.album?.name || '',
      albumId: s.al?.id || s.album?.id,
      cover: s.al?.picUrl || s.album?.picUrl || '',
      duration: s.dt || s.duration || 0,
      source: 'netease' as const,
      isVip: s.fee === 1,
      isPodcast: false
    }))
  }

  function search(kw: string) {
    if (!kw.trim()) { clearResults(); return }
    setKeyword(kw)
    setLoading(true)
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(async () => {
      try {
        addToHistory(kw)
        const res = await api.search(kw)
        setResults(parseResults(res))
      } catch (e) {
        console.error('Search failed:', e)
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 350)
  }

  function clearSearch() {
    if (debounceTimer) clearTimeout(debounceTimer)
    clearResults()
  }

  return { keyword, results, history, isLoading, search, clearSearch, clearHistory }
}
