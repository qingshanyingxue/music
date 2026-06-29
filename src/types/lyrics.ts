export interface LyricLine {
  time: number
  text: string
  translation?: string
}

export interface LyricData {
  lines: LyricLine[]
  translation?: LyricLine[]
  hasTranslation: boolean
}
