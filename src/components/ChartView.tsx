import type { Chart } from '../content/types'

// Colour-blind-friendly palette that works on light and dark backgrounds.
const COLORS = ['#1e6fd9', '#0fa3a3', '#f0624d', '#8b5cf6', '#f5b72e', '#64748b']
const W = 560
const H = 300
const PAD = { l: 48, r: 16, t: 16, b: 42 }
const plotW = W - PAD.l - PAD.r
const plotH = H - PAD.t - PAD.b

function Legend({ names }: { names: string[] }) {
  return (
    <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
      {names.map((n, i) => (
        <li key={n} className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
          {n}
        </li>
      ))}
    </ul>
  )
}

function Frame({ title, children, legend }: { title: string; children: React.ReactNode; legend?: string[] }) {
  return (
    <figure className="my-5 rounded-2xl bg-surface p-4 ring-1 ring-line/10">
      <figcaption className="mb-2 text-center text-sm font-bold">{title}</figcaption>
      {children}
      {legend && <Legend names={legend} />}
    </figure>
  )
}

function YAxis({ min, max, step, unit = '' }: { min: number; max: number; step: number; unit?: string }) {
  const ticks: number[] = []
  for (let v = min; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 100) / 100)
  const y = (v: number) => PAD.t + plotH - ((v - min) / (max - min)) * plotH
  return (
    <g>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="currentColor" strokeOpacity={v === min ? 0.4 : 0.12} />
          <text x={PAD.l - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="currentColor" fillOpacity="0.75">
            {v}
            {unit}
          </text>
        </g>
      ))}
    </g>
  )
}

export function ChartView({ chart }: { chart: Chart }) {
  if (chart.kind === 'pie') return <Pies chart={chart} />

  const min = chart.kind === 'line' ? (chart.yMin ?? 0) : 0
  const max = chart.yMax
  const y = (v: number) => PAD.t + plotH - ((v - min) / (max - min)) * plotH
  const n = chart.x.length

  if (chart.kind === 'line') {
    const x = (i: number) => PAD.l + (n === 1 ? plotW / 2 : (i / (n - 1)) * plotW)
    // Missing values (NaN) are skipped, so a series can stop part-way (e.g. records up to today).
    const pts = (vals: number[]) => vals.flatMap((v, i) => (Number.isFinite(v) ? [`${x(i)},${y(v)}`] : [])).join(' ')
    const band = chart.band && {
      from: chart.series.find((s) => s.name === chart.band!.from)!,
      to: chart.series.find((s) => s.name === chart.band!.to)!,
    }
    const visible = chart.series.filter((s) => !band || (s !== band.from && s !== band.to))
    return (
      <Frame title={chart.title} legend={visible.map((s) => s.name).concat(chart.band?.label ? [chart.band.label] : [])}>
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full text-ink" role="img" aria-label={chart.title}>
          <YAxis min={min} max={max} step={chart.yStep} unit={chart.unit} />
          {band && (
            <polygon
              points={`${pts(band.from.values)} ${band.to.values
                .map((v, i) => `${x(i)},${y(v)}`)
                .reverse()
                .join(' ')}`}
              fill={COLORS[visible.length % COLORS.length]}
              fillOpacity="0.35"
            />
          )}
          {visible.map((s, i) => (
            <g key={s.name}>
              <polyline points={pts(s.values)} fill="none" stroke={COLORS[i % COLORS.length]} strokeWidth="2.5" strokeLinejoin="round" />
              {s.values.map((v, j) => (Number.isFinite(v) ? <circle key={j} cx={x(j)} cy={y(v)} r="3" fill={COLORS[i % COLORS.length]} /> : null))}
            </g>
          ))}
          {chart.x.map((label, i) => (
            <text key={i} x={x(i)} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.8">
              {label}
            </text>
          ))}
          {chart.xLabel && (
            <text x={PAD.l + plotW / 2} y={H - 4} textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor">
              {chart.xLabel}
            </text>
          )}
          {chart.yLabel && (
            <text x={12} y={PAD.t + plotH / 2} textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor" transform={`rotate(-90 12 ${PAD.t + plotH / 2})`}>
              {chart.yLabel}
            </text>
          )}
        </svg>
      </Frame>
    )
  }

  // Bar chart (grouped or stacked)
  const group = plotW / n
  const m = chart.series.length
  const barW = chart.stacked ? group * 0.45 : (group * 0.7) / m
  return (
    <Frame title={chart.title} legend={chart.series.map((s) => s.name)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full text-ink" role="img" aria-label={chart.title}>
        <YAxis min={0} max={max} step={chart.yStep} unit={chart.unit} />
        {chart.x.map((label, i) => {
          const gx = PAD.l + i * group
          let acc = 0
          return (
            <g key={label}>
              {chart.series.map((s, j) => {
                const v = s.values[i]
                if (chart.stacked) {
                  const top = y(acc + v)
                  const h = y(acc) - top
                  acc += v
                  return <rect key={s.name} x={gx + (group - barW) / 2} y={top} width={barW} height={Math.max(0, h)} fill={COLORS[j % COLORS.length]} />
                }
                return (
                  <rect key={s.name} x={gx + group * 0.15 + j * barW} y={y(v)} width={barW - 2} height={Math.max(0, y(0) - y(v))} rx="2" fill={COLORS[j % COLORS.length]} />
                )
              })}
              <text x={gx + group / 2} y={H - PAD.b + 16} textAnchor="middle" fontSize="11" fill="currentColor" fillOpacity="0.8">
                {label}
              </text>
            </g>
          )
        })}
        {chart.yLabel && (
          <text x={12} y={PAD.t + plotH / 2} textAnchor="middle" fontSize="11" fontWeight="600" fill="currentColor" transform={`rotate(-90 12 ${PAD.t + plotH / 2})`}>
            {chart.yLabel}
          </text>
        )}
      </svg>
    </Frame>
  )
}

function Pies({ chart }: { chart: Extract<Chart, { kind: 'pie' }> }) {
  const names = chart.pies[0]?.slices.map((s) => s.name) ?? []
  return (
    <Frame title={chart.title} legend={names}>
      <div className="grid gap-4 sm:grid-cols-2">
        {chart.pies.map((p) => {
          const total = p.slices.reduce((s, x) => s + x.value, 0)
          let angle = -Math.PI / 2
          return (
            <div key={p.label} className="text-center">
              <p className="mb-1 text-sm font-semibold">{p.label}</p>
              <svg viewBox="-110 -110 220 220" className="mx-auto h-auto w-full max-w-[220px]" role="img" aria-label={`${chart.title}: ${p.label}`}>
                {p.slices.map((s, i) => {
                  const a0 = angle
                  const a1 = angle + (s.value / total) * Math.PI * 2
                  angle = a1
                  const large = a1 - a0 > Math.PI ? 1 : 0
                  const path = `M0 0 L${100 * Math.cos(a0)} ${100 * Math.sin(a0)} A100 100 0 ${large} 1 ${100 * Math.cos(a1)} ${100 * Math.sin(a1)} Z`
                  const mid = (a0 + a1) / 2
                  return (
                    <g key={s.name}>
                      <path d={path} fill={COLORS[i % COLORS.length]} stroke="var(--color-surface)" strokeWidth="2" />
                      {s.value / total >= 0.06 && (
                        <text x={62 * Math.cos(mid)} y={62 * Math.sin(mid) + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">
                          {Math.round((s.value / total) * 100)}%
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}
