import { ref, watch, onMounted } from 'vue'
import {
  currentTrack, isPlaying, currentTime, duration, volume,
  loopMode, isMuted, setTrack, setPlaying, updateTime, setDuration
} from '@/stores/player'
import { queue, currentIndex, playNext, playPrev, addToQueue } from '@/stores/queue'
import { api } from '@/utils/api'
import type { Track } from '@/types/track'

const audio = new Audio()
audio.preload = 'metadata'

export function useAudioPlayer() {
  const isLoading = ref(false)

  function bindEvents() {
    audio.addEventListener('timeupdate', () => updateTime(audio.currentTime))
    audio.addEventListener('durationchange', () => setDuration(audio.duration || 0))
    audio.addEventListener('ended', () => handleTrackEnd())
    audio.addEventListener('play', () => setPlaying(true))
    audio.addEventListener('pause', () => setPlaying(false))
    audio.addEventListener('error', () => { console.error('Audio error'); handleTrackEnd() })
  }

  function handleTrackEnd() {
    if (loopMode.value === 'single') {
      audio.currentTime = 0
      audio.play()
      return
    }
    const next = playNext()
    if (next) loadAndPlay(next)
    else setPlaying(false)
  }

  async function loadAndPlay(track: Track) {
    isLoading.value = true
    setTrack(track)
    try {
      if (!track.url) {
        const res = await api.songUrl(track.id)
        const url = res?.data?.[0]?.url
        if (!url) {
          console.error('No URL for track', track.id)
          isLoading.value = false
          handleTrackEnd()
          return
        }
        track.url = url
      }
      audio.src = track.url!
      audio.volume = volume.value
      await audio.play()
      isLoading.value = false
    } catch (e) {
      console.error('Failed to load track:', e)
      isLoading.value = false
    }
  }

  function play(track?: Track) {
    if (track) {
      const idx = queue.value.findIndex(t => t.id === track.id)
      if (idx >= 0) currentIndex.value = idx
      else { addToQueue(track); currentIndex.value = queue.value.findIndex(t => t.id === track.id) }
      loadAndPlay(track)
    } else if (audio.src) {
      audio.play()
    }
  }

  function pause() { audio.pause() }

  function togglePlay() {
    if (isPlaying.value) pause()
    else play()
  }

  function next() {
    const track = playNext()
    if (track) loadAndPlay(track)
  }

  function prev() {
    const track = playPrev()
    if (track) loadAndPlay(track)
  }

  function seek(time: number) {
    audio.currentTime = time
    updateTime(time)
  }

  function seekPercent(percent: number) {
    seek((percent / 100) * duration.value)
  }

  watch(volume, (vol) => { audio.volume = isMuted.value ? 0 : vol })
  watch(isMuted, (muted) => { audio.volume = muted ? 0 : volume.value })

  onMounted(() => bindEvents())

  return { isLoading, play, pause, togglePlay, next, prev, seek, seekPercent, loadAndPlay }
}
