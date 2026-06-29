import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

function bind(channel: string, callback: (payload: any) => void) {
  if (typeof callback !== 'function') return () => {};
  const listener = (_event: IpcRendererEvent, payload: any) => callback(payload || {});
  ipcRenderer.on(channel, listener);
  return () => ipcRenderer.removeListener(channel, listener);
}

contextBridge.exposeInMainWorld('desktopOverlay', {
  onLyricsState: (callback: (payload: any) => void) => bind('mineradio-desktop-lyrics-state', callback),
  onWallpaperState: (callback: (payload: any) => void) => bind('mineradio-wallpaper-state', callback),
  setLyricsDrag: (dragging: boolean) => ipcRenderer.invoke('mineradio-desktop-lyrics-set-dragging', !!dragging),
  setLyricsPointerCapture: (active: boolean) => ipcRenderer.invoke('mineradio-desktop-lyrics-set-pointer-capture', !!active),
  setLyricsHotBounds: (bounds: any) => ipcRenderer.invoke('mineradio-desktop-lyrics-set-hot-bounds', bounds || {}),
  setLyricsLockState: (locked: boolean) => ipcRenderer.invoke('mineradio-desktop-lyrics-set-lock-state', !!locked),
  moveLyricsBy: (dx: number, dy: number) => ipcRenderer.invoke('mineradio-desktop-lyrics-move-by', Number(dx) || 0, Number(dy) || 0),
  closeLyrics: () => ipcRenderer.invoke('mineradio-desktop-lyrics-set-enabled', false, {}),
});
