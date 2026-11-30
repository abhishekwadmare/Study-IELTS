import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { mediaUrl } from '../lib/supabase'
import { Spinner, cx } from './ui'

const fmt = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')
const SPEEDS = [0.75, 1, 1.25]

export function AudioPlayer({ track, title, accent = '#0fa3a3' }: { track: number; title?: string; accent?: string }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)
  const label = `Track ${String(track).padStart(2, '0')}`

  // Pause every other player when this one starts.
  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent).detail !== ref.current) ref.current?.pause()
    }
    window.addEventListener('media-play', onOther)
    return () => window.removeEventListener('media-play', onOther)
  }, [])

  const toggle = async () => {
    const el = ref.current
    if (!el) return
    if (!src) {
      setLoading(true)
      setError(null)
      try {
        const url = await mediaUrl(`audio/track-${String(track).padStart(2, '0')}.mp3`)
        setSrc(url)
        el.src = url
        await el.play()
      } catch {
        setError('Could not load this recording. Check your connection and try again.')
      } finally {
        setLoading(false)
      }
      return
    }
    if (el.paused) await el.play()
    else el.pause()
  }

  const seek = (t: number) => {
    if (ref.current && duration) ref.current.currentTime = Math.max(0, Math.min(duration, t))
  }

  const pct = duration ? (time / duration) * 100 : 0

  return (
    <div className="my-5 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-4 text-white shadow-lg shadow-navy-900/20">
      <audio
        ref={ref}
        preload="none"
        onPlay={() => {
          setPlaying(true)
          window.dispatchEvent(new CustomEvent('media-play', { detail: ref.current }))
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggle}
          aria-label={playing ? 'Pause' : 'Play'}
          className="relative grid h-14 w-14 shrink-0 cursor-pointer place-items-center rounded-full text-white shadow-lg"
          style={{ background: accent }}
        >
          {playing && <span className="absolute inset-0 animate-ping rounded-full opacity-30" style={{ background: accent }} />}
          {loading ? (
            <Spinner className="h-6 w-6" />
          ) : playing ? (
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor">
              <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
            </svg>
          )}
        </motion.button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-sm font-semibold">
              <span className="mr-2 rounded bg-white/15 px-1.5 py-0.5 text-[11px] font-bold tracking-wide">{label}</span>
              {title}
            </p>
            <span className="shrink-0 text-xs tabular-nums text-white/60">
              {fmt(time)} / {fmt(duration)}
            </span>
          </div>
          <div
            className="group mt-3 h-2 cursor-pointer rounded-full bg-white/15"
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              seek(((e.clientX - r.left) / r.width) * duration)
            }}
          >
            <div className="relative h-full rounded-full transition-[width]" style={{ width: `${pct}%`, background: accent }}>
              <span className="absolute -right-1.5 -top-1 h-4 w-4 rounded-full bg-white opacity-0 shadow transition group-hover:opacity-100" />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs">
            <button onClick={() => seek(time - 5)} className="cursor-pointer rounded-md px-2 py-1 text-white/70 hover:bg-white/10 hover:text-white" disabled={!src}>
              ↺ 5s
            </button>
            {SPEEDS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSpeed(s)
                  if (ref.current) ref.current.playbackRate = s
                }}
                className={cx('cursor-pointer rounded-md px-2 py-1', speed === s ? 'bg-white/20 font-bold text-white' : 'text-white/60 hover:bg-white/10')}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      </div>
      {error && <p className="mt-3 rounded-lg bg-rose-500/20 px-3 py-2 text-xs text-rose-100">{error}</p>}
    </div>
  )
}

export function VideoPlayer({ video, title }: { video: number; title?: string }) {
  const [src, setSrc] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const load = async () => {
    setLoading(true)
    try {
      setSrc(await mediaUrl(`video/video-${String(video).padStart(2, '0')}.mp4`))
    } catch {
      setError('Could not load this video.')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="my-5 overflow-hidden rounded-2xl bg-navy-950 shadow-lg">
      {src ? (
        <video src={src} controls autoPlay playsInline className="aspect-video w-full" />
      ) : (
        <button onClick={load} className="group grid aspect-video w-full cursor-pointer place-items-center text-white">
          <span className="grid place-items-center gap-3">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-speaking shadow-xl transition group-hover:scale-110">
              {loading ? <Spinner /> : '▶'}
            </span>
            <span className="text-sm font-semibold">{title ?? `Video ${video}`}</span>
            {error && <span className="text-xs text-rose-300">{error}</span>}
          </span>
        </button>
      )}
    </div>
  )
}
