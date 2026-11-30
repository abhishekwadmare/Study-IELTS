// Diagrams for the Reading course, redrawn as SVG.
const INK = '#0b2545'
const WATER = '#9fd3f0'
const CONCRETE = '#cbd5e1'
const DARK = '#475569'

function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 7.2 + 14
  return (
    <g>
      <rect x={x} y={y} width={w} height="22" rx="4" fill="#fff" stroke={INK} />
      <text x={x + w / 2} y={y + 15} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>
        {text}
      </text>
    </g>
  )
}

function Blank({ n, x, y, tx, ty, prefix }: { n: number; x: number; y: number; tx: number; ty: number; prefix?: string }) {
  return (
    <g>
      <line x1={tx} y1={ty} x2={x} y2={y} stroke={INK} strokeWidth="1.2" />
      <circle cx={x} cy={y} r="3" fill={INK} />
      <text x={tx} y={ty - (prefix ? 18 : 4)} fontSize="12" fill={INK} textAnchor="middle">
        {prefix}
      </text>
      <rect x={tx - 34} y={ty - 14} width="68" height="22" rx="5" fill="#fff8e1" stroke="#f5b72e" strokeWidth="2" />
      <text x={tx - 26} y={ty + 2} fontSize="12" fontWeight="700" fill={INK}>
        {n} ……
      </text>
    </g>
  )
}

/** Reading Unit 2, 3.10: a hydropower plant. */
export function R2Hydro() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/10">
      <svg viewBox="0 0 560 360" className="h-auto w-full" role="img" aria-label="Diagram of a hydropower plant">
        <rect width="560" height="360" fill="#eef4fb" />
        {/* ground */}
        <path d="M0 330 L560 330 L560 360 L0 360 Z" fill="#a8b4c4" />
        {/* reservoir water */}
        <path d="M0 120 L150 120 L190 300 L0 300 Z" fill={WATER} />
        {/* dam */}
        <path d="M150 95 L190 95 L300 255 L300 300 L190 300 Z" fill={CONCRETE} stroke={INK} />
        <path d="M150 95 L190 95" stroke={DARK} strokeWidth="6" />
        {/* control gate */}
        <rect x="104" y="170" width="8" height="90" fill={DARK} />
        {/* penstock */}
        <path d="M112 255 L330 300" stroke={DARK} strokeWidth="16" strokeLinecap="round" />
        <path d="M112 255 L330 300" stroke={WATER} strokeWidth="9" strokeLinecap="round" />
        {/* powerhouse */}
        <rect x="290" y="175" width="150" height="95" fill="#e2e8f0" stroke={INK} />
        <path d="M285 175 L445 175" stroke={INK} strokeWidth="4" />
        {/* generator */}
        <ellipse cx="350" cy="255" rx="34" ry="9" fill={DARK} stroke={INK} />
        <rect x="316" y="236" width="68" height="18" fill="#94a3b8" stroke={INK} />
        {/* transformer coils */}
        <rect x="390" y="200" width="18" height="38" rx="3" fill="#f8fafc" stroke={INK} />
        <rect x="412" y="200" width="18" height="38" rx="3" fill="#f8fafc" stroke={INK} />
        {/* shaft + turbine */}
        <rect x="346" y="262" width="8" height="42" fill={DARK} />
        <circle cx="350" cy="310" r="15" fill={DARK} stroke={INK} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1="350" y1="310" x2={350 + Math.cos(i) * 14} y2={310 + Math.sin(i) * 14} stroke="#e2e8f0" strokeWidth="2" />
        ))}
        {/* outflow river */}
        <path d="M365 315 Q420 330 560 300 L560 330 L365 330 Z" fill={WATER} />
        {/* pylons */}
        {[480, 530].map((x) => (
          <path key={x} d={`M${x - 12} 175 L${x} 95 L${x + 12} 175 M${x - 16} 110 L${x + 16} 110 M${x - 12} 125 L${x + 12} 125`} stroke={INK} fill="none" strokeWidth="1.5" />
        ))}
        <path d="M430 200 L480 110 L530 110" stroke={INK} fill="none" strokeDasharray="3 3" />
        <Tag x={160} y={60} text="Dam" />
        <Tag x={385} y={150} text="Transformer" />
        <Tag x={60} y={290} text="Control Gate" />
        <Tag x={410} y={285} text="Turbine" />
        <Blank n={1} x={60} y={150} tx={60} ty={40} prefix="Reservoir or" />
        <Blank n={2} x={340} y={244} tx={220} ty={170} prefix="Generator containing" />
        <Blank n={3} x={440} y={205} tx={500} ty={40} />
        <Blank n={4} x={350} y={285} tx={300} ty={348} />
        <Blank n={5} x={220} y={277} tx={190} ty={348} />
      </svg>
    </div>
  )
}
