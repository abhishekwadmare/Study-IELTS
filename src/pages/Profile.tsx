import { useState } from 'react'
import { motion } from 'motion/react'
import { useAuth, type Profile } from '../lib/auth'
import { useProgress } from '../lib/progress'
import { Button, Card, ProgressBar, cx } from '../components/ui'

const GOALS = [10, 20, 30, 45, 60]
const MODULES: { id: Profile['module_pref']; label: string; text: string }[] = [
  { id: 'academic', label: 'Academic', text: 'University / professional registration' },
  { id: 'general', label: 'General Training', text: 'Work / migration' },
  { id: 'both', label: 'Not sure yet', text: 'Show me everything' },
]

export default function ProfilePage() {
  const { profile, updateProfile, signOut } = useAuth()
  const { level, xp, streak, completed } = useProgress()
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
        <div className="-mt-10 px-6 pb-6">
          <motion.div
            whileHover={{ rotate: 6 }}
            className="grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-gold to-orange-400 text-3xl font-extrabold text-white shadow-lg ring-4 ring-white"
          >
            {profile.display_name.slice(0, 1).toUpperCase()}
          </motion.div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xl font-extrabold">🔥 {streak}</p>
              <p className="text-xs text-navy-700/60">day streak</p>
            </div>
            <div>
              <p className="text-xl font-extrabold">⚡ {xp}</p>
              <p className="text-xs text-navy-700/60">XP</p>
            </div>
            <div>
              <p className="text-xl font-extrabold">✅ {completed.size}</p>
              <p className="text-xs text-navy-700/60">lessons</p>
            </div>
          </div>
          <div className="mt-5">
            <div className="flex justify-between text-sm font-semibold">
              <span>
                Level {level.level} · {level.title}
              </span>
              <span className="text-navy-700/60">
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
            className="min-w-0 flex-1 rounded-xl bg-white px-4 py-2.5 text-sm outline-none ring-1 ring-navy-900/10 focus:ring-2 focus:ring-cam-400"
          />
          <Button onClick={() => save({ display_name: name.trim() })} disabled={!name.trim() || name === profile.display_name} loading={saving}>
            Save
          </Button>
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-extrabold">Daily goal</h2>
        <p className="text-sm text-navy-700/60">How many minutes a day do you want to study?</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {GOALS.map((g) => (
            <motion.button
              whileTap={{ scale: 0.93 }}
              key={g}
              onClick={() => save({ daily_goal_minutes: g })}
              className={cx(
                'cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold ring-1 transition',
                profile.daily_goal_minutes === g ? 'bg-cam-500 text-white ring-cam-500' : 'bg-white ring-navy-900/10 hover:bg-cam-50',
              )}
            >
              {g} min
            </motion.button>
          ))}
        </div>
      </Card>

      <Card className="mt-5 p-6">
        <h2 className="font-extrabold">Which IELTS are you taking?</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {MODULES.map((m) => (
            <motion.button
              whileTap={{ scale: 0.97 }}
              key={m.id}
              onClick={() => save({ module_pref: m.id })}
              className={cx(
                'cursor-pointer rounded-xl p-4 text-left ring-1 transition',
                profile.module_pref === m.id ? 'bg-cam-50 ring-2 ring-cam-500' : 'bg-white ring-navy-900/10 hover:bg-cam-50',
              )}
            >
              <p className="font-bold">{m.label}</p>
              <p className="text-xs text-navy-700/60">{m.text}</p>
            </motion.button>
          ))}
        </div>
      </Card>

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
