/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

interface Window {
  desktopWindow?: {
    isDesktop: boolean
    minimize: () => Promise<void>
    toggleMaximize: () => Promise<void>
    toggleFullscreen: () => Promise<void>
    exitFullscreenWindowed: () => Promise<void>
    getState: () => Promise<any>
    close: () => Promise<void>
    openNeteaseMusicLogin: () => Promise<any>
    clearNeteaseMusicLogin: () => Promise<any>
    openQQMusicLogin: () => Promise<any>
    clearQQMusicLogin: () => Promise<any>
    openUpdateInstaller: (filePath: string) => Promise<any>
    restartApp: () => Promise<any>
    configureGlobalHotkeys: (bindings: any[]) => Promise<any>
    exportJsonFile: (payload: any) => Promise<any>
    importJsonFile: () => Promise<any>
    onGlobalHotkey: (callback: (payload: any) => void) => () => void
    setDesktopLyricsEnabled: (enabled: boolean, payload?: any) => Promise<any>
    updateDesktopLyrics: (payload: any) => Promise<any>
    onDesktopLyricsLockState: (callback: (payload: any) => void) => () => void
    onDesktopLyricsEnabledState: (callback: (payload: any) => void) => () => void
    setWallpaperMode: (enabled: boolean, payload?: any) => Promise<any>
    updateWallpaperMode: (payload: any) => Promise<any>
    onStateChange: (callback: (state: any) => void) => () => void
  }
}
