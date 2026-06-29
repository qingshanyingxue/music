export function useDesktopWindow() {
  const dw = window.desktopWindow
  const isDesktop = !!dw?.isDesktop

  function minimize() { dw?.minimize() }
  function toggleMaximize() { dw?.toggleMaximize() }
  function toggleFullscreen() { dw?.toggleFullscreen() }
  function close() { dw?.close() }

  function openNeteaseLogin() { return dw?.openNeteaseMusicLogin() }
  function clearNeteaseLogin() { return dw?.clearNeteaseMusicLogin() }
  function openQQLogin() { return dw?.openQQMusicLogin() }
  function clearQQLogin() { return dw?.clearQQMusicLogin() }

  function onWindowState(cb: (state: any) => void) {
    return dw?.onStateChange(cb) || (() => {})
  }

  return {
    isDesktop,
    minimize,
    toggleMaximize,
    toggleFullscreen,
    close,
    openNeteaseLogin,
    clearNeteaseLogin,
    openQQLogin,
    clearQQLogin,
    onWindowState
  }
}
