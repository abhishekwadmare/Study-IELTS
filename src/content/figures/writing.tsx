// Small illustrations for the Writing course (redrawn, not scanned).
const C = ['#1e6fd9', '#0fa3a3', '#f0624d', '#8b5cf6']

function Tile({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line/10">
      <p className="bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900">{n}</p>
      <svg viewBox="0 0 160 100" className="h-auto w-full">
        {children}
      </svg>
    </div>
  )
}

/** Writing Unit 1, 1.1: six kinds of visual information. */
export function W1Types() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <Tile n={1}>
        {[30, 55, 40, 70, 50].map((h, i) => (
          <rect key={i} x={20 + i * 26} y={90 - h} width="18" height={h} rx="2" fill={C[i % 2]} />
        ))}
        <line x1="12" y1="90" x2="150" y2="90" stroke="#334155" />
      </Tile>
      <Tile n={2}>
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={15 + c * 45} y={12 + r * 20} width="45" height="20" fill={r === 0 ? '#dbeafe' : '#fff'} stroke="#334155" strokeWidth="0.8" />
          )),
        )}
      </Tile>
      <Tile n={3}>
        <circle cx="80" cy="50" r="38" fill={C[0]} />
        <path d="M80 50 L80 12 A38 38 0 0 1 116 62 Z" fill={C[1]} />
        <path d="M80 50 L116 62 A38 38 0 0 1 70 87 Z" fill={C[2]} />
      </Tile>
      <Tile n={4}>
        <rect width="160" height="100" fill="#e6f3ea" />
        <path d="M0 60 C40 50, 60 80, 160 55" stroke="#9fd3f0" strokeWidth="10" fill="none" />
        <rect x="30" y="18" width="26" height="20" fill="#fff" stroke="#334155" />
        <rect x="100" y="14" width="30" height="26" fill="#fff" stroke="#334155" />
        <path d="M60 95 L75 70 L90 95" fill="#3f9a6b" />
      </Tile>
      <Tile n={5}>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={10 + i * 52} y="35" width="38" height="28" rx="6" fill="#fff" stroke="#334155" />
            {i < 2 && <path d={`M${49 + i * 52} 49 L${61 + i * 52} 49`} stroke="#334155" strokeWidth="2" markerEnd="url(#w1arrow)" />}
          </g>
        ))}
        <defs>
          <marker id="w1arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6 Z" fill="#334155" />
          </marker>
        </defs>
      </Tile>
      <Tile n={6}>
        <line x1="12" y1="90" x2="150" y2="90" stroke="#334155" />
        <line x1="12" y1="10" x2="12" y2="90" stroke="#334155" />
        <polyline points="15,80 45,65 75,70 105,40 145,20" fill="none" stroke={C[0]} strokeWidth="3" />
        <polyline points="15,85 45,80 75,60 105,62 145,55" fill="none" stroke={C[2]} strokeWidth="3" />
      </Tile>
    </div>
  )
}

