import { motion } from 'motion/react'
import { Logo } from '../layouts/AppLayout'
import { ButtonLink } from '../components/ui'
import { SKILL_STYLE } from '../content/skills'

const skills = [
  { key: 'listening' as const, units: 8, extra: '33 real audio tracks' },
  { key: 'reading' as const, units: 8, extra: 'Academic + General' },
  { key: 'writing' as const, units: 8, extra: 'Task 1 + Task 2' },
  { key: 'speaking' as const, units: 4, extra: '17 exam videos' },
]

const features = [
  { icon: '🎯', title: 'Auto-marked exercises', text: 'Instant feedback with the right answer and why.' },
  { icon: '🔥', title: 'Streaks & daily goals', text: 'A little every day beats a lot once a week.' },
  { icon: '⚡', title: 'XP, levels & badges', text: 'Earn points for every lesson and perfect score.' },
  { icon: '⏱️', title: 'Real exam practice', text: '8 full practice tests with exam timing.' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <header className="relative overflow-hidden bg-navy-900 text-white">
        <motion.div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cam-500/30 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-listening/25 blur-3xl"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6">
          <nav className="flex items-center justify-between">
            <Logo light />
            <div className="flex gap-2">
              <ButtonLink to="/login" variant="ghost" className="text-white hover:bg-white/10">
                Log in
              </ButtonLink>
              <ButtonLink to="/signup">Sign up</ButtonLink>
            </div>
          </nav>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-xs font-bold uppercase tracking-[0.2em] text-cam-400 sm:text-sm"
          >
            Inspired by The Official Cambridge Guide to IELTS
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.1] sm:text-6xl"
          >
            Your path to a higher IELTS band{' '}
            <span className="bg-gradient-to-r from-cam-400 to-listening bg-clip-text text-transparent">starts here.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-xl text-lg text-cam-100/90"
          >
            Bite-sized lessons, real exam recordings and instant feedback for every IELTS skill, with streaks and XP to keep you
            coming back.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/signup" className="px-6 py-3.5 text-base">
              Create your account →
            </ButtonLink>
            <ButtonLink to="/login" variant="ghost" className="px-6 py-3.5 text-base text-white ring-1 ring-white/20 hover:bg-white/10">
              I already have one
            </ButtonLink>
          </motion.div>
        </div>
      </header>

      <main className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => {
            const st = SKILL_STYLE[s.key]
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl bg-white p-5 shadow-lg shadow-navy-900/5 ring-1 ring-navy-900/5"
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl text-2xl ${st.soft}`}>{st.emoji}</div>
                <h2 className="mt-4 text-lg font-bold">{st.label}</h2>
                <p className="text-sm text-navy-700/70">
                  {s.units} units · {s.extra}
                </p>
                <div className={`mt-4 h-1.5 rounded-full ${st.bg}`} />
              </motion.div>
            )
          })}
        </div>

        <section className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-2 font-bold">{f.title}</h3>
              <p className="text-sm text-navy-700/70">{f.text}</p>
            </motion.div>
          ))}
        </section>

        <section className="mt-16 rounded-3xl bg-gradient-to-br from-cam-500 to-navy-800 p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Ready when you are</h2>
          <p className="mx-auto mt-2 max-w-md text-cam-100">Sign up in a minute. Your account is activated once the course admin approves it.</p>
          <ButtonLink to="/signup" variant="secondary" className="mt-6 px-6 py-3.5 text-base">
            Get started
          </ButtonLink>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-navy-900/10 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6 text-center text-xs text-navy-700/70 sm:px-6">
        Study IELTS is a personal study platform inspired by <em>The Official Cambridge Guide to IELTS</em> by Pauline Cullen, Amanda French
        and Vanessa Jakeman (Cambridge University Press). Not affiliated with or endorsed by Cambridge University Press &amp; Assessment, the
        British Council or IDP.
      </div>
    </footer>
  )
}
