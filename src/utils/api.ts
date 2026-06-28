const BASE = window.location.port ? '' : 'http://127.0.0.1:3000'

async function request<T>(path: string, params?: Record<string, any>): Promise<T> {
  const url = new URL(path, BASE)
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v))
    })
  }
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export const api = {
  search(keyword: string, limit = 30, offset = 0, type = 1) {
    return request<any>('/api/search', { keywords: keyword, limit, offset, type })
  },
  songDetail(ids: number | number[]) {
    const idsStr = Array.isArray(ids) ? ids.join(',') : String(ids)
    return request<any>('/api/song/detail', { ids: idsStr })
  },
  songUrl(id: number, br = 320000) {
    return request<any>('/api/song/url', { id, br })
  },
  lyric(id: number) {
    return request<any>('/api/lyric', { id })
  },
  playlistDetail(id: number) {
    return request<any>('/api/playlist/detail', { id })
  },
  userPlaylist(uid: number, limit = 30, offset = 0) {
    return request<any>('/api/user/playlist', { uid, limit, offset })
  },
  personalized(limit = 10) {
    return request<any>('/api/personalized', { limit })
  },
  recommendSongs() {
    return request<any>('/api/recommend/songs')
  },
  recommendResource() {
    return request<any>('/api/recommend/resource')
  },
  loginQrKey() {
    return request<any>('/api/login/qr/key')
  },
  loginQrCreate(key: string) {
    return request<any>('/api/login/qr/create', { key })
  },
  loginQrCheck(key: string) {
    return request<any>('/api/login/qr/check', { key })
  },
  loginStatus() {
    return request<any>('/api/login/status')
  },
  logout() {
    return request<any>('/api/logout')
  },
  userAccount() {
    return request<any>('/api/user/account')
  },
  artistDetail(id: number) {
    return request<any>('/api/artist/detail', { id })
  },
  artistTopSong(id: number) {
    return request<any>('/api/artist/top/song', { id })
  },
  commentMusic(id: number, limit = 20) {
    return request<any>('/api/comment/music', { id, limit })
  },
  weatherForecast(lat: number, lon: number) {
    return request<any>('/api/weather/forecast', { latitude: lat, longitude: lon })
  }
}
