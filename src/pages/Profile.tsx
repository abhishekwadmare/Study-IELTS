import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { useAuth, useModule } from '../lib/auth'
import type { Module } from '../content/types'
import { useProgress } from '../lib/progress'
import { Button, Card, ProgressBar, cx } from '../components/ui'
import { setPref, usePrefs } from '../lib/prefs'
import { supabase } from '../lib/supabase'

const GOALS = [10, 20, 30, 45, 60]
const MODULES: { id: Module; label: string; text: string }[] = [
  { id: 'academic', label: 'Academic', text: 'University / professional registration' },
  { id: 'general', label: 'General Training', text: 'Work / migration' },
]

export default function ProfilePage() {
  const { profile, updateProfile, signOut } = useAuth()
  const { level, xp, streak, completed } = useProgress()
  const prefs = usePrefs()
  const module = useModule()
  const [name, setName] = useState(profile?.display_name ?? '')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  if (!profile) return null

  const save = async (patch: Parameters<typeof updateProfile>[0]) => {
    setSaving(true)
    try {
      await updateProfile(patch)
      setSaved(true)
      setTimeout(() => setSaved(false), 1500)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <Card className="overflow-hidden">
        <div className="relative bg-gradient-to-br from-navy-900 to-cam-500 px-6 pb-16 pt-8 text-white">
          <h1 className="text-2xl font-extrabold">Your profile</h1>
          <p className="text-sm text-white/70">{profile.email}</p>
        </div>
        <div className="relative -mt-10 px-6 pb-6">
          <motion.div
            whileHover={{ rotate: 6 }}
            className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-gold to-orange-400 text-3xl font-extrabold text-navy-950 shadow-lg ring-4 ring-surface"
          >
            {profile.display_name.slice(0, 1).toUpperCase()}
          </motion.div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xl font-extrabold">🔥 {streak}</p>
              <p className="text-xs text-ink-soft/80">day streak</p>
            </div>
            <div>
              <p className="text-xl font-extrabold">⚡ {xp}</p>
              <p className="text-xs text-ink-soft/80">XP</p>
            </div>
            <div>
              <p className="text-xl font-extrabold">✅ {completed.size}</p>
              <p className="text-xs text-ink-soft/80">lessons</p>
            </div>
          </div>
          <div className="mt-5">
            <div className="flex justify-between text-sm font-semibold">
              <span>
                Level {level.level} · {level.title}
              </span>
              <span className="text-ink-soft/80">
                {level.into}/{level.span} XP
              </span>
            </div>
            <ProgressBar value={level.progress} className="mt-2 h-3" color="bg-gradient-to-r from-gold to-orange-400" />
          </div>
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-extrabold">Display name</h2>
        <div className="mt-3 flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-w-0 flex-1 rounded-xl bg-surface px-4 py-2.5 text-sm outline-none ring-1 ring-line/10 focus:ring-2 focus:ring-cam-400"
          />
          <Button onClick={() => save({ display_name: name.trim() })} disabled={!name.trim() || name === profile.display_name} loading={saving}>
            Save
          </Button>
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-extrabold">Daily goal</h2>
        <p className="text-sm text-ink-soft/80">How many minutes a day do you want to study?</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {GOALS.map((g) => (
            <motion.button
              whileTap={{ scale: 0.93 }}
              key={g}
              onClick={() => save({ daily_goal_minutes: g })}
              className={cx(
                'cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold ring-1 transition',
                profile.daily_goal_minutes === g ? 'bg-cam-500 text-white ring-cam-500' : 'bg-surface ring-line/10 hover:bg-cam-50',
              )}
            >
              {g} min
            </motion.button>
          ))}
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-extrabold">Which IELTS are you taking?</h2>
        <p className="text-sm text-ink-soft/80">Your courses show only the units for this test. Listening and Speaking are the same for both.</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {MODULES.map((m) => (
            <motion.button
              whileTap={{ scale: 0.97 }}
              key={m.id}
              onClick={() => save({ module_pref: m.id })}
              className={cx(
                'cursor-pointer rounded-xl p-4 text-left ring-1 transition',
                module === m.id ? 'bg-cam-50 ring-2 ring-cam-500' : 'bg-surface ring-line/10 hover:bg-cam-50',
              )}
            >
              <p className="font-bold">{m.label}</p>
              <p className="text-xs text-ink-soft/80">{m.text}</p>
            </motion.button>
          ))}
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-extrabold">Appearance & sound</h2>
        <div className="mt-4 space-y-3">
          <Toggle label="Dark mode" hint="Easier on the eyes at night" on={prefs.theme === 'dark'} onChange={(on) => setPref('theme', on ? 'dark' : 'light')} />
          <Toggle label="Sound effects" hint="Dings for right answers, fanfare when you level up" on={prefs.sound} onChange={(on) => setPref('sound', on)} />
        </div>
      </Card>

      <ChangePassword />

      {saved && (
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-center text-sm font-semibold text-emerald-600">
          ✓ Saved
        </motion.p>
      )}

      <Button variant="secondary" className="mt-8 w-full" onClick={signOut}>
        Log out
      </Button>
    </div>
  )
}

function Toggle({ label, hint, on, onChange }: { label: string; hint: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-1 py-1 text-left"
    >
      <span>
        <span className="block font-semibold">{label}</span>
        <span className="block text-sm text-ink-soft/80">{hint}</span>
      </span>
      <span className={cx('relative h-7 w-12 shrink-0 rounded-full transition-colors', on ? 'bg-cam-500' : 'bg-line/20')}>
        <motion.span layout className={cx('absolute top-1 h-5 w-5 rounded-full bg-white shadow', on ? 'right-1' : 'left-1')} />
      </span>
    </button>
  )
}

function ChangePassword() {
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setMsg(null)
    if (pw.length < 8) return setMsg({ ok: false, text: 'Use at least 8 characters.' })
    if (pw !== pw2) return setMsg({ ok: false, text: 'The two passwords don’t match.' })
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password: pw })
    setBusy(false)
    if (error) return setMsg({ ok: false, text: error.message })
    setPw('')
    setPw2('')
    setMsg({ ok: true, text: '✓ Password changed. Use it next time you log in.' })
  }
  const input = 'w-full rounded-xl bg-surface px-4 py-2.5 text-sm outline-none ring-1 ring-line/15 focus:ring-2 focus:ring-cam-400'
  return (
    <Card className="mt-5 p-6">
      <h2 className="font-extrabold">Change password</h2>
      <p className="text-sm text-ink-soft/80">If the admin reset your password, choose your own one here.</p>
      <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          New password
          <input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} className={cx(input, 'mt-1')} />
        </label>
        <label className="block text-sm font-semibold">
          Type it again
          <input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} className={cx(input, 'mt-1')} />
        </label>
        <div className="sm:col-span-2">
          <Button type="submit" loading={busy} disabled={!pw || !pw2}>
            Change password
          </Button>
        </div>
      </form>
      {msg && <p className={cx('mt-3 rounded-lg px-3 py-2 text-sm', msg.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700')}>{msg.text}</p>}
    </Card>
  )
}
