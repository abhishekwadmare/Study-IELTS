// After a new deploy, files from the previous build are gone. A browser still running (or showing
// a cached copy of) the old version then fails to download a page it hasn't opened yet, which used
// to leave a blank screen. These helpers reload once to pick up the new version instead.
import { lazy, type ComponentType } from 'react'

const KEY = 'study-ielts-chunk-reload'

function isChunkError(err: unknown) {
  const msg = String((err as Error)?.message ?? err)
  return /dynamically imported module|Importing a module script failed|error loading dynamically|Failed to fetch|ChunkLoadError/i.test(msg)
}

/** Reloads the page once per minute at most; returns false if we already tried. */
export function reloadForNewVersion(): boolean {
  try {
    const last = Number(sessionStorage.getItem(KEY) ?? 0)
    if (Date.now() - last < 60_000) return false
    sessionStorage.setItem(KEY, String(Date.now()))
  } catch {
    /* storage blocked: still try one reload */
  }
  window.location.reload()
  return true
}

/** Like dynamic import(), but reloads to the latest version if the file has disappeared. */
export function importWithReload<T>(load: () => Promise<T>): Promise<T> {
  return load().catch((err) => {
    if (isChunkError(err) && reloadForNewVersion()) return new Promise<T>(() => {}) // page is reloading
    throw err
  })
}

/** React.lazy with the same protection. Also returns a `preload` to fetch the page in advance. */
export function lazyPage<T extends ComponentType<object>>(load: () => Promise<{ default: T }>) {
  const Component = lazy(() => importWithReload(load))
  return Object.assign(Component, { preload: () => load().catch(() => {}) })
}

// Vite fires this when a preloaded dependency fails to load.
window.addEventListener('vite:preloadError', (event) => {
  if (reloadForNewVersion()) event.preventDefault()
})
