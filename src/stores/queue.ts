import { ref, computed } from 'vue'
import type { Track } from '@/types/track'

export const queue = ref<Track[]>([])
export const currentIndex = ref(-1)

export const queueLength = computed(() => queue.value.length)
export const currentQueueTrack = computed(() =>
  currentIndex.value >= 0 ? queue.value[currentIndex.value] ?? null : null
)
export const hasNext = computed(() => currentIndex.value < queue.value.length - 1)
export const hasPrev = computed(() => currentIndex.value > 0)

export function addToQueue(track: Track) {
  const exists = queue.value.find(t => t.id === track.id)
  if (!exists) {
    queue.value.push(track)
  }
}

export function addMultiple(tracks: Track[]) {
  tracks.forEach(t => addToQueue(t))
}

export function removeFromQueue(index: number) {
  if (index < 0 || index >= queue.value.length) return
  queue.value.splice(index, 1)
  if (index < currentIndex.value) {
    currentIndex.value--
  } else if (index === currentIndex.value) {
    currentIndex.value = Math.min(currentIndex.value, queue.value.length - 1)
  }
}

export function playIndex(index: number) {
  if (index >= 0 && index < queue.value.length) {
    currentIndex.value = index
  }
}

export function playNext(): Track | null {
  if (currentIndex.value < queue.value.length - 1) {
    currentIndex.value++
    return queue.value[currentIndex.value]
  }
  return null
}

export function playPrev(): Track | null {
  if (currentIndex.value > 0) {
    currentIndex.value--
    return queue.value[currentIndex.value]
  }
  return null
}

export function shuffle() {
  const current = currentQueueTrack.value
  const arr = [...queue.value]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  queue.value = arr
  if (current) {
    currentIndex.value = arr.findIndex(t => t.id === current.id)
  }
}

export function clear() {
  queue.value = []
  currentIndex.value = -1
}

export function playTrack(index: number) {
  if (index >= 0 && index < queue.value.length) {
    currentIndex.value = index
  }
}

export function playTrackByRef(track: Track) {
  const idx = queue.value.findIndex(t => t.id === track.id)
  if (idx >= 0) {
    currentIndex.value = idx
  } else {
    addToQueue(track)
    currentIndex.value = queue.value.findIndex(t => t.id === track.id)
  }
}
