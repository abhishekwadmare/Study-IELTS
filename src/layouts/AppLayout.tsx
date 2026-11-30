import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'
import { setPref, usePrefs } from '../lib/prefs'
import { AnimatePresence, motion } from 'motion/react'
import { useAuth } from '../lib/auth'
import { useProgress } from '../lib/progress'
import { cx } from '../components/ui'
import { Celebrations, ConfettiLayer } from '../components/Celebrations'

const NAV = [
  { to: '/home', label: 'Home', icon: HomeIcon },
  { to: '/courses', label: 'Courses', icon: BookIcon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={cx('flex items-center gap-2 font-display text-lg font-extrabold', light ? 'text-white' : 'text-ink')}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cam-400 to-cam-500 text-sm text-white shadow-md shadow-cam-500/30">SI</span>
      Study IELTS
    </span>
  )
}

export function StatPills() {
  const { streak, xp, level } = useProgress()
  return (
    <div className="flex items-center gap-2 text-sm font-bold">
      <motion.span whileHover={{ scale: 1.08 }} title="Day streak" className="flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1.5 text-orange-600 ring-1 ring-orange-100">
        <motion.span animate={streak > 0 ? { scale: [1, 1.25, 1] } : {}} transition={{ repeat: Infinity, duration: 2, repeatDelay: 1.5 }}>
          🔥
        </motion.span>
        {streak}
      </motion.span>
      <motion.span whileHover={{ scale: 1.08 }} title="Experience points" className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-amber-700 ring-1 ring-amber-100">
        ⚡ {xp}
      </motion.span>
      <span title={`Level ${level.level} · ${level.title}`} className="hidden items-center gap-1 rounded-full bg-cam-50 px-3 py-1.5 text-cam-500 ring-1 ring-cam-100 sm:flex">
        Lv {level.level}
      </span>
    </div>
  )
}

export function SoundToggle({ className }: { className?: string }) {
  const { sound } = usePrefs()
  return (
    <button
      onClick={() => setPref('sound', !sound)}
      aria-label={sound ? 'Mute sound effects' : 'Turn sound effects on'}
      aria-pressed={sound}
      title={sound ? 'Sound on' : 'Sound off'}
      className={cx('grid h-9 w-9 cursor-pointer place-items-center rounded-full text-base ring-1 ring-line/10 transition hover:bg-line/5', className)}
    >
      {sound ? '🔊' : '🔇'}
    </button>
  )
}

export function AppLayout() {
  const { profile } = useAuth()
  const location = useLocation()
  const nav = profile?.is_admin ? [...NAV.slice(0, 2), { to: '/admin', label: 'Admin', icon: ShieldIcon }, NAV[2]] : NAV
  const inLesson = location.pathname.startsWith('/learn/')

  // Every page starts at the top.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  // Focus mode: lessons get the whole screen (they draw their own header and lesson list).
  if (inLesson)
    return (
      <div className="min-h-screen bg-page">
        <ConfettiLayer />
        <Celebrations />
        <Outlet />
      </div>
    )

  return (
    <div className="min-h-screen bg-page">
      <ConfettiLayer />
      <Celebrations />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line/5 bg-surface px-4 py-6 lg:flex">
        <div className="px-2">
          <Logo />
        </div>
        <nav className="mt-8 space-y-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cx(
                  'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition',
                  isActive ? 'text-cam-500' : 'text-ink-soft/80 hover:bg-line/5 hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-xl bg-cam-50" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <n.icon className="relative h-5 w-5" />
                  <span className="relative">{n.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-4 text-white">
          <p className="text-xs text-white/60">Signed in as</p>
          <p className="truncate text-sm font-semibold">{profile?.display_name}</p>
          <p className="mt-3 text-[11px] leading-snug text-white/50">Inspired by The Official Cambridge Guide to IELTS</p>
        </div>
      </aside>

      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-line/5 bg-surface/85 backdrop-blur-lg lg:ml-64">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <span className="lg:hidden">
            <Logo />
          </span>
          <span className="hidden lg:block" />
          <div className="flex items-center gap-2">
            <StatPills />
            <SoundToggle className="hidden sm:grid" />
          </div>
        </div>
      </header>

      <main className="pb-24 lg:ml-64 lg:pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile bottom nav */}
      {(
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line/5 bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg lg:hidden">
          <div className="mx-auto flex max-w-md justify-around">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => cx('flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-semibold', isActive ? 'text-cam-500' : 'text-ink-soft/80')}
              >
                {({ isActive }) => (
                  <>
                    <motion.span animate={{ y: isActive ? -2 : 0, scale: isActive ? 1.1 : 1 }}>
                      <n.icon className="h-6 w-6" />
                    </motion.span>
                    {n.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  )
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </svg>
  )
}
function BookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5Z" />
      <path d="M8 7h7M8 11h5" />
    </svg>
  )
}
function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  )
}
function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
