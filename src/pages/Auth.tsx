import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { appUrl, supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { Button, ButtonLink, FullPageSpinner, cx } from '../components/ui'
import { Logo } from '../layouts/AppLayout'
import { ConfettiLayer, fireConfetti } from '../components/Celebrations'
import { sfx } from '../lib/sounds'
import type { Module } from '../content/types'

function Shell({ title, subtitle, children }: { title: string; subtitle?: ReactNode; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-navy-900 p-10 text-white lg:flex lg:flex-col">
        <motion.div
          className="absolute -right-20 top-20 h-80 w-80 rounded-full bg-cam-500/30 blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <Link to="/" className="relative">
          <Logo light />
        </Link>
        <div className="relative mt-auto">
          <p className="text-4xl font-extrabold leading-tight">
            A little every day
            <br />
            <span className="text-cam-400">adds up to a big band score.</span>
          </p>
          <div className="mt-8 flex gap-3">
            {['🎧', '📖', '✍️', '🎤'].map((e, i) => (
              <motion.span
                key={e}
                className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
              >
                {e}
              </motion.span>
            ))}
          </div>
          <p className="mt-10 text-xs text-white/50">Inspired by The Official Cambridge Guide to IELTS</p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-page px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <Link to="/" className="mb-8 inline-block lg:hidden">
            <Logo />
          </Link>
          <h1 className="text-3xl font-extrabold">{title}</h1>
          {subtitle && <p className="mt-2 text-ink-soft/80">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  )
}

function Field({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl bg-surface px-4 py-3 text-sm outline-none ring-1 ring-line/10 transition focus:ring-2 focus:ring-cam-400"
      />
    </label>
  )
}

function Alert({ kind, children }: { kind: 'error' | 'ok'; children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className={cx('rounded-xl px-4 py-3 text-sm', kind === 'error' ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-100' : 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100')}
    >
      {children}
    </motion.p>
  )
}

function friendly(msg: string) {
  if (/invalid login/i.test(msg)) return 'That email and password don’t match. Try again or reset your password.'
  if (/email not confirmed/i.test(msg)) return 'Please confirm your email first: check your inbox for the link.'
  if (/already registered/i.test(msg)) return 'An account with this email already exists. Try logging in.'
  if (/rate limit/i.test(msg)) return 'Too many attempts. Please wait a few minutes and try again.'
  return msg
}

export function Login() {
  const { session, loading: authLoading } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (authLoading) return <FullPageSpinner />
  if (session) return <Navigate to="/home" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setLoading(false)
    if (error) setError(friendly(error.message))
    else nav('/home')
  }

  return (
    <Shell title="Welcome back 👋" subtitle="Log in to continue your streak.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <div className="text-right text-sm">
          <Link to="/forgot" className="font-semibold text-cam-500 hover:underline">
            Forgot password?
          </Link>
        </div>
        {error && <Alert kind="error">{error}</Alert>}
        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Log in
        </Button>
        <p className="text-center text-sm text-ink-soft/80">
          New here?{' '}
          <Link to="/signup" className="font-semibold text-cam-500 hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </Shell>
  )
}

export function Signup() {
  const { session, loading: authLoading } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [module, setModule] = useState<Module>('academic')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  if (authLoading) return <FullPageSpinner />
  if (session) return <Navigate to="/home" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (password.length < 8) return setError('Use at least 8 characters for your password.')
    setLoading(true)
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { display_name: name.trim(), module_pref: module }, emailRedirectTo: appUrl('home') },
    })
    setLoading(false)
    if (error) return setError(friendly(error.message))
    if (data.session) {
      // Save the choice on the profile too (works even before the database stores it from sign-up).
      await supabase.from('profiles').update({ module_pref: module }).eq('id', data.session.user.id)
      nav('/pending')
    }
    else setDone(true)
  }

  if (done)
    return (
      <Shell title="Check your inbox 📬">
        <Alert kind="ok">
          We sent a confirmation link to <strong>{email}</strong>. Click it, then wait for the admin to approve your account.
        </Alert>
        <ButtonLink to="/login" variant="secondary" className="mt-6 w-full">
          Back to log in
        </ButtonLink>
      </Shell>
    )

  return (
    <Shell title="Create your account" subtitle="Your account is activated once the course admin approves it.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Your name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Yana" />
        <Field label="Email (Gmail is fine)" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
        />
        <ModulePicker value={module} onChange={setModule} />
        {error && <Alert kind="error">{error}</Alert>}
        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Sign up
        </Button>
        <p className="text-center text-sm text-ink-soft/80">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-cam-500 hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </Shell>
  )
}

