import { Component, type ReactNode } from 'react'

/** Shows a friendly "reload" screen instead of a blank page if anything crashes while rendering. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error) {
    console.error('Study IELTS crashed:', error)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="grid min-h-screen place-items-center bg-page px-4 text-center">
        <div className="max-w-sm rounded-3xl bg-surface p-8 shadow-xl ring-1 ring-line/5">
          <p className="text-4xl">🔄</p>
          <h1 className="mt-3 text-xl font-extrabold">Let’s refresh that</h1>
          <p className="mt-2 text-sm text-ink-soft/80">Something didn’t load properly, often because a newer version of Study IELTS was just released. Reloading fixes it.</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 w-full cursor-pointer rounded-xl bg-cam-500 px-4 py-3 font-semibold text-white hover:bg-cam-600"
          >
            Reload
          </button>
        </div>
      </div>
    )
  }
}
