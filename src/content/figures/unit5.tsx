// Diagrams for Listening Unit 5 (actions and processes), redrawn as SVG.
import type { ReactNode } from 'react'

const INK = '#0b2545'
const METAL = '#94a3b8'
const DARK = '#334155'

function Tile({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/10">
      <p className="bg-navy-900/[0.03] px-3 py-1.5 text-sm font-bold">{n}</p>
      <svg viewBox="0 0 160 100" className="h-auto w-full">
        <rect width="160" height="100" fill="#f1f5f9" />
        {children}
      </svg>
    </div>
  )
}

/** 1.1: six machine parts. */
export function U5Parts() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Tile n={1}>
        <g transform="rotate(18 80 50)">
          <rect x="15" y="38" width="130" height="24" rx="12" fill={DARK} />
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={i} x1={22 + i * 8} y1="38" x2={22 + i * 8} y2="62" stroke={METAL} strokeWidth="1" />
          ))}
          <ellipse cx="145" cy="50" rx="6" ry="12" fill="#0f172a" />
        </g>
      </Tile>
      <Tile n={2}>
        <circle cx="80" cy="50" r="36" fill="none" stroke={DARK} strokeWidth="6" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2
          return <rect key={i} x={80 + Math.cos(a) * 40 - 3} y={50 + Math.sin(a) * 40 - 3} width="6" height="6" fill={DARK} transform={`rotate(${(a * 180) / Math.PI} ${80 + Math.cos(a) * 40} ${50 + Math.sin(a) * 40})`} />
        })}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1="80" y1="50" x2={80 + Math.cos((i * Math.PI) / 3) * 34} y2={50 + Math.sin((i * Math.PI) / 3) * 34} stroke={DARK} strokeWidth="3" />
        ))}
        <circle cx="80" cy="50" r="7" fill={INK} />
      </Tile>
      <Tile n={3}>
        <rect x="76" y="30" width="14" height="65" fill={DARK} />
        <path d="M76 45 L45 45 L40 52" stroke={DARK} strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M86 32 C 100 10, 120 12, 118 35 C 116 55, 108 60, 104 70" stroke={DARK} strokeWidth="5" fill="none" strokeLinecap="round" />
      </Tile>
      <Tile n={4}>
        <path
          d={`M20 70 ${Array.from({ length: 9 })
            .map((_, i) => `Q ${30 + i * 14} ${i % 2 ? 90 : 20}, ${37 + i * 14} 70`)
            .join(' ')}`}
          stroke={DARK}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
      </Tile>
      <Tile n={5}>
        <ellipse cx="80" cy="30" rx="42" ry="10" fill={METAL} stroke={INK} />
        <path d="M38 30 L38 80 Q80 94 122 80 L122 30" fill={DARK} />
        {[40, 50, 60, 70].map((y) => (
          <path key={y} d={`M38 ${y} Q80 ${y + 12} 122 ${y}`} stroke={METAL} fill="none" />
        ))}
        <path d="M45 26 L80 14 L115 26" fill={METAL} stroke={INK} />
      </Tile>
      <Tile n={6}>
        <rect x="55" y="15" width="50" height="70" rx="4" fill="#fff" stroke={INK} strokeWidth="2" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="61" y1={21 + i * 5.3} x2="99" y2={21 + i * 5.3} stroke={DARK} strokeWidth="2" />
        ))}
      </Tile>
    </div>
  )
}

function Label({ n, x, y, tx, ty }: { n: number; x: number; y: number; tx: number; ty: number }) {
  return (
    <g>
      <line x1={tx} y1={ty} x2={x} y2={y} stroke={INK} strokeWidth="1.2" />
      <circle cx={x} cy={y} r="3" fill={INK} />
      <rect x={tx - (tx < 200 ? 60 : 0)} y={ty - 13} width="60" height="24" rx="6" fill="#fff8e1" stroke="#f5b72e" strokeWidth="2" />
      <text x={tx - (tx < 200 ? 52 : -8)} y={ty + 4} fontSize="13" fontWeight="700" fill={INK}>
        {n} ……
      </text>
    </g>
  )
}

/** 1.4: The Party Popper Machine. */
export function U5Popper() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/10">
      <p className="bg-navy-900/[0.03] px-3 py-1.5 text-center text-sm font-bold">The Party Popper Machine</p>
      <svg viewBox="0 0 480 330" className="h-auto w-full" role="img" aria-label="Diagram of the Party Popper Machine">
        <rect width="480" height="330" fill="#f8fafc" />
        {/* base box */}
        <path d="M110 220 L370 220 L410 250 L150 250 Z" fill="#475569" />
        <path d="M150 250 L410 250 L410 285 L150 285 Z" fill={DARK} />
        <path d="M110 220 L150 250 L150 285 L110 255 Z" fill="#1e293b" />
        {/* legs */}
        {[
          [160, 292],
          [395, 292],
          [120, 262],
        ].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="14" ry="7" fill="#0f172a" />
        ))}
        {/* party starter button */}
        <ellipse cx="200" cy="236" rx="34" ry="10" fill="#cbd5e1" stroke={INK} />
        <ellipse cx="200" cy="232" rx="30" ry="8" fill="#e2e8f0" stroke={INK} />
        {/* storage: spare poppers (cones) */}
        {[310, 335, 355].map((x, i) => (
          <g key={i}>
            <path d={`M${x - 12} 240 L${x + 12} 240 L${x + 3} 215 L${x - 3} 215 Z`} fill="#e2e8f0" stroke={INK} />
            <rect x={x - 2} y={205} width="4" height="10" fill={METAL} />
          </g>
        ))}
        {/* frame */}
        <rect x="150" y="140" width="14" height="90" rx="6" fill={DARK} />
        <rect x="330" y="110" width="16" height="120" fill={DARK} />
        <line x1="157" y1="152" x2="338" y2="130" stroke={METAL} strokeWidth="4" />
        {/* drive wheel */}
        <circle cx="338" cy="130" r="30" fill="#1e293b" />
        <circle cx="338" cy="130" r="10" fill={METAL} />
        <line x1="250" y1="118" x2="320" y2="104" stroke="#1e293b" strokeWidth="10" />
        {/* detonator: spiky wheel */}
        <g transform="translate(245 140)">
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2
            return <path key={i} d={`M${Math.cos(a) * 18} ${Math.sin(a) * 18} L${Math.cos(a + 0.12) * 34} ${Math.sin(a + 0.12) * 34} L${Math.cos(a + 0.3) * 18} ${Math.sin(a + 0.3) * 18}`} fill="#94a3b8" stroke={INK} strokeWidth="0.8" />
          })}
          <circle r="20" fill="#cbd5e1" stroke={INK} />
        </g>
        {/* loaded popper */}
        <rect x="222" y="30" width="46" height="50" rx="8" fill="#94a3b8" stroke={INK} />
        <path d="M222 78 L268 78 L258 100 L232 100 Z" fill="#e2e8f0" stroke={INK} />
        <path d="M245 100 L245 122" stroke={INK} strokeDasharray="2 2" />
        <path d="M222 60 C 170 70, 160 110, 157 145" stroke={METAL} fill="none" strokeWidth="2" />
        <Label n={1} x={190} y={234} tx={80} ty={272} />
        <Label n={2} x={230} y={278} tx={80} ty={315} />
        <Label n={3} x={355} y={226} tx={420} ty={272} />
        <Label n={4} x={258} y={100} tx={400} ty={60} />
      </svg>
    </div>
  )
}
