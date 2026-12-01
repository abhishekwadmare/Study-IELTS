import { Fragment, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(' ')
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'light'
const variants: Record<Variant, string> = {
  primary: 'bg-cam-500 text-white hover:bg-cam-600 shadow-sm shadow-cam-500/30',
  secondary: 'bg-surface text-ink ring-1 ring-line/10 hover:bg-cam-50',
  ghost: 'text-ink hover:bg-line/5',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
  success: 'bg-emerald-600 text-white hover:bg-emerald-700',
  /** Always-white button for coloured / dark hero backgrounds (both themes). */
  light: 'bg-white text-navy-950 shadow-sm hover:bg-cam-50',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  loading,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' | 'lg'; loading?: boolean }) {
  return (
    <button
      {...rest}
      disabled={rest.disabled || loading}
      className={cx(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2.5 text-sm',
        size === 'lg' && 'px-6 py-3.5 text-base',
        variants[variant],
        className,
      )}
    >
      {loading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  )
}

export function ButtonLink({ to, variant = 'primary', className, children }: { to: string; variant?: Variant; className?: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.97]',
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('rounded-2xl bg-surface shadow-sm ring-1 ring-line/5', className)}>{children}</div>
}

export function Spinner({ className }: { className?: string }) {
  return (
    <svg className={cx('animate-spin', className ?? 'h-6 w-6')} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

export function FullPageSpinner() {
  return (
    <div className="grid min-h-screen place-items-center text-cam-500">
      <Spinner className="h-10 w-10" />
    </div>
  )
}

export function ProgressBar({ value, color = 'bg-cam-500', className }: { value: number; color?: string; className?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100
  return (
    <div className={cx('h-2 overflow-hidden rounded-full bg-line/8', className)}>
      <motion.div
        className={cx('h-full rounded-full', color)}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  )
}

export function ProgressRing({
  value,
  size = 96,
  stroke = 10,
  color = '#1e6fd9',
  track = 'color-mix(in srgb, var(--color-line) 12%, transparent)',
  children,
}: {
  value: number
  size?: number
  stroke?: number
  color?: string
  track?: string
  children?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} style={{ stroke: track }} strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - v) }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', className)}>{children}</span>
}

/** Renders a tiny markdown subset: **bold**, *italic*, "## heading", "- " and "1. " lists, line breaks and paragraphs. */
export function Md({ text, className }: { text: string; className?: string }) {
  // Split each paragraph into runs of plain lines, bullet lines and numbered lines.
  const blocks: { kind: 'p' | 'ul' | 'ol' | 'h'; lines: string[] }[] = []
  for (const para of text.split(/\n{2,}/)) {
    let prev: (typeof blocks)[number] | null = null
    for (const line of para.split('\n')) {
      const kind = line.startsWith('## ') ? 'h' : /^- /.test(line) ? 'ul' : /^\d+\. /.test(line) ? 'ol' : 'p'
      if (prev && prev.kind === kind && kind !== 'h') prev.lines.push(line)
      else blocks.push((prev = { kind, lines: [line] }))
    }
  }
  return (
    <div className={cx('space-y-3', className)}>
      {blocks.map((b, i) =>
        b.kind === 'h' ? (
          <h3 key={i} className="pt-2 text-lg font-extrabold">
            <Inline text={b.lines[0].slice(3)} />
          </h3>
        ) : b.kind === 'ul' || b.kind === 'ol' ? (
          (() => {
            const List = b.kind
            return (
              <List
                key={i}
                start={b.kind === 'ol' ? parseInt(b.lines[0], 10) : undefined}
                className={cx('space-y-1 pl-5', b.kind === 'ul' ? 'list-disc' : 'list-decimal')}
              >
                {b.lines.map((l, j) => (
                  <li key={j}>
                    <Inline text={l.replace(/^(- |\d+\. )/, '')} />
                  </li>
                ))}
              </List>
            )
          })()
        ) : (
          <p key={i}>
            {b.lines.map((line, j, arr) => (
              <Fragment key={j}>
                <Inline text={line} />
                {j < arr.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        ),
      )}
    </div>
  )
}

export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i} className="font-semibold text-ink">
            {p.slice(2, -2)}
          </strong>
        ) : p.startsWith('*') && p.endsWith('*') && p.length > 2 ? (
          <em key={i}>{p.slice(1, -1)}</em>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

export function formatMinutes(seconds: number) {
  const m = Math.floor(seconds / 60)
  if (m < 60) return `${m} min`
  return `${Math.floor(m / 60)}h ${m % 60}m`
}
