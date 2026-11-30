import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { mediaUrl } from '../lib/supabase'
import { Spinner, cx } from './ui'

const fmt = (s: number) => (Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '–:––')
const SPEEDS = [0.75, 1, 1.25]
const pad = (n: number) => String(n).padStart(2, '0')

// ---------------------------------------------------------------------------
// One shared <audio> per lesson. Inline players and the pinned mini bar both
// control it, so learners can scroll to the questions and keep listening.
// ---------------------------------------------------------------------------
type AudioState = {
  track: number | null
  title?: string
  accent: string
  playing: boolean
  loading: boolean
  error: string | null
  time: number
  duration: number
  rate: number
  play: (track: number, title: string | undefined, accent: string) => Promise<void>
  toggle: () => void
  seek: (t: number) => void
  setRate: (r: number) => void
  close: () => void
}

const AudioCtx = createContext<AudioState | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const el = useRef<HTMLAudioElement | null>(null)
  const [track, setTrack] = useState<number | null>(null)
  const [title, setTitle] = useState<string>()
  const [accent, setAccent] = useState('#0fa3a3')
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [rate, setRateState] = useState(1)

  useEffect(() => {
    const a = new Audio()
    a.preload = 'metadata'
    el.current = a
    const on = (ev: string, fn: () => void) => a.addEventListener(ev, fn)
    on('play', () => {
      setPlaying(true)
      window.dispatchEvent(new CustomEvent('media-play', { detail: a }))
    })
    on('pause', () => setPlaying(false))
    on('ended', () => setPlaying(false))
    on('timeupdate', () => setTime(a.currentTime))
    on('loadedmetadata', () => setDuration(a.duration))
    // Pause when a video starts.
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== a) a.pause()
    }
    window.addEventListener('media-play', onOther)
    return () => {
      a.pause()
      a.removeAttribute('src')
      window.removeEventListener('media-play', onOther)
    }
  }, [])

  const play = useCallback(
    async (t: number, ttl: string | undefined, acc: string) => {
      const a = el.current
      if (!a) return
      setAccent(acc)
      setTitle(ttl)
      setError(null)
      if (track !== t) {
        a.pause()
        setTrack(t)
        setTime(0)
        setDuration(0)
        setLoading(true)
        try {
          a.src = await mediaUrl(`audio/track-${pad(t)}.mp3`)
          a.playbackRate = rate
        } catch {
          setError('Could not load this recording. Check your connection and try again.')
          setLoading(false)
          return
        }
        setLoading(false)
      }
      try {
        await a.play()
      } catch {
        /* interrupted or blocked: the learner can press play again */
      }
    },
    [track, rate],
  )

  const value = useMemo<AudioState>(
    () => ({
      track,
      title,
      accent,
      playing,
      loading,
      error,
      time,
      duration,
      rate,
      play,
      toggle: () => {
        const a = el.current
        if (!a || track === null) return
        if (a.paused) void a.play()
        else a.pause()
      },
      seek: (t) => {
        const a = el.current
        if (a && a.duration) a.currentTime = Math.max(0, Math.min(a.duration, t))
      },
      setRate: (r) => {
        setRateState(r)
        if (el.current) el.current.playbackRate = r
      },
      close: () => {
        el.current?.pause()
        setTrack(null)
      },
    }),
    [track, title, accent, playing, loading, error, time, duration, rate, play],
  )

  return (
    <AudioCtx.Provider value={value}>
      {children}
      <MiniBar />
    </AudioCtx.Provider>
  )
}

function useAudio() {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('AudioPlayer must be used inside AudioProvider')
  return ctx
}

export function useAudioActive() {
  return useContext(AudioCtx)?.track != null
}

function PlayIcon({ playing, loading, className }: { playing: boolean; loading: boolean; className?: string }) {
  if (loading) return <Spinner className={className} />
  return playing ? (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className={cx(className, 'ml-0.5')} fill="currentColor" aria-hidden>
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
    </svg>
  )
}

/** Accessible progress slider: click to jump, arrow keys seek ±5s. */
function Scrubber({ time, duration, accent, onSeek }: { time: number; duration: number; accent: string; onSeek: (t: number) => void }) {
  const pct = duration ? (time / duration) * 100 : 0
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration) || 0}
      aria-valuenow={Math.round(time)}
      aria-valuetext={`${fmt(time)} of ${fmt(duration)}`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onSeek(time + 5)
        if (e.key === 'ArrowLeft') onSeek(time - 5)
      }}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        onSeek(((e.clientX - r.left) / r.width) * duration)
      }}
      className="relative h-2 cursor-pointer rounded-full bg-white/15"
    >
      <div className="h-full rounded-full transition-[width]" style={{ width: `${pct}%`, background: accent }} />
    </div>
  )
}

