import { ref } from 'vue'

export const diyMode = ref(loadSetting('mineradio-diy-mode', false))
export const visualPreset = ref(loadSetting('mineradio-visual-preset', 0))
export const splashDone = ref(false)

function loadSetting<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key)
    if (v === null) return fallback
    return JSON.parse(v)
  } catch { return fallback }
}

function saveSetting(key: string, value: any) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function toggleDiyMode() {
  diyMode.value = !diyMode.value
  saveSetting('mineradio-diy-mode', diyMode.value)
}

export function setVisualPreset(idx: number) {
  visualPreset.value = idx
  saveSetting('mineradio-visual-preset', idx)
}

export function markSplashDone() {
  splashDone.value = true
}
