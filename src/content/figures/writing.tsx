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