export function AudioPlayer({ track, title, accent = '#0fa3a3' }: { track: number; title?: string; accent?: string }) {
  const a = useAudio()
  const active = a.track === track
  const playing = active && a.playing
  const loading = active && a.loading
  const label = `Track ${pad(track)}`

  return (
    <div className="my-5 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-4 text-white shadow-lg shadow-navy-900/20 ring-1 ring-white/10">
      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => (active ? a.toggle() : void a.play(track, title, accent))}
          aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
          className="relative grid h-14 w-14 shrink-0 cursor-pointer place-items-center rounded-full text-white shadow-lg"
          style={{ background: accent }}
        >
          {playing && <span className="absolute inset-0 animate-ping rounded-full opacity-30 motion-reduce:hidden" style={{ background: accent }} />}
          <PlayIcon playing={playing} loading={loading} className="h-6 w-6" />
        </motion.button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-sm font-semibold">
              <span className="mr-2 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-bold tracking-wide">{label}</span>
              {title}
            </p>
            {active && a.duration > 0 && (
              <span className="shrink-0 text-xs tabular-nums text-white/70">
                {fmt(a.time)} / {fmt(a.duration)}
              </span>
            )}
          </div>
          {active ? (
            <>
              <div className="mt-3">
                <Scrubber time={a.time} duration={a.duration} accent={accent} onSeek={a.seek} />
              </div>
              <div className="mt-2 flex items-center gap-1 text-xs">
                <button onClick={() => a.seek(a.time - 5)} className="cursor-pointer rounded-md px-2 py-1 text-white/80 hover:bg-white/10 hover:text-white" aria-label="Back 5 seconds">
                  ↺ 5s
                </button>
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    onClick={() => a.setRate(s)}
                    aria-pressed={a.rate === s}
                    className={cx('cursor-pointer rounded-md px-2 py-1', a.rate === s ? 'bg-white/20 font-bold text-white' : 'text-white/70 hover:bg-white/10')}
                  >
                    {s}×
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-2 text-xs text-white/70">Press play when you’re ready. In the exam you hear it only once!</p>
          )}
        </div>
      </div>
      {active && a.error && <p className="mt-3 rounded-lg bg-rose-500/20 px-3 py-2 text-xs text-rose-100">{a.error}</p>}
    </div>
  )
}

/** Slim player pinned to the bottom of the screen while a track is loaded. */
function MiniBar() {
  const a = useAudio()
  return (
    <AnimatePresence>
      {a.track !== null && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 text-white shadow-2xl backdrop-blur-lg"
        >
          <div className="mx-auto flex max-w-3xl items-center gap-3">
            <button
              onClick={a.toggle}
              aria-label={a.playing ? 'Pause' : 'Play'}
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full"
              style={{ background: a.accent }}
            >
              <PlayIcon playing={a.playing} loading={a.loading} className="h-5 w-5" />
            </button>
            <button onClick={() => a.seek(a.time - 5)} className="shrink-0 cursor-pointer rounded-md px-1.5 py-1 text-xs text-white/80 hover:bg-white/10" aria-label="Back 5 seconds">
              ↺5
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">
                Track {pad(a.track)} {a.title && <span className="font-normal text-white/70">· {a.title}</span>}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="flex-1">
                  <Scrubber time={a.time} duration={a.duration} accent={a.accent} onSeek={a.seek} />
                </div>
                <span className="shrink-0 text-[11px] tabular-nums text-white/70">
                  {fmt(a.time)} / {fmt(a.duration)}
                </span>
              </div>
            </div>
            <button onClick={a.close} aria-label="Close player" className="shrink-0 cursor-pointer rounded-md px-2 py-1 text-white/70 hover:bg-white/10">
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function VideoPlayer({ video, title }: { video: number; title?: string }) {
  const [src, setSrc] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const load = async () => {
    setLoading(true)
    try {
      setSrc(await mediaUrl(`video/video-${pad(video)}.mp4`))
    } catch {
      setError('Could not load this video.')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="my-5 overflow-hidden rounded-2xl bg-navy-950 shadow-lg">
      {src ? (
        <video
          src={src}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full"
          onPlay={(e) => window.dispatchEvent(new CustomEvent('media-play', { detail: e.currentTarget }))}
        />
      ) : (
        <button onClick={load} className="group grid aspect-video w-full cursor-pointer place-items-center text-white">
          <span className="grid place-items-center gap-3">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-speaking shadow-xl transition group-hover:scale-110">{loading ? <Spinner /> : '▶'}</span>
            <span className="text-sm font-semibold">{title ?? `Video ${video}`}</span>
            {error && <span className="text-xs text-rose-300">{error}</span>}
          </span>
        </button>
      )}
    </div>
  )
}
