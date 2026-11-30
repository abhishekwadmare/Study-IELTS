// Per-device preferences (dark mode, sound). Stored in localStorage; every access is guarded
// because storage can be blocked (private mode, disabled site data).
import { useSyncExternalStore } from 'react'

type Prefs = { theme: 'light' | 'dark'; sound: boolean }
const KEY = 'study-ielts-prefs'
const DEFAULTS: Prefs = { theme: 'light', sound: true }

function read(): Prefs {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return DEFAULTS
  }
}

let current = read()
const listeners = new Set<() => void>()

export function applyTheme(theme: Prefs['theme']) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0a1628' : '#0b2545')
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  current = { ...current, [key]: value }
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  if (key === 'theme') applyTheme(value as Prefs['theme'])
  listeners.forEach((l) => l())
}

export function getPrefs() {
  return current
}

export function usePrefs(): Prefs {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => current,
  )
}
