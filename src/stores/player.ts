import { computed, ref } from 'vue'
import type { Track } from '@/types/track'

export type LoopMode = 'list' | 'single' | 'shuffle'

export const currentTrack = ref<Track | null>(null)
export const isPlaying = ref(false)
export const currentTime = ref(0)
export const duration = ref(0)
export const volume = ref(0.8)
export const loopMode = ref<LoopMode>('list')
export const isMuted = ref(false)

export const progress = computed(() => {
  if (!duration.value || duration.value === 0) return 0
  return (currentTime.value / duration.value) * 100
})

export const hasTrack = computed(() => !!currentTrack.value)

export function setTrack(track: Track) {
  currentTrack.value = track
  currentTime.value = 0
}

export function setPlaying(playing: boolean) {
  isPlaying.value = playing
}

export function updateTime(time: number) {
  currentTime.value = time
}

export function setDuration(dur: number) {
  duration.value = dur
}

export function setVolume(vol: number) {
  volume.value = Math.max(0, Math.min(1, vol))
}

export function toggleMute() {
  isMuted.value = !isMuted.value
}

export function cycleLoopMode() {
  const modes: LoopMode[] = ['list', 'single', 'shuffle']
  const idx = modes.indexOf(loopMode.value)
  loopMode.value = modes[(idx + 1) % modes.length]
}
