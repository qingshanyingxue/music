export interface Track {
  id: number
  name: string
  artist: string
  album: string
  albumId?: number
  cover: string
  duration: number
  url?: string
  source: 'netease' | 'qq' | 'local'
  isVip?: boolean
  isPodcast?: boolean
  lyricUrl?: string
  quality?: string
  artists?: Array<{ id: number; name: string }>
}

export interface LyricLine {
  time: number
  text: string
}

export interface LyricData {
  lines: LyricLine[]
  raw: string
}
