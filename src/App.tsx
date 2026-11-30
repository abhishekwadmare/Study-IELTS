import { motion } from 'motion/react'

// Phase 0 placeholder home page. Real routing, auth and courses arrive in Phase 1.

const skills = [
  { name: 'Listening', units: 8, extra: '33 audio tracks', color: 'bg-listening', soft: 'bg-listening-soft', icon: '🎧' },
  { name: 'Reading', units: 8, extra: 'Academic + General', color: 'bg-reading', soft: 'bg-reading-soft', icon: '📖' },
  { name: 'Writing', units: 8, extra: 'Task 1 + Task 2', color: 'bg-writing', soft: 'bg-writing-soft', icon: '✍️' },
  { name: 'Speaking', units: 4, extra: '17 exam videos', color: 'bg-speaking', soft: 'bg-speaking-soft', icon: '🎤' },
]

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="relative overflow-hidden bg-navy-900 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cam-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-listening/20 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6">
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cam-500">SI</span>
            Study IELTS
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mt-12 text-sm font-semibold uppercase tracking-widest text-cam-400"
          >
            Inspired by The Official Cambridge Guide to IELTS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl"
          >
            Your path to a higher IELTS band starts here.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 max-w-xl text-lg text-cam-100"
          >
            Interactive lessons, quizzes, audio and video for every IELTS skill, with XP, streaks and badges to keep
            you going.
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/20"
          >
            🚧 Coming soon: sign-up opens in Phase 1
          </motion.span>
        </div>
      </header>

      <main className="mx-auto -mt-10 max-w-5xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-900/5"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-xl text-2xl ${s.soft}`}>{s.icon}</div>
              <h2 className="mt-4 text-lg font-bold">{s.name}</h2>
              <p className="text-sm text-navy-700/80">
                {s.units} units · {s.extra}
              </p>
              <div className={`mt-4 h-1.5 rounded-full ${s.color}`} />
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-navy-700/70">
          + 8 full practice tests with exam timing and band estimates
        </p>
      </main>

      <footer className="border-t border-navy-900/10 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center text-xs text-navy-700/70 sm:px-6">
          Study IELTS is a personal study platform inspired by <em>The Official Cambridge Guide to IELTS</em> by
          Pauline Cullen, Amanda French and Vanessa Jakeman (Cambridge University Press). Not affiliated with or
          endorsed by Cambridge University Press &amp; Assessment, the British Council or IDP.
        </div>
      </footer>
    </div>
  )
}