export function Forgot() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const { error } = await supabase.rpc('request_password_reset', { p_email: email.trim() })
    setLoading(false)
    if (error) setError('Something went wrong. Please try again in a minute.')
    else setSent(true)
  }

  return (
    <Shell title="Forgot your password?" subtitle="Send a request to the course admin. They’ll set a new password for you and let you know what it is.">
      {sent ? (
        <Alert kind="ok">
          Request sent! The admin will set a new password for <strong>{email}</strong> and tell you. Then log in and change it in your Profile.
        </Alert>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field label="Your account email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <Alert kind="error">{error}</Alert>}
          <Button type="submit" size="lg" className="w-full" loading={loading}>
            Request a password reset
          </Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm">
        <Link to="/login" className="font-semibold text-cam-500 hover:underline">
          Back to log in
        </Link>
      </p>
    </Shell>
  )
}

export function ResetPassword() {
  const { session, loading: authLoading } = useAuth()
  const nav = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (authLoading) return <FullPageSpinner />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (password.length < 8) return setError('Use at least 8 characters.')
    setLoading(true)
    const { error } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (error) setError(friendly(error.message))
    else nav('/home')
  }

  return (
    <Shell title="Choose a new password">
      {!session ? (
        <Alert kind="error">This reset link has expired or was already used. Request a new one from the log-in page.</Alert>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <Field label="New password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <Alert kind="error">{error}</Alert>}
          <Button type="submit" size="lg" className="w-full" loading={loading}>
            Save password
          </Button>
        </form>
      )}
    </Shell>
  )
}

export function Pending() {
  const { profile, session, signOut, refreshProfile, loading } = useAuth()
  const [checking, setChecking] = useState(false)
  const [welcomed, setWelcomed] = useState(false)
  const status = profile?.status

  // Check for approval every 20 seconds while the tab is visible.
  useEffect(() => {
    if (!session || status !== 'pending') return
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') void refreshProfile()
    }, 20_000)
    return () => clearInterval(t)
  }, [session, status, refreshProfile])

  // Celebrate the moment the account is approved.
  useEffect(() => {
    if (status === 'approved' && !welcomed) {
      setWelcomed(true)
      fireConfetti(160)
      sfx.fanfare()
    }
  }, [status, welcomed])

  if (loading) return <FullPageSpinner />
  if (!session) return <Navigate to="/login" replace />
  const rejected = status === 'rejected'
  const approved = status === 'approved'

  return (
    <div className="grid min-h-screen place-items-center bg-page px-4">
      <ConfettiLayer />
      <motion.div
        key={status}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-3xl bg-surface p-8 text-center shadow-xl ring-1 ring-line/5"
      >
        <motion.div
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-cam-50 text-4xl"
          animate={approved ? { scale: [1, 1.2, 1] } : rejected ? {} : { rotate: [0, 10, -10, 0] }}
          transition={{ repeat: approved ? 0 : Infinity, duration: approved ? 0.6 : 2.5 }}
        >
          {approved ? '🎉' : rejected ? '🚫' : '⏳'}
        </motion.div>
        <h1 className="mt-5 text-2xl font-extrabold">{approved ? 'You’re in!' : rejected ? 'Access not approved' : 'Almost there!'}</h1>
        <p className="mt-2 text-ink-soft/80" aria-live="polite">
          {approved ? (
            'Your account has been approved. Let’s start learning!'
          ) : rejected ? (
            'Your request to join was not approved. Contact the course admin if you think this is a mistake.'
          ) : (
            <>
              Hi <strong className="text-ink">{profile?.display_name}</strong>, your account is waiting for the admin to approve it. This page
              updates by itself, so you can leave it open.
            </>
          )}
        </p>
        {approved ? (
          <ButtonLink to="/home" className="mt-6 w-full py-3.5 text-base">
            Start learning →
          </ButtonLink>
        ) : (
          !rejected && (
            <Button
              className="mt-6 w-full"
              loading={checking}
              onClick={async () => {
                setChecking(true)
                await refreshProfile()
                setChecking(false)
              }}
            >
              Check now
            </Button>
          )
        )}
        {!approved && (
          <Button variant="ghost" className="mt-2 w-full" onClick={signOut}>
            Log out
          </Button>
        )}
      </motion.div>
    </div>
  )
}

/** Academic or General Training. Academic is preselected; it can be changed later in Profile. */
export function ModulePicker({ value, onChange }: { value: Module; onChange: (m: Module) => void }) {
  const options: { id: Module; label: string; text: string }[] = [
    { id: 'academic', label: 'Academic', text: 'University or professional registration' },
    { id: 'general', label: 'General Training', text: 'Work or migration' },
  ]
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">Which IELTS are you taking?</legend>
      <div className="grid grid-cols-2 gap-2" role="radiogroup">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            onClick={() => onChange(o.id)}
            className={cx(
              'cursor-pointer rounded-xl p-3 text-left ring-1 transition',
              value === o.id ? 'bg-cam-50 ring-2 ring-cam-500' : 'bg-surface ring-line/10 hover:bg-cam-50',
            )}
          >
            <span className="block text-sm font-bold">{o.label}</span>
            <span className="block text-xs text-ink-soft/80">{o.text}</span>
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-ink-soft/80">Not sure? Most people take Academic. You can change this any time in your Profile.</p>
    </fieldset>
  )
}
