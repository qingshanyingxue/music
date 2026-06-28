import { ref, computed, watch } from 'vue'
import { currentTrack, currentTime } from '@/stores/player'
import { api } from '@/utils/api'
import type { LyricLine } from '@/types/lyrics'

export const lyrics = ref<LyricLine[]>([])
export const currentLineIndex = ref(-1)

function parseLrc(lrc: string): LyricLine[] {
  const lines: LyricLine[] = []
  const regex = /\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/
  lrc.split('\n').forEach(line => {
    const match = line.match(regex)
    if (match) {
      const min = parseInt(match[1])
      const sec = parseInt(match[2])
      const ms = parseInt(match[3].padEnd(3, '0'))
      const time = min * 60 + sec + ms / 1000
      const text = match[4].trim()
      if (text) lines.push({ time, text })
    }
  })
  return lines.sort((a, b) => a.time - b.time)
}

export const currentLine = computed(() =>
  currentLineIndex.value >= 0 ? lyrics.value[currentLineIndex.value] ?? null : null
)

export const nextLine = computed(() => {
  const next = currentLineIndex.value + 1
  return next < lyrics.value.length ? lyrics.value[next] : null
})

async function loadLyrics(trackId: number) {
  try {
    const res = await api.lyric(trackId)
    const lrc = res?.lrc?.lyric || ''
    lyrics.value = parseLrc(lrc)
    currentLineIndex.value = -1
  } catch {
    lyrics.value = []
    currentLineIndex.value = -1
  }
}

function updateTime(time: number) {
  if (!lyrics.value.length) return
  let idx = -1
  for (let i = lyrics.value.length - 1; i >= 0; i--) {
    if (time >= lyrics.value[i].time) { idx = i; break }
  }
  if (idx !== currentLineIndex.value) currentLineIndex.value = idx
}

watch(currentTrack, (track) => {
  if (track) loadLyrics(track.id)
  else { lyrics.value = []; currentLineIndex.value = -1 }
})

watch(currentTime, (time) => updateTime(time))

export function useLyrics() {
  return { lyrics, currentLineIndex, currentLine, nextLine, loadLyrics, updateTime }
}
