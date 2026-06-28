import type { Track } from './track'

export interface Playlist {
  id: number
  name: string
  cover: string
  trackCount: number
  description?: string
  creator?: string
  tracks: Track[]
}

export interface PlaylistBrief {
  id: number
  name: string
  cover: string
  trackCount: number
}