/** Writing Unit 3: how to make recycled paper from old newspapers (nine stages). */
export function W3Paper() {
  const steps: [string, string, string][] = [
    ['📰➡️🥣', 'old newspapers · bowl', ''],
    ['🫗💧🥣', 'jug: 250 ml water', 'up to 1 hour'],
    ['🌀🥣', 'electric mixer', '45 seconds'],
    ['🥣➡️▭', 'shallow tray', '+100 ml water'],
    ['🖐️▭', 'tray', 'by hand'],
    ['🔲▭', 'mesh', ''],
    ['🔲⬆️💧', 'mesh', ''],
    ['📰🔲🥖', 'old newspaper · rolling pin', ''],
    ['☀️📄', 'warm place', '24 hours'],
  ]
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-line/10">
      <p className="mb-2 text-center text-sm font-bold text-slate-900">How to make recycled paper from old newspapers</p>
      <ol className="grid grid-cols-3 gap-2">
        {steps.map(([icon, label, note], i) => (
          <li key={i} className="relative rounded-xl bg-slate-50 p-2 text-center ring-1 ring-slate-200">
            <span className="absolute left-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#f0624d] text-[11px] font-bold text-white">{i + 1}</span>
            <p className="mt-3 text-2xl leading-tight" aria-hidden>
              {icon}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-slate-700">{label}</p>
            {note && <p className="text-[10px] text-slate-500">{note}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

function TownBox({ x, y, w, h, label, fill = '#e2e8f0' }: { x: number; y: number; w: number; h: number; label?: string; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={fill} stroke="#475569" strokeWidth="0.8" />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" fontSize="7.5" fill="#0b2545" fontWeight="600">
          {label}
        </text>
      )}
    </g>
  )
}

function TownBase({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line/10">
      <p className="bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900">{title}</p>
      <svg viewBox="0 0 300 200" className="h-auto w-full" role="img" aria-label={title}>
        <rect width="300" height="200" fill="#eef5ea" />
        {/* High Street + St Peter's Lane */}
        <rect x="0" y="122" width="300" height="12" fill="#d6dde8" />
        <text x="130" y="131" fontSize="7" fontStyle="italic" fill="#334155">High Street</text>
        <text x="238" y="131" fontSize="7" fontStyle="italic" fill="#334155">St Peter’s Lane</text>
        {/* Market St diagonal */}
        <path d="M250 0 L222 122" stroke="#d6dde8" strokeWidth="12" />
        <text x="236" y="40" fontSize="7" fontStyle="italic" fill="#334155" transform="rotate(-77 236 40)">Market St</text>
        {/* River and bridge, top-left */}
        <path d="M0 10 C20 25, 30 40, 18 70" stroke="#9fd3f0" strokeWidth="9" fill="none" />
        <rect x="6" y="26" width="34" height="7" fill="#fff" stroke="#475569" strokeWidth="0.8" transform="rotate(20 23 29)" />
        <text x="44" y="34" fontSize="7" fill="#334155">Bridge</text>
        <TownBox x={110} y={86} w={42} h={30} fill="#f8fafc" />
        <text x="131" y="99" textAnchor="middle" fontSize="7" fill="#0b2545" fontWeight="600">Market</text>
        <text x="131" y="108" textAnchor="middle" fontSize="7" fill="#0b2545" fontWeight="600">Square</text>
        <text x="190" y="80" fontSize="7" fill="#334155">Church</text>
        {children}
      </svg>
    </div>
  )
}

/** Writing Unit 4: the town centre in 1700 and today. */
export function W4Town() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <TownBase title="Town centre, 1700">
        {[[60, 40], [80, 36], [100, 36], [124, 38], [144, 42]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="14" height="9" fill="#a16207" stroke="#475569" strokeWidth="0.6" />
        ))}
        <text x="85" y="62" fontSize="7.5" fill="#0b2545" fontWeight="600">Goode Farm</text>
        <TownBox x={88} y={84} w={14} h={34} label="" fill="#cbd5e1" />
        <text x="64" y="98" fontSize="7" fill="#334155">Hotel</text>
        <TownBox x={190} y={86} w={10} h={30} fill="#cbd5e1" />
        <TownBox x={262} y={50} w={14} h={10} />
        <text x="256" y="46" fontSize="7" fill="#334155">House</text>
        <TownBox x={240} y={66} w={14} h={10} />
        <text x="232" y="62" fontSize="7" fill="#334155">House</text>
        <TownBox x={262} y={84} w={12} h={32} fill="#cbd5e1" />
        <text x="232" y="104" fontSize="7" fill="#334155">Stables</text>
        {[100, 126, 152].map((x) => (
          <rect key={x} x={x} y="142" width="22" height="8" fill="#94a3b8" />
        ))}
        <text x="78" y="149" fontSize="7" fill="#334155">Shops</text>
        <rect x="60" y="170" width="150" height="14" fill="#bbe3a6" />
        <text x="125" y="167" fontSize="7" fill="#334155">Fields</text>
        <TownBox x={8} y={176} w={22} h={14} fill="#a16207" />
        <text x="6" y="168" fontSize="7" fontWeight="600" fill="#0b2545">Steggle Farm</text>
        <TownBox x={252} y={178} w={14} h={10} />
        <text x="270" y="186" fontSize="7" fill="#334155">House</text>
      </TownBase>
      <TownBase title="Town centre today">
        {/* Steggle Road with traffic lights */}
        <rect x="46" y="40" width="12" height="160" fill="#d6dde8" />
        <text x="54" y="185" fontSize="7" fontStyle="italic" fill="#334155" transform="rotate(-90 54 185)">Steggle Road</text>
        <rect x="36" y="112" width="5" height="10" fill="#0b2545" />
        <rect x="62" y="112" width="5" height="10" fill="#0b2545" />
        <text x="2" y="90" fontSize="7" fill="#334155">Public</text>
        <text x="2" y="98" fontSize="7" fill="#334155">Park</text>
        <TownBox x={80} y={30} w={110} h={30} label="Car Park" fill="#f1f5f9" />
        <TownBox x={80} y={82} w={26} h={36} label="" fill="#cbd5e1" />
        <text x="62" y="78" fontSize="7" fill="#334155">Hotel (bigger)</text>
        <TownBox x={190} y={86} w={10} h={30} fill="#cbd5e1" />
        <circle cx="230" cy="128" r="7" fill="#fff" stroke="#475569" />
        <text x="196" y="146" fontSize="6.5" fill="#334155">Roundabout</text>
        <TownBox x={262} y={78} w={18} h={38} label="Flats" fill="#cbd5e1" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={258 + i * 8} y={8 + i * 6} width="6" height="22" fill="#94a3b8" transform={`rotate(14 ${258 + i * 8} 20)`} />
        ))}
        <text x="268" y="62" fontSize="7" fill="#334155">Houses</text>
        {[96, 118, 140, 162, 184].map((x) => (
          <rect key={x} x={x} y="142" width="20" height="8" fill="#94a3b8" />
        ))}
        <text x="140" y="160" fontSize="7" fill="#334155">Shops</text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={62 + i * 8} y="150" width="6" height="40" fill="#94a3b8" />
        ))}
        <text x="88" y="180" fontSize="7" fill="#334155">Houses</text>
        <TownBox x={246} y={160} w={46} h={18} label="Supermarket" fill="#e2e8f0" />
      </TownBase>
    </div>
  )
}
